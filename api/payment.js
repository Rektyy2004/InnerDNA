const crypto = require('node:crypto')
const {valid,score} = require('../server/score.cjs')
const products = ['Personality report','Zodiac compatibility report','Mental age report','Discovery Bundle']
const prices = [499,399,299,899]
const digest = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex')

module.exports = async function payment(req,res) {
  res.setHeader('Cache-Control','private, no-store')
  const key = process.env.STRIPE_SECRET_KEY || ''
  const available = /^(sk|rk)_live_/.test(key)
  if(req.method==='GET') return res.json({available})
  if(req.method!=='POST') return res.status(405).end()
  if(!available) return res.status(503).end()
  const origin = 'https://' + req.headers.host
  if(req.headers.origin!==origin) return res.status(403).end()
  const {action,product,token,inputs,session} = req.body || {}
  if(!Number.isInteger(product)||product<0||product>3||!/^[-a-f0-9]{36}$/.test(token))return res.status(400).end()
  const items = product===3?[0,1,2]:[product]
  if(!Array.isArray(inputs)||inputs.length!==items.length||!items.every((item,i)=>valid(item,inputs[i])))return res.status(400).end()
  const binding=digest([1,product,token,inputs])
  const headers={Authorization:'Bearer '+key}
  try {
    if(action==='checkout'){
      const form=new URLSearchParams({
        mode:'payment','payment_method_types[0]':'card',
        'line_items[0][price_data][currency]':'eur',
        'line_items[0][price_data][unit_amount]':String(prices[product]),
        'line_items[0][price_data][product_data][name]':'InnerDNA '+products[product],
        'line_items[0][quantity]':'1','metadata[binding]':binding,
        success_url:origin+'/?payment={CHECKOUT_SESSION_ID}',cancel_url:origin+'/'
      })
      const response=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{...headers,'Idempotency-Key':binding},body:form})
      if(!response.ok)return res.status(502).end()
      const data=await response.json()
      return res.json({url:data.url,session:data.id})
    }
    if(action!=='report'||!/^cs_live_[a-zA-Z0-9]+$/.test(session))return res.status(400).end()
    const response=await fetch('https://api.stripe.com/v1/checkout/sessions/'+session+'?expand[]=payment_intent.latest_charge',{headers})
    if(!response.ok)return res.status(502).end()
    const data=await response.json()
    if(data.metadata?.binding!==binding)return res.status(403).end()
    if(data.status!=='complete'||data.payment_status!=='paid')return res.json({status:data.status==='expired'?'expired':'pending'})
    const charge=data.payment_intent?.latest_charge
    if(!data.livemode||data.mode!=='payment'||data.currency!=='eur'||data.amount_total!==prices[product]||!charge?.paid||charge.amount_refunded||charge.disputed)return res.status(403).end()
    return res.json({status:'paid',reports:items.map((item,k)=>({item,result:score(item,inputs[k])}))})
  }catch{return res.status(502).end()}
}

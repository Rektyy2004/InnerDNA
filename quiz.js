const responses = [[],[],[]]
const prompts = [
[
['A free evening opens up. What sounds best?|Time alone with a favourite book|A long chat with one friend|Getting a few people together','突然有了一个空闲的晚上，你想怎么过？|独自读一本喜欢的书|和一位朋友畅聊|约几个朋友聚聚'],
['A friend asks for advice. Where do you start?|Ask what they have tried|Listen to how they feel|Suggest a small first step','朋友来找你商量事情，你会先做什么？|问问对方尝试过什么|听听对方的感受|建议一个简单的第一步'],
['You join a new group. How do you find your footing?|Listen until I know the rhythm|Introduce myself to one person|Start a conversation with everyone','加入一个新群体，你会怎样融入？|先观察大家的相处方式|先认识其中一个人|主动和大家聊天'],
['A plan falls through. What comes naturally?|Make a new plan straight away|See what everyone else wants|Leave the time open','原来的计划泡汤了，你会怎么做？|马上安排新计划|问问大家想做什么|暂时不做安排'],
['You have a big decision to make. What helps most?|Writing out the trade-offs|Talking it through with someone|Trying a small experiment','面对重要决定，什么最有帮助？|写下各种选择的利弊|找人一起商量|先小范围试一试'],
['After a busy week, what helps you reset?|A familiar routine|A change of scenery|Time with someone I trust','忙碌一周后，你如何找回状态？|做些熟悉的事|换个环境|和信任的人相处']
],[
['Which element goes with your sign?|Fire · Aries, Leo, Sagittarius|Earth · Taurus, Virgo, Capricorn|Air · Gemini, Libra, Aquarius|Water · Cancer, Scorpio, Pisces|I’m unsure','你的星座属于哪个元素？|火象 · 白羊、狮子、射手|土象 · 金牛、处女、摩羯|风象 · 双子、天秤、水瓶|水象 · 巨蟹、天蝎、双鱼|不确定'],
['What about the other person’s sign?|Fire · Aries, Leo, Sagittarius|Earth · Taurus, Virgo, Capricorn|Air · Gemini, Libra, Aquarius|Water · Cancer, Scorpio, Pisces|I’m unsure','对方的星座属于哪个元素？|火象 · 白羊、狮子、射手|土象 · 金牛、处女、摩羯|风象 · 双子、天秤、水瓶|水象 · 巨蟹、天蝎、双鱼|不确定'],
['Who usually suggests spending time together?|I usually do|They usually do|We take turns','通常是谁先提出见面？|我先提|对方先提|我们轮流提'],
['How do you plan a day together?|Agree on a schedule|Pick one thing and improvise|Decide as we go','一起出门时，你们如何安排一天？|提前定好行程|只定一件事，其余随意|边走边决定'],
['When you disagree, what tends to happen?|We talk straight away|We take a pause first|We each need a different pace','意见不合时，你们通常怎么做？|马上沟通|先各自冷静一下|我们需要不同的节奏'],
['What makes you feel closest?|Sharing ordinary routines|Trying something new together|Having an unhurried conversation','什么让你们最有亲近感？|一起度过平凡日常|一起尝试新事物|不慌不忙地聊天']
],[
['You spot a path you’ve never taken. What do you do?|Follow it for a while|Check where it goes first|Save it for another day','看到一条没走过的小路，你会怎么做？|沿着它走一段|先查一下通往哪里|留到下次再探索'],
['Someone teaches you a new game. How do you learn?|Jump into a practice round|Watch someone play|Read the rules first','有人教你玩新游戏，你会怎样学？|先试玩一局|先看别人玩|先读规则'],
['A rainy afternoon changes your plans. What now?|Make something with my hands|Revisit an old favourite|Catch up on a task','下雨打乱了下午的计划，你会做什么？|动手做点东西|重温喜欢的作品|完成一件待办事项'],
['A small mistake spoils a project. What next?|Turn it into a new idea|Try again more slowly|Ask for another perspective','一个小失误影响了作品，你会怎么办？|把失误变成新创意|放慢速度再试一次|听听别人的想法'],
['You find an old photo. What catches your eye?|A detail I had forgotten|The people I was with|How much has changed','翻到一张老照片，什么最吸引你？|已经忘记的小细节|当时身边的人|这些年的变化'],
['What would you like more room for this month?|Play without a goal|Learning a new skill|Quiet time to reflect','这个月你想多留些时间做什么？|漫无目的地玩|学习新技能|安静地思考']
]]
const words=(i,j)=>prompts[i][j][zh?1:0].split('|')
function ask(i,j){
 progress[i]=j
 if(j===6)return review(i)
 const [question,...choices]=words(i,j)
 show(question,choices.map((choice,k)=>'<button class="choice" aria-pressed="'+(responses[i][j]===k)+'" onclick="pick('+i+','+j+','+k+')"><span>'+String.fromCharCode(65+k)+'</span>'+choice+'</button>').join('')+'<div class="row controls"><button onclick="'+(j?'ask('+i+','+(j-1)+')':'modal.close()')+'">← '+(j?t('Back','上一步'):t('Close','关闭'))+'</button><button onclick="modal.close()">'+t('Pause','暂停')+'</button></div>')
 decorate(i,j)
}
function decorate(i,j){
 modal.classList.add('quiz')
 $('panel').innerHTML='<aside style="background:'+['#eee6fc','#ffeadc','#dff2e9'][i]+'"><svg aria-hidden="true" viewBox="0 0 300 150">'+art[i]+'</svg><b>'+names()[i]+'</b><small>'+t('Question ','第 ')+Math.min(j+1,6)+' / 6'+t('',' 题')+'</small><progress max="6" value="'+Math.min(j+1,6)+'"></progress></aside><article>'+$('panel').innerHTML+'</article>'
 $('title').focus({preventScroll:true})
}
function pick(i,j,k){responses[i][j]=k;ask(i,j+1)}
function recap(i,edit=false){
 if(responses[i].length!==6)return ''
 return responses[i].map((k,j)=>'<div class="answer"><small>'+words(i,j)[0]+'</small><strong>'+words(i,j)[k+1]+'</strong>'+(edit?'<button onclick="ask('+i+','+j+')" aria-label="'+t('Edit answer ','修改回答 ')+(j+1)+'">'+t('Edit','修改')+'</button>':'')+'</div>').join('')
}
function review(i){
 show(t('Review your answers','检查回答'),recap(i,true)+'<button class="cta" onclick="finish('+i+')">'+t('Continue','继续')+' →</button>')
 decorate(i,6)
}
function summary(i){
 return recap(i)?'<details><summary>'+t('Your six answers','你的六个回答')+'</summary>'+recap(i)+'</details>':''
}

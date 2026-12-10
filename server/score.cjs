const registry={
 RILP:'Architect|建筑师',RILF:'Inventor|发明家',SILP:'Director|指导者',SILF:'Innovator|创新者',
 RIVP:'Visionary|远见者',RIVF:'Dreamer|梦想家',SIVP:'Mentor|导师',SIVF:'Inspirer|启发者',
 RCLP:'Analyst|分析者',RCVP:'Guardian|守护者',SCLP:'Organiser|组织者',SCVP:'Supporter|支持者',
 RCLF:'Craftsman|工匠',RCVF:'Artist|艺术家',SCLF:'Adventurer|冒险家',SCVF:'Entertainer|表演者'}
function valid(i,x){
 return Array.isArray(x)&&x.length===[48,3,24][i]&&x.every((v,j)=>Number.isInteger(v)&&(i===1?v>=0&&v<(j<2?12:3):v>=1&&v<=5))
}
function score(i,x){
 if(!valid(i,x))throw Error('Invalid input')
 if(i===1){
 const [a,b,context]=x,d=Math.min(Math.abs(a-b),12-Math.abs(a-b))
 const e=[[90,55,95,50],[55,90,60,95],[95,60,90,55],[50,95,55,90]][a%4][b%4]
 const m=[[65,85,85],[85,65,80],[85,80,75]][a%3][b%3]
 return {a,b,context,d,pair:[a,b].sort((a,b)=>a-b).join('-'),index:Math.round((50*e+35*[85,65,90,50,95,55,70][d]+15*m)/100)}
 }
 const n=x.length/4
 const dims=Array.from({length:4},(_,j)=>(x.slice(j*n,j*n+n).reduce((s,v,k)=>s+(k%2?6-v:v),0)-n)*100/(4*n))
 if(i===2){
 const age=Math.round(20+dims.reduce((a,b)=>a+b)/10)
 return {dims,age,label:['Explorer|探索者','Free Spirit|自由灵魂','Balancer|平衡者','Curator|生活品鉴家','Steady Navigator|沉稳领航者'][Math.min(4,Math.floor((age-20)/8))]}
 }
 const code=dims.map((d,k)=>d===50?'X':(d>50?'SILP':'RCVF')[k]).join('')
 return {dims,code,label:registry[code]||'Mixed profile|混合型'}
}

module.exports = {score, valid};

import fs from 'node:fs/promises'
const ids=[114,126,1467,7160,11282,37951,36,39722,12382,120,449,6890,10484,820,2293,141,152,2832,825,3948,829,3589,15922,8778,5147]
await fs.mkdir('public/crests',{recursive:true})
for(let i=0;i<ids.length;i+=4)await Promise.all(ids.slice(i,i+4).map(async id=>{
try{
const r=await fetch('https://tmssl.akamaized.net/images/wappen/head/'+id+'.png',{signal:AbortSignal.timeout(10000)})
const b=Buffer.from(await r.arrayBuffer())
console.log('crest',id,r.status,b.length,b.toString('hex',0,8))
if(b.toString('hex',0,8)==='89504e470d0a1a0a'){
await fs.writeFile('public/crests/'+id+'.png',b)
await fs.writeFile('public/crests/'+id+'.txt',b.toString('base64'))
}
}catch(e){console.log('crest',id,e.message)}
}))
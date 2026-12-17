import fs from 'node:fs/promises'
import sharp from 'sharp'
const ids=[114,126,1467,7160,11282,37951,36,39722,12382,120,449,6890,10484,820,2293,141,152,2832,825,3948,829,3589,15922,8778,5147]
const countries=['Korea_Football_Association','Yemen_Football_Association','Vietnam_Football_Federation','United_Arab_Emirates_Football_Association']
async function get(url){
 const r=await fetch(url,{headers:{'User-Agent':'THEOH9/1.0 (https://www.theoh9.com; contact@theoh9.com)'},signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error(r.status+' '+url)
 return r
}
async function national(i){
 const html=await (await get('https://en.wikipedia.org/wiki/'+countries[i])).text()
 const urls=Array.from(html.matchAll(/<img[^>]*?src="(?:https:)?(\/\/[^"]+)"/gi),m=>m[1])
 console.log('candidates',i,urls.slice(0,7).join(' ').slice(0,1050))
 const img=urls.find(u=>/korea|KFA|yemen|YFA|Vietnam|VFF|UAE|Emirates|football/i.test(u)&&!(/flag_|kit_|icon|commons-logo/i.test(u))&&/^\/\/(upload|thumb)\.wikimedia\.org\//.test(u))
 console.log('crest source',i,img)
 if(!img||!/korea|KFA|yemen|YFA|Vietnam|VFF|UAE|Emirates|football/i.test(img)||/Flag_of/i.test(img))throw Error('no crest')
 const src='https:'+img.replace('thumb.wikimedia','upload.wikimedia').replace('/thumb/','/').replace(/\/[^/]+px-[^/]+$/,'')
 return sharp(Buffer.from(await (await get(src).catch(()=>get('https:'+img))).arrayBuffer())).resize(220,220,{fit:'inside'}).png().toBuffer()
}
await fs.mkdir('public/crests',{recursive:true})
for(let i=0;i<ids.length;i+=4)await Promise.all(ids.slice(i,i+4).map(async id=>{
try{
const idx=ids.indexOf(id)-21
const b=idx>=0?await national(idx):Buffer.from(await (await get('https://tmssl.akamaized.net/images/wappen/head/'+id+'.png')).arrayBuffer())
console.log('crest',id,b.length)
if(b.toString('hex',0,8)==='89504e470d0a1a0a'){
await fs.writeFile('public/crests/'+id+'.png',b)
await fs.writeFile('public/crests/'+id+'.txt',b.toString('base64'))
}
}catch(e){console.log('crest',id,e.message)}
}))
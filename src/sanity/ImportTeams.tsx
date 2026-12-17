import {useState} from 'react'
import {useClient} from 'sanity'
import {catalog,normalize} from './teams'

export default function ImportTeams(){
 const client=useClient({apiVersion:'2025-02-19'}).withConfig({useCdn:false,perspective:'raw'})
 const [busy,setBusy]=useState(false)
 const [status,setStatus]=useState('')
 async function run(){
 setBusy(true)
 try{
 const query='*[_type=="team"]{_id,name,"logo":logo.asset->url}'
 const existing=await client.fetch<Array<{_id:string;name?:string}>>(query)
 const tx=client.transaction()
 let count=0
 for(const t of catalog){
 const _id='oh9-team-'+t.id
 if(existing.some(r=>r._id.replace(/^drafts\./,'')===_id||normalize(r.name||'')===normalize(t.name)))continue
 setStatus(t.name+' · '+(count+1))
 const file=await fetch('/crests/'+t.id+'.png')
 if(!file.ok)throw Error(t.name)
 const asset=await client.assets.upload('image',await file.blob(),{filename:'oh9-'+t.id+'.png'})
 tx.createIfNotExists({_id,_type:'team',name:t.name,aliases:t.aliases,logo:{_type:'image',asset:{_type:'reference',_ref:asset._id}}})
 count++
 }
 if(count)await tx.commit({visibility:'sync'})
 const after=await client.fetch<Array<{_id:string;logo?:string}>>(query)
 setStatus('로고 연결 확인 '+catalog.filter(t=>after.some(r=>r._id==='oh9-team-'+t.id&&r.logo)).length+' / '+catalog.length)
 }catch(e){setStatus(String(e))}finally{setBusy(false)}
 }
 return <section><button disabled={busy} onClick={run}>팀 및 로고 일괄 등록</button><p>{status}</p></section>
}
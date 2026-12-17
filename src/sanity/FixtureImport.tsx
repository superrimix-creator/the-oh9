import ImportTeams from './ImportTeams'
import {useClient} from 'sanity'
import {useState} from 'react'
const fixtures:Array<{_id:string;_type:string;home:string;away:string;teamKey:string;status:string;season:string;competition:string;round:string;kickoff?:string;week?:string;played:boolean;minutes:number;goals:number;assists:number}>=[
  {
    "_id": "oh9-2627-sl16",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R16",
    "home": "Beşiktaş",
    "away": "Çaykur Rizespor",
    "kickoff": "2026-12-20T16:00:00Z"
  },
  {
    "_id": "oh9-2627-sl17",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R17",
    "home": "Göztepe",
    "away": "Beşiktaş",
    "kickoff": "2027-01-17T16:00:00Z"
  },
  {
    "_id": "oh9-2627-sl18",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R18",
    "home": "Eyüpspor",
    "away": "Beşiktaş",
    "kickoff": "2027-01-24T16:00:00Z"
  },
  {
    "_id": "oh9-2627-sl19",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R19",
    "home": "Beşiktaş",
    "away": "Alanyaspor",
    "kickoff": "2027-02-01T17:00:00Z"
  },
  {
    "_id": "oh9-2627-sl20",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R20",
    "home": "Çorumspor",
    "away": "Beşiktaş",
    "week": "2027-02-07"
  },
  {
    "_id": "oh9-2627-sl21",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R21",
    "home": "Beşiktaş",
    "away": "Fenerbahçe",
    "week": "2027-02-14"
  },
  {
    "_id": "oh9-2627-sl22",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R22",
    "home": "Erzurumspor",
    "away": "Beşiktaş",
    "week": "2027-02-21"
  },
  {
    "_id": "oh9-2627-sl23",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R23",
    "home": "Beşiktaş",
    "away": "Amed Sportif Faaliyetler",
    "week": "2027-02-28"
  },
  {
    "_id": "oh9-2627-sl24",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R24",
    "home": "Kocaelispor",
    "away": "Beşiktaş",
    "week": "2027-03-07"
  },
  {
    "_id": "oh9-2627-sl25",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R25",
    "home": "Beşiktaş",
    "away": "Trabzonspor",
    "week": "2027-03-14"
  },
  {
    "_id": "oh9-2627-sl26",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R26",
    "home": "Başakşehir",
    "away": "Beşiktaş",
    "week": "2027-03-21"
  },
  {
    "_id": "oh9-2627-sl27",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R27",
    "home": "Beşiktaş",
    "away": "Kasımpaşa",
    "week": "2027-04-04"
  },
  {
    "_id": "oh9-2627-sl28",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R28",
    "home": "Gençlerbirliği",
    "away": "Beşiktaş",
    "week": "2027-04-11"
  },
  {
    "_id": "oh9-2627-sl29",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R29",
    "home": "Beşiktaş",
    "away": "Konyaspor",
    "week": "2027-04-18"
  },
  {
    "_id": "oh9-2627-sl30",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R30",
    "home": "Galatasaray",
    "away": "Beşiktaş",
    "week": "2027-04-25"
  },
  {
    "_id": "oh9-2627-sl31",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R31",
    "home": "Samsunspor",
    "away": "Beşiktaş",
    "week": "2027-05-02"
  },
  {
    "_id": "oh9-2627-sl32",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R32",
    "home": "Beşiktaş",
    "away": "Gaziantep FK",
    "week": "2027-05-09"
  },
  {
    "_id": "oh9-2627-sl33",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R33",
    "home": "Çaykur Rizespor",
    "away": "Beşiktaş",
    "week": "2027-05-16"
  },
  {
    "_id": "oh9-2627-sl34",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Turkish Süper Lig",
    "round": "R34",
    "home": "Beşiktaş",
    "away": "Göztepe",
    "week": "2027-05-23"
  },
  {
    "_id": "oh9-2627-cup5",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "Ziraat Türkiye Kupası",
    "round": "R5",
    "home": "Beşiktaş",
    "away": "Eskişehirspor",
    "kickoff": "2026-12-24T17:30:00Z"
  },
  {
    "_id": "oh9-2627-el7",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "UEFA Europa League",
    "round": "MD7",
    "home": "Beşiktaş",
    "away": "Union Saint-Gilloise",
    "kickoff": "2027-01-21T17:45:00Z"
  },
  {
    "_id": "oh9-2627-el8",
    "_type": "match",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled",
    "teamKey": "besiktas",
    "season": "2026/27",
    "competition": "UEFA Europa League",
    "round": "MD8",
    "home": "Omonia",
    "away": "Beşiktaş",
    "kickoff": "2027-01-28T20:00:00Z"
  },
  {
    "_id": "oh9-ac27-1",
    "_type": "match",
    "teamKey": "korea",
    "season": "2027",
    "competition": "AFC Asian Cup",
    "round": "Group E · MD1",
    "home": "Korea Republic",
    "away": "Yemen",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled"
  },
  {
    "_id": "oh9-ac27-2",
    "_type": "match",
    "teamKey": "korea",
    "season": "2027",
    "competition": "AFC Asian Cup",
    "round": "Group E · MD2",
    "home": "Korea Republic",
    "away": "Vietnam",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled"
  },
  {
    "_id": "oh9-ac27-3",
    "_type": "match",
    "teamKey": "korea",
    "season": "2027",
    "competition": "AFC Asian Cup",
    "round": "Group E · MD3",
    "home": "UAE",
    "away": "Korea Republic",
    "played": false, "minutes": 0, "goals": 0, "assists": 0, "status": "scheduled"
  }
]
export default function FixtureImport(){
 const client=useClient({apiVersion:'2025-02-19'}).withConfig({useCdn:false,perspective:'raw'})
 const [msg,set]=useState('')
 async function run(){
 set('등록 중')
 try{
 const read=()=>client.fetch<Array<{_id:string;home?:string;away?:string;season?:string;competition?:string;round?:string}>>('*[_type=="match"]{_id,home,away,season,competition,round}')
 const rows=await read()
 const clean=(v?:string)=>(v||'').normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'')
 const missing=fixtures.filter(f=>!rows.some(r=>r._id.replace(/^drafts\./,'')===f._id||((!r.season||r.season===f.season)&&clean(r.home)===clean(f.home)&&clean(r.away)===clean(f.away)&&(!r.competition||clean(r.competition)===clean(f.competition)))))
 if(missing.length){
 const tx=client.transaction()
 missing.forEach(f=>tx.createIfNotExists(f))
 await tx.commit({visibility:'sync'})
 }
 const after=await read()
 set('등록 ID 확인 '+fixtures.filter(f=>after.some(r=>r._id===f._id)).length+' / '+fixtures.length+' · 기존 문서와 초안은 유지됩니다.')
 }catch(e){set(String(e))}
 }
 return <div style={{padding:30,overflow:'auto',height:'100%'}}>
 <ImportTeams/>
 <h2>2026.12.17 기준 경기 일정</h2>
 <button disabled={msg==='등록 중'} onClick={run}>누락 일정 등록 및 공개 ({fixtures.length}경기 대조)</button>
 <p role="status">{msg}</p>
 {fixtures.map(f=><p key={f._id}>{f.round} · {f.home} vs {f.away} · {f.kickoff?new Date(f.kickoff).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})+' KST':f.week?f.week+' 주간':'일정 미정'}</p>)}
 </div>
}
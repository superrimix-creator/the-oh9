import type {Fixture} from './matches'
export function totals(matches:Fixture[],team:string,lang:number){
 const sums=new Map<string,number[]>(),seen=new Set<string>()
 for(const m of matches){
 if(!team||m.teamKey!==team||!m.season||m.status!=='finished'||typeof m.played!=='boolean')continue
 const key=[m.season,m.competition,m.home,m.away,m.round||m.kickoff].join('|').toLowerCase().replace(/\s/g,'')
 if(seen.has(key))continue
 const nums=[m.minutes??0,m.goals??0,m.assists??0]
 if(m.played&&(!Number.isInteger(m.minutes)||nums.some(n=>!Number.isInteger(n)||n<0)))continue
 seen.add(key)
 const values=sums.get(m.season)||[0,0,0,0]
 if(m.played)[1,...nums].forEach((v,i)=>values[i]+=v)
 sums.set(m.season,values)
 }
 return Array.from(sums,([season,values])=>({name:season+' / '+['Recorded matches','입력 경기 합계','Kaydedilen maçlar'][lang],values})).reverse()
}
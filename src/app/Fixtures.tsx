import type {Fixture} from '@/sanity/lib/matches';

const states = {
  finished:['Full time','경기 종료','Maç sonu'],
  scheduled:['Scheduled','예정','Planlandı'],
  postponed:['Postponed','연기','Ertelendi'],
  cancelled:['Cancelled','취소','İptal']
};
function clock(value:string,timeZone:string){
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(value));
  const get=(key:string)=>parts.find(p=>p.type===key)?.value;
  return get('year')+'.'+get('month')+'.'+get('day')+'  '+get('hour')+':'+get('minute');
}
function Team({name,logo}:{name:string;logo?:string}){
  return <span className="side">{logo && <i aria-hidden="true" style={{backgroundImage:'url("'+logo+(logo.startsWith('/')?'':'?w=120&fit=max')+'")'}}/>}{name}</span>
}
export default function Fixtures({matches,lang,now}:{matches:Fixture[];lang:number;now:number}){
  if(!matches.length)return null;
  const future=matches.filter(m=>m.status==='scheduled' && (!m.kickoff||Date.parse(m.kickoff)>=now));
  const others=matches.filter(m=>!future.includes(m)).reverse();
  const sorted=[...future,...others];
  function card(m:Fixture){
    const ended=m.status==='finished';
    const past=m.status==='scheduled' && m.kickoff && Date.parse(m.kickoff)<now;
    const score=ended && m.homeScore!=null && m.awayScore!=null;
    return <article key={m.id} className="matchRow">
      <div><small>{[m.competition,m.round].filter(Boolean).join(' · ')}</small>
        {m.kickoff?<time dateTime={m.kickoff}>{clock(m.kickoff,'Asia/Seoul')} KST<br/>{clock(m.kickoff,'Europe/Istanbul')} TRT</time>:<span>{m.week?['Week ending ','주간 예정 · ','Hafta sonu '][lang]+m.week:['Date TBD','일정 미정','Tarih belirsiz'][lang]}</span>}
      </div>
      <div className="pair"><Team name={m.home} logo={m.homeLogo}/><b>{score?m.homeScore+' : '+m.awayScore:'VS'}</b><Team name={m.away} logo={m.awayLogo}/></div>
      <div><small>{past?['Awaiting result','결과 확인 중','Sonuç bekleniyor'][lang]:states[m.status]?.[lang]}</small>
        <span>{[m.stadium,m.broadcast].filter(Boolean).join(' · ')}</span>
      </div>
    </article>
  }
  return <section id="fixtures" aria-label="Matches">
    <h2>{['Matches','경기 일정 및 결과','Maçlar'][lang]}</h2>
    {sorted.slice(0,2).map(card)}
    {sorted.length>2 && <details><summary>{['More matches','경기 더 보기','Diğer maçlar'][lang]} ({sorted.length-2})</summary>{sorted.slice(2).map(card)}</details>}
  </section>
}

'use client';
import {totals} from '@/sanity/lib/totals';
import Fixtures from './Fixtures';
import type {Fixture} from '@/sanity/lib/matches';
import type {CareerItem} from '@/sanity/lib/career';
import type {Photo} from '@/types/content';
const image=(url:string)=>({backgroundImage:'url("'+url+'")'});
import Arrow from './Arrow';
import {useState,useRef} from 'react';
import type { ReactNode } from 'react';

const bg = (path:string) => ({backgroundImage:'url(/pt-'+path+')'});
const photos = ['besiktas-celebration','besiktas-portrait','besiktas-match','match-detail','match-moment'];
const photo = (i:number) => ({backgroundImage:'url(/images/editorial/'+photos[i]+'.jpg)'});
// Domestic league only. Opta Analyst player 11712, career + current season, 2026-12-17.
// Besiktas 13/1087/6/1 + 12/340/5/2. Suwon includes both spells.
const clubStats: Record<string, number[]> = {
  besiktas: [25,1427,11,3],
  genk: [56,1720,15,5],
  celtic: [36,1110,11,0],
  'sangju gimcheon': [38,1360,7,3],
  suwon: [49,2593,13,3],
};
const statLabels = [
  ['Apps','Minutes','Goals','Assists','League only'],
  ['출전','출전 시간(분)','득점','도움','리그 기준'],
  ['Maç','Dakika','Gol','Asist','Lig maçları']
];
const teams = [
 ['2026 —','BEŞIKTAŞ JK','ISTANBUL · TÜRKİYE','besiktas','tr'],
 ['2024 — 2026','KRC GENK','GENK · BELGIUM','genk','be'],
 ['2023 — 2024','CELTIC FC','GLASGOW · SCOTLAND','celtic','gb-sct'],
 ['2020 — 2021','SANGJU · GIMCHEON SANGMU','MILITARY SERVICE · KOREA','sangju gimcheon','kr'],
 ['2019 — 2022','SUWON SAMSUNG BLUEWINGS','SUWON · KOREA','suwon','kr'],
 ['2022 —','REPUBLIC OF KOREA','NATIONAL TEAM · KOREA','korea','kr']
];
const labels = [
 ['Player','Career','Gallery','Media','Contact','Explore','All','Club','National team','The independent management company representing Oh Hyeongyu.','Forward'],
 ['선수','커리어','갤러리','미디어','문의','자세히 보기','전체','소속팀','국가대표','THE OH9은 오현규 선수를 매니지먼트합니다.','공격수'],
 ['Oyuncu','Kariyer','Galeri','Medya','İletişim','Keşfet','Tümü','Kulüp','Millî takım','THE OH9, Oh Hyeongyu’yu temsil eden bağımsız menajerlik şirketidir.','Forvet']
];
export default function Platinum({children,career,gallery,matches,now,cover}:{children:ReactNode;cover?:string;career:CareerItem[];gallery:Photo[];matches:Fixture[];now:number}){
 const [openClub,setOpenClub]=useState<string | null>(null);
 const [lang,setLang]=useState(0), [scene,setScene]=useState(0);
 const [filter,setFilter]=useState(0), [index,setIndex]=useState(0);
 const menu=useRef<HTMLDialogElement>(null), viewer=useRef<HTMLDialogElement>(null);
 const t=labels[lang];
 const rows=career.length?career.map(item=>{
   const preset=teams.find(row=>item.teamKey?row[3]===item.teamKey:row[1].normalize('NFKD').replace(/\p{M}/gu,'')===item.club.toUpperCase().normalize('NFKD').replace(/\p{M}/gu,'') || (item.national && row[3]==='korea'));
   return {year:item.years,team:item.club,city:item.place||'',marks:preset?.[3]||'',flag:preset?.[4]||'',item}
 }):teams.map(([year,team,city,marks,flag])=>({year,team,city,marks,flag,item:undefined as CareerItem|undefined}));
 const cards=gallery;
 const cats=['ALL','CLUB','NATIONAL TEAM','TRAINING','LIFESTYLE'];
 const catLabels=[t[6],t[7],t[8],['Training','훈련','Antrenman'][lang],['Other','기타','Diğer'][lang]];
 const visible=cards.map((_,i)=>i).filter(i=>!filter||cards[i].category===cats[filter]);
 const galleryImage=(i:number)=>cards[i]?image(cards[i].src):undefined;
 const activeClub=career.find(c=>c.current&&!c.national)?.club||'Beşiktaş JK';
 const step=(n:number)=>setIndex((index+n+visible.length)%visible.length);
 return <main id="main-content" className="oh" lang={['en','ko','tr'][lang]}>
 <link rel="stylesheet" href="/pt-site.css?v=20261218b" precedence="platinum" />

 <section id="top" className={'ohHero scene'+scene}>
 <header><a href="#top" aria-label="THE OH9"><span className="monogram"/></a><div className="tools">
 {['EN','KR','TR'].map((s,i)=><button key={s} aria-pressed={lang===i} onClick={()=>setLang(i)}>{s}</button>)}
 <button className="menuButton" onClick={()=>menu.current?.showModal()}>MENU <i/></button></div></header>
 <div className="canvas" key={scene}>{scene===0?<><div className="nine">9</div><div className="cut" role="img" aria-label="Oh Hyeongyu"/></>:<div className="sceneImage" style={scene===2&&cover?image(cover):photo(scene===1?0:2)}/>}</div>
 <div className="headline"><div className="meta">{scene===2?'THE OH9　 /　 PRESS':activeClub+'　 /　 '+t[10]}</div>
 <h1>{scene===0?<>OH<br/>HYEONGYU</>:scene===1?(lang?t[1]:<>CLUB<br/>CAREER</>):t[3]}</h1>
 <a className="explore" href={scene===2?'#press':'#player'}>{t[5]} <Arrow/></a></div>
 <div className="rail"><div className="sceneTabs">{[0,1,2].map(i=><button key={i} aria-pressed={i===scene} onClick={()=>setScene(i)}>0{i+1}</button>)}</div><button aria-label="Previous slide" onClick={()=>setScene((scene+2)%3)}><Arrow back/></button><button aria-label="Next slide" onClick={()=>setScene((scene+1)%3)}><Arrow/></button></div></section>
 <Fixtures matches={matches} lang={lang} now={now}/>
 <section className="profile pad" id="player"><div className="meta">01　 /　 {t[0]}</div><h2>{t[1]}</h2>
 {rows.map(({year,team,city,marks,flag,item},rowIndex)=>{
   const key=item?.id || marks;
   const records=item?.records?.filter(r=>[r.apps,r.minutes,r.goals,r.assists].every(Number.isFinite)) ?? [];
   const stats=records.map(r=>({name:[r.season,r.scope,r.asOf].filter(Boolean).join(' / '),values:[r.apps,r.minutes,r.goals,r.assists]}));
   if(!records.length && clubStats[marks]) stats.push({name:statLabels[lang][4]+' / 2026.12.17',values:clubStats[marks]});
   // Senior caps and goals through the Qatar friendly, 17 Nov 2026.
   if(!records.length && (marks==='korea'||item?.national)) stats.push({
     name:['Senior internationals','A매치 통산','A Milli Takım'][lang]+' / 2026.11.17',
     values:[36,9]
   });
   stats.unshift(...totals(matches,marks,lang));
   const expanded=openClub===key;
   const id='stats-'+rowIndex;
   const row=<>
     <small className="period">{year}</small>
     <span className="teamName">{team}<small>{city}</small></span>
     <span className="badges">{item?.logo?<span style={image(item.logo)}/>:marks.split(' ').filter(Boolean).map(m=><span key={m} style={bg(m+'.png')}/>)}</span>
     <span className="countryFlag" style={item?.flag?image(item.flag):flag?bg(flag+'.png'):undefined}/>
   </>;
   return <div key={key} className="careerLine">
     {stats.length ? <>
       <button type="button" className="entry" aria-expanded={expanded} aria-controls={id}
         onClick={()=>setOpenClub(expanded?null:key)}>
         {row}<span className="toggleStat" aria-hidden="true"/>
       </button>
       <div id={id} className="statsReveal" aria-hidden={!expanded}>
         <div>{stats.map((record,j)=><div className="statsPanel" style={record.values.length===2?{gridTemplateColumns:"repeat(2,1fr)"}:undefined} key={j}>
           <small className="statScope">{record.name}</small>
           {record.values.map((value,i)=><div className="metric" key={i}>
             <strong>{value.toLocaleString(lang===2?'tr-TR':'en-US')}</strong>
             <small>{statLabels[lang][record.values.length===2?i*2:i]}</small>
           </div>)}
         </div>)}</div>
       </div>
     </> : <div className="entry">{row}</div>}
   </div>
 })}</section>
 <section className="pad" id="gallery"><div className="meta">02　 /　 THE OH9</div><h2>{t[2]}</h2>
 {!cards.length && <p>{['No published photos','공개된 사진이 없습니다','Yayınlanmış fotoğraf yok'][lang]}</p>}<div className="tabs">{[0,1,2,3,4].filter(i=>!i||cards.some(c=>c.category===cats[i])).map(i=><button key={i} aria-pressed={filter===i} onClick={()=>{setIndex(0);setFilter(i)}}>{catLabels[i]}</button>)}</div>
 <div className="grid" id="photos">{visible.map((i,j)=><button key={i} onClick={()=>{setIndex(j);viewer.current?.showModal()}}><span style={galleryImage(i)}/><small>{String(i+1).padStart(2,'0')} / {cards[i].club}</small></button>)}</div></section>
 <div id="press">{children}</div>
 <footer className="pad" id="agency"><div className="meta">04　 /　 SEOUL · ISTANBUL</div><h2>THE OH9</h2><p>{t[9]}</p><div id="contact"><div className="meta">{t[4]}</div><a href="mailto:contact@theoh9.com">contact@theoh9.com ↗</a><div className="socialLinks"><a href="https://www.instagram.com/oh.hyeongyu/" aria-label="Instagram"><span className="igGlyph"/></a><a href="https://www.tiktok.com/@ohhyeongyu09" aria-label="TikTok"><span className="ttGlyph"/></a></div></div><div className="end"><small>© THE OH9</small><a href="#top">↑ TOP</a></div></footer>
 <dialog className="overlay" ref={menu} style={cover?{backgroundImage:'linear-gradient(90deg,#090a0c 29%,#090a0c30),url("'+cover+'")'}:undefined}><button className="exit" onClick={()=>menu.current?.close()}>CLOSE ×</button><nav>{matches.length>0 && <a href="#fixtures" onClick={()=>menu.current?.close()}><small>•</small>{['Matches','경기 일정','Maçlar'][lang]}</a>}{['player','gallery','press','agency','contact'].map((s,i)=><a key={s} href={'#'+s} onClick={()=>menu.current?.close()}><small>0{i+1}</small>{[t[0],t[2],t[3],'THE OH9',t[4]][i]}</a>)}</nav></dialog>
 <dialog className="viewer" ref={viewer} onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}><button className="exit" onClick={()=>viewer.current?.close()}>CLOSE ×</button><div className="fullPic" style={galleryImage(visible[index])}/><div className="pager"><button aria-label="Previous photo" onClick={()=>step(-1)}><Arrow back/></button>{index+1} / {visible.length}<button aria-label="Next photo" onClick={()=>step(1)}><Arrow/></button></div></dialog>
 </main>;
}

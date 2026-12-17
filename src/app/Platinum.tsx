'use client';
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
export default function Platinum({children}:{children:ReactNode}){
 const [openClub,setOpenClub]=useState<string | null>(null);
 const [lang,setLang]=useState(0), [scene,setScene]=useState(0);
 const [filter,setFilter]=useState(0), [index,setIndex]=useState(0);
 const menu=useRef<HTMLDialogElement>(null), viewer=useRef<HTMLDialogElement>(null);
 const t=labels[lang];
 const visible=photos.map((_,i)=>i).filter(i=>!filter || (i<3?1:2)===filter);
 const step=(n:number)=>setIndex((index+n+visible.length)%visible.length);
 return <main id="main-content" className="oh" lang={['en','ko','tr'][lang]}>
 <link rel="stylesheet" href="/pt-site.css" precedence="platinum" />

 <section id="top" className={'ohHero scene'+scene}>
 <header><a href="#top" aria-label="THE OH9"><span className="monogram"/></a><div className="tools">
 {['EN','KR','TR'].map((s,i)=><button key={s} aria-pressed={lang===i} onClick={()=>setLang(i)}>{s}</button>)}
 <button className="menuButton" onClick={()=>menu.current?.showModal()}>MENU <i/></button></div></header>
 <div className="canvas" key={scene}>{scene===0?<><div className="nine">9</div><div className="cut" role="img" aria-label="Oh Hyeongyu"/></>:<div className="sceneImage" style={photo(scene===1?0:2)}/>}</div>
 <div className="headline"><div className="meta">{scene===2?'THE OH9　 /　 PRESS':'Beşiktaş JK　 /　 '+t[10]}</div>
 <h1>{scene===0?<>OH<br/>HYEONGYU</>:scene===1?(lang?t[1]:<>CLUB<br/>CAREER</>):t[3]}</h1>
 <a className="explore" href={scene===2?'#press':'#player'}>{t[5]} <Arrow/></a></div>
 <div className="rail"><div className="sceneTabs">{[0,1,2].map(i=><button key={i} aria-pressed={i===scene} onClick={()=>setScene(i)}>0{i+1}</button>)}</div><button aria-label="Previous slide" onClick={()=>setScene((scene+2)%3)}><Arrow back/></button><button aria-label="Next slide" onClick={()=>setScene((scene+1)%3)}><Arrow/></button></div></section>
 <section className="profile pad" id="player"><div className="meta">01　 /　 {t[0]}</div><h2>{t[1]}</h2>
 {teams.map(([year,team,city,marks,flag])=>{
   const stats=clubStats[marks];
   const expanded=openClub===marks;
   const id='stats-'+marks.split(' ')[0];
   const row=<>
     <small className="period">{year}</small>
     <span className="teamName">{team}<small>{city}</small></span>
     <span className="badges">{marks.split(' ').map(m=><span key={m} style={bg(m+'.png')}/>)}</span>
     <span className="countryFlag" style={bg(flag+'.png')}/>
   </>;
   return <div key={team} className="careerLine">
     {stats ? <>
       <button type="button" className="entry" aria-expanded={expanded} aria-controls={id}
         onClick={()=>setOpenClub(expanded?null:marks)}>
         {row}<span className="toggleStat" aria-hidden="true"/>
       </button>
       <div id={id} className="statsReveal" aria-hidden={!expanded}>
         <div><div className="statsPanel">
           <small className="statScope">{statLabels[lang][4]}{marks==='besiktas' && '  /  2026.12.17'}</small>
           {stats.map((value,i)=><div className="metric" key={i}>
             <strong>{value.toLocaleString(lang===2?'tr-TR':'en-US')}</strong>
             <small>{statLabels[lang][i]}</small>
           </div>)}
         </div></div>
       </div>
     </> : <div className="entry">{row}</div>}
   </div>
 })}</section>
 <section className="pad" id="gallery"><div className="meta">02　 /　 THE OH9</div><h2>{t[2]}</h2>
 <div className="tabs">{[0,1,2].map(i=><button key={i} aria-pressed={filter===i} onClick={()=>{setIndex(0);setFilter(i)}}>{t[6+i]}</button>)}</div>
 <div className="grid" id="photos">{visible.map((i,j)=><button key={i} onClick={()=>{setIndex(j);viewer.current?.showModal()}}><span style={photo(i)}/><small>0{i+1} / {i<3?teams[0][1]:teams[5][1]}</small></button>)}</div></section>
 <div id="press">{children}</div>
 <footer className="pad" id="agency"><div className="meta">04　 /　 SEOUL · ISTANBUL</div><h2>THE OH9</h2><p>{t[9]}</p><div id="contact"><div className="meta">{t[4]}</div><a href="mailto:contact@theoh9.com">contact@theoh9.com ↗</a><div className="socialLinks"><a href="https://www.instagram.com/oh.hyeongyu/" aria-label="Instagram"><span className="igGlyph"/></a><a href="https://www.tiktok.com/@ohhyeongyu09" aria-label="TikTok"><span className="ttGlyph"/></a></div></div><div className="end"><small>© THE OH9</small><a href="#top">↑ TOP</a></div></footer>
 <dialog className="overlay" ref={menu}><button className="exit" onClick={()=>menu.current?.close()}>CLOSE ×</button><nav>{['player','gallery','press','agency','contact'].map((s,i)=><a key={s} href={'#'+s} onClick={()=>menu.current?.close()}><small>0{i+1}</small>{[t[0],t[2],t[3],'THE OH9',t[4]][i]}</a>)}</nav></dialog>
 <dialog className="viewer" ref={viewer} onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}><button className="exit" onClick={()=>viewer.current?.close()}>CLOSE ×</button><div className="fullPic" style={photo(visible[index])}/><div className="pager"><button aria-label="Previous photo" onClick={()=>step(-1)}><Arrow back/></button>{index+1} / {visible.length}<button aria-label="Next photo" onClick={()=>step(1)}><Arrow/></button></div></dialog>
 </main>;
}

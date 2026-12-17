import {defineField, defineType} from 'sanity'

export const matchType = defineType({
  name:'match', title:'Matches · 경기 일정 및 결과', type:'document',
  initialValue:{status:'scheduled',played:false,teamKey:'besiktas',season:'2026/27'},
  fields:[
    defineField({name:'teamKey',title:'소속',type:'string',options:{list:['besiktas','korea','genk','celtic','suwon','sangju gimcheon']},validation:r=>r.required()}),
    defineField({name:'season',title:'시즌 또는 대표팀 연도',type:'string',validation:r=>r.required()}),
    defineField({name:'week',title:'잠정 주간 기준일 (일요일)',type:'date',description:'확정 킥오프가 있으면 무시됩니다. 둘 다 비우면 일정 미정입니다.'}),
    defineField({name:'competition',title:'대회명',type:'string',validation:r=>r.required()}),
    defineField({name:'round',title:'라운드',type:'string'}),
    defineField({name:'kickoff',title:'킥오프',type:'datetime',description:'입력 화면의 시간대를 확인하세요. 홈페이지에는 한국과 튀르키예 시각이 함께 표시됩니다.',validation:r=>r.custom((v,c)=>c.document?.status==='finished'&&!v?'종료 경기 일시가 필요합니다':true)}),
    defineField({name:'home',title:'홈팀',type:'string',validation:r=>r.required()}),
    defineField({name:'homeLogo',title:'홈팀 로고 (선택)',description:'비워두면 팀 이름 또는 별칭으로 자동 연결됩니다. 여기에 올린 로고는 이 경기에만 적용됩니다.',type:'image'}),
    defineField({name:'away',title:'원정팀',type:'string',validation:r=>r.required()}),
    defineField({name:'awayLogo',title:'원정팀 로고 (선택)',description:'비워두면 팀 이름 또는 별칭으로 자동 연결됩니다. 여기에 올린 로고는 이 경기에만 적용됩니다.',type:'image'}),
    defineField({name:'stadium',title:'경기장',type:'string'}),
    defineField({name:'broadcast',title:'중계사',type:'string'}),
    defineField({name:'status',title:'상태',type:'string',options:{list:[
      {title:'예정',value:'scheduled'},{title:'종료',value:'finished'},
      {title:'연기',value:'postponed'},{title:'취소',value:'cancelled'}
    ],layout:'radio'},validation:r=>r.required()}),
    defineField({name:'played',type:'boolean',title:'오현규 출전 여부 (미출전은 끔)',options:{layout:'checkbox'},hidden:({document})=>document?.status!=='finished',validation:r=>r.custom((v,c)=>c.document?.status==='finished'&&v==null?'출전 여부를 선택하세요':true)}),
    ...['minutes','goals','assists'].map((name,i)=>defineField({name,title:['출전 시간 (분)','골','도움'][i],type:'number',initialValue:0,hidden:({document})=>document?.status!=='finished'||!document.played,validation:r=>r.integer().min(0).custom((v,c)=>c.document?.status==='finished'&&c.document.played&&v==null?'0 또는 기록을 입력하세요':true)})),
    ...['homeScore','awayScore'].map((name,i)=>defineField({
      name,title:i?'원정팀 득점':'홈팀 득점',type:'number',
      hidden:({document})=>document?.status!=='finished',
      validation:r=>r.min(0).integer().custom((v,ctx)=>ctx.document?.status==='finished' && v==null?'종료 경기의 점수를 입력하세요.':true)
    }))
  ],
  preview:{select:{home:'home',away:'away',date:'kickoff',media:'homeLogo',competition:'competition'},
    prepare({home,away,date,media,competition}){return {title:[home,away].join(' vs '),media,
      subtitle:[competition,date && new Date(date).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})+' KST'].filter(Boolean).join(' · ')}}}
})

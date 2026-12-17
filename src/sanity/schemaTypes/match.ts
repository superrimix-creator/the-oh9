import {defineField, defineType} from 'sanity'

export const matchType = defineType({
  name:'match', title:'Matches · 경기 일정 및 결과', type:'document',
  initialValue:{status:'scheduled'},
  fields:[
    defineField({name:'competition',title:'대회명',type:'string',validation:r=>r.required()}),
    defineField({name:'round',title:'라운드',type:'string'}),
    defineField({name:'kickoff',title:'킥오프',type:'datetime',description:'입력 화면의 시간대를 확인하세요. 홈페이지에는 한국과 튀르키예 시각이 함께 표시됩니다.',validation:r=>r.required()}),
    defineField({name:'home',title:'홈팀',type:'string',validation:r=>r.required()}),
    defineField({name:'homeLogo',title:'홈팀 로고',type:'image'}),
    defineField({name:'away',title:'원정팀',type:'string',validation:r=>r.required()}),
    defineField({name:'awayLogo',title:'원정팀 로고',type:'image'}),
    defineField({name:'stadium',title:'경기장',type:'string'}),
    defineField({name:'broadcast',title:'중계사',type:'string'}),
    defineField({name:'status',title:'상태',type:'string',options:{list:[
      {title:'예정',value:'scheduled'},{title:'종료',value:'finished'},
      {title:'연기',value:'postponed'},{title:'취소',value:'cancelled'}
    ],layout:'radio'},validation:r=>r.required()}),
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

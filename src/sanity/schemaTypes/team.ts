import {defineField,defineType} from 'sanity'
export const teamType=defineType({
 name:'team',type:'document',title:'Teams · 팀 관리',
 fields:[
 defineField({name:'name',type:'string',title:'팀 이름',validation:r=>r.required()}),
 defineField({name:'aliases',type:'array',title:'별칭 · 한글명, 약칭 등',of:[{type:'string'}],options:{layout:'tags'},validation:r=>r.unique()}),
 defineField({name:'logo',type:'image',title:'엠블럼',validation:r=>r.required()})
 ],
 preview:{select:{title:'name',media:'logo'}}
})
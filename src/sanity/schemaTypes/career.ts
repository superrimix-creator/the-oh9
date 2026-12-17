import {defineArrayMember, defineField, defineType} from "sanity";

export const careerType = defineType({
  name: "career",
  title: "Career",
  type: "document",

  fields: [
    defineField({name:'showOnWebsite',type:'boolean',title:'홈페이지에 적용',initialValue:false,
      description:'켜고 발행하면 아래 목록이 홈페이지 기본 목록을 대체합니다. 모든 항목과 순서를 확인하세요. 끄면 기본 목록으로 돌아갑니다.'}),
    defineField({
      name: "items",
      title: "Career",
      type: "array",

      of: [
        defineArrayMember({
          type: "object",

          fields: [
            defineField({name:'teamKey',title:'기본 로고 및 국기',type:'string',options:{list:[
              {title:'베식타시',value:'besiktas'},{title:'헹크',value:'genk'},{title:'셀틱',value:'celtic'},
              {title:'상주·김천',value:'sangju gimcheon'},{title:'수원',value:'suwon'},{title:'대한민국',value:'korea'},
              {title:'직접 등록',value:'custom'}
            ]}}),
            defineField({name:'logo',title:'팀 로고 직접 등록',type:'image'}),
            defineField({name:'flag',title:'국기 직접 등록',type:'image'}),
            defineField({name:'records',title:'시즌별 기록 · 국가대표 포함',type:'array',
              description:'시즌과 대회 범위를 적어주세요. 드래그한 순서대로 표시됩니다.',
              of:[defineArrayMember({type:'object',name:'seasonStats',fields:[
                defineField({name:'season',title:'시즌 또는 통산',type:'string',validation:r=>r.required()}),
                defineField({name:'scope',title:'집계 범위 (리그, 전체 대회, A매치 등)',type:'string',validation:r=>r.required()}),
                defineField({name:'asOf',title:'기준일',type:'date'}),
                ...['apps','minutes','goals','assists'].map((name,i)=>defineField({
                  name,title:['출전 경기','출전 시간(분)','득점','도움'][i],type:'number',validation:r=>r.integer().min(0).required()
                }))
              ],preview:{select:{title:'season',subtitle:'scope'}}})]
            }),
            defineField({
              name: "years",
              title: "Years",
              type: "string",
              validation: Rule => Rule.required(),
            }),

            defineField({
              name: "club",
              title: "Club",
              type: "string",
              validation: Rule => Rule.required(),
            }),

            defineField({
              name: "place",
              title: "Place",
              type: "string",
            }),

            defineField({
              name: "current",
              title: "Current Club",
              type: "boolean",
              initialValue: false,
            }),

            defineField({
              name: "national",
              title: "National Team",
              type: "boolean",
              initialValue: false,
            }),
          ],

          preview: {
            select: {
              title: "club",
              subtitle: "years",
            },
          },
        }),
      ],
    }),
  ],

  preview: {
    prepare() {
      return {
        title: "Career",
      };
    },
  },
});
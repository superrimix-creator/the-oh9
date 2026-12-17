import {defineArrayMember, defineField, defineType} from "sanity";

export const careerType = defineType({
  name: "career",
  title: "Career",
  type: "document",

  fields: [
    defineField({name:'showOnWebsite',type:'boolean',title:'홈페이지에 적용',initialValue:true,
      description:'미설정 시 공개됩니다. 팀을 열어 출전 경기·시간·골·도움을 입력하고 발행하세요. 끄면 기본 이력만 표시됩니다.'}),
    defineField({
      name: "items",
      title: "팀별 경력 및 경기 기록",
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
            defineField({name:'records',title:'경기 수 · 출전 시간 · 골 · 도움',type:'array',
              description:'시즌 또는 통산과 대회 범위를 입력하세요. 경기별 자동 합계와 별도로 표시됩니다. 드래그한 순서대로 표시됩니다.',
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
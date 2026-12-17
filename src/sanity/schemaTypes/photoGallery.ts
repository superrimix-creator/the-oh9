import {
  defineArrayMember,
  defineField,
  defineType,
} from 'sanity'

type PhotoItem = {
  featured?: boolean
}

export const photoGalleryType = defineType({
  name: 'photoGallery',
  title: 'Photos',
  type: 'document',

  fields: [
    defineField({name:'mediaCover',title:'미디어 · 메뉴 배경 사진',type:'image',description:'한 장을 등록하면 두 화면에 함께 표시됩니다. 갤러리 목록에는 추가되지 않습니다.'}),
    defineField({name:'showOnWebsite',type:'boolean',title:'홈페이지에 적용',initialValue:true,
      description:'미설정 시 공개됩니다. 끄고 발행하면 갤러리의 사진이 모두 숨겨집니다.'}),
    defineField({
      name: 'title',
      title: '관리용 제목',
      type: 'string',
      initialValue: 'THE OH9 Photos',
      readOnly: true,
      hidden: true,
    }),

    defineField({
      name: 'photos',
      title: '사진',
      description:
        '사진을 드래그하여 홈페이지 노출 순서를 변경할 수 있습니다.',
      type: 'array',

      of: [
        defineArrayMember({
          name: 'photo',
          title: '사진',
          type: 'object',

          fields: [
            defineField({
              name: 'image',
              title: '이미지',
              type: 'image',

              options: {
                hotspot: true,
                storeOriginalFilename: true,
              },

              validation: (rule) =>
                rule.required().error('이미지를 업로드해주세요.'),
            }),

            defineField({
              name: 'category',
              title: '카테고리',
              type: 'string',

              options: {
                list: [
                  {
                    title: '클럽 경기',
                    value: 'CLUB',
                  },
                  {
                    title: '국가대표',
                    value: 'NATIONAL TEAM',
                  },
                  {
                    title: '훈련',
                    value: 'TRAINING',
                  },
                  {
                    title: '기타',
                    value: 'OTHER',
                  },
                ],

                layout: 'dropdown',
              },

              validation: (rule) =>
                rule.required().error('카테고리를 선택해주세요.'),
            }),

            defineField({
              name: 'club',
              title: '팀',
              description: '예: BEŞIKTAŞ JK',
              type: 'string',

              validation: (rule) =>
                rule.required().error('팀 이름을 입력해주세요.'),
            }),

            defineField({
              name: 'competition',
              title: '대회 또는 상황',
              description:
                '예: SÜPER LIG, MATCH PREPARATION, HOME MATCH',
              type: 'string',

              validation: (rule) =>
                rule
                  .required()
                  .error('대회 또는 상황을 입력해주세요.'),
            }),

            defineField({
              name: 'year',
              title: '연도',
              description: '예: 2026',
              type: 'string',

              validation: (rule) =>
                rule
                  .required()
                  .regex(/^\d{4}$/, {
                    name: '4자리 연도',
                    invert: false,
                  })
                  .error('연도는 2026처럼 숫자 4자리로 입력해주세요.'),
            }),

            defineField({
              name: 'publishedAt',
              title: '사진 날짜',
              type: 'date',

              options: {
                dateFormat: 'YYYY-MM-DD',
              },

              validation: (rule) =>
                rule.required().error('사진 날짜를 선택해주세요.'),
            }),

            defineField({
              name: 'featured',
              title: '대표사진',
              description:
                '대표사진은 전체 사진 중 한 장만 지정할 수 있습니다.',
              type: 'boolean',
              initialValue: false,
            }),
          ],

       preview: {
  select: {
    media: 'image',
    club: 'club',
    competition: 'competition',
    featured: 'featured',
  },

  prepare({
    media,
    club,
    competition,
    featured,
  }) {
    return {
      title: featured ? '⭐ 대표사진' : club,
      subtitle: competition,
      media,
    }
  },
},
        }),
      ],

      validation: (rule) =>
        rule.custom((photos: PhotoItem[] | undefined) => {
          if (!photos?.length) {
            return true
          }

          const featuredCount = photos.filter(
            (photo) => photo.featured === true,
          ).length

          if (featuredCount > 1) {
            return '대표사진은 한 장만 지정할 수 있습니다.'
          }

          return true
        }),
    }),
  ],

  preview: {
    prepare() {
      return {
        title: 'Photos',
        subtitle: '홈페이지 사진 관리',
      }
    },
  },
})
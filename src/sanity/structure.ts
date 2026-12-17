import type {StructureResolver} from 'sanity/structure'

const PHOTO_DOCUMENT_ID = '7450baa3-b63e-4dc1-af33-b596e3dc06d4'
const CAREER_DOCUMENT_ID = 'b2af9c28-6acc-44c1-b0d4-9fb32b40d16e'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('THE OH9 CMS')
    .items([
      S.documentTypeListItem('match').title('Matches · 경기 일정 및 결과'),
      S.documentTypeListItem('team').title('Teams · 팀 관리'),
      S.divider(),
      S.listItem()
        .title('Photos')
        .schemaType('photoGallery')
        .child(
          S.document()
            .schemaType('photoGallery')
            .documentId(PHOTO_DOCUMENT_ID)
            .title('Photos'),
        ),

      S.divider(),

      S.documentTypeListItem('media').title('Media'),

      S.divider(),

      S.listItem()
        .title('Career')
        .schemaType('career')
        .child(
          S.document()
            .schemaType('career')
            .documentId(CAREER_DOCUMENT_ID)
            .title('Career'),
        ),
    ])
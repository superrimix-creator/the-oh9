import {defineArrayMember, defineField, defineType} from "sanity";

export const careerType = defineType({
  name: "career",
  title: "Career",
  type: "document",

  fields: [
    defineField({
      name: "items",
      title: "Career",
      type: "array",

      of: [
        defineArrayMember({
          type: "object",

          fields: [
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
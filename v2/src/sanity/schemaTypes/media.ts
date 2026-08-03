import {defineField, defineType} from "sanity";

export const mediaType = defineType({
  name: "media",
  title: "Media",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: "source",
      title: "Source",
      type: "string",
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: "type",
      title: "Type",
      type: "string",

      options: {
        list: [
          {
            title: "YouTube",
            value: "YouTube",
          },
          {
            title: "Article",
            value: "Article",
          },
        ],

        layout: "radio",
      },

      validation: Rule => Rule.required(),
    }),

    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: "thumbnail",
      title: "Article Thumbnail",
      type: "image",

      hidden: ({document}) => document?.type !== "Article",

      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "date",
      options: {
        dateFormat: "YYYY-MM-DD",
      },
      validation: Rule => Rule.required(),
    }),
  ],

  preview: {
    select: {
      title: "title",
      subtitle: "source",
      media: "thumbnail",
    },
  },
});
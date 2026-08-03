'use client'

import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'

import {apiVersion, dataset, projectId} from './src/sanity/env'
import {schema} from './src/sanity/schemaTypes'
import {structure} from './src/sanity/structure'

const singletonTypes = new Set(['photoGallery', 'career'])

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  schema,

  plugins: [
    structureTool({structure}),
    visionTool({defaultApiVersion: apiVersion}),
  ],

  document: {
    newDocumentOptions: (previousOptions) =>
      previousOptions.filter(
        (templateItem) => !singletonTypes.has(templateItem.templateId),
      ),

    actions: (previousActions, context) => {
      if (!singletonTypes.has(context.schemaType)) {
        return previousActions
      }

      return previousActions.filter(
        ({action}) => action !== 'delete' && action !== 'duplicate',
      )
    },
  },
})
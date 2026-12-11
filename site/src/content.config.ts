import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Texts of our own components, in src/content/i18n/<language>.json.
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema({
      extend: z.object({
        'td.devDocs': z.string(),
        'td.userDocs': z.string(),
        'td.back': z.string(),
        'td.docSets': z.string(),
        'td.more': z.string(),
        'td.source': z.string(),
        'td.reportProblem': z.string(),
      }),
    }),
  }),
};

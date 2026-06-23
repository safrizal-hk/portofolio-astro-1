import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'overview',
  title: 'Overview',
  type: 'document',
  fields: [
    defineField({
      name: 'paragraphs',
      title: 'Bio Paragraphs',
      type: 'array',
      of: [{ type: 'text', rows: 4 }],
      validation: (Rule) => Rule.required(),
    }),
  ],
});

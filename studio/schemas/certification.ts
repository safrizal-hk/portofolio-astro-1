import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'certification',
  title: 'Certification',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Certification Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Issue Date Text',
      type: 'string',
      description: 'e.g. April 2024',
    }),
    defineField({
      name: 'link',
      title: 'Verification Link URL',
      type: 'url',
    }),
  ],
});

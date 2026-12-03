import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'experience',
  title: 'Work Experience',
  type: 'document',
  fields: [
    defineField({
      name: 'company',
      title: 'Company Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Job Role / Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Role Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'duration',
      title: 'Duration Text',
      type: 'string',
      description: 'e.g. July 2024 - Now',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g. Zurich, CH',
    }),
    defineField({
      name: 'logoImage',
      title: 'Company Logo Image',
      type: 'image',
      description: 'Optional. If uploaded, this image replaces the initial letter badge.',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'logoText',
      title: 'Logo Initial Letter',
      type: 'string',
      description: 'Fallback when no logo image is uploaded (e.g. S, D, M)',
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'logoBg',
      title: 'Logo Background Color (Hex)',
      type: 'string',
      description: 'e.g. #FF2D55',
    }),
    defineField({
      name: 'logoColor',
      title: 'Logo Text Color',
      type: 'string',
      options: {
        list: [
          { title: 'White Text', value: 'text-white' },
          { title: 'Black Text', value: 'text-black' },
        ],
      },
      initialValue: 'text-white',
    }),
    defineField({
      name: 'order',
      title: 'Sort Order',
      type: 'number',
      description: 'Lower numbers display first',
    }),
  ],
  preview: {
    select: {
      title: 'role',
      subtitle: 'company',
      media: 'logoImage',
    },
  },
});

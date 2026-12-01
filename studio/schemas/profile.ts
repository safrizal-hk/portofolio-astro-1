import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'preloaderText',
      title: 'Preloader Brand Text',
      description: 'defaults to "SAFRIZAL PORTOFOLIO" if left empty',
      type: 'string',
      initialValue: 'SAFRIZAL PORTOFOLIO',
    }),
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'avatar',
      title: 'Avatar Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Job Title / Headline',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'isAvailable',
      title: 'Available for Work',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'cvFile',
      title: 'CV Document File',
      type: 'file',
      options: {
        accept: '.pdf,.doc,.docx',
      },
    }),
  ],
});

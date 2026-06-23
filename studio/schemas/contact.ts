import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'contact',
  title: 'Contact Link',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'e.g. E-mail, Phone, LinkedIn, X / Twitter',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'value',
      title: 'Display Value',
      type: 'string',
      description: 'e.g. hi@jonathanunti.com, +41 43 210 6543',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'URL Link',
      type: 'string',
      description: 'e.g. mailto:hi@jonathanunti.com, tel:+41432106543, https://linkedin.com/...',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Sort Order',
      type: 'number',
      description: 'Lower numbers display first',
    }),
  ],
});

import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'tool',
  title: 'Tool',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Tool Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Tool Role / Description',
      type: 'string',
      description: 'e.g. No-Code Website Builder, Design Tool',
    }),
    defineField({
      name: 'iconClass',
      title: 'Phosphor Icon Class',
      type: 'string',
      description: 'e.g. ph-fill ph-framer-logo, ph ph-cube',
    }),
    defineField({
      name: 'colorClass',
      title: 'Icon Custom Color Class',
      type: 'string',
      description: 'Optional custom Tailwind text color, e.g. text-[#FF9A00]',
    }),
    defineField({
      name: 'order',
      title: 'Sort Order',
      type: 'number',
      description: 'Lower numbers display first',
    }),
  ],
});

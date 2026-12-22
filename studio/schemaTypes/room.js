import { defineType, defineField } from 'sanity';

export const room = defineType({
  name: 'room',
  title: 'Sale',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nazwa sali (np. Hala sportowa)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Kolejność na górnym pasku (1, 2, 3...)',
      type: 'number',
      initialValue: 1,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Zdjęcie sali',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'hotspots',
      title: 'Punkty / ciekawostki na zdjęciu',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'hotspot',
          title: 'Punkt (?)',
          fields: [
            defineField({ name: 'title', title: 'Tytuł punktu', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'fact', title: 'Opis / Ciekawostka', type: 'text', validation: (Rule) => Rule.required() }),
            defineField({ name: 'x', title: 'Pozycja X w poziomie (0-100%)', type: 'number', initialValue: 50 }),
            defineField({ name: 'y', title: 'Pozycja Y w pionie (0-100%)', type: 'number', initialValue: 50 }),
          ],
        },
      ],
    }),
  ],
});
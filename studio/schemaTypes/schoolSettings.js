import { defineType, defineField } from 'sanity';

export const schoolSettings = defineType({
  name: 'schoolSettings',
  title: 'Ustawienia szkoły i Strefa Rodzica',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Nazwa szkoły', type: 'string' }),
    defineField({ name: 'slogan', title: 'Slogan', type: 'string' }),
    defineField({ name: 'city', title: 'Miasto', type: 'string' }),
    defineField({ name: 'address', title: 'Adres', type: 'string' }),
    defineField({ name: 'phone', title: 'Telefon', type: 'string' }),
    defineField({ name: 'email', title: 'E-mail', type: 'string' }),
    defineField({ name: 'website', title: 'Strona WWW', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo szkoły', type: 'image' }),
    defineField({ name: 'welcomeBg', title: 'Zdjęcie w tle ekranu startowego', type: 'image' }),
    defineField({ name: 'parentDescription', title: 'Opis w Strefie Rodzica', type: 'text' }),
    defineField({ name: 'daycareHours', title: 'Godziny pracy świetlicy', type: 'text' }),
defineField({ name: 'canteenInfo', title: 'Obiady / stołówka', type: 'text' }),
defineField({
  name: 'clubs',
  title: 'Koła i zajęcia',
  type: 'array',
  of: [{ type: 'string' }],
}),
defineField({ name: 'recruitmentInfo', title: 'Rekrutacja / Dni Otwarte', type: 'text' }),
  ],
});
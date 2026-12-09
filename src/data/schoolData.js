export const schoolInfo = {
    name: 'Szkoła Podstawowa nr 6 im. Janusza Korczaka',
    city: 'Zawiercie',
    slogan: 'Szóstka zawsze na szóstkę',
    address: 'ul. Wierzbowa 4, 42-400 Zawiercie',
    phone: '+48 32 67 213 72',
    email: 'sp6zawiercie@zawiercie.eu',
    website: 'http://sp6zawiercie.pl/',
    logo: null,
    logoPlaceholder: 'MIEJSCE NA LOGO SZKOŁY',
  };
  
  export const parentInfo = {
    daycareHours: 'Godziny pracy świetlicy – uzupełnij wg aktualnego harmonogramu szkoły.',
    canteenInfo: 'Informacje o zapisach i wydawaniu obiadów – uzupełnij wg ogłoszeń na stronie szkoły.',
    clubs: [
      'Zajęcia sportowe i piłka ręczna (uzupełnij wg oferty)',
      'Koła przedmiotowe, artystyczne i czytelnicze (uzupełnij wg oferty)',
      'Inicjatywy proekologiczne i szkolne (uzupełnij wg oferty)',
    ],
    recruitmentInfo:
      'Aktualne terminy rekrutacji do klas pierwszych oraz Dni Otwartych sprawdź w sekretariacie lub na sp6zawiercie.pl.',
  };
  
  export const roomsData = [
    {
      id: 'sala-gimnastyczna',
      title: 'Sala gimnastyczna i sport',
      image: null,
      imagePlaceholder: 'MIEJSCE NA ZDJĘCIE SALI GIMNASTYCZNEJ',
      hotspots: [
        {
          id: 'sport-druzyny',
          x: 38,
          y: 55,
          title: 'Sportowe sukcesy i drużyny',
          fact: 'Szkoła aktywnie rozwija tężyznę fizyczną i startuje w rozgrywkach sportowych (m.in. piłka ręczna i zawody międzyszkolne).',
          quiz: {
            question: 'Jaka dyscyplina sportu często pojawia się w szkolnych sukcesach?',
            options: ['Piłka ręczna', 'Skoki narciarskie', 'Hokej na lodzie'],
            correctIndex: 0,
          },
        },
        {
          id: 'sport-zajecia',
          x: 70,
          y: 42,
          title: 'Ruch na co dzień',
          fact: 'Zajęcia ruchowe uczą współpracy, fair play i zdrowych nawyków od najmłodszych klas.',
        },
      ],
    },
    {
      id: 'biblioteka',
      title: 'Biblioteka szkolna',
      image: null,
      imagePlaceholder: 'MIEJSCE NA ZDJĘCIE BIBLIOTEKI',
      hotspots: [
        {
          id: 'czytelnia',
          x: 52,
          y: 50,
          title: 'Pasowanie na czytelników i lektury',
          fact: 'Miejsce, w którym pierwszaki stawiają pierwsze kroki w świecie książek i biorą udział w akcjach czytelniczych.',
          quiz: {
            question: 'Kto jest patronem Szkoły Podstawowej nr 6 w Zawierciu?',
            options: ['Adam Mickiewicz', 'Janusz Korczak', 'Henryk Sienkiewicz'],
            correctIndex: 1,
          },
        },
      ],
    },
    {
      id: 'swietlica',
      title: 'Świetlica szkolna',
      image: null,
      imagePlaceholder: 'MIEJSCE NA ZDJĘCIE ŚWIETLICY',
      hotspots: [
        {
          id: 'swietlica-aktywnosci',
          x: 45,
          y: 60,
          title: 'Zabawa, warsztaty i konkursy',
          fact: 'Przestrzeń po lekcjach na prace plastyczne, warsztaty tematyczne i bezpieczne spędzanie czasu.',
        },
      ],
    },
  ];
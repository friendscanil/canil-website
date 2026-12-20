// Interface texts in both languages. Animal stories live in the database, not here.
export const languages = {
  en: 'English',
  pt: 'Português',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.name': 'Friends of Canil Portimão',
    'home.title': 'Find your new best friend',
    'home.intro': 'We help the municipal kennel in Portimão find loving homes for its dogs and cats.',
    'home.comingSoon': 'Our new website is on its way. Check back soon!',
    'lang.switch': 'Ler em português',

    'nav.dogs': 'Dogs',
    'nav.cats': 'Cats',
    'nav.adopt': 'How to adopt',
    'nav.involved': 'Get involved',
    'nav.contact': 'Contact',
    'nav.donate': 'Donate',
    'nav.menu': 'Menu',
    'nav.home': 'Friends of Canil de Portimão, home',

    'footer.visit': 'Visit us',
    'footer.walks': 'Dog walking',
    'footer.walksWhen': 'Tuesday and Thursday mornings, 9:00 in summer, 9:30 in the cooler months',
    'footer.canil': 'Canil visits (dogs and cats)',
    'footer.canilWhen': 'Weekdays 14:00–16:00',
    'footer.social': 'Get social',
    'footer.adopted': 'Happy endings',
    'footer.privacy': 'Privacy',
    'footer.login': 'Volunteer login',

    'dogs.title': 'Dogs for adoption',
    'dogs.intro': 'All these dogs are waiting for a loving home. Come and meet them on a walking morning, or at the canil on weekdays.',
    'dogs.count': '{n} dogs',
    'dogs.countOne': '1 dog',
    'dogs.none': 'No dogs match these filters.',
    'dogs.clear': 'Show all dogs',
    'dogs.filters': 'Filters',
    'dogs.apply': 'Show dogs',
    'dogs.meet': 'Meet {name}',
    'dogs.back': 'All dogs',

    'filter.sex': 'Boy or girl',
    'filter.size': 'Size',
    'filter.age': 'Age',
    'filter.goodWith': 'Good with',
    'filter.any': 'Any',

    'sex.male': 'Boy',
    'sex.female': 'Girl',
    'size.small': 'Small',
    'size.medium': 'Medium',
    'size.large': 'Large',
    'age.baby': 'Puppy',
    'age.young': 'Young',
    'age.adult': 'Adult',
    'age.senior': 'Senior',
    'good.dogs': 'Good with dogs',
    'good.cats': 'Good with cats',
    'good.kids': 'Good with children',
    'notGood.dogs': 'Not with other dogs',
    'notGood.cats': 'Not with cats',
    'notGood.kids': 'Not with children',
    'status.reserved': 'Reserved',
    'status.fostered': 'In foster care',

    'age.months': '{n} months',
    'age.month': '1 month',
    'age.years': '{n} years',
    'age.year': '1 year',
    'fact.weight': '{n} kg',
    'fact.neutered': 'Neutered',
    'fact.vaccinated': 'Vaccinated',
    'fact.microchipped': 'Microchipped',
    'fact.since': 'At the canil since {date}',

    'dog.about': 'About {name}',
    'dog.facts': 'Facts',
    'dog.special': 'Special needs',
    'dog.interested': 'Interested in {name}?',
    'dog.interestedText': 'Come and meet {name} on a dog walking morning (Tuesday and Thursday), or at the canil on weekdays between 14:00 and 16:00. You can also email us.',
    'dog.email': 'Email us about {name}',
    'dog.howToAdopt': 'How to adopt',
    'dog.share': 'Share',
    'dog.copied': 'Link copied',
    'dog.photo': 'Photo {n} of {name}',
    'dog.donateText': 'Can’t adopt? A donation helps {name} and friends with food, vet care and sterilisation.',
  },
  pt: {
    'site.name': 'Friends of Canil Portimão',
    'home.title': 'Encontre o seu novo melhor amigo',
    'home.intro': 'Ajudamos o canil municipal de Portimão a encontrar lares cheios de amor para os seus cães e gatos.',
    'home.comingSoon': 'O nosso novo site está a caminho. Volte em breve!',
    'lang.switch': 'Read in English',

    'nav.dogs': 'Cães',
    'nav.cats': 'Gatos',
    'nav.adopt': 'Como adotar',
    'nav.involved': 'Ajudar',
    'nav.contact': 'Contacto',
    'nav.donate': 'Donativos',
    'nav.menu': 'Menu',
    'nav.home': 'Friends of Canil de Portimão, página inicial',

    'footer.visit': 'Visite-nos',
    'footer.walks': 'Passeios dos cães',
    'footer.walksWhen': 'Terças e quintas de manhã, às 9:00 no verão e às 9:30 nos meses mais frescos',
    'footer.canil': 'Visitas ao canil (cães e gatos)',
    'footer.canilWhen': 'Dias úteis, 14:00–16:00',
    'footer.social': 'Redes sociais',
    'footer.adopted': 'Finais felizes',
    'footer.privacy': 'Privacidade',
    'footer.login': 'Entrada voluntários',

    'dogs.title': 'Cães para adoção',
    'dogs.intro': 'Todos estes cães esperam por um lar cheio de amor. Venha conhecê-los numa manhã de passeio, ou no canil nos dias úteis.',
    'dogs.count': '{n} cães',
    'dogs.countOne': '1 cão',
    'dogs.none': 'Nenhum cão corresponde a estes filtros.',
    'dogs.clear': 'Ver todos os cães',
    'dogs.filters': 'Filtros',
    'dogs.apply': 'Ver cães',
    'dogs.meet': 'Conhecer {name}',
    'dogs.back': 'Todos os cães',

    'filter.sex': 'Macho ou fêmea',
    'filter.size': 'Tamanho',
    'filter.age': 'Idade',
    'filter.goodWith': 'Dá-se bem com',
    'filter.any': 'Todos',

    'sex.male': 'Macho',
    'sex.female': 'Fêmea',
    'size.small': 'Pequeno',
    'size.medium': 'Médio',
    'size.large': 'Grande',
    'age.baby': 'Cachorro',
    'age.young': 'Jovem',
    'age.adult': 'Adulto',
    'age.senior': 'Sénior',
    'good.dogs': 'Dá-se bem com cães',
    'good.cats': 'Dá-se bem com gatos',
    'good.kids': 'Dá-se bem com crianças',
    'notGood.dogs': 'Não com outros cães',
    'notGood.cats': 'Não com gatos',
    'notGood.kids': 'Não com crianças',
    'status.reserved': 'Reservado',
    'status.fostered': 'Em família de acolhimento',

    'age.months': '{n} meses',
    'age.month': '1 mês',
    'age.years': '{n} anos',
    'age.year': '1 ano',
    'fact.weight': '{n} kg',
    'fact.neutered': 'Esterilizado',
    'fact.vaccinated': 'Vacinado',
    'fact.microchipped': 'Com chip',
    'fact.since': 'No canil desde {date}',

    'dog.about': 'Sobre {name}',
    'dog.facts': 'Características',
    'dog.special': 'Necessidades especiais',
    'dog.interested': 'Tem interesse em {name}?',
    'dog.interestedText': 'Venha conhecer {name} numa manhã de passeio (terça e quinta), ou no canil nos dias úteis entre as 14:00 e as 16:00. Também nos pode enviar um email.',
    'dog.email': 'Enviar email sobre {name}',
    'dog.howToAdopt': 'Como adotar',
    'dog.share': 'Partilhar',
    'dog.copied': 'Link copiado',
    'dog.photo': 'Foto {n} de {name}',
    'dog.donateText': 'Não pode adotar? Um donativo ajuda {name} e os amigos com comida, veterinário e esterilização.',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

/** t('dogs.meet', { name: 'Luffy' }) fills in {name}. */
export function useTranslations(lang: Lang) {
  return (key: UiKey, values?: Record<string, string | number>) => {
    let text: string = ui[lang][key] ?? ui[defaultLang][key];
    for (const [name, value] of Object.entries(values ?? {})) text = text.replaceAll(`{${name}}`, String(value));
    return text;
  };
}

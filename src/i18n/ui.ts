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
    'footer.walks': 'Dog enquiries & adoptions',
    'footer.walksWhen': 'We walk every Tuesday and Thursday morning (rain or shine) starting at 9:00 in the summer and 9:30 in the autumn, winter and spring. Simply show up on either day, no need to let us know in advance.',
    'footer.canil': 'Cat enquiries & adoptions',
    'footer.canilWhen': 'Visit the canil on weekdays between 14:00-16:00.',
    'footer.map': 'Show on the map',
    'footer.social': 'Get social',
    'footer.adopted': 'Happy endings',
    'footer.privacy': 'Privacy',
    'footer.login': 'Volunteer login',

    'dogs.title': 'Dogs for adoption',
    'dogs.intro': 'All these dogs are waiting for a loving home. The best way to meet them is on one of our dog walking mornings, every Tuesday and Thursday.',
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
    // Shared texts on the dog pages (from Holly, 2026-12-20). They move to site_texts when admins can edit texts.
    'mission.title': 'Our mission',
    'mission.text': 'Every animal deserves the second chance to be someone’s beloved family member. We do our best at the Canil de Portimao to ensure our animals go to the right family. Help us out by reaching out - let us know what you are looking for, come to visit and spend time with our dogs, and allow us to help you match make! We have fantastic adoption reviews, and love to stay in touch after an adoption too. Our animals are well-loved, and we do our very best for them.',
    'mission.contact': 'Get in touch',
    'walk.title': 'Would you like to volunteer?',
    'walk.text': 'A great way to get to know our dogs, or simply just get your doggy fix is with our twice weekly Dog Walking Community - at the canil every Tuesday and Thursday morning at 9am in the summer, and 9:30am in the cooler months. Just turn up, and we will welcome you.',
    'walk.button': 'Join a walk with us this week!',
    'dog.email': 'Email us about {name}',
    'dog.howToAdopt': 'How to adopt',
    'dog.share': 'Share',
    'dog.copied': 'Link copied',
    'dog.photo': 'Photo {n} of {name}',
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
    'footer.walks': 'Informações e adoções de cães',
    'footer.walksWhen': 'Passeamos todas as terças e quintas de manhã (com chuva ou sol), a partir das 9:00 no verão e das 9:30 no outono, inverno e primavera. Basta aparecer num desses dias, não é preciso avisar.',
    'footer.canil': 'Informações e adoções de gatos',
    'footer.canilWhen': 'Visite o canil nos dias úteis entre as 14:00-16:00.',
    'footer.map': 'Ver no mapa',
    'footer.social': 'Redes sociais',
    'footer.adopted': 'Finais felizes',
    'footer.privacy': 'Privacidade',
    'footer.login': 'Entrada voluntários',

    'dogs.title': 'Cães para adoção',
    'dogs.intro': 'Todos estes cães esperam por um lar cheio de amor. A melhor forma de os conhecer é numa das nossas manhãs de passeio, todas as terças e quintas.',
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
    'mission.title': 'A nossa missão',
    'mission.text': 'Todos os animais merecem a segunda oportunidade de ser o membro querido de uma família. Fazemos o nosso melhor no Canil de Portimão para garantir que os nossos animais vão para a família certa. Ajude-nos falando connosco - diga-nos o que procura, venha visitar-nos e passar tempo com os nossos cães, e deixe-nos ajudar a encontrar o par perfeito! Temos excelentes avaliações de adoções, e adoramos manter o contacto depois de uma adoção. Os nossos animais são muito amados, e fazemos o nosso melhor por eles.',
    'mission.contact': 'Fale connosco',
    'walk.title': 'Gostaria de ser voluntário?',
    'walk.text': 'Uma ótima forma de conhecer os nossos cães, ou simplesmente matar saudades de um cão, é a nossa Comunidade de Passeios, duas vezes por semana - no canil, todas as terças e quintas de manhã, às 9h no verão e às 9h30 nos meses mais frescos. Basta aparecer, e será bem-vindo.',
    'walk.button': 'Venha passear connosco esta semana!',
    'dog.email': 'Enviar email sobre {name}',
    'dog.howToAdopt': 'Como adotar',
    'dog.share': 'Partilhar',
    'dog.copied': 'Link copiado',
    'dog.photo': 'Foto {n} de {name}',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

/** t('dogs.meet', { name: 'Luffy' }) fills in {name}. */
/** Texts of the interface. `changes`: texts volunteers changed on the admin Texts page (see siteTexts()). */
export function useTranslations(lang: Lang, changes: Partial<Record<UiKey, string>> = {}) {
  return (key: UiKey, values?: Record<string, string | number>) => {
    let text: string = changes[key] ?? ui[lang][key] ?? ui[defaultLang][key];
    for (const [name, value] of Object.entries(values ?? {})) text = text.replaceAll(`{${name}}`, String(value));
    return text;
  };
}

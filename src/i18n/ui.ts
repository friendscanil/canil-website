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
    'home.intro':
      'We help the municipal kennel in Portimão find loving homes for its dogs and cats.',
    'home.comingSoon': 'Our new website is on its way. Check back soon!',
    'lang.switch': 'Ler em português',
  },
  pt: {
    'site.name': 'Friends of Canil Portimão',
    'home.title': 'Encontre o seu novo melhor amigo',
    'home.intro':
      'Ajudamos o canil municipal de Portimão a encontrar lares cheios de amor para os seus cães e gatos.',
    'home.comingSoon': 'O nosso novo site está a caminho. Volte em breve!',
    'lang.switch': 'Read in English',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

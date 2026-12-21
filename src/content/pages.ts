// Texts of the content pages (How to adopt, Get involved, Cats, Contact, Donate, Happy endings).
// ENGLISH: copied word for word from the old site (content/current-site.md). Don't rewrite or tidy it.
// PORTUGUESE: translated by Claude, still to be checked by a Portuguese speaker.
// Volunteers can change most of these on the admin Texts page (src/content/editable.ts); the changes are
// stored in site_texts and read with siteTexts() from src/lib/site-texts.ts. What is here stays the original.
import type { Lang } from '../i18n/ui';

const en = {
  home: {
    tiles: {
      adopt: 'Adoption process',
      dogs: 'Dogs for adoption',
      cats: 'Meet the cats: weekdays between 14:00–16:00',
      involved: 'Get involved',
      donate: 'Donate',
      foster: 'Foster',
    },
    about: 'Friends of Canil de Portimão (FCP) is the registered Non-Profit Organisation of volunteers who take care of the Canil de Portimão’s dogs and cats and help find them suitable homes. We are always in need of volunteers to foster animals, walk the dogs, and socialise puppies. We also highly appreciate donations as they help us to pay medical bills and crucial sterilisations. Join us in our effort to help the animals!',
    dogsTitle: 'Dogs of the moment',
    dogsText: 'Check out our social media for our lots of dog spotlight profiles!',
    spotlightTitle: 'Volunteer spotlight',
    spotlightIntro: 'Each month, we celebrate one or two of our superstar volunteers. Every volunteer is amazing, but we like to give a special recognition. You can find all the updates, posts and shout outs on our social media, both Facebook and Instagram.',
    connect: 'Connect with us',
    volunteer: 'Volunteer with us',
    learnMore: 'Learn more',
  },
  adopt: {
    title: 'Adoption process',
    steps: [
      {
        title: 'Getting started',
        text: 'Adopting a pet is a lifetime commitment. You need to consider whether you have the time, energy and finances to take care of this new member of your family. Have you thought carefully and determined the age (young, adult or senior), gender, size & activity level that fits you, your home and your lifestyle? We may ask you to fill out an adoption application form to determine what type of cat/dog will be suitable for your lifestyle.',
      },
      {
        title: 'Visit us',
        text: 'Review photos of the adoptable dogs and cats on our website. We suggest to firstly come to our dog walking mornings on a Tuesday or Thursday at 09:30 in winter and 09:00 in summer months. This way, you can get to know the dog, spend time with them, and meet our team to discuss adoption, or start with a temporary foster. Alternatively, you can contact us through social media to arrange a private visit to meet any of our cats or dogs.',
      },
      {
        title: 'Home-check',
        text: 'We always conduct a home-check before any adoption is finalised. This is a very important part of the process. We want to ensure all our animals are matched to the right environment. We can offer tips and advice of what you can do to help ease the adjustment period. Note: dogs will only be re-homed as family companions, not guard dogs.',
      },
      {
        title: 'Finalise adoption',
        text: "The adopter is required to pay for the vaccinations needed, chip and necessary registration. And of course a donation is encouraged, to help us to continue our work to take care of and re-home as many animals as possible. Dogs labelled as 'dangerous' have additional requirements, including police checks and licences.",
      },
    ],
    stayInTouch: 'Stay in touch: we love to keep updated on the lives of adopted animals! Share your videos/photos with us!',
    seeDogs: 'Dogs for adoption',
    seeCats: 'Meet the cats',
  },
  involved: {
    title: 'Get involved',
    walking: {
      title: 'Walking the canil dogs… Add a little wiggle to your life!',
      text: [
        'We walk every Tuesday and Thursday morning (rain or shine) starting at 9:00 in the summer and 9:30 in the autumn, winter and spring. Simply show up on either day, no need to let us know in advance. If it’s your first time, we will always group you with more experienced volunteers to show you the ropes & route.',
        'We can have up to 100 dogs at a time needing walks and vital human time. Whether you’re here on holiday or permanently here, we always need volunteers to help walk & socialise our doggies; it’s the best part of their week! It is so much more than just a walk for them. It is about brushing, treats, interaction and love. Take the time for them.',
        'Our volunteer mornings teach our dogs to walk on lead & interact with people, helping their chance of adoption. They enjoy the attention & cuddles, plus it’s good exercise for all! If you’d like more info, drop us an email or connect on social media.',
      ],
    },
    puppyland: {
      title: 'Puppyland',
      text: 'Puppy socialisation takes place every day at our location in Lagoa called ‘Puppyland’. There is a shift rota for mornings, midday & afternoons. Here you will not only walk with the puppies once they are old enough but clean, feed, play and socialise. A vital role for volunteers. We are always looking for people to help with puppies! Get in touch for details!',
    },
    foster: {
      title: 'Foster',
      text: [
        'Foster homes are a great way to help. Some of our animals simply can’t handle canil life; they may be too young, old, ill or frightened. In these cases we need the help of a foster family to help their quality of life. By fostering one of our animals, you’ll also be freeing up space so that we can help others in desperate need.',
        'We would always be sure that fostering is beneficial for the specific animal in question, and every one is unique. We would like to avoid animals going to foster and then returning to the canil environment, as it causes great stress and sadness for the animals. Depending on the animal’s needs, fosters are usually for a short period of time if we are confident we can find a forever solution, or to take medication.',
        'We cover the costs associated with fostering one of our animals, such as food & medication. We make posts on our social media for urgent foster cases. Fosters are also based on a home-check and a foster contract.',
      ],
    },
    emailUs: 'Email us',
  },
  cats: {
    title: 'The cat team welcomes you!',
    text: 'We have between 30–50 cats at any one time at the canil, and in foster care. Each one worthy of loving homes to be safe in, and be loved. If you’d like to meet the cats, come by on weekdays between 14:00–16:00, where someone from the cat team will be there to help match make!',
    when: 'Meet the cats: weekdays between 14:00–16:00',
  },
  contact: {
    title: 'Contact',
    intro: 'There are many ways to get in touch, we love to chat via social media. Alternatively come along on dog walking mornings on Tuesday & Thursdays.',
    dogs: 'Dog enquiries & adoptions',
    // Not the old site's sentence (it also sent dog visitors to weekday afternoons); the walking mornings text, as in the footer.
    dogsWhen: 'We walk every Tuesday and Thursday morning (rain or shine) starting at 9:00 in the summer and 9:30 in the autumn, winter and spring. Simply show up on either day, no need to let us know in advance.',
    dogsEmail: 'You can also email our dog adoption team:',
    cats: 'Cat enquiries & adoptions',
    catsWhen: 'Visit the canil on weekdays between 14:00-16:00.',
    catsEmail: 'You can also email our cat adoption team:',
    address: 'Where to find us',
    social: 'Get social',
    walkButton: 'Join a walk with us this week!',
  },
  donate: {
    title: 'Donate',
    text: 'Please help us care for the dogs and cats of the Portimão Canil. Your donation helps provide sterilisation, medical care, additional food, bedding, doghouses, crates and repairs to the Canil de Portimão.',
    goods: 'However, if you’d prefer to donate physical items please speak with us as we are always in need of extra comforts for our furries, and it is always best to ask what we need at any one time.',
    bankTitle: 'Bank transfer',
    name: 'Official name',
    bank: 'Bank',
    reference: 'Reference',
    referenceValue: 'your name',
    copy: 'Copy',
    copied: 'Copied ✓',
    goodsTitle: 'Donating items',
    closing: 'All donations, big or small, help us to continue caring for as many cats & dogs as possible in our area.',
  },
  adopted: {
    title: 'Happy endings',
    intro: 'Stay in touch: we love to keep updated on the lives of adopted animals! Share your videos/photos with us!',
    home: 'Home since {date}',
    more: 'Show more',
    count: '{n} dogs found a home',
  },
  privacy: {
    // New text: the old site had no privacy page.
    title: 'Privacy',
    intro: 'Friends of Canil de Portimão (Associação dos Amigos do Canil de Portimão) runs this website. We keep it simple: we only collect what we need to find homes for the dogs and cats.',
    sections: [
      { title: 'Visiting this website', text: 'You don’t need an account to look around. We don’t use tracking or advertising cookies, and no analytics tools. Our hosting provider (Cloudflare) briefly handles technical data such as your IP address, to deliver the pages and keep the site safe.' },
      { title: 'When you get in touch', text: 'If you email us or send us a message on Facebook or Instagram, we only use your details to answer you and to help with an adoption, fostering or volunteering. We never sell them or share them for marketing.' },
      { title: 'Volunteers', text: 'Volunteers who look after the animals on this site sign in with their Google account. We keep their name and email address to know who may sign in, and a cookie keeps them signed in. A volunteer’s name and photo only appear on the site (for example in the volunteer spotlight) with their permission.' },
      { title: 'Links to other websites', text: 'Links to Facebook, Instagram, Google Maps and payment pages take you to other websites, which have their own privacy policies.' },
      { title: 'Your rights', text: 'You can ask us what information we hold about you, or ask us to correct or delete it, by emailing us. You can also complain to the Portuguese data protection authority (CNPD, cnpd.pt).' },
    ],
    updated: 'Last updated: December 2026',
  },
};

export type PageTexts = typeof en;

const pt: PageTexts = {
  home: {
    tiles: {
      adopt: 'Processo de adoção',
      dogs: 'Cães para adoção',
      cats: 'Conheça os gatos: dias úteis entre as 14:00 e as 16:00',
      involved: 'Ajude-nos',
      donate: 'Doar',
      foster: 'Famílias de acolhimento',
    },
    about: 'A Friends of Canil de Portimão (FCP) é a associação sem fins lucrativos de voluntários que cuidam dos cães e gatos do Canil de Portimão e os ajudam a encontrar casas adequadas. Precisamos sempre de voluntários para acolher animais, passear os cães e socializar cachorros. Também agradecemos muito os donativos, que nos ajudam a pagar as contas do veterinário e as esterilizações, tão importantes. Junte-se a nós para ajudar os animais!',
    dogsTitle: 'Cães do momento',
    dogsText: 'Veja nas nossas redes sociais muitos mais perfis de cães em destaque!',
    spotlightTitle: 'Voluntário em destaque',
    spotlightIntro: 'Todos os meses celebramos um ou dois dos nossos voluntários estrela. Todos os voluntários são incríveis, mas gostamos de dar um reconhecimento especial. Pode encontrar todas as novidades, publicações e agradecimentos nas nossas redes sociais, no Facebook e no Instagram.',
    connect: 'Siga-nos',
    volunteer: 'Seja voluntário',
    learnMore: 'Saber mais',
  },
  adopt: {
    title: 'Processo de adoção',
    steps: [
      {
        title: 'Para começar',
        text: 'Adotar um animal é um compromisso para toda a vida. Precisa de pensar se tem tempo, energia e meios financeiros para cuidar deste novo membro da sua família. Já pensou bem e decidiu qual a idade (jovem, adulto ou sénior), o sexo, o tamanho e o nível de atividade que se adequam a si, à sua casa e ao seu estilo de vida? Podemos pedir-lhe que preencha um formulário de adoção, para percebermos que tipo de gato/cão será adequado ao seu estilo de vida.',
      },
      {
        title: 'Visite-nos',
        text: 'Veja as fotos dos cães e gatos para adoção no nosso site. Sugerimos que venha primeiro às nossas manhãs de passeio dos cães, à terça ou à quinta-feira, às 09:30 no inverno e às 09:00 nos meses de verão. Assim pode conhecer o cão, passar tempo com ele e conhecer a nossa equipa para falar sobre a adoção, ou começar com uma família de acolhimento temporária. Também nos pode contactar pelas redes sociais para combinar uma visita privada para conhecer qualquer um dos nossos gatos ou cães.',
      },
      {
        title: 'Visita ao domicílio',
        text: 'Fazemos sempre uma visita ao domicílio antes de concluir uma adoção. É uma parte muito importante do processo. Queremos garantir que todos os nossos animais vão para o ambiente certo. Podemos dar dicas e conselhos sobre o que pode fazer para facilitar o período de adaptação. Nota: os cães só são adotados como companheiros de família, não como cães de guarda.',
      },
      {
        title: 'Concluir a adoção',
        text: "O adotante paga as vacinas necessárias, o chip e o registo obrigatório. E, claro, um donativo é bem-vindo, para nos ajudar a continuar o nosso trabalho de cuidar e encontrar casa para o maior número possível de animais. Os cães classificados como 'perigosos' têm requisitos adicionais, incluindo registo criminal e licenças.",
      },
    ],
    stayInTouch: 'Mantenha o contacto: adoramos saber como estão os animais adotados! Partilhe connosco os seus vídeos/fotos!',
    seeDogs: 'Cães para adoção',
    seeCats: 'Conheça os gatos',
  },
  involved: {
    title: 'Ajude-nos',
    walking: {
      title: 'Passear os cães do canil… Dê um pouco mais de alegria à sua vida!',
      text: [
        'Passeamos todas as terças e quintas-feiras de manhã (faça chuva ou faça sol), a partir das 9:00 no verão e das 9:30 no outono, inverno e primavera. Basta aparecer num desses dias, não precisa de avisar antes. Se for a primeira vez, juntamo-lo sempre a voluntários com mais experiência, que lhe mostram como funciona e o percurso.',
        'Podemos ter até 100 cães de cada vez a precisar de passeios e de tempo com pessoas. Quer esteja cá de férias ou a viver cá, precisamos sempre de voluntários para passear e socializar os nossos cães; é a melhor parte da semana deles! É muito mais do que um passeio para eles. São escovas, guloseimas, interação e carinho. Dedique-lhes o seu tempo.',
        'As nossas manhãs de voluntariado ensinam os cães a andar com trela e a interagir com pessoas, o que aumenta as hipóteses de adoção. Eles adoram a atenção e os mimos, e é bom exercício para todos! Se quiser mais informações, envie-nos um email ou fale connosco nas redes sociais.',
      ],
    },
    puppyland: {
      title: 'Puppyland',
      text: 'A socialização dos cachorros acontece todos os dias no nosso espaço em Lagoa, chamado ‘Puppyland’. Há turnos de manhã, ao meio-dia e à tarde. Aqui não só passeia os cachorros quando já têm idade para isso, como também limpa, dá de comer, brinca e socializa. Um papel essencial para os voluntários. Procuramos sempre pessoas para ajudar com os cachorros! Contacte-nos para saber mais!',
    },
    foster: {
      title: 'Famílias de acolhimento',
      text: [
        'As famílias de acolhimento são uma ótima forma de ajudar. Alguns dos nossos animais simplesmente não aguentam a vida no canil; podem ser demasiado novos, velhos, doentes ou assustados. Nestes casos precisamos da ajuda de uma família de acolhimento para melhorar a sua qualidade de vida. Ao acolher um dos nossos animais, também liberta espaço para podermos ajudar outros em grande necessidade.',
        'Garantimos sempre que o acolhimento é benéfico para o animal em questão, e cada um é único. Queremos evitar que os animais vão para acolhimento e depois voltem para o canil, porque isso lhes causa muito stress e tristeza. Dependendo das necessidades do animal, os acolhimentos são normalmente por pouco tempo, quando temos confiança de que vamos encontrar uma solução definitiva, ou para tomar medicação.',
        'Pagamos os custos do acolhimento de um dos nossos animais, como a comida e a medicação. Publicamos os casos urgentes de acolhimento nas nossas redes sociais. Os acolhimentos também dependem de uma visita ao domicílio e de um contrato de acolhimento.',
      ],
    },
    emailUs: 'Envie-nos um email',
  },
  cats: {
    title: 'A equipa dos gatos dá-lhe as boas-vindas!',
    text: 'Temos entre 30 e 50 gatos de cada vez no canil e em famílias de acolhimento. Cada um merece uma casa carinhosa, onde esteja seguro e seja amado. Se quiser conhecer os gatos, venha nos dias úteis entre as 14:00 e as 16:00, e alguém da equipa dos gatos estará lá para ajudar a encontrar o par ideal!',
    when: 'Conheça os gatos: dias úteis entre as 14:00 e as 16:00',
  },
  contact: {
    title: 'Contacto',
    intro: 'Há muitas formas de nos contactar, e adoramos conversar pelas redes sociais. Ou então venha às manhãs de passeio dos cães, às terças e quintas-feiras.',
    dogs: 'Pedidos de informação e adoções de cães',
    dogsWhen: 'Passeamos todas as terças e quintas-feiras de manhã (faça chuva ou faça sol), a partir das 9:00 no verão e das 9:30 no outono, inverno e primavera. Basta aparecer num desses dias, não precisa de avisar antes.',
    dogsEmail: 'Também pode enviar um email à nossa equipa de adoção de cães:',
    cats: 'Pedidos de informação e adoções de gatos',
    catsWhen: 'Visite o canil nos dias úteis entre as 14:00 e as 16:00.',
    catsEmail: 'Também pode enviar um email à nossa equipa de adoção de gatos:',
    address: 'Onde estamos',
    social: 'Siga-nos',
    walkButton: 'Venha passear connosco esta semana!',
  },
  donate: {
    title: 'Doar',
    text: 'Ajude-nos a cuidar dos cães e gatos do Canil de Portimão. O seu donativo ajuda a pagar esterilizações, cuidados veterinários, comida extra, camas, casotas, transportadoras e reparações no Canil de Portimão.',
    goods: 'Se preferir doar artigos, fale connosco, porque precisamos sempre de mais conforto para os nossos patudos, e é sempre melhor perguntar o que nos faz falta em cada momento.',
    bankTitle: 'Transferência bancária',
    name: 'Nome oficial',
    bank: 'Banco',
    reference: 'Referência',
    referenceValue: 'o seu nome',
    copy: 'Copiar',
    copied: 'Copiado ✓',
    goodsTitle: 'Doar artigos',
    closing: 'Todos os donativos, grandes ou pequenos, ajudam-nos a continuar a cuidar do maior número possível de gatos e cães da nossa zona.',
  },
  adopted: {
    title: 'Finais felizes',
    intro: 'Mantenha o contacto: adoramos saber como estão os animais adotados! Partilhe connosco os seus vídeos/fotos!',
    home: 'Em casa desde {date}',
    more: 'Mostrar mais',
    count: '{n} cães encontraram uma casa',
  },
  privacy: {
    title: 'Privacidade',
    intro: 'Este site é gerido pelos Friends of Canil de Portimão (Associação dos Amigos do Canil de Portimão). Mantemos tudo simples: só recolhemos o que precisamos para encontrar casas para os cães e gatos.',
    sections: [
      { title: 'Visitar este site', text: 'Não precisa de conta para ver o site. Não usamos cookies de rastreamento nem de publicidade, nem ferramentas de estatísticas. O nosso fornecedor de alojamento (Cloudflare) trata brevemente dados técnicos, como o seu endereço IP, para mostrar as páginas e manter o site seguro.' },
      { title: 'Quando nos contacta', text: 'Se nos enviar um email ou uma mensagem no Facebook ou no Instagram, só usamos os seus dados para lhe responder e para ajudar numa adoção, num acolhimento temporário ou no voluntariado. Nunca os vendemos nem os partilhamos para fins de marketing.' },
      { title: 'Voluntários', text: 'Os voluntários que tratam dos animais neste site entram com a sua conta Google. Guardamos o nome e o endereço de email para saber quem pode entrar, e um cookie mantém a sessão iniciada. O nome e a fotografia de um voluntário só aparecem no site (por exemplo, no destaque do voluntário) com a sua autorização.' },
      { title: 'Ligações para outros sites', text: 'As ligações para o Facebook, o Instagram, o Google Maps e páginas de pagamento levam-no para outros sites, que têm as suas próprias políticas de privacidade.' },
      { title: 'Os seus direitos', text: 'Pode perguntar-nos que dados temos sobre si, ou pedir que os corrijamos ou apaguemos, enviando-nos um email. Também pode apresentar uma queixa à Comissão Nacional de Proteção de Dados (CNPD, cnpd.pt).' },
    ],
    updated: 'Última atualização: dezembro de 2026',
  },
};

export const pageTexts = (lang: Lang): PageTexts => (lang === 'pt' ? pt : en);

/** The association's bank details (checked against the old site, open question #1). */
export const BANK = {
  name: 'Associação dos Amigos do Canil de Portimão',
  bank: 'BPI Lagoa',
  iban: 'PT50 0010 0000 4780 9000 0010 8',
  bic: 'BBPIPTPL',
};

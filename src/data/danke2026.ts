/**
 * Texte der Dankeseite für die Weihnachtskarte 2026 (/danke2026/, /en/danke2026/, /fr/danke2026/).
 * Jeder Text steht in allen drei Sprachen; TypeScript meldet eine fehlende Sprache.
 * Die Seite selbst: src/components/pages/Danke2026Page.astro.
 *
 * Die Aussagen der Partner:innen wurden aus den deutschen Fassungen übersetzt.
 */
import type { Locale } from '@/i18n';
import type { IconName } from '@/components/ui/icons';
import elizabethPhoto from '@/assets/team/elizabeth-diego.jpg';
import mackenziePhoto from '@/assets/danke2026/mackenzie-wena.jpg';
import josephPhoto from '@/assets/danke2026/joseph-ssebunya.jpg';
import sangoPhoto from '@/assets/danke2026/sango-shila.jpg';

type L<T = string> = Record<Locale, T>;

type CountryKey = 'kenia' | 'kongo' | 'uganda';

export const COUNTRIES: Record<CountryKey, { name: L; voiceFrom: L }> = {
  kenia: {
    name: { de: 'Kenia', en: 'Kenya', fr: 'Kenya' },
    voiceFrom: { de: 'Stimme aus Kenia', en: 'Voice from Kenya', fr: 'Voix du Kenya' },
  },
  kongo: {
    name: { de: 'DR Kongo', en: 'DR Congo', fr: 'RD Congo' },
    voiceFrom: { de: 'Stimme aus der DR Kongo', en: 'Voice from the DR Congo', fr: 'Voix de la RD Congo' },
  },
  uganda: {
    name: { de: 'Uganda', en: 'Uganda', fr: 'Ouganda' },
    voiceFrom: { de: 'Stimme aus Uganda', en: 'Voice from Uganda', fr: "Voix de l'Ouganda" },
  },
};

/** Die drei Fragen, in dieser Reihenfolge beantwortet jede Person ihre `answers`. */
export const QUESTIONS: L<[string, string, string]> = {
  de: ['Was hat sich verändert?', 'Ein Moment aus diesem Jahr', 'An die Spender:innen in Deutschland'],
  en: ['What has changed?', 'A moment from this year', 'To our donors in Germany'],
  fr: ["Qu'est-ce qui a changé ?", 'Un moment de cette année', 'Aux donatrices et donateurs en Allemagne'],
};

export type Voice = {
  name: string;
  country: CountryKey;
  role: L;
  /** Foto aus src/assets; ohne Foto erscheint ein Platzhalter. */
  photo?: ImageMetadata;
  /** Pro Sprache drei Antworten (siehe QUESTIONS), jede mit einem oder mehreren Absätzen. */
  answers: L<[string[], string[], string[]]>;
};

export const VOICES: Voice[] = [
  {
    name: 'Elizabeth Akinyi Diego',
    country: 'kenia',
    role: { de: 'Community Scout', en: 'Community Scout', fr: 'Community Scout' },
    photo: elizabethPhoto,
    answers: {
      de: [
        [
          'Die Hygiene hat sich verbessert, es gibt weniger Krankenhausbesuche wegen Krankheiten, die über das Wasser übertragen werden. Die Kinder haben auch mehr Zeit für Schule und Spiel. Früher mussten sie weite Wege gehen, um Wasser zu holen.',
        ],
        [
          'Ein fünfjähriges Kind zu sehen, das neugierig die einfache Wartung am Filter machen wollte und dafür WaterGuard hineingoss – natürlich unter Aufsicht. Das zeigt, dass die Kinder den Zugang zu sauberem, sicherem Wasser schätzen und dass die Filter nachhaltig wirken. Die Kinder interessieren sich dafür, die Familien und die Gemeinschaft übernehmen Verantwortung. Das gefilterte Wasser wird in der Gemeinschaft geteilt.',
        ],
        ['Wir sind sehr dankbar, denn die Filter haben für die Gemeinschaften viel Gutes bewirkt.'],
      ],
      en: [
        [
          'Hygiene has improved, and there are fewer hospital visits because of waterborne diseases. The children also have more time for school and play. Before, they had to walk long distances to fetch water.',
        ],
        [
          'Seeing a curious five-year-old who wanted to do the simple maintenance on the filter and poured WaterGuard into it – under supervision, of course. It shows that the children value access to clean, safe water and that the filters have a lasting effect. The children take an interest, and the families and the community take responsibility. The filtered water is shared within the community.',
        ],
        ['We are very grateful, because the filters have done the communities a lot of good.'],
      ],
      fr: [
        [
          "L'hygiène s'est améliorée et il y a moins de visites à l'hôpital à cause des maladies transmises par l'eau. Les enfants ont aussi plus de temps pour l'école et le jeu. Avant, ils devaient faire de longs trajets pour aller chercher de l'eau.",
        ],
        [
          "Voir un enfant de cinq ans, curieux, vouloir faire le simple entretien du filtre et y verser du WaterGuard – sous surveillance, bien sûr. Cela montre que les enfants apprécient l'accès à une eau propre et sûre, et que les filtres ont un effet durable. Les enfants s'y intéressent, les familles et la communauté prennent leurs responsabilités. L'eau filtrée est partagée au sein de la communauté.",
        ],
        ['Nous sommes très reconnaissants, car les filtres ont fait beaucoup de bien aux communautés.'],
      ],
    },
  },
  {
    name: 'Mackenzie Wena',
    country: 'kenia',
    role: { de: 'Projektmitarbeiter', en: 'Project officer', fr: 'Chargé de projet' },
    photo: mackenziePhoto,
    answers: {
      de: [
        [
          'Früher kauften die meisten Familien Chlor, um ihr Wasser sauber zu machen. Seit die Wassertanks und Filter da sind, sparen sie dieses Geld, zum Beispiel in Sukumawiki, wo die Menschen früher auf Seen und Wasserlöcher angewiesen waren. Das Geld fließt jetzt in andere Bedürfnisse des Haushalts.',
        ],
        [
          'Zu sehen, wie Menschen aus Sukumawiki und Kabonyo davon profitieren, besonders Frauen und Kinder, hat mich sehr erfüllt. Mehr als 100 Haushalte nutzen dort die neuen Regenwassertanks mit zusammen 10.000 Litern. Sie kochen ihr Trinkwasser nicht mehr ab, holen kein schmutziges Wasser mehr aus Seen, Flüssen und Wasserlöchern und kaufen auch kein Trinkwasser mehr.',
          'Besonders gefreut hat mich das Gesundheitszentrum Shinyalu, wo es drei Filter gibt: Schwangere trinken sauberes, sicheres Wasser, und Kinder und Kranke müssen kein Trinkwasser mehr kaufen oder mitbringen.',
        ],
        [
          'Eure Unterstützung macht einen spürbaren Unterschied. Wasser ist Leben, und so hat WeWater Leben in die kenianischen Gemeinschaften gepumpt. Vielen, vielen Dank, Ahsanteni sana.',
        ],
      ],
      en: [
        [
          'Before, most families bought chlorine to make their water clean. Since the water tanks and filters arrived, they save that money, for example in Sukumawiki, where people used to depend on lakes and water holes. The money now goes to other household needs.',
        ],
        [
          'Seeing people in Sukumawiki and Kabonyo benefit, especially women and children, was very fulfilling for me. More than 100 households there use the new rainwater tanks, which hold 10,000 litres in total. They no longer boil their drinking water, no longer fetch dirty water from lakes, rivers and water holes, and no longer buy drinking water.',
          'I was especially happy about Shinyalu Health Centre, which has three filters: pregnant women drink clean, safe water, and children and patients no longer have to buy or bring their own drinking water.',
        ],
        [
          'Your support makes a real difference. Water is life, and so WeWater has pumped life into Kenyan communities. Thank you very, very much, Ahsanteni sana.',
        ],
      ],
      fr: [
        [
          "Avant, la plupart des familles achetaient du chlore pour rendre leur eau propre. Depuis l'arrivée des réservoirs et des filtres, elles économisent cet argent, par exemple à Sukumawiki, où les habitants dépendaient autrefois des lacs et des points d'eau. Cet argent sert désormais à d'autres besoins du foyer.",
        ],
        [
          "Voir les habitants de Sukumawiki et de Kabonyo en profiter, en particulier les femmes et les enfants, m'a profondément comblé. Plus de 100 foyers y utilisent les nouveaux réservoirs d'eau de pluie, d'une capacité totale de 10 000 litres. Ils ne font plus bouillir leur eau de boisson, ne puisent plus d'eau sale dans les lacs, les rivières et les points d'eau, et n'achètent plus d'eau potable.",
          "J'ai été particulièrement heureux pour le centre de santé de Shinyalu, qui dispose de trois filtres : les femmes enceintes boivent une eau propre et sûre, et les enfants et les malades n'ont plus à acheter ni à apporter leur eau potable.",
        ],
        [
          "Votre soutien fait une vraie différence. L'eau, c'est la vie, et WeWater a ainsi insufflé la vie dans les communautés kényanes. Merci, merci beaucoup, Ahsanteni sana.",
        ],
      ],
    },
  },
  {
    name: 'Sango Shila',
    country: 'kongo',
    role: {
      de: 'Direktor von À Portée de Mains',
      en: 'Director of À Portée de Mains',
      fr: "Directeur d'À Portée de Mains",
    },
    photo: sangoPhoto,
    answers: {
      de: [
        [
          'Vor dem Projekt hatten die Bewohner:innen dieser Gemeinschaft enorme Schwierigkeiten, an Trinkwasser zu kommen. Seit die Filter da sind, sind die Krankheitsfälle, die mit schmutzigen Händen zusammenhängen, an den Orten mit Filtern spürbar zurückgegangen.',
          'Heute hat sich die Lage deutlich verändert. Die Haushalte kommen leichter an Trinkwasser. Die Frauen verbringen weniger Zeit mit dem Wasserholen und haben mehr Zeit für ihre Arbeit und ihre Familien. Die Kinder gewöhnen sich nach und nach bessere Hygiene an, vor allem das Händewaschen in den wichtigen Momenten. In den Schulen hat das verbesserte Regenwassersystem von À Portée de Mains zu einer saubereren Umgebung beigetragen, in der man besser lernen kann.',
        ],
        [
          'Was uns besonders bewegt und erleichtert hat: Die Frauen kommen vom Feld und trinken in großer Zahl Wasser aus dem Filter am Ende des Dorfes. Er steht an der Straße, die die meisten Bäuerinnen und Bauern auf dem Weg zu ihren Feldern nehmen. Für uns ist das ein Zeichen, dass das Projekt sein Ziel erreicht hat.',
        ],
        [
          'Wir hoffen, dass ihr weiter an unserer Seite bleibt, damit noch mehr Gemeinschaften in Fizi und in anderen Provinzen der DR Kongo Zugang zu sauberem Wasser bekommen.',
        ],
      ],
      en: [
        [
          'Before the project, the people of this community had enormous difficulty getting drinking water. Since the filters arrived, cases of illness linked to dirty hands have dropped noticeably in the places with filters.',
          'Today the situation has changed considerably. Households get drinking water more easily. Women spend less time fetching water and have more time for their work and their families. Children are gradually adopting better hygiene, above all washing their hands at key moments. In the schools, the improved rainwater system from À Portée de Mains has helped create a cleaner environment where children can learn better.',
        ],
        [
          'What especially moved and relieved us: women coming back from the fields drink from the filter at the end of the village in large numbers. It stands by the road that most farmers take to their fields. For us, that is a sign that the project has reached its goal.',
        ],
        [
          'We hope you will stay by our side so that even more communities in Fizi and in other provinces of the DR Congo get access to clean water.',
        ],
      ],
      fr: [
        [
          "Avant le projet, les habitants de cette communauté avaient d'énormes difficultés à se procurer de l'eau potable. Depuis l'arrivée des filtres, les cas de maladies liées aux mains sales ont nettement diminué dans les lieux équipés de filtres.",
          "Aujourd'hui, la situation a beaucoup changé. Les ménages accèdent plus facilement à l'eau potable. Les femmes passent moins de temps à la corvée d'eau et en ont davantage pour leur travail et leur famille. Les enfants adoptent peu à peu de meilleures pratiques d'hygiène, surtout le lavage des mains aux moments clés. Dans les écoles, le système amélioré de collecte d'eau de pluie d'À Portée de Mains a contribué à un environnement plus propre, plus favorable à l'apprentissage.",
        ],
        [
          "Ce qui nous a particulièrement touchés et soulagés : les femmes qui reviennent des champs viennent nombreuses boire l'eau du filtre installé au bout du village. Il se trouve au bord de la route que prennent la plupart des agricultrices et agriculteurs pour se rendre aux champs. Pour nous, c'est le signe que le projet a atteint son objectif.",
        ],
        [
          "Nous espérons que vous resterez à nos côtés, afin que davantage de communautés à Fizi et dans d'autres provinces de la RD Congo aient accès à l'eau potable.",
        ],
      ],
    },
  },
  {
    name: 'Joseph Ssebunya',
    country: 'uganda',
    role: { de: 'Community Scout', en: 'Community Scout', fr: 'Community Scout' },
    photo: josephPhoto,
    answers: {
      de: [
        [
          'Das Leben der Menschen hat sich wirklich verändert. Sie stecken sich nicht mehr mit den Krankheiten an, die über das Wasser übertragen werden und die sie früher hatten. Die weiten Wege, die sie früher für Trinkwasser zurücklegen mussten, belasten sie nicht mehr, und auch nicht der Brennstoff, den sie zum Abkochen des Trinkwassers brauchten. Das bisschen Geld, das sie so sparen, haben sie jetzt für andere dringende Bedürfnisse.',
        ],
        [
          'Der Tag im Juli, als ich zur routinemäßigen Wartung des Wasserfilters gefahren bin. Ich habe mir das trübe, verschmutzte Wasser aus dem Wasserbecken im Tal angesehen und dann das gefilterte Wasser aus dem WeWater-Filter. Das hat mich so stolz gemacht, dass wir das Leben dieser Menschen besser machen.',
        ],
        [
          'Ich kann unseren lieben Unterstützer:innen nur ein langes Leben wünschen. Möge der liebe Gott euch und eure Familien behüten. Wir sind stolz auf euch, weil ihr es möglich macht, dass Menschen in Uganda in schwer erreichbaren Dörfern Zugang zu sauberem Wasser haben, denn jeder Mensch hat ein Recht auf sauberes Wasser. Vielen Dank und frohe Weihnachten euch allen!',
        ],
      ],
      en: [
        [
          "People's lives have really changed. They no longer catch the waterborne diseases they used to have. The long walks they used to make for drinking water no longer weigh on them, and neither does the fuel they needed to boil their drinking water. The little money they save this way now goes to other urgent needs.",
        ],
        [
          "The day in July when I went for the routine maintenance of the water filter. I looked at the cloudy, polluted water from the water basin in the valley and then at the filtered water from the WeWater filter. It made me so proud that we are making these people's lives better.",
        ],
        [
          'I can only wish our dear supporters a long life. May the good Lord protect you and your families. We are proud of you, because you make it possible for people in hard-to-reach villages in Uganda to have access to clean water, and everyone has a right to clean water. Thank you very much and merry Christmas to you all!',
        ],
      ],
      fr: [
        [
          "La vie des gens a vraiment changé. Ils n'attrapent plus les maladies transmises par l'eau dont ils souffraient auparavant. Les longs trajets qu'ils devaient faire pour trouver de l'eau potable ne pèsent plus sur eux, pas plus que le combustible nécessaire pour la faire bouillir. Le peu d'argent ainsi économisé sert désormais à d'autres besoins urgents.",
        ],
        [
          "Le jour de juillet où je suis allé faire l'entretien de routine du filtre. J'ai regardé l'eau trouble et polluée du bassin dans la vallée, puis l'eau filtrée par le filtre WeWater. J'étais si fier que nous rendions la vie de ces personnes meilleure.",
        ],
        [
          "Je ne peux que souhaiter une longue vie à nos chers donateurs. Que le bon Dieu vous protège, vous et vos familles. Nous sommes fiers de vous, car grâce à vous, les habitants de villages difficiles d'accès en Ouganda ont accès à l'eau potable, et chacun a droit à une eau propre. Merci beaucoup et joyeux Noël à vous tous !",
        ],
      ],
    },
  },
];

/** Kennzahlen für "Was wir gemeinsam erreicht haben". */
export const STATS: { icon: IconName; value: L; label: L }[] = [
  {
    icon: 'tint',
    value: { de: '140', en: '140', fr: '140' },
    label: { de: 'WeWater-Filter im Einsatz', en: 'WeWater filters in use', fr: 'filtres WeWater en service' },
  },
  {
    icon: 'shield-check',
    value: { de: 'vor 7 Jahren', en: '7 years ago', fr: 'il y a 7 ans' },
    label: {
      de: 'starteten wir mit unserem ersten Projekt. Der Filter von damals läuft immer noch.',
      en: 'we started our first project. The filter from back then is still running.',
      fr: "nous lancions notre premier projet. Le filtre de l'époque fonctionne toujours.",
    },
  },
  {
    icon: 'water-tank',
    value: { de: '9 Projekte', en: '9 projects', fr: '9 projets' },
    label: {
      de: 'mit Regenwassertanks, Dachrinnen und Wasserleitungen',
      en: 'with rainwater tanks, gutters and water pipes',
      fr: "avec réservoirs d'eau de pluie, gouttières et conduites d'eau",
    },
  },
];

/** Alle übrigen Texte der Seite. */
export const TEXT = {
  de: {
    title: 'Danke, dass du auch 2026 dabei warst',
    description:
      'Ein Dankeschön von WeWater: Menschen aus Kenia, Uganda und der DR Kongo erzählen, was sauberes Wasser bei ihnen verändert.',
    heroAlt:
      'Zwei Projektpartner in blauen WeWater-Shirts stehen vor einer Gruppe von Menschen unter einem Baum, daneben ein AQQAcube-Wasserfilter.',
    intro:
      'Ohne dich gäbe es unsere Arbeit nicht. Doch ohne unsere Partner vor Ort auch nicht: Sie kümmern sich um die Filter, sind die Ansprechpartner für die Menschen, kennen ihre Gemeinschaften und sehen, was sich verändert. Wir lassen sie hier selbst zu Wort kommen.',
    voicesTitle: 'Stimmen von unseren Projektpartner:innen',
    voicesLead: 'Wähle eine Person aus oder wische zur nächsten Stimme.',
    voicesNav: 'Stimmen auswählen',
    slideLabel: (i: number, n: number, name: string) => `${i} von ${n}: ${name}`,
    portraitAlt: (name: string) => `Porträt von ${name}`,
    photoPlaceholder: 'Platzhalter für ein Foto',
    next: (name: string) => `Weiter zu ${name}`,
    backToFirst: 'Zurück zur ersten Stimme',
    statsTitle: 'Was wir gemeinsam erreicht haben',
    statsText: 'Möglich machen das unsere tollen Kolleg:innen in den Ländern, die unsere Projekte langfristig und regelmäßig überwachen – und',
    statsTextStrong: 'Menschen wie du, die uns unterstützen.',
    cardEyebrow: 'Unsere Weihnachtskarte',
    cardTitle: 'Danke an frauottilie.de',
    cardAlt:
      'Motiv unserer Weihnachtskarte: eine gemalte Tanne in einem Wassereimer, darüber gelbe Sterne, darunter „Frohes Fest“',
    cardText:
      'Das Motiv unserer Weihnachtskarte hat Andrea von frauottilie.de für uns gemalt, einem Studio für nachhaltiges Papierdesign. Danke für die schöne Gestaltung und die treue Unterstützung!',
    cardPrint:
      'Neben den vielfältigen Prints in ihrem Shop unterstützt uns das Team von Frau Ottilie auch mit dem Verkauf eines A4-Prints, bei dem der Gewinn an WeWater gespendet wird. Du findest ihn',
    cardPrintLink: 'hier im Shop von Frau Ottilie',
    contactTitle: 'Schreib uns',
    contactText:
      'Hat dir unsere Weihnachtskarte gefallen? Wir freuen uns über jede Nachricht von dir, ob Gruß, Frage oder ein Satz dazu, warum du dabei bist. Wir antworten dir persönlich.',
    contactMissingCard:
      'Bist du monatliche:r Spender:in und hast unsere Weihnachtskarte nicht erhalten? Wahrscheinlich haben wir deine Daten nicht. Melde dich bei uns, wir nehmen dich gerne mit auf.',
    contactEmail: 'E-Mail an uns',
    newsTitle: 'Auf dem Laufenden bleiben',
    newsText: 'Neuigkeiten aus den Projekten gibt es in unserem Newsletter.',
    giftAlt: 'Fröhliche Kinder und Erwachsene klatschen und jubeln neben einem blauen AQQAcube-Wasserfilter.',
    giftEyebrow: 'Last-Minute-Geschenk',
    giftTitle: 'Schenke eine Wasserspende zu Weihnachten',
    giftText:
      'Widme unsere personalisierte Wasserspende deinen Lieblingsmenschen: Du bekommst die Wasserspende als Karte zum Selbstausdrucken innerhalb von 24 Stunden. Ideal als sinnvolles Last-Minute-Geschenk – Gutes tun und Wasser spenden!',
    /** Hinweis für EN/FR: der Shop ist nur auf Deutsch. */
    giftShopNote: '',
    giftAmount: 'Spendenhöhe wählen',
    giftAmountPrefix: 'Wasserspende über ',
    supportTitle: 'Du möchtest uns dauerhaft unterstützen?',
    supportText: 'Alle Infos dazu findest du auf unserer Spendenseite.',
    supportCta: 'Jetzt dauerhaft unterstützen',
  },
  en: {
    title: 'Thank you for being with us in 2026',
    description:
      'A thank-you from WeWater: people from Kenya, Uganda and the DR Congo tell what clean water has changed for them.',
    heroAlt:
      'Two project partners in blue WeWater shirts stand in front of a group of people under a tree, next to an AQQAcube water filter.',
    intro:
      'Without you, our work would not exist. But it would not exist without our partners on the ground either: they look after the filters, are the people to turn to in their communities, know them well and see what changes. Here they tell it in their own words.',
    voicesTitle: 'Voices from our project partners',
    voicesLead: 'Choose a person or swipe to the next voice.',
    voicesNav: 'Choose a voice',
    slideLabel: (i: number, n: number, name: string) => `${i} of ${n}: ${name}`,
    portraitAlt: (name: string) => `Portrait of ${name}`,
    photoPlaceholder: 'Placeholder for a photo',
    next: (name: string) => `On to ${name}`,
    backToFirst: 'Back to the first voice',
    statsTitle: 'What we achieved together',
    statsText:
      'This is made possible by our wonderful colleagues in the project countries, who monitor our projects regularly and for the long term – and by',
    statsTextStrong: 'people like you who support us.',
    cardEyebrow: 'Our Christmas card',
    cardTitle: 'Thank you to frauottilie.de',
    cardAlt:
      'Our Christmas card motif: a painted fir tree in a water bucket, yellow stars above it and “Frohes Fest” (Merry Christmas) below',
    cardText:
      'The motif of our Christmas card was painted for us by Andrea of frauottilie.de, a studio for sustainable paper design. Thank you for the beautiful design and your loyal support!',
    cardPrint:
      'Besides the many prints in their shop, the Frau Ottilie team also supports us by selling an A4 print whose profit is donated to WeWater. You can find it',
    cardPrintLink: 'here in the Frau Ottilie shop',
    contactTitle: 'Write to us',
    contactText:
      'Did you like our Christmas card? We are happy about every message, whether a greeting, a question or a line on why you are part of this. We will answer you personally.',
    contactMissingCard:
      "Are you a monthly donor and didn't receive our Christmas card? We probably don't have your details. Get in touch and we will gladly add you.",
    contactEmail: 'Email us',
    newsTitle: 'Stay up to date',
    newsText: 'News from our projects comes in our newsletter.',
    giftAlt: 'Happy children and adults clapping and cheering next to a blue AQQAcube water filter.',
    giftEyebrow: 'Last-minute gift',
    giftTitle: 'Give a water donation for Christmas',
    giftText:
      'Dedicate our personalised water donation to your loved ones: you receive it as a card to print yourself within 24 hours. Ideal as a meaningful last-minute gift – do good and donate water!',
    giftShopNote: 'Our shop is in German.',
    giftAmount: 'Choose an amount',
    giftAmountPrefix: 'Water donation of ',
    supportTitle: 'Would you like to support us long-term?',
    supportText: 'You will find all the information on our donation page.',
    supportCta: 'Support us long-term',
  },
  fr: {
    title: "Merci d'avoir été à nos côtés en 2026",
    description:
      "Un grand merci de WeWater : des personnes du Kenya, de l'Ouganda et de la RD Congo racontent ce que l'eau potable a changé pour elles.",
    heroAlt:
      "Deux partenaires de projet en t-shirts WeWater bleus devant un groupe de personnes sous un arbre, à côté d'un filtre à eau AQQAcube.",
    intro:
      "Sans vous, notre travail n'existerait pas. Mais sans nos partenaires sur place non plus : ils s'occupent des filtres, sont les interlocuteurs des habitants, connaissent leurs communautés et voient ce qui change. Nous leur laissons ici la parole.",
    voicesTitle: 'La parole à nos partenaires de projet',
    voicesLead: 'Choisissez une personne ou faites défiler jusqu’à la voix suivante.',
    voicesNav: 'Choisir une voix',
    slideLabel: (i: number, n: number, name: string) => `${i} sur ${n} : ${name}`,
    portraitAlt: (name: string) => `Portrait de ${name}`,
    photoPlaceholder: 'Emplacement pour une photo',
    next: (name: string) => `Passer à ${name}`,
    backToFirst: 'Revenir à la première voix',
    statsTitle: 'Ce que nous avons accompli ensemble',
    statsText:
      'Tout cela est possible grâce à nos formidables collègues dans les pays de projet, qui suivent nos projets régulièrement et sur la durée – et grâce à',
    statsTextStrong: 'des personnes comme vous, qui nous soutiennent.',
    cardEyebrow: 'Notre carte de Noël',
    cardTitle: 'Merci à frauottilie.de',
    cardAlt:
      'Motif de notre carte de Noël : un sapin peint dans un seau d’eau, des étoiles jaunes au-dessus et « Frohes Fest » (Joyeuses fêtes) en dessous',
    cardText:
      "Le motif de notre carte de Noël a été peint pour nous par Andrea de frauottilie.de, un studio de papeterie durable. Merci pour ce joli dessin et pour votre fidèle soutien !",
    cardPrint:
      "En plus des nombreuses affiches de sa boutique, l'équipe de Frau Ottilie nous soutient aussi en vendant une affiche A4 dont les bénéfices sont reversés à WeWater. Vous la trouverez",
    cardPrintLink: 'ici, dans la boutique de Frau Ottilie',
    contactTitle: 'Écrivez-nous',
    contactText:
      "Notre carte de Noël vous a plu ? Chaque message nous fait plaisir, qu'il s'agisse d'un bonjour, d'une question ou de quelques mots sur ce qui vous motive à nous soutenir. Nous vous répondrons personnellement.",
    contactMissingCard:
      "Vous faites un don mensuel et n'avez pas reçu notre carte de Noël ? Nous n'avons probablement pas vos coordonnées. Contactez-nous, nous vous ajouterons avec plaisir.",
    contactEmail: 'Nous écrire par e-mail',
    newsTitle: 'Restez informés',
    newsText: 'Les nouvelles de nos projets sont dans notre newsletter.',
    giftAlt: "Des enfants et des adultes joyeux applaudissent à côté d'un filtre à eau AQQAcube bleu.",
    giftEyebrow: 'Cadeau de dernière minute',
    giftTitle: "Offrez un don d'eau pour Noël",
    giftText:
      "Dédiez notre don d'eau personnalisé aux personnes que vous aimez : vous le recevez sous forme de carte à imprimer vous-même, dans les 24 heures. Idéal comme cadeau de dernière minute qui a du sens – faire le bien et donner de l'eau !",
    giftShopNote: 'Notre boutique est en allemand.',
    giftAmount: 'Choisissez un montant',
    giftAmountPrefix: "Don d'eau de ",
    supportTitle: 'Vous souhaitez nous soutenir durablement ?',
    supportText: 'Vous trouverez toutes les informations sur notre page de dons.',
    supportCta: 'Nous soutenir durablement',
  },
} satisfies Record<Locale, unknown>;

/** Stellt sicher, dass Englisch und Französisch jeden Text haben, den es auf Deutsch gibt. */
export type DankeText = (typeof TEXT)['de'];
TEXT satisfies Record<Locale, DankeText>;

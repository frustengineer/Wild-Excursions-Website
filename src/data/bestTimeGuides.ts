/**
 * "Best time to visit <park>" guides, one per reserve.
 *
 * Tadoba, Kanha and Pench are written by hand in articles.ts because they are
 * our highest-traffic parks and carry more detail than this shape allows.
 * Everything else is generated from the entries below.
 *
 * Sourcing rules applied to every field here:
 *  - Zones, gates and gateways come from circuitParks.ts, which was built against
 *    forest-department material plus an independent source.
 *  - Closed days come from parkFaqs.ts or this site's own researched park pages.
 *    Where we have no verified closure, `closedDays` says so instead of guessing.
 *  - Season dates are the usual notified window. They are set by order each season
 *    and they move, so every page tells the reader we reconfirm for their dates.
 *  - Population figures are from the All India Tiger Estimation 2022 or the named
 *    state survey, never from an operator page.
 *
 * The Supreme Court's 17 November 2025 judgment banned night tourism in tiger
 * reserves and barred phones from core tourism zones. Every page carries that,
 * because most other pages about these parks still do not.
 */

export interface BestTimeGuide {
  /** url slug fragment and tours.ts jungle key */
  park: string;
  name: string;
  full: string;
  state: string;
  /** one line: what this reserve is actually for */
  knownFor: string;
  /** the direct answer, first thing on the page; may contain HTML */
  verdict: string;
  season: string;
  monsoon: string;
  /** verified closures, or an explicit statement that we could not verify one */
  closedDays: string;
  zones: string;
  gateway: string;
  wildlife: string;
  /** the national night-tourism ban applies to tiger reserves */
  tigerReserve: boolean;
  /** season, months, weather, what it is best for */
  seasons: Array<[string, string, string, string]>;
  /** month-by-month prose, each entry one paragraph */
  months: string[];
  /** one park-specific section: the thing that makes this reserve itself */
  special: { heading: string; paragraphs: string[] };
  recommend: string[];
  tourSlugs: string[];
  circuitSlugs?: string[];
  /** stockCredits slug, only where we hold a photo of this park */
  photo?: string;
  /** extra links for the quick answer */
  links: Array<[string, string]>;
  faqExtra?: Array<{ question: string; answer: string }>;
}

const MP_CLOSED =
  'Core-zone afternoon drives are closed on Wednesdays — morning drives run. Holi and Diwali are closed days. This is the standard practice across Madhya Pradesh’s tiger reserves.';

const MP_SEASONS: Array<[string, string, string, string]> = [
  ['Post-monsoon', 'October', 'Warm days, green forest, tall grass', 'Quiet trips and the greenest landscape — sightings are hard work in that much cover'],
  ['Winter', 'November–February', 'Cold dawns into single figures, mild pleasant days', 'Families and photographers; comfortable drives and good light'],
  ['Summer', 'March–June', 'Hot, commonly past 40°C from April', 'The best sightings of the year — bare forest, animals tied to water'],
  ['Monsoon', 'July–September', 'Heavy rain, high humidity', 'Core closed; buffer access varies with the roads'],
];

export const bestTimeGuides: BestTimeGuide[] = [
  /* ------------------------------------------------------ MADHYA PRADESH */
  {
    park: 'bandhavgarh',
    name: 'Bandhavgarh',
    full: 'Bandhavgarh Tiger Reserve',
    state: 'Madhya Pradesh',
    knownFor: 'cliff and fort country over very dense tiger habitat',
    verdict:
      'Bandhavgarh’s core is open from roughly mid-October to the end of June. <strong>March to June</strong> gives the best tiger sightings by a clear margin — the sal drops its leaves, the ravines open up and the heat forces animals to known water. <strong>November to February</strong> is far more comfortable and still good. The thing that decides a Bandhavgarh trip is not the month, though: it is <strong>whether you can get a Tala permit</strong>, and in a holiday week that means booking months ahead.',
    season: 'Usually mid-October to mid-June, set by forest department order each season',
    monsoon: 'Core closed 1 July to 30 September',
    closedDays: MP_CLOSED,
    zones: 'Core: Tala, Magadhi and Khitauli, each a separate permit. Buffer: Dhamokhar, Johila and Panpatha, usually with lighter vehicle pressure',
    gateway: 'Jabalpur by road, or the Umaria railhead',
    wildlife: 'Tiger (135 in the 2022 estimation), leopard, sloth bear, dhole',
    tigerReserve: true,
    seasons: MP_SEASONS,
    months: [
      '<strong>October.</strong> The park reopens mid-month. The sal is still green and the ravines are full of cover, so this is the quietest and least productive part of the season — and the cheapest.',
      '<strong>November to February.</strong> Cold mornings, mild afternoons and the most comfortable drives of the year. Sightings are steady rather than spectacular: there is still enough leaf cover in Bandhavgarh’s sal that a tiger does not have to show itself. Late December is the busiest fortnight of the season.',
      '<strong>March to April.</strong> This is where Bandhavgarh changes character. Leaf fall opens the ravines, water shrinks to known points, and sighting odds climb week by week. Holi is a closed day.',
      '<strong>May to June.</strong> Hot, often past 42°C, and the best odds of the year. Bandhavgarh’s compact size works in your favour now — the drive between the morning’s alarm call and the afternoon’s waterhole is short. The core closes on 30 June.',
    ],
    special: {
      heading: 'Why the zone matters more than the month',
      paragraphs: [
        '<strong>Tala</strong> is the famous zone and the one everyone requests. It is also the hardest to get, and in Christmas or New Year week it is effectively unavailable to anyone booking late.',
        'That is less of a problem than it sounds. Tiger ranges cross zone boundaries, and <strong>Magadhi</strong> and <strong>Khitauli</strong> are not consolation prizes — they are simply less fought over. The buffer zones, Dhamokhar, Johila and Panpatha, carry lighter vehicle pressure again.',
        'The practical advice is the same one we give for every Central India reserve: <strong>take the permit you can get and plan the lodge around it</strong>, rather than booking a lodge for Tala and hoping.',
      ],
    },
    recommend: [
      '<strong>A first visit, or with family:</strong> late November to mid-February, avoiding Christmas week.',
      '<strong>Best tiger odds:</strong> April to mid-June, with the afternoon drive prioritised.',
      '<strong>The balance:</strong> March — open forest, climbing odds, mornings still pleasant.',
      '<strong>Combining it:</strong> Bandhavgarh pairs naturally with Kanha or Panna on a 6–8 night route.',
    ],
    tourSlugs: ['bandhavgarh-tiger-safari', 'bandhavgarh-short-safari', 'bandhavgarh-extended-safari', 'bandhavgarh-grand-safari'],
    circuitSlugs: ['kanha-bandhavgarh-tiger-safari', 'bandhavgarh-panna-tiger-safari', 'madhya-pradesh-tiger-triangle', 'tigers-and-temples-bandhavgarh-panna-khajuraho'],
    photo: 'bandhavgarh-tiger-stock-01',
    links: [['/bandhavgarh-jungle-safari-booking/', 'Book a Bandhavgarh safari'], ['/tours/bandhavgarh/', 'Bandhavgarh packages']],
    faqExtra: [
      {
        question: 'Which zone is best at Bandhavgarh?',
        answer:
          'Tala has the reputation and the highest demand, but tiger ranges cross zone boundaries, so Magadhi and Khitauli are genuinely good rather than second-best. The buffer zones — Dhamokhar, Johila and Panpatha — carry lighter vehicle pressure. Take the permit you can get for your dates and choose the lodge afterwards.',
      },
    ],
  },
  {
    park: 'panna',
    name: 'Panna',
    full: 'Panna Tiger Reserve',
    state: 'Madhya Pradesh',
    knownFor: 'river gorges and a reintroduced tiger population',
    verdict:
      'Panna’s core is open roughly mid-October to the end of June, and it is one of the few Indian reserves where the <strong>landscape</strong> is as much the reason to come as the tiger. <strong>November to February</strong> is the most comfortable and the best time for the Ken river and its gorges; <strong>March to June</strong> gives the better tiger odds. Panna is also under an hour from Khajuraho, which makes it the easiest tiger reserve in India to add to a cultural trip.',
    season: 'Usually mid-October to the end of June',
    monsoon: 'Core zones close 1 July to 30 September',
    closedDays: 'Evening safaris are closed every Wednesday across the reserve. Holi and Diwali are closed days.',
    zones: 'Madla and Hinauta are the two entries named by the Madhya Pradesh forest department',
    gateway: 'Khajuraho, under an hour from the Madla side',
    wildlife: 'Tiger (a reintroduced population), leopard, sloth bear, gharial and mugger on the Ken',
    tigerReserve: true,
    seasons: MP_SEASONS,
    months: [
      '<strong>October.</strong> Reopening, with the Ken running high and the plateau green. The best month for the river and the worst for tigers.',
      '<strong>November to February.</strong> Cool, clear and the most pleasant time to be on the Ken. Boat rides, where they are running, are at their best, and the winter birding along the river is excellent.',
      '<strong>March to April.</strong> The dry deciduous forest opens up and tiger sightings improve sharply. Water levels in the Ken drop, which concentrates everything along the river.',
      '<strong>May to June.</strong> Hot and the most productive for tigers. The gorges hold the last water on the plateau, so the river is where to be in the late afternoon. The core closes on 30 June.',
    ],
    special: {
      heading: 'Panna’s comeback, and the Ken',
      paragraphs: [
        'Panna is the reserve that lost all of its tigers. By 2009 poaching had emptied it, and the population you see today is the result of a reintroduction programme that has since become the most-cited tiger recovery in India after Sariska.',
        'That history is worth knowing on a drive here. Every tiger in Panna descends from animals brought in and watched over, which is a different kind of sighting from one in Kanha.',
        'The <strong>Ken river gorges</strong> are the other reason to come. Boat rides on the Ken are offered subject to season, water level and current rules, and gharial and mugger are both resident. Combined with Khajuraho under an hour away, Panna makes a genuinely different trip from the Central India tiger circuit.',
      ],
    },
    recommend: [
      '<strong>For the landscape and the river:</strong> November to February.',
      '<strong>Best tiger odds:</strong> April to mid-June.',
      '<strong>With Khajuraho:</strong> any month of the season — two nights at Panna plus the temples is the easiest cultural-and-wildlife pairing in India.',
    ],
    tourSlugs: ['panna-tiger-safari', 'panna-short-safari', 'panna-extended-safari', 'panna-grand-safari'],
    circuitSlugs: ['bandhavgarh-panna-tiger-safari', 'tigers-and-temples-bandhavgarh-panna-khajuraho', 'madhya-pradesh-tiger-triangle'],
    photo: 'panna-ken-river-stock-01',
    links: [['/tours/panna/', 'Panna packages'], ['/blogs/best-wildlife-safaris-in-india/', 'How Panna compares nationally']],
  },
  {
    park: 'satpura',
    name: 'Satpura',
    full: 'Satpura Tiger Reserve',
    state: 'Madhya Pradesh',
    knownFor: 'walking safaris, canoeing and the Denwa backwaters',
    verdict:
      'Satpura is open roughly mid-October to the end of June, and it is the one Indian tiger reserve where <strong>the month matters less than what you want to do</strong>. Satpura permits walking safaris with a trained naturalist, plus canoe and boat time on the Denwa — formats almost no other reserve allows. <strong>November to February</strong> is the best window for walking and water; <strong>March to June</strong> gives better big-cat odds. If a guaranteed tiger is the point of your trip, go elsewhere; if the whole wilderness is, Satpura is the best park in Central India.',
    season: 'Usually mid-October to the end of June',
    monsoon: 'Closed through the monsoon months',
    closedDays: 'Closed on Holi and Diwali, and through the monsoon. Gate hours run roughly 6 AM to 5 PM.',
    zones: 'Madhai is the main gate, and the entry all the core activities run from',
    gateway: 'Bhopal, about four hours; Pipariya is the nearest railhead',
    wildlife: 'Leopard, sloth bear, Indian giant squirrel, gaur, and the translocated hard-ground barasingha',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'October', 'Warm, green, the Denwa full', 'Boat and canoe time at its best'],
      ['Winter', 'November–February', 'Cold mornings, mild days', 'Walking safaris, canoeing, birding — the signature Satpura trip'],
      ['Summer', 'March–June', 'Hot, past 40°C from April', 'Better leopard, bear and tiger odds; walking is harder work'],
      ['Monsoon', 'July–September', 'Heavy rain', 'Closed'],
    ],
    months: [
      '<strong>October to November.</strong> The Denwa is high, the hills are green and the walking is at its most pleasant. This is the best period for the canoe and boat formats that make Satpura different.',
      '<strong>December to February.</strong> Cold mornings in the ravines and the best all-round month for the park’s mix of activities. Birding peaks, and the giant squirrels are easy in the tall forest.',
      '<strong>March to April.</strong> The forest opens, and leopard and sloth bear sightings improve markedly. Walking becomes warm work by mid-morning.',
      '<strong>May to June.</strong> Hottest and best for big cats, though Satpura’s steep terrain means it never becomes the open-waterhole experience that Tadoba or Bandhavgarh offer in May.',
    ],
    special: {
      heading: 'What you can do here that you cannot do elsewhere',
      paragraphs: [
        'Almost every Indian tiger reserve gives you one format: a Gypsy on a fixed route, twice a day. Satpura gives you four.',
        '<strong>Walking safaris</strong> with a trained naturalist and an armed forest guide are the headline. Being on foot changes the scale of the forest completely, and it is the single best way to understand a landscape rather than tick off a species.',
        '<strong>Canoe and boat time on the Denwa</strong> backwaters is the other. It is the best birding in the reserve and the quietest wildlife watching in Central India.',
        'The trade-off is honest: Satpura has fewer tigers and steeper, denser country than its neighbours, so a tiger here is a bonus rather than an expectation. People who come knowing that leave happier than people who do not.',
      ],
    },
    recommend: [
      '<strong>For walking, canoeing and the Denwa:</strong> November to February.',
      '<strong>For leopard and sloth bear:</strong> March to June.',
      '<strong>Combining it:</strong> Satpura with Kanha gives you the two most different parks in Madhya Pradesh in one route.',
    ],
    tourSlugs: ['satpura-wildlife-safari', 'satpura-short-safari', 'satpura-extended-safari', 'satpura-grand-safari'],
    circuitSlugs: ['kanha-satpura-tiger-safari', 'madhya-pradesh-tiger-triangle'],
    photo: 'satpura-denwa-river-stock-01',
    links: [['/tours/satpura/', 'Satpura packages'], ['/blogs/best-wildlife-safaris-in-india/', 'How Satpura compares nationally']],
    faqExtra: [
      {
        question: 'Can you walk in Satpura?',
        answer:
          'Yes — Satpura is one of the very few Indian tiger reserves that permits walking safaris, accompanied by a trained naturalist and a forest guide. It also offers canoe and boat time on the Denwa backwaters. These formats are what distinguish Satpura from every other park in Central India, and they are at their best from November to February.',
      },
    ],
  },
  {
    park: 'sanjay-dubri',
    name: 'Sanjay Dubri',
    full: 'Sanjay Dubri Tiger Reserve',
    state: 'Madhya Pradesh',
    knownFor: 'extensive sal forest on the Baghelkhand plateau, with almost no visitors',
    verdict:
      'Sanjay Dubri runs on the usual Madhya Pradesh season — roughly mid-October to the end of June, with the core closed through the monsoon. <strong>March to June</strong> gives the best sightings, as everywhere in Central India. What makes Sanjay Dubri worth the detour is not the odds but the emptiness: this is one of the least-visited tiger reserves in Madhya Pradesh, and on most drives you will not see another vehicle.',
    season: 'Usually mid-October to the end of June',
    monsoon: 'Core closed through the monsoon, roughly July to September',
    closedDays:
      'Madhya Pradesh’s standard reserve closures apply — core afternoon drives on Wednesdays, plus Holi and Diwali. Sanjay Dubri publishes less than the bigger reserves do, so we reconfirm the current position for your dates rather than assume it.',
    zones: 'Extensive sal and mixed deciduous forest on the Baghelkhand plateau, with a small number of tourism routes',
    gateway: 'By road from Jabalpur or Varanasi; this is a reserve you reach deliberately rather than in passing',
    wildlife: 'Tiger, leopard, sloth bear, dhole, and a long resident bird list',
    tigerReserve: true,
    seasons: MP_SEASONS,
    months: [
      '<strong>October to November.</strong> Green, quiet and beautiful, with high cover and low odds. Sanjay Dubri is quiet in every month, so this is quiet even by its own standard.',
      '<strong>December to February.</strong> Cold mornings and comfortable drives. The sal thins slowly, so visibility improves later here than in the drier reserves to the west.',
      '<strong>March to April.</strong> Leaf fall opens the plateau and sightings improve. This is the point at which the trip starts to justify itself on wildlife as well as solitude.',
      '<strong>May to June.</strong> Hot and the best for big cats. The core closes on 30 June.',
    ],
    special: {
      heading: 'Who Sanjay Dubri is for',
      paragraphs: [
        'Not a first safari. Sanjay Dubri has fewer tourism routes, fewer lodges and fewer tigers in its tourism zones than Bandhavgarh or Kanha, and a two-night trip here can easily pass without a big cat.',
        'What it has is space and silence. For a photographer who has worked the crowded reserves, or a traveller on a second or third India trip who wants a forest without a queue of Gypsies at every sighting, that is the whole point.',
        'It also pairs well with Bandhavgarh, which is the usual way we plan it — the odds from one reserve and the solitude from the other.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> April to mid-June.',
      '<strong>Most comfortable:</strong> December to February.',
      '<strong>Plan it as:</strong> two to three nights, added to a Bandhavgarh trip rather than visited alone.',
    ],
    tourSlugs: ['sanjay-dubri-tiger-safari', 'sanjay-dubri-short-safari', 'sanjay-dubri-extended-safari', 'sanjay-dubri-grand-safari'],
    circuitSlugs: ['bandhavgarh-sanjay-dubri-tiger-safari'],
    links: [['/tours/sanjay-dubri/', 'Sanjay Dubri packages']],
  },

  /* ---------------------------------------------------------- MAHARASHTRA */
  {
    park: 'nagzira',
    name: 'Nagzira',
    full: 'Nawegaon–Nagzira Tiger Reserve',
    state: 'Maharashtra',
    knownFor: 'quiet, lake-studded forest with very little traffic',
    verdict:
      'Nagzira’s safari season runs from <strong>October to the end of June</strong>, and the reserve is <strong>closed to visitors every Thursday</strong> — the single most important thing to know before you book. <strong>March to June</strong> gives the best sightings, as the forest lakes become the only water for miles. <strong>November to February</strong> is the comfortable season. Nagzira’s real appeal is traffic: it carries a fraction of the vehicles Tadoba does, three hours from the same airport.',
    season: 'October to the end of June',
    monsoon: 'Core closed through the monsoon, roughly July to September',
    closedDays: 'Closed to visitors every <strong>Thursday</strong>. Plan your safari days around it.',
    zones: 'Pitezari is the main entry; Chorkhamara, Mangezari and Umarzari are among the others',
    gateway: 'Nagpur, roughly three hours east; Gondia is the nearer railhead',
    wildlife: 'Tiger, leopard, sloth bear, gaur, dhole and a strong resident bird list',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'October', 'Warm, green, lakes full', 'The greenest landscape, lowest odds'],
      ['Winter', 'November–February', 'Cold mornings, mild days', 'Comfortable drives, excellent birding on the tanks'],
      ['Summer', 'March–June', 'Hot, into the 40s by May', 'Best sightings — the forest lakes become the only water'],
      ['Monsoon', 'July–September', 'Heavy rain', 'Closed'],
    ],
    months: [
      '<strong>October.</strong> Reopening. Hilly dry deciduous forest at its greenest, with the lakes and tanks full and animals dispersed across them.',
      '<strong>November to February.</strong> Cold mornings and the best birding of the year around the water. Safari timings in this window run roughly 6:30–10:30 AM and 2:00–6:00 PM.',
      '<strong>March to June.</strong> The productive half of the season. Timings shift to roughly 6:00–10:00 AM and 2:30–6:30 PM as the days lengthen, and the shrinking lakes concentrate everything.',
      '<strong>Every Thursday, all season.</strong> Closed. It is worth repeating because it is the mistake people make here.',
    ],
    special: {
      heading: 'Why go to Nagzira instead of Tadoba',
      paragraphs: [
        'It is a fair question, since both are about three hours from Nagpur and Tadoba has far more tigers.',
        'The answer is vehicle pressure. At Tadoba, a good sighting can draw a line of Gypsies. At Nagzira you can have a tiger on a forest road with nobody else there, and for a photographer that difference is worth more than a higher tiger count.',
        'The landscape is different too — hillier, wetter, studded with forest lakes and tanks rather than built around one big reservoir. Leopard, sloth bear, gaur and dhole are all realistic, and it stays green and active well past the winter months.',
        'The honest trade: lower odds of a tiger, much higher odds of a quiet forest. Most people pair it with Tadoba rather than choosing between them.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> April to mid-June.',
      '<strong>Most comfortable, and best for birds:</strong> November to February.',
      '<strong>Never:</strong> a Thursday.',
      '<strong>Plan it as:</strong> two nights added to a Tadoba trip, both from Nagpur.',
    ],
    tourSlugs: ['nagzira-tiger-safari', 'nagzira-weekend-safari', 'nagzira-extended-safari', 'nagzira-grand-safari'],
    circuitSlugs: ['maharashtra-tiger-trail', 'tigers-of-maharashtra-grand-tour'],
    links: [['/tours/nagzira/', 'Nagzira packages'], ['/blogs/best-time-to-visit-tadoba/', 'Compare with Tadoba']],
    faqExtra: [
      {
        question: 'Is Nagzira closed on any day of the week?',
        answer:
          'Yes. Nagzira is closed to visitors every Thursday, right through the season. It is the most common planning mistake here, because most Central Indian reserves close an afternoon rather than a whole day, and the two Maharashtra sanctuaries nearby close on different days again.',
      },
    ],
  },
  {
    park: 'tipeshwar',
    name: 'Tipeshwar',
    full: 'Tipeshwar Wildlife Sanctuary',
    state: 'Maharashtra',
    knownFor: 'open-country sightings in a small, closely watched sanctuary',
    verdict:
      'Tipeshwar’s safaris pause through the monsoon, <strong>July to September</strong>, and resume in <strong>October</strong>, running to the end of June. <strong>March to June</strong> gives the best sightings; <strong>November to February</strong> is the peak visitor season and the most comfortable. The number that shapes everything here is <strong>24 jeeps a day</strong> across two gates — a fraction of what the big reserves allow, which keeps Tipeshwar genuinely uncrowded and means peak-season permits need booking at least a month ahead.',
    season: 'October to the end of June',
    monsoon: 'Safaris pause July to September and resume in October',
    closedDays:
      'Closed every Monday. Sources publish this inconsistently \u2014 some give Tuesday, some omit a weekly closure \u2014 but Big Cats India and the Maharashtra Tourism sanctuary page both give Monday and we found none giving Tuesday. Only morning and evening drives run, with just 24 safaris a day across the sanctuary.',
    zones: 'Sunna and Mathani are the main entries, with Kodori on the western boundary',
    gateway: 'Nagpur, about three and a half hours; Hyderabad is a comparable drive from the south',
    wildlife: 'Tiger, leopard, sloth bear, nilgai, and open-country ungulates',
    tigerReserve: false,
    seasons: [
      ['Post-monsoon', 'October', 'Warm, green, grass high', 'Reopening; quiet and inexpensive'],
      ['Winter', 'November–February', 'Cold mornings, mild days', 'Peak season — book at least 30 days ahead'],
      ['Summer', 'March–June', 'Hot, into the 40s by May', 'Best sightings in open, dry country'],
      ['Monsoon', 'July–September', 'Heavy rain', 'Safaris paused'],
    ],
    months: [
      '<strong>October.</strong> Safaris resume. The undulating dry deciduous forest is green and the grass patches are high, so the open-country advantage Tipeshwar normally has is at its weakest.',
      '<strong>November to February.</strong> The peak season, and the one time of year permits are genuinely competitive. With only 24 jeeps a day, book at least 30 days ahead for these months.',
      '<strong>March to June.</strong> The best sightings. Tipeshwar’s open grass patches and thin forest give long sightlines once the leaves drop, which is why it has a reputation for sightings well above what its size suggests.',
      '<strong>July to September.</strong> Paused for the monsoon.',
    ],
    special: {
      heading: 'The 24-jeep rule, and why it matters',
      paragraphs: [
        'Tipeshwar allows <strong>24 jeeps a day</strong> — 12 from Sunna Gate and 12 from Mathani Gate, split evenly between the morning and evening drives. Tadoba, by comparison, runs many times that.',
        'Two things follow. First, Tipeshwar never feels crowded, even in its peak season, and a sighting is usually yours alone. Second, peak-season permits are a genuine constraint rather than a formality: November to February slots fill fast and 30 days is the minimum sensible lead time.',
        'It is a small, closely watched tiger population in open country, which is an unusual and rather good combination. It is also the reserve most often used as a quieter second stop on a Tadoba trip, or as a day’s detour from Hyderabad.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> March to mid-June.',
      '<strong>Most comfortable:</strong> November to February — but book 30 days out.',
      '<strong>Plan it as:</strong> two nights, from Nagpur or Hyderabad, often with Tadoba.',
    ],
    tourSlugs: ['tipeshwar-tiger-safari', 'tipeshwar-weekend-safari', 'tipeshwar-extended-safari', 'tipeshwar-grand-safari'],
    circuitSlugs: ['tadoba-tipeshwar-tiger-safari', 'maharashtra-tiger-trail'],
    links: [['/tours/tipeshwar/', 'Tipeshwar packages']],
    faqExtra: [
      {
        question: 'How far ahead should I book a Tipeshwar safari?',
        answer:
          'At least 30 days for the November to February peak season. Tipeshwar permits only 24 jeeps a day — 12 from Sunna Gate and 12 from Mathani Gate, split between the morning and evening drives — so popular slots fill quickly. Outside peak season the lead time is far more forgiving.',
      },
    ],
  },
  {
    park: 'bor',
    name: 'Bor',
    full: 'Bor Tiger Reserve',
    state: 'Maharashtra',
    knownFor: 'a compact reservoir reserve with capped vehicle numbers',
    verdict:
      'Bor runs the Maharashtra season — <strong>October to the end of June</strong>, with the core closed through the monsoon. <strong>March to June</strong> gives the best sightings, concentrated around the Bor reservoir. At about <strong>138 sq km of core</strong> this is among the smallest tiger reserves in India, with daily vehicle caps at both gates, and it is barely two hours from Nagpur — which makes it the most practical short safari in Maharashtra.',
    season: 'October to the end of June',
    monsoon: 'Core closed through the monsoon, roughly July to September',
    closedDays:
      'Closed every Monday, both the morning and the afternoon shift \u2014 confirmed on both gate booking pages and the Maharashtra Tourism sanctuary page. Daily vehicle caps also apply at both gates, so permit numbers are a second constraint on top of the closed day.',
    zones: 'Bordharan and Adegaon gates, with daily vehicle caps at both',
    gateway: 'Nagpur, about two hours by road via Wardha',
    wildlife: 'Tiger, leopard, sloth bear, and good waterbirds on the reservoir',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'October', 'Warm, green, reservoir full', 'Quiet and green; animals dispersed'],
      ['Winter', 'November–February', 'Cold mornings, mild days', 'Comfortable drives, waterbirds on the reservoir'],
      ['Summer', 'March–June', 'Hot, into the 40s by May', 'Best sightings — the reservoir edge is where everything goes'],
      ['Monsoon', 'July–September', 'Heavy rain', 'Closed'],
    ],
    months: [
      '<strong>October to November.</strong> The reservoir is full and the teak is green. Pleasant, quiet and not the time to come for a tiger.',
      '<strong>December to February.</strong> Cold mornings and the best birding on the water. Bor’s small size means two drives cover a lot of it.',
      '<strong>March to June.</strong> The reservoir drops and the forest bares, and in a reserve this compact that produces a genuine concentration of animals along the water. These are the months to come.',
      '<strong>July to September.</strong> Closed for the monsoon.',
    ],
    special: {
      heading: 'The smallest reserve, and why that works',
      paragraphs: [
        'Bor protects roughly <strong>138 sq km of core</strong>, which makes it one of the smallest tiger reserves in the country. On paper that sounds like a weakness.',
        'In practice a small reserve with a reservoir in the middle of it and capped vehicle numbers is an efficient place to spend two drives. There is less ground to cover, the water is central, and you are not competing with a long line of jeeps for a sighting.',
        'Its real advantage is distance: <strong>about two hours from Nagpur</strong> via Wardha, which is closer than Tadoba, Pench or Nagzira. For a weekend out of Nagpur, or a day either side of a flight, Bor is the one that fits.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> April to mid-June, at the reservoir.',
      '<strong>Most comfortable:</strong> November to February.',
      '<strong>Plan it as:</strong> one to two nights from Nagpur, or as a short extension to Tadoba or Pench.',
    ],
    tourSlugs: ['bor-tiger-safari', 'bor-short-safari', 'bor-extended-safari', 'bor-grand-safari'],
    circuitSlugs: ['maharashtra-tiger-trail', 'tigers-of-maharashtra-grand-tour'],
    links: [['/tours/bor/', 'Bor packages']],
  },
  {
    park: 'umred-karhandla',
    name: 'Umred-Karhandla',
    full: 'Umred-Karhandla Wildlife Sanctuary',
    state: 'Maharashtra',
    knownFor: 'open sightings an hour from Nagpur, with gate-specific closed days',
    verdict:
      'Umred-Karhandla’s main season runs from <strong>October, once the monsoon tracks have dried, to the middle of June</strong>. <strong>March to mid-June</strong> gives the best sightings; <strong>October and November</strong> are green, cool and uncrowded. The thing that catches people out here is the closures: <strong>Karhandla and Gothangaon gates close on Mondays, and Pauni Gate closes on Tuesdays</strong> — so the gate you book decides which days of the week your trip can run.',
    season: 'October to mid-June',
    monsoon: 'As a sanctuary rather than a tiger reserve core, its monsoon position is the one thing to confirm rather than assume each year',
    closedDays: '<strong>Karhandla and Gothangaon gates close on Mondays. Pauni Gate closes on Tuesdays.</strong> A Monday safari is possible if you book Pauni.',
    zones: 'Karhandla, Gothangaon and Pauni gates, each with its own closed day',
    gateway: 'Nagpur, about an hour and a half by road — the closest wildlife to the city',
    wildlife: 'Tiger, leopard, sloth bear, dhole, and a good resident bird list',
    tigerReserve: false,
    seasons: [
      ['Post-monsoon', 'October–November', 'Warm then cooling, green forest', 'Green, cool and uncrowded; water everywhere so animals are dispersed, but the light is at its best'],
      ['Winter', 'December–February', 'Cold mornings, mild days', 'Comfortable drives and improving visibility'],
      ['Summer', 'March–mid-June', 'Hot, into the 40s by May', 'Best sightings of the year'],
      ['Monsoon', 'Mid-June–September', 'Heavy rain', 'Confirm rather than assume — sanctuary rules differ from tiger reserve cores'],
    ],
    months: [
      '<strong>October and November.</strong> Green, cool and uncrowded, with the best light of the year. Water is everywhere, so animals are dispersed and sightings take work.',
      '<strong>December to February.</strong> Cold mornings and comfortable drives, with visibility improving as the grass drops.',
      '<strong>March to mid-June.</strong> The productive half. Umred-Karhandla is relatively open country, so once the leaves are down the sightlines are long and the water concentrates movement.',
      '<strong>Mid-June onward.</strong> The monsoon position for a sanctuary is not the same as for a tiger reserve core, and it is the one period we confirm against the current order rather than repeating last season’s rule.',
    ],
    special: {
      heading: 'The gate decides your week',
      paragraphs: [
        'Umred-Karhandla has three gates and two different closed days, which is unusual and worth planning around.',
        '<strong>Karhandla</strong> and <strong>Gothangaon</strong> are closed on <strong>Mondays</strong>. <strong>Pauni</strong> is closed on <strong>Tuesdays</strong>. So a Monday safari is perfectly possible — you simply have to book Pauni for it.',
        'Karhandla is the wildest-feeling of the three. Because the sanctuary is only about an hour and a half from Nagpur, it is also the easiest place in Maharashtra to fit a drive around a flight, which is why the closed days matter more here than they would at a reserve people visit for three nights.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> March to mid-June.',
      '<strong>Best light and lowest crowds:</strong> October and November.',
      '<strong>If your dates include a Monday:</strong> book Pauni.',
      '<strong>Plan it as:</strong> one to two nights from Nagpur, often with Tadoba or Pench.',
    ],
    tourSlugs: ['umred-karhandla-wildlife-safari', 'umred-karhandla-weekend-safari', 'umred-karhandla-extended-safari', 'umred-karhandla-grand-safari'],
    circuitSlugs: ['tadoba-umred-pench-tiger-safari', 'maharashtra-tiger-trail'],
    links: [['/blogs/umred-karhandla-safari-booking/', 'How Umred-Karhandla permits work'], ['/tours/umred-karhandla/', 'Umred-Karhandla packages']],
    faqExtra: [
      {
        question: 'Which days is Umred-Karhandla closed?',
        answer:
          'Karhandla and Gothangaon gates are closed on Mondays, and Pauni Gate is closed on Tuesdays. There is no single reserve-wide closed day, so the gate you book determines which days of the week your safari can run — a Monday drive is possible if you book Pauni.',
      },
    ],
  },
  /* ------------------------------------------------------------ RAJASTHAN */
  {
    park: 'ranthambore',
    name: 'Ranthambore',
    full: 'Ranthambore Tiger Reserve',
    state: 'Rajasthan',
    knownFor: 'tigers among fort ruins and lakes, and the hardest permits in India',
    verdict:
      'Ranthambore’s season runs roughly <strong>October to June</strong>, but the detail matters more here than anywhere else: <strong>zones 1–5 close during the monsoon, July to September, while zones 6–10 stay open year round</strong>. <strong>April to June</strong> gives the best sightings, when the lakes are the only water left. <strong>November to February</strong> is comfortable and the most heavily booked. Permit competition at Ranthambore is the worst in India, and it is the reason this park sits lower in our national ranking than its tigers deserve.',
    season: 'Generally October through June, subject to Rajasthan Forest Department notifications',
    monsoon: 'Zones 1–5 close July to September; zones 6–10 stay open year round',
    closedDays:
      'No weekly closed day. The binding constraint at Ranthambore is permit availability rather than closures — vehicles per zone are capped and release in timed windows.',
    zones: 'Ten zones. Zones 2 and 3 are considered prime tiger territory; zones 4 and 5 see frequent sightings around the lakes; zones 6–10 stay open through the monsoon',
    gateway: 'Sawai Madhopur, on the Delhi–Mumbai rail line; Jaipur is the usual airport',
    wildlife: 'Tiger, leopard, marsh crocodile, sloth bear and excellent dry-forest birding',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'October', 'Warm days, green dry forest', 'Zones reopening; green and relatively quiet'],
      ['Winter', 'November–February', 'Cold mornings around 8–12°C, mild afternoons', 'The most comfortable drives and the most competitive permits'],
      ['Summer', 'March–June', 'Hot, past 40°C in April and into the mid-40s by May', 'The best sightings of the year — the lakes are the only water'],
      ['Monsoon', 'July–September', 'Rain, humid', 'Zones 1–5 closed; zones 6–10 open'],
    ],
    months: [
      '<strong>October.</strong> The core zones reopen and the dry forest is briefly green. Sightings are moderate, crowds are still light and rates have not yet climbed.',
      '<strong>November to February.</strong> Cold mornings, excellent light on the fort and the lakes, and the busiest permits of the year. Winter drives run roughly 7:30–10:30 AM and 3:00–5:30 PM.',
      '<strong>March to April.</strong> The forest bares and sighting odds climb quickly. Timings shift earlier and later — roughly 6:30–9:30 AM and 4:00–6:30 PM — to work around sunrise and sunset.',
      '<strong>May to June.</strong> The hottest and the best. Padam Talao and the other lakes become the only reliable water in the reserve, and the tigers that use them are the ones in every photograph of Ranthambore you have ever seen.',
      '<strong>July to September.</strong> Zones 1–5 shut. Zones 6–10 keep running, which makes Ranthambore one of very few Indian tiger reserves where a monsoon safari in a legitimate tourism zone is possible.',
    ],
    special: {
      heading: 'The ten-zone system, and why it decides your trip',
      paragraphs: [
        'Ranthambore is divided into ten tourism zones, and unlike most reserves the differences between them are real and widely known. <strong>Zones 2 and 3</strong> are regarded as prime tiger territory. <strong>Zones 4 and 5</strong> produce frequent sightings around the water. Zones 6 to 10 are drier, further out, and the ones that stay open in the monsoon.',
        'Because everyone knows this, zone allocation is the whole game. Permits release in timed windows, vehicles per zone are capped, and in a holiday week the sought-after zones are gone within moments. Zone requests are not guaranteed by anybody, whatever a booking page implies.',
        'Our honest advice is to plan <strong>more drives rather than better zones</strong>. Four drives across whatever zones you are allocated beats two drives you spent a month trying to get into zone 3. If you want a specific zone on a specific date, that is a months-ahead decision.',
      ],
    },
    recommend: [
      '<strong>Best tiger odds:</strong> April to June, at the lakes.',
      '<strong>Most comfortable:</strong> November to February — book far ahead.',
      '<strong>For a monsoon safari:</strong> July to September in zones 6–10, the rare legitimate option.',
      '<strong>Plan it as:</strong> three nights and six drives, by rail from Delhi or road from Jaipur.',
    ],
    tourSlugs: ['ranthambore-tiger-safari', 'ranthambore-short-safari', 'ranthambore-extended-safari', 'ranthambore-grand-safari'],
    photo: 'ranthambore-tiger-roots-stock-01',
    links: [['/ranthambore-jungle-safari-booking/', 'Book a Ranthambore safari'], ['/tours/ranthambore/', 'Ranthambore packages']],
    faqExtra: [
      {
        question: 'Is Ranthambore open in the monsoon?',
        answer:
          'Partly, and that makes it unusual. Zones 1 to 5 close during the monsoon, July to September, but zones 6 to 10 stay open year round. So a legitimate monsoon safari at Ranthambore is possible, in the outer zones, at a time when almost every other Indian tiger reserve core is shut.',
      },
      {
        question: 'Which zone is best at Ranthambore?',
        answer:
          'Zones 2 and 3 are generally considered prime tiger territory, and zones 4 and 5 produce frequent sightings around the lakes. But zone allocation is capped and releases in timed windows, and nobody can guarantee you a specific zone. More drives across whatever zones you are allocated is a better strategy than fewer drives in a sought-after one.',
      },
    ],
  },
  {
    park: 'jhalana',
    name: 'Jhalana',
    full: 'Jhalana Leopard Reserve',
    state: 'Rajasthan',
    knownFor: 'a genuine leopard safari inside the city of Jaipur',
    verdict:
      'Jhalana runs <strong>all year</strong>, subject to closures, which makes it the rare Indian reserve with no monsoon shutdown. The best months are <strong>November to January</strong>, when leopards come out onto the rocks to sun themselves after a cold night and stay visible far longer than at any other time of year. <strong>October to March</strong> is the season everyone wants, and weekend shifts go weeks ahead. The whole thing sits inside Jaipur, so it costs you half a day rather than a trip.',
    season: 'Year round, subject to closures — no monsoon shutdown',
    monsoon: 'Open, though drives are the most likely to be cut short by heavy rain',
    closedDays:
      'No fixed weekly closure we can verify, but shift availability and timings change through the year and the reserve does close on occasion. We confirm the current position when booking.',
    zones: 'Two safari routes within the reserve, with two shifts a day of about two and a half hours each',
    gateway: 'Inside Jaipur itself — roughly 20 minutes from the city centre',
    wildlife: 'Indian leopard, striped hyena, desert fox, jackal, nilgai and good dry-scrub birding',
    tigerReserve: false,
    seasons: [
      ['Monsoon', 'July–September', 'Humid, intermittent rain, green scrub', 'Open, cheap and quiet; drives can be cut short'],
      ['Post-monsoon', 'October', 'Warm, clearing', 'The season opens up; demand starts climbing'],
      ['Winter', 'November–January', 'Cold mornings, bright days', 'The best of the year — leopards sun themselves on the rocks and stay out longer'],
      ['Spring and summer', 'February–June', 'Warm then hot, past 40°C by May', 'Still good; evening shifts work better as the heat builds'],
    ],
    months: [
      '<strong>November to January.</strong> The reason to come. After a cold desert night the leopards move onto the open rock faces to warm up, and they stay there — which turns a glimpse into a sighting you can actually watch and photograph.',
      '<strong>October and February to March.</strong> The rest of the peak season. Sightings are good, the weather is pleasant, and weekend and public-holiday shifts are taken weeks in advance.',
      '<strong>April to June.</strong> Hot. The evening shift becomes the better of the two, and the reserve is quieter than in winter.',
      '<strong>July to September.</strong> Open, which is unusual, and at its cheapest and emptiest. The scrub greens up and sightings get harder, and a heavy shower can cut a drive short.',
    ],
    special: {
      heading: 'A leopard reserve inside a city',
      paragraphs: [
        'Jhalana is about 20 minutes from the middle of Jaipur. You can be on a leopard safari before a morning meeting, which is not a sentence that applies anywhere else in India.',
        'It works because the leopards here are genuinely wild and genuinely habituated to vehicles, on rocky, open Aravalli scrub with long sightlines. Sighting rates are high by the standards of leopard watching anywhere in the world.',
        'Two shifts run each day, about two and a half hours each, on two routes. Capacity is small and <strong>weekend and public-holiday shifts in the October to March season are taken weeks ahead</strong>, so this is not a same-day decision in peak months. Weekdays are far easier.',
        'Our full breakdown of timings, routes, shared seats versus a full Gypsy and how the permit works is in <a href="/blogs/jhalana-leopard-safari-booking/">the Jhalana booking guide</a>.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> November to January, morning shift.',
      '<strong>Easiest to book:</strong> weekdays, and the monsoon months.',
      '<strong>Plan it as:</strong> one or two shifts added to a Jaipur stay — no extra nights needed.',
    ],
    tourSlugs: ['jhalana-leopard-safari', 'jhalana-short-safari', 'jhalana-extended-safari', 'jhalana-grand-safari'],
    photo: 'jhalana-leopard-stock-01',
    links: [['/blogs/jhalana-leopard-safari-booking/', 'How Jhalana permits work'], ['/tours/jhalana/', 'Jhalana packages']],
    faqExtra: [
      {
        question: 'Is Jhalana open in the monsoon?',
        answer:
          'Yes. Jhalana runs year round, which makes it unusual among Indian reserves — there is no July to September shutdown. Monsoon shifts are the cheapest and quietest of the year, though the scrub greens up and makes sightings harder, and a heavy shower can cut a drive short.',
      },
    ],
  },
  {
    park: 'jawai-bera',
    name: 'Jawai-Bera',
    full: 'Jawai and Bera, Pali district',
    state: 'Rajasthan',
    knownFor: 'leopards living on granite hills among villages, with no park gate at all',
    verdict:
      'Jawai is at its best from <strong>October to March</strong>, when the mornings are cold and the leopards use the open granite in daylight. It is not a national park — there are no permits, no gates and no closed season, because the safaris run on private land and village roads. That also means it never shuts for the monsoon, though the heat from April onward makes the middle of the day unworkable.',
    season: 'October to March is the best window; no notified season, as this is not a protected-area safari',
    monsoon: 'No closure — but heat and rain both make April to September much harder going',
    closedDays: 'None. There is no park gate, so there is no closed day or permit window to plan around.',
    zones: 'No zones. Drives run on private land and village roads around the Jawai dam and the Bera granite hills',
    gateway: 'Jodhpur or Udaipur, both roughly three hours; Falna is the nearest railhead',
    wildlife: 'Indian leopard on open granite, striped hyena, crocodile at the Jawai dam, flamingo and migratory birds',
    tigerReserve: false,
    seasons: [
      ['Post-monsoon', 'October', 'Warm days, cooling nights', 'The season opening; green hills and good light'],
      ['Winter', 'November–March', 'Cold mornings, bright dry days', 'The best of the year for leopards on open rock'],
      ['Summer', 'April–June', 'Very hot, past 42°C', 'Early and late drives only; the dam draws everything'],
      ['Monsoon', 'July–September', 'Rain, green hills', 'No closure, but the least productive and least comfortable'],
    ],
    months: [
      '<strong>November to March.</strong> The window. Cold nights mean the leopards use the granite outcrops for warmth in the early light, and the dry air gives the clearest views of the year across the hills.',
      '<strong>October.</strong> Pleasant, green from the rains, and quieter than mid-winter.',
      '<strong>April to June.</strong> Severe heat. Drives compress into the first and last hour of light, and the Jawai dam becomes the focus because it holds the water.',
      '<strong>July to September.</strong> Nothing closes, but the hills green over, the leopards have no reason to sit in the open, and rain disrupts the village tracks.',
    ],
    special: {
      heading: 'A safari with no park',
      paragraphs: [
        'Jawai is the most unusual wildlife destination in this list because it is not a reserve. There is no notified park, no permit system, no gate and no closed day. The leopards live on granite hills among Rabari herding communities and their livestock, and they have done so for generations without serious conflict.',
        'Drives run on <strong>private land and village roads</strong>, which changes the rules entirely: timings are flexible, vehicles are not capped by a forest department, and a sighting is not shared with twenty other Gypsies.',
        'It also means the quality of the experience depends almost entirely on who is driving you and what access they hold. There is no official zone system to fall back on, so this is a destination where the operator matters more than the dates.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> November to March, first light.',
      '<strong>Avoid:</strong> May and June unless you can take 42°C.',
      '<strong>Plan it as:</strong> two to three nights from Jodhpur or Udaipur, easily combined with either city.',
    ],
    tourSlugs: ['jawai-bera-leopard-safari', 'jawai-bera-short-safari', 'jawai-bera-extended-safari', 'jawai-bera-grand-safari'],
    photo: 'jawai-leopard-granite-stock-01',
    links: [['/tours/jawai-bera/', 'Jawai-Bera packages'], ['/best-places-to-see-leopards-in-india/', 'Best places to see leopards']],
  },

  /* ---------------------------------------------------------- UTTARAKHAND */
  {
    park: 'jim-corbett',
    name: 'Jim Corbett',
    full: 'Jim Corbett Tiger Reserve',
    state: 'Uttarakhand',
    knownFor: 'the largest tiger population of any Indian reserve, in the most beautiful tiger country',
    verdict:
      'Corbett has no single season, because <strong>each zone has its own dates</strong>. <strong>Dhikala</strong>, the zone everyone wants, usually runs <strong>15 November to 15 June</strong>. <strong>Bijrani</strong> usually runs <strong>15 October to 30 June</strong>. <strong>Jhirna and Dhela stay open year round</strong>, which is how a monsoon safari at Corbett is possible at all. <strong>March to June</strong> gives the best sightings. Corbett holds <strong>260 tigers</strong>, more than any other reserve in India — but its forest is dense, so you need more drives here than anywhere else to convert that number into a sighting.',
    season: 'Zone by zone — Dhikala about 15 November to 15 June, Bijrani about 15 October to 30 June, Jhirna and Dhela year round',
    monsoon: 'Jhirna and Dhela stay open through the rains, apart from short suspensions in heavy weather',
    closedDays:
      'No reserve-wide weekly closure. The constraint at Corbett is zone dates and the Dhikala rest-house booking contest, not closed days. Zone dates are set each season and sources disagree on Durga Devi in particular, so we confirm against the current notification.',
    zones: 'Dhikala, Bijrani, Jhirna, Dhela, Durga Devi, Garjiya and the Sitabani buffer — each with its own dates and permit',
    gateway: 'Ramnagar is the base for every gate; Pantnagar is the nearest airport, Delhi the usual one',
    wildlife: 'Tiger (260 in the 2022 estimation, the most of any reserve), wild elephant herds, gharial and mugger on the Ramganga, otter',
    tigerReserve: true,
    seasons: [
      ['Monsoon', 'July–September', 'Heavy rain, humid', 'Jhirna and Dhela only; green, empty, unpredictable'],
      ['Post-monsoon', 'October–November', 'Warm days, cooling nights', 'Bijrani from mid-October, Dhikala from mid-November'],
      ['Winter', 'December–February', 'Cold mornings near freezing in the valleys, bright days', 'The most beautiful light; dense cover keeps odds moderate'],
      ['Summer', 'March–June', 'Hot, past 40°C by May', 'The best sightings, and the Ramganga is where everything goes'],
    ],
    months: [
      '<strong>October to November.</strong> Bijrani opens around 15 October and Dhikala around 15 November. The sal is still thick, the Ramganga is high, and this is the quietest part of the season.',
      '<strong>December to February.</strong> Cold enough in the valleys to need a serious jacket, and the most beautiful Corbett looks all year. Sightings are moderate: the forest is dense and water is everywhere.',
      '<strong>March to June.</strong> The productive window. The forest thins, the river drops, and the Dhikala grassland and the Ramganga become the places to be. Elephant herds are easiest now too.',
      '<strong>July to September.</strong> Dhikala and Bijrani shut. <strong>Jhirna and Dhela</strong> keep running, apart from short suspensions in very heavy rain — the only legitimate monsoon tiger safari in Uttarakhand.',
    ],
    special: {
      heading: 'Dhikala, and why density is not visibility',
      paragraphs: [
        'Corbett holds more tigers than any reserve in India and is still not the easiest place to see one. Dense, hilly, riverine sal forest in the Himalayan foothills hides animals that the open teak of Tadoba or the bare ravines of Bandhavgarh cannot. More tigers, fewer places you can see one.',
        'What Corbett gives you instead is scale. The Ramganga, the Dhikala grassland and the foothills behind them are a landscape nothing in Central India matches, and the wild elephant herds are the best in any Indian tiger reserve.',
        '<strong>Dhikala</strong> is the zone to want and the hardest to get: a limited forest rest house with its own booking contest, a shorter season than the rest of the reserve, and a long drive in from Ramnagar that is part of the experience. <strong>Bijrani</strong> and <strong>Jhirna</strong> are easier and genuinely good.',
        'The planning rule here differs from everywhere else on this site: <strong>book more drives than you would at another park.</strong> If a tiger is the single thing you must see, go to Tadoba and keep Corbett for the trip after.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> March to mid-June.',
      '<strong>Most beautiful:</strong> December to February.',
      '<strong>For a monsoon safari:</strong> Jhirna or Dhela, July to September.',
      '<strong>Plan it as:</strong> three to four nights and more drives than usual, via Ramnagar.',
    ],
    tourSlugs: ['jim-corbett-tiger-safari', 'jim-corbett-short-safari', 'jim-corbett-extended-safari', 'jim-corbett-grand-safari'],
    circuitSlugs: ['corbett-rajaji-tiger-safari', 'terai-arc-dudhwa-kishanpur-pilibhit'],
    photo: 'corbett-dhikala-grassland-stock-01',
    links: [['/jim-corbett-jungle-safari-booking/', 'Book a Corbett safari'], ['/tours/jim-corbett/', 'Corbett packages']],
    faqExtra: [
      {
        question: 'When does Dhikala open?',
        answer:
          'Dhikala usually runs from about 15 November to 15 June, a shorter season than the rest of Corbett — Bijrani typically opens around 15 October and runs to 30 June. Dhikala also has its own forest rest house booking contest, which is a separate exercise from the safari permit. Zone dates are set each season and do move, so confirm against the current notification before booking flights.',
      },
      {
        question: 'Is Corbett open in the monsoon?',
        answer:
          'Partly. Dhikala and Bijrani close, but Jhirna and Dhela stay open year round apart from short suspensions in very heavy rain. That makes Corbett one of the few places in northern India where a legitimate tiger safari is possible between July and September.',
      },
    ],
  },
  {
    park: 'rajaji',
    name: 'Rajaji',
    full: 'Rajaji Tiger Reserve',
    state: 'Uttarakhand',
    knownFor: 'elephant herds in the Shivalik foothills, an hour from Dehradun',
    verdict:
      'Rajaji’s tourism season runs roughly <strong>mid-November to mid-June</strong>, closing for the monsoon like its neighbour Corbett. <strong>March to June</strong> is the best window, when the seasonal riverbeds dry and elephants and tigers both concentrate on the remaining water. <strong>Elephants, not tigers, are the reason to come</strong> — Rajaji has one of the best elephant populations in northern India, plus a growing tiger population since animals were moved in from Corbett.',
    season: 'Roughly mid-November to mid-June, following the Uttarakhand pattern',
    monsoon: 'Closed through the monsoon; the Shivalik riverbeds make the tracks unusable',
    closedDays:
      'No weekly closure we can verify. Range access varies and the Chilla and western ranges are managed separately, so we confirm which ranges are open for your dates.',
    zones: 'Chilla and Rawasan east of the Ganga; Motichur and Dholkhand to the west',
    gateway: 'Haridwar for the Chilla side; Dehradun is about an hour from the western gates',
    wildlife: 'Asian elephant herds, leopard, sambar, goral, and a growing tiger population',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'Mid-November', 'Warm days, cold nights', 'Reopening; green Shivalik forest'],
      ['Winter', 'December–February', 'Cold mornings, clear bright days', 'Comfortable drives, excellent Himalayan-foothill birding'],
      ['Summer', 'March–mid-June', 'Hot, past 40°C by May', 'Best sightings — elephants and tigers both tied to water'],
      ['Monsoon', 'Mid-June–mid-November', 'Heavy rain', 'Closed'],
    ],
    months: [
      '<strong>Mid-November to February.</strong> Cold mornings in the Shivaliks and the clearest air of the year, with the Himalaya sometimes visible from the ridges. Elephant herds are around but dispersed.',
      '<strong>March to April.</strong> The sal thins, the seasonal riverbeds dry, and both elephants and tigers start concentrating. The best balance of comfort and sightings.',
      '<strong>May to mid-June.</strong> Hot and the most productive. Elephant herds come to the remaining water in numbers, and this is when Rajaji is at its best.',
      '<strong>Mid-June to mid-November.</strong> Closed. The Shivalik riverbeds that make the terrain interesting also make it impassable in the rains.',
    ],
    special: {
      heading: 'An elephant reserve that is becoming a tiger reserve',
      paragraphs: [
        'Rajaji has always been elephant country. It sits on the Ganga corridor in the Shivalik foothills, and its herds are among the best in northern India — the kind of sighting where you switch the engine off and wait while thirty animals cross in front of you.',
        'The tigers are the newer story. Rajaji’s population had dwindled to almost nothing in its western ranges, and animals have since been moved in from Corbett, making it one of India’s active tiger-recovery sites rather than an established tiger destination.',
        'Plan it as an elephant and landscape trip with a tiger as a bonus, and pair it with Corbett — they are close, they are managed as part of the same landscape, and together they give a far better picture of the Terai-Shivalik than either alone.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> March to mid-June.',
      '<strong>Most comfortable, and best for birds:</strong> December to February.',
      '<strong>Plan it as:</strong> two to three nights, usually alongside Corbett.',
    ],
    tourSlugs: ['rajaji-tiger-safari', 'rajaji-short-safari', 'rajaji-extended-safari', 'rajaji-grand-safari'],
    circuitSlugs: ['corbett-rajaji-tiger-safari'],
    links: [['/tours/rajaji/', 'Rajaji packages'], ['/tours/jim-corbett/', 'Pair it with Corbett']],
  },

  /* -------------------------------------------------------- UTTAR PRADESH */
  {
    park: 'dudhwa',
    name: 'Dudhwa',
    full: 'Dudhwa Tiger Reserve',
    state: 'Uttar Pradesh',
    knownFor: 'Terai grassland, swamp deer and reintroduced one-horned rhino',
    verdict:
      'Dudhwa runs roughly <strong>15 November to 15 June</strong>, the standard Uttar Pradesh Terai season, and closes for a long monsoon. <strong>February to April</strong> is the best window — the tall grass has been cut or burned back, visibility opens up, and the rhino area and grasslands are at their most productive. Dudhwa is the only place in India where you can see <strong>tiger, swamp deer and one-horned rhino in the same reserve</strong>, which is a better reason to come than its tiger numbers.',
    season: 'Roughly 15 November to 15 June',
    monsoon: 'Closed for a long monsoon, from about mid-June to mid-November — longer than the Central India reserves',
    closedDays:
      'No weekly closure we can verify. Dudhwa publishes less than the Central India reserves, and access to the Salukhapur rhino area is managed separately, so we confirm the current position for your dates.',
    zones: 'Dudhwa, Sathiana and the Salukhapur rhino area, with Kishanpur and Katarniaghat as separate blocks of the same reserve',
    gateway: 'Lucknow, around 225 to 240 km by road; Palia Kalan is the nearest town',
    wildlife: 'Tiger, swamp deer, reintroduced one-horned rhino, hispid hare and Bengal florican',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'Mid-November', 'Warm days, cold nights, grass very tall', 'Reopening; the grass is at its highest and visibility at its worst'],
      ['Winter', 'December–January', 'Cold, often foggy mornings', 'Comfortable, and the best for swamp deer and grassland birds'],
      ['Spring', 'February–April', 'Warming, grass cut back', 'The best window — open sightlines across the Terai grassland'],
      ['Summer', 'May–mid-June', 'Very hot and humid', 'Good for water-led sightings; hard going'],
    ],
    months: [
      '<strong>Mid-November to January.</strong> Reopening into cold, often foggy Terai mornings. The grass is at its tallest, which makes big cats very hard, but swamp deer and the grassland bird list are excellent.',
      '<strong>February to April.</strong> The window. Once the tall grass has been cut or burned back, Dudhwa changes from a wall of grass into open country and the sightings follow. The <strong>Salukhapur rhino area</strong> is at its best now.',
      '<strong>May to mid-June.</strong> Very hot and humid. Animals concentrate on water, which helps, but the Terai in May is hard work.',
      '<strong>Mid-June to mid-November.</strong> Closed, and for longer than the Central India reserves — the Terai floods.',
    ],
    special: {
      heading: 'Three species you cannot see together anywhere else',
      paragraphs: [
        'Dudhwa’s claim is specific: it is the only Indian reserve where <strong>tiger, swamp deer and one-horned rhino</strong> share the same protected area. The rhinos are a reintroduced population, held in the Salukhapur area, and the swamp deer here is the northern subspecies rather than Kanha’s hard-ground race.',
        'It also holds two species almost nobody else does: the <strong>hispid hare</strong> and the <strong>Bengal florican</strong>, both grassland specialists and both genuinely rare.',
        'What Dudhwa does not have is easy tiger watching. Terai tall grass, swamp and moist sal are the hardest habitat in India to see a cat in, and a trip here planned around tigers will disappoint. Planned around grassland wildlife, it is one of the most interesting reserves in the country.',
        'It is usually visited with <strong>Kishanpur</strong> and <strong>Pilibhit</strong>, the other two pieces of the Terai Arc on this side of the border.',
      ],
    },
    recommend: [
      '<strong>Best window:</strong> February to April, once the grass is cut back.',
      '<strong>For swamp deer and birds:</strong> December to January.',
      '<strong>Plan it as:</strong> part of a Terai Arc route with Kishanpur and Pilibhit, from Lucknow.',
    ],
    tourSlugs: ['dudhwa-tiger-safari', 'dudhwa-short-safari', 'dudhwa-extended-safari', 'dudhwa-grand-safari'],
    circuitSlugs: ['terai-arc-dudhwa-kishanpur-pilibhit'],
    links: [['/tours/dudhwa/', 'Dudhwa packages']],
  },
  {
    park: 'kishanpur',
    name: 'Kishanpur',
    full: 'Kishanpur Wildlife Sanctuary',
    state: 'Uttar Pradesh',
    knownFor: 'Jhadi Tal and India’s largest swamp deer herds',
    verdict:
      'Kishanpur follows the Dudhwa Tiger Reserve season, roughly <strong>15 November to 15 June</strong>. The best time is <strong>February to April</strong>, when the grass is back and the sightlines open. The reason to come is <strong>Jhadi Tal</strong>, a lake where <strong>swamp deer herds can run into the hundreds</strong> — the largest congregation of the species in India, and a sight you will not get at Dudhwa itself.',
    season: 'Roughly 15 November to 15 June, as part of Dudhwa Tiger Reserve',
    monsoon: 'Closed from about mid-June to mid-November with the rest of the reserve',
    closedDays: 'No weekly closure we can verify. Kishanpur is a small block with limited tourism routes, so permits rather than closed days are the constraint. We confirm for your dates.',
    zones: 'One block of Dudhwa Tiger Reserve, with Dudhwa and Katarniaghat the other two',
    gateway: 'Lucknow by road, with Bhira the nearest town to the gate',
    wildlife: 'Swamp deer in very large herds, tiger, leopard, and excellent waterbirds at Jhadi Tal',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'Mid-November', 'Warm days, cold nights, tall grass', 'Reopening; Jhadi Tal full'],
      ['Winter', 'December–January', 'Cold, foggy mornings', 'Peak swamp deer congregations and waterbirds'],
      ['Spring', 'February–April', 'Warming, grass cut back', 'Best overall — open country and big herds'],
      ['Summer', 'May–mid-June', 'Very hot and humid', 'Everything concentrates on the lake'],
    ],
    months: [
      '<strong>December to January.</strong> Cold and often foggy, with the biggest swamp deer gatherings at Jhadi Tal and excellent waterbirds on it.',
      '<strong>February to April.</strong> The best all-round window, once the tall grass has been cut back and the sal and grassland can actually be seen into.',
      '<strong>May to mid-June.</strong> Hot and humid, with the lake drawing everything to it — productive, but hard going.',
      '<strong>Mid-June to mid-November.</strong> Closed with the rest of Dudhwa Tiger Reserve.',
    ],
    special: {
      heading: 'Jhadi Tal',
      paragraphs: [
        'Kishanpur is a narrow sanctuary of sal forest, wet grassland and the Jhadi Tal lake, along the Sharada river. It is small, it has few tourism routes, and almost nobody goes.',
        'What it has is the single best swamp deer sight in India. <strong>Herds at Jhadi Tal can run into the hundreds</strong> — not a few animals at the edge of a meadow but a genuine congregation on open ground beside water, with the lake’s birds alongside them.',
        'Tigers and leopards are both resident and both hard, as everywhere in the Terai. Come for the deer and the lake; treat the cats as luck. It is nearly always visited together with Dudhwa and Pilibhit.',
      ],
    },
    recommend: [
      '<strong>Best window:</strong> February to April.',
      '<strong>For the biggest swamp deer herds:</strong> December to January at Jhadi Tal.',
      '<strong>Plan it as:</strong> one to two nights within a Terai Arc route.',
    ],
    tourSlugs: ['kishanpur-tiger-safari', 'kishanpur-short-safari', 'kishanpur-extended-safari', 'kishanpur-grand-safari'],
    circuitSlugs: ['terai-arc-dudhwa-kishanpur-pilibhit'],
    links: [['/tours/kishanpur/', 'Kishanpur packages'], ['/tours/dudhwa/', 'Pair it with Dudhwa']],
  },
  {
    park: 'pilibhit',
    name: 'Pilibhit',
    full: 'Pilibhit Tiger Reserve',
    state: 'Uttar Pradesh',
    knownFor: 'a doubled tiger population and almost no visitors',
    verdict:
      'Pilibhit runs roughly <strong>15 November to 15 June</strong>, the Uttar Pradesh Terai season. <strong>February to April</strong> is the best window, after the tall grass is cut back. Pilibhit is the reserve that <strong>won the first global TX2 award in 2020 for doubling its tiger population</strong>, and it is still one of the least-visited tiger reserves in India — which is the whole appeal. If you want a reserve with a real conservation story and no queue of jeeps, this is it.',
    season: 'Roughly 15 November to 15 June',
    monsoon: 'Closed from about mid-June to mid-November',
    closedDays:
      'No weekly closure we can verify. Pilibhit has few tourism routes and limited vehicle numbers, so availability rather than closed days is the constraint. We confirm for your dates.',
    zones: 'Mahof, Barahi, Mala and Dioria ranges along the southern boundary; Mahof is the usual entry',
    gateway: 'By road from Lucknow or Bareilly; Pilibhit town is the base',
    wildlife: 'Tiger, leopard, swamp deer, hispid hare and Terai grassland birds',
    tigerReserve: true,
    seasons: [
      ['Post-monsoon', 'Mid-November', 'Warm days, cold nights, grass very tall', 'Reopening; visibility at its worst'],
      ['Winter', 'December–January', 'Cold, foggy Terai mornings', 'Comfortable; excellent grassland birding'],
      ['Spring', 'February–April', 'Warming, grass cut back', 'The best window by a clear margin'],
      ['Summer', 'May–mid-June', 'Very hot and humid', 'Water-led sightings; hard going'],
    ],
    months: [
      '<strong>Mid-November to January.</strong> Cold and foggy, with grass high enough to hide anything. Good for birds, poor for cats.',
      '<strong>February to April.</strong> The window. Once the grass is burned or cut back, Pilibhit’s narrow belt of sal, plantation and tall grass along the Sharada canal becomes genuinely workable, and the tiger density starts to show.',
      '<strong>May to mid-June.</strong> Hot and humid, with animals tied to water.',
      '<strong>Mid-June to mid-November.</strong> Closed.',
    ],
    special: {
      heading: 'The TX2 reserve',
      paragraphs: [
        'In 2020 Pilibhit became the <strong>first winner of the global TX2 award</strong>, given for doubling a tiger population — the target the world’s tiger range countries had set themselves a decade earlier. Pilibhit hit it.',
        'That happened in a reserve of roughly <strong>730 sq km, with about 602 sq km of core</strong>, laid out as a narrow belt of sal forest, plantation and tall grass along the Sharada canal, right on the edge of dense farmland. It is not a classic wilderness; it is a conservation result achieved in a difficult place.',
        'Visitor numbers have not followed. Pilibhit remains one of the least-visited tiger reserves in India, with few tourism routes and limited vehicles, so a drive here is a very different experience from one at Corbett three hours away.',
        'It is usually visited as part of a Terai Arc route with Dudhwa and Kishanpur.',
      ],
    },
    recommend: [
      '<strong>Best window:</strong> February to April.',
      '<strong>For birds:</strong> December to January.',
      '<strong>Plan it as:</strong> two nights within a Terai Arc route with Dudhwa and Kishanpur.',
    ],
    tourSlugs: ['pilibhit-tiger-safari', 'pilibhit-short-safari', 'pilibhit-extended-safari', 'pilibhit-grand-safari'],
    circuitSlugs: ['terai-arc-dudhwa-kishanpur-pilibhit'],
    links: [['/tours/pilibhit/', 'Pilibhit packages']],
  },
  /* ---------------------------------------------------------------- ASSAM */
  {
    park: 'kaziranga',
    name: 'Kaziranga',
    full: 'Kaziranga National Park',
    state: 'Assam',
    knownFor: 'the surest big-animal sighting in India — 2,613 one-horned rhinos',
    verdict:
      'Kaziranga reopened for the 2026–27 season on <strong>3 October 2026</strong>, and the season usually ends in <strong>May</strong>, when the monsoon floods begin. The Assam Forest Department itself names <strong>November to April</strong> as the best window, and that is the honest answer — it is the tightest season of any park on this site, because the Brahmaputra floods Kaziranga every year. <strong>Elephant safaris start separately, from about 1 November.</strong> Come for rhinos, which you will see; do not come for tigers, which you almost certainly will not.',
    season: 'Reopened 3 October 2026 for the 2026–27 season; usually runs to May',
    monsoon: 'Closed through the monsoon — the Brahmaputra floods the park, which is also why the grassland is so productive',
    closedDays:
      'No weekly closure we can verify for Kaziranga, unlike Manas nearby. Jeep and elephant safaris run to separate schedules, and elephant safaris typically begin about a month after the park opens.',
    zones: 'Kohora (central), Bagori (western), Agoratoli (eastern) and Burapahar — Kohora and Bagori are the usual rhino ranges',
    gateway: 'Jorhat is the nearer airport; Guwahati is the usual one, about five hours by road',
    wildlife: 'One-horned rhino (2,613 in the March 2022 census), wild water buffalo, swamp deer, elephant, and 104 tigers you will probably not see',
    tigerReserve: true,
    seasons: [
      ['Monsoon', 'June–September', 'Heavy rain, Brahmaputra in flood', 'Closed — the park floods'],
      ['Opening', 'October', 'Warm, humid, grass very tall', 'Open from early October; jeep safaris only at first'],
      ['Peak', 'November–February', 'Cool mornings, mild days', 'The best of the year — the department’s own recommended window'],
      ['Late season', 'March–May', 'Warm then hot and humid', 'Still good; grass burning opens sightlines, then the rains close it'],
    ],
    months: [
      '<strong>October.</strong> The park reopens in the first days of the month. The elephant grass is at its tallest after the floods, so sightings are at their hardest, but rhinos are big enough that Kohora and Bagori still deliver.',
      '<strong>November to February.</strong> The window the Assam Forest Department recommends, and rightly. Cool mornings, mild days, superb birding on the beels, and rhinos in numbers within the first hour of a drive. <strong>Elephant safaris usually begin around 1 November.</strong>',
      '<strong>March to April.</strong> Grassland management burns open the sightlines, which is the one period when the tall grass stops working against you. Warm and increasingly humid.',
      '<strong>May.</strong> The season usually ends here as the pre-monsoon rain arrives. Hot, humid and short-lived.',
    ],
    special: {
      heading: 'Rhinos yes, tigers no — and why',
      paragraphs: [
        'Kaziranga holds <strong>2,613 one-horned rhinos</strong> as of the March 2022 census, up from 2,413 in 2018, counted over four days using drones and fifty trained elephants. In the Kohora and Bagori ranges you do not hope for a rhino. You see several, often inside the first hour, often close enough that a long lens is unnecessary.',
        'It also holds <strong>104 tigers</strong> and one of the highest tiger densities anywhere in the world — and you will almost certainly not see one. The elephant grass runs taller than the vehicle for most of the season. This is the single biggest mismatch between a park’s statistics and its visitor experience in India, and it is worth knowing before you book rather than after.',
        'The flooding is the whole story. The Brahmaputra inundates Kaziranga every monsoon, which is why the park closes for so long, why rhinos sometimes drown, and why the grassland regenerates into the most productive large-mammal habitat in the country. The flood is not a problem the park has; it is the reason the park works.',
      ],
    },
    recommend: [
      '<strong>Best window:</strong> November to February, as the state’s own forest department recommends.',
      '<strong>For open sightlines:</strong> March to April, after the grass is burned back.',
      '<strong>For elephant safaris:</strong> from about 1 November, not October.',
      '<strong>Plan it as:</strong> three nights, alongside a Central India tiger park rather than instead of one.',
    ],
    tourSlugs: ['kaziranga-wildlife-safari', 'kaziranga-short-safari', 'kaziranga-extended-safari', 'kaziranga-grand-safari'],
    photo: 'kaziranga-rhino-closeup-stock-01',
    links: [['/tours/kaziranga/', 'Kaziranga packages'], ['/blogs/best-wildlife-safaris-in-india/', 'How Kaziranga ranks nationally']],
    faqExtra: [
      {
        question: 'Will I see a tiger in Kaziranga?',
        answer:
          'Almost certainly not, despite Kaziranga holding 104 tigers and one of the highest tiger densities in the world. The elephant grass is taller than a safari vehicle for most of the season. Kaziranga is a rhino destination — and on that it delivers more reliably than any other big-animal sighting in India.',
      },
      {
        question: 'When do elephant safaris run at Kaziranga?',
        answer:
          'Elephant safaris typically begin about a month after the park opens — around 1 November — rather than at the start of October with the jeep safaris. If an elephant-back ride is part of why you are going, do not book an October trip.',
      },
    ],
  },
  {
    park: 'manas',
    name: 'Manas',
    full: 'Manas National Park',
    state: 'Assam',
    knownFor: 'a UNESCO site on the Bhutan border, recovered from years of conflict',
    verdict:
      'Manas opened the Assam wildlife season on <strong>2 October 2026</strong>, a day before Kaziranga, and runs to around <strong>May</strong>. <strong>November to April</strong> is the Assam Forest Department’s recommended window. The thing to plan around here is the weekly closures, which are <strong>range by range</strong>: <strong>Bansbari closes Tuesdays, Kuklung Wednesdays, Bhuyanpara Thursdays and Panbari Fridays</strong> — so the range you book decides which day you cannot drive.',
    season: 'Opened 2 October 2026 for the 2026–27 season; usually runs to May',
    monsoon: 'Closed through the monsoon, like the rest of Assam’s parks',
    closedDays:
      '<strong>Range by range:</strong> Bansbari closes on Tuesdays, Kuklung on Wednesdays, Bhuyanpara on Thursdays and Panbari on Fridays. There is no single reserve-wide closed day.',
    zones: 'Bansbari (the main range), Bhuyanpara, Panbari and Kuklung',
    gateway: 'Guwahati, about four hours by road; Barpeta Road is the nearest railhead',
    wildlife: 'Tiger, one-horned rhino, wild water buffalo, golden langur, hispid hare, pygmy hog and Bengal florican',
    tigerReserve: true,
    seasons: [
      ['Monsoon', 'June–September', 'Heavy rain', 'Closed'],
      ['Opening', 'October', 'Warm, humid, grass tall', 'Open from early October; green and very quiet'],
      ['Peak', 'November–February', 'Cool mornings, mild days', 'The recommended window — clear air and Bhutan hills visible'],
      ['Late season', 'March–May', 'Warm then hot and humid', 'Grass burned back; better sightlines before the rains'],
    ],
    months: [
      '<strong>October.</strong> Manas opens the Assam season. Green, humid and almost empty of visitors, with the grass still high from the floods.',
      '<strong>November to February.</strong> The best window. Clear air, cool mornings, and the Bhutan hills rising behind the grassland — the view that makes Manas unlike anywhere else in India.',
      '<strong>March to May.</strong> Grassland burning opens the sightlines and sightings improve. Hot and humid by May, when the season ends.',
      '<strong>Every week, all season.</strong> Check your range’s closed day before booking — they differ, and this is the mistake people make at Manas.',
    ],
    special: {
      heading: 'A recovery story, and four species almost nowhere else',
      paragraphs: [
        'Manas is a UNESCO World Heritage Site that was placed on the danger list after years of conflict in the region devastated its wildlife, and was taken off it again in 2011 following a recovery that is one of the genuine conservation achievements in South Asia. Rhinos have been reintroduced. Tigers have come back.',
        'It also holds a set of species you will struggle to see anywhere else: the <strong>golden langur</strong>, the <strong>pygmy hog</strong> — the world’s smallest wild pig and one of its rarest mammals — the <strong>hispid hare</strong> and the <strong>Bengal florican</strong>. For a naturalist, that list matters more than the tiger count.',
        'And it is beautiful in a way no other Indian park is, with grassland and riverine forest running up to the Bhutan foothills. On a clear winter morning the hills are the backdrop to every photograph.',
      ],
    },
    recommend: [
      '<strong>Best window:</strong> November to February, for clear air and the Bhutan hills.',
      '<strong>For open sightlines:</strong> March to April, after the grass is burned.',
      '<strong>Before you book:</strong> check the closed day for your range — all four differ.',
      '<strong>Plan it as:</strong> two to three nights, usually with Kaziranga.',
    ],
    tourSlugs: ['manas-wildlife-safari', 'manas-short-safari', 'manas-extended-safari', 'manas-grand-safari'],
    links: [['/tours/manas/', 'Manas packages'], ['/tours/kaziranga/', 'Pair it with Kaziranga']],
    faqExtra: [
      {
        question: 'Which days is Manas closed?',
        answer:
          'Manas closes range by range rather than reserve-wide: Bansbari on Tuesdays, Kuklung on Wednesdays, Bhuyanpara on Thursdays and Panbari on Fridays. So the range you book decides which day of the week you cannot drive, and a party splitting its drives across ranges needs to plan around all of them.',
      },
    ],
  },

  /* ------------------------------------------------------------ KARNATAKA */
  {
    park: 'bandipur',
    name: 'Bandipur',
    full: 'Bandipur Tiger Reserve',
    state: 'Karnataka',
    knownFor: 'elephants and tigers in the Nilgiri Biosphere, on the Mysuru–Ooty road',
    verdict:
      'Bandipur is open year round, with <strong>October to February</strong> the comfortable season — green, cool, excellent for photography and for birds, with the Western Ghats edge at its best — and <strong>March to June</strong> the best for sightings, just before the monsoon. Bandipur runs two drives a day of roughly an hour and a half, and timings shift with sunrise and sunset. One genuine warning: Bandipur has <strong>no trustworthy official booking portal</strong>, and several private sites present themselves as official with prices that do not agree.',
    season: 'Open year round; October to June is the practical window',
    monsoon: 'Open, but drives are the most likely to be cut short or cancelled in heavy rain, and the forest is spectacular and empty',
    closedDays:
      'No weekly closure we can verify. There is a <strong>night traffic ban on NH-766</strong> through the reserve, so plan road transfers for daylight.',
    zones: 'Safari routes run from the main Bandipur reception on NH-766; Nagarhole adjoins it to the south-west',
    gateway: 'Mysuru, about two hours; Bengaluru is roughly six. It sits on the Mysuru–Ooty highway',
    wildlife: 'Asian elephant, tiger (Bandipur recorded 150 in the 2022 estimation), leopard, dhole, gaur and Indian giant squirrel',
    tigerReserve: true,
    seasons: [
      ['Monsoon', 'June–September', 'Heavy rain on the Ghats edge, deep green', 'Spectacular and empty; drives most likely to be cancelled'],
      ['Post-monsoon', 'October–November', 'Mild, green, clear', 'The best photography and birding of the year'],
      ['Winter', 'December–February', 'Cool mornings, pleasant days', 'The most comfortable drives'],
      ['Summer', 'March–June', 'Hot and dry, deciduous forest bare', 'The best sightings — water concentrates elephants and cats'],
    ],
    months: [
      '<strong>October to November.</strong> The Western Ghats edge at its best: green, cool and clear after the rains. The strongest months for photography and birds, and comfortable in a way the Central India reserves are not at this time.',
      '<strong>December to February.</strong> Cool mornings and pleasant afternoons. Elephants are around in good numbers and the forest is still green enough to be beautiful.',
      '<strong>March to June.</strong> The dry months and the best for sightings. The deciduous forest bares, water concentrates, and elephant and tiger activity both climb sharply before the monsoon breaks.',
      '<strong>June to September.</strong> The monsoon. Nothing closes, but the forest is dense, drives get cut short by rain, and sightings are unpredictable — which is the price for having the place almost to yourself.',
    ],
    special: {
      heading: 'Who actually sells you a Bandipur safari',
      paragraphs: [
        'This is the most useful thing we can tell you about Bandipur, and almost nobody does. <strong>There is no reliable official online booking portal.</strong> The site Wikipedia lists as the reserve’s official one returns an error, the Karnataka forest portal has no safari booking section, and a number of private operators run sites that look official and quote prices that contradict each other.',
        'In practice, safaris are arranged at the reception on the day or through your stay, and the published prices you find online should be treated as indicative at best. If a site is asking you to pay a permit fee online in advance for Bandipur, be careful.',
        'The second practical point is the road. <strong>NH-766 runs through the reserve and is closed to traffic at night.</strong> If you are driving between Mysuru and Ooty or Wayanad, plan the transfer in daylight or you will be waiting at a barrier.',
        'Our full breakdown is in <a href="/blogs/bandipur-jungle-safari-booking/">the Bandipur booking guide</a>.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> March to June.',
      '<strong>Most comfortable, best for photography:</strong> October to February.',
      '<strong>Plan transfers in daylight:</strong> NH-766 through the reserve shuts at night.',
      '<strong>Plan it as:</strong> two to three nights from Mysuru, often with Nagarhole next door.',
    ],
    tourSlugs: ['bandipur-tiger-safari', 'bandipur-short-safari', 'bandipur-extended-safari', 'bandipur-grand-safari'],
    links: [['/blogs/bandipur-jungle-safari-booking/', 'How Bandipur safaris really work'], ['/tours/bandipur/', 'Bandipur packages']],
    faqExtra: [
      {
        question: 'Can I book a Bandipur safari online in advance?',
        answer:
          'Not reliably. Bandipur has no trustworthy official online booking portal — the site commonly listed as official returns an error, and the Karnataka forest portal carries no safari booking section. Several private sites present themselves as official and quote prices that contradict one another. Safaris are generally arranged at the reception or through your stay, so treat advance online permit payments with caution.',
      },
    ],
  },

  /* -------------------------------------------------------------- GUJARAT */
  {
    park: 'gir',
    name: 'Gir',
    full: 'Gir National Park and Wildlife Sanctuary',
    state: 'Gujarat',
    knownFor: 'the only wild Asiatic lions on earth — 891 of them',
    verdict:
      'Gir’s season runs <strong>16 October to 15 June</strong>, closing for the monsoon. <strong>December to March</strong> is the most comfortable; <strong>April to mid-June</strong> gives the best sightings, as the dry teak and acacia scrub empties of water. Lion sightings at Gir are more dependable than tigers anywhere, because the animals are habituated and the terrain is open. One finding from the May 2025 census matters for planning and almost nobody mentions it: <strong>the majority of Asiatic lions now live outside Gir’s protected areas.</strong>',
    season: '16 October to 15 June',
    monsoon: 'Closed 16 June to 15 October for the breeding season and the monsoon',
    closedDays:
      'No weekly closure we can verify. Permits release in timed slots and are the real constraint, particularly for the Devalia interpretation zone and in Indian holiday periods.',
    zones: 'Sinh Sadan is the main permit office at Sasan Gir; routes run through the sanctuary, with the Devalia enclosure a separate, easier option',
    gateway: 'Rajkot or Diu, both around two hours; Keshod is nearer but less served',
    wildlife: 'Asiatic lion (891 in the May 2025 estimation), leopard, marsh crocodile, chital, nilgai and chousingha',
    tigerReserve: false,
    seasons: [
      ['Monsoon closure', '16 June–15 October', 'Heavy rain; lion breeding season', 'Closed'],
      ['Post-monsoon', 'Mid-October–November', 'Warm days, pleasant evenings', 'Reopening; green scrub and good light'],
      ['Winter', 'December–March', 'Cold mornings, mild bright days', 'The most comfortable, and the easiest permits outside holidays'],
      ['Summer', 'April–15 June', 'Very hot, past 42°C', 'Best sightings — water is scarce and lions use it'],
    ],
    months: [
      '<strong>Mid-October to November.</strong> The park reopens on 16 October after four months closed. The scrub is green from the rains and the light is good; lions are dispersed because water is everywhere.',
      '<strong>December to March.</strong> Cold mornings, bright days, and the most pleasant time to be in Gir. Permits are easier outside Indian holiday weeks, and the leopard sightings are at their best.',
      '<strong>April to mid-June.</strong> Severe heat, past 42°C, and the best sightings of the year. The dry teak and acacia holds very little water, so lions and everything else concentrate at what is left. The season ends 15 June.',
      '<strong>16 June to 15 October.</strong> Closed, for the monsoon and the lion breeding season — one of the longest closures of any Indian park.',
    ],
    special: {
      heading: 'Most of the lions no longer live in Gir',
      paragraphs: [
        'The May 2025 estimation — Gujarat’s sixteenth — counted <strong>891 Asiatic lions</strong>, a 32% rise from 674 in 2020. Fieldwork covered 35,000 sq km across 58 talukas of 11 districts over 10–13 May, and the breakdown was 196 males, 330 females, 140 sub-adults and 225 cubs.',
        'The finding that matters for a traveller is the distribution. The Forest Department recorded <strong>384 lions inside Gir National Park and Sanctuary and 507 outside it</strong>, across nine satellite populations. (Some reports give the split as 394 and 497; published figures differ slightly and we have not been able to reconcile them.)',
        'The lion has spread into coastal scrub, farmland and the Girnar hills, and some of the best viewing now happens outside the park gate. That is a conservation success and a planning fact at the same time: a Gir trip is increasingly a Saurashtra trip.',
        'A note on <strong>Devalia</strong>, the interpretation zone: it is a fenced enclosure with a near-guaranteed sighting, and it is not the same thing as a wild safari. It is genuinely useful for very short visits and for travellers who cannot get a sanctuary permit, but it should be described honestly, and some operators do not.',
      ],
    },
    recommend: [
      '<strong>Best sightings:</strong> April to mid-June.',
      '<strong>Most comfortable:</strong> December to March.',
      '<strong>Avoid:</strong> Indian holiday weeks, when permits are hardest.',
      '<strong>Plan it as:</strong> two to three nights at Sasan Gir, from Rajkot or Diu.',
    ],
    tourSlugs: ['gir-lion-safari', 'gir-short-safari', 'gir-extended-safari', 'gir-grand-safari'],
    photo: 'gir-leopard-tree-stock-01',
    links: [['/tours/gir/', 'Gir packages'], ['/blogs/best-wildlife-safaris-in-india/', 'How Gir ranks nationally']],
    faqExtra: [
      {
        question: 'When is Gir closed?',
        answer:
          'Gir closes from 16 June to 15 October, for the monsoon and the lion breeding season, and reopens on 16 October through to 15 June. That is one of the longest closures of any Indian park, so Gir cannot be added to a monsoon itinerary at all.',
      },
    ],
  },

  /* ---------------------------------------------------------- WEST BENGAL */
  {
    park: 'sunderban',
    name: 'Sundarban',
    full: 'Sundarban Tiger Reserve',
    state: 'West Bengal',
    knownFor: 'a mangrove tiger reserve you travel through by boat, not by jeep',
    verdict:
      'The Sundarbans is at its best from <strong>October to March</strong>, when the weather is dry and cool and the boats run comfortably. <strong>This is not a sighting-led destination</strong> and you should not plan it as one: the mangrove is impenetrable, there are no roads, and a tiger here is a rare privilege rather than an expectation. What you come for is the largest mangrove forest on earth, estuarine crocodiles, and a safari conducted entirely from the water.',
    season: 'October to March is the practical window; the reserve operates more widely but weather decides',
    monsoon: 'Cyclone and monsoon months are unsuitable rather than formally shut — boats and weather, not gates, set the season',
    closedDays:
      'There is no gate and no weekly closure in the usual sense. Boat permits and weather govern access, and routes into the core are restricted. We confirm what is permitted for your dates.',
    zones: 'Boat routes through the creeks, with watchtowers at Sudhanyakhali, Sajnekhali, Dobanki and Netidhopani',
    gateway: 'Kolkata, roughly three to four hours by road to Godkhali, then by boat',
    wildlife: 'Mangrove tiger (about 100 in the 2022 estimation), estuarine crocodile, water monitor, fishing cat and outstanding birds',
    tigerReserve: true,
    seasons: [
      ['Winter', 'October–March', 'Dry, cool, calm water', 'The window — comfortable boating and the best birding'],
      ['Pre-monsoon', 'April–May', 'Hot and very humid', 'Possible but uncomfortable; tigers swim and are occasionally seen'],
      ['Monsoon', 'June–September', 'Heavy rain, rough water, cyclone risk', 'Not a sensible time to come'],
      ['Any month', '—', '—', 'Sightings are never the point; the forest is'],
    ],
    months: [
      '<strong>October to November.</strong> The rains have gone, the air clears, and the creeks calm down. The best start to the season.',
      '<strong>December to February.</strong> Cool, dry and the most comfortable. Peak birding, and the months when the watchtowers at Sudhanyakhali and Dobanki are most worth the wait.',
      '<strong>March.</strong> Warming but still good, and the last comfortable month.',
      '<strong>April to September.</strong> Hot, humid, then genuinely rough. Cyclone season on this coast is not something to plan a holiday around.',
    ],
    special: {
      heading: 'Set your expectations before you book',
      paragraphs: [
        'We are blunt about the Sundarbans because a lot of operators are not. The 2022 estimation put roughly <strong>100 tigers</strong> here, in a tidal mangrove forest with no roads, no vehicles and no sightlines. Tigers swim between islands and live in terrain a person cannot walk through. <strong>Most visitors do not see one, and that is normal.</strong>',
        'What you do get is unlike anywhere else in India. The largest mangrove forest on earth, a UNESCO World Heritage Site, navigated entirely by boat through tidal creeks, with estuarine crocodiles on the mudbanks, water monitors, fishing cats and a bird list that would justify the trip on its own.',
        'The watchtowers — Sudhanyakhali, Sajnekhali, Dobanki and Netidhopani — are where sightings happen when they happen, which means waiting rather than driving. It is a slower, quieter kind of wildlife travel, and people who understand that in advance tend to love it.',
        'If a tiger is the reason for your trip to India, book Tadoba or Bandhavgarh and come to the Sundarbans for the forest.',
      ],
    },
    recommend: [
      '<strong>Best window:</strong> December to February.',
      '<strong>Good shoulder:</strong> October, November and March.',
      '<strong>Avoid:</strong> April to September — heat, then cyclone season.',
      '<strong>Plan it as:</strong> two to three nights from Kolkata, for the forest rather than for a tiger.',
    ],
    tourSlugs: ['sunderban-tiger-safari', 'sunderban-short-safari', 'sunderban-extended-safari', 'sunderban-grand-safari'],
    links: [['/tours/sunderban/', 'Sundarban packages'], ['/blogs/best-wildlife-safaris-in-india/', 'How it compares nationally']],
    faqExtra: [
      {
        question: 'Will I see a tiger in the Sundarbans?',
        answer:
          'Probably not, and any operator who implies otherwise is misleading you. The reserve holds around 100 tigers in tidal mangrove forest with no roads and no sightlines, navigated entirely by boat. Sightings happen from watchtowers and they are rare. Come for the mangrove forest, the crocodiles and the birds; treat a tiger as a privilege.',
      },
    ],
  },
];

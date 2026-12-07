/**
 * Park-to-park distance guides.
 *
 * These pages answer the travel question only — how far, how long, which route.
 * The "which park is better" question belongs on the /<a>-vs-<b>/ comparison
 * pages, which are linked from each entry and deliberately left unchanged.
 *
 * Sourcing. Published figures for these three drives vary widely, because most
 * sites measure between town names rather than between safari gates. Where that
 * happens the range is given on the page along with the reason, rather than one
 * confident-looking number. The figures preferred here are from Madhya Pradesh
 * taxi operators that quote gate to gate (Turia, Khatia, Mukki, Tala), checked
 * December 2026, cross-checked against park guides and against our own
 * researched gate distances in tadobaGateDetail and penchCityRoutes.
 *
 * Nothing here is a promise. Road conditions on the Seoni–Nainpur and
 * Umaria–Shahpura stretches change between seasons, so every transfer is
 * reconfirmed with the driver before the itinerary is priced.
 */

export type DistanceRow = [string, string];

export type ParkDistance = {
  slug: string;
  /** Short park names, in the direction the page is written. */
  from: string;
  to: string;
  fromGate: string;
  toGate: string;
  title: string;
  h1: string;
  description: string;
  eyebrow: string;
  /** Which park's branding the guide layout uses. */
  park: string;
  parkFullName: string;
  parkState: string;
  crmSource: string;
  enquiryTitle: string;
  quickAnswer: string;
  facts: Array<{ label: string; value: string }>;
  /** Headline numbers, kept together so the page and the FAQs cannot disagree. */
  km: string;
  drive: string;
  intro: string[];
  table: DistanceRow[];
  /** The road, town by town, in the direction of the page. */
  route: string[];
  routeNote: string[];
  /** Whether a morning drive in one park and an evening drive in the other works. */
  sameDay: string[];
  breakDrive: string[];
  planning: string[];
  tours: Array<{ href: string; label: string; blurb: string }>;
  related: Array<{ href: string; label: string; blurb: string }>;
  faqs: Array<{ question: string; answer: string }>;
  sources: Array<{ label: string; href: string }>;
};

/** Asked on all three pages, so the answers stay identical across them. */
const sharedFaqs = (d: { from: string; to: string; sameDayShort: string }) => [
  {
    question: `Do you arrange transfers between ${d.from} and ${d.to}?`,
    answer:
      'Yes, in a private air-conditioned car with a driver who knows the route. We do not use shared transfers between parks: the drive is long, the roads pass through villages and small towns, and a fixed departure time you do not control is the commonest way to lose a safari slot at the far end.',
  },
  {
    question: `Can I do safaris in both ${d.from} and ${d.to} on the same day?`,
    answer: d.sameDayShort,
  },
  {
    question: 'Are these distances gate to gate or town to town?',
    answer:
      'Gate to gate, which is why they are longer than the figures on distance calculators. Those measure between town or park names, and a safari gate can be 20 to 50 km past the town that shares its name. Published figures for all three of these drives vary by more than 100 km for that reason.',
  },
];

export const parkDistances: ParkDistance[] = [
  // ------------------------------------------------------------------ Pench ↔ Bandhavgarh
  {
    slug: 'pench-to-bandhavgarh-distance',
    from: 'Pench',
    to: 'Bandhavgarh',
    fromGate: 'Turia',
    toGate: 'Tala',
    title: 'Pench to Bandhavgarh Distance: Route, Drive Time & Best Stop',
    h1: 'Pench to Bandhavgarh: Distance, Route and Drive Time',
    description:
      'Pench to Bandhavgarh is about 370–380 km by road, roughly 7.5 hours via Seoni, Jabalpur and Umaria. Best route, where to break the drive, and why we add Kanha in between.',
    eyebrow: 'Park-to-park transfer',
    park: 'Pench',
    parkFullName: 'Pench Tiger Reserve',
    parkState: 'Madhya Pradesh',
    crmSource: 'distance_pench_bandhavgarh',
    enquiryTitle: 'Planning Pench and Bandhavgarh together?',
    km: 'about 370–380 km',
    drive: 'about 7.5 hours',
    quickAnswer:
      '<strong>Bandhavgarh is about 370–380 km from Pench by road</strong>, and operators quoting gate to gate allow <strong>about 7.5 hours</strong> — call it a full travel day with stops. The route runs north from Turia via <strong>Seoni, Lakhnadon and Jabalpur</strong>, then east through <strong>Umaria to Tala</strong>, Bandhavgarh’s main gate. Our advice is blunt: <strong>do not drive it in one go.</strong> Put <strong>Kanha in the middle</strong> and you get a third park and two comfortable half-days of driving instead of one long one.',
    facts: [
      { label: 'Road distance', value: 'About 370–380 km' },
      { label: 'Drive time', value: 'About 7.5 hours' },
      { label: 'Gates', value: 'Turia (Pench) → Tala (Bandhavgarh)' },
      { label: 'Break the drive', value: 'Jabalpur, or add Kanha' },
      { label: 'Our advice', value: 'Go via Kanha, not direct' },
    ],
    intro: [
      'This is the longest of the three transfers we are regularly asked about in Central India, and the only one where our honest answer is to change the plan rather than book the car.',
      'Done directly it is a full day in a vehicle: roughly 370 to 380 km and about seven and a half hours of driving before stops, which in practice means leaving Turia after breakfast and reaching Tala in the evening with no safari at either end. Published figures for this drive range from 305 km to 405 km depending on which town each source measures from, so treat any single number — including ours — as an estimate to be confirmed with the driver.',
      'Add Kanha in the middle and the same journey becomes two easy drives of about four and six hours with a tiger reserve between them. That is the itinerary we sell, and it costs less in lost safari time than it does in nights.',
    ],
    table: [
      ['Road distance (Turia to Tala)', 'About 370–380 km'],
      ['Drive time', 'About 7.5 hours before stops; 8–9 hours realistically'],
      ['Range in published figures', '305–405 km, because sources measure from different towns'],
      ['Main route', 'Pench → Seoni → Lakhnadon → Jabalpur → Umaria → Tala'],
      ['Where to break it', 'Jabalpur, roughly halfway, for lunch'],
      ['Better option', 'Pench → Kanha (about 4 hrs) → Bandhavgarh (about 5.5–6 hrs)'],
      ['Safaris possible on transfer day', 'None, if driven directly'],
      ['Nights we suggest', '2–3 in Pench, 2 in Kanha, 3 in Bandhavgarh'],
    ],
    route: [
      'Turia gate, Pench — leave after breakfast, not after a morning safari, if you are driving the whole way.',
      'Khawasa, where you rejoin the Nagpur–Jabalpur highway.',
      'Kurai, then Seoni.',
      'Lakhnadon and Dhuma.',
      'Bargi, then Jabalpur — the natural lunch stop, roughly halfway.',
      'Kundam and Shahpura, leaving the highway for district roads.',
      'Umaria.',
      'Tala village, Bandhavgarh’s main gate.',
    ],
    routeNote: [
      'The Seoni–Jabalpur leg is the fast part, on highway. The Jabalpur–Kundam–Shahpura–Umaria stretch beyond it is district road through villages and small towns, and it is where the time goes. Some drivers prefer a variant that bypasses Jabalpur and runs through Katni before Umaria; it is a similar length and the choice usually comes down to the day’s traffic.',
      'Neither park has a usable airport of its own. Pench is served by Nagpur, about two hours from Turia; Bandhavgarh is served by Jabalpur, about four hours from Tala, with Khajuraho the alternative. An open-jaw flight into Nagpur and out of Jabalpur removes a long backtrack and is usually the right way to book this trip.',
    ],
    sameDay: [
      'No. Driven directly this is a seven-and-a-half-hour transfer, so the day is spent in the car.',
      'Even split over Kanha it does not work: a morning drive ends around 10 or 11 AM, and both the Pench–Kanha and Kanha–Bandhavgarh legs would then land you at the far gate after the afternoon drive has gone in. Plan a morning safari on the day you leave a park only when you are staying put that night.',
    ],
    breakDrive: [
      '<strong>Jabalpur</strong> is the obvious stop if you are driving straight through: roughly halfway, with somewhere decent to eat and fuel, and the Bhedaghat marble rocks on the Narmada if you want to make a short break into a real one.',
      '<strong>Kanha</strong> is the better stop by a wide margin. It sits almost exactly between the two parks on the southern route, it is the reserve both Pench and Bandhavgarh travellers most often wish they had added, and it turns one punishing day into two manageable ones.',
    ],
    planning: [
      'A Pench and Bandhavgarh trip without Kanha is hard to justify on the map, because the road between them passes within reach of it. The three parks together are the standard Madhya Pradesh route and the reason the circuit exists.',
      'If you only have the days for two of the three, our suggestion is Pench with Kanha — a four-hour transfer rather than a seven-and-a-half-hour one — and Bandhavgarh on a separate trip paired with Panna.',
    ],
    tours: [
      { href: '/tours/madhya-pradesh-tiger-triangle/', label: 'Madhya Pradesh Tiger Triangle', blurb: 'Pench, Kanha and Bandhavgarh — the route this drive belongs to.' },
      { href: '/tours/tigers-of-madhya-pradesh/', label: 'Tigers of Madhya Pradesh', blurb: 'Pench, Kanha, Bandhavgarh and Panna on one itinerary.' },
      { href: '/tours/kanha-bandhavgarh-tiger-safari/', label: 'Kanha & Bandhavgarh', blurb: 'The second half of the drive, as its own trip.' },
    ],
    related: [
      { href: '/pench-vs-bandhavgarh/', label: 'Pench vs Bandhavgarh', blurb: 'Which of the two to choose, if you cannot do both.' },
      { href: '/pench-to-kanha-distance/', label: 'Pench to Kanha distance', blurb: 'The first leg of the route we recommend.' },
      { href: '/blogs/best-time-to-visit-bandhavgarh/', label: 'Best time to visit Bandhavgarh', blurb: 'Season dates, months and closures.' },
      { href: '/blogs/best-time-to-visit-pench/', label: 'Best time to visit Pench', blurb: 'When the two states open, and when to go.' },
    ],
    faqs: [
      {
        question: 'How far is Bandhavgarh from Pench?',
        answer:
          'About 370 to 380 km by road from Turia gate to Tala gate, and operators allow about seven and a half hours of driving. Published figures range from 305 to 405 km because sources measure between different towns rather than between the safari gates.',
      },
      {
        question: 'What is the route from Pench to Bandhavgarh?',
        answer:
          'North from Turia through Khawasa, Kurai, Seoni, Lakhnadon and Dhuma to Jabalpur, then east through Kundam, Shahpura and Umaria to Tala village. Some drivers bypass Jabalpur via Katni instead; the distance is similar.',
      },
      {
        question: 'Should I add Kanha between Pench and Bandhavgarh?',
        answer:
          'Yes, and it is the main thing we would change about most self-planned versions of this trip. Kanha sits between the two, so Pench to Kanha is about four hours and Kanha to Bandhavgarh about five and a half to six. You gain a third tiger reserve and lose a seven-and-a-half-hour transfer.',
      },
      {
        question: 'Is there a flight or train between Pench and Bandhavgarh?',
        answer:
          'There is no useful direct flight. Pench is served by Nagpur airport, about two hours from Turia, and Bandhavgarh by Jabalpur, about four hours from Tala. Flying in to Nagpur and out of Jabalpur avoids a long backtrack. Umaria and Katni are the nearest railheads to Bandhavgarh.',
      },
    ],
    sources: [
      { label: 'Madhya Pradesh Tourism (taxi): Pench to Bandhavgarh route and distance', href: 'https://www.madhya-pradesh-tourism.com/car_rental/Pench-National-Park-to-Bandhavgarh-103' },
      { label: 'Madhya Pradesh Tourism (taxi): Bandhavgarh to Pench route, town by town', href: 'https://www.madhya-pradesh-tourism.com/car_rental/Bandhavgarh-to-Pench-Taxi-82' },
      { label: 'Kanha.co.uk: Kanha to Bandhavgarh transfer distance', href: 'https://kanha.co.uk/kanha-taxi-service/kanha-bandhavgarh-taxi.html' },
    ],
  },

  // ------------------------------------------------------------------ Pench ↔ Kanha
  {
    slug: 'pench-to-kanha-distance',
    from: 'Pench',
    to: 'Kanha',
    fromGate: 'Turia',
    toGate: 'Khatia',
    title: 'Pench to Kanha Distance: About 200 km, Route & Drive Time',
    h1: 'Pench to Kanha: Distance, Route and Drive Time',
    description:
      'Pench to Kanha is about 200 km by road, roughly 4 hours via Seoni and Nainpur. The route, which Kanha gate to aim for, and how to plan a Pench and Kanha safari.',
    eyebrow: 'Park-to-park transfer',
    park: 'Pench',
    parkFullName: 'Pench Tiger Reserve',
    parkState: 'Madhya Pradesh',
    crmSource: 'distance_pench_kanha',
    enquiryTitle: 'Planning Pench and Kanha together?',
    km: 'about 200 km',
    drive: 'about 4 hours',
    quickAnswer:
      '<strong>Kanha is about 200 km from Pench</strong>, roughly <strong>4 hours</strong> by road from Turia gate to <strong>Khatia</strong>, or about 210 km to <strong>Mukki</strong> on the far side of the park. The route runs east via <strong>Seoni, Keolari and Nainpur</strong>. It is the classic Madhya Pradesh pairing and the transfer we recommend most often for a first trip to Central India — but it is a travel day, not a half day: <strong>a morning safari in Pench and an evening safari in Kanha does not work</strong>, whatever the itineraries say.',
    facts: [
      { label: 'Road distance', value: 'About 200 km' },
      { label: 'Drive time', value: 'About 4 hours' },
      { label: 'To Khatia gate', value: 'About 200 km' },
      { label: 'To Mukki gate', value: 'About 210 km' },
      { label: 'Best combo', value: '3 nights Pench + 3 nights Kanha' },
    ],
    intro: [
      'Pench to Kanha is the shortest and easiest of the Madhya Pradesh park transfers, and the pairing we suggest more than any other for a first trip to Central India. Both reserves sit in the Satpura–Maikal landscape that gave Kipling the setting for The Jungle Book, and they are different enough to be worth doing together: Pench is teak forest along a river, compact and reliable; Kanha is sal forest and vast open meadows, and the only place on earth with the hard-ground barasingha.',
      'The drive is about 200 km and four hours gate to gate, east through Seoni and Nainpur. Distance calculators will tell you 141 km or 177 km, and those figures are not wrong so much as not useful: they measure between park names, not between the gates you actually report to.',
      'Which Kanha gate you are heading for changes the drive less than you would expect. Khatia, on the western side, is about 200 km; Mukki, on the southern side, about 210 km, because the approach comes round from a different direction rather than through the park.',
    ],
    table: [
      ['Road distance (Turia to Khatia)', 'About 200 km'],
      ['Road distance (Turia to Mukki)', 'About 210 km'],
      ['Drive time', 'About 4 hours before stops'],
      ['Main route', 'Pench → Seoni → Keolari → Nainpur → Chiraidongri → Khatia'],
      ['Road type', 'Highway to Seoni, then district road through villages'],
      ['Safaris possible on transfer day', 'One, at the park you start from, only if you stay that night'],
      ['Nights we suggest', '3 in Pench, 3 in Kanha'],
      ['Fly in / out', 'Nagpur for Pench (about 2 hrs), Jabalpur for Kanha (about 4–4.5 hrs)'],
    ],
    route: [
      'Turia gate, Pench.',
      'Khawasa, rejoining the highway.',
      'Kurai, then Seoni.',
      'Kanhiwada and Keolari, leaving the highway for district road.',
      'Nainpur.',
      'Chiraidongri, then Mocha.',
      'Khatia gate, Kanha — or continue round for Mukki, about another 10 km of driving on this approach.',
    ],
    routeNote: [
      'The first half, to Seoni, is quick. After Keolari the road narrows and runs through villages, tribal hamlets and open plateau, and that is where the four hours come from rather than the distance. It is a pleasant drive in daylight and not one to be doing after dark.',
      'The gate matters more than the distance here, because Kanha is large and the gate is printed on the permit. Khatia serves the western side and is the usual choice arriving from Pench; Mukki serves the south. From Mukki you may only enter for the morning safari in Kanha Zone, and from Sarhi only for the morning safari in Kisli Zone, so the gate decides the lodge rather than the other way round.',
    ],
    sameDay: [
      'This is the one claim on the internet about this route that we will not repeat. Plenty of itineraries promise a morning safari in Pench and an evening safari in Kanha on the same day. On paper it looks possible; in practice it is not a trip we will sell.',
      'The arithmetic: a Pench morning drive runs to about 10 or 10:30 AM. Add four hours of driving and you reach Khatia at roughly 2:30 to 3 PM — which is when Kanha’s afternoon drive is going in, with no margin for a puncture, a slow truck, lunch, or checking into a lodge. The Madhya Pradesh core also does not run afternoon drives on Wednesdays, so one day in seven the question does not even arise.',
      'What we do instead: a morning safari at Pench, the drive after an early lunch, arrival at Kanha in the late afternoon, and the first Kanha drive the next morning when you are rested and the forest is at its best. You lose one afternoon drive and gain a trip that works.',
    ],
    breakDrive: [
      '<strong>Seoni</strong> is the practical stop, a little under halfway, and the last town on the route with reliable fuel and food. The hills around it are the Seoni of The Jungle Book, which is a better reason to stop than the sandwich.',
      'There is no need to break this drive overnight. Four hours with one stop is a comfortable morning or afternoon, and the mistake people make on this route is not driving too far in a day but trying to fit a safari around it.',
    ],
    planning: [
      'Three nights in each park is the version that works, and it is the one we book most. That gives four or five drives at Pench and the same at Kanha, with the transfer on a day you are not trying to do anything else.',
      'If you only have five nights, weight them towards Kanha: it is the bigger park, the transfers inside it are longer, and three nights there plus two at Pench reads better on the ground than the reverse. Fly into Nagpur for Pench and out of Jabalpur for Kanha, and you never drive the same road twice.',
    ],
    tours: [
      { href: '/tours/pench-kanha-tiger-safari/', label: 'Pench & Kanha Tiger Safari', blurb: 'The pairing this drive is for, as a planned trip.' },
      { href: '/tours/madhya-pradesh-tiger-triangle/', label: 'Madhya Pradesh Tiger Triangle', blurb: 'Add Bandhavgarh and make it three parks.' },
      { href: '/tours/jungle-book-trail/', label: 'The Jungle Book Trail', blurb: 'Tadoba, Pench and Kanha, through Kipling’s landscape.' },
    ],
    related: [
      { href: '/pench-vs-kanha/', label: 'Pench vs Kanha', blurb: 'Which of the two to choose, and what each does better.' },
      { href: '/pench-to-bandhavgarh-distance/', label: 'Pench to Bandhavgarh distance', blurb: 'The longer MP transfer, and why we route it via Kanha.' },
      { href: '/blogs/best-time-to-visit-kanha/', label: 'Best time to visit Kanha', blurb: 'Season dates, zones, gates and the best months.' },
      { href: '/blogs/best-time-to-visit-pench/', label: 'Best time to visit Pench', blurb: 'When each side of Pench opens.' },
    ],
    faqs: [
      {
        question: 'How far is Kanha from Pench?',
        answer:
          'About 200 km from Turia gate to Khatia gate, roughly four hours by road, and about 210 km to Mukki gate. Distance calculators give lower figures, around 141 to 186 km, because they measure between park names rather than between the gates.',
      },
      {
        question: 'What is the route from Pench to Kanha?',
        answer:
          'East from Turia via Khawasa, Kurai and Seoni, then off the highway through Kanhiwada, Keolari, Nainpur, Chiraidongri and Mocha to Khatia gate. The first half is highway; the second is district road through villages.',
      },
      {
        question: 'Which Kanha gate should I aim for from Pench?',
        answer:
          'Khatia, on the western side, is the usual choice arriving from Pench, at about 200 km. Mukki, on the southern side, is about 210 km. Choose the gate before the lodge: the gate is printed on the permit, and from Mukki you may only enter for the morning safari in Kanha Zone.',
      },
      {
        question: 'Is it the best pairing in Madhya Pradesh?',
        answer:
          'For a first trip, yes, and it is the one we recommend most often. The parks are genuinely different — teak and river at Pench, sal forest and open meadows at Kanha — and four hours is the shortest transfer between any two major Madhya Pradesh reserves.',
      },
    ],
    sources: [
      { label: 'Madhya Pradesh Tourism (taxi): Pench to Kanha, gate distances and route', href: 'https://www.madhya-pradesh-tourism.com/car_rental/Pench-to-Kanha-Taxi-Service-40' },
      { label: 'Madhya Pradesh Tourism (taxi): Kanha to Pench, Khatia and Mukki figures', href: 'https://www.madhya-pradesh-tourism.com/car_rental/Kanha-to-Pench-National-Park-99' },
      { label: 'Kanha.co.in: Kanha road distance chart by gate', href: 'https://www.kanha.co.in/travel-guide/kanha-distance-chart.html' },
    ],
  },

  // ------------------------------------------------------------------ Tadoba ↔ Pench
  {
    slug: 'tadoba-to-pench-distance',
    from: 'Tadoba',
    to: 'Pench',
    fromGate: 'Moharli or Kolara',
    toGate: 'Turia',
    title: 'Tadoba to Pench Distance: About 200–245 km via Nagpur',
    h1: 'Tadoba to Pench: Distance, Route and Drive Time',
    description:
      'Tadoba to Pench is about 200–245 km via Nagpur, roughly 4.5–5.5 hours depending on the gates. The route, where to break it, and how to plan both parks.',
    eyebrow: 'Park-to-park transfer',
    park: 'Tadoba',
    parkFullName: 'Tadoba-Andhari Tiger Reserve',
    parkState: 'Maharashtra',
    crmSource: 'distance_tadoba_pench',
    enquiryTitle: 'Planning Tadoba and Pench together?',
    km: 'about 200–245 km',
    drive: 'about 4.5–5.5 hours',
    quickAnswer:
      '<strong>Pench is about 200 to 245 km from Tadoba</strong> via Nagpur, roughly <strong>4.5 to 5.5 hours</strong> — and the spread is entirely about which Tadoba gate you start from. From <strong>Kolara</strong> it is around 200 km; from <strong>Moharli</strong>, about 245 km. The road passes through <strong>Nagpur</strong>, which is the airport for both parks, so this is the easiest two-park trip in Central India to book: <strong>fly in to Nagpur, do Tadoba, drive to Pench, fly out of Nagpur</strong>.',
    facts: [
      { label: 'From Kolara gate', value: 'About 200 km · 4–4.5 hrs' },
      { label: 'From Moharli gate', value: 'About 245 km · 5–5.5 hrs' },
      { label: 'Route', value: 'Via Nagpur' },
      { label: 'Nagpur to Pench', value: 'About 85–95 km · under 2 hrs' },
      { label: 'Best combo', value: '3 nights Tadoba + 2–3 Pench' },
    ],
    intro: [
      'Tadoba and Pench are the two best-known tiger reserves within reach of Nagpur, and together they make the most popular two-park trip in Central India. The reason is the airport: Nagpur sits almost exactly between them, so the transfer is also your way in and out of the region.',
      'Which is why there is no single distance for this drive. Nagpur to Pench’s Turia gate is about 85 to 95 km, under two hours. Nagpur to Tadoba depends entirely on the gate — Kolara is about 110 km on the Chimur side, Moharli about 140 to 150 km on the Chandrapur side. Add the two legs and you get anywhere from roughly 200 km to 245 km, which is why published figures for "Tadoba to Pench" scatter between 180 and 280 km.',
      'A direct route avoiding Nagpur exists and is shorter on paper, around 180 km from Moharli. We rarely use it. The roads are slower, there is nowhere sensible to stop, and it gives up the one real advantage of this pairing.',
    ],
    table: [
      ['Kolara gate to Turia, via Nagpur', 'About 200 km · 4–4.5 hours'],
      ['Moharli gate to Turia, via Nagpur', 'About 245 km · 5–5.5 hours'],
      ['Nagpur to Turia (Pench)', 'About 85–95 km · 1.5–2 hours'],
      ['Nagpur to Kolara (Tadoba)', 'About 110 km · 2–2.5 hours'],
      ['Nagpur to Moharli (Tadoba)', 'About 140–150 km · 3–3.5 hours'],
      ['Direct route, avoiding Nagpur', 'About 180 km from Moharli · about 4 hours, slower roads'],
      ['Safaris possible on transfer day', 'One, at Tadoba, if you leave after the morning drive'],
      ['Nights we suggest', '3 in Tadoba, 2–3 in Pench, starting and ending in Nagpur'],
    ],
    route: [
      'Tadoba — from Moharli via Chandrapur or Warora; from Kolara via Chimur.',
      'Join the Nagpur highway.',
      'Nagpur — the halfway point, and the airport for both parks.',
      'North on the Nagpur–Jabalpur highway.',
      'Khawasa, where you leave the highway.',
      'Turia gate, Pench.',
    ],
    routeNote: [
      'Almost all of this is highway, which is unusual for a park-to-park transfer in Central India and the reason it is more comfortable than its distance suggests. Nagpur is the natural stop, and the one place on any of these three routes where a mid-drive hotel, a proper lunch or a flight all exist in the same spot.',
      'Order matters more than the route. Do Tadoba first and Pench second, because Turia is under two hours from Nagpur airport while Moharli is three or more. Ending at Pench means a short, calm run to your flight instead of a pre-dawn dash on the last morning.',
    ],
    sameDay: [
      'Partly, and this is the only one of the three drives where it is realistic. A morning safari at Tadoba, then the drive, gets you to Turia in the late afternoon or evening — not in time for a Pench afternoon drive, but comfortably in time for dinner and a morning drive the next day.',
      'Two safaris in two parks on the same day is not something we will plan. From Kolara it is nearly possible on paper; from Moharli it is not, and either way it turns the best part of a safari holiday into a logistics exercise.',
      'Note the closed days when you fix the direction: Tadoba’s core closes on Tuesdays and its buffer gates on Wednesdays, while on the Madhya Pradesh side of Pench the core does not run afternoon drives on Wednesdays. A transfer day is a good use of one of those.',
    ],
    breakDrive: [
      '<strong>Nagpur</strong>, inevitably, and it is a genuinely useful stop rather than a token one: the airport, the railway junction and the only real city on the route are all the same place. If your flights are awkward, a night in Nagpur between the two parks is a reasonable way to split the trip.',
      '<strong>Umred-Karhandla</strong> is the interesting alternative. It is a small sanctuary roughly between the two, famous for leopards and one of the places India’s black leopards have been photographed, and it slots into this drive without adding a long detour.',
    ],
    planning: [
      'Three nights at Tadoba and two or three at Pench, starting and ending at Nagpur, is the shape of this trip. Tadoba is the stronger park for tiger sightings and deserves the extra night; Pench is compact enough that two nights and three drives do it justice.',
      'Because the route runs through Nagpur it also extends neatly. Umred-Karhandla adds a leopard sanctuary for the price of an afternoon, and from Pench the road continues north to Kanha if you have the days for a third reserve.',
    ],
    tours: [
      { href: '/tours/tadoba-pench-tiger-safari/', label: 'Tadoba & Pench Tiger Safari', blurb: 'This exact trip, planned around Nagpur.' },
      { href: '/tours/tadoba-umred-pench-tiger-safari/', label: 'Tadoba, Umred & Pench', blurb: 'The same route with a leopard sanctuary added.' },
      { href: '/tours/jungle-book-trail/', label: 'The Jungle Book Trail', blurb: 'Carry on from Pench to Kanha.' },
    ],
    related: [
      { href: '/blogs/black-panther-in-india/', label: 'Black panther safaris in India', blurb: 'Where the melanistic leopards are, including on this route.' },
      { href: '/pench-to-kanha-distance/', label: 'Pench to Kanha distance', blurb: 'The next leg, if you are continuing north.' },
      { href: '/blogs/best-time-to-visit-tadoba/', label: 'Best time to visit Tadoba', blurb: 'Season, months and the two closed days.' },
      { href: '/tadoba/gates/', label: 'Tadoba safari gates', blurb: 'All 22 gates — the one you pick sets this distance.' },
    ],
    faqs: [
      {
        question: 'How far is Pench from Tadoba?',
        answer:
          'About 200 km from Kolara gate and about 245 km from Moharli gate, in both cases via Nagpur, which is roughly four and a half to five and a half hours. The gate you start from changes the answer by about 45 km, which is why published figures for this drive range from 180 to 280 km.',
      },
      {
        question: 'What is the route from Tadoba to Pench?',
        answer:
          'Tadoba to Nagpur — via Chandrapur or Warora from Moharli, via Chimur from Kolara — then north on the Nagpur–Jabalpur highway and off at Khawasa for Turia gate. It is highway for almost the whole way.',
      },
      {
        question: 'Should I do Tadoba or Pench first?',
        answer:
          'Tadoba first, Pench second. Turia gate is under two hours from Nagpur airport while Moharli is three or more, so finishing at Pench gives you a short, relaxed run to your departure flight instead of a pre-dawn drive.',
      },
      {
        question: 'Can I visit Umred-Karhandla between Tadoba and Pench?',
        answer:
          'Yes, and it is the most worthwhile addition to this route. Umred-Karhandla sits roughly between the two, is known for leopards and is one of the places a black leopard has been photographed in India. It fits in without a significant detour.',
      },
    ],
    sources: [
      { label: 'Pench Tiger Reserve FAQ (Madhya Pradesh Forest): Nagpur to Turia', href: 'https://forest.mponline.gov.in/Images/PenchFAQ.pdf' },
      { label: 'Tadoba-Andhari Tiger Reserve: official safari portal', href: 'https://mytadoba.mahaforest.gov.in/' },
      { label: 'RutzIndia: Pench by road, Nagpur taxi distances and fares', href: 'https://rutzindia.com/blog/pench-by-road/' },
    ],
  },
];

/** Shared FAQs appended after each page's own, so all three agree. */
export const distanceFaqs = (d: ParkDistance) => [
  ...d.faqs,
  ...sharedFaqs({ from: d.from, to: d.to, sameDayShort: d.sameDay[0] }),
];

export const parkDistanceBySlug = Object.fromEntries(parkDistances.map((d) => [d.slug, d]));

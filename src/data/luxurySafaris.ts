/**
 * What the luxury safari pages share: the two routes, the five-star lodges and what a trip
 * includes. Anything two sources disagreed on is left out.
 */
import type { Photo } from './r2Images';

export interface LuxuryLink { name: string; meta: string; text: string; href: string; cta: string; photo: Photo; alt: string }
export interface LuxuryLeg { park: string; days: { n: string; title: string; text: string }[] }

/** 4 nights, 6 drives. The full version is /tiger-safari-tours/tadoba-luxury-safari/. */
export const tadobaLuxuryLegs: LuxuryLeg[] = [
  {
    park: 'Tadoba',
    days: [
      { n: '1', title: 'Nagpur to Tadoba', text: 'A private car meets your flight for the two to three hour drive. Meet your naturalist over lunch, then take a first buffer drive if you arrive in time.' },
      { n: '2', title: 'Two drives in the core', text: 'Out at first light, back for a late breakfast and a rest, then in again for the afternoon around the lakes. In the evening your naturalist goes over the day with you.' },
      { n: '3', title: 'Two more drives, or one full day', text: 'Most guests take a morning and an afternoon drive. Photographers can swap both for a full-day permit, which costs extra and is non-refundable.' },
      { n: '4', title: 'One drive, then the lodge', text: 'A last morning in the forest. The afternoon is for the pool or the spa, with a sunset buffer drive if you want one more.' },
      { n: '5', title: 'Tadoba to Nagpur', text: 'Breakfast without an alarm and the drive back to the airport, or on to Pench if you are continuing.' },
    ],
  },
];

/** 10 nights, 13 drives: 4 in Pench, 5 in Kanha, 4 in Bandhavgarh. */
export const centralIndiaLuxuryLegs: LuxuryLeg[] = [
  {
    park: 'Pench',
    days: [
      { n: '1', title: 'Nagpur to Pench', text: 'You are met at Nagpur airport and driven about two and a half hours to your lodge near Turia gate. No safari today. Your naturalist joins you before dinner to talk through the days ahead.' },
      { n: '2', title: 'Pench, morning and afternoon', text: 'Open teak forest and meadows along the river. It is an easy place to start, because the views are long and the deer herds are large.' },
      { n: '3', title: 'Pench, morning and afternoon', text: 'Two more drives, moved to a different gate if the permits allow. Leopards and wild dogs live here too, and the reservoir is good for birds.' },
    ],
  },
  {
    park: 'Kanha',
    days: [
      { n: '4', title: 'Pench to Kanha', text: 'Four to five hours by private car, with a stop for lunch. You reach your suite by the river in time for tea.' },
      { n: '5', title: 'Kanha, morning and afternoon', text: 'Sal forest opening into wide grassland. This is the best place to see the hard-ground barasingha, a rare swamp deer.' },
      { n: '6', title: 'Kanha, morning and afternoon', text: 'A second full day in another zone. Kanha is big, and it takes more than two drives to understand how it fits together.' },
      { n: '7', title: 'One drive, then a free afternoon', text: 'A morning safari and nothing after lunch. By day seven of early starts, most people are glad of it.' },
    ],
  },
  {
    park: 'Bandhavgarh',
    days: [
      { n: '8', title: 'Kanha to Bandhavgarh', text: 'About five hours by road. The afternoon is free at the lodge.' },
      { n: '9', title: 'Bandhavgarh, morning and afternoon', text: 'Cliffs, ravines and sal valleys below an old hill fort. The reserve is compact, so one drive can cross several kinds of country.' },
      { n: '10', title: 'Bandhavgarh, morning and afternoon', text: 'Two last drives, split between zones such as Tala, Magadhi and Khitauli as permits allow.' },
      { n: '11', title: 'Bandhavgarh to Jabalpur', text: 'A slow breakfast and about four hours to Jabalpur airport.' },
    ],
  },
];

/** The same route in one block per reserve, for the pillar page. */
export const centralIndiaInBrief: LuxuryLeg[] = [
  { park: 'Pench', days: [{ n: '1 to 3', title: 'Pench, 4 drives', text: 'Two and a half hours from Nagpur to your lodge by Turia gate, then two full safari days in open teak forest. The long views make it a good place to learn how a tiger safari works.' }] },
  { park: 'Kanha', days: [{ n: '4 to 7', title: 'Kanha, 5 drives', text: 'Four nights in the largest of the three reserves. You get grassland at dawn, sal forest by mid-morning, and one afternoon with no safari at all.' }] },
  { park: 'Bandhavgarh', days: [{ n: '8 to 11', title: 'Bandhavgarh, 4 drives', text: 'The trip ends in cliff country, in the reserve where the last survey photographed the most tigers of the three. Jabalpur airport is about four hours away.' }] },
];

/**
 * Five-star properties only, by the owner's rule: Taj and Oberoi.
 * Forest lodges rarely hold a government star rating, so the hotel group is the test, and the
 * pages say so. Details come from the groups' own pages or press notices, read December 2026.
 */
export const luxuryLodges: Record<'Tadoba' | 'Pench' | 'Kanha' | 'Bandhavgarh' | 'Panna', [string, string, string][]> = {
  Tadoba: [['Taj Tadoba Resort & Spa', 'Close to the main safari gates', '35 private villas and a spa on 17 acres. Opened in August 2026']],
  Pench: [['Baghvan, a Taj Safari lodge', 'About 1 km from Turia gate', '12 colonial-style bungalows, each with an open-air deck where you can sleep under the stars']],
  Kanha: [['Banjaar Tola, a Taj Safari lodge', 'Near Mukki gate', '18 tented suites on stilts along the Banjar river']],
  Bandhavgarh: [
    ['The Oberoi Vindhyavilas', 'About 15 minutes from the gates', '19 luxury tents and 2 villas with private heated pools, on 21 acres'],
    ['Mahua Kothi, a Taj Safari lodge', 'Beside the national park', '12 separate cottages, each with its own courtyard, on 45 acres'],
  ],
  Panna: [['Pashan Garh, a Taj Safari lodge', 'Beside the national park', '12 stone cottages in 200 acres of private forest']],
};

export const luxuryIncluded = [
  'A route planned personally for you: safaris, jeeps, transfers and stays.',
  'Every night in the five-star lodge named in your quote, with breakfast, lunch and dinner.',
  'Your own Wild Excursions naturalist for the whole trip, with sessions between drives.',
  'A private jeep for your party on every safari.',
  '24/7 support from our team, before and during the trip.',
  'Priority handling of permits, rooms and changes.',
  'All forest permits, park entry and the forest guide.',
  'Private air-conditioned cars, with someone to meet you on arrival.',
];
export const luxuryExcluded = [
  'Flights, visas and travel insurance.',
  'Full-day safari permits, unless your quote lists them.',
  'Private dinners, boat rides and spa treatments, unless your quote lists them.',
  'Alcohol, laundry and tips.',
  'Costs caused by flight changes, road closures or a rise in forest fees.',
];

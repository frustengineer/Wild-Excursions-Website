import data from './indiaTigers.json';
import notes from './indiaTigerNotes.json';

/**
 * Every named tiger we could find a record for. Facts only (names, codes, years, parents,
 * litters), compiled from the Tigers of India atlas that both page types credit. No text or
 * photograph from that site is reproduced: profiles and notes are our own copy.
 *
 * Short keys: i park/slug, n name, c code, a aliases, x sex, k litter group, b born, s status,
 * g status group (a alive, d dead, m missing, o other, l not known), t territory (only for dead
 * or missing tigers, never for living ones), v moved between parks, r record confidence,
 * nr name reported only, o how it was named (1 = reported only), m mother, f father,
 * l litters (y year, w mate, c cubs), s2 littermates, tr family tree, own our longer page on
 * the same tiger, ix enough of a record to be worth indexing: at least three
 * recorded facts for a named tiger, five for one known only by a code or description.
 */
export type Ref = (string | number)[];
export interface Tiger {
  i: string; n: string; c?: string; a?: string; x?: string; k?: number; b?: string; s?: string; g: string;
  t?: string; v?: string; r: string; nr?: number; o?: Ref; m?: Ref; f?: Ref; l?: { y: string; w: Ref; c: Ref[] }[]; s2?: Ref[];
  tr?: string; own?: string; ix?: number;
}
export interface Park { slug: string; name: string; state: string; tigers: Tiger[] }

/** Missing for so short a time that the tiger may well be alive, so its area stays private. */
const recentlyMissing = (tiger: Tiger) => tiger.g === 'm' && Number(tiger.s?.match(/\d{4}/)?.[0] ?? 0) >= 2024;
export const parks = (data.parks as unknown as Park[]).map((park) => ({
  ...park,
  tigers: park.tigers.map((tiger) => ({
    ...tiger,
    // On moved tigers the year is that of the latest report, not of the move, so it would mislead.
    s: tiger.s?.replace(/^(Moved|Dispersed) \d{4}/, '$1'),
    t: recentlyMissing(tiger) ? undefined : tiger.t,
  })),
}));
export const trees = data.trees;
export const all = parks.flatMap((park) => park.tigers);
export const byId = new Map(all.map((tiger) => [tiger.i, tiger]));
export const tigerPath = (id: string | number) => `/tigers-of-india/${id}/`;
export const CONFIDENCE: Record<string, string> = { H: 'High', M: 'Medium', L: 'Low' };

export const parkLinks: Record<string, { href: string; label: string }> = {
  ranthambore: { href: '/ranthambore-jungle-safari-booking/', label: 'Plan a Ranthambore safari' },
  tadoba: { href: '/tadoba-national-park/', label: 'Plan a Tadoba safari' },
  kanha: { href: '/kanha-national-park/', label: 'Plan a Kanha safari' },
  bandhavgarh: { href: '/bandhavgarh-national-park/', label: 'Plan a Bandhavgarh safari' },
  corbett: { href: '/jim-corbett-jungle-safari-booking/', label: 'Plan a Corbett safari' },
  'pench-mp': { href: '/pench-national-park/', label: 'Plan a Pench safari' },
  'pench-maharashtra': { href: '/pench-national-park/', label: 'Plan a Pench safari' },
  panna: { href: '/tours/bandhavgarh-panna-tiger-safari/', label: 'See the Bandhavgarh and Panna tour' },
  satpura: { href: '/tours/kanha-satpura-tiger-safari/', label: 'See the Kanha and Satpura tour' },
  'sanjay-dubri': { href: '/tours/bandhavgarh-sanjay-dubri-tiger-safari/', label: 'See the Bandhavgarh and Sanjay-Dubri tour' },
  tipeshwar: { href: '/tours/tadoba-tipeshwar-tiger-safari/', label: 'See the Tadoba and Tipeshwar tour' },
  'umred-karhandla': { href: '/tours/tadoba-umred-pench-tiger-safari/', label: 'See the Tadoba, Umred and Pench tour' },
  dudhwa: { href: '/tours/terai-arc-dudhwa-kishanpur-pilibhit/', label: 'See the Dudhwa and Pilibhit tour' },
  pilibhit: { href: '/tours/terai-arc-dudhwa-kishanpur-pilibhit/', label: 'See the Dudhwa and Pilibhit tour' },
  rajaji: { href: '/tours/corbett-rajaji-tiger-safari/', label: 'See the Corbett and Rajaji tour' },
  'nagzira': { href: '/national-parks/nawegaon-nagzira-tiger-reserve/', label: 'Read the Nagzira park guide' },
  'navegaon-nagzira': { href: '/national-parks/nawegaon-nagzira-tiger-reserve/', label: 'Read the Nagzira park guide' },
  'bor': { href: '/national-parks/bor-tiger-reserve/', label: 'Read the Bor park guide' },
  'kaziranga': { href: '/national-parks/kaziranga-national-park/', label: 'Read the Kaziranga park guide' },
  'manas': { href: '/national-parks/manas-national-park/', label: 'Read the Manas park guide' },
  'sundarbans': { href: '/national-parks/sundarbans-national-park/', label: 'Read the Sundarbans park guide' },
  'bandipur': { href: '/national-parks/bandipur-national-park/', label: 'Read the Bandipur park guide' },
};

/** The twelve profiles we checked against press and forest-department reports. */
export const profiles: Record<string, string> = {
  'ranthambore/t-16-machli': 'The tigress who held Ranthambore’s lakes, and was filmed killing a mugger crocodile there in 2003. She lived to about 19, a great age for a wild tiger, and died in August 2016. Her daughters helped to restart the tiger population of Sariska.',
  'pench-mp/t-15-collarwali': 'She gave birth to 29 cubs in eight litters between 2008 and 2018, and 25 of them survived. The name means “the one with the collar”, after the radio collar fitted in March 2008. She died in January 2022.',
  'tadoba/t-12-maya': 'Born in December 2010 to Leela and the Hilltop male, Maya became the best-known tigress of the Pandharpauni area. Staff last saw her in August 2023. A skeleton found that November was sent for DNA tests, and she is presumed dead.',
  'kanha/t-17-munna': 'The stripes on Munna’s forehead seemed to spell “CAT”, which made him the easiest tiger in Kanha to recognise. He was moved to Van Vihar in Bhopal in October 2019 and died there of old age in March 2021.',
  'bandhavgarh/b2': 'B2 took over the Tala range after the male known as Charger, who died in 2000, and held it for much of the decade. He was found injured in November 2011 and died within days, aged about 14.',
  'ranthambore/t-24-ustad': 'In May 2015 forest guard Rampal Saini was killed in Ranthambore, the fourth human death the department linked to Ustad. He was moved to an enclosure near Udaipur eight days later, a decision that was argued over across India. He died there in December 2022.',
  'ranthambore/t-84-arrowhead': 'Krishna’s daughter and Machli’s granddaughter, Arrowhead carried the lake dynasty into a third generation. She died of bone cancer on 19 June 2025, the same day her daughter Kankati was moved to Mukundra Hills.',
  'ranthambore/t-1-sharmelee': 'Sariska had lost every tiger to poaching when this daughter of Machli was brought from Ranthambore in July 2008. She raised four cubs in her new home, and died in January 2024 aged about 19.',
  'umred-karhandla/t1-upk-jai': 'In 2013 Jai walked about 100 km from Nagzira to Umred Karhandla and made the small sanctuary famous. A male of around 250 kg, he wore a radio collar that last placed him on 18 April 2016. He was never found.',
  'bandhavgarh/sita': 'The tigress on the cover of National Geographic in December 1997. She vanished the following year and is widely believed to have been poached. Her family tree is the second largest we hold.',
  'tipeshwar/t1-c1-walker': 'Collared in 2019, this young male covered about 3,000 km through Maharashtra and Telangana before he settled in Dnyanganga. It is the longest walk recorded for a tiger in India.',
  'panna/t1': 'Panna had no resident tigers left when T1 arrived from Bandhavgarh in March 2009. She became one of the founding mothers of the new population, and was found dead in early 2023, aged about 17.',
};

/** One or two sentences on how a tiger died, went missing or was moved, in our own words. */
export const recordNotes = notes as Record<string, string>;

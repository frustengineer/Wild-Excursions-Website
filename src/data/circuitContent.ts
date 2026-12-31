import type { Photo } from './r2Images';
import { circuits, type Circuit } from './circuits';
import { CIRCUIT_PARKS, CIRCUIT_CITIES, transferTime, type CircuitPark } from './circuitParks';
import { r2 } from './r2Images';
import overviewTiger from '../../home_images/bengal-tiger-wildlife-38.webp';

/* ============================================================================
   HOW THE NIGHTS ARE SPLIT  —  read this before correcting a number
   ============================================================================

   Every circuit detail page is generated from `circuits.ts` plus the park library
   in `circuitParks.ts`. Nothing about the shape of a trip is typed twice. The night
   split, the safari count, the day-by-day and the schema all come out of one rule:

   1. Total nights is the leading number in `duration` ("9 Nights / 10 Days" -> 9).
   2. Entries in `parks[]` that are not reserves (Khajuraho) are route stops, not parks.
   3. One night goes to the arrival city when nights >= 2 x parks + 2. Below that a
      city night would cost a reserve a night it needs, so you drive out on arrival day.
   4. The remaining nights are divided equally between the reserves. Leftover nights
      go to the flagship reserves first (PARK_WEIGHT below), ties broken by route
      order, because an extra night is worth more at Kanha than at a small sanctuary.
   5. Safaris per reserve = 2 per full day, plus one morning drive on the day you
      transfer out to another reserve. The last reserve has no departure-morning
      drive: that day is the road to the airport.
   6. At Panna and Satpura one afternoon is a boat, a canoe or a walk rather than a
      jeep drive, so those are counted as activities and not as jeep safaris.

   Day count always lands on nights + 1, which is what `duration` says, so the
   itinerary can never contradict the headline.

   TO CORRECT A TRIP: add or edit `nights` in that circuit's CIRCUIT_COPY entry
   below. Everything downstream — day numbers, safari counts, the map, the facts
   table, the FAQ answers and the structured data — follows from it automatically.
   ========================================================================== */

/** Extra nights go to the higher weight first. 3 = flagship, 2 = strong, 1 = small. */
const PARK_WEIGHT: Record<string, number> = {
  Kanha: 3,
  Bandhavgarh: 3,
  Tadoba: 3,
  'Jim Corbett': 3,
  Pench: 2,
  Panna: 2,
  Satpura: 2,
  Kishanpur: 2,
  Dudhwa: 2,
};

/** Reserves where one afternoon is a boat, canoe or walking safari, not a jeep drive. */
const SOFT_AFTERNOON = new Set(['Panna', 'Satpura']);

/** Open season, by the state whose forest department sets it. */
const SEASON_BY_STATE: Record<string, string> = {
  Maharashtra: 'October to June — core zones close for the monsoon, July to September',
  'Madhya Pradesh': 'October to June — core zones close for the monsoon, July to September',
  Uttarakhand: 'Mid-November to mid-June for the core zones, with some Corbett zones open longer',
  'Uttar Pradesh': 'Mid-November to mid-June, the Dudhwa Tiger Reserve tourism season',
};

const PERMIT_NOTE_BY_STATE: Record<string, string> = {
  'Madhya Pradesh': 'Madhya Pradesh core-zone permits release 120 days ahead',
  Maharashtra: 'Maharashtra permits release on a rolling window and the strong gates go first',
  Uttarakhand: 'Uttarakhand permits release 45 days ahead; Dhikala is day-limited',
  'Uttar Pradesh': 'Uttar Pradesh permits are issued at the gate range office, close to the date',
};

export interface CircuitCopy {
  /** Browser-tab and search-result title. */
  title: string;
  /** Meta description. */
  description: string;
  /** The hero paragraph under the H1. */
  dek: string;
  /** The opening paragraph of Tour Overview. May contain inline HTML. */
  lede: string;
  /** Replaces the generated heading above the reserve picker. */
  parksTitle?: string;
  /** Hero photograph, local or on R2. Defaults to the circuit's own listing photo. */
  hero?: Photo;
  /** Hero alt text, required whenever `hero` is set. */
  heroAlt?: string;
  /** Social-card photograph. Defaults to the hero. */
  og?: Photo;
  /** Portrait photograph beside the overview copy. */
  overview?: Photo;
  overviewAlt?: string;
  /** Override the derived night split. Keys are park names from circuits.ts. */
  nights?: Record<string, number>;
  /** Override the derived jeep-safari count for one reserve. */
  safaris?: Record<string, number>;
  /** Replaces the generated "Why travel with us" opening line. */
  whyLede?: string;
  /** Circuit-specific questions, appended after the generated ones. */
  extraFaqs?: Array<{ question: string; answer: string }>;
  /** Extra inclusion lines specific to this circuit. */
  extraIncluded?: string[];
  /** Extra exclusion lines specific to this circuit. */
  extraExcluded?: string[];
}

export const CIRCUIT_COPY: Record<string, CircuitCopy> = {
  'tiger-heartland-grand-circuit': {
    title: 'Tiger Heartland Grand Circuit | 16-Day India Tiger Safari',
    description:
      'A 16-day private tiger safari across Tadoba, Pench, Kanha, Bandhavgarh and Panna: 21 jeep safaris, one naturalist throughout, Nagpur to Khajuraho.',
    dek: 'Five tiger reserves in one unbroken line — Tadoba, Pench, Kanha, Bandhavgarh and Panna — with 21 private jeep safaris, one naturalist the whole way, and the Khajuraho temples on the last morning.',
    lede: 'Sixteen days through the heart of India’s tiger country, taking in five reserves across Maharashtra and Madhya Pradesh in one unbroken line. You begin in the dry teak and waterholes of Tadoba, move north through Pench and the sal meadows of Kanha, climb into Bandhavgarh’s cliff and fort country, and finish among the gorges of Panna before the temples at Khajuraho. Each reserve has its own terrain, its own light and its own tigers — and with this many drives across this much ground, one quiet morning never defines the trip.',
    hero: r2('Tiger/tiger-in-green-woodland.webp'),
    heroAlt: 'A Bengal tiger walking out of dense green bamboo and undergrowth, looking straight at the camera',
    parksTitle: 'Journey through India’s tiger heartland',
    overview: overviewTiger,
    overviewAlt: 'Bengal tiger walking through green forest undergrowth in central India',
    whyLede:
      'Sixteen days across five reserves only works if the parts behind it hold: the permits, the gates, the drivers, the person in the seat beside you. This is how we run it.',
  },

  'tigers-of-central-india': {
    title: 'Tigers of Central India | 14-Day Private Safari',
    description:
      'A 14-day private tiger safari through Tadoba, Pench, Kanha and Bandhavgarh — private jeep drives, one naturalist throughout, Nagpur in and Jabalpur out.',
    dek: 'The four strongest reserves in central India, driven west to east with three nights at each — Tadoba’s waterholes, Pench’s river meadows, Kanha’s sal maidans and the cliffs of Bandhavgarh.',
    lede: 'This is the trip we build most often for travellers making their first serious visit to India for tigers, and the route behind our <a href="/india-wildlife-tours-from-canada/">India safaris for Canadian travellers</a> planning guide. Fourteen days, four reserves, three nights at each: long enough that a quiet morning at one park is answered by a good one at the next, and short enough that you are never driving for more than half a day. Tadoba and Pench are reached from Nagpur, Kanha and Bandhavgarh from the Madhya Pradesh side, and the whole route runs forward rather than doubling back.',
    heroAlt: 'A Bengal tiger walking straight towards the camera through bright green monsoon undergrowth',
  },

  'jungle-book-trail': {
    title: 'The Jungle Book Trail | 10-Day Tiger Safari, Central India',
    description:
      'A 10-day private safari through Tadoba, Pench and Kanha — the forests Kipling drew on — with naturalist-led jeep drives, permits and lodges arranged end to end.',
    dek: 'Three reserves and the country behind The Jungle Book: dry teak and lakes at Tadoba, the Pench river that Kipling drew on, and the open sal meadows of Kanha.',
    lede: 'Ten days along the forests that gave Kipling his setting, from the teak and waterholes of Tadoba north through Pench to the grassland maidans of Kanha. It is the shortest route that still gives each reserve real time rather than a single overnight — three nights at Tadoba and Kanha, two at Pench — and the transfers between them are half-day drives rather than full ones. You arrive at Nagpur and fly home from Jabalpur, so no stretch of road is driven twice.',
  },

  'madhya-pradesh-tiger-triangle': {
    title: 'Madhya Pradesh Tiger Triangle | 10-Day Safari Itinerary',
    description:
      'A 10-day private safari through Pench, Kanha and Bandhavgarh: three high-density Madhya Pradesh reserves, short transfers, naturalist-led drives throughout.',
    dek: 'Pench, Kanha and Bandhavgarh in one tight triangle — three of the highest tiger densities in India, with the shortest transfers of any central Indian route.',
    lede: 'Ten days across the three reserves that made Madhya Pradesh the tiger state: Pench on the river, Kanha’s sal meadows and the cliff country of Bandhavgarh. The three sit close enough together that none of the transfers eats a whole day, which is why this route gives more drive time per night than any other on our list. You arrive at Nagpur and leave from Jabalpur, with three nights each at Kanha and Bandhavgarh and two at Pench.',
  },

  'tadoba-pench-tiger-safari': {
    title: 'Tadoba & Pench Safari | 7-Day Private Tiger Tour',
    description:
      'A 7-day private safari pairing Tadoba’s waterholes with the river forest of Pench. Both reserves are within three hours of Nagpur — almost no transfer time.',
    dek: 'Two reserves, one airport, almost no driving: Tadoba’s lakes and the Pench river meadows, both within a few hours of Nagpur.',
    lede: 'A week is enough for two reserves when they sit this close together. Tadoba is the most reliable tiger forest in Maharashtra and the one most first-time visitors are sent to; Pench, two or three hours north, is quieter, greener and better for birds and photography. Nagpur serves both, so the whole trip has one flight in and one flight out and no long road days. Three nights at Tadoba, two at Pench, and private drives throughout.',
    heroAlt: 'A Bengal tiger standing in dense green undergrowth with its mouth open',
  },

  'maharashtra-tiger-trail': {
    title: 'Maharashtra Tiger Trail | 8-Day Vidarbha Safari Loop',
    description:
      'An 8-day private loop from Nagpur through Umred Karhandla, Tadoba and Nagzira — one famous reserve and two that almost nobody books.',
    dek: 'A loop out of Nagpur through three Vidarbha reserves — Umred Karhandla and Nagzira either side of Tadoba — with a fraction of the jeeps outside the famous one.',
    lede: 'Eight days that treat Vidarbha as one landscape rather than one park. You start at Umred Karhandla, barely two hours from Nagpur and almost empty; cross to Tadoba for the reserve’s reliability and its lakes; then finish east at Nagzira, dense hill forest around a chain of lakes that Maharashtra naturalists visit on their own time. The loop closes back at Nagpur, so there is one flight in and one flight out, and two nights at each reserve.',
  },

  'tigers-of-maharashtra-grand-tour': {
    title: 'Tigers of Maharashtra | 10-Day Four-Reserve Safari',
    description:
      'A 10-day private Maharashtra safari across Umred Karhandla, Tadoba, Tipeshwar and Bor — built for repeat visitors who want time away from the crowds.',
    dek: 'Four Maharashtra reserves in ten days — Umred Karhandla, Tadoba, Tipeshwar and Bor — the full Vidarbha circuit, three quarters of it almost unvisited.',
    lede: 'This is the route for a second or third visit, when the famous gates have been done and what you want is forest. Four reserves in ten days: Umred Karhandla closest to Nagpur, Tadoba for the water and the reliability, Tipeshwar in the open country to the south, and Bor — India’s smallest tiger reserve — on the way back. Three of the four see a tiny fraction of Tadoba’s vehicles, and every one of them is reached from Nagpur, so the loop never needs a second airport.',
    heroAlt: 'Two Bengal tigers close together in warm light, the younger one looking towards the camera',
  },

  'kanha-bandhavgarh-tiger-safari': {
    title: 'Kanha & Bandhavgarh | 7-Day Private Tiger Safari',
    description:
      'A 7-day private safari pairing Kanha’s open sal meadows with the cliffs and ravines of Bandhavgarh. Jabalpur in and out, naturalist-led drives throughout.',
    dek: 'The two best-known reserves in Madhya Pradesh and the two that look least alike — Kanha’s grassland maidans and Bandhavgarh’s sandstone fort country.',
    lede: 'Seven days, two reserves, and about as much contrast as central India offers. Kanha is vast and open: sal forest giving way to the grassland maidans where the hard-ground barasingha grazes beside the tiger. Bandhavgarh is the opposite — compact, steep, ravines and cliffs under a thousand-year-old fort, with tiger density as high as anywhere in India. Both are reached from Jabalpur, so the trip is a clean loop with one long drive in the middle.',
  },

  'pench-kanha-tiger-safari': {
    title: 'Pench & Kanha Safari | 7-Day Jungle Book Tiger Tour',
    description:
      'A 7-day private safari through Pench and Kanha, the two reserves most closely tied to The Jungle Book. Nagpur in, Jabalpur out, private drives throughout.',
    dek: 'The two reserves behind Mowgli’s forest — the Pench river and Kanha’s sal meadows — in one short, easy route with no backtracking.',
    lede: 'Kipling never saw either forest, but Pench and Kanha are the country his Jungle Book was built from, and they sit a half-day apart. Pench is teak, river and meadow, and the strongest reserve in central India for birds; Kanha is the big one — sal forest opening into the maidans that hold the last hard-ground barasingha anywhere. Seven days gives you two nights at Pench and three at Kanha, arriving at Nagpur and flying home from Jabalpur.',
    heroAlt: 'A Bengal tiger standing among wildflowers in a forest clearing at dusk',
  },

  'tigers-of-madhya-pradesh': {
    title: 'Tigers of Madhya Pradesh | 12-Day Four-Reserve Safari',
    description:
      'A 12-day private safari across Pench, Kanha, Bandhavgarh and Panna, closing in the Ken river gorges. Nagpur to Khajuraho with no road driven twice.',
    dek: 'Four Madhya Pradesh reserves end to end — Pench, Kanha, Bandhavgarh and Panna — finishing in the gorge country of the Ken river with the Khajuraho temples alongside.',
    lede: 'Twelve days across the state that holds more wild tigers than any other, taken in geographic order so each transfer moves you forward. Pench and Kanha first, for the river meadows and the sal maidans; then Bandhavgarh’s cliffs and ravines; then Panna, which lost all of its tigers by 2009, rebuilt the population past fifty inside a decade, and added a UNESCO biosphere listing in 2020. You arrive at Nagpur and fly out of Khajuraho, which puts the temples on your last morning.',
    heroAlt: 'A Bengal tiger walking through dark green forest in low side light',
  },

  'bandhavgarh-panna-tiger-safari': {
    title: 'Bandhavgarh & Panna | 6-Day Private Tiger Safari',
    description:
      'A 6-day private safari from Bandhavgarh’s dense tiger habitat to Panna’s Ken river gorges and boat safaris. Jabalpur in, Khajuraho out.',
    dek: 'Two reserves on one road: Bandhavgarh’s cliff country and very high tiger density, then the Ken river gorges of Panna and a boat safari to finish.',
    lede: 'Six days, two reserves and two completely different kinds of country. Bandhavgarh is compact and steep, with as dense a tiger population as anywhere in India below a thousand-year-old hill fort. Panna, five hours north, is plateau and gorge: the Ken river cutting through open rock, a reintroduced tiger population rebuilt from nothing since 2009, and a boat safari that adds gharial and river birds to the list. You arrive at Jabalpur and fly home from Khajuraho, so the temples are an easy add on the last morning.',
  },

  'tadoba-umred-pench-tiger-safari': {
    title: 'Tadoba, Umred Karhandla & Pench | 8-Day Safari',
    description:
      'An 8-day private safari across three reserves within a few hours of Nagpur — Tadoba, Umred Karhandla and Pench — so your time goes on drives, not roads.',
    dek: 'Three reserves, one airport, almost no transfer time — Tadoba, the quiet forest at Umred Karhandla, and the river meadows of Pench.',
    lede: 'The point of this route is arithmetic: all three reserves sit within about three hours of Nagpur, so eight days buys you drives rather than road. Tadoba first, for the lakes and the reliability; then Umred Karhandla, which is barely visited and good at close sightings; then Pench, the greenest of the three and the best for birds and photography. Two nights at each, one flight in, one flight out, and the shortest total driving of any multi-reserve circuit we run.',
  },

  'bandhavgarh-sanjay-dubri-tiger-safari': {
    title: 'Bandhavgarh & Sanjay Dubri | 6-Day Tiger Safari',
    description:
      'A 6-day private safari pairing Bandhavgarh with Sanjay–Dubri, the least-visited tiger reserve in Madhya Pradesh — the same landscape, a fraction of the jeeps.',
    dek: 'The best-known reserve in Madhya Pradesh next to its emptiest — Bandhavgarh’s fort country, then Sanjay–Dubri, where most mornings there is no other jeep.',
    lede: 'Bandhavgarh is famous for good reason and busy for the same one. Sanjay–Dubri, three or four hours east, is the same Baghelkhand plateau forest with five tourism zones, almost no vehicles and what Bandhavgarh probably felt like thirty years ago. Six days gives you two nights at each with time to see the difference — and the contrast is the point of the trip, not an accident of the route. Jabalpur serves both ends.',
    heroAlt: 'A Bengal tiger standing side-on in dark forest, calling, with its mouth open',
  },

  'tadoba-tipeshwar-tiger-safari': {
    title: 'Tadoba & Tipeshwar | 6-Day Maharashtra Tiger Safari',
    description:
      'A 6-day private safari pairing Tadoba with Tipeshwar, the small Yavatmal sanctuary that produced the record-walking tiger Walker. Nagpur in and out.',
    dek: 'Maharashtra’s most reliable reserve, then the small open-country sanctuary that produced Walker — the tiger that crossed 1,300 kilometres.',
    lede: 'Tadoba for the water and the daylight sightings, Tipeshwar for the quiet and the open ground. Tipeshwar is small, lightly visited and unusually good at putting a tiger in full view rather than behind bamboo — and it is the forest the tiger known as Walker left in 2019, crossing roughly 1,300 kilometres before he settled, the longest dispersal ever recorded for an Indian tiger. Six days, two nights at each, both reached from Nagpur.',
  },

  'corbett-rajaji-tiger-safari': {
    title: 'Corbett & Rajaji | 6-Day Terai Tiger Safari',
    description:
      'A 6-day private safari through Corbett and Rajaji at the foot of the Himalaya: riverine grassland, elephant herds and India’s oldest national park. Delhi to Dehradun.',
    dek: 'India’s oldest national park and the Shivalik forests of Rajaji, a few hours apart along the foot of the Himalaya — tigers, and elephant herds in numbers.',
    lede: 'This is the northern alternative to the central Indian circuits, and it looks nothing like them. Corbett, established in 1936, is sal forest and riverine grassland in a valley under the foothills, with the Ramganga running through it and elephant herds on the maidans. Rajaji, four or five hours west, follows the Shivaliks either side of the Ganga and is first of all elephant country, with a tiger population climbing since its 2015 notification. Six days, two nights at each, Delhi in and Dehradun out.',
  },

  'terai-arc-dudhwa-kishanpur-pilibhit': {
    title: 'The Terai Arc | 8-Day Dudhwa, Kishanpur & Pilibhit Safari',
    description:
      'An 8-day private safari through three rarely visited Terai reserves — Dudhwa, Kishanpur and Pilibhit — tall grassland, swamp deer, rhino and tigers. Lucknow loop.',
    dek: 'Three connected Terai reserves almost nobody books — Dudhwa, Kishanpur and Pilibhit — tall wet grassland, swamp deer in the hundreds, and the TX2-winning tiger population.',
    lede: 'The Terai Arc is the grassland belt along the Nepal border, and it is the least commercial tiger country in India. Dudhwa is tall wet grassland and sal with a reintroduced one-horned rhino population; Kishanpur holds Jhadi Tal, where barasingha gather in their hundreds and the tiger density is the best in the reserve; Pilibhit, a narrow belt along the Sharada canal, more than doubled its tigers between 2014 and 2018 and won the first global TX2 award for it. Eight days, two nights at each, out and back from Lucknow.',
  },

  'kanha-satpura-tiger-safari': {
    title: 'Kanha & Satpura | 7-Day Safari With Walking Safaris',
    description:
      'A 7-day private safari pairing Kanha’s sal meadows with Satpura, the one central Indian reserve where you can also walk, canoe and track on foot. Jabalpur to Bhopal.',
    dek: 'Kanha’s open maidans, then Satpura — the only reserve in central India where you can leave the jeep and walk, canoe the Denwa, or track on foot.',
    lede: 'Most safari itineraries are a sequence of jeep drives. This one is not. Kanha comes first, for the scale and the grassland maidans and the hard-ground barasingha. Then Satpura, reached by boat across the Denwa backwaters, where the forest department licenses walking safaris and canoeing alongside the drives — which changes what a morning in the forest actually feels like. Seven days, three nights at Kanha and two at Satpura, arriving at Jabalpur and flying out of Bhopal.',
    heroAlt: 'A tigress walking down a forest track with two cubs at her side',
  },

  'tigers-and-temples-bandhavgarh-panna-khajuraho': {
    title: 'Tigers & Temples | 7-Day Bandhavgarh, Panna & Khajuraho',
    description:
      'A 7-day private safari through Bandhavgarh and Panna, finishing at the UNESCO-listed Khajuraho temples — the easiest wildlife and culture pairing in central India.',
    dek: 'Two tiger reserves and one UNESCO World Heritage site on a single road — Bandhavgarh, Panna and the temples at Khajuraho, with no detour to make it work.',
    lede: 'Wildlife and culture usually pull a trip in two directions. Here they do not: Bandhavgarh, Panna and Khajuraho sit on one line, and the temples are twenty minutes from the Panna gate. Three nights at Bandhavgarh for the cliff country and the tiger density, two at Panna for the Ken river gorges and a boat safari, and the Western Group of temples on the final morning before your flight. Jabalpur in, Khajuraho out, and nothing driven twice.',
  },
};

/* ========================================================================== */

export interface CircuitDay {
  /** Zero-padded day number. */
  n: string;
  /** The place the day happens, matching a route stop label. */
  at: string;
  kind: 'safari' | 'transfer';
  title: string;
  text: string;
}

export interface CircuitLeg {
  leg: string;
  photo: Photo;
  alt: string;
  days: CircuitDay[];
}

export interface CircuitPlan {
  circuit: Circuit;
  copy: CircuitCopy;
  parks: CircuitPark[];
  /** Nights at each reserve, by park name. */
  nights: Record<string, number>;
  /** Jeep safaris at each reserve, by park name. */
  safaris: Record<string, number>;
  arrivalNight: boolean;
  startCity: string;
  endCity: string;
  totalNights: number;
  totalDays: number;
  totalSafaris: number;
  /** True where one afternoon is a boat, canoe or walk rather than a jeep drive. */
  softActivities: string[];
  itinerary: CircuitLeg[];
  routeStops: Array<{ n: string; label: string; note: string; lat: number; lng: number }>;
  season: string;
  permitNote: string;
  airports: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** "15 Nights / 16 Days" -> 15 */
const nightsOf = (duration: string) => Number.parseInt(duration, 10);

/** The leading word of "Nagpur → Khajuraho" and the trailing one. */
const routeEnds = (route: string) => {
  const parts = route.split(/\s*(?:→|->|-)\s*/).map((part) => part.trim()).filter(Boolean);
  return { start: parts[0] ?? '', end: parts.at(-1) ?? parts[0] ?? '' };
};

const cityOf = (name: string) => CIRCUIT_CITIES[name];

/** Rule 1-4 above. Returns nights per park name. */
function splitNights(parkNames: string[], parkNights: number): Record<string, number> {
  const count = parkNames.length;
  const base = Math.floor(parkNights / count);
  let remainder = parkNights % count;
  const nights: Record<string, number> = {};
  parkNames.forEach((name) => { nights[name] = base; });
  const priority = parkNames
    .map((name, order) => ({ name, order, weight: PARK_WEIGHT[name] ?? 1 }))
    .sort((a, b) => b.weight - a.weight || a.order - b.order);
  for (const entry of priority) {
    if (remainder <= 0) break;
    nights[entry.name] += 1;
    remainder -= 1;
  }
  return nights;
}

function transferSentence(from: string, to: string, afterSafari: boolean): string {
  const time = transferTime(from, to);
  const drive = time ? `a private road transfer of ${time}` : 'a private road transfer';
  if (afterSafari) return `A morning safari, then ${drive} to ${to}. You check in near the gate named on your permit.`;
  // An afternoon drive is only offered where the road allows it. Five hours or more
  // puts you at the gate too late to report for a shift, so it is not promised.
  const isLongHaul = /\b(five|six|seven|eight)\b/.test(time);
  const opener = `${drive.charAt(0).toUpperCase()}${drive.slice(1)} to a lodge near your permitted gate`;
  return isLongHaul
    ? `${opener}. The evening is a briefing with your naturalist and an early night before the first drive.`
    : `${opener}, followed by an evening briefing with your naturalist. An afternoon drive is added where your permit and arrival time allow.`;
}

export function buildCircuitPlan(circuit: Circuit): CircuitPlan {
  const copy = CIRCUIT_COPY[circuit.slug];
  if (!copy) throw new Error(`No CIRCUIT_COPY entry for "${circuit.slug}"`);

  const parkNames = circuit.parks.filter((name) => CIRCUIT_PARKS[name]);
  const parks = parkNames.map((name) => CIRCUIT_PARKS[name]);
  const { start: startCity, end: endCity } = routeEnds(circuit.route);
  const totalNights = nightsOf(circuit.duration);

  const arrivalNight = totalNights >= 2 * parkNames.length + 2;
  const derived = splitNights(parkNames, totalNights - (arrivalNight ? 1 : 0));
  const nights: Record<string, number> = { ...derived, ...(copy.nights ?? {}) };

  // Rule 5 and 6.
  const safaris: Record<string, number> = {};
  parkNames.forEach((name, i) => {
    const fullDays = Math.max(nights[name] - 1, 0);
    const transfersOut = i < parkNames.length - 1 ? 1 : 0;
    const soft = SOFT_AFTERNOON.has(name) ? fullDays : 0;
    safaris[name] = copy.safaris?.[name] ?? Math.max(2 * fullDays + transfersOut - soft, 0);
  });
  const totalSafaris = parkNames.reduce((sum, name) => sum + safaris[name], 0);

  // --- the day-by-day -------------------------------------------------------
  const legs: CircuitLeg[] = [];
  let day = 0;
  let previous = startCity;

  const arrivalDay: CircuitDay[] = [];
  if (arrivalNight) {
    day += 1;
    arrivalDay.push({
      n: pad(day),
      at: startCity,
      kind: 'transfer',
      title: `Arrive ${startCity}`,
      text: `Met on arrival at ${startCity} and transferred to your hotel. The rest of the day is yours to recover from the flight before the drive on to ${parkNames[0]} in the morning.`,
    });
  }

  parkNames.forEach((name, i) => {
    const park = CIRCUIT_PARKS[name];
    const days: CircuitDay[] = [];
    day += 1;
    days.push({
      n: pad(day),
      at: name,
      kind: 'transfer',
      title: i === 0 && !arrivalNight ? `Arrive ${startCity}, drive to ${name}` : `${previous} → ${name}`,
      text: transferSentence(previous, name, i > 0),
    });
    const fullDays = Math.max(nights[name] - 1, 0);
    for (let d = 0; d < fullDays; d += 1) {
      day += 1;
      days.push({
        n: pad(day),
        at: name,
        kind: 'safari',
        title: `${name} — full day`,
        text: park.dayTexts[d % park.dayTexts.length],
      });
    }
    legs.push({ leg: name, photo: park.photo, alt: park.alt, days });
    previous = name;
  });

  if (arrivalDay.length && legs.length) legs[0].days.unshift(...arrivalDay);

  // The last day is the road out. Where the departure city is a place in its own
  // right — Khajuraho — it is named in the leg heading and gets its own sentence.
  const lastLeg = legs.at(-1)!;
  const lastPark = parkNames.at(-1)!;
  const outTime = transferTime(lastPark, endCity);
  const isMonumentStop = endCity === 'Khajuraho';
  day += 1;
  lastLeg.days.push({
    n: pad(day),
    at: endCity,
    kind: 'transfer',
    title: `${lastPark} → ${endCity}, departure`,
    text: isMonumentStop
      ? `A short morning drive to ${endCity} for the Western Group of temples, then your onward flight home.`
      : `A road transfer of ${outTime || 'a few hours'} to ${endCity} for your onward flight home.`,
  });
  lastLeg.leg = `${lastPark} & ${endCity}`;

  // --- the map --------------------------------------------------------------
  const routeStops: CircuitPlan['routeStops'] = [];
  let stop = 0;
  let nightCursor = arrivalNight ? 1 : 0;
  // The arrival airport is a stop even when nobody sleeps there, so the map shows where
  // the trip starts — except on a loop, where the same city closes the route instead.
  const showStartStop = arrivalNight || startCity !== endCity;
  if (showStartStop) {
    const city = cityOf(startCity);
    stop += 1;
    routeStops.push({
      n: pad(stop),
      label: startCity,
      note: 'Arrival',
      lat: city?.lat ?? 0,
      lng: city?.lng ?? 0,
    });
  }
  parkNames.forEach((name) => {
    const park = CIRCUIT_PARKS[name];
    const from = nightCursor + 1;
    const to = nightCursor + nights[name];
    nightCursor = to;
    stop += 1;
    routeStops.push({
      n: pad(stop),
      label: name,
      note: nights[name] > 1 ? `Nights ${from}–${to}` : `Night ${from}`,
      lat: park.lat,
      lng: park.lng,
    });
  });
  const endCityData = cityOf(endCity);
  stop += 1;
  routeStops.push({
    n: pad(stop),
    label: endCity,
    note: showStartStop ? 'Departure' : 'Arrival & departure',
    lat: endCityData?.lat ?? 0,
    lng: endCityData?.lng ?? 0,
  });

  const states = [...new Set(parks.map((park) => park.state))];
  const season = SEASON_BY_STATE[states[0]] ?? 'October to June';
  const permitNote = PERMIT_NOTE_BY_STATE[states[0]] ?? 'Permits are booked as early as the state portal allows';
  const inCode = cityOf(startCity)?.airport;
  const outCode = cityOf(endCity)?.airport;
  const airports =
    startCity === endCity
      ? `${startCity}${inCode ? ` (${inCode})` : ''} in and out`
      : `${startCity}${inCode ? ` (${inCode})` : ''} in, ${endCity}${outCode ? ` (${outCode})` : ''} out — no backtracking`;

  return {
    circuit,
    copy,
    parks,
    nights,
    safaris,
    arrivalNight,
    startCity,
    endCity,
    totalNights,
    totalDays: totalNights + 1,
    totalSafaris,
    softActivities: parkNames.filter((name) => SOFT_AFTERNOON.has(name) && nights[name] > 1),
    itinerary: legs,
    routeStops,
    season,
    permitNote,
    airports,
  };
}

/* --- shared phrasing, so a count is only ever written one way ------------- */

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four', 'twenty-five'];

/** 5 -> "five". Falls back to the digits past the table. */
export const numberWord = (n: number) => WORDS[n] ?? String(n);

/** ["A","B","C"] -> "A, B and C" */
export const listPhrase = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

/** Groups parks that share a count: "five each at Tadoba and Pench, one at Panna". */
function groupByCount(
  parkNames: string[],
  counts: Record<string, number>,
  one: (count: number, name: string) => string,
  many: (count: number, names: string) => string
): string {
  const groups = new Map<number, string[]>();
  parkNames.forEach((name) => {
    groups.set(counts[name], [...(groups.get(counts[name]) ?? []), name]);
  });
  return [...groups.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([count, names]) => (names.length > 1 ? many(count, listPhrase(names)) : one(count, names[0])))
    .join(', ');
}

export const safariBreakdown = (plan: CircuitPlan) =>
  groupByCount(
    plan.parks.map((park) => park.name),
    plan.safaris,
    (count, name) => `${numberWord(count)} at ${name}`,
    (count, names) => `${numberWord(count)} each at ${names}`
  );

export const nightBreakdown = (plan: CircuitPlan) =>
  groupByCount(
    plan.parks.map((park) => park.name),
    plan.nights,
    (count, name) => `${numberWord(count)} ${count === 1 ? 'night' : 'nights'} at ${name}`,
    (count, names) => `${numberWord(count)} nights each at ${names}`
  );

export const circuitBySlug = (slug: string): Circuit => {
  const found = circuits.find((circuit) => circuit.slug === slug);
  if (!found) throw new Error(`No circuit with slug "${slug}"`);
  return found;
};

/** The company's standard cancellation policy, the same one every tour page carries. */
export const refundBands = [
  ['120 days or more before departure', '100% refund'],
  ['60 to 120 days before departure', '75% refund'],
  ['45 to 60 days before departure', '50% refund'],
  ['30 to 45 days before departure', '25% refund'],
  ['Under 30 days, or no-show', 'No refund'],
];

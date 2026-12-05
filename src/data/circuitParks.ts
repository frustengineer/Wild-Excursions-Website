import type { Photo } from './r2Images';
import legTadoba from '../../home_images/bengal-tiger-wildlife-35.webp';
import legPench from '../../tour_jungle/pench_tour_hero-v2.webp';
import legKanha from '../../tour_jungle/kanha.webp';
import legBandhavgarh from '../../home_images/bengal-tiger-wildlife-24.webp';
import legPanna from '../../tour_jungle/panna.webp';
import legUmred from '../../tour_jungle/umred.webp';
import legNagzira from '../../tour_jungle/nagzira.webp';
import legTipeshwar from '../../tour_jungle/tipeshwar.webp';
import legBor from '../../tour_jungle/bor.webp';
import legSanjayDubri from '../../tour_jungle/sanjar-dubri.webp';
import legSatpura from '../../tour_jungle/satpura.webp';
import legCorbett from '../../tour_jungle/jim_corbett.webp';
import legRajaji from '../../tour_jungle/rajaji.webp';
import legDudhwa from '../../tour_jungle/dudhwa.webp';
import legPilibhit from '../../tour_jungle/pilibhit.webp';

/**
 * The park library behind every circuit detail page.
 *
 * One entry per reserve, keyed by the short name used in `circuits.ts` -> `parks[]`.
 * Zone, gate and gateway facts for Tadoba, Pench, Kanha and Bandhavgarh come from the
 * site's own researched park data (safariBookingPages.ts, encyclopedia.ts) so the circuit
 * pages cannot drift from the park pages. The rest were researched against the relevant
 * forest-department material plus at least one independent source, and are deliberately
 * kept at the level the sources agree on: named gates and ranges rather than per-gate
 * kilometre figures, which disagree between sources and change with the road.
 *
 * `extra` is the one practical caveat a traveller needs. `highlight` is the overview
 * bullet the page builds from. `dayTexts` are the full-day safari paragraphs, used in
 * order and then cycled, so a three-night stay never repeats the same sentence twice.
 */
export interface CircuitPark {
  /** Matches the string used in circuits.ts parks[]. */
  name: string;
  full: string;
  state: string;
  /** '' where the site has no park page yet. */
  href: string;
  /** Approximate park centroid, not a gate pin-point: the permit decides the gate. */
  lat: number;
  lng: number;
  /** A local import or an R2 object: see src/data/r2Images.ts. */
  photo: Photo;
  alt: string;
  lead: string;
  facts: Array<[string, string]>;
  extra: string;
  highlight: { lead: string; text: string };
  /** Copy for a full day of two drives. Cycled when a stay runs longer than the list. */
  dayTexts: string[];
  /** One line naming what the reserve is for, used in the inclusions and FAQ copy. */
  knownFor: string;
}

export const CIRCUIT_PARKS: Record<string, CircuitPark> = {
  Tadoba: {
    name: 'Tadoba',
    full: 'Tadoba Andhari Tiger Reserve',
    state: 'Maharashtra',
    href: '/tadoba-national-park/',
    lat: 20.25,
    lng: 79.4,
    photo: legTadoba,
    alt: 'A tiger moving through dry golden grassland in Tadoba',
    lead: 'Tadoba Andhari is Maharashtra’s oldest national park. Dry deciduous teak and bamboo surround a chain of lakes and waterholes, and that water is what makes Tadoba the most dependable reserve in central India for sightings in daylight rather than at dawn alone.',
    facts: [
      ['Landscape', 'Dry deciduous teak and bamboo around lakes and perennial waterholes'],
      ['Entry clusters', 'Moharli, Kolara, Navegaon, and Pangdi & Zari — each with its own core and buffer gates'],
      ['Gateway', 'Nagpur, roughly a three-hour road transfer'],
      ['Also resident', 'Leopard, sloth bear, dhole and gaur'],
    ],
    extra: 'Your permit names a specific gate and shift, so the stay is chosen only once the reporting gate is confirmed.',
    highlight: {
      lead: 'Tadoba’s lakes and waterholes',
      text: 'Maharashtra’s oldest park, and the one where water holds animals in the open — the most dependable reserve on any central India route for a daylight sighting.',
    },
    dayTexts: [
      'Morning and afternoon safaris. Tadoba’s lakes and perennial waterholes hold animals in the open, which is what makes it the most dependable reserve in the region.',
      'Two more drives, through different entry clusters where permits allow, to work the changing light and movement across the reserve.',
      'A third full day, with time to settle on one tigress’s range rather than covering ground — usually how the best photography happens here.',
    ],
    knownFor: 'lakeside sightings in open daylight',
  },
  Pench: {
    name: 'Pench',
    full: 'Pench Tiger Reserve',
    state: 'Madhya Pradesh',
    href: '/pench-national-park/',
    lat: 21.7,
    lng: 79.3,
    photo: legPench,
    alt: 'A melanistic leopard moving through green undergrowth in Pench',
    lead: 'Pench straddles the Madhya Pradesh–Maharashtra border along the river that gives it its name. Teak forest opens into meadows and river edges, and it is the country Kipling drew on for The Jungle Book — one reason it reads so well through a camera.',
    facts: [
      ['Landscape', 'Teak forest, open meadows and the Pench river and its reservoir'],
      ['Gates', 'Turia, Karmajhiri and Jamtara on the MP side; Sillari, Khursapar and Kolitmara among the Maharashtra gates'],
      ['Gateway', 'Nagpur, about two and a half hours by road'],
      ['Known for', 'Notably high ungulate abundance, and some of the best birdlife in central India'],
    ],
    extra: 'Core zones close through the monsoon, though selected Maharashtra buffer routes can stay open.',
    highlight: {
      lead: 'The forest behind The Jungle Book',
      text: 'Pench is the landscape Kipling drew on: teak and bamboo along a river, with the highest prey density and the best birding of the central Indian reserves.',
    },
    dayTexts: [
      'Morning and afternoon safaris through teak forest and the meadows along the Pench river — the strongest reserve in this landscape for birds and for photography.',
      'Two further drives, with time to concentrate on a resident tigress’s range or a leopard-heavy sector depending on what has been reported that week.',
      'A third full day across the Turia and Karmajhiri side, where the river edges draw animals through the middle of the morning.',
    ],
    knownFor: 'river-edge meadows and exceptional birdlife',
  },
  Kanha: {
    name: 'Kanha',
    full: 'Kanha Tiger Reserve',
    state: 'Madhya Pradesh',
    href: '/kanha-jungle-safari-booking/',
    lat: 22.33,
    lng: 80.63,
    photo: legKanha,
    alt: 'A barasingha stag standing in misty sal forest in Kanha',
    lead: 'Kanha is the largest reserve in central India and the one that feels least enclosed. Vast sal forest opens into the grassland maidans that make its reputation, and it is the last stronghold of the hard-ground barasingha, a swamp deer found nowhere else on earth.',
    facts: [
      ['Landscape', 'Sal forest, bamboo and the open grassland meadows Kanha is known for'],
      ['Core zones', 'Kanha, Kisli, Mukki and Sarhi, each with zone-specific permits'],
      ['Buffer areas', 'Khatia, Khapa and Sijhora, which add route options across several drives'],
      ['Gateway', 'Jabalpur, about four hours by road'],
    ],
    extra: 'Scale rewards patience here: your naturalist plans zones around where the week’s activity has been.',
    highlight: {
      lead: 'Kanha’s open sal meadows',
      text: 'The largest reserve in central India, and the only place left holding the hard-ground barasingha — grazing the same maidans as the tiger.',
    },
    dayTexts: [
      'Morning and afternoon safaris across sal forest and the open maidans — tiger country that also holds the hard-ground barasingha, found nowhere else.',
      'Two more drives. Kanha rewards patience and scale, so zones are planned around where the week’s activity has actually been.',
      'A third full day, mixing a core zone with a buffer route so the drives cover genuinely different country rather than the same loop twice.',
    ],
    knownFor: 'grassland maidans and the hard-ground barasingha',
  },
  Bandhavgarh: {
    name: 'Bandhavgarh',
    full: 'Bandhavgarh Tiger Reserve',
    state: 'Madhya Pradesh',
    href: '/bandhavgarh-jungle-safari-booking/',
    lat: 23.7,
    lng: 81.02,
    photo: legBandhavgarh,
    alt: 'A tiger standing on a rocky slope in green forest in Bandhavgarh',
    lead: 'Bandhavgarh is the most compact of the central Indian reserves and among the densest tiger habitat anywhere in India. Sandstone cliffs and ravines rise to a thousand-year-old hill fort, and the short distances mean a single drive can cross several very different kinds of country.',
    facts: [
      ['Landscape', 'Sandstone cliffs, ravines and sal valleys below the Bandhavgarh fort'],
      ['Core zones', 'Tala, Magadhi and Khitauli, each a separate permit'],
      ['Buffer zones', 'Dhamokhar, Johila and Panpatha, usually with lighter vehicle pressure'],
      ['Gateway', 'Jabalpur by road, or the Umaria railhead'],
    ],
    extra: 'Tala is the famous name, but tiger ranges cross zone boundaries — a balanced permit mix beats chasing one zone.',
    highlight: {
      lead: 'Bandhavgarh’s fort country',
      text: 'Sandstone cliffs, ravines and a thousand-year-old hill fort above one of the densest tiger populations anywhere in India.',
    },
    dayTexts: [
      'Morning and afternoon safaris, with permits mixed across Tala, Magadhi and Khitauli as availability allows rather than chasing one zone.',
      'Two further drives, with the option of a buffer route at Dhamokhar, Johila or Panpatha where it improves the schedule.',
      'A third full day. Bandhavgarh is small enough that an extra day is usually spent going back to a sighting rather than looking for a new one.',
    ],
    knownFor: 'cliff and fort country over very dense tiger habitat',
  },
  Panna: {
    name: 'Panna',
    full: 'Panna Tiger Reserve',
    state: 'Madhya Pradesh',
    href: '',
    lat: 24.72,
    lng: 80.02,
    photo: legPanna,
    alt: 'A tiger sitting in a green forest glade in Panna',
    lead: 'Panna is central India’s most unusual conservation story. The reserve had lost effectively all of its tigers by 2009; a reintroduction programme rebuilt the population past fifty within about a decade, and UNESCO added Panna to its biosphere reserve network in 2020. The Ken river cuts gorges through plateau country that looks like nowhere else in the region.',
    facts: [
      ['Landscape', 'Ken river gorges, open plateau and dry deciduous forest'],
      ['Gates', 'Madla and Hinauta, the two entries named by the Madhya Pradesh forest department'],
      ['Gateway', 'Khajuraho, under an hour from the Madla side'],
      ['On the water', 'Boat rides on the Ken are offered subject to season, water level and current rules'],
    ],
    extra: 'The Khajuraho temples sit close enough to add on the morning of your departure.',
    highlight: {
      lead: 'Panna and the Ken river',
      text: 'Gorge country, and a reserve rebuilt from zero tigers in 2009 to a UNESCO biosphere listing in 2020 — with a boat safari that adds gharial and river birds to the list.',
    },
    dayTexts: [
      'A morning jeep safari in Panna, and in the afternoon a boat ride on the Ken river — offered subject to season, water level and current rules — for gharial, marsh crocodile and river birds.',
      'Two more drives through the plateau and the gorge edges, which hold a different cast of animals from the forest floor below.',
      'A third full day, with time for the Pandav falls and the Ken gorge viewpoints between drives.',
    ],
    knownFor: 'river gorges and a reintroduced tiger population',
  },
  'Umred Karhandla': {
    name: 'Umred Karhandla',
    full: 'Umred Pauni Karhandla Wildlife Sanctuary',
    state: 'Maharashtra',
    href: '',
    lat: 20.86,
    lng: 79.42,
    photo: legUmred,
    alt: 'A tiger walking a quiet forest track in Umred Karhandla',
    lead: 'Umred Karhandla is the closest tiger forest to Nagpur and the quietest on the Maharashtra circuit. Notified in 2013 over roughly 189 square kilometres, it is small, lightly visited and good at close sightings — the sanctuary that made the tiger Jai a household name in Maharashtra.',
    facts: [
      ['Landscape', 'Dry deciduous forest and bamboo along the Wainganga backwaters'],
      ['Area', 'About 189 sq km, notified in 2013'],
      ['Gates', 'Karhandla is the main entry; Gothangaon, Pullar and Pauni are the others'],
      ['Gateway', 'Nagpur, well under two hours by road'],
    ],
    extra: 'Gate closures here are not uniform — Karhandla and Gothangaon are usually shut on Mondays and Pauni on Tuesdays — so the drives are planned around the day of the week.',
    highlight: {
      lead: 'Umred Karhandla, closest to Nagpur',
      text: 'A small, lightly visited sanctuary under two hours from Nagpur, where vehicle numbers are low and sightings tend to be close.',
    },
    dayTexts: [
      'Morning and afternoon safaris. Vehicle numbers are low here, so a sighting is rarely shared with a line of jeeps.',
      'Two more drives, working the backwater edges and the bamboo where the resident tigers move between water sources.',
    ],
    knownFor: 'low vehicle pressure and close sightings',
  },
  Nagzira: {
    name: 'Nagzira',
    full: 'Nawegaon–Nagzira Tiger Reserve',
    state: 'Maharashtra',
    href: '',
    lat: 21.29,
    lng: 79.98,
    photo: legNagzira,
    alt: 'A forest lake fringed with trees in Nagzira',
    lead: 'Nagzira is the old-fashioned one: dense, hilly forest around a set of forest lakes, with far fewer vehicles than Tadoba and a reputation among Maharashtra naturalists rather than among tour brochures. It forms one half of the Nawegaon–Nagzira Tiger Reserve.',
    facts: [
      ['Landscape', 'Hilly southern dry deciduous forest around forest lakes and tanks'],
      ['Gates', 'Pitezari is the main entry; Chorkhamara, Mangezari and Umarzari are among the others'],
      ['Gateway', 'Nagpur, roughly three hours east; Gondia is the nearer railhead'],
      ['Also resident', 'Leopard, sloth bear, gaur, wild dog and a strong list of resident birds'],
    ],
    extra: 'The reserve has been adding gates, so the entry named on your permit may not be the one the maps show — the stay is fixed after the permit.',
    highlight: {
      lead: 'Nagzira’s forest lakes',
      text: 'Dense hill forest around a chain of lakes, with a fraction of Tadoba’s traffic — the reserve Maharashtra naturalists go to on their own time.',
    },
    dayTexts: [
      'Morning and afternoon safaris around the lakes and the hill tracks, with birding that holds up through the quiet middle of the day.',
      'Two more drives. Nagzira is dense, so the sightings come at the water and on the open track rather than deep in the forest.',
    ],
    knownFor: 'quiet, lake-studded forest with very little traffic',
  },
  Tipeshwar: {
    name: 'Tipeshwar',
    full: 'Tipeshwar Wildlife Sanctuary',
    state: 'Maharashtra',
    href: '',
    lat: 19.93,
    lng: 78.42,
    photo: legTipeshwar,
    alt: 'A tigress with a cub on a dusty track in Tipeshwar',
    lead: 'Tipeshwar sits in Yavatmal district, south of the main Vidarbha circuit, and has become one of the most reliable small sanctuaries in Maharashtra for open-country tiger sightings. It is the forest the tiger known as Walker left in 2019, crossing roughly 1,300 kilometres before settling — the longest dispersal ever recorded for an Indian tiger.',
    facts: [
      ['Landscape', 'Undulating dry deciduous forest with open grass patches and few vehicles'],
      ['Gates', 'Sunna and Mathani are the main entries, with Kodori on the western boundary'],
      ['Gateway', 'Nagpur, about three and a half hours; Hyderabad is a comparable drive from the south'],
      ['Known for', 'Open sightings of a small, closely watched tiger population'],
    ],
    extra: 'Sources disagree on how many gates are selling permits in a given season, so the reporting gate is confirmed with the Maharashtra forest department before the lodge is booked.',
    highlight: {
      lead: 'Tipeshwar’s open country',
      text: 'A small Yavatmal sanctuary with open grass patches, almost no traffic and a tiger population watched closely enough that your guide knows the individuals.',
    },
    dayTexts: [
      'Morning and afternoon safaris. The open patches here mean a sighting is often in full view rather than through bamboo.',
      'Two more drives across the Sunna and Mathani sides, which are different enough in character to be worth splitting between.',
    ],
    knownFor: 'open-country sightings in a small, closely watched sanctuary',
  },
  Bor: {
    name: 'Bor',
    full: 'Bor Tiger Reserve',
    state: 'Maharashtra',
    href: '',
    lat: 21.05,
    lng: 78.72,
    photo: legBor,
    alt: 'A tiger at the edge of a reservoir in Bor',
    lead: 'Bor is India’s smallest tiger reserve — roughly 138 square kilometres of core around the Bor dam — and the nearest to Nagpur after Umred. Its size is the point: a single morning can cover most of the tourism area, and the reservoir keeps animals moving to water.',
    facts: [
      ['Landscape', 'Dry deciduous forest and teak around the Bor reservoir'],
      ['Area', 'About 138 sq km of core, among the smallest tiger reserves in India'],
      ['Gates', 'Bordharan and Adegaon, with daily vehicle caps at both'],
      ['Gateway', 'Nagpur, about two hours by road via Wardha'],
    ],
    extra: 'Daily vehicle numbers are capped low at both gates, so permits here are booked as early as the Maharashtra portal allows.',
    highlight: {
      lead: 'Bor, the smallest reserve',
      text: 'India’s smallest tiger reserve, built around a reservoir — small enough to read properly in two days, and capped low enough to stay quiet.',
    },
    dayTexts: [
      'Morning and afternoon safaris around the reservoir and the teak slopes behind it, where the daily vehicle cap keeps the drives uncrowded.',
      'Two more drives, split between the Bordharan and Adegaon sides for a different line through the same compact reserve.',
    ],
    knownFor: 'a compact reservoir reserve with capped vehicle numbers',
  },
  'Sanjay Dubri': {
    name: 'Sanjay Dubri',
    full: 'Sanjay–Dubri Tiger Reserve',
    state: 'Madhya Pradesh',
    href: '',
    lat: 24.1,
    lng: 81.85,
    photo: legSanjayDubri,
    alt: 'Sal forest and open ground in Sanjay Dubri',
    lead: 'Sanjay–Dubri is the least-visited tiger reserve in Madhya Pradesh and the one that most resembles what Bandhavgarh looked like before the crowds. Large tracts of sal and mixed forest in Sidhi and Singrauli districts, with a handful of tourism zones and barely any other vehicles.',
    facts: [
      ['Landscape', 'Extensive sal and mixed deciduous forest on the Baghelkhand plateau'],
      ['Tourism zones', 'Koilari, Dubari, Giddha, Bastua and Machmahua, per the state forest brochure'],
      ['Entry gates', 'Badkadol for the Dubari zone and Karwahi for Giddha, with Koilari gated separately'],
      ['Open season', '1 October to 30 June, as published by the Madhya Pradesh forest department'],
    ],
    extra: 'This is a wild-forest reserve rather than a sighting-machine: it is added to a circuit for the quiet and the scale, not for a guaranteed tiger.',
    highlight: {
      lead: 'Sanjay–Dubri, almost empty',
      text: 'The least-visited reserve in Madhya Pradesh: big sal forest, five tourism zones and, most mornings, no other jeep in sight.',
    },
    dayTexts: [
      'Morning and afternoon safaris through the Dubari and Giddha zones — big forest, long drives and almost no other vehicles.',
      'Two more drives, with the Koilari side added where permits allow for a different kind of country.',
    ],
    knownFor: 'scale and solitude rather than guaranteed sightings',
  },
  Satpura: {
    name: 'Satpura',
    full: 'Satpura Tiger Reserve',
    state: 'Madhya Pradesh',
    href: '',
    lat: 22.5,
    lng: 78.4,
    photo: legSatpura,
    alt: 'The Denwa river below the forested hills of Satpura',
    lead: 'Satpura is the reserve where you get out of the jeep. Reached by boat across the Denwa backwaters, it is the one central Indian park that permits walking safaris and canoeing alongside the drives — which makes it the best place in the region for the forest itself rather than for a tiger count.',
    facts: [
      ['Landscape', 'Steep Satpura hills, ravines and the Denwa river backwaters'],
      ['Main gate', 'Madhai, the entry all the core activities run from'],
      ['On foot and on water', 'Walking safaris with a trained naturalist and forest guide, plus boat and canoe time on the Denwa'],
      ['Gateway', 'Bhopal, about four hours; Pipariya is the nearest railhead'],
    ],
    extra: 'Walking and canoe activities depend on the season, the water level and current forest-department rules, and core evening drives are closed on Wednesdays.',
    highlight: {
      lead: 'Satpura on foot and by canoe',
      text: 'The one central Indian reserve that lets you walk: guided walking safaris and canoe time on the Denwa alongside the jeep drives.',
    },
    dayTexts: [
      'A jeep safari in the morning, and in the afternoon a walking safari or canoe stretch on the Denwa — the activities Satpura is uniquely licensed for.',
      'Two more outings, chosen with your naturalist from the drive, the walk, the boat and the canoe depending on water level and season.',
    ],
    knownFor: 'walking safaris, canoeing and the Denwa backwaters',
  },
  'Jim Corbett': {
    name: 'Jim Corbett',
    full: 'Corbett Tiger Reserve',
    state: 'Uttarakhand',
    href: '',
    lat: 29.53,
    lng: 78.95,
    photo: legCorbett,
    alt: 'Grassland and sal forest in the Dhikala zone of Corbett',
    lead: 'Corbett is India’s oldest national park, established in 1936, and the reserve that gave Project Tiger its first ground. The Ramganga river runs through sal forest and the Dhikala grasslands in a valley below the Himalayan foothills — country that looks nothing like the central Indian reserves.',
    facts: [
      ['Landscape', 'Sal forest, riverine grassland and the Ramganga reservoir under the foothills'],
      ['Zones', 'Dhikala, Bijrani, Jhirna, Dhela, Durga Devi, Garjia and the Sitabani buffer'],
      ['Gateway', 'Ramnagar, about six hours from Delhi by road'],
      ['Also resident', 'Asian elephant, leopard, gharial, mahseer and over 600 recorded bird species'],
    ],
    extra: 'Dhikala is the zone everyone wants and the hardest to get: it is day-permit limited and the forest rest houses inside book out months ahead.',
    highlight: {
      lead: 'Corbett’s Ramganga valley',
      text: 'India’s oldest national park: sal forest, riverine grassland and elephant herds in a valley under the Himalayan foothills.',
    },
    dayTexts: [
      'Morning and afternoon safaris. Zones are fixed by the permit here, so the pair is planned to cover both grassland and river forest.',
      'Two more drives, with a Sitabani or Durga Devi route added where it gives you birding and elephants away from the main gates.',
    ],
    knownFor: 'riverine grassland, elephants and India’s oldest park',
  },
  Rajaji: {
    name: 'Rajaji',
    full: 'Rajaji Tiger Reserve',
    state: 'Uttarakhand',
    href: '',
    lat: 30.03,
    lng: 78.22,
    photo: legRajaji,
    alt: 'Elephants in the sal forest of Rajaji',
    lead: 'Rajaji runs along the Shivalik foothills either side of the Ganga as it leaves the mountains, notified as a tiger reserve in 2015. It is first and foremost elephant country — the western end of the Terai elephant range — and it is quiet enough that a morning here feels private after Corbett.',
    facts: [
      ['Landscape', 'Shivalik sal forest, seasonal riverbeds and the Ganga corridor'],
      ['Ranges', 'Chilla and Rawasan east of the Ganga; Motichur and Dholkhand to the west'],
      ['Gateway', 'Haridwar for the Chilla side; Dehradun is about an hour from the western gates'],
      ['Known for', 'Asian elephant herds, plus leopard, sambar, goral and a growing tiger population'],
    ],
    extra: 'The reserve is cut in two by the Ganga, so a zone on the far bank is a long road loop rather than a short hop — it is chosen, not combined.',
    highlight: {
      lead: 'Rajaji’s elephant country',
      text: 'Shivalik sal forest along the Ganga corridor: elephant herds, very few vehicles and a tiger population that has been climbing since the 2015 notification.',
    },
    dayTexts: [
      'Morning and afternoon safaris in the range your permit names, through sal forest and dry riverbed — elephants first, with leopard and tiger the bonus.',
      'Two more drives, with time on the Ganga-side tracks where the elephant herds come down to water.',
    ],
    knownFor: 'elephant herds in the Shivalik foothills',
  },
  Dudhwa: {
    name: 'Dudhwa',
    full: 'Dudhwa Tiger Reserve',
    state: 'Uttar Pradesh',
    href: '',
    lat: 28.5,
    lng: 80.68,
    photo: legDudhwa,
    alt: 'Tall grassland and sal forest in Dudhwa',
    lead: 'Dudhwa is the Terai as it used to be: tall wet grassland and sal forest along the Nepal border, with swamp deer in the hundreds and a small reintroduced population of one-horned rhino. It is the least commercial of India’s major tiger reserves and the hardest to reach, which is most of its appeal.',
    facts: [
      ['Landscape', 'Terai tall grassland, swamp and moist sal forest on the Nepal border'],
      ['Zones', 'Dudhwa, Sathiana and the Salukhapur rhino area, with Kishanpur and Katarniaghat as separate blocks'],
      ['Gateway', 'Lucknow, around 225 to 240 km by road; Palia Kalan is the nearest town'],
      ['Known for', 'Swamp deer, reintroduced one-horned rhino, hispid hare and Bengal florican'],
    ],
    extra: 'Tigers here are in tall grass for much of the season, so Dudhwa is planned for the Terai as a whole rather than for one animal.',
    highlight: {
      lead: 'Dudhwa’s Terai grassland',
      text: 'Tall wet grassland and sal on the Nepal border, with swamp deer in the hundreds and India’s smallest reintroduced rhino population.',
    },
    dayTexts: [
      'Morning and afternoon safaris through the Dudhwa and Sathiana grassland, with the Salukhapur rhino area where the permit allows.',
      'Two more drives, the first of them early enough to be in the grassland while the mist is still on it.',
    ],
    knownFor: 'Terai grassland, swamp deer and reintroduced rhino',
  },
  Kishanpur: {
    name: 'Kishanpur',
    full: 'Kishanpur Wildlife Sanctuary',
    state: 'Uttar Pradesh',
    href: '',
    lat: 28.37,
    lng: 80.47,
    photo: legDudhwa,
    alt: 'Swamp deer at the edge of Jhadi Tal in Kishanpur',
    lead: 'Kishanpur is the block of Dudhwa Tiger Reserve that most people actually come for. The lake at Jhadi Tal draws the largest concentration of swamp deer anywhere in India — several hundred at a time in a good season — and the tiger density around the Sharada beat is the best in the reserve.',
    facts: [
      ['Landscape', 'Sal forest, wet grassland and the Jhadi Tal lake, along the Sharada river'],
      ['Part of', 'Dudhwa Tiger Reserve, with Dudhwa and Katarniaghat the other two blocks'],
      ['Highlight', 'Jhadi Tal, where barasingha herds can run into the hundreds'],
      ['Gateway', 'Lucknow by road, with Bhira the nearest town to the gate'],
    ],
    extra: 'Jhadi Tal is a water body, so what you see there turns on the season — the herds are at their most concentrated as the grassland dries.',
    highlight: {
      lead: 'Jhadi Tal and the barasingha',
      text: 'The best of the Dudhwa blocks: a lake that draws India’s largest swamp deer concentration, and the reserve’s strongest tiger density around it.',
    },
    dayTexts: [
      'Morning and afternoon safaris, both built around Jhadi Tal and the Sharada beat where the swamp deer and the tigers overlap.',
      'Two more drives, with the early morning kept for the lake edge before the herds move off into cover.',
    ],
    knownFor: 'Jhadi Tal and India’s largest swamp deer herds',
  },
  Pilibhit: {
    name: 'Pilibhit',
    full: 'Pilibhit Tiger Reserve',
    state: 'Uttar Pradesh',
    href: '',
    lat: 28.8,
    lng: 80.0,
    photo: legPilibhit,
    alt: 'Sal forest and canal-side track in Pilibhit',
    lead: 'Pilibhit is the conservation success story of the Terai. Notified in 2014, it won the first global TX2 award in 2020 after its tiger count rose from 25 in 2014 to 65 in 2018 — and it still sees a fraction of the visitors that figure would suggest.',
    facts: [
      ['Landscape', 'Narrow belt of sal forest, plantation and tall grass along the Sharada canal'],
      ['Area', 'About 730 sq km, with roughly 602 sq km of core'],
      ['Ranges and gates', 'Mahof, Barahi, Mala and Dioria along the southern boundary; Mahof is the usual entry'],
      ['Recognition', 'First winner of the global TX2 award, 2020, for doubling its tiger population'],
    ],
    extra: 'The reserve is long and thin, so drives follow the canal and the forest edge rather than looping — it reads differently from a block reserve.',
    highlight: {
      lead: 'Pilibhit, the TX2 winner',
      text: 'The Terai reserve that more than doubled its tigers between 2014 and 2018 and won the first global TX2 award for it — still barely visited.',
    },
    dayTexts: [
      'Morning and afternoon safaris along the canal and the forest edge out of Mahof, where the reserve’s narrow shape concentrates movement.',
      'Two more drives, with the Barahi or Mala side added where the permit allows for a different stretch of the belt.',
    ],
    knownFor: 'a doubled tiger population and almost no visitors',
  },
};

/**
 * Towns that are stops on a route without being reserves: arrival cities, departure
 * airports and Khajuraho, which is a monument stop at the end of two circuits.
 */
export const CIRCUIT_CITIES: Record<string, { lat: number; lng: number; state: string; airport: string }> = {
  Nagpur: { lat: 21.1458, lng: 79.0882, state: 'Maharashtra', airport: 'NAG' },
  Jabalpur: { lat: 23.1815, lng: 79.9864, state: 'Madhya Pradesh', airport: 'JLR' },
  Khajuraho: { lat: 24.85, lng: 79.93, state: 'Madhya Pradesh', airport: 'HJR' },
  Bhopal: { lat: 23.2599, lng: 77.4126, state: 'Madhya Pradesh', airport: 'BHO' },
  Delhi: { lat: 28.6139, lng: 77.209, state: 'Delhi', airport: 'DEL' },
  Dehradun: { lat: 30.3165, lng: 78.0322, state: 'Uttarakhand', airport: 'DED' },
  Lucknow: { lat: 26.8467, lng: 80.9462, state: 'Uttar Pradesh', airport: 'LKO' },
};

/**
 * Road transfer times, keyed "From->To". Drive times rather than distances, because the
 * drive is what a traveller plans around. Where a pair is missing the page says "a private
 * road transfer" with no figure rather than inventing one.
 */
export const CIRCUIT_TRANSFERS: Record<string, string> = {
  'Nagpur>Tadoba': 'about three hours',
  'Nagpur>Pench': 'about two and a half hours',
  'Nagpur>Umred Karhandla': 'under two hours',
  'Nagpur>Nagzira': 'about three hours',
  'Nagpur>Tipeshwar': 'about three and a half hours',
  'Nagpur>Bor': 'about two hours',
  'Tadoba>Pench': 'about three to four hours',
  'Tadoba>Nagzira': 'about three hours',
  'Tadoba>Tipeshwar': 'about three hours',
  'Tadoba>Umred Karhandla': 'about two and a half hours',
  'Umred Karhandla>Tadoba': 'about two and a half hours',
  'Umred Karhandla>Pench': 'about three hours',
  'Tipeshwar>Bor': 'about three hours',
  'Tipeshwar>Nagpur': 'about three and a half hours',
  'Bor>Nagpur': 'about two hours',
  'Nagzira>Nagpur': 'about three hours',
  'Pench>Kanha': 'about four to five hours',
  'Pench>Nagpur': 'about two and a half hours',
  'Kanha>Bandhavgarh': 'about five hours',
  'Kanha>Jabalpur': 'about four hours',
  'Kanha>Satpura': 'about seven to eight hours, broken at Jabalpur',
  'Satpura>Bhopal': 'about four hours',
  'Jabalpur>Kanha': 'about four hours',
  'Jabalpur>Bandhavgarh': 'about four hours',
  'Bandhavgarh>Panna': 'about five to six hours',
  'Bandhavgarh>Jabalpur': 'about four hours',
  'Bandhavgarh>Sanjay Dubri': 'about three to four hours',
  'Sanjay Dubri>Jabalpur': 'about five hours',
  'Panna>Khajuraho': 'under an hour',
  'Delhi>Jim Corbett': 'about six hours',
  'Jim Corbett>Rajaji': 'about four to five hours',
  'Rajaji>Dehradun': 'about an hour',
  'Lucknow>Dudhwa': 'about five to six hours',
  'Dudhwa>Kishanpur': 'about an hour and a half',
  'Kishanpur>Pilibhit': 'about two and a half hours',
  'Pilibhit>Lucknow': 'about five hours',
};

export const transferTime = (from: string, to: string): string =>
  CIRCUIT_TRANSFERS[`${from}>${to}`] ?? '';

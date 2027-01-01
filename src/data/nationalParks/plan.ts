/**
 * The practical half of each park guide: this season's news, hours, booking steps and sights nearby.
 * No permit prices here: the owner does not want them shown. Checked December 2026 and January 2027.
 */
import { coreTimings, type TimingRow } from '../tadobaOfficial';
import { mhTimings, mpTimings } from '../penchOfficial';
import { COURT, MH_PORTAL, MP_PORTAL } from './types';

interface Table { caption: string; head: string[]; rows: string[][] }
export interface ParkPlan {
  /** What is new this season. The first line of the section. */
  now: string;
  /** Season, morning, afternoon. */
  hours: [string, string, string][];
  hoursNote: string;
  /** Vehicles allowed in each drive. */
  jeeps?: Table;
  book: [string, string][];
  /** Park rules beside the packing list. */
  rules: string[];
  /** Sights to add to the trip. */
  places: [string, string][];
  /** Answer to "what are the safari timings". */
  timing: string;
  sources: { label: string; href: string }[];
}

const fromRows = (rows: TimingRow[], lead = ''): [string, string, string][] => rows.map((row) => [lead + row.season.replace('–', 'to'), row.morning.replace('–', 'to'), row.evening.replace('–', 'to')]);

const PHONES = 'No phones in the core. The Supreme Court ended their use in the core tourism zones of tiger reserves in November 2025. Bring a camera.';
const STAY_IN = 'Stay in the vehicle, and leave nothing behind but dust.';
const ID_MATCH = 'The name and ID number on the permit must match the original ID you carry.';

/* Madhya Pradesh: one set of rules for every tiger reserve of the state. */
const mpHours: [string, string, string][] = [
  ['October and November', 'About 6:00 am to 11:30 am', 'About 3:00 pm to 6:00 pm'],
  ['December and January', 'About 6:30 am to 11:30 am', 'About 3:00 pm to 6:00 pm'],
  ['February and March', 'About 6:15 am to 11:30 am', 'About 3:30 pm to 6:30 pm'],
  ['April to June', 'About 5:30 am to 11:00 am', 'About 4:00 pm to 7:00 pm'],
];
const mpHoursNote = 'These are the usual hours. They follow the sun, and your permit prints the exact time. Core afternoon drives are closed every Wednesday.';
const mpTiming = (name: string) => `Morning drives in ${name} start at about 5:30 to 6:30 am, depending on the month, and end by about 11:30 am. Afternoon drives run from about 3 or 4 pm until sunset. Core afternoon drives are closed every Wednesday.`;
const mpBook: [string, string][] = [
  ['Choose your zone and dates', 'Each zone has its own permit. Weekends, Christmas, Holi and May go first.'],
  ['Book 120 days ahead', 'New dates open on the state portal at 11 am. Booking closes at 5 pm on the day before the drive.'],
  ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
  ['Pay the guide and Gypsy', 'These are separate from the permit. On our trips we settle them for you.'],
];
const mpRules = [ID_MATCH, PHONES, STAY_IN];
const mpSources = [MP_PORTAL, COURT];
const mpJeeps = (rows: string[][]): Table => ({ caption: 'Vehicles allowed in each drive', head: ['Zone', 'Morning', 'Afternoon'], rows });

/* Maharashtra: one timetable for most reserves. */
const mhHours = fromRows(mhTimings);
const mhBook: [string, string][] = [
  ['Choose your gate and day', 'Gates have different closing days, so the day of the week matters.'],
  ['Book on the state portal', 'Permits are sold online by the Maharashtra forest department. Weekends go first.'],
  ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
  ['Meet your jeep at the gate', 'Be there 30 minutes early. A local guide comes with every jeep.'],
];
const mhMonsoon = { label: 'The Hitavada, May 2026: sanctuaries and buffer zones stay open in the monsoon', href: 'https://www.thehitavada.com/Encyc/2026/5/26/buffer-zones-to-remain-open-for-tourists-during-monsoon.html' };
const mhTiming = (name: string) => `${name} usually follows the state timetable. From November to January drives run from about 6:30 to 10:30 am and 2 to 6 pm. From April to June they run from about 5:30 to 9:30 am and 3 to 7 pm.`;
const mhHoursNote = 'This is the standard timetable of the Maharashtra forest department. Your permit prints the exact time for your gate.';

/* Uttar Pradesh. */
const upHours: [string, string, string][] = [
  ['Winter', '7:00 am to 10:00 am', '3:00 pm to sunset, last entry 4:00 pm'],
  ['Summer', '6:00 am to 9:00 am', '4:30 pm to sunset'],
];
const UP_SEASON = { label: 'Free Press Journal, June 2026: the 2025–26 season in Dudhwa and Pilibhit', href: 'https://www.freepressjournal.in/uttar-pradesh/uttar-pradeshs-dudhwa-pilibhit-tiger-reserves-record-over-133-lakh-tourists-in-2025-26-season' };
const upNow = 'The season in Uttar Pradesh is now longer. The last one ran from 1 November to 30 June, a month more than before.';
const upBook: [string, string][] = [
  ['Pick a month', 'March to May is best for tigers. Winter mornings can be thick with fog.'],
  ['Book the vehicle and stay', 'Both are sold by the state ecotourism board, and there are not many of either.'],
  ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
  ['Arrive the day before', 'The roads are slow. A calm evening is the best start to an early drive.'],
];

export const parkPlans: Record<string, ParkPlan> = {
  tadoba: {
    now: 'The core opened on 1 October 2026 and stays open until 30 June 2027. Phones are no longer allowed inside.',
    hours: fromRows(coreTimings),
    hoursNote: 'Buffer gates also sell a shorter drive around noon. The core is closed on Tuesdays and the buffer on Wednesdays.',
    book: [
      ['Choose core or buffer', 'Six core gates and sixteen buffer gates. We match the gate to your lodge.'],
      ['Book up to 120 days ahead', 'The official portal opens each new date at midnight.'],
      ['Or try tatkal', 'A last set of permits opens at 8 am, three days before the drive.'],
      ['Be at the gate early', 'Bring the original ID on the permit. A name cannot be changed later.'],
    ],
    rules: [ID_MATCH, PHONES, STAY_IN],
    places: [
      ['Tadoba lake', 'The heart of the park, with marsh crocodiles and water birds. You see it on a core drive.'],
      ['Irai reservoir', 'Wide water beside Moharli, lovely at sunset and full of birds in winter.'],
      ['Chandrapur fort and Mahakali temple', 'Old Gond gates and a much-loved temple, easy on the way to the station.'],
      ['Anandwan, Warora', 'The community that Baba Amte built for people with leprosy. Quiet and very moving.'],
    ],
    timing: 'From November to February core drives in Tadoba run from 6:30 to 10:30 am and 2 to 6 pm. In May and June they run from 5:30 to 9:30 am and 3 to 7 pm. October, March and April fall in between.',
    sources: [{ label: 'Tadoba Andhari Tiger Reserve: official safari portal', href: 'https://mytadoba.mahaforest.gov.in/touristhub-wildlifesafaris' }, COURT],
  },
  pench: {
    now: 'Both sides opened on 1 October 2026 and stay open until 30 June 2027. The state portals now forbid phones in the core.',
    hours: [...fromRows(mpTimings, 'Madhya Pradesh, '), ...fromRows(mhTimings, 'Maharashtra, ')],
    hoursNote: 'On the Madhya Pradesh side, afternoon drives are closed on Wednesdays.',
    jeeps: mpJeeps([['Turia', '34', '34'], ['Karmajhiri', '6', '6'], ['Jamtara', '4', '4']]),
    book: [
      ['Choose the state first', 'Madhya Pradesh and Maharashtra sell separate permits. One does not work on the other side.'],
      ...mpBook.slice(1),
    ],
    rules: mpRules,
    places: [
      ['Ramtek', 'A hilltop temple town between Nagpur and Pench, where the poet Kalidasa is remembered.'],
      ['Totladoh reservoir', 'The great blue lake in the middle of the forest, seen from the park roads.'],
      ['Pachdhar', 'A village of potters near Turia. Sit down and try the wheel.'],
      ['Nagpur', 'Our home. Stay for the food, and go to Deekshabhoomi, the great Buddhist stupa.'],
    ],
    timing: 'On the Madhya Pradesh side winter drives run from 6:20 to 11:30 am and 3 to 6 pm. On the Maharashtra side they run from 6:30 to 10:30 am and 2 to 6 pm. Summer drives start at 5:30 am on both sides.',
    sources: mpSources.concat(MH_PORTAL),
  },
  kanha: {
    now: 'Kanha opened on 1 October 2026 and stays open until 30 June 2027. The state portal now forbids phones inside.',
    hours: mpHours,
    hoursNote: mpHoursNote,
    jeeps: mpJeeps([['Kanha', '36', '23'], ['Mukki', '30', '28'], ['Sarhi', '19', '17'], ['Kisli', '15', '10'], ['Phen, buffer', '25', '15']]),
    book: mpBook,
    rules: mpRules,
    places: [
      ['Bamni Dadar', 'The sunset point on the plateau, with the whole forest below you.'],
      ['Kanha museum', 'A small museum inside the park, good for children and for a short rest.'],
      ['Shravan Tal', 'A pond tied to the story of Shravan Kumar from the Ramayana.'],
      ['Bhoramdeo temple', 'Carved stone from about the eleventh century, on the road to Raipur.'],
    ],
    timing: mpTiming('Kanha'),
    sources: mpSources,
  },
  bandhavgarh: {
    now: 'Bandhavgarh opened on 1 October 2026 and stays open until 30 June 2027. The state portal now forbids phones inside.',
    hours: mpHours,
    hoursNote: mpHoursNote,
    jeeps: mpJeeps([['Tala', '28', '27'], ['Magadhi', '26', '25'], ['Khitauli', '21', '20'], ['Dhamokhar, buffer', '20', '20'], ['Johila, buffer', '20', '20'], ['Panpatha, buffer', '20', '20']]),
    book: mpBook,
    rules: mpRules,
    places: [
      ['Shesh Shaiya', 'Vishnu asleep on the serpent, about ten metres long and carved from the rock itself.'],
      ['Bandhavgarh fort', 'The old fort on the hill. Entry depends on the forest department.'],
      ['Badi Gufa', 'The largest of the ancient caves cut by hand into the hills.'],
      ['Tala village', 'Tea stalls, local art and a hundred tiger stories after the morning drive.'],
    ],
    timing: mpTiming('Bandhavgarh'),
    sources: mpSources,
  },
  panna: {
    now: 'Panna opened on 1 October 2026 and stays open until 30 June 2027. The state portal now forbids phones inside.',
    hours: mpHours,
    hoursNote: mpHoursNote,
    jeeps: mpJeeps([['Madla', '37', '26'], ['Hinauta', '9', '6'], ['Akola, buffer', '30', '30'], ['Jhinna, buffer', '10', '10']]),
    book: mpBook,
    rules: mpRules,
    places: [
      ['Khajuraho temples', 'A UNESCO World Heritage site, about 25 kilometres from Madla gate.'],
      ['Pandav Falls', 'A spring-fed fall and pool in a green gorge, just off the main road.'],
      ['Raneh Falls', 'A canyon of pink, red and grey rock on the Ken, beside the gharial sanctuary.'],
      ['Kalinjar and Ajaigarh', 'Two great hill forts, for those who love history and do not mind steps.'],
    ],
    timing: mpTiming('Panna'),
    sources: mpSources,
  },
  satpura: {
    now: 'Satpura opened on 1 October 2026 and stays open until 30 June 2027. The state portal now forbids phones inside.',
    hours: [['October to June', 'About 6:00 am to 11:00 am', 'About 3:00 pm to 6:00 pm']],
    hoursNote: 'The hours move a little with the sun, and your permit prints the exact time. Jeep drives in the core are closed on Wednesday afternoons.',
    book: mpBook,
    rules: [ID_MATCH, PHONES, 'On a walk, stay behind the guard and wear dull colours. Closed shoes are a must.'],
    places: [
      ['Pachmarhi', 'A hill station of waterfalls, caves and cool air, open all year.'],
      ['Bhimbetka', 'Rock shelters with very old paintings, a UNESCO World Heritage site near Bhopal.'],
      ['Denwa backwater', 'The water you cross to enter the park. In winter it is full of ducks.'],
      ['Tawa reservoir', 'Wide water and quiet sunsets on the way to Madhai.'],
    ],
    timing: 'Jeep drives in Satpura run from about 6 to 11 am and from about 3 to 6 pm. Walking safaris usually start early in the morning. Jeep drives in the core are closed on Wednesday afternoons.',
    sources: mpSources,
  },
  'sanjay-dubri': {
    now: 'Sanjay Dubri opened on 1 October 2026 and stays open until 30 June 2027. The state portal now forbids phones inside.',
    hours: mpHours,
    hoursNote: mpHoursNote,
    book: mpBook,
    rules: mpRules,
    places: [
      ['Parsili', 'A calm rest house on the Banas river, close to the forest.'],
      ['Son Gharial Sanctuary', 'River banks where gharials and turtles lie in the winter sun.'],
      ['White tiger safari, Mukundpur', 'The enclosure near Rewa that remembers Mohan, the white cub caught in this region in 1951.'],
      ['Bandhavgarh', 'Two hours away by road, and the natural second half of this trip.'],
    ],
    timing: mpTiming('Sanjay Dubri'),
    sources: mpSources,
  },
  'umred-karhandla': {
    now: 'For the first time, the sanctuaries of Maharashtra were allowed to stay open through the monsoon of 2026. Rain can still close a gate for the day.',
    hours: mhHours,
    hoursNote: mhHoursNote,
    book: mhBook,
    rules: [ID_MATCH, 'Ask us about phones before you go. The rules became stricter in 2025 and 2026.', STAY_IN],
    places: [
      ['Gosekhurd backwaters', 'Wide water near Gothangaon and Pauni, good for birds in winter.'],
      ['Ancient stupas of Pauni', 'Old Buddhist remains in a walled town on the Wainganga.'],
      ['Ambhora', 'A temple where rivers meet, with a long bridge and a fine view.'],
      ['Nagpur', 'Oranges, spicy saoji food and Deekshabhoomi, all before your flight home.'],
    ],
    timing: mhTiming('Umred Karhandla'),
    sources: [MH_PORTAL, mhMonsoon],
  },
  nagzira: {
    now: 'New gates were added from May 2026, among them Murdoli, Madhavzhari and Pangdi. Phones are banned inside.',
    hours: mhHours,
    hoursNote: mhHoursNote,
    book: mhBook,
    rules: [ID_MATCH, PHONES, STAY_IN],
    places: [
      ['Nawegaon lake', 'An old lake ringed by hills, with ducks and storks in winter.'],
      ['Itiadoh dam', 'Calm water, and a Tibetan settlement not far away.'],
      ['Hazra Falls', 'A waterfall near Salekasa, at its best just after the rains.'],
      ['Nagpur', 'Three hours away, and a good place to join Pench or Tadoba to this trip.'],
    ],
    timing: mhTiming('Nagzira'),
    sources: [MH_PORTAL, { label: 'The Hitavada, April 2026: new gates in Nagzira', href: 'https://www.thehitavada.com//Encyc/2026/4/27/nntr-gears-up-for-record-tourists-with-4-new-gateways.html' }, mhMonsoon, COURT],
  },
  tipeshwar: {
    now: 'For the first time, the sanctuaries of Maharashtra were allowed to stay open through the monsoon of 2026. Rain can still close a gate for the day.',
    hours: mhHours,
    hoursNote: mhHoursNote,
    book: mhBook,
    rules: [ID_MATCH, 'Ask us about phones before you go. The rules became stricter in 2025 and 2026.', STAY_IN],
    places: [
      ['Sahastrakund falls', 'A broad fall on the Painganga, strongest after the rains.'],
      ['Unkeshwar', 'Warm springs and an old Shiva temple, a few hours by road.'],
      ['Pandharkawada', 'The nearest town, busy with cotton in winter.'],
      ['Tadoba', 'The natural partner for this trip. We offer both on one circuit.'],
    ],
    timing: mhTiming('Tipeshwar'),
    sources: [MH_PORTAL, mhMonsoon],
  },
  bor: {
    now: 'The core opened on 1 October 2026. In the monsoon of 2026 the state kept its buffer gates open and closed only the cores.',
    hours: mhHours,
    hoursNote: mhHoursNote,
    book: mhBook,
    rules: [ID_MATCH, PHONES, STAY_IN],
    places: [
      ['Sevagram ashram', 'The simple mud house near Wardha where Gandhi lived from 1936.'],
      ['Paunar', 'The riverside ashram of Vinoba Bhave, peaceful and open to visitors.'],
      ['Vishwa Shanti Stupa, Wardha', 'A white stupa with golden figures of the Buddha.'],
      ['Bor dam', 'A short stop for birds and evening light, right beside the gate.'],
    ],
    timing: mhTiming('Bor'),
    sources: [MH_PORTAL, mhMonsoon, COURT],
  },
  'jim-corbett': {
    now: 'All the winter zones are in season. Dhikala, Durgadevi and Sonanadi run from 15 November 2026 to 15 June 2027.',
    hours: [['Winter', 'About 7:00 am to 10:00 am', 'About 2:00 pm to 5:30 pm'], ['Summer', 'About 6:00 am to 9:30 am', 'About 3:00 pm to 6:30 pm']],
    hoursNote: 'These are the usual hours, and they can move by half an hour. Your permit prints the exact time. Report to the gate 30 minutes early.',
    jeeps: {
      caption: 'When each zone is open',
      head: ['Zone', 'Gate', 'Open'],
      rows: [['Dhela and Jhirna', 'Dhela', 'All year, if the roads allow'], ['Bijrani and Garjiya', 'Amdanda for Bijrani', '15 October to 30 June'], ['Dhikala', 'Dhangarhi', '15 November to 15 June'], ['Durgadevi', 'Durgadevi', '15 November to 15 June'], ['Sonanadi and Pakhro', 'Vatanvasa for Sonanadi', '15 November to 15 June']],
    },
    book: [
      ['Choose the zone first', 'The gates are far apart. We pick the lodge after the zone, not before.'],
      ['Book online, early', 'The reserve sells permits only on its own website. Bijrani and Dhikala go first.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Want a night in Dhikala?', 'Tell us months ahead. Rooms in the forest rest house are limited.'],
    ],
    rules: [ID_MATCH, PHONES, STAY_IN],
    places: [
      ['Corbett museum, Kaladhungi', 'The winter home of Jim Corbett, kept simply, as it was.'],
      ['Garjia temple', 'A small temple on a tall rock in the Kosi river.'],
      ['Corbett Falls', 'A short forest walk to a cool pool, near Kaladhungi.'],
      ['Nainital', 'The lake town in the hills, about two hours from Ramnagar.'],
    ],
    timing: 'In winter Corbett drives run from about 7 to 10 am and 2 to 5:30 pm. In summer they run from about 6 to 9:30 am and 3 to 6:30 pm. Your permit prints the exact time.',
    sources: [{ label: 'Corbett Tiger Reserve: official website', href: 'https://corbettgov.org/' }, COURT],
  },
  rajaji: {
    now: 'This season runs from 15 November 2026 to 15 June 2027.',
    hours: [['15 November to 15 June', '6:00 am to 10:00 am', '2:00 pm to 6:00 pm']],
    hoursNote: 'These are the hours on the official website of the reserve. On dark winter mornings drives may start a little later.',
    book: [
      ['Choose the range', 'Chilla for elephants, Motichur for quiet forest, Ranipur for leopards.'],
      ['Book online', 'The reserve sells entry on its own website. Chilla allows about 30 vehicles in each drive.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Stay close to the gate', 'Morning traffic in Haridwar is slow. Sleep on the same side of the river as your gate.'],
    ],
    rules: [ID_MATCH, PHONES, 'Give elephants all the room they want. If the driver stops, sit still.'],
    places: [
      ['Har Ki Pauri, Haridwar', 'The evening aarti on the Ganga, with hundreds of small lamps.'],
      ['Chaurasi Kutiya', 'The old ashram where the Beatles stayed in 1968, now inside the reserve.'],
      ['Rishikesh', 'Yoga, cafes, footbridges and rafting, an hour from the jeeps.'],
      ['Chandi Devi temple', 'A hilltop temple by cable car, with a view over the forest.'],
    ],
    timing: 'The official hours in Rajaji are 6 to 10 am and 2 to 6 pm, from 15 November to 15 June.',
    sources: [{ label: 'Rajaji Tiger Reserve: official website', href: 'https://rajajitigerreserve.uk.gov.in/About.aspx' }, COURT],
  },
  dudhwa: {
    now: upNow,
    hours: upHours,
    hoursNote: 'Winter fog can hold the morning drive at the gate for a while. It is worth the wait.',
    book: upBook,
    rules: [ID_MATCH, PHONES, STAY_IN],
    places: [
      ['Katarniaghat', 'Gharials and river dolphins on the Girwa, a long day to the east.'],
      ['Tharu villages', 'Painted mud homes and fine handwork, close to the park.'],
      ['Frog temple, Oel', 'A Shiva temple that stands on the back of a great stone frog.'],
      ['Kishanpur', 'Swamp deer around Jhadi Tal. Give it a morning of its own.'],
    ],
    timing: 'In winter Dudhwa drives run from 7 to 10 am and from 3 pm to sunset. In summer they run from 6 to 9 am and from 4:30 pm to sunset.',
    sources: [UP_SEASON, COURT],
  },
  kishanpur: {
    now: upNow,
    hours: upHours,
    hoursNote: 'Kishanpur keeps the hours of Dudhwa Tiger Reserve. Winter fog can hold the morning drive at the gate for a while.',
    book: upBook,
    rules: [ID_MATCH, PHONES, 'Keep your voice low at Jhadi Tal. Hundreds of deer are listening.'],
    places: [
      ['Gola Gokarannath', 'A town with a much-loved Shiva temple, often called little Kashi.'],
      ['Frog temple, Oel', 'A Shiva temple that stands on the back of a great stone frog.'],
      ['Dudhwa', 'Rhinos and sal forest, a short drive to the north.'],
      ['Pilibhit', 'The next tiger forest to the west. We join all three on one circuit.'],
    ],
    timing: 'Kishanpur keeps the hours of Dudhwa. In winter drives run from 7 to 10 am and from 3 pm to sunset. In summer they run from 6 to 9 am and from 4:30 pm to sunset.',
    sources: [UP_SEASON, COURT],
  },
  pilibhit: {
    now: upNow,
    hours: upHours,
    hoursNote: 'Winter fog can hold the morning drive at the gate for a while.',
    book: upBook,
    rules: [ID_MATCH, PHONES, STAY_IN],
    places: [
      ['Chuka beach', 'Huts and sand beside the Sharda Sagar reservoir, inside the forest.'],
      ['Sapt Sarovar', 'A chain of small ponds, good for birds.'],
      ['Source of the Gomti', 'The river of Lucknow begins as a quiet pond near Madhotanda.'],
      ['Dudhwa and Kishanpur', 'Rhinos and swamp deer, half a day to the east.'],
    ],
    timing: 'In winter Pilibhit drives run from 7 to 10 am and from 3 pm to sunset. In summer they run from 6 to 9 am and from 4:30 pm to sunset.',
    sources: [UP_SEASON, COURT],
  },
  ranthambore: {
    now: 'The park opened on 1 October 2026. Zones 1 to 5 close at the end of June.',
    hours: [
      ['October', '6:30 am to 10:00 am', '2:30 pm to 6:00 pm'],
      ['November to January', '7:00 am to 10:30 am', '2:00 pm to 5:30 pm'],
      ['February and March', '6:30 am to 10:00 am', '2:30 pm to 6:00 pm'],
      ['1 April to 15 May', '6:00 am to 9:30 am', '3:00 pm to 6:30 pm'],
      ['16 May to 30 June', '6:00 am to 9:30 am', '3:30 pm to 7:00 pm'],
    ],
    hoursNote: 'The forest department can change the hours, so trust the time on your permit. Your jeep or canter usually collects you from the hotel.',
    book: [
      ['Choose Gypsy or canter', 'A Gypsy is quieter and better for photographs. A canter costs less.'],
      ['Book the zone online', 'Permits are sold on the Rajasthan government portal. Zones 1 to 5 go first.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Mix your zones', 'Three drives in three zones tell you more than three drives in one.'],
    ],
    rules: [ID_MATCH, PHONES, STAY_IN],
    places: [
      ['Ranthambore fort', 'Part of a UNESCO World Heritage site, high above the lakes.'],
      ['Trinetra Ganesh temple', 'Inside the fort. People still send the first wedding invitation here.'],
      ['Chambal river', 'A boat among gharials and crocodiles, a half-day trip.'],
      ['Surwal lake', 'Flamingos and other winter birds, when the water is right.'],
    ],
    timing: 'From November to January drives in Ranthambore run from 7 to 10:30 am and 2 to 5:30 pm. From 1 April to 15 May they run from 6 to 9:30 am and 3 to 6:30 pm.',
    sources: [COURT],
  },
  jhalana: {
    now: 'Jhalana is open for most of the year, and winter is the busiest time. Weekend permits go first.',
    hours: [
      ['August to October', 'About 6:45 am to 9:15 am', 'About 3:45 pm to 6:15 pm'],
      ['November to January', 'About 7:00 am to 9:30 am', 'About 3:15 pm to 5:45 pm'],
      ['Summer', 'About 5:30 am to 8:00 am', 'About 4:30 pm to 7:00 pm'],
    ],
    hoursNote: 'One drive lasts about two and a half hours. These are the usual hours, and your permit prints the exact time.',
    book: [
      ['Pick morning or afternoon', 'Both are good. Leopards like the cool hours.'],
      ['Book online', 'Permits are sold on the Rajasthan government portal, and seats are few.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Leave time for the city', 'The gate is about 20 minutes from the centre, a little more at rush hour.'],
    ],
    rules: [ID_MATCH, 'Keep phones silent, and ask at the gate if they are allowed that day.', STAY_IN],
    places: [
      ['Shikar Audi', 'The old royal hunting lodge inside the forest.'],
      ['Galtaji', 'Temples and pools in a narrow valley, famous for monkeys.'],
      ['Amber fort', 'The great hill palace north of Jaipur.'],
      ['Nahargarh', 'The fort for sunset, with the whole city below.'],
    ],
    timing: 'A Jhalana safari lasts about two and a half hours. In winter it runs from about 7 to 9:30 am and 3:15 to 5:45 pm. In summer it starts at about 5:30 am and 4:30 pm.',
    sources: [],
  },
  'jawai-bera': {
    now: 'Drives are now allowed in daylight only, between 6 am and 7 pm. Spotlights and night drives are banned.',
    hours: [['Winter', 'From first light, about 6:30 am', 'From about 3:30 pm until sunset'], ['Summer', 'From about 6:00 am', 'From about 4:30 pm until 7:00 pm']],
    hoursNote: 'Jawai is not a national park and has no gate clock. Your lodge sets the time by the sun, inside the daylight rule.',
    book: [
      ['Choose the lodge first', 'In Jawai the lodge brings the jeep, the driver and the tracker.'],
      ['Stay two nights', 'That gives you three or four drives, and time for the shepherds and the lake.'],
      ['Ask who tracks', 'A good local tracker is worth more than a grand room.'],
      ['Carry your ID', 'Lodges need the original ID of every guest, and passports for foreign guests.'],
    ],
    rules: ['Keep well back from cubs, and never ask the driver to go closer.', 'No spotlights and no drives after dark.', 'Greet the herders, and ask before you take a photograph.'],
    places: [
      ['Jawai dam', 'Crocodiles on the banks, and cranes and flamingos in winter.'],
      ['Ranakpur', 'A Jain temple of white marble with more than a thousand pillars.'],
      ['Kumbhalgarh', 'A mountain fort with one of the longest walls in the world.'],
      ['Rabari villages', 'Red turbans, white clothes and a life with sheep and goats.'],
    ],
    timing: 'Drives in Jawai are allowed only in daylight, between 6 am and 7 pm. Most lodges go out at first light and again about three hours before sunset.',
    sources: [],
  },
  gir: {
    now: 'The lion season opened on 16 October 2026 and runs until 15 June 2027.',
    hours: [
      ['16 October to end of February', '6:30 to 9:30 am, and a second drive later in the morning', '3:00 pm to 6:00 pm'],
      ['1 March to 15 June', '6:00 to 9:00 am, and a second drive later in the morning', '4:00 pm to 7:00 pm'],
    ],
    hoursNote: 'Report at Sinh Sadan in Sasan Gir 30 minutes before your drive. Devalia is closed on Wednesdays.',
    book: [
      ['Use the official website', 'Permits are sold only online, by the Gujarat forest department. Beware of copies.'],
      ['Book up to three months ahead', 'Diwali, Christmas, New Year and weekends sell out first.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Keep Devalia in mind', 'If the forest is full, the Devalia park nearby still shows you lions.'],
    ],
    rules: [ID_MATCH, 'You cannot choose the route. It is given to you with the permit.', STAY_IN],
    places: [
      ['Somnath temple', 'One of the great Shiva temples of India, right on the sea.'],
      ['Junagadh', 'Uparkot fort, old stepwells and the rock edicts of Ashoka.'],
      ['Girnar', 'A holy mountain with thousands of steps, and now a ropeway.'],
      ['Diu', 'A Portuguese fort and quiet beaches, for a rest after the dust.'],
    ],
    timing: 'In winter Gir has a drive from 6:30 to 9:30 am, a second one later in the morning and one from 3 to 6 pm. From 1 March the first starts at 6 am and the last at 4 pm.',
    sources: [{ label: 'Gujarat forest department: official Gir safari booking', href: 'https://girlion.gujarat.gov.in/GirJungleTrailBooking.aspx' }],
  },
  kaziranga: {
    now: 'The jeep season opened on 3 October 2026. The season before set a record, with 4,68,147 visitors.',
    hours: [['October to May', 'Entry from about 7:30 am to 10:00 am', 'Entry from about 1:30 pm to 3:00 pm']],
    hoursNote: 'The sun rises and sets early in Assam, so the afternoon drive starts earlier than in other parks.',
    book: [
      ['Choose your ranges', 'Kohora first, Bagori for rhinos, Agaratoli for birds.'],
      ['Book the jeep early', 'December to February and the week of Bihu are the busiest.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Sleep near your gate', 'The park is long. The ranges are far apart along one busy road.'],
    ],
    rules: [ID_MATCH, PHONES, 'Stay in the jeep. Rhinos look slow, and they are not.'],
    places: [
      ['Orchid and biodiversity park', 'Hundreds of wild orchids near Kohora, with Assamese music and food.'],
      ['Tea gardens', 'Green rows right up to the forest edge. Walk, and taste.'],
      ['Hollongapar', 'The small forest of the hoolock gibbons, near Jorhat.'],
      ['Majuli', 'The great river island of monasteries and mask makers.'],
    ],
    timing: 'Jeeps enter Kaziranga from about 7:30 to 10 am and from about 1:30 to 3 pm. Evenings come early in Assam, so the afternoon drive starts soon after lunch.',
    sources: [{ label: 'Deccan Chronicle: the 2026 season in Kaziranga and Manas', href: 'https://www.deccanchronicle.com/amp/lifestyle/environment/assam-wildlife-tourism-season-begins-oct-2-as-manas-reopens-kaziranga-follows-1992189' }, COURT],
  },
  manas: {
    now: 'Manas opened on 2 October 2026 for the new season.',
    hours: [['October to May', 'Starts soon after sunrise', 'Starts after lunch, back by sunset']],
    hoursNote: 'We could not find one current official timetable for Manas. We confirm the hours with the range office before your trip.',
    book: [
      ['Choose the range', 'Bansbari for most guests, Bhuyanpara for quiet grassland.'],
      ['Check the closed day', 'Each range rests on a different day. We plan around it.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Ask for Mathanguri', 'The river view by the Bhutan border needs time, so start early.'],
    ],
    rules: [ID_MATCH, PHONES, 'Do not cross the river border without the forest guard.'],
    places: [
      ['Mathanguri', 'The clear Manas river, with the hills of Bhutan on the other bank.'],
      ['Barpeta Satra', 'An old Vaishnav monastery, alive with song and prayer.'],
      ['Bodo villages', 'Weaving, home cooking and a warm welcome near the gate.'],
      ['Kaziranga', 'Most of a day by road, and the best partner for Manas.'],
    ],
    timing: 'Manas has one drive in the morning and one in the afternoon. The days are short in Assam, so the last jeeps come back early. We confirm the exact hours before your trip.',
    sources: [{ label: 'Deccan Chronicle: the 2026 season in Kaziranga and Manas', href: 'https://www.deccanchronicle.com/amp/lifestyle/environment/assam-wildlife-tourism-season-begins-oct-2-as-manas-reopens-kaziranga-follows-1992189' }, COURT],
  },
  sunderban: {
    now: 'Winter is the season here. The water is calm, and crocodiles lie on the mud banks in the sun.',
    hours: [['October to March', 'From early morning, with the tide', 'Until the boats must be back, before dark']],
    hoursNote: 'The boat follows the tide, not the clock. Boats may not move in the forest after dark.',
    book: [
      ['Choose your days', 'Two nights is right. One day from Kolkata is mostly road.'],
      ['We arrange the boat permit', 'It is given by the forest offices at Canning, Sonakhali, Bagna or Sajnekhali.'],
      ['Foreign guests need more time', 'A special permit is needed. Send us your passport details early.'],
      ['Take the forest guide', 'One licensed guide must travel on every boat.'],
    ],
    rules: [ID_MATCH, PHONES, 'Stay on the boat, except at the watchtowers. Keep your hands out of the water.'],
    places: [
      ['Gosaba', 'The island town where Hamilton built his village project, and where Tagore once stayed.'],
      ['Dobanki', 'A fenced walkway high above the mangroves.'],
      ['Bhagabatpur', 'A crocodile breeding centre on the western side.'],
      ['Village evenings', 'Folk theatre about Bonbibi, the lady who guards all who enter the forest.'],
    ],
    timing: 'Boats in the Sundarbans move only in daylight. Most days start early in the morning and end before dark, and the tide decides the route.',
    sources: [{ label: 'Sundarban Tiger Reserve: permits and booking', href: 'https://sundarbantigerreserve.org/?tab=Bbook' }, COURT],
  },
  bandipur: {
    now: 'Safaris stopped in November 2025, came back in part in February 2026 and opened fully on 26 June 2026.',
    hours: [['All year, weather permitting', '6:30 am to 9:00 am', '3:30 pm to 6:00 pm']],
    hoursNote: 'These are the hours reported when safaris came back in February 2026. We confirm them again before you travel.',
    book: [
      ['Choose lodge or day visit', 'Some lodges hold their own safari seats. That is the calm way to do it.'],
      ['Book the safari with the room', 'Jeep seats are few, and weekends from Bengaluru fill first.'],
      ['Give every name and ID', 'Use the ID that each guest will really carry. Foreign guests use their passport.'],
      ['Drive in daylight', 'The forest roads close at night, so plan to arrive before evening.'],
    ],
    rules: [ID_MATCH, PHONES, 'Do not stop or step out on the forest highway. Elephants cross it.'],
    places: [
      ['Gopalaswamy Betta', 'A misty hill temple, where elephants sometimes come close.'],
      ['Mysuru Palace', 'The great palace, about two hours away.'],
      ['Mudumalai', 'The forest next door, on the road to Ooty.'],
      ['Ooty', 'Tea hills and the little blue mountain train.'],
    ],
    timing: 'Bandipur drives were reported at 6:30 to 9 am and 3:30 to 6 pm when safaris came back in 2026. They run all year when the weather allows.',
    sources: [
      { label: 'Deccan Chronicle: safaris fully open again in Bandipur', href: 'https://www.deccanchronicle.com/amp/southern-states/karnataka/jungle-safaris-now-fully-opened-in-bandipur-nagarhole-1966454' }, COURT,
    ],
  },
};

/**
 * The 17 short trips a guest can add to a safari. /safari-extension-tours/ lists them and
 * components/ExtensionPage.astro draws one page each. Four keep the older
 * /tiger-safari-tours/extension-* address so their search ranking is not lost.
 * Seasons and gateways follow bestTimeGuides.ts. No prices, no sighting rates, no night safaris.
 */
import type { ImageMetadata } from 'astro';
import stockCredits from './stockCredits.json';
import tajRiver from '../../tour_images/taj-mahal-agra-02.webp';
import tajBuffalo from '../../tour_images/taj-mahal-agra-01.webp';
import osprey from '../../tour_jungle/nagzira.webp';
import corbettTiger from '../../tour_jungle/jim_corbett.webp';
import satpuraTrack from '../../tour_jungle/satpura.webp';
import lionFace from '../../home_images/asiatic-lion-wildlife-01.webp';
import lionCub from '../../home_images/asiatic-lion-cub-wildlife-01.webp';
import lionCubGrass from '../../home_images/asiatic-lion-cub-wildlife-02.webp';
import elephantsLake from '../../home_images/asian-elephant-wildlife-05.webp';
import elephantsWater from '../../home_images/asian-elephant-wildlife-04.webp';
import elephantHills from '../../home_images/asian-elephant-wildlife-08.webp';
import rhinoTrack from '../../home_images/one-horned-rhinoceros-wildlife-01.webp';
import rhinoGrass from '../../home_images/one-horned-rhinoceros-wildlife-02.webp';
// This file is misnamed: it shows Indian wolves.
import wolves from '../../home_images/indian-wild-dog-dhole-02.webp';
import dholes from '../../home_images/indian-wild-dog-dhole-01.webp';
import leopardTree from '../../home_images/indian-leopard-wildlife-04.webp';
import leopardFace from '../../home_images/indian-leopard-wildlife-07.webp';
// Three more misnamed files: an owl, a paradise flycatcher, and a track with a leopard on it.
import owlFlight from '../../home_images/indian-giant-squirrel-01.webp';
import slothBear from '../../home_images/sloth-bear-and-bengal-tiger-01.webp';
import peacock from '../../home_images/indian-peacock-wildlife-02.webp';
import flycatcher from '../../home_images/rufous-treepie-bird-01.webp';
import leopardTrack from '../../home_images/forest-safari-road-01.webp';
import sarus from '../assets/birds/sarus-crane.webp';
import owlets from '../assets/birds/spotted-owlets.webp';
import storkSun from '../assets/birds/stork-against-the-sun.webp';

type Credit = { alt: string; credit: { author: string; license: string; licenseUrl: string; source: string } };
export interface Shot { photo: ImageMetadata; alt: string; position?: string; credit?: Credit['credit'] }

const stockFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/stock/*.webp', { eager: true });
/** A stock photo with its saved alt text and, where the licence asks for one, its credit. */
export const stockShot = (name: string, position?: string): Shot => {
  const slug = `${name}-stock-01`;
  const entry = (stockCredits as Record<string, Credit>)[slug];
  return { photo: stockFiles[`../assets/stock/${slug}.webp`].default, alt: entry.alt, position, credit: entry.credit.license.startsWith('CC') ? entry.credit : undefined };
};
export const own = (photo: ImageMetadata, alt: string, position?: string): Shot => ({ photo, alt, position });
/** Credit line for the photos that need one. */
export const photoCredits = (shots: Shot[]) => {
  const seen = new Map(shots.filter((shot) => shot.credit).map((shot) => [shot.credit!.source, shot]));
  return [...seen.values()].map(({ alt, credit }) => `${alt}: <a href="${credit!.source}" rel="nofollow noopener" target="_blank">${credit!.author}</a>, <a href="${credit!.licenseUrl}" rel="nofollow noopener" target="_blank">${credit!.license}</a>`).join('. ');
};

export interface ExtensionDay { n: string; title: string; text: string }
export interface Extension {
  id: string;
  group: 'heritage' | 'wildlife' | 'north-east';
  href: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  subtitle: string;
  days: number;
  route: string;
  months: string;
  pairs: string;
  /** Two or three sentences for the card on the main page. */
  card: string;
  /** Four photographs across the top; the first is the card photo. */
  strip: Shot[];
  /** Beside the day plan. */
  planPhoto: Shot;
  overviewTitle: string;
  lede: string[];
  points: { lead: string; text: string }[];
  facts: [string, string][];
  plan: ExtensionDay[];
  placesTitle: string;
  places: [string, string][];
  reach: string[];
  when: string[];
  know: string[];
  /** Included in this trip, before the lines every trip shares. */
  included: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
  sources: { label: string; href: string }[];
}

const hub = '/safari-extension-tours/';
const PHONES = 'India’s Supreme Court banned phones in the core tourism zones of tiger reserves in November 2025. Bring a real camera, and leave your phone at the lodge or at the gate.';
const tajSources = [
  { label: 'Taj Mahal official site: visiting hours', href: 'https://tajmahal.gov.in/visiting-hours.aspx' },
  { label: 'Taj Mahal official site: questions and answers', href: 'https://tajmahal.gov.in/faqs.aspx' },
];

export const extensions: Extension[] = [
  {
    id: 'golden-triangle', group: 'heritage', href: `${hub}golden-triangle/`,
    name: 'Golden Triangle', h1: 'Golden Triangle Extension Tour',
    title: 'Golden Triangle Extension Tour: Delhi, Agra, Jaipur',
    description: 'Add five days in Delhi, Agra and Jaipur to your India safari: the Taj Mahal at sunrise, Amer Fort and Old Delhi, with a private car, guides and a day plan.',
    subtitle: 'Three great cities, taken slowly enough to love',
    days: 5, route: 'Delhi, both ways', months: 'October to March', pairs: 'Ranthambore, Corbett',
    card: 'Three cities that need no introduction, taken slowly enough to enjoy. The Taj at sunrise, the lanes of Old Delhi, and Jaipur glowing pink in the evening.',
    strip: [stockShot('jaipur-amer-fort-lake'), own(tajRiver, 'The Taj Mahal seen from across the Yamuna river'), stockShot('delhi-qutub-minar-evening', 'left'), stockShot('jaipur-hawa-mahal-courtyard')],
    planPhoto: stockShot('delhi-red-fort-pavilion'),
    overviewTitle: 'The India you have carried in your mind',
    lede: [
      'You have seen these places in books since you were a child. Then one morning you stand in front of the Taj Mahal, the sky turns from grey to gold behind it, and you find you have nothing to say.',
      'The Golden Triangle joins Delhi, Agra and Jaipur by road. Our extension takes five days and four nights, starts and ends in Delhi, and fits before or after any safari. It sits especially well with <a href="/tiger-safari-tours/extension-for-ranthambore/">Ranthambore</a>, which lies between Agra and Jaipur.',
    ],
    points: [
      { lead: 'You arrive before the crowds.', text: 'The Taj at sunrise and Amer Fort at opening time, when both still feel private.' },
      { lead: 'A new guide in every city.', text: 'Someone local, who can show you the quiet doorway as well as the famous gate.' },
      { lead: 'Time to simply be.', text: 'A rooftop in Jaipur, a long breakfast in Agra. Not every hour has a plan.' },
    ],
    facts: [['Cities', 'Delhi, Agra, Jaipur'], ['Longest drive', 'Agra to Jaipur, about five hours']],
    plan: [
      { n: '1', title: 'Old Delhi and New Delhi', text: 'We meet you at the airport or your hotel. The Red Fort and the spice lanes of Chandni Chowk in the morning, by cycle rickshaw if you like. In the afternoon, Humayun’s Tomb, the building that gave the Taj its idea, and Qutub Minar as the light softens.' },
      { n: '2', title: 'To Agra, and a first look at the Taj', text: 'Three to four hours by expressway. After lunch you walk through Agra Fort, then cross the river to Mehtab Bagh, where the Taj stands alone on the far bank at sunset.' },
      { n: '3', title: 'Sunrise at the Taj, evening in Jaipur', text: 'You enter the gardens at first light. After breakfast we drive on to Jaipur, with a stop at Fatehpur Sikri, a red stone capital that an emperor built and then left.' },
      { n: '4', title: 'The Pink City', text: 'Amer Fort before the heat, then the City Palace and Hawa Mahal, the palace of winds. Late in the afternoon your guide takes you to the bazaars, or you take the rest of the day for yourself.' },
      { n: '5', title: 'Back to Delhi', text: 'A calm breakfast and about five hours by road. We leave you at the airport, at your hotel, or on the train to your safari.' },
    ],
    placesTitle: 'What you will see', places: [
      ['Taj Mahal, Agra', 'Built by Shah Jahan for his wife Mumtaz Mahal. Work began in 1632 and took more than twenty years.'],
      ['Agra Fort', 'The red fort of the Mughal emperors. Shah Jahan spent his last years here as his son’s prisoner, looking at the Taj from a window.'],
      ['Amer Fort, Jaipur', 'Courtyards, mirrored halls and long walls on a ridge above a lake, about 11 km from the city.'],
      ['Humayun’s Tomb, Delhi', 'A garden tomb from the 1560s, and the first great Mughal building in India.'],
      ['Fatehpur Sikri', 'A whole royal city in red sandstone, used for barely fifteen years.'],
      ['Hawa Mahal', 'Five floors of small windows, made so that royal women could watch the street without being seen.'],
    ],
    reach: ['Delhi has the busiest international airport in India, so this trip is easy to place at the start or the end.', 'From Ranthambore you can join in Jaipur or Agra by road and leave out the drive you have already done.'],
    when: ['October to March is the best time, with cool mornings and clear afternoons.', 'From late December to mid-January, fog can cover the Taj at sunrise and slow the roads. April to June is very hot.'],
    know: ['The Taj Mahal is closed every Friday, and the Red Fort on Mondays. We set your dates around both.', 'Cover shoulders and knees at mosques and tombs, and wear shoes that are easy to take off.', 'Leave large bags, food and tripods in the car at the Taj. They are not allowed inside.'],
    included: ['Three or four hotel nights in Delhi, Agra and Jaipur, chosen with you.', 'Entry tickets to every monument in your plan.', 'A local guide in each city.'],
    faqs: [
      { question: 'How many days do I need for the Golden Triangle?', answer: 'Five days and four nights is comfortable. In four days you can still see all three cities, but Jaipur becomes a short visit. With six or seven, add two safaris in Ranthambore.' },
      { question: 'Can I add a tiger safari to the Golden Triangle?', answer: 'Yes. Ranthambore lies between Agra and Jaipur, so you travel from one to the other through the forest. Two nights there gives you up to four drives.' },
      { question: 'Do we travel by car or by train?', answer: 'By private air-conditioned car, which lets you stop when you like. If you prefer trains, there are fast ones from Delhi to Agra and from Jaipur to Delhi, and we book your seats.' },
      { question: 'Which day should the trip not start?', answer: 'The Taj Mahal closes on Fridays. On this plan you see it on the third morning, so we avoid starting on a Wednesday or we turn the route around.' },
      { question: 'Is it a good trip for children or older parents?', answer: 'Yes. The walks are short, and we can slow each day down. Amer Fort has steps and slopes, and a jeep can take you up to the gate.' },
    ],
    related: ['ranthambore', 'agra', 'bharatpur'], sources: tajSources,
  },
  {
    id: 'taj-and-varanasi', group: 'heritage', href: `${hub}taj-and-varanasi/`,
    name: 'The Taj and Varanasi', h1: 'Taj Mahal and Varanasi Extension Tour',
    title: 'Taj Mahal and Varanasi Extension Tour: 4 Days',
    description: 'Four days between the Taj Mahal and the Ganges: Agra at sunrise, the evening Ganga Aarti, a dawn boat in Varanasi and Sarnath. Private and easy to add.',
    subtitle: 'One city built for love, one built for prayer',
    days: 4, route: 'Delhi to Varanasi', months: 'October to March', pairs: 'Any safari that passes Delhi',
    card: 'One city built for love and one built for prayer. You see the Taj at first light, and the next evening you watch fire being offered to the Ganges.',
    strip: [stockShot('varanasi-ganga-aarti'), stockShot('agra-taj-reflection'), stockShot('varanasi-ghats-golden'), stockShot('agra-fort-walls')],
    planPhoto: stockShot('varanasi-ghat-boats'),
    overviewTitle: 'Marble in the morning, fire in the evening',
    lede: [
      'If you asked us for the two places in India that people never forget, we would say these. The Taj Mahal is perfect and silent. Varanasi is neither, and you may love it even more.',
      'This extension takes four days and three nights. You begin in Delhi, spend a night in Agra, fly to Varanasi and end there. It suits guests who have a few days left after a safari and want to feel both the beauty and the soul of the north.',
    ],
    points: [
      { lead: 'Both at the right hour.', text: 'The Taj at sunrise, the river at dusk and again at dawn.' },
      { lead: 'One flight saves you a long day.', text: 'We book the short flight from Delhi to Varanasi and wait for you at the other end.' },
      { lead: 'A guide who explains gently.', text: 'Varanasi can be a lot at first. Yours knows when to talk and when to let you look.' },
    ],
    facts: [['Cities', 'Agra and Varanasi'], ['Flight', 'Delhi to Varanasi, one short flight']],
    plan: [
      { n: '1', title: 'Delhi to Agra', text: 'We collect you in Delhi and reach Agra in three to four hours. Agra Fort in the afternoon, then Mehtab Bagh, the garden across the river, for your first sight of the Taj at sunset.' },
      { n: '2', title: 'The Taj at sunrise', text: 'You walk in while the marble is still blue with early light. Breakfast at the hotel, an easy drive back to Delhi, and a night there close to the airport.' },
      { n: '3', title: 'Varanasi, and the fire on the river', text: 'A morning flight. Once you have rested we walk along the ghats, the stone steps that lead into the water, and step into a boat at dusk. From there you watch the Ganga Aarti, when priests lift lamps of fire to the river.' },
      { n: '4', title: 'Dawn boat, old lanes and Sarnath', text: 'On the water before the sun. Then tea in the old city, silk weavers at their looms, and Sarnath, where the Buddha gave his first teaching. We take you to the airport in the afternoon.' },
    ],
    placesTitle: 'Moments to look forward to', places: [
      ['The Taj from two sides', 'Across the river in the evening, and up close the next morning.'],
      ['The Ganga Aarti', 'Every evening at Dashashwamedh Ghat, with bells, incense and heavy brass lamps.'],
      ['Sarnath', 'Ten kilometres and a whole world away from the noise. The great Dhamek Stupa stands in a quiet park.'],
    ],
    reach: ['Start in Delhi, straight from your flight or your safari.', 'Finish at Varanasi airport, with flights to Delhi, Mumbai and other large cities.'],
    when: ['October to March. November is lovely, because the river is calm and the air is clear.', 'In late December and January, fog can delay the flight, so we leave space in the plan.'],
    know: ['The Taj Mahal is closed on Fridays and the Sarnath museum too, so we choose your start day with care.', 'Please do not take pictures at the cremation ghats. Families are saying goodbye there.', 'Phones and bags are not allowed inside Kashi Vishwanath temple. There are lockers nearby.'],
    included: ['One night in Agra, one in Delhi and one in Varanasi.', 'Private boats on the Ganges at dusk and at dawn.', 'Entry to the Taj Mahal, Agra Fort and Sarnath.'],
    faqs: [
      { question: 'Can I see the Taj Mahal and Varanasi in four days?', answer: 'Yes. You spend the first two days in Agra, fly from Delhi to Varanasi on the third morning, and have a full evening and a full morning on the river.' },
      { question: 'Is it better to fly or take the train?', answer: 'Fly, if you have only four days. There are good trains between Agra or Delhi and Varanasi, and with a fifth day we are happy to book one.' },
      { question: 'Where do I stay in Varanasi?', answer: 'Close to the river if you can manage steps and narrow lanes, because cars cannot reach most ghats. If walking is difficult, we choose a quiet hotel a short drive away.' },
      { question: 'Can this go before my safari?', answer: 'Yes. End in Varanasi and continue by road to Bandhavgarh or Khajuraho, or fly back through Delhi to Nagpur or Jaipur. We work out which is shorter for you.' },
      { question: 'Is Varanasi difficult for first-time visitors?', answer: 'It is busy and very honest about life and death. With a guide, a private boat and a calm place to rest, it often becomes the part of the journey people talk about for years.' },
    ],
    related: ['varanasi', 'agra', 'khajuraho'], sources: [...tajSources, { label: 'Incredible India: Varanasi', href: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi' }],
  },
  {
    id: 'agra', group: 'heritage', href: '/tiger-safari-tours/extension-to-agra/',
    name: 'Agra and the Taj Mahal', h1: 'Agra Extension Tour',
    title: 'Agra Extension Tour: Taj Mahal in 2 Days From Delhi',
    description: 'Add two days in Agra to your tiger safari: the Taj Mahal at sunrise, Agra Fort and sunset at Mehtab Bagh, with a private car and guide from Delhi.',
    subtitle: 'Two days, one sunrise you will always remember',
    days: 2, route: 'Delhi, both ways', months: 'October to March', pairs: 'Ranthambore, Corbett, Bharatpur',
    card: 'If you have only two days, spend them here. See the Taj from across the river in the evening, and walk up to it the next morning while the marble is still cool.',
    strip: [own(tajBuffalo, 'The Taj Mahal seen across the Yamuna river, with buffaloes grazing on the bank'), stockShot('agra-fort-walls'), stockShot('fatehpur-sikri-buland-darwaza'), stockShot('agra-taj-reflection')],
    planPhoto: own(tajRiver, 'The Taj Mahal under a blue sky, seen from across the river'),
    overviewTitle: 'The easiest extension, and never the smallest',
    lede: [
      'Perhaps you are not a monument person. Give Agra one morning anyway. You walk through the gate at sunrise, the white dome is suddenly there, and you stop in the middle of the path.',
      'Our Agra extension takes two days and one night from Delhi. You see the Taj Mahal twice, at sunset from the garden across the river and at sunrise from inside, with Agra Fort in between. Add a third day for Fatehpur Sikri, or continue to <a href="/tiger-safari-tours/extension-for-bharatpur/">Bharatpur</a> and <a href="/tiger-safari-tours/extension-for-ranthambore/">Ranthambore</a> on the same road.',
    ],
    points: [
      { lead: 'You see it in both lights.', text: 'Gold from the river at dusk, pale pink from the garden at dawn.' },
      { lead: 'Your guide knows the hour.', text: 'Which gate, which path, and where to stand when the first sun touches the dome.' },
      { lead: 'It joins your safari.', text: 'One plan and one team, whether Agra comes first or last.' },
    ],
    facts: [['From Delhi', 'Three to four hours by road'], ['Closed', 'The Taj closes on Fridays']],
    plan: [
      { n: '1', title: 'Agra Fort and a quiet sunset', text: 'We leave Delhi after breakfast and arrive in time for lunch. In the afternoon you walk through Agra Fort, the red city of the Mughal emperors, and see the Taj for the first time through its marble windows. At sunset we cross to Mehtab Bagh, a garden laid out to face the Taj, where the river lies between you and the crowds.' },
      { n: '2', title: 'Sunrise at the Taj Mahal', text: 'The gates open half an hour before sunrise, and you are there. Two or three hours with your guide, or on a bench on your own. Then a good breakfast at the hotel, a last look at the marble workers if you are curious, and Delhi by early afternoon.' },
    ],
    placesTitle: 'Around the Taj', places: [
      ['Taj Mahal', 'Shah Jahan built it for his wife Mumtaz Mahal, who died in 1631. Around 20,000 people worked on it, and the marble tomb was ready by 1648.'],
      ['Agra Fort', 'Akbar’s fort of the 1560s. Shah Jahan was held here by his own son for his last eight years, with the Taj in view.'],
      ['Fatehpur Sikri', 'Akbar’s deserted capital, 37 km from Agra. Worth a half day if you can stay longer.'],
    ],
    reach: ['Three to four hours by expressway from Delhi, or under two hours by the fastest train.', 'From Ranthambore it is about 265 km by road, and from Bharatpur only about an hour.'],
    when: ['October to March for soft light and cool mornings.', 'Fog is common from late December to mid-January. If you come then, stay two nights so you have two sunrises.'],
    know: ['The Taj Mahal is closed every Friday.', 'Large bags, tripods, food and some electronics are not allowed inside. Your guide explains this the evening before.', 'Dress modestly, and expect to cover or remove your shoes on the marble.'],
    included: ['One night in Agra, with breakfast.', 'Entry to the Taj Mahal, Agra Fort and Mehtab Bagh.', 'A private guide in Agra on both days.'],
    faqs: [
      { question: 'How do I add Agra to my tiger safari?', answer: 'Tell us your safari dates and we place Agra before or after it, with the car, guide, hotel and tickets arranged. Ranthambore, Bharatpur and Corbett join by road. From Tadoba, Pench or Kanha we fly you through Delhi.' },
      { question: 'Is one night in Agra enough?', answer: 'Yes, for the Taj at sunset and sunrise and for Agra Fort. A second night gives you Fatehpur Sikri and another chance if the first morning is foggy.' },
      { question: 'Is the Taj Mahal closed on any day?', answer: 'Yes, every Friday. On all other days it opens half an hour before sunrise and closes half an hour before sunset. We plan your dates around it.' },
      { question: 'Can I visit the Taj as a day trip from Delhi?', answer: 'You can, but you would miss the sunrise or leave Delhi at two in the morning. One night in Agra changes the whole visit.' },
      { question: 'Can I take this trip without a safari?', answer: 'Yes. It works well on its own, for example around a few days of work in Delhi.' },
    ],
    related: ['bharatpur', 'golden-triangle', 'ranthambore'], sources: tajSources,
  },
  {
    id: 'varanasi', group: 'heritage', href: `${hub}varanasi/`,
    name: 'Varanasi and Sarnath', h1: 'Varanasi Extension Tour',
    title: 'Varanasi Extension Tour: Ghats and Sarnath in 2 Days',
    description: 'Two days in Varanasi after your safari: a private boat at dusk and dawn, the evening Ganga Aarti, the old city on foot and Sarnath, with a local guide.',
    subtitle: 'The river at dusk, and the river at dawn',
    days: 2, route: 'Varanasi, both ways', months: 'October to March', pairs: 'Any safari, by air',
    card: 'Nothing prepares you for the river at dawn: bells, smoke, marigolds, and whole families stepping into the water. We keep a quiet boat and a guide who knows when to stop talking.',
    strip: [stockShot('varanasi-ghat-boats'), stockShot('varanasi-ganga-aarti'), stockShot('sarnath-dhamek-stupa'), stockShot('varanasi-riverfront')],
    planPhoto: stockShot('varanasi-ghats-golden'),
    overviewTitle: 'Sit in the boat, and let the city come to you',
    lede: [
      'After the forest, Varanasi feels like the opposite of everything. It is loud, crowded and full of colour. But go out on the river before sunrise, when the oars are the only sound, and you will feel the same stillness you felt in the jungle.',
      'Our Varanasi extension takes two days and one night. You have two private boat rides, one evening ceremony, a walk through the old city and a visit to Sarnath, with a guide who knows the city by heart.',
    ],
    points: [
      { lead: 'Your own boat.', text: 'Just you and the boatman, so you can stay longer where it is beautiful.' },
      { lead: 'The lanes behind the river.', text: 'Tea stalls, flower sellers and silk weavers that you would not find alone.' },
      { lead: 'Quiet when you need it.', text: 'We keep an hour free each day, and choose a hotel where you can rest.' },
    ],
    facts: [['Sarnath', 'About 10 km from the city'], ['Boat rides', 'Two, both private']],
    plan: [
      { n: '1', title: 'The ghats, a boat and the evening fire', text: 'We meet you at the airport or the station and take you to your hotel. In the late afternoon you walk north along the river from Assi Ghat, where each flight of steps has its own story. At dusk you step into your boat, and from the water you watch the Ganga Aarti at Dashashwamedh Ghat. Dinner in the old city, or somewhere calm.' },
      { n: '2', title: 'Dawn on the Ganges, and Sarnath', text: 'We go out again before sunrise. People bathe, wash clothes, pray and practise yoga as the sky turns pink. After breakfast you walk through the old lanes and past the weavers’ houses. Then Sarnath, ten kilometres away, where the Buddha first taught. We take you to your flight or train in the afternoon.' },
    ],
    placesTitle: 'What stays with you', places: [
      ['The ghats', 'Stone steps along the whole curve of the river, from Assi in the south to the old bridge in the north.'],
      ['The Ganga Aarti', 'The river is honoured with fire every evening of the year. In the rains it moves higher up the steps.'],
      ['Sarnath', 'The Dhamek Stupa, a deer park, and one of the finest small museums in India.'],
    ],
    reach: ['Varanasi has an airport with daily flights from Delhi and Mumbai, and good trains.', 'From Khajuraho or Bandhavgarh you can also come by road, which takes most of a day.'],
    when: ['October to March, with November and February the most pleasant.', 'During the monsoon the river rises and boats may stop. In early January, fog can hide the sunrise.'],
    know: ['Please do not photograph the cremation ghats. Your boatman will tell you when to put the camera down.', 'Phones and bags must stay outside Kashi Vishwanath temple. The Sarnath museum is closed on Fridays.', 'There are many steps. Tell us if walking is hard, and we plan more time in the boat.'],
    included: ['One night in Varanasi, with breakfast.', 'Two private boat rides on the Ganges.', 'A local guide on both days, and entry to Sarnath.'],
    faqs: [
      { question: 'Are two days enough for Varanasi?', answer: 'Yes, for the river at dusk and dawn, the old city and Sarnath. Stay a second night if you love photography, music or silk, or simply if you like to go slowly.' },
      { question: 'What time is the Ganga Aarti?', answer: 'Just after sunset, every day. That means earlier in winter and later in summer. We set the boat ride to match.' },
      { question: 'How do I reach Varanasi after a tiger safari?', answer: 'From Nagpur or Jaipur you fly through Delhi. From Bandhavgarh or Panna you can drive, or take the train from a nearby station. We compare both for your dates.' },
      { question: 'What should I wear?', answer: 'Loose clothes that cover shoulders and knees, and shoes that come off easily. In December and January take a warm layer and a scarf for the boat.' },
      { question: 'Is it safe to walk through the old city?', answer: 'Yes, with normal care. The lanes are narrow and shared with cows and motorbikes, and your guide walks with you.' },
    ],
    related: ['taj-and-varanasi', 'khajuraho', 'agra'], sources: [
      { label: 'Incredible India: Varanasi', href: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi' },
      { label: 'Incredible India: Sarnath', href: 'https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi/sarnath' },
    ],
  },
  {
    id: 'khajuraho', group: 'heritage', href: `${hub}khajuraho/`,
    name: 'Khajuraho Temples', h1: 'Khajuraho Extension Tour',
    title: 'Khajuraho Extension Tour: Temples in 2 Days',
    description: 'Two days at the Khajuraho temples, under an hour from Panna Tiger Reserve: all three temple groups, the evening light show and a private local guide.',
    subtitle: 'A thousand years old, and still full of life',
    days: 2, route: 'Khajuraho, both ways', months: 'October to March', pairs: 'Panna, Bandhavgarh',
    card: 'A thousand years ago, sculptors carved a whole world into sandstone here: dancers, lovers, elephants, a woman taking a thorn from her foot. Panna’s tigers live less than an hour away.',
    strip: [stockShot('khajuraho-duladeo-temple'), stockShot('khajuraho-kandariya-mahadeva'), stockShot('khajuraho-western-group'), stockShot('khajuraho-light-show', 'right')],
    planPhoto: stockShot('panna-ken-river'),
    overviewTitle: 'Look closer. Then look closer again',
    lede: [
      'From far away you see towers. A few steps nearer you see hundreds of figures. Nearer still, one of them is wringing water from her hair, and someone carved the drops.',
      'Our Khajuraho extension takes two days and one night. It is the most natural addition to a Central India safari, because <a href="/tours/panna/">Panna Tiger Reserve</a> begins less than an hour from the temples. You can see a tiger in the morning and the sculptures in the afternoon light.',
    ],
    points: [
      { lead: 'All three temple groups.', text: 'The famous Western Group, and the quiet Eastern and Southern ones that many visitors miss.' },
      { lead: 'A guide who tells the stories.', text: 'What the carvings mean, and why the well-known ones are only a small part.' },
      { lead: 'Tigers next door.', text: 'Stay two or three nights at Panna as well, and the journey feels complete.' },
    ],
    facts: [['Panna', 'Under an hour by road'], ['Built', 'Mostly between 950 and 1050']],
    plan: [
      { n: '1', title: 'The Western Group in golden light', text: 'You arrive by air, by train or by road from Panna. After lunch and a rest we walk to the Western Group, where the largest temples stand together in a garden. Late in the day the stone turns the colour of honey. In the evening there is a sound and light show, if you would like to hear the history of the kings who built it all.' },
      { n: '2', title: 'The quiet temples', text: 'Early in the morning we visit the Eastern Group, Jain and Hindu temples beside a village that has grown up around them. Then the Southern Group, and Duladeo, one of the last to be built. By noon you are free to fly home, or to go on to Panna, Bandhavgarh or Orchha.' },
    ],
    placesTitle: 'The temples to know', places: [
      ['Kandariya Mahadeva', 'The largest of them all, rising like a mountain of smaller peaks. It was made for Shiva around the year 1030.'],
      ['The Eastern Group', 'Fine Jain temples and village lanes. Look for the woman painting her eyes at Parshvanatha.'],
      ['Duladeo and Chaturbhuj', 'Two temples in the fields to the south, often with nobody else there.'],
    ],
    reach: ['Khajuraho has its own airport and railway station. Flights change with the season, so we check them for your dates.', 'By road it is under an hour from Panna’s Madla gate, about five hours from Bandhavgarh, and about 175 km from Orchha.', 'Our <a href="/tours/tigers-and-temples-bandhavgarh-panna-khajuraho/">Tigers and Temples tour</a> already joins Bandhavgarh, Panna and Khajuraho.'],
    when: ['October to March, when you can walk among the temples all day.', 'In April and May, go at sunrise and late in the afternoon, and rest in between.'],
    know: ['About 85 temples once stood here. Some 20 to 25 remain, and UNESCO has protected them since 1986.', 'You take your shoes off to go inside each temple, so bring socks for hot stone.', 'The loving couples are a small part of the carvings. Children will mostly notice the elephants.'],
    included: ['One night in Khajuraho, with breakfast.', 'Entry to the Western Group and the evening show.', 'A local guide for all three groups.'],
    faqs: [
      { question: 'How far is Khajuraho from Panna Tiger Reserve?', answer: 'Under an hour by road from the Madla side of the park. You can stay near the forest and visit the temples, or the other way round.' },
      { question: 'How long do I need for the Khajuraho temples?', answer: 'One afternoon and one morning is enough to see all three groups without hurrying. That is why our extension has one night.' },
      { question: 'Can I combine it with Bandhavgarh?', answer: 'Yes. Travel from Bandhavgarh to Panna, spend two nights there, and end at Khajuraho. Our Tigers and Temples tour follows this route.' },
      { question: 'Is Khajuraho suitable for children?', answer: 'Yes. The gardens are open and safe to run in, and guides are used to families. The temples show all of life, love included.' },
      { question: 'Is there really a tiger reserve so close?', answer: 'Yes. Panna lost all its tigers by 2009 and brought them back. It is a beautiful forest along the Ken river, and one of the great stories of Indian conservation.' },
    ],
    related: ['orchha', 'varanasi', 'satpura'], sources: [
      { label: 'UNESCO: Khajuraho Group of Monuments', href: 'https://whc.unesco.org/en/list/240' },
      { label: 'Incredible India: Khajuraho', href: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/khajuraho' },
    ],
  },
  {
    id: 'orchha', group: 'heritage', href: `${hub}orchha/`,
    name: 'Orchha on the Betwa', h1: 'Orchha Extension Tour',
    title: 'Orchha Extension Tour: Palaces and the Betwa, 2 Days',
    description: 'Two unhurried days in Orchha: riverside palaces, the Ram Raja temple, and vultures nesting on royal cenotaphs. Easy to add to Khajuraho or Panna.',
    subtitle: 'A small town with palaces far too large for it',
    days: 2, route: 'Jhansi or Khajuraho', months: 'October to March', pairs: 'Panna, Khajuraho',
    card: 'A small river town with palaces far too large for it. In the evening the royal cenotaphs turn to shadows, and vultures come home to nest on their towers.',
    strip: [stockShot('orchha-cenotaphs-sunset'), stockShot('orchha-jahangir-mahal'), stockShot('orchha-ram-raja-temple'), stockShot('orchha-raja-mahal')],
    planPhoto: stockShot('orchha-cenotaph-garden'),
    overviewTitle: 'The place people wish they had stayed longer',
    lede: [
      'Orchha means hidden, and it still is. Most travellers rush past it on the way to Khajuraho. The few who stop find a whole royal city beside a clean river, with parakeets in the palace windows and hardly a queue anywhere.',
      'Our Orchha extension takes two days and one night. It fits between Agra and <a href="/safari-extension-tours/khajuraho/">Khajuraho</a>, or at the end of a <a href="/tours/panna/">Panna</a> safari. If you enjoy photography, slow evenings and history without a crowd, choose this one.',
    ],
    points: [
      { lead: 'You can hear yourself think.', text: 'Three great palaces on one island in the river, and often only a few other visitors.' },
      { lead: 'History and wildlife together.', text: 'Rare vultures nest on the royal cenotaphs, and your guide knows where to stand.' },
      { lead: 'An evening worth the detour.', text: 'Sunset over the Betwa, with the towers black against the sky.' },
    ],
    facts: [['From Jhansi', 'About half an hour'], ['From Khajuraho', 'About 175 km by road']],
    plan: [
      { n: '1', title: 'The fort, then the river', text: 'From Jhansi station it is only about half an hour. In the afternoon we cross the old bridge to the fort island and climb through Raja Mahal, with its painted ceilings, and Jahangir Mahal, built to welcome an emperor. When the light turns gold, we walk down to the Betwa and watch the cenotaphs fade into the evening.' },
      { n: '2', title: 'A king’s temple and the vultures', text: 'Morning at the Ram Raja temple, where Ram is worshipped as a king and given a guard of honour. Then back to the cenotaphs with binoculars, to look for the vultures on their nests. After lunch you go on to Khajuraho, Agra or Delhi.' },
    ],
    placesTitle: 'What to see in Orchha', places: [
      ['Jahangir Mahal', 'A palace of balconies and domes from the early 1600s. Climb to the top for the whole valley.'],
      ['Ram Raja temple', 'Once a palace, and still the heart of the town. Come in the evening to see the prayers.'],
      ['The cenotaphs', 'A row of tall royal memorials on the river bank, with vultures on their spires.'],
    ],
    reach: ['Jhansi, about 17 km away, is on the main railway line between Delhi, Agra and Bhopal.', 'By road, Orchha is about 175 km from Khajuraho and a little further from Panna.'],
    when: ['October to March for clear light and cool walking.', 'Vultures nest through the winter, so this is also the best time to see them.'],
    know: ['The Ram Raja temple is a place of daily prayer. Dress modestly, leave your shoes outside, and ask before using a camera.', 'Palace stairs are steep, dark and uneven. Wear shoes with grip.', 'Please keep well back from the nesting vultures. They have few safe places left.'],
    included: ['One night in Orchha, with breakfast.', 'Entry to the fort, the palaces and the cenotaphs.', 'A local guide on both days.'],
    faqs: [
      { question: 'Is Orchha worth visiting?', answer: 'Yes, especially if you like quiet places. It has palaces as fine as many in Rajasthan and only a small part of the visitors.' },
      { question: 'How do I get from Orchha to Khajuraho?', answer: 'By private car, about 175 km. We stop for tea on the way, and you arrive in time for the afternoon light on the temples.' },
      { question: 'Can I see vultures in Orchha?', answer: 'Yes, this is a good place for them. They nest on the towers of the cenotaphs beside the Betwa, mostly in winter. Bring binoculars, or borrow your guide’s.' },
      { question: 'Can I come from Agra or Delhi?', answer: 'Yes. Take a fast train to Jhansi, and we meet you on the platform. It takes about half an hour more by car.' },
      { question: 'How does Orchha fit with a tiger safari?', answer: 'Put it between Agra and Panna. You would see the Taj, Orchha, the Khajuraho temples and a tiger forest in one line, without turning back.' },
    ],
    related: ['khajuraho', 'agra', 'kuno'], sources: [
      { label: 'Incredible India: Orchha', href: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/orchha' },
      { label: 'Atlas Obscura: the cenotaphs of Orchha and their vultures', href: 'https://www.atlasobscura.com/places/cenotaphs-of-orchha' },
    ],
  },
  {
    id: 'kuno', group: 'wildlife', href: `${hub}kuno-cheetah/`,
    name: 'Kuno, Land of the Cheetah', h1: 'Kuno Cheetah Safari Extension',
    title: 'Kuno Cheetah Safari Extension: 4 Days From Gwalior',
    description: 'Add four days in Kuno National Park, where cheetahs returned to India in 2022. Private jeep safaris, a full day plan and honest advice on sightings.',
    subtitle: 'Where the cheetah came home',
    days: 4, route: 'Gwalior, both ways', months: 'October to June', pairs: 'Ranthambore, Agra',
    card: 'Cheetahs had been gone from India for some seventy years when they came back to Kuno in 2022. You may see one, or only its open, golden country. Both are worth the journey.',
    strip: [stockShot('kuno-river'), stockShot('gwalior-fort-cliff'), own(wolves, 'Two Indian wolves standing close together in dry forest'), own(leopardTree, 'A leopard resting on the branch of a large tree')],
    planPhoto: own(peacock, 'A peacock standing in warm evening light'),
    overviewTitle: 'Be among the first to see it',
    lede: [
      'In September 2022 a few cheetahs from Namibia stepped out into the grass of Kuno. India had not had a wild cheetah for some seventy years. Since then cubs have been born here, and people drive out each morning hoping to see what their parents never could.',
      'Our Kuno extension takes four days and three nights from Gwalior, with up to six jeep safaris. We say it openly: a cheetah is not certain. Come for the wide river valley, the quiet, and the feeling of being there near the beginning.',
    ],
    points: [
      { lead: 'We tell you the truth.', text: 'Cheetahs move far, and only some zones are open. We check what is open before you travel.' },
      { lead: 'More than one hero.', text: 'Leopards, wolves, hyenas, gazelles and a great many birds live here too.' },
      { lead: 'Gwalior on the way.', text: 'One of the finest forts in India stands above the city where you land.' },
    ],
    facts: [['Safari gates', 'Tiktoli, Ahera and Peepalbawdi'], ['From Gwalior', 'About 165 km to Tiktoli gate']],
    plan: [
      { n: '1', title: 'Gwalior to Kuno', text: 'We meet you in Gwalior and drive about 165 km to your lodge near the park. If you arrive by midday there is time for a first afternoon drive. Otherwise tea, a walk near the lodge and an early night.' },
      { n: '2', title: 'First light in the grass', text: 'A morning drive in open country, where a cheetah would hunt by day and not by night. Breakfast, a long rest, and a second drive when the heat drops.' },
      { n: '3', title: 'Another gate, another valley', text: 'We choose a different gate if permits allow, because Kuno changes from grassland to deep river forest. Two drives, and dinner under a very dark sky.' },
      { n: '4', title: 'One more morning', text: 'A last drive, breakfast, and the road back to Gwalior. If your flight leaves in the evening, you can walk through Gwalior Fort first.' },
    ],
    placesTitle: 'Who lives in Kuno', places: [
      ['The cheetah', 'The first came from Namibia in 2022, more from South Africa in 2023, and since then many cubs have been born in India.'],
      ['Leopard, wolf and hyena', 'Kuno was a wild place long before the cheetah returned, and its own hunters never left.'],
      ['The Kuno river', 'Crocodiles on the banks, storks in the shallows, and the ruins of old forts in the forest.'],
    ],
    reach: ['Gwalior is the nearest airport, with trains from Delhi and Agra as well.', 'Ranthambore is roughly 150 km away by road, so the two parks fit well into one trip.'],
    when: ['The park opens from October to June and closes for the monsoon.', 'November to February is the most comfortable. From March the grass is thin and it is easier to see far, but the days are hot.'],
    know: ['Cheetah sightings are never certain, and nobody honest will promise you one.', 'Zones can open or close at short notice when cheetahs move. We keep your plan flexible.', 'Lodges near the park are few and simple compared with older reserves. Book early.'],
    included: ['Three nights near the park, with all meals.', 'Up to six safaris in a private jeep, with permits and a park guide.', 'Transfers from and to Gwalior.'],
    faqs: [
      { question: 'Can tourists see cheetahs in Kuno National Park?', answer: 'Yes, it is possible. Some cheetahs now live free in the park, and visitors drive in the open zones. Whether you meet one depends on where they are that day.' },
      { question: 'When is Kuno open?', answer: 'From October to June. It closes during the monsoon, from July to September. The forest department confirms the exact dates each year.' },
      { question: 'How many days should I spend in Kuno?', answer: 'Three nights is our advice. It gives you up to six drives and time to visit more than one gate, which matters in a park where the animals range so widely.' },
      { question: 'How do I reach Kuno from Ranthambore?', answer: 'By private car, about 150 km. It is a good way to see tigers and the home of the cheetah in one journey.' },
      { question: 'Are there tigers in Kuno?', answer: 'It is not a tiger park, although a tiger may pass through. If tigers are your dream, add Ranthambore or one of the Central India reserves.' },
    ],
    related: ['ranthambore', 'orchha', 'bera'], sources: [
      { label: 'Kuno National Park: how to reach', href: 'https://kunonationalpark.org/tourist/how-to-reach' },
      { label: 'Madhya Pradesh Tourism: Kuno National Park', href: 'https://www.mptourism.com/destination-kuno-national-park.php' },
      { label: 'Dainik Jagran: Kuno safaris reopen, October 2026', href: 'https://english.dainikjagranmpcg.com/states/madhya-pradesh/mp-national-parks-reopen-kuno-cheetah-safari-begins/article-34998' },
    ],
  },
  {
    id: 'bera', group: 'wildlife', href: `${hub}bera-jawai-leopard/`,
    name: 'Bera and Jawai Leopards', h1: 'Bera and Jawai Leopard Extension',
    title: 'Bera and Jawai Leopard Safari Extension: 3 Days',
    description: 'Three days in the granite hills of Bera and Jawai, Rajasthan, where leopards live beside shepherds. Private jeep drives, day plan and the 2026 safari rules.',
    subtitle: 'Leopards on the rocks, shepherds on the path below',
    days: 3, route: 'Udaipur or Jodhpur', months: 'October to March', pairs: 'Golden Triangle, Ranthambore',
    card: 'Leopards rest on bare granite hills while shepherds in red turbans walk their goats below. They have shared this land for generations, and you can watch it happen.',
    strip: [stockShot('jawai-leopard-granite'), stockShot('jawai-leopard-sunset'), stockShot('jawai-hills-clouds'), stockShot('jawai-black-winged-stilt')],
    planPhoto: stockShot('jawai-flame-tree-hill'),
    overviewTitle: 'Where the leopard has neighbours',
    lede: [
      'You stop at the foot of a great round hill. Your guide points at nothing. Then the rock seems to move, and a leopard lifts its head to look at the sunrise, just as you came to do.',
      'Bera and Jawai lie in the hills between Udaipur and Jodhpur. This is not a national park with a gate. Leopards live in caves on the granite, and Rabari shepherds live in the villages around them. Our extension takes three days and two nights, with four jeep drives.',
    ],
    points: [
      { lead: 'Open rock, long views.', text: 'You often see the animal as a whole, on stone, against the sky.' },
      { lead: 'A living story.', text: 'Ask your driver about his village, and about the first leopard he remembers.' },
      { lead: 'We follow the new rules.', text: 'No night drives, no spotlights, no drones. The leopards had these hills first.' },
    ],
    facts: [['Drives', 'Four, by day only'], ['From Udaipur or Jodhpur', 'About three hours each']],
    plan: [
      { n: '1', title: 'Into the granite hills', text: 'We meet you in Udaipur or Jodhpur and drive about three hours. After tea you go out for the first time, as the rocks give back the heat of the day and the leopards begin to stretch.' },
      { n: '2', title: 'Leopards at dawn, birds at the dam', text: 'The best light is the first hour. After breakfast, visit Jawai dam for crocodiles and water birds, or walk through a Rabari village with someone who grew up there. A second leopard drive in the late afternoon.' },
      { n: '3', title: 'One last sunrise', text: 'A final morning among the hills, breakfast, and the road to Udaipur or Jodhpur. Both cities deserve a day or two, and we happily plan that too.' },
    ],
    placesTitle: 'What makes Jawai different', places: [
      ['The leopards', 'They rest in caves on the hills by day and come out at the edges of the light.'],
      ['The Rabari', 'Herders in red turbans who have grazed their animals among leopards for generations.'],
      ['Jawai dam', 'A wide lake ringed by hills, with crocodiles on the banks and many birds in winter.'],
    ],
    reach: ['Udaipur and Jodhpur both have airports, each about three hours away by road.', 'If you come by train, Falna is the nearest large station.'],
    when: ['November to March is best, with cold mornings and leopards on the rocks after sunrise.', 'It is very hot from April to June. In the monsoon the hills turn green and the leopards are harder to find.'],
    know: ['In 2026 the Rajasthan High Court stopped night safaris at Jawai. Drives are allowed only between 6 am and 7 pm, without spotlights or drones.', 'The court also stopped anyone from promising a leopard sighting. We agree with it.', 'Take a warm jacket for the open jeep from November to February.'],
    included: ['Two nights in a lodge or camp near the hills, with all meals.', 'Four drives in an open jeep with a local tracker.', 'Transfers from and to Udaipur or Jodhpur.'],
    faqs: [
      { question: 'What is the difference between Bera and Jawai?', answer: 'They are neighbours. Bera is the village that made the leopards famous, and Jawai is the area around the dam nearby. One trip covers both.' },
      { question: 'Are night safaris allowed at Jawai?', answer: 'No. The Rajasthan High Court banned them in 2026, along with spotlights and drones. Drives take place between 6 am and 7 pm.' },
      { question: 'Will I see a leopard?', answer: 'The hills are open and the trackers know the caves, so this is a very good place to look. Still, it is a wild animal and nobody can promise it. Four drives give you a fair try.' },
      { question: 'Is it safe to be so close to leopards and villages?', answer: 'Yes, in the jeep and with your tracker. The leopards are used to people passing by, and we keep a respectful distance.' },
      { question: 'Can I combine Bera with a tiger safari?', answer: 'Yes. Fly or drive from Udaipur or Jodhpur to Jaipur and go on to Ranthambore. You would see leopards on rock and tigers beside lakes in about a week.' },
    ],
    related: ['ranthambore', 'golden-triangle', 'gir'], sources: [
      { label: 'LiveLaw: Rajasthan High Court order on Jawai safaris, 2026', href: 'https://www.livelaw.in/high-court/rajasthan-high-court/rajasthan-high-court-unregulated-jawai-tourism-night-safari-528117' },
      { label: 'The Tribune: court bans promises of leopard sightings', href: 'https://www.tribuneindia.com/news/rajasthan/rajasthan-hc-bans-guaranteed-leopard-sighting-tourism-around-jawai-reserve/' },
      { label: 'Rajasthan Tourism: Jawai', href: 'https://www.tourism.rajasthan.gov.in/jawai.html' },
    ],
  },
  {
    id: 'bharatpur', group: 'wildlife', href: '/tiger-safari-tours/extension-for-bharatpur/',
    name: 'Bharatpur Birding', h1: 'Bharatpur Birding Extension',
    title: 'Bharatpur Bird Sanctuary Extension: 3-Day Birding Tour',
    description: 'Three days of birding at Keoladeo National Park, Bharatpur: over 370 species, by cycle rickshaw and on foot, about an hour from Agra. Full day plan.',
    subtitle: 'No engines. Only wings',
    days: 3, route: 'Delhi or Agra', months: 'October to March', pairs: 'Agra, Ranthambore',
    card: 'After the jeeps, silence. You go through Keoladeo by cycle rickshaw or on foot, past storks, owls and pairs of sarus cranes. More than 370 kinds of birds have been seen here.',
    strip: [own(sarus, 'A sarus crane walking along a green bank', 'top'), stockShot('keoladeo-boats-sunrise'), own(owlets, 'Two spotted owlets side by side on a branch', 'center'), own(storkSun, 'A stork on its nest in front of the setting sun')],
    planPhoto: stockShot('keoladeo-wetland'),
    overviewTitle: 'The gentlest wild place we know',
    lede: [
      'There is no jeep to climb into and no radio to listen to. You sit in a cycle rickshaw, the path is lined with trees, and the man pedalling says softly, owl. You see nothing. Then two round yellow eyes look back at you.',
      'Keoladeo National Park at Bharatpur is a wetland of only 29 square kilometres where more than 370 kinds of birds have been recorded. Our extension takes three days and two nights. It lies about an hour from <a href="/tiger-safari-tours/extension-to-agra/">Agra</a>, on the road to <a href="/tiger-safari-tours/extension-for-ranthambore/">Ranthambore</a>.',
    ],
    points: [
      { lead: 'Perfect for beginners.', text: 'The birds are large, close and patient. You will know twenty of them by the first evening.' },
      { lead: 'Perfect for birders too.', text: 'Our bird guides know which pond is alive this week, and they know the calls.' },
      { lead: 'Kind to tired bodies.', text: 'The ground is flat. Walk, cycle, or let the rickshaw carry you.' },
    ],
    facts: [['Park', 'Keoladeo National Park, 29 sq km'], ['How you move', 'On foot, by bicycle or by cycle rickshaw']],
    plan: [
      { n: '1', title: 'A first evening among storks', text: 'About an hour from Agra, or half a day from Delhi. After lunch at your lodge you enter the park as the light turns warm. Painted storks fly home, and the first owls open their eyes.' },
      { n: '2', title: 'A whole day in the wetland', text: 'In at sunrise, when mist lies on the water. You go slowly from pond to pond, looking for sarus cranes, ducks, kingfishers and pythons in the sun. Lunch and a long rest, then the grassland side in the afternoon.' },
      { n: '3', title: 'The best hour, once more', text: 'A short last walk at first light, breakfast, and onward to Agra, Ranthambore or Delhi.' },
    ],
    placesTitle: 'Birds you may meet', places: [
      ['Sarus crane', 'The tallest flying bird in the world. It pairs for life, and you usually see two.'],
      ['Painted storks and herons', 'They nest together in hundreds in the trees, from the rains into early winter.'],
      ['Winter ducks and geese', 'From October they arrive from Central Asia and Siberia, and stay until the end of February.'],
    ],
    reach: ['About 55 km from Agra by road, and close to Fatehpur Sikri.', 'Bharatpur has a station on the main line between Delhi and Mumbai. Ranthambore is a morning’s drive.'],
    when: ['October to March for winter birds, with November to February at its best.', 'July to September is the season of nests, for guests who do not mind heat and rain.'],
    know: ['No private vehicles go beyond the first gate, which is exactly why it is so peaceful.', 'The Siberian crane, once its most famous guest, has not come since the early 2000s.', 'Bring binoculars if you have them. In December and January, dress warmly.'],
    included: ['Two nights near the park, with breakfast and dinner.', 'A bird guide for every session, and cycle rickshaws.', 'Park entry on all three days.'],
    faqs: [
      { question: 'Is Bharatpur a jeep safari?', answer: 'No. Keoladeo National Park has no jeeps inside. You explore on foot, by bicycle or by cycle rickshaw, which suits birds and people much better.' },
      { question: 'What is the best time for birding at Bharatpur?', answer: 'November to February, when the winter ducks and geese are here. July to September is good for nesting storks and herons.' },
      { question: 'How far is Bharatpur from Agra?', answer: 'About 55 km, a little over an hour by road. Fatehpur Sikri is on the way and makes a good stop.' },
      { question: 'Does the Siberian crane still come to Bharatpur?', answer: 'No. The last ones were seen in the early 2000s. We tell you now so that you can enjoy the sarus cranes, which live here all year.' },
      { question: 'Is one day enough?', answer: 'One day is lovely if that is all you have. Two nights give you two sunrises, and sunrise is when Keoladeo is at its best.' },
    ],
    related: ['agra', 'ranthambore', 'golden-triangle'], sources: [
      { label: 'UNESCO: Keoladeo National Park', href: 'https://whc.unesco.org/en/list/340' },
    ],
  },
  {
    id: 'satpura', group: 'wildlife', href: '/tiger-safari-tours/extension-for-satpura/',
    name: 'Satpura on Foot and by Boat', h1: 'Satpura Safari Extension',
    title: 'Satpura Safari Extension: 4 Days by Jeep, Boat and Foot',
    description: 'Add four days in Satpura Tiger Reserve, where you can walk, take a boat and drive in one trip. Sloth bears, leopards, few jeeps, and a full day plan.',
    subtitle: 'Step down from the jeep, and into the forest',
    days: 4, route: 'Bhopal, both ways', months: 'October to June', pairs: 'Pench, Kanha',
    card: 'The forest for people who have already seen a tiger and now want to feel the jungle. You walk in it, float beside it, and hear far more than you see.',
    strip: [stockShot('satpura-denwa-river'), own(owlFlight, 'A large owl flying between leafy branches with its wings spread'), own(slothBear, 'A sloth bear walking on a forest track, with a tiger watching behind it'), own(satpuraTrack, 'A safari track running through tall forest in soft light')],
    planPhoto: own(dholes, 'A pack of Indian wild dogs sitting together and looking at the camera'),
    overviewTitle: 'The forest you feel under your feet',
    lede: [
      'In most tiger reserves your feet never touch the ground. In Satpura you walk behind a guide on a narrow path, and suddenly every leaf matters. He crouches, puts a finger beside a fresh print, and looks up at you.',
      'Satpura Tiger Reserve covers about 2,133 square kilometres of hills, gorges and river in Madhya Pradesh, and it is one of the very few places in India where you can walk, take a boat and drive in the same trip. Our extension takes four days and three nights from Bhopal, and it follows <a href="/tours/pench/">Pench</a> or <a href="/tours/kanha/">Kanha</a> beautifully.',
    ],
    points: [
      { lead: 'Three ways to be there.', text: 'By jeep, on foot and on the water, with a naturalist who loves small things as much as big ones.' },
      { lead: 'Very few other people.', text: 'Far fewer vehicles than in Kanha or Bandhavgarh. You often have a valley to yourself.' },
      { lead: 'Bears, dogs and leopards.', text: 'Sloth bears live in these rocks. Tigers are here too, but Satpura asks for patience.' },
    ],
    facts: [['Reserve', 'About 2,133 sq km, Madhya Pradesh'], ['From Bhopal', 'About four hours by road']],
    plan: [
      { n: '1', title: 'Across the Denwa', text: 'About four hours from Bhopal to your lodge by the water. In the afternoon a boat takes you over the river to the park, and a jeep is waiting on the other side.' },
      { n: '2', title: 'Hills by jeep, river by boat', text: 'A morning drive for gaur, sloth bear and giant squirrel. In the afternoon you go out by canoe or boat, close to the banks, for crocodiles, storks and deer that come down to drink.' },
      { n: '3', title: 'On foot', text: 'A guided walk in the early morning, slow and quiet, with a forest guard and a naturalist. Rest through the heat, then one more jeep drive in a different part of the forest.' },
      { n: '4', title: 'A last morning', text: 'A final drive or a birdwatching walk near the lodge, breakfast, and the road to Bhopal, Pench or Kanha.' },
    ],
    placesTitle: 'What to look for', places: [
      ['Sloth bear', 'Shaggy, busy and short-sighted. The rocky hills here are among the best places to find one.'],
      ['Indian giant squirrel', 'Red, cream and almost a metre long with its tail. Look up.'],
      ['Life on the Denwa', 'Crocodiles, otters if you are lucky, and in winter a great many ducks and storks.'],
    ],
    reach: ['Bhopal is the nearest airport, about four hours by road. Pipariya is the closest station.', 'From Pench or Kanha you come by road, which takes most of a day.'],
    when: ['Open from October to June. November to February is best for walking.', 'March to June is hot, but bears and leopards come to water more often.'],
    know: ['There are no night safaris. Madhya Pradesh stopped them in all its tiger reserves in December 2025, and older pages that offer them are out of date.', PHONES, 'Walks and boats depend on weather, water level and permits. We book them early and keep a second plan.'],
    included: ['Three nights at a lodge near the river, with all meals.', 'Private jeep drives, one guided walk and one boat or canoe outing.', 'Park permits, a naturalist, and transfers from and to Bhopal.'],
    faqs: [
      { question: 'Can you really walk in Satpura?', answer: 'Yes. Satpura is one of the few Indian tiger reserves that allows guided walks, always with a trained guide and a forest guard. It is calm and careful, and nobody needs to be an athlete.' },
      { question: 'Is Satpura good for seeing tigers?', answer: 'Tigers live here, but the forest is hilly and large and you meet them less often than in Kanha or Bandhavgarh. Come for the walking, the bears and the quiet, and see tigers in another park on the same trip.' },
      { question: 'Does Satpura have night safaris?', answer: 'No longer. Madhya Pradesh ended night safaris in its tiger reserves from 1 December 2025, after a Supreme Court order. You have early mornings and late afternoons instead.' },
      { question: 'How do I join Satpura to Pench or Kanha?', answer: 'By private road transfer. We usually place Satpura last, when you are ready to slow down, and you fly home from Bhopal.' },
      { question: 'When is the best time to visit Satpura?', answer: 'November to February for walks and birds, March to May for bears and leopards. The park closes for the monsoon.' },
    ],
    related: ['nagzira', 'khajuraho', 'corbett'], sources: [
      { label: 'Incredible India: Satpura National Park', href: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/pachmarhi/satpura-national-park' },
      { label: 'RoundGlass Sustain: guide to Satpura', href: 'https://roundglasssustain.com/habitats/guide-satpura-national-park' },
      { label: 'Supreme Court of India: judgment of 17 November 2025 (PDF)', href: 'https://api.sci.gov.in/supremecourt/1995/2997/2997_1995_1_1501_66003_Judgement_17-Nov-2025.pdf' },
    ],
  },
  {
    id: 'gir', group: 'wildlife', href: `${hub}gir-lion/`,
    name: 'Gir and the Asiatic Lion', h1: 'Gir Lion Safari Extension',
    title: 'Gir Lion Safari Extension: 4-Day Tour From Rajkot',
    description: 'Add four days in Gir, Gujarat, the last wild home of the Asiatic lion. Private jeep safaris in the forest, a day plan, season dates and honest answers.',
    subtitle: 'The last lions of Asia',
    days: 4, route: 'Rajkot, both ways', months: '16 October to 15 June', pairs: 'Any safari, by air',
    card: 'The only wild lions outside Africa live here in Gujarat. The 2025 count found 891 of them. See a tiger and a lion on the same journey and you have done what India alone makes possible.',
    strip: [stockShot('gir-asiatic-lion'), own(lionFace, 'Close portrait of a male Asiatic lion in warm light'), own(lionCub, 'A young Asiatic lion looking straight at the camera'), stockShot('gir-leopard-tree')],
    planPhoto: own(lionCubGrass, 'A lion cub sitting in tall golden grass'),
    overviewTitle: 'You hear him before you see him',
    lede: [
      'It begins as a low sound, somewhere behind the teak trees. The driver turns off the engine. The roar comes again, closer, and you feel it in the seat of the jeep.',
      'By the end of the nineteenth century only a few dozen Asiatic lions were left. In May 2025 the count was 891, all of them in this corner of Gujarat. Our Gir extension takes four days and three nights, from Rajkot, with up to six drives in the forest. It is the one place on earth where you can still see them wild.',
    ],
    points: [
      { lead: 'A tiger and a lion in one trip.', text: 'India is the only country where you can see both in the wild.' },
      { lead: 'The real forest.', text: 'We drive in the sanctuary itself. Devalia, a fenced park nearby, is something else, and we tell you so.' },
      { lead: 'People of the forest.', text: 'Maldhari herders still live among the lions with their buffaloes. Your guide can introduce you.' },
    ],
    facts: [['Lions', '891 in the May 2025 count, across Gujarat'], ['From Rajkot', 'About 160 km by road']],
    plan: [
      { n: '1', title: 'Rajkot to Sasan Gir', text: 'You fly into Rajkot and drive about 160 km. Tea, a rest, and an introduction to the forest by your naturalist. If your flight comes in early there is time for an afternoon drive.' },
      { n: '2', title: 'Teak forest at sunrise', text: 'A morning drive on one of the forest routes, when lions are still walking. Breakfast at the lodge, a long quiet noon, and a second route in the afternoon.' },
      { n: '3', title: 'A different part of Gir', text: 'Two more drives, on routes you have not seen. In between, visit a Maldhari family or the river, where marsh crocodiles sleep on the banks.' },
      { n: '4', title: 'One last roar', text: 'A final morning drive and breakfast, then the road to Rajkot for your flight. Diu and its beaches are close by if you want two days of sea.' },
    ],
    placesTitle: 'Who you may meet', places: [
      ['Asiatic lion', 'A little smaller than its African cousin, with a shorter mane and a fold of skin along the belly.'],
      ['Leopard', 'Gir has many of them. They stay out of the lions’ way, often up in a tree.'],
      ['The Maldharis', 'A herding people who have lived in this forest for generations.'],
    ],
    reach: ['Rajkot is the best connected airport, about 160 km away. Diu is nearer, with fewer flights.', 'From a tiger park you fly through Mumbai, Delhi or Ahmedabad. We plan it as one easy travel day.'],
    when: ['Open from 16 October to 15 June, and closed during the monsoon.', 'December to March is the most pleasant. April to June is very hot, but lions stay close to water.'],
    know: ['Permits are limited and go quickly around Diwali, Christmas and long weekends. Send us your ID or passport details early.', 'Devalia is a fenced area with an almost sure sighting. It is fine for a short visit, but it is not a wild safari.', 'Lion sightings are more frequent than tiger sightings, though never certain.'],
    included: ['Three nights at Sasan Gir, with all meals.', 'Up to six drives in a private jeep, with permits and a forest guide.', 'Transfers from and to Rajkot.'],
    faqs: [
      { question: 'Is Gir the only place to see Asiatic lions?', answer: 'Yes. All wild Asiatic lions live in and around Gir in Gujarat. The count of May 2025 found 891.' },
      { question: 'How many days do I need in Gir?', answer: 'Two or three nights. Three nights give you up to six drives on different routes, which is a very good try for lions and leopards.' },
      { question: 'When is Gir National Park closed?', answer: 'From 16 June to 15 October each year, for the monsoon.' },
      { question: 'Can I see lions and tigers in one trip?', answer: 'Yes. Visit a tiger park in Central India or Rajasthan first, then fly to Rajkot for Gir. Allow about ten days for both.' },
      { question: 'What is the difference between Gir and Devalia?', answer: 'Gir sanctuary is open forest where lions roam free. Devalia is a fenced area close to Sasan where animals are easy to find. This trip is planned around the sanctuary.' },
    ],
    related: ['bera', 'ranthambore', 'kuno'], sources: [
      { label: 'Gujarat Forest Department: about Gir', href: 'https://girlion.gujarat.gov.in/AboutGir.aspx' },
      { label: 'Gujarat Tourism: Gir National Park', href: 'https://www.gujarattourism.com/saurashtra/gir-somnath/gir-national-park1.html' },
      { label: 'Mongabay India: the 2025 lion count', href: 'https://india.mongabay.com/short-article/2025/06/asiatic-lion-population-has-grown-172-in-25-years/' },
    ],
  },
  {
    id: 'ranthambore', group: 'wildlife', href: '/tiger-safari-tours/extension-for-ranthambore/',
    name: 'Ranthambore', h1: 'Ranthambore Safari Extension',
    title: 'Ranthambore Safari Extension: 4-Day Tiger Tour',
    description: 'Add a four-day Ranthambore tiger safari to Delhi, Agra and Jaipur: private jeep drives, lakes and a thousand-year-old fort, with a full day plan.',
    subtitle: 'Tigers among lakes and ruins',
    days: 4, route: 'Jaipur or Sawai Madhopur', months: 'October to June', pairs: 'Golden Triangle, Bharatpur',
    card: 'Tigers walk past lakes, old gateways and a fort more than a thousand years old. It is the easiest tiger forest to join with the Taj and Jaipur.',
    strip: [stockShot('ranthambore-tiger-roots'), stockShot('ranthambore-machli-t16'), stockShot('ranthambore-arrowhead-t84', 'left'), stockShot('ranthambore-tiger-safari-gypsy')],
    planPhoto: stockShot('ranthambore-ustad-t24-face'),
    overviewTitle: 'A kingdom, given back to its tigers',
    lede: [
      'Kings once hunted here. Today a tigress drinks from their lake, rests in the shade of their pavilion, and walks along a wall that nobody has guarded for centuries.',
      'Ranthambore lies between Agra and Jaipur, so it is the simplest way to add tigers to a journey through the north. Our extension takes four days and three nights, with up to six drives. It joins <a href="/safari-extension-tours/golden-triangle/">the Golden Triangle</a> and <a href="/tiger-safari-tours/extension-for-bharatpur/">Bharatpur</a> by road.',
    ],
    points: [
      { lead: 'Tigers in the open.', text: 'Dry forest and wide lakes mean long, clear views when the moment comes.' },
      { lead: 'Zones chosen with care.', text: 'The park has ten. We ask for the lake zones first and book as soon as permits open.' },
      { lead: 'A fort in the middle.', text: 'Climb it between drives. It is part of a UNESCO World Heritage Site, and the view is wonderful.' },
    ],
    facts: [['Zones', 'Ten, with the lakes in the central ones'], ['Nearest station', 'Sawai Madhopur']],
    plan: [
      { n: '1', title: 'Arrive, and go straight out', text: 'By train to Sawai Madhopur, or by road from Jaipur or Agra. After lunch you take your first drive, while the fort walls catch the last sun.' },
      { n: '2', title: 'The lakes', text: 'Morning and afternoon drives. If we have the lake zones, you may watch deer step into the water while something in the grass watches them.' },
      { n: '3', title: 'The fort, and another zone', text: 'A second day with two drives in different country, among rocky hills and dry streams. In between, climb to the fort and its old temple, or stay by the pool.' },
      { n: '4', title: 'One last sunrise', text: 'A final morning drive and breakfast, then Jaipur, Bharatpur, Agra or the train to Delhi.' },
    ],
    placesTitle: 'Why people come back', places: [
      ['Machli’s country', 'She was perhaps the most photographed tigress in the world, and lived to about nineteen. Many of today’s tigers are her family.'],
      ['The lakes', 'Padam Talab and its neighbours, with crocodiles, water birds and an old lodge on the shore.'],
      ['The fort', 'It has stood on its cliff for about a thousand years, and people still walk up to pray there.'],
    ],
    reach: ['Sawai Madhopur is on the main line between Delhi and Mumbai. Jaipur is the nearest large airport.', 'By road from Agra it is about 265 km, five to six hours, with Bharatpur on the way.'],
    when: ['October to June. In April and May it is very hot, and tigers stay near the lakes.', 'Zones 1 to 5 close from July to September. Zones 6 to 10 can stay open.'],
    know: ['Permits for the best zones go quickly. Tell us your dates as early as you can, with passport details.', PHONES, 'Winter mornings in an open jeep are truly cold. Bring gloves and a hat.'],
    included: ['Three nights at a lodge near the park, with all meals.', 'Up to six drives, with permits and a naturalist.', 'Transfers from the station, or by road from Jaipur or Agra.'],
    faqs: [
      { question: 'How do I add Ranthambore to Delhi, Agra and Jaipur?', answer: 'Travel from Agra to Ranthambore, spend two or three nights there, and go on to Jaipur. It sits between the two, so you do not lose a day.' },
      { question: 'How many safaris should I take in Ranthambore?', answer: 'At least four. Three nights give you up to six, in several zones, which is a much better chance than one or two.' },
      { question: 'What is the best time to visit Ranthambore?', answer: 'November to February for comfort, April to June for tigers near water. The main zones are closed from July to September.' },
      { question: 'Is it a jeep or a larger vehicle?', answer: 'Both run in the park: a jeep for six and an open canter for about twenty. We always ask for the jeep, and book it for you alone whenever we can.' },
      { question: 'How is it different from Tadoba or Bandhavgarh?', answer: 'Ranthambore is drier and more open, with lakes and ruins, and it is close to Jaipur. The Central India parks have deeper forest and are quieter to travel through. We know both and will help you choose.' },
    ],
    related: ['golden-triangle', 'bharatpur', 'kuno'], sources: [
      { label: 'UNESCO: Hill Forts of Rajasthan, including Ranthambore', href: 'https://whc.unesco.org/en/list/247' },
      { label: 'Supreme Court of India: judgment of 17 November 2025 (PDF)', href: 'https://api.sci.gov.in/supremecourt/1995/2997/2997_1995_1_1501_66003_Judgement_17-Nov-2025.pdf' },
    ],
  },
  {
    id: 'corbett', group: 'wildlife', href: `${hub}jim-corbett/`,
    name: 'Jim Corbett', h1: 'Jim Corbett Safari Extension',
    title: 'Jim Corbett Safari Extension: 4-Day Tour From Delhi',
    description: 'Add four days in Jim Corbett National Park, six hours from Delhi: elephants, tigers and Himalayan foothills, zone advice, season dates and a day plan.',
    subtitle: 'Where the plains end and the Himalaya begins',
    days: 4, route: 'Delhi, both ways', months: 'Mid-November to mid-June', pairs: 'Agra, Golden Triangle',
    card: 'India’s oldest national park, where the Himalaya begins. Wide grassland, a blue river, and elephants crossing it in a line.',
    strip: [stockShot('corbett-dhikala-grassland'), own(elephantsLake, 'Elephants and deer on the shore of a blue lake below forested hills'), own(corbettTiger, 'A tiger walking over river stones'), own(elephantHills, 'Wild elephants beside a lake with forested hills behind them')],
    planPhoto: own(elephantsWater, 'A family of elephants beside calm water at dusk'),
    overviewTitle: 'Big sky, blue hills, and a line of elephants',
    lede: [
      'After hours of flat fields, the road begins to climb. The air smells of sal trees. Then the forest opens onto a wide yellow plain with a river in it, and beyond the river are the first hills of the Himalaya.',
      'Jim Corbett became India’s first national park in 1936. It is about six hours from Delhi by road, which makes it the easiest forest to add if you are flying in or out of the capital. Our extension takes four days and three nights, with up to six drives.',
    ],
    points: [
      { lead: 'Elephants and tigers together.', text: 'Few parks in India give you both so naturally, and with such a view.' },
      { lead: 'The right zone for your month.', text: 'Each has its own dates. We choose for you and explain why.' },
      { lead: 'Dhikala if we can.', text: 'The heart of the park, with simple rooms above the river. Permits are few, so we ask early.' },
    ],
    facts: [['Oldest national park in India', 'Founded in 1936'], ['From Delhi', 'About six hours by road']],
    plan: [
      { n: '1', title: 'Delhi to the foothills', text: 'An early start and about six hours by road, with a good lunch on the way. If we arrive in time you take a first drive in the afternoon. If not, a walk by the Kosi river.' },
      { n: '2', title: 'Sal forest and grassland', text: 'Out at dawn, when tiger prints on the road are still sharp. Breakfast and rest, then a second drive as the elephants move towards the water.' },
      { n: '3', title: 'A second zone', text: 'A different gate and a different mood, with deep forest, stony streams and a great number of birds. Two drives, and an evening by the fire.' },
      { n: '4', title: 'Last morning, then Delhi', text: 'One more drive and a late breakfast. You are back in Delhi by evening, or on the road to Agra, about 350 km away.' },
    ],
    placesTitle: 'The zones, simply', places: [
      ['Dhikala', 'Open from about 15 November to 15 June. Grassland, river and the best chance of elephants.'],
      ['Bijrani', 'Open from about 15 October to 30 June. Sal forest and good tiger country, close to Ramnagar.'],
      ['Jhirna and Dhela', 'Open all year. A sensible choice outside the main season.'],
    ],
    reach: ['Ramnagar is the gateway town, about six hours from Delhi by road. There is also a train.', 'Pantnagar is the nearest airport, about two hours away, with few flights.'],
    when: ['Mid-November to mid-June, when Dhikala is open.', 'March to June is hot and best for elephants and tigers near water. December and January are cold and often misty.'],
    know: ['Zone dates are set again each year, and we check them before you pay.', PHONES, 'Rooms inside the park are plain, with simple vegetarian food and no alcohol. The view makes up for it.'],
    included: ['Three nights near Ramnagar, or inside the park if permits allow, with all meals.', 'Up to six drives in a private jeep, with permits and a guide.', 'Private car from and to Delhi.'],
    faqs: [
      { question: 'How far is Jim Corbett from Delhi?', answer: 'About 275 km, which takes around six hours by car. There are also trains from Delhi to Ramnagar.' },
      { question: 'Which Corbett zone is best?', answer: 'Dhikala, for the landscape and the elephants. Permits are hard to get, so we also plan Bijrani, which is very good for tigers and easier to reach.' },
      { question: 'Can I stay inside the park?', answer: 'Yes, in the forest rest house at Dhikala, if a room is available on your dates. It is simple and unforgettable. We suggest one night there and two in a comfortable lodge.' },
      { question: 'Can I combine Corbett with the Taj Mahal?', answer: 'Yes. Agra is about 350 km from Corbett, a day by road. Our 14-day journey joins Corbett, the Taj, Ranthambore and Jaipur.' },
      { question: 'Is Corbett open in the monsoon?', answer: 'Jhirna and Dhela usually stay open, apart from days of heavy rain. Dhikala and Bijrani are closed.' },
    ],
    related: ['agra', 'golden-triangle', 'ranthambore'], sources: [
      { label: 'Corbett Tiger Reserve: official site', href: 'https://www.corbettgov.org/' },
      { label: 'Supreme Court of India: judgment of 17 November 2025 (PDF)', href: 'https://api.sci.gov.in/supremecourt/1995/2997/2997_1995_1_1501_66003_Judgement_17-Nov-2025.pdf' },
    ],
  },
  {
    id: 'nagzira', group: 'wildlife', href: `${hub}nagzira/`,
    name: 'Nagzira', h1: 'Nagzira Safari Extension',
    title: 'Nagzira Safari Extension: 4-Day Tour From Nagpur',
    description: 'Add four quiet days in Nagzira, three hours from Nagpur: forest lakes, leopards, wild dogs and few jeeps. Easy to join with Tadoba or Pench safaris.',
    subtitle: 'Our quiet neighbour',
    days: 4, route: 'Nagpur, both ways', months: 'October to June', pairs: 'Tadoba, Pench',
    card: 'Our quiet neighbour. Hills, bamboo and a chain of forest lakes, with far fewer jeeps than Tadoba. Come here to rest your ears.',
    strip: [own(osprey, 'An osprey in flight over a forest lake'), own(leopardFace, 'A leopard walking out of green forest towards the camera'), own(flycatcher, 'A paradise flycatcher feeding the chicks in its nest'), own(dholes, 'A pack of Indian wild dogs sitting together and looking at the camera')],
    planPhoto: own(leopardTrack, 'A leopard at the edge of a wet track in green forest'),
    overviewTitle: 'For people who love the forest itself',
    lede: [
      'Some forests want to impress you. Nagzira does not try. You sit beside a lake in the hills, the driver turns off the engine, and by the second drive you begin to notice how much a forest says when nobody is talking.',
      'Nagzira is part of the Nawegaon-Nagzira Tiger Reserve in eastern Maharashtra, about three hours from Nagpur. Our extension takes four days and three nights, with up to six drives, and it follows <a href="/tours/tadoba/">Tadoba</a> or <a href="/tours/pench/">Pench</a> without a flight.',
    ],
    points: [
      { lead: 'Close to home.', text: 'We are based in Nagpur. It is our own side of the country, and we are never far from you.' },
      { lead: 'Slow drives.', text: 'With few vehicles you can sit by a lake for an hour, and we often do.' },
      { lead: 'A gentle end.', text: 'After the excitement of Tadoba, this is where the trip breathes out.' },
    ],
    facts: [['From Nagpur', 'About three hours by road'], ['Closed', 'Every Thursday']],
    plan: [
      { n: '1', title: 'Nagpur to Nagzira', text: 'About three hours by road through rice country. Lunch at the lodge and a first drive in the afternoon, into hills covered with bamboo.' },
      { n: '2', title: 'The forest lakes', text: 'A morning drive to the lakes in the middle of the reserve, where everything comes to drink. Rest, read, sleep. A second drive before sunset.' },
      { n: '3', title: 'Another gate', text: 'We change gates if permits allow. Look for wild dogs, gaur and sloth bear, and for the leopard that has already seen you.' },
      { n: '4', title: 'One more sunrise', text: 'A last drive, a big breakfast, and Nagpur by afternoon for your flight or your next forest.' },
    ],
    placesTitle: 'What Nagzira gives you', places: [
      ['Lakes in the hills', 'Water all year, and the reason animals and birds gather here.'],
      ['Leopards and wild dogs', 'Both live here, along with gaur, sloth bear and some tigers.'],
      ['Birds', 'Ospreys, hornbills, pittas before the rains, and sarus cranes in the fields near Gondia.'],
    ],
    reach: ['Nagpur airport is about three hours away by road. Gondia is the nearest station.', 'From Pench or Tadoba we drive you by way of Nagpur, in half a day or a little more.'],
    when: ['October to June. The reserve closes for the monsoon.', 'March to June is best for sightings, when the lakes draw everything in. November to February is cool and full of birds.'],
    know: ['Nagzira is closed every Thursday, so we count your days around it.', PHONES, 'There are few lodges and they are simple. If you want five stars, stay at Tadoba or Pench and visit for a day.'],
    included: ['Three nights at a lodge near the reserve, with all meals.', 'Up to six drives in a private jeep, with permits and a guide.', 'Private car from and to Nagpur.'],
    faqs: [
      { question: 'Is Nagzira worth visiting after Tadoba?', answer: 'Yes, if you enjoy the forest itself. Tadoba gives you a better chance of tigers. Nagzira gives you silence, lakes, leopards and birds.' },
      { question: 'Which day is Nagzira closed?', answer: 'Thursday, every week. It also closes for the monsoon, roughly from July to September.' },
      { question: 'How far is Nagzira from Nagpur?', answer: 'About three hours by road. We bring you there and back in a private car.' },
      { question: 'Are there tigers in Nagzira?', answer: 'Yes, a small number. You may see one, but please come for the whole forest and not only for that.' },
      { question: 'Can I visit for two days only?', answer: 'Yes. One night and two or three drives work well between Pench and Tadoba. Tell us your dates and we fit it in.' },
    ],
    related: ['satpura', 'khajuraho', 'gir'], sources: [
      { label: 'National Tiger Conservation Authority: Status of Tigers 2022 (PDF)', href: 'https://ntca.gov.in/assets/uploads/Reports/AITM/status_of_tiger-copredators-2022.pdf' },
      { label: 'Supreme Court of India: judgment of 17 November 2025 (PDF)', href: 'https://api.sci.gov.in/supremecourt/1995/2997/2997_1995_1_1501_66003_Judgement_17-Nov-2025.pdf' },
    ],
  },
  {
    id: 'kaziranga', group: 'north-east', href: `${hub}kaziranga-rhino/`,
    name: 'Kaziranga and its Rhinos', h1: 'Kaziranga Rhino Safari Extension',
    title: 'Kaziranga Rhino Safari Extension: 4-Day Tour',
    description: 'Add four days in Kaziranga, Assam, home to 2,613 one-horned rhinos: private jeep safaris in different ranges, best months, travel advice and a day plan.',
    subtitle: 'Mist, tall grass, and something very large',
    days: 4, route: 'Guwahati or Jorhat', months: 'November to April', pairs: 'Any safari, by air',
    card: 'Mist lifts from the tall grass and a shape you took for a rock begins to walk. One-horned rhinos, wild elephants and water buffalo often share one view.',
    strip: [stockShot('kaziranga-rhino-calf'), stockShot('kaziranga-elephants'), own(rhinoTrack, 'A one-horned rhinoceros walking down a forest track towards the camera'), stockShot('kaziranga-rhino-closeup')],
    planPhoto: own(rhinoGrass, 'A one-horned rhinoceros standing in open grass near the forest'),
    overviewTitle: 'The animal that looks older than the world',
    lede: [
      'You smell wet grass first. Then the mist moves, and what you thought was a rock lifts its head. It has folds like armour and very small, calm eyes. It goes on eating.',
      'Kaziranga lies on the flood plain of the Brahmaputra in Assam. The count of 2022 found 2,613 one-horned rhinos here, more than anywhere else on earth. Our extension takes four days and three nights with up to six drives, and you can go on to the <a href="/safari-extension-tours/hollongapar-gibbon/">gibbon forest</a> and <a href="/safari-extension-tours/majuli-island/">Majuli island</a>.',
    ],
    points: [
      { lead: 'So much in one view.', text: 'Rhinos, elephants, water buffalo and swamp deer, sometimes all before breakfast.' },
      { lead: 'Different ranges, different moods.', text: 'Open grassland on one day, lakes and tall trees on the next.' },
      { lead: 'Another India.', text: 'Tea gardens, bamboo houses and gentle food. Assam feels like a new country.' },
    ],
    facts: [['Rhinos', '2,613 in the 2022 count'], ['From Guwahati', 'About five hours by road']],
    plan: [
      { n: '1', title: 'Into Assam', text: 'You land in Guwahati or Jorhat and drive along the edge of the park, where rhinos can sometimes be seen from the road. If you arrive early there is an afternoon drive. Otherwise tea, from the garden next door.' },
      { n: '2', title: 'Rhinos in the mist', text: 'A morning drive in the central range, when the grass is silver with dew. Lunch and a rest. In the afternoon, the western range, where rhinos often graze in the open.' },
      { n: '3', title: 'The quiet east', text: 'A longer drive to the eastern range, for lakes, pelicans and eagles, and perhaps a tiger’s print on the sand. A walk in a tea garden in between.' },
      { n: '4', title: 'One more morning', text: 'A last drive and breakfast. Then the airport, or two more hours of road to the gibbons.' },
    ],
    placesTitle: 'Who shares the grass', places: [
      ['One-horned rhinoceros', 'Fewer than two hundred were left in Assam a century ago. Kaziranga was protected to save them.'],
      ['Elephants and wild buffalo', 'Large herds of both, often at the same water.'],
      ['Tigers and birds', 'Tigers are many here but well hidden by the grass. In winter the lakes are full of geese, storks and pelicans.'],
    ],
    reach: ['Jorhat is the nearest airport. Guwahati has more flights and is about five hours away by road.', 'From a tiger park you fly through Delhi or Kolkata, so allow one full travel day.'],
    when: ['November to April. The park floods in the monsoon and closes.', 'From February the tall grass is burnt and new shoots come up, so animals are easier to see. December mornings can be foggy.'],
    know: [PHONES, 'Winter mornings are cold in an open jeep, and it gets dark by five.', 'Rhinos have right of way. Your driver keeps his distance and never hurries one.'],
    included: ['Three nights near the park, with all meals.', 'Up to six drives in a private jeep, with permits and a guide.', 'Transfers from and to Guwahati or Jorhat.'],
    faqs: [
      { question: 'What is the best time to visit Kaziranga?', answer: 'November to April. February and March are especially good, because the grass is short and the days are warm.' },
      { question: 'Will I see a rhino in Kaziranga?', answer: 'Very likely, though no wild animal is guaranteed. The 2022 count found 2,613 in the park, and they graze in open country.' },
      { question: 'How many days do I need?', answer: 'Three nights, so that you can visit three different ranges. With two or three more days, add the gibbons and Majuli island.' },
      { question: 'Which airport is best for Kaziranga?', answer: 'Jorhat is closer. Guwahati has more flights. We often plan one for arrival and the other for departure, so that you never drive the same road twice.' },
      { question: 'Can I combine it with a tiger safari in Central India?', answer: 'Yes, by air through Kolkata or Delhi. Keep one day for travel. Together they make a wonderful two weeks.' },
    ],
    related: ['gibbon', 'majuli', 'gir'], sources: [
      { label: 'WWF India: the 2022 rhino count', href: 'https://wwfindia.org/news_facts/feature_stories/the_greater_one_horned_rhino_estimation' },
      { label: 'UNESCO: Kaziranga National Park', href: 'https://whc.unesco.org/en/list/337' },
    ],
  },
  {
    id: 'gibbon', group: 'north-east', href: `${hub}hollongapar-gibbon/`,
    name: 'Hollongapar Gibbon Forest', h1: 'Hollongapar Gibbon Extension',
    title: 'Hollongapar Gibbon Sanctuary Extension: 2-Day Tour',
    description: 'Two days in Hollongapar Gibbon Sanctuary, Assam: a dawn walk to hear India’s only apes sing, forest guides, and an easy link to Kaziranga and Majuli.',
    subtitle: 'At dawn, the whole forest sings',
    days: 2, route: 'Kaziranga to Jorhat', months: 'November to April', pairs: 'Kaziranga, Majuli',
    card: 'Only 21 square kilometres of forest, and at dawn it sings. Hoolock gibbons, India’s only apes, call to each other in pairs from the highest trees.',
    strip: [stockShot('hollongapar-hoolock-gibbons'), stockShot('hollongapar-gibbon-female'), stockShot('hollongapar-gibbon-leap'), stockShot('hollongapar-gibbon-male')],
    planPhoto: { photo: stockFiles['../assets/stock/hollongapar-gibbon-male-stock-02.webp'].default, alt: (stockCredits as Record<string, Credit>)['hollongapar-gibbon-male-stock-02'].alt, credit: (stockCredits as Record<string, Credit>)['hollongapar-gibbon-male-stock-02'].credit },
    overviewTitle: 'A song you will try to describe, and fail',
    lede: [
      'It starts with one voice, high and rising. A second one answers. Then the whole canopy seems to join in, and you stand in the half dark with your head back and your mouth open.',
      'Hollongapar Gibbon Sanctuary is a small island of rainforest among the tea gardens near Jorhat. About 21 square kilometres are home to the hoolock gibbon, India’s only ape, and to six other kinds of primates. Our extension takes two days and one night, and it fits perfectly between <a href="/safari-extension-tours/kaziranga-rhino/">Kaziranga</a> and <a href="/safari-extension-tours/majuli-island/">Majuli</a>.',
    ],
    points: [
      { lead: 'You go on foot.', text: 'No jeeps. Only you, a naturalist and a forest guard, on a soft path under giant trees.' },
      { lead: 'They live in families.', text: 'A black father, a golden mother and a small one between them. You learn to tell who is singing.' },
      { lead: 'You help by coming.', text: 'This forest is small and surrounded. Visitors are one good reason to keep it standing.' },
    ],
    facts: [['Forest', 'About 21 sq km'], ['Primates', 'Seven species, one of them an ape']],
    plan: [
      { n: '1', title: 'From the grass to the great trees', text: 'You leave Kaziranga after breakfast and drive for two to three hours, past one tea garden after another. After lunch your forest guide takes you on a first walk, to learn the paths and to look for macaques, giant squirrels and hornbills.' },
      { n: '2', title: 'The morning song', text: 'You are among the trees at first light. When the gibbons begin to call, the guide leads you towards them, quietly. You may watch a family swing through the branches above your head. Breakfast, and then Jorhat airport, about 25 km away, or the ferry to Majuli.' },
    ],
    placesTitle: 'Who lives in the canopy', places: [
      ['Western hoolock gibbon', 'It almost never comes to the ground. Males are black with white eyebrows, females are golden brown.'],
      ['Six more primates', 'Stump-tailed, pig-tailed, rhesus and Assamese macaques, capped langurs, and the slow loris, which wakes only at night.'],
      ['Birds and elephants', 'Hornbills and woodpeckers above, and now and then the fresh prints of a wild elephant on the path.'],
    ],
    reach: ['About 25 km from Jorhat, which has an airport and a railway station.', 'From Kaziranga it is a little over 100 km by road. Allow two to three hours.'],
    when: ['November to April, when the paths are dry.', 'Gibbons call most on clear, still mornings. In the rains there are leeches and slippery paths.'],
    know: ['Please walk softly and keep your voice low. A frightened family will not sing.', 'Wear long trousers and closed shoes, and take binoculars if you have them. The trees are very tall.', 'Lodges near the forest are simple. If you prefer more comfort, stay in Jorhat or at a tea bungalow, and start earlier.'],
    included: ['One night near the sanctuary or in Jorhat, with all meals.', 'Two guided forest walks, with entry and a forest guard.', 'Transfers from Kaziranga and to Jorhat.'],
    faqs: [
      { question: 'Where can I see gibbons in India?', answer: 'Hollongapar Gibbon Sanctuary near Jorhat in Assam is the best known place. Hoolock gibbons live only in the forests of the north-east.' },
      { question: 'Will I see the gibbons, or only hear them?', answer: 'Dawn is when they call, so that is your best chance of both. They live high up and move fast, which is why we plan one night and two walks instead of a short stop. Nobody can promise it.' },
      { question: 'How far is it from Kaziranga?', answer: 'A little over 100 km by road, two to three hours. It lies on the way to Jorhat airport.' },
      { question: 'Is the walk difficult?', answer: 'No. The forest is flat and we go slowly, for two to three hours. You only need to be able to look up for a long time.' },
      { question: 'Can children come?', answer: 'Yes, if they can walk quietly at dawn for two hours or so.' },
    ],
    related: ['kaziranga', 'majuli', 'bharatpur'], sources: [
      { label: 'BirdLife International: Hollongapar Gibbon Sanctuary', href: 'https://datazone.birdlife.org/site/factsheet/gibbon-(hollongapar)-sanctuary-iba-india' },
      { label: 'Incredible India: Hoollongapar Gibbon Sanctuary', href: 'https://www.incredibleindia.gov.in/en/assam/jorhat/hoollongapar-gibbon-sanctuary' },
    ],
  },
  {
    id: 'majuli', group: 'north-east', href: `${hub}majuli-island/`,
    name: 'Majuli River Island', h1: 'Majuli Island Extension Tour',
    title: 'Majuli Island Extension Tour: 3 Days From Jorhat',
    description: 'Three days on Majuli, a river island in the Brahmaputra: monasteries, the mask makers of Samaguri, Mising weavers and the ferry from Jorhat. Day plan.',
    subtitle: 'Go while the river still allows it',
    days: 3, route: 'Jorhat, both ways', months: 'November to March', pairs: 'Kaziranga, Hollongapar',
    card: 'You cross the Brahmaputra by ferry to an island of monasteries, mask makers and houses on stilts. The river takes a little of Majuli every year. Go while you can.',
    strip: [stockShot('majuli-stilt-huts'), stockShot('majuli-wetland-boat'), stockShot('majuli-masks-drying'), stockShot('majuli-samaguri-masks')],
    planPhoto: stockShot('majuli-fisherman'),
    overviewTitle: 'An island that lives by the river’s clock',
    lede: [
      'The ferry pulls away from the bank with motorbikes, schoolchildren and a goat. The water is so wide that for a while you cannot see the other side. When you step off, there are no traffic lights, no hurry, and someone is already offering you tea.',
      'Majuli is one of the largest river islands in the world, in the middle of the Brahmaputra in Assam. Our extension takes three days and two nights from Jorhat. You meet monks who dance, a family that makes masks, and weavers whose houses stand on stilts.',
    ],
    points: [
      { lead: 'You meet people, not exhibits.', text: 'We visit families we have asked first, with time for tea and for questions.' },
      { lead: 'Everything is slow.', text: 'Bicycles, rice fields and birds on the wetlands. Bring a book.' },
      { lead: 'It may not last.', text: 'The river washes away part of the island every year. To see it now is a privilege.' },
    ],
    facts: [['Ferry', 'From Nimati Ghat, an hour or more'], ['Known for', 'Monasteries and mask making']],
    plan: [
      { n: '1', title: 'Across the Brahmaputra', text: 'We drive from Jorhat to Nimati Ghat, about 14 km, and take the ferry. The crossing takes an hour or more, and longer when the river is low. In the evening you walk through the village near your cottage as the birds come home.' },
      { n: '2', title: 'Monks, masks and looms', text: 'Morning prayers at a satra, one of the island’s old monasteries. Then Samaguri, where masks grow from bamboo, clay and cloth into gods and demons. In the afternoon you visit a Mising family, who weave under their house, and perhaps taste their rice beer.' },
      { n: '3', title: 'Clay, fields and the boat back', text: 'Early mist over the rice fields, and the potters of Salmora, who shape clay by hand without a wheel. We take a late morning ferry to be sure of your flight from Jorhat.' },
    ],
    placesTitle: 'What to see on Majuli', places: [
      ['The satras', 'Monasteries of a gentle Vishnu faith that began here some five hundred years ago. Monks keep its dance and music alive.'],
      ['The mask makers of Samaguri', 'Their craft received India’s Geographical Indication tag in 2024. You can try one on.'],
      ['The Mising people', 'River people who fish, farm and weave, in bamboo houses built above the floods.'],
    ],
    reach: ['Fly or take a train to Jorhat. The ferry leaves from Nimati Ghat, about 14 km from town.', 'From Kaziranga or Hollongapar you come by road to the ferry in half a day.'],
    when: ['November to March, when it is dry and mild, and migratory birds are on the wetlands.', 'In November, at the full moon, the whole island performs the Raas festival for several nights. Rooms fill months ahead.'],
    know: ['Ferries run by day only, and times change with the river. We never plan a flight on the same morning.', 'Cottages are simple and clean, made of bamboo. Hot water sometimes comes in a bucket.', 'Take off your shoes at a satra, and ask before photographing monks or prayers.'],
    included: ['Two nights in a bamboo cottage or guest house, with all meals.', 'Ferry tickets and a car on the island.', 'A local guide, and visits to a satra, the mask makers and a weaving family.'],
    faqs: [
      { question: 'How do I reach Majuli island?', answer: 'By ferry from Nimati Ghat near Jorhat. The crossing takes an hour or more, depending on the river. We book your place and take you to the boat.' },
      { question: 'Is Majuli the largest river island in the world?', answer: 'It is often called that, and Guinness World Records has listed it. Others name an island in Brazil. Majuli is certainly one of the largest, and it was far bigger two centuries ago.' },
      { question: 'How many days should I spend there?', answer: 'Two nights. With only one, you would spend more time on the ferry than with the people.' },
      { question: 'What is the best time to visit?', answer: 'November to March. In the monsoon large parts of the island flood and ferries may stop.' },
      { question: 'Can I combine it with Kaziranga?', answer: 'Yes. Kaziranga, the gibbon forest and Majuli lie one after another, and together they take nine days.' },
    ],
    related: ['kaziranga', 'gibbon', 'varanasi'], sources: [
      { label: 'Incredible India: Majuli', href: 'https://www.incredibleindia.gov.in/en/assam/majuli' },
      { label: 'Incredible India: Samaguri Satra', href: 'https://www.incredibleindia.gov.in/en/assam/majuli/samaguri-satra' },
      { label: 'The Better India: the ferry from Nimati Ghat', href: 'https://thebetterindia.com/travel/nimati-ghat-ferry-majuli-island-brahmaputra-assam-travel-11880612' },
    ],
  },
];

export const extensionById = Object.fromEntries(extensions.map((item) => [item.id, item]));

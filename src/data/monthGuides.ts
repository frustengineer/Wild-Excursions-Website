/**
 * Month-by-month safari guides for Tadoba and Pench.
 *
 * One entry per month becomes one post under /blogs/<park>-in-<month>/, built by
 * articles.ts. Each month carries its own weather, forest state, wildlife notes,
 * crowd pattern and packing list, so no two pages say the same thing.
 *
 * Temperatures are deliberately given as approximate ranges, not decimals.
 * Published figures for Chandrapur and Seoni disagree by several degrees
 * depending on whether a source reports means or recorded extremes, so a
 * precise-looking number would imply an accuracy the sources do not support.
 * What a traveller needs is what to wear at 6 AM and what the afternoon feels
 * like, and that much every source agrees on.
 */

export interface MonthGuide {
  /** url fragment: 'december', 'monsoon' */
  key: string;
  /** display name: 'December', 'the monsoon' */
  label: string;
  /** used in headings and the title tag: 'December', 'the Monsoon' */
  title: string;
  prev?: string;
  next?: string;
  temps: string;
  rain: string;
  forest: string;
  crowds: string;
  /** the direct answer to "is <month> a good time to visit" */
  verdict: string;
  /** opening paragraphs, after the H1 */
  intro: string[];
  /** what the month is actually like, under its own heading */
  detail: string[];
  wildlife: string[];
  packing: string[];
  /** one practical planning line unique to the month */
  planning: string;
}

export interface ParkMonthConfig {
  park: 'tadoba' | 'pench';
  name: string;
  fullName: string;
  /** '/blogs/best-time-to-visit-tadoba/' or undefined when no hub exists yet */
  hubHref?: string;
  /** Weekly closures, which differ by park and by gate type. */
  closedDays: string;
  bookingHref: string;
  toursHref: string;
  zoneGuideHref?: string;
  tourSlugs: string[];
  /** stock slugs used in rotation for the in-body photo */
  photos: string[];
  months: MonthGuide[];
}

const coldMorning = [
  'A genuinely warm jacket, plus gloves and a cap or beanie. An open Gypsy at 30 km/h before sunrise is far colder than the thermometer suggests.',
  'Layers you can strip off by 10 AM, when the same drive turns warm.',
  'Neutral colours — khaki, olive, brown or grey. Nothing white, nothing bright.',
  'Binoculars and a long lens. Sunscreen even in winter.',
];

const hotMonth = [
  'Light, long-sleeved cotton in neutral colours — long sleeves beat sunscreen on a six-hour drive.',
  'A wide-brimmed hat, sunglasses and high-factor sunscreen.',
  'More water than you think you need, and an electrolyte sachet or two.',
  'A damp scarf or buff for the dust, and a long lens for the waterhole sits.',
];

/* ------------------------------------------------------------------ TADOBA */

const tadobaMonths: MonthGuide[] = [
  {
    key: 'october',
    label: 'October',
    title: 'October',
    next: 'november',
    temps: 'Around 20–22°C in the early morning, rising to the low 30s by afternoon',
    rain: 'The monsoon is withdrawing; a late shower is possible in the first fortnight',
    forest: 'At its greenest, with grass still tall and standing water everywhere',
    crowds: 'Low — the quietest month of the open season',
    verdict:
      'October is the best month for a quiet, beautiful Tadoba and the worst for easy tiger sightings. The core zones reopen on 1 October after the monsoon, the forest is as green as it ever gets, and there are very few vehicles. But tall grass and water in every depression mean animals have no reason to come to you.',
    intro: [
      'Tadoba’s core zones reopen on 1 October, and for the first few weeks the reserve looks nothing like the dusty teak forest in most safari photographs. The grass is shoulder-high, the nullahs are running, and everything is green.',
      'It is the quietest month of the season and the cheapest, and if you want the forest more than you want a guaranteed tiger, it is a lovely time to come.',
    ],
    detail: [
      'The trade-off is visibility. A tiger thirty metres off the track can be completely invisible in October grass, and with water standing everywhere there is no reason for anything to walk to a waterhole while you watch.',
      'Tracks can also still be soft. Some routes inside the core open late in October while the forest department finishes repairing monsoon damage, so the zones available in the first week are not always the full set.',
      'What you get in exchange is a reserve with almost nobody in it, resorts at their lowest rates of the year, and light and landscape that no other month comes close to.',
    ],
    wildlife: [
      'Tigers are present but harder to see — expect to work for a sighting rather than be handed one.',
      'Herbivores are in excellent condition after the rains, and the grasslands at Tadoba and Kolsa are full of chital and sambar.',
      'Butterflies and reptiles are at their peak, and the birding is already good before the winter migrants arrive.',
    ],
    packing: [
      'A light rain shell for the first half of the month.',
      'Insect repellent — October is the one month it genuinely matters.',
      'Neutral colours, binoculars and a long lens.',
      'Closed shoes; the ground is still damp.',
    ],
    planning:
      'Book late October rather than early if you want the full set of core routes open and the grass starting to drop.',
  },
  {
    key: 'november',
    label: 'November',
    title: 'November',
    prev: 'october',
    next: 'december',
    temps: 'Around 12–16°C at dawn, climbing to the high 20s or low 30s',
    rain: 'Effectively none',
    forest: 'Still green but opening up as the grass dries and drops',
    crowds: 'Low to moderate, rising sharply around Diwali',
    verdict:
      'November is the best-value month in Tadoba. The cold has arrived but not the crowds, the grass has started to fall so visibility is improving week by week, and resort rates are still well below the December peak. For a first Tadoba trip it is hard to beat.',
    intro: [
      'November is the month Tadoba turns from a green monsoon forest into a safari forest. The grass lies down, sightlines open, and the mornings get cold enough that tigers stay active well past sunrise.',
      'It is also the last month before the December rush, which makes it the single best value in the calendar.',
    ],
    detail: [
      'Sightings improve noticeably across the month. Early November still has cover; by the end of it the forest floor is visible and the waterholes are beginning to matter again.',
      'Diwali is the one thing to plan around. The holiday fills resorts and jeeps for about a week, and prices jump with it. Either side of that week, November is quiet.',
      'Mornings are cold without being punishing, and afternoons are genuinely pleasant — the one month where both drives are comfortable.',
    ],
    wildlife: [
      'Tiger activity picks up as temperatures fall; animals move for longer in the cool hours.',
      'Winter migrant birds begin arriving at Irai and the reserve’s lakes.',
      'Dhole packs are easier to find as the undergrowth thins.',
    ],
    packing: coldMorning,
    planning:
      'Check the Diwali dates before you book. The week around it costs what Christmas costs; the weeks either side do not.',
  },
  {
    key: 'december',
    label: 'December',
    title: 'December',
    prev: 'november',
    next: 'january',
    temps: 'Cold mornings near 10–12°C, warm sunny afternoons around 28–30°C',
    rain: 'Almost none',
    forest: 'Green early in the month, thinning noticeably by the end',
    crowds: 'High, and very high from about 20 December to 2 January',
    verdict:
      'Yes, December is one of the most pleasant months to visit Tadoba — cold mornings, mild sunny afternoons and tigers active through the day. The catch is that everyone else knows it. It is the busiest month of the year, and the Christmas to New Year window has to be booked months ahead.',
    intro: [
      'December is the month most people picture when they imagine a central Indian safari: frost-cold dawns, low golden light, a green forest and a tiger walking down a forest road because the weather is too good to sleep through.',
      'All of that is true. So is the fact that it is Tadoba’s most crowded and most expensive month, and that the last fortnight sells out long before you start looking.',
    ],
    detail: [
      'Sightings in December are steady rather than spectacular. The weather keeps animals moving for more of the day, which helps, but there is still enough cover and enough standing water that a tiger does not have to show itself.',
      'If a tiger is the only thing you care about and you can handle real heat, April and May give better odds. If you want comfortable drives, a green forest and the winter birds, December is excellent.',
      'The first two weeks are the quiet half of the month. From around the 20th, holiday crowds fill every resort and every jeep. Nagpur also hosts the Maharashtra legislature’s winter session in December, and the official visits that come with it can tighten safari availability further.',
    ],
    wildlife: [
      'Tigers are often seen walking the forest roads in the cool early hours; cubs born during the monsoon start appearing alongside their mothers.',
      'Winter migrants are in on the Tadoba and Irai lakes, and raptors are easy.',
      'Sloth bear, leopard, dhole, gaur and sambar are all active in the comfortable weather.',
    ],
    packing: coldMorning,
    planning:
      'For Christmas week, book as soon as the 120-day core permit window opens. For a quieter December at the same weather, come in the first fortnight.',
  },
  {
    key: 'january',
    label: 'January',
    title: 'January',
    prev: 'december',
    next: 'february',
    temps: 'Tadoba’s coldest month — around 8–10°C at dawn, up to about 30–32°C by mid-afternoon',
    rain: 'None; clear skies throughout',
    forest: 'Still green, with the grass drying from mid-month',
    crowds: 'High in the first week, then moderate',
    verdict:
      'January is Tadoba’s coolest and one of its most comfortable months. After the New Year rush clears in the first week, permits get easier, resort rates fall, and the low winter light is the best of the year for photography. Sightings are steady and improving as the forest dries.',
    intro: [
      'January is the coldest month in Tadoba, and the most forgiving. Dawn can be close to 8°C and the afternoon close to 32°C, which sounds extreme and in practice simply means you take a jacket off at ten.',
      'It is the month we most often recommend to families, to older travellers and to photographers, for the simple reason that nothing about it is hard.',
    ],
    detail: [
      'The first three days of January are still holiday season — jeeps full, resorts full, rates high. From roughly the 4th the reserve empties out and stays comfortable for the rest of the month.',
      'The forest changes underneath you across January. Grass that was still standing at New Year is flattening by the end of the month, and the waterholes start to concentrate movement in a way they do not in December.',
      'The light is the other reason to come. Low sun, clear air and no haze give you a window either side of sunrise that no other month matches.',
    ],
    wildlife: [
      'Tigers are active through the cool hours; monsoon-born cubs are now following their mothers on the safari routes and are far more visible than in December.',
      'Migratory waterfowl are on the Tadoba, Irai and Kolsa lakes, and raptors are everywhere.',
      'The annual fair at the shrine of Taru — the local deity the reserve is named after, near Tadoba lake — draws Adivasi pilgrims across December and January.',
    ],
    packing: coldMorning,
    planning:
      'Avoid 1–3 January if you want fewer jeeps. Three nights and six drives lets you split between core and buffer zones.',
  },
  {
    key: 'february',
    label: 'February',
    title: 'February',
    prev: 'january',
    next: 'march',
    temps: 'Around 11–14°C in the morning, rising into the mid-30s by afternoon',
    rain: 'None',
    forest: 'Drying fast — leaves falling, grass down, waterholes shrinking',
    crowds: 'Moderate, with weekends busy',
    verdict:
      'February is the sweet spot. You keep most of the winter comfort, the crowds have thinned after January, and the forest has opened up enough that sighting odds start climbing towards the summer peak. If you want one month that balances everything, this is it.',
    intro: [
      'February is where Tadoba’s two seasons overlap. The mornings are still cool enough to need a jacket, the afternoons are warm rather than hot, and the forest has shed enough cover that you can actually see into it.',
      'It gets less attention than December and less than May, which is exactly why it works.',
    ],
    detail: [
      'The teak starts dropping leaves in earnest this month, and the difference in visibility between early and late February is striking. By the end of the month you can see a hundred metres into forest that was a green wall in December.',
      'Water is the other change. The smaller waterholes dry up and movement begins to concentrate at the ones that remain, which is the mechanism behind every good summer sighting.',
      'Afternoons are warm enough that a pool at the lodge starts to matter, but not yet hot enough to be unpleasant on the drive.',
    ],
    wildlife: [
      'Tiger sightings improve week by week as cover drops and water concentrates.',
      'Cubs born the previous monsoon are now sizeable and travelling with their mothers.',
      'The last of the winter migrants are still on the lakes early in the month.',
    ],
    packing: [
      'A light jacket or fleece for the morning drive — less than December needs, but still needed.',
      'Hat, sunglasses and sunscreen for the afternoon.',
      'Neutral colours, binoculars, long lens.',
      'A buff or scarf; the dust starts this month.',
    ],
    planning:
      'February weekends fill faster than weekdays. A Tuesday-to-Friday trip costs less and puts fewer jeeps at every sighting.',
  },
  {
    key: 'march',
    label: 'March',
    title: 'March',
    prev: 'february',
    next: 'april',
    temps: 'Around 15–18°C at dawn, reaching the high 30s and touching 40°C late in the month',
    rain: 'None',
    forest: 'Bare and open; most seasonal water gone',
    crowds: 'Moderate, with Holi week busy',
    verdict:
      'March is the turning point. The forest is open, the heat has arrived but is not yet brutal, and sighting odds climb steadily through the month. Morning drives are still comfortable; afternoons start to be work. It is the last month that suits travellers who do not want real heat.',
    intro: [
      'By March, Tadoba looks like the forest in the photographs: grey teak trunks, bare branches, dry leaf litter you can hear a deer walk through, and waterholes that every animal in the reserve has to visit.',
      'This is where the season turns from comfortable to productive.',
    ],
    detail: [
      'Morning drives are still genuinely pleasant. Afternoon drives start at the hottest part of the day, and from mid-March the first hour is hard going — worth it, because that is when animals start moving to water.',
      'Sighting odds rise all month. Early March feels like February; late March feels like April.',
      'Holi falls in March and brings a busy week with it. Outside that, the month is moderate.',
    ],
    wildlife: [
      'Tigers at water through the late afternoon — the classic Tadoba sighting begins this month.',
      'Sloth bears are more visible as mahua flowers fall and draw them out.',
      'Dholes hunt in the open country; gaur come to the remaining water in numbers.',
    ],
    packing: hotMonth,
    planning:
      'From March, prioritise the afternoon drive over the morning if you have to choose. Water concentrates movement at the end of the day.',
  },
  {
    key: 'april',
    label: 'April',
    title: 'April',
    prev: 'march',
    next: 'may',
    temps: 'Around 20–24°C before sunrise, climbing past 42–44°C in the afternoon',
    rain: 'None',
    forest: 'Completely bare; water down to a handful of known points',
    crowds: 'High — Indian school holidays begin',
    verdict:
      'April is peak tiger season in Tadoba. The forest is leafless, the heat has emptied every seasonal waterhole, and animals have nowhere else to drink. Sighting odds are near their best of the year. It is also genuinely hot, and the school holidays fill the core zones.',
    intro: [
      'If your single objective is to see a tiger, April is when you come. The reserve is stripped bare, the remaining water is known to every guide, and a jeep parked in shade near the right pool in the late afternoon is the highest-probability wildlife watching in India.',
      'What you trade is comfort. April afternoons in Chandrapur district regularly pass 42°C.',
    ],
    detail: [
      'The mechanism is simple: no cover and no choice. Tigers that spent December invisible in grass are now crossing open ground in daylight, and the water they use is a short list.',
      'Both drives work, but they work differently. Mornings catch animals still moving before the heat lands; afternoons are about sitting at water and waiting.',
      'Indian school holidays start in April, so core permits and resorts fill earlier than you expect. This is not a month to book late.',
    ],
    wildlife: [
      'Tigers at waterholes, often for long periods, and often with cubs.',
      'Leopard and sloth bear sightings also peak, for the same reason.',
      'Big herbivore congregations — gaur, sambar and chital — at the surviving water.',
    ],
    packing: hotMonth,
    planning:
      'Four drives minimum, and book the lodge for the pool as much as the room. The gap between drives is long and hot.',
  },
  {
    key: 'may',
    label: 'May',
    title: 'May',
    prev: 'april',
    next: 'june',
    temps: 'Around 25–28°C at dawn, with afternoons regularly above 44°C and peaks near 46°C',
    rain: 'None, until the first pre-monsoon storm late in the month',
    forest: 'Bare and tinder-dry; water at its absolute minimum',
    crowds: 'High through the school holidays',
    verdict:
      'May is the hottest month in Tadoba and usually the best for tigers. Water is at its lowest of the year and every animal in the reserve is tied to it. If you can handle the heat, this is the month with the highest sighting rate — and it books out early.',
    intro: [
      'May is Tadoba at its most extreme in every direction: the hottest, the driest, the barest, and the most reliable for tigers.',
      'It is not a comfortable trip and we do not pretend otherwise. It is the one that delivers.',
    ],
    detail: [
      'By May the waterholes that still hold water can be counted on your fingers, and the guides know every one of them. Sightings are less about searching and more about choosing correctly and then waiting.',
      'The heat is the real constraint. Afternoon drives start around the hottest hour of the day, and you need to arrive hydrated rather than hoping to catch up.',
      'Late May can bring the first pre-monsoon storm — dramatic, brief, and enough to put water back in places that had none, which scatters animals for a day or two.',
    ],
    wildlife: [
      'The highest tiger sighting rates of the year, concentrated at water in the last two hours of light.',
      'Cubs from the previous year are large and conspicuous; this is the classic month for family sightings.',
      'Birds crowd the few remaining pools alongside the mammals.',
    ],
    packing: hotMonth,
    planning:
      'Book months ahead — May and the school holidays collide. Pick a lodge with a proper pool; you will spend the middle of every day in it.',
  },
  {
    key: 'june',
    label: 'June',
    title: 'June',
    prev: 'may',
    next: 'monsoon',
    temps: 'Around 24–27°C in the morning, with afternoons in the low 40s and falling once the rains approach',
    rain: 'Pre-monsoon storms from mid-month; the monsoon usually arrives by the end',
    forest: 'Bare at the start, with the first green appearing after the early rain',
    crowds: 'Moderate, falling away as the month goes on',
    verdict:
      'June is the last month of the core season and an underrated one. The first half still has May’s conditions and May’s sighting odds with fewer vehicles. Then the pre-monsoon storms arrive, the forest starts to green, and the core zones close at the end of the month.',
    intro: [
      'June is two different months stitched together. Until about the middle of it, Tadoba is still the bare, water-starved reserve of May, with the same excellent sighting odds and noticeably fewer jeeps now the school holidays are ending.',
      'After the first storms, everything changes within days.',
    ],
    detail: [
      'The first fortnight is the value window of the hot season: May conditions, lower rates, fewer vehicles.',
      'Once the pre-monsoon rain starts, water reappears across the reserve and the concentration that made April and May so productive disappears. Sightings become unpredictable again almost overnight.',
      'Core zones close at the end of June for the monsoon. Buffer gates stay open through the rains.',
    ],
    wildlife: [
      'Strong tiger activity at water in the first half of the month.',
      'The first rain brings out frogs, insects and the reptiles that follow them.',
      'Resident birds begin breeding displays as the weather breaks.',
    ],
    packing: hotMonth,
    planning:
      'Aim for the first two weeks if you want the sightings, and carry a light rain shell if you are travelling after the 15th.',
  },
  {
    key: 'monsoon',
    label: 'the monsoon',
    title: 'the Monsoon',
    prev: 'june',
    temps: 'Around 22–25°C in the morning, with afternoons in the low to mid-30s and high humidity',
    rain: 'Heavy and frequent — this is the reason the core closes',
    forest: 'Transformed: green, loud, and growing visibly week by week',
    crowds: 'Very low',
    verdict:
      'Tadoba’s core zones close for the monsoon, roughly 1 July to 30 September, but selected buffer gates stay open. Sightings are unpredictable and the forest is thick, so this is not a trip to plan around tigers. It is a trip for the forest itself, at the one time of year almost nobody is in it.',
    intro: [
      'From around 1 July to 30 September the core of Tadoba closes. The tracks would not survive the traffic and the reserve needs the quiet.',
      'What stays open is the buffer — selected gates, subject to road conditions, running the same two drives a day into forest that most visitors never see in this state.',
    ],
    detail: [
      'Set your expectations properly. Water is everywhere, cover is total, and a tiger has no reason to be anywhere you can see it. People who come in the monsoon expecting April odds go home disappointed.',
      'People who come for the forest do not. The teak is in full leaf, the nullahs are running, the light through rain is extraordinary, and you will often have a sighting entirely to yourself because there are three jeeps in the zone instead of thirty.',
      'Which buffer gates operate varies year to year with the state of the roads, so this is a month where the plan is confirmed close to travel rather than months ahead.',
    ],
    wildlife: [
      'Sightings are opportunistic — treat any big cat as a bonus.',
      'Spectacular birding: resident species breeding, and the forest at its most active.',
      'Amphibians, reptiles and insects at their peak; good macro country.',
    ],
    packing: [
      'A proper rain jacket, not a shell — and a dry bag for camera gear.',
      'Quick-dry clothing and a spare set; everything stays damp.',
      'Insect repellent and leech protection for any walking.',
      'Closed waterproof shoes.',
    ],
    planning:
      'Confirm which buffer gates are running before you book transport. It changes with the roads, and it changes late.',
  },
];

/* ------------------------------------------------------------------- PENCH */

const penchMonths: MonthGuide[] = [
  {
    key: 'october',
    label: 'October',
    title: 'October',
    next: 'november',
    temps: 'Around 19–22°C early, rising to about 30–32°C in the afternoon',
    rain: 'The monsoon is withdrawing; showers possible early in the month',
    forest: 'Deep green, with tall grass across the Alikatta meadows',
    crowds: 'Low',
    verdict:
      'Pench reopens its core on 1 October and spends the month looking more like a wet deciduous forest than a tiger reserve. The grasslands are spectacular and almost empty of vehicles, but tall grass and standing water make tigers hard work.',
    intro: [
      'Pench in October is the Kipling forest at its most Kipling: green, overgrown, loud with insects, and nearly empty of people.',
      'The Maharashtra side of the core reopens on 1 October and the Madhya Pradesh side usually follows in mid-October, so the first fortnight of the month is not the same trip on both sides of the border.',
    ],
    detail: [
      'The grasslands around Alikatta are at their tallest and most photogenic, and also at their least useful for finding cats.',
      'Some interior routes open late while the department finishes repairing monsoon damage, so the zones available in the first week may be a reduced set.',
      'Rates are at their lowest and the gates are quiet. If you have seen tigers before and want the forest, this is your month.',
    ],
    wildlife: [
      'Tigers present but well hidden; expect to work for it.',
      'Huge chital and sambar numbers on the Alikatta grasslands in excellent post-monsoon condition.',
      'Outstanding resident birding before the winter migrants arrive.',
    ],
    packing: [
      'A light rain shell for the first fortnight.',
      'Insect repellent — genuinely needed this month.',
      'Neutral colours, binoculars, long lens.',
      'Closed shoes for damp ground.',
    ],
    planning:
      'Late October beats early October for both road access and visibility.',
  },
  {
    key: 'november',
    label: 'November',
    title: 'November',
    prev: 'october',
    next: 'december',
    temps: 'Around 11–15°C at dawn, up to the high 20s by afternoon',
    rain: 'Effectively none',
    forest: 'Opening up as the grass dries and falls',
    crowds: 'Low to moderate, with a Diwali spike',
    verdict:
      'November is Pench’s best-value month. Cold mornings, falling grass, improving sightings and pre-season rates — all before the December crowds arrive. For a first visit it is the easiest recommendation in the calendar.',
    intro: [
      'November is when Pench becomes a safari forest again. The grass lies down, the Pench river and the reservoir drop, and the cold keeps animals moving well past sunrise.',
      'It is also the last quiet month before December.',
    ],
    detail: [
      'Visibility improves markedly across the month. Early November still has cover; by the end the grasslands are cropped and open.',
      'Diwali fills resorts and jeeps for about a week and takes prices with it. Either side of that, November is calm.',
      'Both drives are comfortable, which is true of very few months here.',
    ],
    wildlife: [
      'Tiger activity lengthens as temperatures drop.',
      'Winter migrants start arriving on the Pench reservoir and the Totladoh backwaters.',
      'Dhole packs become far easier to find as cover thins — Pench is one of the best places in India for them.',
    ],
    packing: coldMorning,
    planning:
      'Check the Diwali dates before booking. The surrounding weeks are a different trip at a different price.',
  },
  {
    key: 'december',
    label: 'December',
    title: 'December',
    prev: 'november',
    next: 'january',
    temps: 'Cold mornings around 9–12°C, mild sunny afternoons near 27–29°C',
    rain: 'Almost none',
    forest: 'Green early, thinning by month end',
    crowds: 'High, and peaking hard from about 20 December',
    verdict:
      'December in Pench is cold, clear and beautiful, with tigers active through the day and the reservoir full of winter birds. It is also the busiest month on both the Madhya Pradesh and Maharashtra sides, and the Christmas to New Year window needs booking months ahead.',
    intro: [
      'December gives Pench its best weather of the year: frost-cold dawns over the grasslands, low gold light through the teak, and afternoons warm enough to sit out.',
      'It also brings more vehicles than any other month, on both sides of the state border.',
    ],
    detail: [
      'Sightings are steady rather than exceptional. The cool weather keeps animals moving for longer, but there is still cover and still water, so nothing is forced into the open.',
      'The first fortnight is the quiet half. From around the 20th, resorts and permits on the Turia side go completely.',
      'Remember that Pench crosses a state line and the two states issue permits separately — when Madhya Pradesh is full, the Maharashtra gates sometimes are not. That flexibility is worth more in December than in any other month.',
    ],
    wildlife: [
      'Tigers walking the forest roads in the cool early hours; monsoon-born cubs begin to appear.',
      'Winter waterfowl in numbers on the reservoir; raptors easy throughout.',
      'Dhole, leopard, sloth bear and gaur all active in the comfortable weather.',
    ],
    packing: coldMorning,
    planning:
      'If the Madhya Pradesh gates are sold out for your dates, check Sillari and the Maharashtra side before changing your dates.',
  },
  {
    key: 'january',
    label: 'January',
    title: 'January',
    prev: 'december',
    next: 'february',
    temps: 'Pench’s coldest month — about 7–10°C at dawn, around 28–31°C by afternoon',
    rain: 'None; clear skies',
    forest: 'Green, with grass drying from mid-month',
    crowds: 'High in the first week, moderate afterwards',
    verdict:
      'January is the coldest and one of the most comfortable months in Pench. Once the New Year week clears, permits loosen, rates drop, and the low winter light over the grasslands is the best photography of the year.',
    intro: [
      'Pench in January is cold enough at dawn to see your breath and warm enough by eleven to want a hat. It is the most forgiving month in the calendar.',
      'The first week is still holiday season. After that the reserve empties.',
    ],
    detail: [
      'The Alikatta grasslands in January light, with chital herds and mist burning off, are the reason a lot of photographers come to Pench rather than anywhere else.',
      'The forest dries steadily through the month, and sighting odds climb with it.',
      'Both state sides are comfortable now, and availability after the first week is the easiest it gets until the monsoon.',
    ],
    wildlife: [
      'Tigers active across the cool hours; monsoon-born cubs now travelling with their mothers.',
      'Peak waterfowl on the reservoir and the Totladoh backwaters.',
      'Dhole hunting on the open grasslands — the signature Pench sighting.',
    ],
    packing: coldMorning,
    planning:
      'Avoid 1–3 January. Three nights and six drives lets you work both the core and the buffer.',
  },
  {
    key: 'february',
    label: 'February',
    title: 'February',
    prev: 'january',
    next: 'march',
    temps: 'Around 11–14°C in the morning, into the mid-30s by afternoon',
    rain: 'None',
    forest: 'Drying quickly — leaf fall under way, waterholes shrinking',
    crowds: 'Moderate, weekends busy',
    verdict:
      'February balances Pench’s two seasons better than any other month: still cool at dawn, far quieter than December, and open enough that sighting odds are climbing towards the summer peak.',
    intro: [
      'February is the overlap month. Jacket in the morning, shirtsleeves by ten, and a forest that can finally be seen into.',
      'It gets far less attention than December or May, which is the point.',
    ],
    detail: [
      'Teak leaf fall accelerates through the month and the change in visibility between the first and last week is obvious from the jeep.',
      'Seasonal water starts disappearing, and movement begins to concentrate at the pools that remain — the mechanism behind every good summer sighting.',
      'Afternoons warm enough that the lodge pool starts earning its keep, without being unpleasant on the drive.',
    ],
    wildlife: [
      'Tiger sightings improve week by week as cover drops.',
      'Cubs from the previous monsoon are now large and travelling.',
      'Last of the winter migrants on the reservoir early in the month.',
    ],
    packing: [
      'A light fleece for the morning drive.',
      'Hat, sunglasses and sunscreen for the afternoon.',
      'Neutral colours, binoculars, long lens.',
      'A buff for the dust, which starts this month.',
    ],
    planning:
      'Weekdays beat weekends by a wide margin in February, on both price and jeep numbers.',
  },
  {
    key: 'march',
    label: 'March',
    title: 'March',
    prev: 'february',
    next: 'april',
    temps: 'Around 15–18°C at dawn, high 30s by afternoon and touching 40°C late in the month',
    rain: 'None',
    forest: 'Bare and open; seasonal water largely gone',
    crowds: 'Moderate, with a busy Holi week',
    verdict:
      'March is Pench’s turning point. The forest opens, the heat arrives without becoming punishing, and sighting odds climb all month. It is the last month that suits travellers who do not want serious heat.',
    intro: [
      'By March the teak is grey and bare, the grasslands are cropped short, and you can see across country that was a green wall in December.',
      'This is where the season turns from comfortable to productive.',
    ],
    detail: [
      'Mornings remain pleasant. Afternoon drives start at the hottest hour, and from mid-March the first hour is hard — and worth it, because that is when movement to water begins.',
      'Early March still feels like February; late March already feels like April.',
      'Holi brings one busy week. Outside it, the month is moderate.',
    ],
    wildlife: [
      'Tigers at water through the late afternoon — the classic Pench sighting begins now.',
      'Sloth bears drawn out by falling mahua flowers.',
      'Dholes hunting in the open; gaur at the remaining water.',
    ],
    packing: hotMonth,
    planning:
      'From March, prioritise the afternoon drive if you have to choose between the two.',
  },
  {
    key: 'april',
    label: 'April',
    title: 'April',
    prev: 'march',
    next: 'may',
    temps: 'About 20–24°C before sunrise, past 42°C in the afternoon',
    rain: 'None',
    forest: 'Leafless; water down to a short list of known points',
    crowds: 'High — Indian school holidays begin',
    verdict:
      'April is peak tiger season in Pench. The forest is stripped, the seasonal water has gone, and animals have nowhere else to drink. Sighting odds are near their best of the year, and so is the heat.',
    intro: [
      'If the tiger is the whole point of the trip, April is the month. Bare forest, known water, and long afternoon waits that pay off more often than not.',
      'What you trade is comfort — afternoons past 42°C are normal.',
    ],
    detail: [
      'No cover and no choice: animals that spent December invisible are now crossing open ground in daylight.',
      'Mornings catch movement before the heat lands; afternoons are about choosing the right water and waiting at it.',
      'School holidays start this month, so permits and lodges fill earlier than people expect on both state sides.',
    ],
    wildlife: [
      'Tigers at water, often for long periods and often with cubs.',
      'Leopard and sloth bear sightings peak for the same reason.',
      'Large herbivore congregations at the surviving pools.',
    ],
    packing: hotMonth,
    planning:
      'Four drives minimum, and choose a lodge with a real pool — the midday gap is long.',
  },
  {
    key: 'may',
    label: 'May',
    title: 'May',
    prev: 'april',
    next: 'june',
    temps: 'About 25–28°C at dawn, afternoons regularly above 44°C',
    rain: 'None until a late pre-monsoon storm',
    forest: 'Bare and tinder-dry; water at its yearly minimum',
    crowds: 'High through the school holidays',
    verdict:
      'May is the hottest month in Pench and usually the most reliable for tigers. Water is at its lowest and every animal is tied to it. If you can take the heat, this is the highest sighting rate of the year — and it books out early.',
    intro: [
      'May is Pench at its most extreme: hottest, driest, barest, and the most dependable for big cats.',
      'It is not a comfortable trip. It is the one that delivers.',
    ],
    detail: [
      'The waterholes still holding water can be counted on your fingers, and every guide knows them. Sightings become a matter of choosing well and then waiting.',
      'Heat is the real constraint. Arrive hydrated; you will not catch up during the drive.',
      'A late pre-monsoon storm can put water back across the reserve overnight and scatter everything for a day or two.',
    ],
    wildlife: [
      'The highest tiger sighting rates of the year, concentrated in the last two hours of light.',
      'Large cubs from the previous year make this the classic month for family sightings.',
      'Birds crowd the remaining pools alongside the mammals.',
    ],
    packing: hotMonth,
    planning:
      'Book months ahead. May and the school holidays collide on both sides of the border.',
  },
  {
    key: 'june',
    label: 'June',
    title: 'June',
    prev: 'may',
    next: 'monsoon',
    temps: 'About 24–27°C in the morning, low 40s in the afternoon until the rains approach',
    rain: 'Pre-monsoon storms from mid-month',
    forest: 'Bare at first, then the first flush of green',
    crowds: 'Moderate, falling through the month',
    verdict:
      'June is the last month of the Pench core season and an underrated one. The first half holds May’s conditions and May’s odds with fewer vehicles. Then the storms arrive, the forest greens, and the core closes at the end of the month.',
    intro: [
      'June is two months in one. Until roughly mid-month Pench is still the bare, water-starved reserve of May — same odds, fewer jeeps, lower rates as the school holidays end.',
      'After the first storms, it changes within days.',
    ],
    detail: [
      'The first fortnight is the value window of the hot season.',
      'Once pre-monsoon rain starts, water reappears across the reserve and the concentration that made April and May productive is gone almost overnight.',
      'Core zones close at the end of June. Buffer gates continue through the rains.',
    ],
    wildlife: [
      'Strong tiger activity at water in the first half.',
      'The first rain brings out amphibians, insects and the reptiles that follow them.',
      'Resident birds begin breeding display as the weather breaks.',
    ],
    packing: hotMonth,
    planning:
      'Target the first two weeks, and carry a light rain shell after the 15th.',
  },
  {
    key: 'monsoon',
    label: 'the monsoon',
    title: 'the Monsoon',
    prev: 'june',
    temps: 'About 22–25°C in the morning, low to mid-30s in the afternoon, with high humidity',
    rain: 'Heavy and frequent',
    forest: 'Transformed — green, loud and growing by the week',
    crowds: 'Very low',
    verdict:
      'Pench’s core zones close for the monsoon, roughly 1 July to 30 September, while selected buffer gates stay open on both state sides. Sightings are unpredictable and cover is total, so this is a trip for the forest rather than for tigers.',
    intro: [
      'From around 1 July to 30 September the core of Pench closes, on both the Madhya Pradesh and Maharashtra sides. The tracks need the rest and the reserve needs the quiet.',
      'The buffer keeps running — selected gates, subject to road conditions.',
    ],
    detail: [
      'Set expectations properly. Water is everywhere and cover is complete, so nothing has to show itself.',
      'What you get instead is the Kipling forest in full leaf with almost nobody in it, and sightings you do get are usually yours alone.',
      'Which buffer gates run varies year to year with road conditions, and differs between the two states, so monsoon plans are confirmed close to travel.',
    ],
    wildlife: [
      'Sightings are opportunistic — any big cat is a bonus.',
      'Exceptional birding, with resident species breeding.',
      'Amphibians, reptiles and insects at their peak.',
    ],
    packing: [
      'A proper rain jacket and a dry bag for camera gear.',
      'Quick-dry clothing and a spare set.',
      'Insect repellent and leech protection for any walking.',
      'Closed waterproof shoes.',
    ],
    planning:
      'Confirm which buffer gates are running, and on which state side, before booking transport.',
  },
];

export const monthGuideParks: ParkMonthConfig[] = [
  {
    park: 'tadoba',
    name: 'Tadoba',
    fullName: 'Tadoba-Andhari Tiger Reserve',
    hubHref: '/blogs/best-time-to-visit-tadoba/',
    closedDays: 'Core gates every Tuesday; all buffer gates every Wednesday',
    bookingHref: '/tadoba-jungle-safari-booking/',
    toursHref: '/tours/tadoba/',
    zoneGuideHref: '/best-safari-zone-in-tadoba/',
    tourSlugs: ['tadoba-short-safari', 'tadoba-tiger-safari', 'tadoba-extended-safari', 'tadoba-grand-safari'],
    photos: ['tadoba-tiger-maya-stock-01', 'tadoba-leopard-waterhole-stock-01'],
    months: tadobaMonths,
  },
  {
    park: 'pench',
    name: 'Pench',
    fullName: 'Pench Tiger Reserve',
    hubHref: '/blogs/best-time-to-visit-pench/',
    closedDays: 'MP core afternoons on Wednesdays; Khursapar Gate Tuesdays and Sillari Gate Wednesdays on the Maharashtra side',
    bookingHref: '/pench-jungle-safari-booking/',
    toursHref: '/tours/pench/',
    zoneGuideHref: '/best-safari-zone-in-pench/',
    tourSlugs: ['pench-tiger-safari', 'pench-weekend-safari', 'pench-extended-safari', 'pench-grand-safari'],
    photos: ['pench-tiger-meadow-stock-01', 'pench-reservoir-trees-stock-01', 'pench-langur-teak-stock-01'],
    months: penchMonths,
  },
];

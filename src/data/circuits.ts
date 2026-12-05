import tigerHeartland from '../../home_images/bengal-tiger-wildlife-35.webp';
import tigerCentralIndia from '../../home_images/bengal-tiger-wildlife-20.webp';
import tigerJungleBook from '../../home_images/bengal-tiger-wildlife-03.webp';
import tigerMpTriangle from '../../home_images/bengal-tiger-wildlife-37.webp';
import tigerTwinReserves from '../../home_images/bengal-tiger-wildlife-17.webp';
import tigerMaharashtraTrail from '../../tour_images/bengal-tiger-safari-jeep-tour.webp';
import tigerMaharashtraGrand from '../../home_images/bengal-tiger-wildlife-04.webp';
import tigerMeadowsRidges from '../../home_images/bengal-tiger-wildlife-36.webp';
import tigerMowgli from '../../home_images/bengal-tiger-wildlife-10.webp';
import tigerMadhyaPradesh from '../../home_images/bengal-tiger-wildlife-21.webp';
import tigerTemples from '../../home_images/bengal-tiger-wildlife-07.webp';
import tigerTadoba from '../../home_images/bengal-tiger-wildlife-02.webp';
import tigerTipeshwar from '../../tour_images/bengal-tiger-family-tour.webp';
import tigerKanha from '../../home_images/bengal-tiger-wildlife-29.webp';
import tigerBandhavgarh from '../../home_images/bengal-tiger-wildlife-14.webp';
import tigerDudhwa from '../../home_images/bengal-tiger-wildlife-06.webp';
import tigerCorbett from '../../home_images/bengal-tiger-wildlife-15.webp';
import tigerSanjayDubri from '../../home_images/bengal-tiger-wildlife-12.webp';

export interface Circuit {
  name: string;
  /** URL segment of the circuit's detail page: /tours/<slug>/. */
  slug: string;
  photo: ImageMetadata;
  region: string;
  parks: string[];
  duration: string;
  route: string;
  summary: string;
  /** Always /tours/<slug>/ — every circuit now has a detail page. */
  href: string;
  /** Marks the circuits asked for most often. */
  star?: boolean;
}

/** The anchor the tours listing gives each circuit, so other pages can link straight to one. */
export const circuitAnchor = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const circuits: Circuit[] = [
  { name: 'The Tiger Heartland Grand Circuit', slug: 'tiger-heartland-grand-circuit', photo: tigerHeartland, region: 'Central India', parks: ['Tadoba', 'Pench', 'Kanha', 'Bandhavgarh', 'Panna'], duration: '15 Nights / 16 Days', route: 'Nagpur → Khajuraho', summary: 'Our longest tiger journey: five reserves across Maharashtra and Madhya Pradesh, finishing at the Khajuraho temples.', href: '/tours/tiger-heartland-grand-circuit/' },
  { name: 'Tigers of Central India', slug: 'tigers-of-central-india', photo: tigerCentralIndia, region: 'Central India', parks: ['Tadoba', 'Pench', 'Kanha', 'Bandhavgarh'], duration: '13 Nights / 14 Days', route: 'Nagpur → Jabalpur', summary: 'Four of the finest tiger reserves in one private journey, with naturalist-led drives and selected lodges throughout.', star: true, href: '/tours/tigers-of-central-india/' },
  { name: 'The Jungle Book Trail', slug: 'jungle-book-trail', photo: tigerJungleBook, region: 'Central India', parks: ['Tadoba', 'Pench', 'Kanha'], duration: '9 Nights / 10 Days', route: 'Nagpur → Jabalpur', summary: 'The forests that inspired Kipling, linked in one route — dry teak at Tadoba through to the meadows of Kanha.', star: true, href: '/tours/jungle-book-trail/' },
  { name: 'Madhya Pradesh Tiger Triangle', slug: 'madhya-pradesh-tiger-triangle', photo: tigerMpTriangle, region: 'Central India', parks: ['Pench', 'Kanha', 'Bandhavgarh'], duration: '9 Nights / 10 Days', route: 'Nagpur → Jabalpur', summary: 'Three classic Madhya Pradesh reserves with short transfers between them and strong tiger densities at each.', star: true, href: '/tours/madhya-pradesh-tiger-triangle/' },
  { name: 'Twin Tiger Reserves: Tadoba & Pench', slug: 'tadoba-pench-tiger-safari', photo: tigerTwinReserves, region: 'Maharashtra', parks: ['Tadoba', 'Pench'], duration: '6 Nights / 7 Days', route: 'Nagpur → Nagpur', summary: 'A compact first safari pairing Maharashtra’s most reliable tiger reserve with the quieter forests of Pench.', star: true, href: '/tours/tadoba-pench-tiger-safari/' },
  { name: 'Maharashtra Tiger Trail', slug: 'maharashtra-tiger-trail', photo: tigerMaharashtraTrail, region: 'Maharashtra', parks: ['Umred Karhandla', 'Tadoba', 'Nagzira'], duration: '7 Nights / 8 Days', route: 'Nagpur → Nagpur', summary: 'Three Vidarbha reserves on one loop from Nagpur, including the lesser-visited Umred Karhandla and Nagzira.', star: true, href: '/tours/maharashtra-tiger-trail/' },
  { name: 'Tigers of Maharashtra Grand Tour', slug: 'tigers-of-maharashtra-grand-tour', photo: tigerMaharashtraGrand, region: 'Maharashtra', parks: ['Umred Karhandla', 'Tadoba', 'Tipeshwar', 'Bor'], duration: '9 Nights / 10 Days', route: 'Nagpur → Nagpur', summary: 'The full Maharashtra circuit across four reserves, built for repeat visitors who want time away from the crowds.', href: '/tours/tigers-of-maharashtra-grand-tour/' },
  { name: 'Meadows & Ridges: Kanha & Bandhavgarh', slug: 'kanha-bandhavgarh-tiger-safari', photo: tigerMeadowsRidges, region: 'Madhya Pradesh', parks: ['Kanha', 'Bandhavgarh'], duration: '6 Nights / 7 Days', route: 'Jabalpur → Jabalpur', summary: 'Two contrasting landscapes — Kanha’s open sal meadows and the cliffs and ravines of Bandhavgarh.', star: true, href: '/tours/kanha-bandhavgarh-tiger-safari/' },
  { name: "Mowgli's Forests: Pench & Kanha", slug: 'pench-kanha-tiger-safari', photo: tigerMowgli, region: 'Madhya Pradesh', parks: ['Pench', 'Kanha'], duration: '6 Nights / 7 Days', route: 'Nagpur → Jabalpur', summary: 'A short, easy pairing of the two reserves most closely tied to the Jungle Book stories.', href: '/tours/pench-kanha-tiger-safari/' },
  { name: 'Tigers of Madhya Pradesh', slug: 'tigers-of-madhya-pradesh', photo: tigerMadhyaPradesh, region: 'Madhya Pradesh', parks: ['Pench', 'Kanha', 'Bandhavgarh', 'Panna'], duration: '11 Nights / 12 Days', route: 'Nagpur → Khajuraho', summary: 'Four Madhya Pradesh reserves end to end, closing at Panna with its gorge landscape and river safaris.', href: '/tours/tigers-of-madhya-pradesh/' },
  { name: 'Bandhavgarh & Panna', slug: 'bandhavgarh-panna-tiger-safari', photo: tigerBandhavgarh, region: 'Madhya Pradesh', parks: ['Bandhavgarh', 'Panna'], duration: '5 Nights / 6 Days', route: 'Jabalpur → Khajuraho', summary: 'Two reserves on one road: Bandhavgarh’s high tiger density, then Panna’s gorge country and boat safaris on the Ken.', href: '/tours/bandhavgarh-panna-tiger-safari/' },
  { name: 'Tadoba, Umred Karhandla & Pench', slug: 'tadoba-umred-pench-tiger-safari', photo: tigerTadoba, region: 'Maharashtra', parks: ['Tadoba', 'Umred Karhandla', 'Pench'], duration: '7 Nights / 8 Days', route: 'Nagpur → Nagpur', summary: 'Three reserves within a few hours of Nagpur, so almost all of your time is spent on drives rather than transfers.', star: true, href: '/tours/tadoba-umred-pench-tiger-safari/' },
  { name: 'Bandhavgarh & Sanjay Dubri', slug: 'bandhavgarh-sanjay-dubri-tiger-safari', photo: tigerSanjayDubri, region: 'Madhya Pradesh', parks: ['Bandhavgarh', 'Sanjay Dubri'], duration: '5 Nights / 6 Days', route: 'Jabalpur → Jabalpur', summary: 'The best-known reserve paired with its quiet neighbour two hours away — the same tiger landscape with a fraction of the jeeps.', href: '/tours/bandhavgarh-sanjay-dubri-tiger-safari/' },
  { name: 'Tadoba & Tipeshwar', slug: 'tadoba-tipeshwar-tiger-safari', photo: tigerTipeshwar, region: 'Maharashtra', parks: ['Tadoba', 'Tipeshwar'], duration: '5 Nights / 6 Days', route: 'Nagpur → Nagpur', summary: 'Maharashtra’s most reliable reserve followed by Tipeshwar, the small forest that produced the famous walking tiger Walker.', href: '/tours/tadoba-tipeshwar-tiger-safari/' },
  { name: 'Corbett & Rajaji: Tigers of the Terai', slug: 'corbett-rajaji-tiger-safari', photo: tigerCorbett, region: 'Uttarakhand', parks: ['Jim Corbett', 'Rajaji'], duration: '5 Nights / 6 Days', route: 'Delhi → Dehradun', summary: 'India’s oldest national park and the Shivalik forests of Rajaji, three hours apart along the foot of the Himalaya.', star: true, href: '/tours/corbett-rajaji-tiger-safari/' },
  { name: 'The Terai Arc: Dudhwa, Kishanpur & Pilibhit', slug: 'terai-arc-dudhwa-kishanpur-pilibhit', photo: tigerDudhwa, region: 'Uttar Pradesh', parks: ['Dudhwa', 'Kishanpur', 'Pilibhit'], duration: '7 Nights / 8 Days', route: 'Lucknow → Lucknow', summary: 'Three connected Terai reserves of tall grassland and sal forest, rarely visited and strong for both tiger and swamp deer.', href: '/tours/terai-arc-dudhwa-kishanpur-pilibhit/' },
  { name: 'Kanha & Satpura', slug: 'kanha-satpura-tiger-safari', photo: tigerKanha, region: 'Madhya Pradesh', parks: ['Kanha', 'Satpura'], duration: '6 Nights / 7 Days', route: 'Jabalpur → Bhopal', summary: 'Kanha’s sal meadows followed by Satpura, the one reserve where you can also walk, canoe and track on foot.', href: '/tours/kanha-satpura-tiger-safari/' },
  { name: 'Tigers & Temples', slug: 'tigers-and-temples-bandhavgarh-panna-khajuraho', photo: tigerTemples, region: 'Madhya Pradesh', parks: ['Bandhavgarh', 'Panna', 'Khajuraho'], duration: '6 Nights / 7 Days', route: 'Jabalpur → Khajuraho', summary: 'Tiger safaris combined with the UNESCO-listed Khajuraho temples — the easiest wildlife and culture pairing we run.', href: '/tours/tigers-and-temples-bandhavgarh-panna-khajuraho/' },
];

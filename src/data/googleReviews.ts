/**
 * Reviews guests left on our Google listing, read on 31 December 2026.
 * Text is word for word; "…" marks a cut. Years are worked out from Google's "2 years ago".
 * Photos are the guests' own, from the same reviews. Leave out photos where children are the subject.
 */
export const googleReviewsUrl = 'https://www.google.com/maps/place/Wild+Excursions/@21.1352377,79.0682119,17z/data=!4m8!3m7!1s0x3bd4ab2ac3b21b23:0xde21d2700ab5f136!8m2!3d21.1352377!4d79.0682119!9m1!1b1!16s%2Fg%2F11pkkpmp7t';

export const googleRating = { score: '4.9', total: 99, five: 94, four: 5, asOf: 'December 2026' };

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/google-reviews/*.webp', { eager: true });
export const guestPhoto = (name: string) => files[`../assets/google-reviews/${name}.webp`].default;

export type ReviewTag = 'families' | 'groups' | 'tadoba' | 'pench';
export interface GoogleReview {
  name: string;
  year: number;
  text: string;
  tags?: ReviewTag[];
  /** Five unless given. */
  stars?: number;
  note?: string;
  photo?: string;
  alt?: string;
}

export const googleReviews: GoogleReview[] = [
  { name: 'Alex', year: 2026, tags: ['pench'], note: 'Translated from German', text: 'We were able to organize a two-day safari to Pench National Park at short notice with Wild Excursions. The nature there is pristine and beautiful; the organization and accommodation were impeccable.' },
  { name: 'Riddhi Popat', year: 2026, tags: ['families'], text: 'This is my second trip with wild excursion. … smooth coordination, amazing driver and guide. … This was my first trip with my one year old.', photo: 'tiger-walking-monsoon-undergrowth', alt: 'A tiger walking through bright green monsoon undergrowth' },
  { name: 'Nimmy George', year: 2026, tags: ['pench'], text: 'What truly stood out was Hardik’s approachability, patience and commitment. I was involved in all the planning and had plenty of questions along the way, and Hardik was always available …' },
  { name: 'Somnath Ghosh', year: 2026, tags: ['families', 'tadoba'], text: 'We had one of our best family memories because of Wild Excursions! Everything was planned in detail …', photo: 'family-selfie-safari-jeep', alt: 'A guest taking a selfie with family in an open safari jeep' },
  { name: 'Sean Posey', year: 2024, text: 'The best safari I’ve ever been on. Hardik was amazing!' },
  { name: 'Kumar Siva', year: 2026, tags: ['families'], text: 'They were exceptionally well organised and know what zone and which buffer/core to choose for that season. … Felt so pampered from day 1 airport pickup to last day drop-off.' },
  { name: 'Joshua Linhares', year: 2025, text: 'From the initial inquiry to the final drop-off, the entire process was smooth and enjoyable. … Our guide was incredibly knowledgeable and passionate about wildlife.', photo: 'ghost-tree-dry-forest', alt: 'A pale ghost tree standing among rocks in a dry forest' },
  { name: 'Shabana Ansari', year: 2026, tags: ['families'], text: 'All the points of contact were very polite, and the arrangements were also well-organised. … This was my first trip with my husband and 6-year-old kid …' },
  { name: 'Ajita', year: 2024, tags: ['tadoba'], text: 'Mr. Hardik made our trip memorable. From tiger sightings to comfortable stay everything was topnotch.', photo: 'guests-madnapur-gate-tadoba', alt: 'Two guests smiling at the Madnapur safari gate of Tadoba' },
  { name: 'GP 1005', year: 2026, tags: ['groups', 'pench'], text: 'We booked a package for 11 people that included three safaris (two in Pench, one in Kanha) alongside wonderful accommodations. The itinerary was brilliantly designed and offered great value for money.' },
  { name: 'Ammaar Rizvi', year: 2024, tags: ['groups', 'tadoba'], text: 'Thank you Wild Excursions (Hardik) for giving us a memorable office offsite for a team of 18 people to Tadoba National Park!', photo: 'office-team-evening-safari', alt: 'An office team beside a safari jeep under a pink evening sky' },
  { name: 'Bob Chaphalkar', year: 2024, text: 'Saw 11 different tigers in 3 days! Amazing safaris! Very good and satisfying experience!' },

  { name: 'Amartya Chaudhuri', year: 2026, tags: ['tadoba'], text: 'We went on 4 safaris in 3 days, it was a mix of Buffer + Core areas and morning + afternoon safaris. Stay, transport, communication, overall service and attitude, everything was better than our expectation.' },
  { name: 'Ashmi Gala', year: 2025, tags: ['tadoba'], text: 'We visited tadoba and we had wonderful experience, amazing safari witnessing tiger in all 3 , superb stay with yummy food …', photo: 'tiger-dry-leaves-tadoba', alt: 'A tiger crossing dry leaf litter in Tadoba' },
  { name: 'Drishti Haria', year: 2026, tags: ['pench'], text: 'They helped us plan a wonderful Pench safari at the very last minute, with great zone options and an excellent set of guides.' },
  { name: 'Krati Sharma', year: 2026, tags: ['families'], text: 'The stay, the hospitality, the safari everything was perfect, no complaints anywhere! … my family and I had a great time!', photo: 'safari-lodge-bamboo-path', alt: 'A stone path through bamboo at a safari lodge' },
  { name: 'Drashti Doshi', year: 2025, tags: ['tadoba'], text: 'He made sure to collect every feedback we had and checked in on us daily to make sure everything was smooth. … It was paradise in Tadoba for 7 nights!' },
  { name: 'Shabbir Khan', year: 2024, text: 'In addition to his business he gives personal attention. Every thing went on very well, professionally organised.', photo: 'tiger-looking-from-behind-tree', alt: 'A tiger looking straight at the camera from behind a tree' },
  { name: 'Anandarup Banerjee', year: 2026, tags: ['tadoba'], text: 'We covered Nagzira, Umred- Karandla, Tadoba and Tippeswar from 15th to 22nd Feb 26. All arrangements including airport pick up and drop were perfect.' },
  { name: 'Riddhi Popat', year: 2026, tags: ['groups', 'pench'], text: 'We were 15 people & somewhat demanding & they didn’t let us down even for a single experience.' },
  { name: 'Angalakuduru Raghunandan', year: 2024, tags: ['tadoba'], text: '… i could watch the majestic tiger Xylo n pretty tigress Veera … my nxt tour is to Bandhavgarh in November with WILD EXCURSIONS', photo: 'tiger-cooling-in-forest-pool', alt: 'A tiger cooling off in a forest pool' },
  { name: 'Shantanu Deshpande', year: 2026, tags: ['tadoba'], text: 'We had a very good experience right from the first phone call till the time we checkedout of the resort … followup’s every morning to check if everything is in order is noteworthy …' },
  { name: 'Aravind Sivakumar', year: 2024, tags: ['tadoba'], text: 'Extremely well planned tadoba trip with zero glitches. … Hardik carefully crafted our safari experience and accompanied us on all safaris.' },
  { name: 'Sam Rau', year: 2023, tags: ['pench'], text: 'Absolutely transperant dealing with perfect planning, is all I can say about Hardik Patel. … Pench Safaris in Jan 23 was a superb experience', photo: 'guests-lodge-dining-table', alt: 'Guests sharing a table at a lodge dining room' },
  { name: 'Abhijeet Athalye', year: 2026, tags: ['tadoba'], text: 'Buffer and Core Zone Visits excellently managed - Although the cost is High - The services are of equivalent Quality too.', photo: 'tiger-dense-leaves-tadoba', alt: 'A tiger watching from dense leaves' },
  { name: 'Venkat Palakodety', year: 2024, tags: ['groups', 'tadoba'], text: 'We were team of 16 people with quite a few demands … Hardik made wonderful arrangements and met all our requirements …' },
  { name: 'Alok Biswas', year: 2024, stars: 4, tags: ['tadoba'], text: 'Other 2 safari brought us close to spotted deers, sambars, wildboars, nilgai, owls and variety of birds.', photo: 'tiger-resting-by-water-tadoba', alt: 'A tiger resting beside water in August' },
  { name: 'Dacha Vaishnavi', year: 2024, tags: ['groups', 'tadoba'], text: 'They provided very good food and hospitality for our group and presented us with a folk dance on one of the day along with a campfire setup at night.' },
  { name: 'Vidya Barde', year: 2024, tags: ['tadoba'], text: 'We had a lifetime experience during the Safari at Kesala Ghat. Hardik was very helpful and made sure the process is smooth.', photo: 'tiger-behind-safari-jeep-tadoba', alt: 'A tiger passing close behind a parked safari jeep' },
  { name: 'Neha Motta', year: 2023, text: 'You have been great and honest at communicating and suggesting things and very easy to reach at all times.' },
  { name: 'AnnuVv', year: 2026, text: 'Everything was planned well, and we truly enjoyed every moment—from the adventure and beautiful sights to the smooth coordination throughout.', photo: 'safari-lodge-lights-after-dark', alt: 'A safari lodge glowing with light after dark' },
  { name: 'Ankit Gupta', year: 2024, tags: ['tadoba'], text: 'The accommodation was comfortable, the food was delicious, and every detail was handled seamlessly.' },
  { name: 'Nahush Savant', year: 2025, text: 'The safari was thrilling, the guides were very knowledgeable, and it was amazing to see wildlife in their natural habitat.' },
  { name: 'Makarand Kulkarni', year: 2024, tags: ['tadoba'], text: 'Despite untimely rain weather and rains we saw six tigers, cubs and other wildlife.', photo: 'young-tigers-dry-grass-tadoba', alt: 'Two young tigers walking together through dry grass' },
  { name: 'Ashutosh Kadam', year: 2024, text: 'We did a total of 6 safaris and they were all well managed. Our hotel stay and all of the meals were amazing!' },
  { name: 'Ishaan Deshmukh', year: 2023, tags: ['tadoba'], text: 'Hardik from Wild excursions was very helpful throughout the booking, resort selection, cab pick up-drop, gypsy booking process.' },
  { name: 'Bhavik Patel', year: 2024, tags: ['groups', 'tadoba'], text: 'Amazing Safari & Mind Blowing Experience Throughout The Trip At Tadoba National Park.', photo: 'friends-safari-lodge-steps', alt: 'A group of friends on the steps of their safari lodge' },
  { name: 'Pragya Jhorn', year: 2026, text: 'The coordination was really nice during the entire trip, resort was great and the food was super tasty.' },
  { name: 'Shankar De', year: 2024, stars: 4, text: 'Trip was well arranged by Mr. Hardik from wild excursions and was constantly in touch with us to ensure everything as committed.' },
  { name: 'Vishal Jamnekar', year: 2023, tags: ['groups', 'pench'], text: 'Safari Arranged by Wild Excursions was really fantastic. … Ambiance at Resort is overwhelming.', photo: 'guests-kohka-wilderness-resort-pench', alt: 'A group of guests at the entrance wall of Kohka Wilderness Resort' },
  { name: 'Sourav Das', year: 2023, tags: ['tadoba'], text: 'This is my 3rd visit to Tadoba and was the best one.' },
  { name: 'Suman Dutta', year: 2025, text: 'The stay was fabulous n the food made us drool during each meal.' },
  { name: 'Anu Kulkarni', year: 2025, text: 'The booking process was smooth, and the resort was comfortable, clean, and well-maintained.' },
  { name: 'Kapil Rajput', year: 2023, text: 'Well arrange trip at start to end', photo: 'sambar-stag-antlers', alt: 'A sambar stag with tall antlers' },
  { name: 'Krutika Kharbe', year: 2026, tags: ['pench'], text: 'Our first jungle safari at Pench was very nicely planned and managed by Hardik.' },
  { name: 'Bhushan Salunkhe', year: 2025, tags: ['families'], text: 'Kids enjoyed the stay. The safari guide was very helpful …' },
  { name: 'Balaji Veerasamy', year: 2024, text: 'Most importantly the staffs are very courteous, friendly and very responsive.' },
  { name: 'Mukund Thakare', year: 2022, tags: ['tadoba'], text: 'They prioritise customer comfort and are very friendly.' },
  { name: 'Adarsh Anumula', year: 2024, text: 'Life time experience', photo: 'forest-stream-in-shade', alt: 'A clear forest stream under shady trees' },
  { name: 'Arpita Jasani', year: 2026, tags: ['tadoba'], text: 'Safaris, stay, food, and hospitality - all hit the mark!' },
  { name: 'Sandeep Thakre', year: 2022, text: 'The safari and the resort recommended were really good and he was receptive to good feedback too.' },
  { name: 'Sagar Bokde', year: 2025, text: 'Great value for money. All Arrangement was Awesome.' },
  { name: 'Arvind Magadum', year: 2023, tags: ['tadoba'], text: 'We had the lovely and amazing time exploring TADOBA. … Enjoyed the stay and good food with greater hospitality' },
  { name: 'Monali Awasarmal', year: 2026, text: 'Amazing guide and driver due to which we were able to to see the forest and animals well.' },
  { name: 'Raj Rajkotia', year: 2022, text: 'Excellent assistance By Hardik. Very Happy with Service.' },
  { name: 'Vinod Uniyal', year: 2022, tags: ['families', 'tadoba'], text: 'My Tadoba jungle safari experience was great. We as a family enjoyed the jungle safari.' },
  { name: 'PJ Enjoy', year: 2026, text: '… stay safari everything was up to the mark …' },
  { name: 'Bhavna Kaul', year: 2024, text: 'The best organizers' },
  { name: 'Vasudha Shelar', year: 2026, text: 'It was an amazing experience. Thank you team Wild Excursions!!!' },
  { name: 'Devanshi Patel', year: 2022, text: '… this was the experience never felt before …' },
];

/** The gallery: photos not already on a card. */
export const guestGallery: { photo: string; by: string; alt: string }[] = [
  { photo: 'tiger-evening-light-forest', by: 'Shashank Upasani', alt: 'A tiger stepping out of the shade into evening light' },
  { photo: 'spider-on-web-forest', by: 'Krati Sharma', alt: 'A large spider waiting on its web' },
  { photo: 'tiger-looking-over-shoulder', by: 'Shabbir Khan', alt: 'A tiger looking over its shoulder in thick forest' },
  { photo: 'tiger-under-fallen-branch', by: 'Bhavik Patel', alt: 'A tiger walking under a fallen branch' },
  { photo: 'spotted-deer-stag-forest', by: 'Kapil Rajput', alt: 'A spotted deer stag between dark tree trunks' },
  { photo: 'tiger-sitting-in-pool-reeds', by: 'Angalakuduru Raghunandan', alt: 'A tiger sitting in a pool beside green reeds' },
  { photo: 'forest-lake-after-rain', by: 'Adarsh Anumula', alt: 'A quiet forest lake after the rains' },
  { photo: 'tigress-and-cub-side-by-side', by: 'Makarand Kulkarni', alt: 'A tigress and her cub side by side' },
  { photo: 'spotted-deer-stag-golden-light', by: 'Shashank Upasani', alt: 'A spotted deer stag in golden light' },
  { photo: 'tiger-sandy-safari-track', by: 'Venkat Palakodety', alt: 'A tiger walking down a sandy safari track' },
  { photo: 'safari-lodge-veranda', by: 'Vishal Jamnekar', alt: 'A lodge veranda with white benches and red floors' },
  { photo: 'gaur-indian-bison-forest', by: 'Ashmi Gala', alt: 'A gaur, the Indian bison, crossing open forest' },
  { photo: 'tiger-edge-of-misty-water', by: 'Kapil Rajput', alt: 'A tiger at the edge of misty water' },
  { photo: 'tiger-cub-leafy-path', by: 'Shabbir Khan', alt: 'A tiger cub coming down a leafy path' },
  { photo: 'leopard-in-forest-shade', by: 'Somnath Ghosh', alt: 'A leopard slipping through the shade' },
];

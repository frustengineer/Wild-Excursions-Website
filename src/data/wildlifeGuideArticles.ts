/**
 * Long-form wildlife and reference guides (December 2026): venomous snakes, honey badger,
 * otters, parakeets and national parks in India. Merged into the blog in articles.ts.
 *
 * Accuracy notes for editors:
 *  - Snakebite figures: Suraj et al. 2020, eLife (Million Death Study), and the Union Health
 *    Ministry's National Action Plan for Prevention and Control of Snakebite Envenoming (NAPSE, 2024).
 *  - King cobra split: European Journal of Taxonomy 961 (2024).
 *  - Honey badger density in Tadoba: Chatterjee, Nigam & Habib 2020, Frontiers in Ecology and Evolution 8:585256.
 *  - Eurasian otter in Satpura and Balaghat: Wildlife Conservation Trust camera-trap work (2019) and
 *    Sanctuary Asia, December 2024.
 *  - National park totals: WII protected-area database (106, 44,402.95 km2) and MoEFCC/EIACP list (Feb 2025, 44,853.09 km2, state-wise list); Sikhna Jwhwlao preliminary notification Mar 2025
 *    and NTCA's tiger reserve list (Madhav, the 58th, notified March 2025).
 *  - Where-found tables: honey badger (Chatterjee 2020; WII Melghat; Bandhavgarh park site; Pati et al., Indian Forester (Gir);
 *    JoTT Kachchh; Gupta 2012 Sariska; Small Carnivore Conservation 2026 (Jhalana, Sathyamangalam); Dudhwa news reports;
 *    JoTT 9209 (2024) Tarai East; Mishra & Bisht 2023 Similipal; Adhya & Dey 2022 Chilika; Aditya 2020 Eastern Ghats;
 *    Gubbi 2014 and Krishnan 2016 Karnataka). Otters: Joshi 2016 Satpura, Jena 2016 Balaghat, Chhattisgarh 2022, Palei 2024
 *    Hirakud, Mudappa 2018 Anamalai, Mohan 2023 Kerala, Pal 2021 Bhagirathi, Javid 2024 Gurez, Singh 2023 Neeru, Lepcha 2026
 *    Sikkim, Bhattacharya 2019 and Bida & Rai 2025 Arunachal, Mishra 2018 Similipal, Kaziranga small-clawed 2024, Hussain &
 *    Choudhury 1997 Chambal, Gupta 2020 Corbett, Khan 2014 Ganga, Manjrekar & Prabu 2014 Sundarbans, JoTT 10066 Raigad, JoTT 9692
 *    Cauvery, Utthamapandian 2025 Vellar. Parakeets: park checklists, eBird, Avibase; Bayani & Dandekar, Indian Birds 13(5) (Tadoba).
 * Do not add park-specific species claims without a source.
 */
import type { Article } from './articles';
import snakeHero from '../assets/stock/indian-cobra-stock-01.webp';
import honeyBadgerHero from '../../home_images/honey-badger-wildlife-01.webp';
import otterHero from '../assets/stock/smooth-coated-otter-stock-01.webp';
import parakeetHero from '../assets/stock/rose-ringed-parakeet-stock-01.webp';
import parksTiger from '../assets/stock/tadoba-tigers-lake-edge.webp';
import parksRhino from '../assets/stock/kaziranga-rhino-calf-stock-01.webp';
import parksLion from '../assets/stock/gir-asiatic-lion-stock-01.webp';

const author = { name: 'Hardik Patel', role: 'Founder' };
const date = 'December 16, 2026';

export const wildlifeGuideArticles: Article[] = [
  /* ------------------------------------------------------------------ */
  /* 1. Venomous snakes in India                                         */
  /* ------------------------------------------------------------------ */
  {
    slug: 'venomous-snakes-in-india',
    title: `Venomous Snakes in India: The Big Four, 12 Species to Know and Snakebite First Aid`,
    metaTitle: `Venomous Snakes in India: Big Four, Full List & First Aid`,
    metaDescription: `The most venomous snakes in India, how to identify the Big Four, which snake kills the most people, harmless lookalikes, and what to do after a snakebite.`,
    category: 'India',
    date,
    readTime: '13 min read',
    theme: 'light',
    author,
    image: snakeHero,
    excerpt: `India has the highest snakebite toll in the world, and four species cause most of it. Here is how to recognise the Big Four and eight other venomous snakes, which harmless snakes are mistaken for them, and the first aid that actually helps.`,
    quickAnswer: `The most dangerous venomous snakes in India are the <strong>Big Four</strong>: the <strong>spectacled cobra</strong> (<em>Naja naja</em>), the <strong>common krait</strong> (<em>Bungarus caeruleus</em>), <strong>Russell’s viper</strong> (<em>Daboia russelii</em>) and the <strong>saw-scaled viper</strong> (<em>Echis carinatus</em>). Together they cause most of the roughly <strong>58,000 snakebite deaths a year</strong> estimated for India between 2000 and 2019, with Russell’s viper responsible for the largest share. The common krait is often called India’s most venomous land snake because its venom is extremely potent and its bite, usually at night, can be painless. The world’s most venomous snake by laboratory tests, the inland taipan, lives in Australia, not India. If someone is bitten: keep them still, immobilise the limb, remove rings and watches, and get them to a hospital that stocks <strong>anti-snake venom</strong> as fast as possible. Do not cut, suck, apply ice or tie a tight tourniquet.`,
    factTable: {
      caption: 'Venomous snakes in India — at a glance',
      head: ['Question', 'Short answer'],
      rows: [
        ['Most dangerous snakes in India', 'The Big Four: spectacled cobra, common krait, Russell’s viper, saw-scaled viper'],
        ['Snake that kills the most people', 'Russell’s viper'],
        ['Most potent venom on land in India', 'Common krait (a neurotoxin that paralyses breathing)'],
        ['Most venomous snake in the world', 'Inland taipan of Australia, by laboratory venom tests'],
        ['Deaths per year in India', 'About 58,000 a year on average, 2000–2019 (eLife, 2020)'],
        ['Treatment', 'Polyvalent anti-snake venom (ASV), given in hospital'],
        ['Peak season', 'Monsoon months, when rain floods burrows and fields are busy'],
        ['National goal', 'Halve snakebite deaths by 2030 (NAPSE, launched 2024)'],
      ],
    },
    sections: [
      {
        paragraphs: [
          `Ask a naturalist in the forests around Nagpur which animal worries them most and many will not say tiger. They will say krait. Tigers are seen, studied and given space. Kraits slip into houses at night, and their bite can be so painless that people go back to sleep.`,
          `India has the highest snakebite burden on earth. A study published in <em>eLife</em> in 2020 estimated about <strong>1.2 million snakebite deaths in India between 2000 and 2019</strong>, an average of around 58,000 a year, most of them in rural farming families during the monsoon. Almost every one of those deaths is preventable with fast transport and anti-venom.`,
          `This guide covers the snakes that matter: the Big Four, eight other venomous species by region, the harmless snakes that get killed because they look similar, and the first aid that genuinely helps. It is written for travellers, but it is just as useful at home.`,
        ],
      },
      {
        heading: 'Venomous or poisonous? A quick note on words',
        paragraphs: [
          `People search for the “most poisonous snake”, but snakes are <strong>venomous</strong>, not poisonous. Venom is injected through fangs; poison is something harmful when eaten or touched. A cobra is venomous. A pufferfish is poisonous. It is a small distinction, but it matters when you read medical advice: snake venom only does harm once it enters the body through a bite.`,
          `Indian snake venoms work in two broad ways. <strong>Neurotoxic</strong> venoms (cobras, kraits, coral snakes) block nerve signals and can stop breathing. <strong>Haemotoxic</strong> venoms (Russell’s viper, saw-scaled viper, pit vipers) break down blood clotting and tissue, causing bleeding, swelling and often kidney damage.`,
        ],
      },
      {
        heading: 'The Big Four: India’s most dangerous snakes',
        image: 'indian-cobra-stock-01',
        paragraphs: [
          `India’s standard anti-venom is made against four species, which is why doctors call them the Big Four. They are widespread across mainland India, including the farmland and forest edges of Maharashtra and Madhya Pradesh, and they live close to people, which is what makes them dangerous.`,
          `How much each one matters depends on where you are. In the nationwide <em>eLife</em> study of 2020, where the snake behind a death could be identified, <strong>Russell’s viper caused about 43%</strong>, kraits about 18% and cobras about 12%. The saw-scaled viper caused fewer deaths overall, but it is the main biter in dry, rocky districts where it is abundant.`,
        ],
        table: {
          caption: 'The Big Four venomous snakes of India',
          head: ['Snake', 'How to recognise it', 'Venom and bite', 'Where it lives'],
          rows: [
            ['<strong>Spectacled cobra</strong><br><em>Naja naja</em>', 'Raises a wide hood when threatened; most have a spectacle-shaped mark on the back of the hood', 'Neurotoxic. Pain and swelling, then drooping eyelids and breathing trouble', 'Almost all of mainland India, from city edges to forest and from the plains into the lower Himalaya. In much of the northeast the monocled cobra is the commoner cobra'],
            ['<strong>Common krait</strong><br><em>Bungarus caeruleus</em>', 'Glossy blue-black with thin white bands in pairs; shy and active at night', 'Strongly neurotoxic. Bite may be painless; symptoms can start hours later', 'Most of mainland India, from Punjab and Rajasthan east to West Bengal and south to Tamil Nadu, but not the high Himalaya. Often enters village homes at night'],
            ['<strong>Russell’s viper</strong><br><em>Daboia russelii</em>', 'Heavy body with three rows of dark chain-like spots; loud hiss', 'Haemotoxic. Bleeding, clotting failure and kidney injury', 'Open grassland, scrub and farmland across most of India, from the plains of the north to the south; it avoids dense forest and is common in rice-growing areas'],
            ['<strong>Saw-scaled viper</strong><br><em>Echis carinatus</em>', 'Small, sandy-brown, rubs its scales to make a sizzling sound', 'Haemotoxic. Bleeding from gums and wounds', 'Dry, open and rocky country: Rajasthan, Gujarat, Maharashtra (very common on the laterite plateaus of the Konkan coast around Ratnagiri and Deogad), the Deccan plateau and Tamil Nadu'],
          ],
        },
      },
      {
        heading: 'Which is the most venomous snake in India?',
        image: 'common-krait-stock-01',
        paragraphs: [
          `There are two honest answers, depending on what you mean.`,
          `<strong>By strength of venom, the common krait.</strong> Drop for drop, its neurotoxin is among the most potent of any Indian land snake. Kraits are timid by day and rarely bite unless pressed, but at night they hunt other snakes and rodents inside houses, and people sleeping on the floor are bitten without waking. That is why mosquito nets and sleeping on a raised bed are some of the best protection in rural India.`,
          `<strong>By deaths caused, Russell’s viper.</strong> In the national data, Russell’s viper accounts for the largest share of snakebite deaths where the species is known, about 43% in the 2020 <em>eLife</em> study. It is common in farmland, bites readily when stepped on, and its venom causes bleeding and kidney failure that need hospital care, often dialysis.`,
          `If you meant the world: the <strong>inland taipan</strong> of central Australia has the most toxic venom measured in laboratory tests. It almost never meets people. The snakes that matter in India are the ones that share our fields and homes.`,
        ],
      },
      {
        heading: '8 more venomous snakes in India, by region',
        paragraphs: [
          `Beyond the Big Four, India has several other medically important snakes. Most are regional, so where you live or travel decides which ones you might meet.`,
        ],
        table: {
          caption: 'Other venomous snakes of India',
          head: ['Snake', 'Scientific name', 'Main region in India', 'Why it matters'],
          rows: [
            ['King cobra', '<em>Ophiophagus hannah</em> and <em>O. kaalinga</em>', 'Western Ghats (Agumbe in Karnataka is the best-studied site), the northeast, the Himalayan foothills of Uttarakhand, the Eastern Ghats of Odisha and the Andaman Islands', 'World’s longest venomous snake. Split into four species in 2024; the Western Ghats king cobra is now <em>O. kaalinga</em>'],
            ['Monocled cobra', '<em>Naja kaouthia</em>', 'West Bengal, Odisha, Bihar and the northeast, including Assam', 'Single ring-shaped mark on the hood; neurotoxic'],
            ['Banded krait', '<em>Bungarus fasciatus</em>', 'Mainly the east and northeast, including West Bengal, Odisha and Assam', 'Bold yellow and black bands; neurotoxic but rarely bites'],
            ['Sind krait', '<em>Bungarus sindanus</em>', 'Northwest, including Rajasthan and Punjab', 'Very potent venom; standard anti-venom works less well against it'],
            ['Hump-nosed pit viper', '<em>Hypnale hypnale</em>', 'Western Ghats, especially Kerala and Karnataka, and the coastal lowlands of Kerala', 'Small but a significant cause of bites in the southwest; standard Indian anti-venom does not cover it'],
            ['Malabar pit viper', '<em>Craspedocephalus malabaricus</em>', 'Wet forests of the Western Ghats, from southern Maharashtra (Amboli) south to Kerala', 'Colourful forest viper; painful bites, rarely fatal'],
            ['Slender coral snake', '<em>Calliophis melanurus</em>', 'Peninsular India', 'Tiny, secretive, neurotoxic; bites are very rare'],
            ['Beaked sea snake', '<em>Hydrophis schistosus</em>', 'Coasts of India', 'Causes most sea snake bites, usually to fishers handling nets'],
          ],
        },
      },
      {
        heading: 'Harmless snakes that get mistaken for venomous ones',
        paragraphs: [
          `Fear kills a lot of harmless snakes in India, and those snakes do people a favour by eating rats. A few lookalikes worth knowing:`,
        ],
        list: [
          `<strong>Indian rat snake</strong> (<em>Ptyas mucosa</em>): long, fast and often confused with a cobra. It has no hood and is non-venomous.`,
          `<strong>Common wolf snake</strong> (<em>Lycodon aulicus</em>): brown with pale bands, so it is mistaken for a krait. Non-venomous, though it bites if handled.`,
          `<strong>Common sand boa</strong> (<em>Eryx conicus</em>): thick and blotched like a Russell’s viper, but slow and harmless.`,
          `<strong>Indian rock python</strong> (<em>Python molurus</em>): large and powerful but non-venomous, and legally protected.`,
          `<strong>Checkered keelback</strong> (<em>Fowlea piscator</em>): the common water snake of ponds and paddy fields. Non-venomous.`,
        ],
      },
      {
        heading: 'Snakebite first aid: what to do and what not to do',
        image: 'russells-viper-stock-01',
        paragraphs: [
          `Good first aid for a snakebite is mostly about what you do <em>not</em> do. The goal is to get the person to anti-venom quickly and calmly, without making the bite worse on the way.`,
        ],
        list: [
          `<strong>Move away from the snake</strong> and do not try to catch or kill it. A photo from a safe distance helps, but is not essential; doctors treat by symptoms.`,
          `<strong>Keep the person still and calm.</strong> Movement spreads venom faster.`,
          `<strong>Immobilise the bitten limb</strong> like a fracture, with a splint and loose bandage, and keep it at about heart level.`,
          `<strong>Remove rings, watches, anklets and tight clothing</strong> before swelling starts.`,
          `<strong>Go to the nearest hospital or health centre that stocks anti-snake venom</strong>. Call 108 for an ambulance where available, and carry the person rather than letting them walk.`,
          `<strong>Note the time of the bite</strong> and any symptoms, such as drooping eyelids, bleeding gums or trouble swallowing.`,
        ],
      },
      {
        headingLevel: 3,
        heading: 'Never do these',
        paragraphs: [
          `Do not cut the wound, suck out venom, apply ice or chemicals, or tie a tight tourniquet that cuts off blood flow. Do not give alcohol or painkillers like aspirin. And do not waste time on herbal remedies, “snake stones” or faith healers: delay is the single biggest reason people die of snakebite in India.`,
          `A bite with no symptoms can still be a venomous bite. Kraits in particular can cause paralysis hours later, so every suspected bite needs hospital observation.`,
        ],
      },
      {
        heading: 'Anti-venom and India’s national snakebite plan',
        paragraphs: [
          `India’s standard treatment is <strong>polyvalent anti-snake venom (ASV)</strong>, which works against all four of the Big Four. It is given only in a hospital, because some people react to it. It is not designed for the king cobra, the hump-nosed pit viper or some regional kraits, which is one more reason to get to a proper hospital rather than a local clinic.`,
          `In March 2024 the Union Health Ministry launched the <strong>National Action Plan for Prevention and Control of Snakebite Envenoming (NAPSE)</strong>, with the goal of halving snakebite deaths by 2030. A snakebite helpline, <strong>15400</strong>, has been piloted in Puducherry, Madhya Pradesh, Assam, Andhra Pradesh and Delhi.`,
        ],
      },
      {
        heading: 'Are snakes a risk on a jungle safari?',
        image: 'saw-scaled-viper-stock-01',
        paragraphs: [
          `Very little. On a safari in <a href="/tadoba-national-park/">Tadoba</a>, <a href="/pench-national-park/">Pench</a> or any other tiger reserve you stay inside an open jeep on forest tracks, and park rules do not allow you to step out except at marked points. Snakes avoid vehicles and people. Seeing one at all is a treat, most often on warm evenings or after the first rains, and your naturalist will keep a respectful distance.`,
          `The sensible precautions are at the lodge, not in the jeep: use a torch when walking after dark, wear closed shoes outdoors at night, and look before putting your hand into dark corners or woodpiles. Forest resorts in central India deal with snakes calmly and know who to call to move one.`,
          `Want to know which animals you are actually likely to see on a central Indian safari? Our guides to <a href="/best-places-to-see-tigers-in-india/">the best places to see tigers in India</a> and to <a href="/blogs/national-parks-in-india/">India’s national parks</a> are the place to start.`,
        ],
        circuitCards: ['tadoba-pench-tiger-safari', 'jungle-book-trail', 'madhya-pradesh-tiger-triangle'],
      },
    ],
    faqs: [
      { question: 'Which is the most venomous snake in India?', answer: 'By strength of venom, the common krait (Bungarus caeruleus) is generally considered the most venomous land snake in India. By number of deaths caused, Russell’s viper (Daboia russelii) is the most dangerous.' },
      { question: 'What are the Big Four snakes of India?', answer: 'The spectacled cobra, common krait, Russell’s viper and saw-scaled viper. They cause most snakebite deaths in India, and India’s polyvalent anti-venom is made against these four.' },
      { question: 'Which snake kills the most people in India?', answer: 'Russell’s viper accounts for the largest share of snakebite deaths in India where the species is identified. It is common in farmland and its venom causes bleeding and kidney failure.' },
      { question: 'What is the most venomous snake in the world?', answer: 'The inland taipan of central Australia has the most toxic venom in laboratory tests. It is shy and lives far from people, so it causes very few bites.' },
      { question: 'How many people die of snakebite in India every year?', answer: 'A study published in eLife in 2020 estimated about 58,000 snakebite deaths a year in India on average between 2000 and 2019, roughly half of the world’s total.' },
      { question: 'Is there anti-venom for every snake in India?', answer: 'No. India’s polyvalent anti-snake venom covers the Big Four. It is not designed for the king cobra, the hump-nosed pit viper or some regional kraits, whose bites need specialist hospital care.' },
      { question: 'What should you do immediately after a snakebite?', answer: 'Keep the person still and calm, immobilise the bitten limb, remove rings and tight items, and get them to a hospital with anti-snake venom as fast as possible. Do not cut, suck, apply ice or tie a tight tourniquet.' },
      { question: 'Is the king cobra found in India?', answer: 'Yes. King cobras live in the Western Ghats, the northeast, the Himalayan foothills and the Andaman Islands. Since 2024 scientists recognise four king cobra species, and the Western Ghats population is now called Ophiophagus kaalinga.' },
      { question: 'Are snakes dangerous on a tiger safari in India?', answer: 'Hardly at all. You stay inside the jeep throughout the drive and snakes avoid vehicles. The sensible precautions are at the lodge: carry a torch after dark and wear closed shoes.' },
    ],
    relatedLink: {
      label: 'National parks in India',
      href: '/blogs/national-parks-in-india/',
      text: 'how many national parks India has, the largest, the oldest and the ones worth a safari',
    },
  },

  /* ------------------------------------------------------------------ */
  /* 2. Honey badger in India                                            */
  /* ------------------------------------------------------------------ */
  {
    slug: 'honey-badger-in-india',
    title: `Honey Badger in India: Facts, Habitat and Where to See the Ratel`,
    metaTitle: `Honey Badger in India: Facts, Habitat & Where to See It`,
    metaDescription: `The honey badger (Mellivora capensis) in India: what it eats, where it lives, its snake-venom resistance, the Tadoba camera-trap study, and where to see one.`,
    category: 'Tadoba',
    date,
    readTime: '12 min read',
    theme: 'light',
    author,
    image: honeyBadgerHero,
    excerpt: `The honey badger lives across much of India, yet most people never see one. Here is what the ratel really is, what it eats, why it shrugs off bee stings and cobra bites, and what a camera-trap study in Tadoba revealed about its secret night life.`,
    quickAnswer: `Yes, the <strong>honey badger</strong> or <strong>ratel</strong> (<em>Mellivora capensis</em>) lives in India. It is found in forests, scrub, ravines and dry grassland across much of the country, from the deserts of Rajasthan to the teak forests of central India and the coast of Odisha. It is not a true badger but a large member of the weasel family, with a grey-white back, black underside, thick loose skin and long digging claws. It eats rodents, reptiles including venomous snakes, insects, bee larvae and fruit. Honey badgers are mostly <strong>nocturnal</strong>, so sightings on a day safari are rare. One of the best-studied populations in India is in <strong>Tadoba-Andhari Tiger Reserve</strong>, where a 2020 camera-trap study estimated about 14 honey badgers per 100 km². The species is listed as Least Concern by the IUCN and has the highest level of legal protection in India.`,
    factTable: {
      caption: 'Honey badger — at a glance',
      head: ['Detail', 'Fact'],
      rows: [
        ['Scientific name', '<em>Mellivora capensis</em> (the only species in its genus)'],
        ['Other names', 'Ratel; often called <em>bijju</em> in Hindi'],
        ['Family', 'Mustelidae (weasels, otters, martens)'],
        ['Size', 'About 5 to 16 kg; males much larger than females'],
        ['Diet', 'Rodents, snakes, lizards, insects, bee larvae, honey, fruit, carrion'],
        ['Active', 'Mostly at night, with peak activity around midnight in Tadoba'],
        ['Range in India', 'Recorded in at least 11 states, from Gujarat and Rajasthan to Odisha, and from the Terai to Tamil Nadu'],
        ['Status', 'IUCN Least Concern; Schedule I, Wildlife (Protection) Act'],
      ],
    },
    sections: [
      {
        paragraphs: [
          `Most visitors to central India’s tiger reserves have never heard that honey badgers live there. That is not because they are rare. It is because they work the night shift. While the jeeps are parked and the gates are shut, honey badgers are out digging up rodents, tearing open termite mounds and raiding beehives, and the only witnesses are camera traps.`,
          `The internet knows the honey badger as the animal that “doesn’t care”. The real animal is more interesting than the meme, and India has one of the most important populations outside Africa.`,
        ],
      },
      {
        heading: 'What is a honey badger?',
        image: 'honey-badger-stock-01',
        paragraphs: [
          `The honey badger, also called the ratel, is the only living species in the genus <em>Mellivora</em>. Despite the name, it is not closely related to the Eurasian badger. It belongs to the weasel family, Mustelidae, alongside otters, martens and wolverines, and sits in a subfamily of its own.`,
          `It is easy to recognise: a broad, low body, a pale grey to white mantle running from the crown down the back, and jet-black legs and underside. The skin is unusually thick and loose, which lets a honey badger twist round and bite an attacker that has grabbed it. The front claws are long and strong for digging. Adults typically weigh between about 5 and 16 kg, and males are clearly bigger than females.`,
          `Its range is huge: most of sub-Saharan Africa, through the Arabian Peninsula and Central Asia, to the Indian subcontinent. In India it is found patchily across much of the mainland.`,
        ],
      },
      {
        heading: 'Honey badger vs Indian badgers: clearing up the confusion',
        paragraphs: [
          `When people in India say “badger” they usually mean the honey badger. India’s only true badger relative in the wild is the <strong>hog badger</strong> (<em>Arctonyx collaris</em>) of the northeast, which has a pig-like snout and a striped face. If you saw a stocky, grey-backed, black-bellied animal digging in central or western India, it was a honey badger.`,
        ],
      },
      {
        heading: 'What do honey badgers eat?',
        paragraphs: [
          `Honey badgers are opportunistic carnivores that will eat almost anything they can dig up or overpower:`,
        ],
        list: [
          `<strong>Rodents</strong> such as gerbils and rats, dug out of their burrows.`,
          `<strong>Reptiles</strong>, including lizards and snakes, even venomous ones.`,
          `<strong>Insects and larvae</strong>, especially termites, beetle grubs and bee brood.`,
          `<strong>Honey</strong>, which gives the animal its name, though it is after the protein-rich larvae as much as the honey.`,
          `<strong>Fruit, eggs and carrion</strong> when they find them.`,
        ],
      },
      {
        headingLevel: 3,
        heading: 'Is a honey badger immune to snake venom?',
        paragraphs: [
          `Not immune, but highly resistant. Research published in 2015 found that honey badgers carry changes in the nerve receptor that cobra-type venoms target, so the venom binds less well. A honey badger bitten by a cobra may collapse for a while and then recover. Its thick skin also protects it from bee stings and many bites. None of this makes it invincible: honey badgers are still killed by large predators and by people.`,
        ],
      },
      {
        heading: 'Where honey badgers live in India',
        paragraphs: [
          `Honey badgers have been recorded in at least eleven Indian states, in dry deciduous forest, thorn scrub, ravines, grassland, desert edges, river banks and even coastal wetlands. The old naturalists’ view still holds: they are commonest in dry and moist deciduous country and in semi-arid land, and they are absent from the high Himalaya and the wettest rainforests.`,
          `The table lists places where the animal has actually been documented, by camera trap, sighting or study, with the source for each. We have left out places where we could only find unconfirmed claims.`,
        ],
        table: {
          caption: 'Where honey badgers have been recorded in India',
          head: ['State', 'Place', 'Record'],
          rows: [
            ['Maharashtra', '<a href="/tadoba-national-park/">Tadoba-Andhari Tiger Reserve</a>', 'Camera-trap study that gave India’s first density estimate (Chatterjee, Nigam and Habib, 2020)'],
            ['Maharashtra', 'Melghat Tiger Reserve', 'Camera-trap study of habitat use and density by the Wildlife Institute of India'],
            ['Madhya Pradesh', '<a href="/bandhavgarh-national-park/">Bandhavgarh Tiger Reserve</a>', 'Listed by the park among its rare species'],
            ['Gujarat', '<a href="/tours/gir/">Gir</a>', '13 sightings in 1998 to 2000, mostly near rivers (<em>Indian Forester</em>); known locally as <em>ghorkodio</em>, the grave digger'],
            ['Gujarat', 'Kachchh', 'Published record in the <em>Journal of Threatened Taxa</em>'],
            ['Rajasthan', 'Sariska Tiger Reserve', 'Record published by Gupta and colleagues (2012)'],
            ['Rajasthan', 'Jhalana–Amagarh Conservation Reserve, Jaipur', 'Record published in <em>Small Carnivore Conservation</em> (2026)'],
            ['Uttar Pradesh', 'Dudhwa Tiger Reserve, including Kishanpur Wildlife Sanctuary', 'Camera traps photographed a family, and one was seen in daylight'],
            ['Uttarakhand', 'Tarai East Forest Division, near Haldwani', 'Camera-trap record along the Sharda canal (<em>Journal of Threatened Taxa</em>, 2024); older records from Dehradun and Lansdowne date to the 1930s'],
            ['Odisha', 'Similipal Tiger Reserve', 'Record published by Mishra and Bisht (2023)'],
            ['Odisha', 'Chilika lagoon', 'A coastal population among wetlands and scrub (<em>Journal of Threatened Taxa</em>, 2022)'],
            ['Andhra Pradesh', 'Northern Eastern Ghats', 'Records published by Aditya and colleagues (<em>Journal of Threatened Taxa</em>, 2020)'],
            ['Karnataka', 'Bannerghatta National Park and other sites in the state', 'Photographic records from the state (Gubbi and colleagues, 2014) and Bannerghatta (<em>Journal of Threatened Taxa</em>, 2016)'],
            ['Tamil Nadu', 'Sathyamangalam Tiger Reserve', 'Record published in <em>Small Carnivore Conservation</em> (2026)'],
          ],
        },
      },
      {
        headingLevel: 3,
        heading: 'Honey badgers in central India’s tiger reserves',
        paragraphs: [
          `In central India the best-documented populations are in <a href="/tadoba-national-park/">Tadoba</a> and Melghat in Maharashtra and <a href="/bandhavgarh-national-park/">Bandhavgarh</a> in Madhya Pradesh. Pench, Kanha, Satpura, Panna, Tipeshwar and Umred-Karhandla have very similar forest, and honey badgers may well live there too, but we could not find a published record from those parks, so we do not list them. If you photograph one there, the forest department and researchers would like to know.`,
        ],
      },
      {
        heading: 'What the Tadoba camera-trap study found',
        paragraphs: [
          `Most of what we know about honey badgers in India comes from camera traps set for tigers. A 2020 study by Chatterjee, Nigam and Habib in <em>Frontiers in Ecology and Evolution</em> used that camera-trap data from Tadoba-Andhari Tiger Reserve to look at the honey badger itself, and it is still one of the best pictures we have.`,
        ],
        table: {
          caption: 'Honey badgers in Tadoba-Andhari Tiger Reserve (Chatterjee et al., 2020)',
          head: ['Finding', 'What it means'],
          rows: [
            ['About 14 honey badgers per 100 km² (range 10–22)', 'The first density estimate for the species in India, and higher than many expected'],
            ['More common where forest cover is higher', 'Healthy forest, not only scrub, is good honey badger habitat'],
            ['Less common at higher elevations', 'They favour the lower, flatter parts of the reserve'],
            ['Activity peaks around midnight', 'Day safaris rarely meet them'],
            ['Little time overlap with tigers, leopards and dhole', 'They keep out of the way of big predators by being active at different hours'],
          ],
        },
      },
      {
        heading: 'Can you see a honey badger on safari?',
        paragraphs: [
          `Honestly, it is a windfall, not something to plan a trip around. Night drives inside tiger reserves are no longer allowed, so your only chances are the edges of the day. The best odds come on the very first drive of the morning, when the gates open around dawn, and in the last half hour before the evening drive ends.`,
          `Travellers do see them. A honey badger trotting across a forest track at first light, or digging furiously at a termite mound, is one of the sightings that naturalists talk about for weeks. If you want to maximise your chances of the unusual, book more drives in one reserve rather than one drive in many, and ask for the earliest morning slot.`,
          `For the best overall experience of central Indian wildlife, Tadoba is a strong choice: high tiger density, easy access from Nagpur, and a reserve where honey badgers are known to be well established.`,
        ],
        tourCards: ['tadoba-short-safari', 'tadoba-tiger-safari', 'tadoba-extended-safari', 'tadoba-grand-safari'],
      },
      {
        heading: 'Threats and protection',
        image: 'honey-badger-stock-02',
        paragraphs: [
          `The honey badger is listed as <strong>Least Concern</strong> globally, but it faces real pressure in India. In some areas it is persecuted because of folklore that it digs up graves, and it is killed for raiding poultry or beehives. Road kills and snares set for other animals take more.`,
          `In India it is protected under <strong>Schedule I of the Wildlife (Protection) Act, 1972</strong>, the highest level of protection, the same as the tiger. Hunting, trapping or trading it is a serious offence. If you find one injured, contact the local forest department rather than handling it: an injured honey badger will defend itself fiercely.`,
        ],
      },
    ],
    faqs: [
      { question: 'Is the honey badger found in India?', answer: 'Yes. The honey badger (Mellivora capensis) lives across much of mainland India, in forest, scrub, ravines, grassland and coastal wetland. It has been recorded in at least 11 states, including Tadoba and Melghat in Maharashtra, Bandhavgarh in Madhya Pradesh, Gir in Gujarat, Sariska in Rajasthan, Dudhwa in Uttar Pradesh, Similipal and Chilika in Odisha, Bannerghatta in Karnataka and Sathyamangalam in Tamil Nadu.' },
      { question: 'Where can I see a honey badger in India?', answer: 'The best-documented places are Tadoba-Andhari and Melghat tiger reserves in Maharashtra, Bandhavgarh in Madhya Pradesh, Gir in Gujarat and Dudhwa in Uttar Pradesh. Because honey badgers are mostly active at night, even in these parks a sighting on a day safari is a matter of luck.' },
      { question: 'What is the scientific name of the honey badger?', answer: 'Mellivora capensis. It is the only living species in the genus Mellivora and belongs to the weasel family, Mustelidae.' },
      { question: 'What is a honey badger called in Hindi?', answer: 'It is often called bijju in Hindi. In English it is also known as the ratel.' },
      { question: 'Is a honey badger dangerous to humans?', answer: 'Not normally. Honey badgers avoid people and are active mainly at night. Like any wild animal they will defend themselves if cornered or handled, so keep your distance.' },
      { question: 'Are honey badgers immune to snake venom?', answer: 'They are highly resistant rather than fully immune. Changes in the nerve receptor that cobra-type venoms target mean the venom binds less well, and a bitten honey badger often recovers.' },
      { question: 'Can I see a honey badger in Tadoba?', answer: 'Honey badgers are well established in Tadoba, but they are mostly active around midnight, so sightings on day safaris are rare. Your best chance is the first morning drive at dawn.' },
      { question: 'Is the honey badger endangered?', answer: 'No. The IUCN lists it as Least Concern. In India it is protected under Schedule I of the Wildlife (Protection) Act, so hunting or trading it is illegal.' },
      { question: 'Is a honey badger a real badger?', answer: 'Not really. Despite the name, it is not closely related to the Eurasian badger. It is a member of the weasel family in a subfamily of its own.' },
    ],
    relatedLink: {
      label: 'Tadoba National Park guide',
      href: '/tadoba-national-park/',
      text: 'zones, gates, seasons and how to plan your Tadoba safari',
    },
  },

  /* ------------------------------------------------------------------ */
  /* 3. Otters in India                                                  */
  /* ------------------------------------------------------------------ */
  {
    slug: 'otters-in-india',
    title: `Otters in India: The 3 Species, Where to See Them and Why They Matter`,
    metaTitle: `Otters in India: 3 Species, Where to See Them & Status`,
    metaDescription: `India's three otters: smooth-coated, Eurasian and Asian small-clawed. How to tell them apart, conservation status, and the rivers and reserves to see them.`,
    category: 'Satpura',
    date,
    readTime: '12 min read',
    theme: 'light',
    author,
    image: otterHero,
    excerpt: `India has three otter species, two of them Vulnerable and one Near Threatened. Here is how to tell them apart, where they live, the Satpura discovery that changed what we know about otters in central India, and the best places to see one in the wild.`,
    quickAnswer: `India has <strong>three species of otter</strong>: the <strong>smooth-coated otter</strong> (<em>Lutrogale perspicillata</em>), the <strong>Eurasian otter</strong> (<em>Lutra lutra</em>) and the <strong>Asian small-clawed otter</strong> (<em>Aonyx cinereus</em>), which is the smallest otter in the world. The smooth-coated and small-clawed otters are listed as <strong>Vulnerable</strong> by the IUCN, and the Eurasian otter as <strong>Near Threatened</strong>. All three are protected in India and listed on CITES Appendix I, which bans international commercial trade. The smooth-coated otter is the one most people see, in family groups along big rivers such as the Chambal, the Ramganga in Corbett and the Denwa backwaters of <strong>Satpura Tiger Reserve</strong>. Satpura is also where camera traps produced the first photographs of the Eurasian otter in central India.`,
    factTable: {
      caption: 'Otters in India — at a glance',
      head: ['Species', 'IUCN status', 'Where in India'],
      rows: [
        ['Smooth-coated otter<br><em>Lutrogale perspicillata</em>', 'Vulnerable', 'Large rivers, reservoirs and mangroves across most of India: Chambal, Corbett, Satpura, Sundarbans, Cauvery'],
        ['Eurasian otter<br><em>Lutra lutra</em>', 'Near Threatened', 'Himalayan streams from Ladakh to Arunachal, Western Ghats hills, and central India (Satpura, Balaghat, Chhattisgarh, Hirakud)'],
        ['Asian small-clawed otter<br><em>Aonyx cinereus</em>', 'Vulnerable', 'Northeast (Kaziranga, Namdapha), Odisha (Similipal) and the Western Ghats'],
      ],
    },
    sections: [
      {
        paragraphs: [
          `A family of otters on a riverbank is one of the most joyful things you can see in an Indian forest. They porpoise through the water in a line, pop up with fish, chirp and whistle to each other, and roll on the sand to dry off. Then, as quickly as they appeared, they are gone.`,
          `Otters are also among the best signs of a healthy river. Where otters thrive, the water is clean enough for fish, the banks are intact and the river still flows. That is exactly why all three of India’s otters are in trouble.`,
        ],
      },
      {
        heading: 'The 3 otter species of India',
        paragraphs: [
          `Otters belong to the weasel family, Mustelidae. India has three of the world’s thirteen otter species, and each fills a different niche.`,
        ],
        table: {
          caption: 'How to tell India’s otters apart',
          head: ['Feature', 'Smooth-coated otter', 'Eurasian otter', 'Asian small-clawed otter'],
          rows: [
            ['Size', 'Largest of the three; up to about 11 kg', 'Medium', 'Smallest otter in the world; under 5 kg'],
            ['Coat', 'Short, sleek, velvety', 'Dense, slightly rough, darker brown', 'Brown, with a pale throat'],
            ['Tail', 'Flattened at the end, like a paddle', 'Rounded and tapering', 'Short and tapering'],
            ['Claws', 'Fully clawed', 'Fully clawed', 'Tiny claws that barely show past the fingers'],
            ['Social life', 'Family groups, often large', 'Mostly solitary or a mother with cubs', 'Family groups'],
            ['Food', 'Mainly fish', 'Fish, frogs, crabs', 'Mainly crabs and molluscs, caught by touch'],
            ['Habitat', 'Big rivers, reservoirs, mangroves', 'Cold, fast hill streams', 'Small streams, paddy fields, wetlands'],
          ],
        },
      },
      {
        headingLevel: 3,
        heading: 'Smooth-coated otter',
        image: 'smooth-coated-otter-stock-01',
        paragraphs: [
          `This is India’s most widespread otter and the one you are most likely to see. Smooth-coated otters live in family groups that hunt together, herding fish into the shallows. They need large, slow rivers with sandy or rocky banks where they can dig dens and rest, and they also use reservoirs and the mangroves of the Sundarbans.`,
          `They are still turning up in new places. In 2025, a tiger survey in Nandhaur Wildlife Sanctuary in Uttarakhand captured the first confirmed photographs of smooth-coated otters there, a reminder of how little we know about where otters survive.`,
        ],
      },
      {
        headingLevel: 3,
        heading: 'Eurasian otter',
        paragraphs: [
          `The Eurasian otter is the same species found across Europe, and in India it was long thought to be limited to the Himalaya, the northeast and a few cold hill streams in the Western Ghats. Records now run from Ladakh and Kashmir to Sikkim and Arunachal, south to the Anamalai Hills, and across central India from Satpura to Chhattisgarh and Odisha’s Hirakud reservoir. It is shy, mostly active at dawn, dusk and night, and hard to tell from a smooth-coated otter at a glance.`,
        ],
      },
      {
        headingLevel: 3,
        heading: 'Asian small-clawed otter',
        paragraphs: [
          `The world’s smallest otter feels its way along stream beds, using sensitive, nimble fingers to find crabs and snails under stones. In India it lives in the northeast, from Kaziranga to Namdapha, in Odisha’s Similipal and Karlapat, and in hill streams of the Western Ghats. It is badly hit by the illegal pet trade in Southeast Asia, which is one reason it was moved to CITES Appendix I in 2019.`,
        ],
      },
      {
        heading: 'The Satpura discovery: otters in tiger country',
        paragraphs: [
          `For decades, the Eurasian otter was not thought to live in central India at all. That changed in Satpura.`,
          `During camera-trap surveys of tigers and leopards in <strong>Satpura Tiger Reserve</strong>, biologists from the Wildlife Conservation Trust found signs that did not fit the smooth-coated otter. They set cameras at the spots the signs pointed to, and photographed Eurasian otters in the reserve’s rugged hill streams, along with records from the <strong>Balaghat</strong> forests nearby. It was the first photographic proof of the species in central India, and it extended the known range of the Eurasian otter by hundreds of kilometres.`,
          `Satpura is also home to smooth-coated otters in the backwaters of the Denwa river. That makes it one of the very few places in India where two otter species share the same reserve, in the same landscape as tigers, leopards, sloth bears and gaur.`,
        ],
      },
      {
        heading: 'Where otters live in India, state by state',
        image: 'smooth-coated-otter-stock-02',
        paragraphs: [
          `Otter surveys in India are patchy, and new records turn up every year, so no list is complete. The table shows places where each species has been documented by camera trap, sighting or study in published sources. We have only listed a place where we found a record.`,
        ],
        table: {
          caption: 'Where India’s otters have been recorded',
          head: ['Otter', 'State', 'Places with records'],
          rows: [
            ['Smooth-coated', 'Madhya Pradesh', '<a href="/tours/satpura/">Satpura Tiger Reserve</a> (Denwa backwaters)'],
            ['Smooth-coated', 'Madhya Pradesh, Rajasthan, Uttar Pradesh', 'National Chambal Sanctuary, along the Chambal river'],
            ['Smooth-coated', 'Uttarakhand', '<a href="/tours/jim-corbett/">Corbett Tiger Reserve</a> (Ramganga and Khoh rivers); Nandhaur Wildlife Sanctuary (first photographs, 2025)'],
            ['Smooth-coated', 'Uttar Pradesh', 'The upper Ganga'],
            ['Smooth-coated', 'West Bengal', 'Sundarbans Tiger Reserve, in the mangrove creeks'],
            ['Smooth-coated', 'Maharashtra', 'Mangroves and creeks of the Raigad coast, including the Savitri river'],
            ['Smooth-coated', 'Karnataka', 'Cauvery Wildlife Sanctuary and the Cauvery and Kabini rivers'],
            ['Smooth-coated', 'Tamil Nadu', 'Vellar estuary, on the east coast'],
            ['Eurasian', 'Madhya Pradesh', '<a href="/tours/satpura/">Satpura Tiger Reserve</a> and the Balaghat forests'],
            ['Eurasian', 'Chhattisgarh', 'First state record, published in 2022'],
            ['Eurasian', 'Odisha', 'Hirakud reservoir'],
            ['Eurasian', 'Tamil Nadu and Kerala', 'Hill streams of the Anamalai Hills and the Kerala Western Ghats'],
            ['Eurasian', 'Uttarakhand', 'Bhagirathi river basin'],
            ['Eurasian', 'Jammu and Kashmir, Ladakh', 'Gurez valley and the Neeru stream, a tributary of the Chenab; Ladakh'],
            ['Eurasian', 'Sikkim', 'Hill streams, including near Gangtok'],
            ['Eurasian', 'Arunachal Pradesh', 'Nyamjang Chu river and Namdapha Tiger Reserve'],
            ['Small-clawed', 'Odisha', 'Similipal Tiger Reserve, Karlapat Wildlife Sanctuary and the Kotagarh forests'],
            ['Small-clawed', 'Tamil Nadu', 'Streams in the plantations of the Valparai plateau, beside Anamalai Tiger Reserve'],
            ['Small-clawed', 'Western Ghats', 'Hill streams of the northern Western Ghats'],
            ['Small-clawed', 'Assam', '<a href="/tours/kaziranga/">Kaziranga</a> (first record, 2024)'],
            ['Small-clawed', 'Arunachal Pradesh', 'Namdapha Tiger Reserve'],
          ],
        },
      },
      {
        headingLevel: 3,
        heading: 'Otters in central India',
        paragraphs: [
          `Central India is better for otters than most people think. <a href="/tours/satpura/">Satpura</a> has both smooth-coated and Eurasian otters, the Balaghat forests and Chhattisgarh have Eurasian otters, and the Chambal holds smooth-coated otters on its northern edge. We could not find a published otter record from Tadoba, Pench, Kanha or Umred-Karhandla, so we have not listed them, though the rivers and reservoirs there may well hold otters.`,
        ],
      },
      {
        headingLevel: 3,
        heading: 'The best places to see otters',
        paragraphs: [
          `You cannot book an otter, but you can put yourself in the right place. These are the best bets for smooth-coated otters, the species most visitors see:`,
        ],
        list: [
          `<strong>Satpura Tiger Reserve, Madhya Pradesh:</strong> the Denwa backwaters and river channels. Satpura is one of the few reserves where you can also explore by boat and on foot with a guide, which suits otter watching.`,
          `<strong>Jim Corbett National Park, Uttarakhand:</strong> otters use the Ramganga river, alongside gharial and mugger crocodiles.`,
          `<strong>National Chambal Sanctuary:</strong> the Chambal river, better known for gharial and river dolphins, also has smooth-coated otters.`,
          `<strong>Sundarbans, West Bengal:</strong> otters in the mangrove creeks, seen from boats.`,
          `<strong>Cauvery and Kabini rivers, Karnataka:</strong> smooth-coated otters are regularly seen from boats.`,
        ],
      },
      {
        headingLevel: 3,
        heading: 'Tips for seeing otters',
        paragraphs: [
          `Go early. Otters are most active in the first hours after dawn and again in the evening. Scan sandbanks and rocks for movement and listen for high-pitched chirps. Look for the signs: piles of droppings full of fish scales (called spraints) on prominent rocks, and webbed footprints in wet sand. Once you find a family, stay quiet and keep your distance; a calm family will often carry on fishing in full view.`,
        ],
        tourCards: ['satpura-short-safari', 'satpura-wildlife-safari', 'satpura-extended-safari', 'satpura-grand-safari'],
        circuitCards: ['kanha-satpura-tiger-safari'],
      },
      {
        heading: 'Why otters are declining in India',
        image: 'smooth-coated-otter-stock-03',
        paragraphs: [
          `India’s otters face a familiar set of problems, nearly all of them about rivers:`,
        ],
        list: [
          `<strong>Sand mining</strong> destroys the banks where otters den and rest.`,
          `<strong>Dams and water diversion</strong> break rivers into pieces and dry out stretches.`,
          `<strong>Pollution</strong> from towns, farms and industry kills the fish otters depend on.`,
          `<strong>Fishing conflict</strong>: otters get trapped in nets and are sometimes killed as competitors.`,
          `<strong>Illegal trade</strong> in otter skins and, for the small-clawed otter, live animals for pets.`,
        ],
      },
      {
        headingLevel: 3,
        heading: 'Legal protection',
        paragraphs: [
          `All three species are protected under the Wildlife (Protection) Act, 1972, so hunting, trapping, keeping or trading them is illegal in India. Since 2019 all three have also been on <strong>CITES Appendix I</strong>, which bans international commercial trade in them.`,
        ],
      },
    ],
    faqs: [
      { question: 'How many species of otter are found in India?', answer: 'Three: the smooth-coated otter (Lutrogale perspicillata), the Eurasian otter (Lutra lutra) and the Asian small-clawed otter (Aonyx cinereus).' },
      { question: 'Which is the most common otter in India?', answer: 'The smooth-coated otter. It is the most widespread, lives in family groups along large rivers, reservoirs and mangroves, and is the species most visitors see.' },
      { question: 'Are otters endangered in India?', answer: 'They are threatened. The IUCN lists the smooth-coated and Asian small-clawed otters as Vulnerable and the Eurasian otter as Near Threatened. All three are protected under Indian law and listed on CITES Appendix I.' },
      { question: 'What is the smallest otter in the world?', answer: 'The Asian small-clawed otter, which usually weighs under 5 kg. In India it has been recorded in the northeast (Kaziranga and Namdapha), in Odisha (Similipal and Karlapat) and in the Western Ghats.' },
      { question: 'Where can I see otters in India?', answer: 'Good places include Satpura Tiger Reserve in Madhya Pradesh, the Ramganga river in Jim Corbett, the National Chambal Sanctuary, the Sundarbans, and the Cauvery and Kabini rivers in Karnataka. Early morning is best.' },
      { question: 'Are there otters in central India?', answer: 'Yes. Satpura Tiger Reserve has both smooth-coated and Eurasian otters, Eurasian otters have also been recorded in the Balaghat forests of Madhya Pradesh, in Chhattisgarh and at Hirakud reservoir in Odisha, and smooth-coated otters live along the Chambal.' },
      { question: 'Are there otters in Satpura Tiger Reserve?', answer: 'Yes. Smooth-coated otters live in the Denwa backwaters, and camera traps in Satpura produced the first photographs of the Eurasian otter in central India.' },
      { question: 'Can you keep an otter as a pet in India?', answer: 'No. All Indian otters are protected under the Wildlife (Protection) Act, 1972, and keeping, buying or selling them is illegal.' },
      { question: 'What do otters eat?', answer: 'Mostly fish. Eurasian otters also take frogs and crabs, and the Asian small-clawed otter feeds mainly on crabs and molluscs that it finds by touch.' },
    ],
    relatedLink: {
      label: 'Kanha and Satpura tiger safari',
      href: '/tours/kanha-satpura-tiger-safari/',
      text: 'Kanha’s meadows followed by Satpura’s rivers, walks and boat trips',
    },
  },

  /* ------------------------------------------------------------------ */
  /* 4. Parakeets in India                                               */
  /* ------------------------------------------------------------------ */
  {
    slug: 'parakeets-in-india',
    title: `Parakeets in India: All Native Species, How to Identify Them and Where to See Them`,
    metaTitle: `Parakeets in India: Native Species, Identification & Facts`,
    metaDescription: `Every parakeet native to India, from rose-ringed to Nicobar: how to identify them, where they live, their status and why keeping one is illegal.`,
    category: 'India',
    date,
    readTime: '11 min read',
    theme: 'light',
    author,
    image: parakeetHero,
    excerpt: `India is home to more than ten native parakeet species, from the rose-ringed parakeet in every city park to the Nicobar parakeet found nowhere else on earth. Here is how to tell them apart, where each one lives, and why the pet trade is the biggest threat they face.`,
    quickAnswer: `India has <strong>about eleven native parakeet species</strong>, all long-tailed parrots in the <em>Psittacula</em> group: the rose-ringed, Alexandrine, plum-headed, Malabar, red-breasted, grey-headed, slaty-headed, blossom-headed, long-tailed and Nicobar parakeets, plus the rare Derbyan parakeet of the far northeast. The most common is the <strong>rose-ringed parakeet</strong> (<em>Psittacula krameri</em>), found across the whole country, including cities. In the forests of central India the three you are most likely to see are the <strong>rose-ringed</strong>, the larger <strong>Alexandrine</strong> and the <strong>plum-headed parakeet</strong>. Several species are Near Threatened and the long-tailed parakeet is Vulnerable, mainly because of trapping for the pet trade. All native parakeets are protected under the Wildlife (Protection) Act, 1972, so catching, buying, selling or keeping them is illegal. The “parakeets” sold legally as pets in India are usually budgerigars, which come from Australia.`,
    factTable: {
      caption: 'Parakeets in India — at a glance',
      head: ['Question', 'Answer'],
      rows: [
        ['Native parakeet species', 'About 11, plus one small hanging parrot'],
        ['Most common', 'Rose-ringed parakeet, found across India'],
        ['Largest', 'Alexandrine parakeet (with the Nicobar parakeet close behind)'],
        ['Found only in India', 'Nicobar parakeet; Malabar parakeet is endemic to the Western Ghats'],
        ['Most threatened', 'Long-tailed parakeet (Vulnerable)'],
        ['Main threat', 'Illegal trapping for the pet trade, and loss of old nesting trees'],
        ['Legal status', 'Protected under the Wildlife (Protection) Act, 1972'],
        ['Legal pet “parakeet”', 'Budgerigar, a bird from Australia'],
      ],
    },
    sections: [
      {
        paragraphs: [
          `Every Indian knows the parakeet. It is the green flash that screeches over rooftops, the bird that raids guava trees, and, sadly, the bird sitting in a small cage outside shops and homes. Far fewer people know that India has around a dozen kinds, some of them found nowhere else on earth.`,
          `This guide covers every native species, how to tell them apart, where each one lives, and the problem nobody likes to talk about: most caged parakeets in India were taken illegally from the wild.`,
        ],
      },
      {
        heading: 'Parrot or parakeet: what is the difference?',
        image: 'rose-ringed-parakeet-stock-01',
        paragraphs: [
          `All parakeets are parrots, but not all parrots are parakeets. “Parakeet” is an informal name for small to medium parrots with long, tapering tails. India’s parakeets all belong to the <em>Psittacula</em> group. India’s one other native parrot, the tiny <strong>vernal hanging parrot</strong> (<em>Loriculus vernalis</em>), has a short tail and sleeps hanging upside down, so it is not a parakeet.`,
          `A note on names: recent bird taxonomies have split the old genus <em>Psittacula</em> into several genera, so you may also see names such as <em>Palaeornis eupatria</em> for the Alexandrine parakeet or <em>Belocercus longicaudus</em> for the long-tailed parakeet. The birds are the same. We use the familiar names here.`,
        ],
      },
      {
        heading: 'All native parakeet species of India',
        image: 'alexandrine-parakeet-stock-02',
        paragraphs: [
          `Status is from the IUCN Red List. Ranges are the main areas in India where each species is found.`,
        ],
        table: {
          caption: 'Native parakeets of India',
          head: ['Parakeet', 'How to identify it', 'Where in India', 'IUCN status'],
          rows: [
            ['<strong>Rose-ringed parakeet</strong><br><em>Psittacula krameri</em>', 'All green, red bill; male has a black and rose-pink neck ring', 'Throughout India, including cities', 'Least Concern'],
            ['<strong>Alexandrine parakeet</strong><br><em>Psittacula eupatria</em>', 'Large and heavy-billed, with a maroon patch on each shoulder', 'Widespread across much of India', 'Near Threatened'],
            ['<strong>Plum-headed parakeet</strong><br><em>Psittacula cyanocephala</em>', 'Male has a plum-red head; female a grey head; tail tipped pale yellow-white', 'Forests and wooded country across most of the mainland', 'Least Concern'],
            ['<strong>Malabar parakeet</strong><br><em>Psittacula columboides</em>', 'Blue-grey body and head with a black collar', 'Western Ghats only', 'Least Concern'],
            ['<strong>Red-breasted parakeet</strong><br><em>Psittacula alexandri</em>', 'Rosy breast, grey head, black “moustache”', 'North and northeast India, Andaman Islands', 'Near Threatened'],
            ['<strong>Grey-headed parakeet</strong><br><em>Psittacula finschii</em>', 'Grey head and very long tail', 'Northeast India', 'Near Threatened'],
            ['<strong>Slaty-headed parakeet</strong><br><em>Psittacula himalayana</em>', 'Dark slate head, red shoulder patch on males', 'Himalaya, roughly 1,250 to 2,500 m', 'Least Concern'],
            ['<strong>Blossom-headed parakeet</strong><br><em>Psittacula roseata</em>', 'Pinkish head fading to blue-grey at the back', 'Eastern and northeastern India', 'Near Threatened'],
            ['<strong>Long-tailed parakeet</strong><br><em>Psittacula longicauda</em>', 'Red cheeks and a very long tail', 'Andaman and Nicobar Islands', 'Vulnerable'],
            ['<strong>Nicobar parakeet</strong><br><em>Psittacula caniceps</em>', 'Large, with a grey head and black eye-stripe', 'Nicobar Islands only', 'Near Threatened'],
            ['<strong>Derbyan parakeet</strong><br><em>Psittacula derbiana</em>', 'Large, lavender-blue head and breast', 'A few records in Arunachal Pradesh', 'Near Threatened'],
          ],
        },
      },
      {
        heading: 'Where to see each parakeet in India',
        paragraphs: [
          `Ranges in field guides are broad, so here are named places where each species is listed on park bird checklists, in eBird and Avibase records, or in published surveys. Several are common in the parks we run safaris in.`,
        ],
        table: {
          caption: 'Where to see India’s parakeets',
          head: ['Parakeet', 'States and regions', 'Parks and places to look'],
          rows: [
            ['Rose-ringed', 'All of India', 'Every city and village; in central India <a href="/tadoba-national-park/">Tadoba</a>, <a href="/pench-national-park/">Pench</a> and <a href="/kanha-national-park/">Kanha</a>'],
            ['Alexandrine', 'Much of India, commonest in the north and centre', '<a href="/tadoba-national-park/">Tadoba</a>, <a href="/pench-national-park/">Pench</a> and <a href="/kanha-national-park/">Kanha</a>'],
            ['Plum-headed', 'Forested mainland India, from the Himalayan foothills south', '<a href="/tadoba-national-park/">Tadoba</a> (listed as a resident on the park’s revised bird checklist), <a href="/pench-national-park/">Pench</a>, <a href="/kanha-national-park/">Kanha</a> and <a href="/tours/jim-corbett/">Corbett</a>'],
            ['Malabar', 'Western Ghats, from Maharashtra south to Kerala', 'Periyar, Dandeli, the Biligirirangan (BR) Hills, the Nilgiris and the Palni Hills'],
            ['Red-breasted', 'Himalayan foothills, the northeast and the Andaman Islands', '<a href="/tours/jim-corbett/">Corbett</a>, Rajaji, <a href="/tours/kaziranga/">Kaziranga</a> and Namdapha'],
            ['Slaty-headed', 'Himalaya, from Jammu and Kashmir to Arunachal', '<a href="/tours/jim-corbett/">Corbett</a> and Rajaji, and hill forest above them'],
            ['Blossom-headed', 'The northeast and eastern foothills', '<a href="/tours/kaziranga/">Kaziranga</a> and Namdapha'],
            ['Grey-headed', 'The northeast', 'Namdapha, Arunachal Pradesh'],
            ['Long-tailed', 'Andaman and Nicobar Islands', 'Forest and plantations on the islands'],
            ['Nicobar', 'Nicobar Islands only', 'Great Nicobar and nearby islands'],
            ['Derbyan', 'Arunachal Pradesh', 'Only a handful of records'],
          ],
        },
      },
      {
        heading: 'The three parakeets you will see in central India',
        image: 'plum-headed-parakeet-stock-01',
        paragraphs: [
          `On a safari in the dry deciduous forests of Maharashtra and Madhya Pradesh, including reserves such as <a href="/tadoba-national-park/">Tadoba</a>, <a href="/pench-national-park/">Pench</a> and <a href="/kanha-national-park/">Kanha</a>, three parakeets make up nearly every sighting. All three appear on the bird checklists of these parks, and the revised checklist of Tadoba-Andhari Tiger Reserve, published in <em>Indian Birds</em>, lists the plum-headed parakeet as a resident. Learning them takes a single morning.`,
        ],
        list: [
          `<strong>Rose-ringed parakeet:</strong> the familiar one. Medium-sized, all green with a red bill. Loud, sharp screeches, usually in flocks.`,
          `<strong>Alexandrine parakeet:</strong> noticeably bigger, with a massive red bill and a maroon shoulder patch. Its call is deeper and harsher. It has declined in many places because so many have been trapped.`,
          `<strong>Plum-headed parakeet:</strong> the forest specialist and, for many birders, the most beautiful. The male’s head glows plum-red to purple; the female’s is soft grey. Its call is a softer, musical “tooi-tooi”. Look for it at flowering trees such as flame of the forest in late winter.`,
        ],
      },
      {
        heading: 'What parakeets eat and how they nest',
        image: 'rose-ringed-parakeet-stock-02',
        paragraphs: [
          `Indian parakeets eat fruit, seeds, flowers, nectar, buds and grain. That makes them useful seed dispersers in forests and, around farms, unpopular with farmers whose crops they raid.`,
          `All of them nest in holes in trees: old woodpecker holes, natural cavities or holes they chisel into soft or dead wood. That is why the loss of old, hollow trees, in forests and in cities, matters as much for parakeets as trapping does. Large, mature trees are breeding sites, not just scenery.`,
        ],
      },
      {
        heading: 'Is it legal to keep a parakeet in India?',
        paragraphs: [
          `Not if it is a native species. All of India’s native parakeets are protected under the <strong>Wildlife (Protection) Act, 1972</strong>. Catching, buying, selling or keeping one is an offence that can lead to a fine and imprisonment. Yet thousands are still trapped every year, often as chicks taken from nests, and sold in markets or by roadside sellers. Some are even painted to disguise them. Enforcement agencies regularly seize hundreds of birds at a time.`,
          `The birds that are legal to keep, such as <strong>budgerigars</strong> (often sold as “parakeets”), cockatiels and lovebirds, are foreign species bred in captivity. If someone offers you a green parakeet with a red bill, it was almost certainly taken from the wild. The kindest thing you can do is not buy it, and report the seller to the forest department or the Wildlife Crime Control Bureau.`,
        ],
      },
      {
        heading: 'Watching parakeets on a safari',
        paragraphs: [
          `Parakeets are easy company on a jungle drive: noisy, colourful and active all day. The best moments come at dawn, when flocks leave their roosts, and at flowering and fruiting trees, where several species may feed together. In central India, late winter and spring, when the flame of the forest and silk cotton trees bloom, is a fine time for birds of every kind.`,
          `If birds are part of why you travel, read our guide to <a href="/blogs/birds-of-pench/">the birds of Pench</a>, and ask for a naturalist who enjoys birding as much as tiger tracking. A pair of binoculars will do more for you than another lens.`,
        ],
        tourCards: ['pench-tiger-safari', 'pench-weekend-safari', 'tadoba-tiger-safari', 'kanha-tiger-safari'],
      },
    ],
    faqs: [
      { question: 'How many types of parakeets are found in India?', answer: 'India has about eleven native parakeet species: rose-ringed, Alexandrine, plum-headed, Malabar, red-breasted, grey-headed, slaty-headed, blossom-headed, long-tailed, Nicobar and the rare Derbyan parakeet. India also has one small native hanging parrot.' },
      { question: 'What is the most common parakeet in India?', answer: 'The rose-ringed parakeet (Psittacula krameri). It is found throughout India, including cities, and is the green parakeet with a red bill that most people know.' },
      { question: 'What is the difference between a parrot and a parakeet?', answer: 'All parakeets are parrots. Parakeet is an informal name for smaller parrots with long, tapering tails, such as the rose-ringed parakeet.' },
      { question: 'Is it legal to keep a parakeet as a pet in India?', answer: 'Not a native one. All Indian parakeets are protected under the Wildlife (Protection) Act, 1972, so catching, buying, selling or keeping them is illegal. Budgerigars, cockatiels and lovebirds are foreign species that are legal to keep.' },
      { question: 'Which parakeet is found only in India?', answer: 'The Nicobar parakeet lives only on the Nicobar Islands, and the Malabar parakeet is found only in the Western Ghats. The plum-headed parakeet is found only on the Indian subcontinent.' },
      { question: 'Which is the largest parakeet in India?', answer: 'The Alexandrine parakeet, recognised by its heavy red bill and maroon shoulder patches. The Nicobar parakeet is similar in size.' },
      { question: 'Which parakeets can I see in Tadoba, Pench or Kanha?', answer: 'In the forests of central India the three you are most likely to see are the rose-ringed, Alexandrine and plum-headed parakeets.' },
      { question: 'Where can I see the Malabar parakeet?', answer: 'Only in the Western Ghats, from Maharashtra south to Kerala. Periyar in Kerala, Dandeli in Karnataka, the Biligirirangan Hills, the Nilgiris and the Palni Hills are good places to look.' },
      { question: 'Where can I see the red-breasted and blossom-headed parakeets?', answer: 'Both are birds of the north and northeast. Kaziranga in Assam and Namdapha in Arunachal Pradesh have both, and the red-breasted parakeet is also found in Corbett and Rajaji in Uttarakhand and on the Andaman Islands.' },
      { question: 'Is a budgie a parakeet?', answer: 'Yes. The budgerigar is a small parakeet from Australia and is the bird usually sold as a pet parakeet. It is not native to India.' },
    ],
    relatedLink: {
      label: 'The birds of Pench',
      href: '/blogs/birds-of-pench/',
      text: 'raptors, kingfishers and the best birding hours in Pench',
    },
  },

  /* ------------------------------------------------------------------ */
  /* 5. National parks in India                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: 'national-parks-in-india',
    title: `National Parks in India: How Many There Are, State-wise Facts and the Ones Worth Visiting`,
    metaTitle: `National Parks in India: Total, State-wise List & Facts`,
    metaDescription: `How many national parks India has, the first, largest and smallest, state-wise counts, UNESCO sites, tiger reserves, and which park to visit.`,
    category: 'India',
    date,
    readTime: '17 min read',
    theme: 'light',
    author,
    image: parksTiger,
    heroImages: [parksTiger, parksRhino, parksLion],
    excerpt: `India has more than a hundred national parks, from Himalayan snow-leopard country to mangrove islands. Here are the facts in one place: how many there are, the first and the largest, which state has the most, how national parks differ from tiger reserves, and which park suits which trip.`,
    quickAnswer: `India has <strong>106 national parks</strong>, covering roughly <strong>44,400 to 44,850 km²</strong>, about 1.35% of the country. The Wildlife Institute of India gives 44,402.95 km², and the Environment Ministry’s protected area list of February 2025 gives 44,853.09 km², because park areas are revised from time to time. Some lists already show 107, because Assam issued a preliminary notification for an eighth park, <strong>Sikhna Jwhwlao</strong>, in March 2025. India’s first national park was <strong>Hailey National Park</strong>, set up in 1936 and now called <strong>Jim Corbett National Park</strong>. The largest is <strong>Hemis National Park</strong> in Ladakh, and <strong>Madhya Pradesh</strong> has the most national parks of any state, with 11, followed by Assam with 7 and six each in Maharashtra, Kerala, Uttarakhand, West Bengal and the Andaman and Nicobar Islands. India also has <strong>58 tiger reserves</strong>, which often include a national park as their core. For a first wildlife trip, the best-known parks are <a href="/tadoba-national-park/">Tadoba</a>, <a href="/kanha-national-park/">Kanha</a>, <a href="/bandhavgarh-national-park/">Bandhavgarh</a> and <a href="/pench-national-park/">Pench</a> for tigers, Kaziranga for rhinos and Gir for Asiatic lions.`,
    factTable: {
      caption: 'National parks in India — key facts',
      head: ['Fact', 'Answer'],
      rows: [
        ['Total national parks', '106; some lists show 107 with Sikhna Jwhwlao, Assam (2025)'],
        ['Area covered', 'About 44,400 to 44,850 km², roughly 1.35% of India'],
        ['First national park', 'Hailey National Park, 1936 — now Jim Corbett National Park'],
        ['Largest national park', 'Hemis National Park, Ladakh'],
        ['Smallest national park', 'Mandla Plant Fossils National Park, Madhya Pradesh, about 0.27 km²'],
        ['State with the most', 'Madhya Pradesh, with 11; then Assam, with 7'],
        ['States with none', 'Punjab, plus Delhi, Chandigarh, Puducherry, Lakshadweep and Dadra and Nagar Haveli and Daman and Diu'],
        ['Tiger reserves', '58, the newest being Madhav (Madhya Pradesh), notified in 2025'],
        ['Newest additions', 'Similipal, Odisha (2025); Sikhna Jwhwlao, Assam (preliminary notification, 2025)'],
      ],
    },
    sections: [
      {
        paragraphs: [
          `India’s national parks protect an astonishing range of country: cold deserts where snow leopards hunt blue sheep, Himalayan meadows, the tall grass of the Terai, the teak and sal forests of central India, the rainforests of the Western Ghats, the floodplains of the Brahmaputra and the mangroves of the Sundarbans.`,
          `This page is the fact sheet: the numbers, the records and the rules. For zones, seasons and tours, open our <a href="/national-parks/">guides to 24 national parks and reserves</a>. If you are choosing a park for a tiger safari, our hand-picked list of <a href="/blogs/national-parks/">the best national parks in India for tiger safari</a> goes deeper on each one, and our guide to <a href="/best-wildlife-national-parks-india/">the best wildlife national parks in India</a> covers parks beyond tigers.`,
        ],
      },
      {
        heading: 'How many national parks are there in India?',
        image: 'satpura-denwa-river-stock-01',
        paragraphs: [
          `India has <strong>106 national parks</strong>. The Wildlife Institute of India’s protected area database gives their total area as <strong>44,402.95 km²</strong>, and the Environment Ministry’s list of February 2025 gives <strong>44,853.09 km²</strong>. Either way it is about 1.35% of the country’s land.`,
          `You will also see 107 quoted. That is a matter of timing: national parks are notified by state governments, and new ones take a while to appear in every database. Assam issued a preliminary notification for <strong>Sikhna Jwhwlao National Park</strong>, in the Bodoland region, in March 2025, and many lists now count it as Assam’s eighth park. The other important recent addition is <strong>Similipal National Park</strong> in Odisha, declared in 2025, which turned the core of one of eastern India’s great tiger reserves into a national park.`,
          `National parks are only one part of India’s protected area network, which also includes several hundred wildlife sanctuaries, conservation reserves and community reserves. Some of the best wildlife viewing in central India, such as Tipeshwar and Umred-Karhandla, is in wildlife sanctuaries rather than national parks.`,
        ],
      },
      {
        heading: 'National park, wildlife sanctuary or tiger reserve: what is the difference?',
        image: 'kanha-barasingha-stock-01',
        paragraphs: [
          `The three terms are often mixed up, and many famous places are more than one of them at once.`,
        ],
        table: {
          caption: 'Types of protected area in India',
          head: ['Type', 'What it means', 'Example'],
          rows: [
            ['<strong>National park</strong>', 'Highest protection under the Wildlife (Protection) Act. No grazing, settlement or private rights inside', 'Kanha National Park'],
            ['<strong>Wildlife sanctuary</strong>', 'Protects wildlife but can allow some regulated activities and existing rights', 'Andhari Wildlife Sanctuary (part of Tadoba-Andhari)'],
            ['<strong>Tiger reserve</strong>', 'A management area under Project Tiger, with a protected core (often a national park) and a buffer of mixed land use around it', 'Tadoba-Andhari Tiger Reserve'],
          ],
        },
      },
      {
        headingLevel: 3,
        heading: 'Tiger reserves in India',
        paragraphs: [
          `India has <strong>58 tiger reserves</strong> as of 2025, the newest being <strong>Madhav Tiger Reserve</strong> in Madhya Pradesh, notified in March 2025. The national tiger estimate of 2022 put the wild tiger population at about <strong>3,682</strong>, the largest of any country. Most of the parks people visit for tigers, including <a href="/tadoba-national-park/">Tadoba</a>, <a href="/pench-national-park/">Pench</a>, <a href="/kanha-national-park/">Kanha</a> and <a href="/bandhavgarh-national-park/">Bandhavgarh</a>, are national parks at the core of a tiger reserve.`,
        ],
      },
      {
        heading: 'Records: first, largest and smallest',
        image: 'corbett-dhikala-grassland-stock-01',
        list: [
          `<strong>First national park:</strong> Hailey National Park in Uttarakhand, established in 1936. It was renamed Ramganga and then, in the 1950s, <strong>Jim Corbett National Park</strong>, after the hunter-turned-conservationist. It was also where Project Tiger was launched in 1973.`,
          `<strong>Largest national park:</strong> <strong>Hemis National Park</strong> in Ladakh, high-altitude cold desert and one of the best places in the world to look for snow leopards.`,
          `<strong>Smallest national park:</strong> <strong>Mandla Plant Fossils National Park</strong> in Madhya Pradesh, about 0.27 km², which protects fossilised plants and trees. Older lists name South Button Island in the Andamans, which no longer appears as a separate park in the Environment Ministry’s list.`,
          `<strong>Oldest national park in Maharashtra:</strong> <strong>Tadoba</strong>, declared a national park in 1955, the same year as <strong>Kanha</strong> in Madhya Pradesh.`,
        ],
        paragraphs: [],
      },
      {
        heading: 'Which state has the most national parks?',
        image: 'pench-langur-teak-stock-01',
        paragraphs: [
          `<strong>Madhya Pradesh</strong> has the most national parks of any state, with <strong>11</strong>, which is a big reason it is called the tiger state of India. Assam comes next with 7 (8 if you count Sikhna Jwhwlao), and Maharashtra, Kerala, Uttarakhand, West Bengal and the Andaman and Nicobar Islands have 6 each.`,
          `Here is the full state-wise list, based on the Environment Ministry’s protected area list. Parks we run safaris to are linked.`,
        ],
        table: {
          caption: 'National parks in India, state by state',
          head: ['State or union territory', 'Number', 'National parks'],
          rows: [
            ['Madhya Pradesh', '11', '<a href="/bandhavgarh-national-park/">Bandhavgarh</a>, Dinosaur Fossils (Dhar), Mandla Plant Fossils, <a href="/kanha-national-park/">Kanha</a>, Kuno, Madhav, <a href="/tours/panna/">Panna</a>, <a href="/pench-national-park/">Pench</a> (Indira Priyadarshini), Sanjay, <a href="/tours/satpura/">Satpura</a>, Van Vihar (Bhopal)'],
            ['Assam', '7 (+1)', 'Dibru-Saikhowa, Dihing Patkai, <a href="/tours/kaziranga/">Kaziranga</a>, Manas, Nameri, Orang, Raimona; plus Sikhna Jwhwlao (preliminary notification, 2025)'],
            ['Maharashtra', '6', 'Chandoli, Gugamal (Melghat), Navegaon, Pench, Sanjay Gandhi (Mumbai), <a href="/tadoba-national-park/">Tadoba</a>'],
            ['Kerala', '6', 'Anamudi Shola, Eravikulam, Mathikettan Shola, Pambadum Shola, Periyar, Silent Valley'],
            ['Uttarakhand', '6', '<a href="/tours/jim-corbett/">Corbett</a>, Gangotri, Govind, Nanda Devi, Rajaji, Valley of Flowers'],
            ['West Bengal', '6', 'Buxa, Gorumara, Jaldapara, Neora Valley, Singalila, Sundarban'],
            ['Andaman and Nicobar Islands', '6', 'Campbell Bay, Galathea, Mahatma Gandhi Marine, Mount Harriet, Rani Jhansi Marine, Saddle Peak'],
            ['Himachal Pradesh', '5', 'Great Himalayan, Inderkila, Khirganga, Pin Valley, Simbalbara'],
            ['Karnataka', '5', 'Anshi, Bandipur, Bannerghatta, Kudremukh, Nagarahole'],
            ['Rajasthan', '5', 'Desert, Keoladeo, Mukundra Hills, <a href="/tours/ranthambore/">Ranthambore</a>, Sariska'],
            ['Tamil Nadu', '5', 'Guindy, Gulf of Mannar Marine, Indira Gandhi (Anamalai), Mudumalai, Mukurthi'],
            ['Gujarat', '4', '<a href="/tours/gir/">Gir</a>, Marine (Gulf of Kachchh), Vansda, Velavadar Blackbuck'],
            ['Jammu and Kashmir', '4', 'Dachigam, Kazinag, Kishtwar, Salim Ali'],
            ['Andhra Pradesh', '3', 'Papikonda, Rajiv Gandhi (Rameswaram), Sri Venkateswara'],
            ['Chhattisgarh', '3', 'Guru Ghasidas, Indravati, Kanger Valley'],
            ['Telangana', '3', 'Kasu Brahmananda Reddy, Mahavir Harina Vanasthali, Mrugavani'],
            ['Arunachal Pradesh', '2', 'Mouling, Namdapha'],
            ['Haryana', '2', 'Kalesar, Sultanpur'],
            ['Manipur', '2', 'Keibul Lamjao, Shiroi'],
            ['Meghalaya', '2', 'Balpakram, Nokrek'],
            ['Mizoram', '2', 'Murlen, Phawngpui'],
            ['Odisha', '2', 'Bhitarkanika, Similipal'],
            ['Tripura', '2', 'Clouded Leopard, Rajbari'],
            ['Bihar', '1', 'Valmiki'],
            ['Goa', '1', 'Bhagwan Mahavir (Mollem)'],
            ['Jharkhand', '1', 'Betla'],
            ['Ladakh', '1', 'Hemis'],
            ['Nagaland', '1', 'Intanki'],
            ['Sikkim', '1', 'Khangchendzonga'],
            ['Uttar Pradesh', '1', 'Dudhwa'],
            ['Punjab, Delhi, Chandigarh, Puducherry, Lakshadweep, Dadra and Nagar Haveli and Daman and Diu', '0', 'No national park; these have wildlife sanctuaries or other reserves instead'],
          ],
        },
      },
      {
        headingLevel: 3,
        heading: 'National parks and sanctuaries in Maharashtra',
        image: 'tadoba-leopard-waterhole-stock-01',
        paragraphs: [
          `Maharashtra has six national parks: <a href="/tadoba-national-park/">Tadoba</a>, Pench (the Maharashtra side), Navegaon, Gugamal (the core of Melghat), Chandoli (in the Sahyadri Tiger Reserve) and Sanjay Gandhi National Park in Mumbai, one of the few national parks inside a major city.`,
          `Some of the state’s best tiger country is in wildlife sanctuaries rather than national parks. Near Nagpur, <strong>Umred-Pauni-Karhandla</strong> and <strong>Tipeshwar</strong> wildlife sanctuaries, Nagzira in the Navegaon-Nagzira Tiger Reserve, and Bor Tiger Reserve are all within a few hours’ drive, and they are quieter than the big parks.`,
        ],
      },
      {
        heading: 'National parks that are UNESCO World Heritage Sites',
        image: 'kaziranga-rhino-calf-stock-01',
        paragraphs: [
          `Several Indian national parks are part of natural World Heritage Sites:`,
        ],
        list: [
          `<strong>Kaziranga National Park</strong>, Assam: the world’s largest population of greater one-horned rhinos.`,
          `<strong>Keoladeo National Park</strong>, Rajasthan: the wetland at Bharatpur, famous for wintering birds.`,
          `<strong>Manas National Park</strong>, Assam: tigers, elephants and rare golden langurs.`,
          `<strong>Sundarbans National Park</strong>, West Bengal: mangrove tigers.`,
          `<strong>Nanda Devi and Valley of Flowers National Parks</strong>, Uttarakhand.`,
          `<strong>Great Himalayan National Park</strong>, Himachal Pradesh.`,
          `<strong>Khangchendzonga National Park</strong>, Sikkim, a mixed natural and cultural site.`,
          `Parks in the <strong>Western Ghats</strong> serial World Heritage Site.`,
        ],
      },
      {
        heading: 'Which national park should you visit? Match the park to the animal',
        image: 'gir-asiatic-lion-stock-01',
        paragraphs: [
          `Most people choose a national park by the animal they most want to see. This is the shortcut we give our own guests. A few of the best places are wildlife sanctuaries or tiger reserves rather than national parks, and we have marked them.`,
        ],
        table: {
          caption: 'Best national parks in India by wildlife',
          head: ['If you want to see', 'Go to', 'Why'],
          rows: [
            ['Tigers', '<a href="/tadoba-national-park/">Tadoba</a> (Maharashtra), <a href="/bandhavgarh-national-park/">Bandhavgarh</a>, <a href="/kanha-national-park/">Kanha</a> and <a href="/pench-national-park/">Pench</a> (Madhya Pradesh)', 'High tiger densities and open forest; Tadoba and Pench are close to Nagpur'],
            ['Tigers with fewer crowds', 'Umred-Pauni-Karhandla and Tipeshwar wildlife sanctuaries (Maharashtra), <a href="/tours/panna/">Panna</a> (Madhya Pradesh)', 'Smaller, quieter forests with regular tiger sightings'],
            ['Tigers in the Himalayan foothills', '<a href="/tours/jim-corbett/">Jim Corbett</a> (Uttarakhand)', 'India’s oldest park, with grassland, river and sal forest'],
            ['Tigers among ruins', '<a href="/tours/ranthambore/">Ranthambore</a> (Rajasthan)', 'Dry forest, lakes and a medieval fort'],
            ['Tigers in mangroves', 'Sundarban (West Bengal)', 'Seen from boats in the tidal creeks'],
            ['One-horned rhino', '<a href="/tours/kaziranga/">Kaziranga</a> (Assam); also Orang, Manas and Jaldapara', 'Kaziranga has the world’s largest population of the species'],
            ['Asiatic lion', '<a href="/tours/gir/">Gir</a> (Gujarat)', 'The only wild Asiatic lions in the world'],
            ['Barasingha (swamp deer)', '<a href="/kanha-national-park/">Kanha</a> (Madhya Pradesh)', 'The hard-ground barasingha was saved from extinction here'],
            ['Cheetah', 'Kuno (Madhya Pradesh)', 'Where cheetahs were reintroduced to India from 2022'],
            ['Walking, canoeing and quiet', '<a href="/tours/satpura/">Satpura</a> (Madhya Pradesh)', 'One of the few reserves with guided walks and boat trips'],
            ['Elephants', 'Nagarahole and Bandipur (Karnataka), Periyar (Kerala), Corbett', 'Large herds, especially in the dry season'],
            ['Blackbuck', 'Velavadar (Gujarat)', 'A grassland park made for India’s fastest antelope'],
            ['Snow leopard', 'Hemis (Ladakh)', 'Winter treks with specialist guides'],
            ['Red panda', 'Singalila (West Bengal)', 'High forest on the Nepal border'],
            ['Birds', 'Keoladeo (Rajasthan)', 'A world-famous wetland in winter'],
          ],
        },
      },
      {
        heading: 'When are national parks open?',
        paragraphs: [
          `Most of India’s tiger reserves close their core zones during the monsoon, roughly from July to September, and reopen in October. Buffer zones in some reserves, including Tadoba and Pench, stay open through the rains. Exact dates differ by park and state, and Himalayan and northeastern parks keep their own seasons around snow and floods.`,
          `October to February is cool and green. March to June is hot, but the forest thins out and animals gather at water, so many photographers prefer it. For month-by-month detail, see our pages on <a href="/tadoba-jungle-safari-booking/">Tadoba safari booking</a> and <a href="/pench-jungle-safari-booking/">Pench safari booking</a>.`,
        ],
      },
      {
        heading: 'Planning a national park trip from Nagpur',
        paragraphs: [
          `Nagpur is the gateway to more great national parks than any other city in India. Tadoba, Pench, Umred-Karhandla, Tipeshwar and Nagzira are a few hours away by road, and Kanha and Satpura are within a day’s drive. That makes it easy to combine two or three parks in one trip and give yourself several chances at a tiger.`,
          `Our circuits are built that way: short transfers, multiple safaris per park, and a naturalist with you throughout. Tell us which animals matter most to you and we will suggest the right mix of parks.`,
        ],
        circuitCards: ['tadoba-pench-tiger-safari', 'jungle-book-trail', 'tigers-of-central-india', 'madhya-pradesh-tiger-triangle', 'tiger-heartland-grand-circuit', 'kanha-satpura-tiger-safari'],
      },
    ],
    faqs: [
      { question: 'How many national parks are there in India?', answer: 'India has 106 national parks, covering roughly 44,400 to 44,850 square kilometres, about 1.35% of the country. Some lists show 107 because Assam issued a preliminary notification for Sikhna Jwhwlao National Park in March 2025.' },
      { question: 'Which is the first national park in India?', answer: 'Hailey National Park, established in 1936 in present-day Uttarakhand. It is now called Jim Corbett National Park.' },
      { question: 'Which is the largest national park in India?', answer: 'Hemis National Park in Ladakh, a high-altitude park known for snow leopards.' },
      { question: 'Which is the smallest national park in India?', answer: 'In the Environment Ministry’s current list it is Mandla Plant Fossils National Park in Madhya Pradesh, about 0.27 square kilometres. Older lists name South Button Island in the Andamans, which no longer appears as a separate park.' },
      { question: 'Which state has the most national parks in India?', answer: 'Madhya Pradesh, with 11 national parks, including Kanha, Bandhavgarh, Pench, Satpura, Panna and Kuno.' },
      { question: 'How many tiger reserves are there in India?', answer: 'India has 58 tiger reserves as of 2025. The newest is Madhav Tiger Reserve in Madhya Pradesh, notified in March 2025.' },
      { question: 'What is the difference between a national park and a wildlife sanctuary?', answer: 'A national park has stricter protection: no grazing, settlement or private rights inside. A wildlife sanctuary protects wildlife but can allow some regulated activities and existing rights.' },
      { question: 'Which national parks in India are UNESCO World Heritage Sites?', answer: 'They include Kaziranga, Keoladeo, Manas, Sundarbans, Nanda Devi and Valley of Flowers, the Great Himalayan National Park and Khangchendzonga, along with parks in the Western Ghats serial site.' },
      { question: 'Which is the best national park in India for seeing tigers?', answer: 'Tadoba, Bandhavgarh, Kanha and Pench in central India are among the best, thanks to high tiger densities and open forest. Ranthambore and Jim Corbett are the best-known options in the north.' },
      { question: 'How many national parks are in Maharashtra?', answer: 'Six: Tadoba, Pench, Navegaon, Gugamal, Chandoli and Sanjay Gandhi National Park in Mumbai. Umred-Karhandla and Tipeshwar, which are popular for tigers, are wildlife sanctuaries rather than national parks.' },
      { question: 'Which states have no national park?', answer: 'Punjab has none, and neither do Delhi, Chandigarh, Puducherry, Lakshadweep or Dadra and Nagar Haveli and Daman and Diu. They protect wildlife through sanctuaries and other reserves instead.' },
      { question: 'How many national parks are in Assam?', answer: 'Seven are in the Environment Ministry list: Kaziranga, Manas, Nameri, Orang, Dibru-Saikhowa, Dihing Patkai and Raimona. Sikhna Jwhwlao, given a preliminary notification in March 2025, makes eight in many lists.' },
    ],
    relatedLink: {
      label: 'Best national parks in India for tiger safari',
      href: '/blogs/national-parks/',
      text: 'our hand-picked list of the parks worth a tiger safari, with zones and seasons',
    },
  },
];

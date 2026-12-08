import type { ImageMetadata } from 'astro';

import tadobaHero from '../../home_images/bengal-tiger-wildlife-20.webp';
import penchHero from '../../home_images/bengal-tiger-wildlife-29.webp';
import kanhaHero from '../../home_images/bengal-tiger-wildlife-35.webp';
import bandhavgarhHero from '../../tour_images/bengal-tiger-family-tour.webp';
import pannaHero from '../../home_images/bengal-tiger-wildlife-15.webp';
import satpuraHero from '../../home_images/bengal-tiger-wildlife-07.webp';
import corbettHero from '../../home_images/bengal-tiger-wildlife-16.webp';
import ranthamboreHero from '../../home_images/bengal-tiger-wildlife-36.webp';
import tipeshwarHero from '../../home_images/bengal-tiger-wildlife-33.webp';
import umredHero from '../../home_images/bengal-tiger-wildlife-32.webp';
import nagziraHero from '../../home_images/bengal-tiger-wildlife-17.webp';
import borHero from '../../home_images/bengal-tiger-wildlife-30.webp';
import sanjayDubriHero from '../../home_images/bengal-tiger-wildlife-38.webp';
import kazirangaHero from '../../home_images/one-horned-rhinoceros-wildlife-02.webp';
import jhalanaHero from '../../home_images/indian-leopard-wildlife-02.webp';
import jawaiHero from '../../home_images/indian-leopard-wildlife-06.webp';
import sunderbanHero from '../../home_images/bengal-tiger-wildlife-25.webp';
import girHero from '../../home_images/asiatic-lion-cub-wildlife-02.webp';
import bandipurHero from '../../home_images/asian-elephant-wildlife-05.webp';
import rajajiHero from '../../home_images/asian-elephant-wildlife-04.webp';
import dudhwaHero from '../../home_images/spotted-deer-wetland-01.webp';
import kishanpurHero from '../../home_images/spotted-deer-forest-01.webp';

/**
 * DO NOT USE for a hero or a card -- these carry burnt-in promotional text
 * ("TADOBA / Starting @23,700/-" and the like) despite being named after the
 * animal in them. Detected by scanning for large brand-yellow areas:
 *   bengal-tiger-wildlife-12, -13, -18, -19
 *   green-bee-eater-bird-01      (reads "TIPESHWAR / Starting @23,700/-")
 *   rufous-treepie-bird-02, indian-peacock-wildlife-01
 *   indian-leopard-wildlife-03, one-horned-rhinoceros-wildlife-04
 *   rhesus-macaque-wildlife-05, asian-elephant-wildlife-01
 *   dragonfly-wildlife-macro-01
 * plus everything named poster-*.webp and winter-*.webp.
 *
 * NOTE: tour_images/indian-leopard-tree-tour-02.webp is byte-identical to
 * home_images/bengal-tiger-wildlife-32.webp -- a tiger photograph filed under
 * a leopard name. Do not use it for a leopard reserve.
 *
 * Hero photograph for each reserve's /tours/<jungle>/ page.
 *
 * Why this file exists: heroes used to come from each park's gallery pool, and
 * most of what came out was shot in low light -- seventeen of twenty-five were
 * under 70/255 mean luminance, which reads as a muddy rectangle on a light
 * page. Worse, the hero is a ~21:9 band cropped from a 4:3 photograph, so a
 * subject sitting low or wide in the original was cropped out of the frame
 * entirely.
 *
 * Each image below was chosen by measuring, not by eye:
 *   - mean luminance >= 70/255, so it carries a light page;
 *   - at least 1600px wide;
 *   - the animal occupies a usable share of the frame (coat pixels counted by
 *     hue/saturation on a 160x120 sample), so it survives the crop.
 *
 * `focal` is the measured centroid of those coat pixels, passed straight to
 * object-position. That is what keeps the animal in the band instead of
 * trusting `center`, which cropped the Sanjay Dubri tiger (centroid 63% 84%)
 * almost entirely out of the hero.
 *
 * The photographs are not geo-tagged, so `alt` describes the scene rather than
 * asserting which reserve it was taken in.
 *
 * Still on their old heroes, for want of a bright, wide, correct-species
 * photograph: Gir, Sundarban, Bandipur, Manas, Dudhwa, Kishanpur, Pilibhit and
 * Rajaji. A tiger over a lion reserve would be worse than a dark picture.
 */
/**
 * `overlayLift` raises the hero copy off the subject on the few images where
 * the animal sits exactly where the text lands. Omitted means the default
 * position.
 */
export const parkHeroes: Record<
  string,
  { image: ImageMetadata; alt: string; focal: string; overlayLift?: string }
> = {
  tadoba: {
    image: tadobaHero,
    alt: 'A tiger walking straight down a forest track between dense green undergrowth',
    focal: '49% 46%',
  },
  pench: {
    image: penchHero,
    alt: 'A tigress leading two cubs along a sunlit forest track',
    focal: '45% 64%',
  },
  kanha: {
    image: kanhaHero,
    alt: 'A tiger moving through tall golden grass',
    focal: '53% 60%',
  },
  bandhavgarh: {
    image: bandhavgarhHero,
    alt: 'A tigress resting with her cubs in dappled forest light',
    focal: '54% 60%',
  },
  panna: {
    image: pannaHero,
    alt: 'A tiger picking its way across a dry boulder riverbed',
    focal: '40% 57%',
  },
  satpura: {
    image: satpuraHero,
    alt: 'A tigress and cubs among tall forest trunks',
    focal: '40% 61%',
  },
  'jim-corbett': {
    image: corbettHero,
    alt: 'A tiger on the stones of a wide river bed',
    focal: '48% 55%',
  },
  ranthambore: {
    image: ranthamboreHero,
    alt: 'Two tigers crossing a red laterite forest road',
    focal: '46% 68%',
  },
  tipeshwar: {
    image: tipeshwarHero,
    alt: 'A tiger in open grassland under scattered trees',
    focal: '51% 46%',
  },
  'umred-karhandla': {
    image: umredHero,
    alt: 'A tiger climbing the trunk of a forest tree',
    focal: '46% 48%',
  },
  nagzira: {
    image: nagziraHero,
    alt: 'A tiger walking towards the camera through green forest',
    focal: '51% 53%',
  },
  bor: {
    image: borHero,
    alt: 'Guests watching from a safari jeep as a tiger walks past',
    focal: '42% 76%',
  },
  'sanjay-dubri': {
    image: sanjayDubriHero,
    alt: 'A tiger standing among green forest undergrowth',
    focal: '49% 53%',
  },
  kaziranga: {
    image: kazirangaHero,
    // The card's own line calls Kaziranga the stronghold of the one-horned
    // rhino, so the picture should be a rhino, not a tiger.
    alt: 'A greater one-horned rhino in floodplain grassland',
    focal: '55% 55%',
    // The rhino lands mid-frame, right under the headline.
    overlayLift: '19rem',
  },
  jhalana: {
    image: jhalanaHero,
    alt: 'A leopard in the open, watching the camera',
    focal: '50% 50%',
  },
  'jawai-bera': {
    image: jawaiHero,
    alt: 'A leopard among rocks and scrub',
    focal: '50% 50%',
  },
  sunderban: {
    image: sunderbanHero,
    alt: 'A tiger calling at the water’s edge',
    focal: '50% 55%',
  },
  gir: {
    image: girHero,
    alt: 'Asiatic lion cubs in the shade of thorn scrub',
    focal: '50% 38%',
  },
  bandipur: {
    image: bandipurHero,
    alt: 'A herd of Asian elephants crossing open ground',
    focal: '50% 55%',
  },
  rajaji: {
    image: rajajiHero,
    alt: 'Asian elephants in the Shivalik foothills',
    focal: '50% 55%',
  },
  dudhwa: {
    image: dudhwaHero,
    alt: 'Deer grazing the edge of a wetland',
    focal: '50% 55%',
  },
  kishanpur: {
    image: kishanpurHero,
    alt: 'Spotted deer in open forest',
    focal: '50% 50%',
  },
};

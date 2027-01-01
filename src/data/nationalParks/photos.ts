import { own, stockShot, type Shot } from '../extensions';
import tigerRiverBed from '../../../home_images/bengal-tiger-wildlife-16.webp';
import elephantsByLake from '../../../home_images/asian-elephant-wildlife-05.webp';
import tigerUndergrowth from '../../../home_images/bengal-tiger-wildlife-38.webp';
import tigerGrassland from '../../../home_images/bengal-tiger-wildlife-33.webp';
import tigerTerai from '../../../home_images/bengal-tiger-wildlife-06.webp';
import leopardInTree from '../../../home_images/indian-leopard-wildlife-04.webp';
import leopardOnBranch from '../../../home_images/indian-leopard-wildlife-02.webp';
import peacock from '../../../home_images/indian-peacock-wildlife-02.webp';
import lionFace from '../../../home_images/asiatic-lion-wildlife-01.webp';
import deerByLake from '../../../home_images/spotted-deer-wetland-01.webp';
import beeEater from '../../../tour_jungle/pilibhit.webp';
import tigerMangrove from '../../../tour_jungle/sunderban.webp';

const stock = (...names: string[]) => names.map((name) => stockShot(name));

/** Four photos for each park; the first one is also its card. Our own photos are not tied to a park, so their alt text names none. */
export const parkPhotos: Record<string, Shot[]> = {
  tadoba: stock('tadoba-tigress-water', 'tadoba-tigress-maya-cubs-lake', 'tadoba-leopard-waterhole', 'tadoba-tiger-maya'),
  pench: stock('pench-tiger-meadow', 'pench-reservoir-trees', 'collarwali-pench-forest', 'pench-langur-teak'),
  kanha: stock('kanha-tiger', 'kanha-sal-forest', 'kanha-barasingha', 'kanha-leopard'),
  bandhavgarh: stock('bandhavgarh-tiger', 'bandhavgarh-cliffs', 'bandhavgarh-shesh-shaiya', 'bandhavgarh-meadow'),
  panna: stock('panna-tiger-water', 'panna-ken-river', 'panna-tigress-cubs', 'panna-river-hills'),
  satpura: stock('satpura-leopard', 'satpura-denwa-river', 'satpura-sambar', 'satpura-boat-sunset'),
  'sanjay-dubri': [own(tigerUndergrowth, 'A tiger standing among green forest undergrowth'), ...stock('sanjay-dubri-roller', 'sanjay-dubri-peacock', 'sanjay-dubri-oriole')],
  'umred-karhandla': stock('umred-tiger-road', 'umred-nilgai', 'umred-jai-collared', 'umred-langurs'),
  nagzira: stock('nagzira-lake', 'nagzira-spotted-deer', 'nagzira-roller', 'nagzira-hawk-eagle'),
  tipeshwar: [own(tigerGrassland, 'A tiger in open grassland under scattered trees'), ...stock('tipeshwar-fawn', 'tipeshwar-scops-owl'), own(beeEater, 'A green bee-eater on a thin branch', 'right')],
  bor: stock('bor-sloth-bear-cubs', 'bor-lake-tree', 'bor-tiger', 'bor-peacock-flight'),
  'jim-corbett': [stockShot('corbett-dhikala-grassland'), own(elephantsByLake, 'Elephants walking along a blue lake below forested hills'), own(tigerRiverBed, 'A tiger on the stones of a wide river bed'), stockShot('corbett-sal-road')],
  rajaji: stock('rajaji-elephant', 'rajaji-river-bed', 'rajaji-leopard', 'rajaji-grassland'),
  dudhwa: stock('dudhwa-rhino', 'dudhwa-forest-track', 'dudhwa-marsh', 'dudhwa-lake-birds'),
  kishanpur: [...stock('dudhwa-swamp-deer-trio', 'dudhwa-swamp-deer-stags', 'dudhwa-swamp-deer'), own(deerByLake, 'Deer standing in the shallow water of a forest lake')],
  pilibhit: [own(tigerTerai, 'A tiger in golden light at the edge of a dark forest'), ...stock('pilibhit-sarus-cranes', 'pilibhit-swamp-deer', 'pilibhit-pied-hornbill')],
  ranthambore: stock('ranthambore-tiger-roots', 'ranthambore-tiger-safari-gypsy', 'ranthambore-arrowhead-t84', 'ranthambore-machli-t16'),
  jhalana: [stockShot('jhalana-leopard'), own(leopardInTree, 'A spotted leopard climbing on the branches of a large tree'), own(peacock, 'A peacock on sandy ground in evening light'), own(leopardOnBranch, 'A leopard resting high on a fallen tree')],
  'jawai-bera': stock('jawai-leopard-granite', 'jawai-hills-clouds', 'jawai-leopard-sunset', 'jawai-flame-tree-hill'),
  gir: [...stock('gir-asiatic-lion', 'gir-lioness', 'gir-leopard-tree'), own(lionFace, 'Close portrait of a male lion in warm light')],
  kaziranga: stock('kaziranga-rhino-calf', 'kaziranga-elephants', 'kaziranga-rhino-closeup', 'smooth-coated-otter'),
  manas: stock('manas-river-hills', 'manas-buffalo-river', 'manas-gaur', 'manas-grassland-track'),
  sunderban: [stockShot('sundarbans-boat'), own(tigerMangrove, 'A tiger walking along a muddy bank below hanging roots'), ...stock('sundarbans-mangrove-roots', 'sundarbans-crocodile')],
  bandipur: stock('bandipur-elephant-calf', 'bandipur-hills', 'bandipur-langur', 'bandipur-spotted-deer'),
};

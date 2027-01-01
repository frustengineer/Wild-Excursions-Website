/** One park's guide page under /national-parks/. All text is our own; figures follow the sources listed on the page. */
export interface ParkGuide {
  /** tours.ts jungle key. */
  id: string;
  href: string;
  /** Short name, as it reads in a sentence. */
  name: string;
  /** Name used in circuits.ts parks[], where the park is on a circuit. */
  circuit?: string;
  h1: string;
  title: string;
  description: string;
  subtitle: string;
  group: 'central' | 'north' | 'west' | 'east';
  state: string;
  lat: number;
  lng: number;
  /** Two sentences on the main page. */
  card: string;
  /** Comparison table on the main page. */
  goFor: string;
  months: string;
  overviewTitle: string;
  /** The first paragraph answers "what and where is it". */
  lede: string[];
  points: { lead: string; text: string }[];
  /** Fact card beside the overview. */
  facts: [string, string][];
  aboutTitle: string;
  about: string[];
  /** Geography table. */
  land: [string, string][];
  storyTitle: string;
  story: string[];
  animalsTitle: string;
  animals: [string, string][];
  zonesIntro: string;
  zones: [string, string, string][];
  zoneNote: string;
  ways: [string, string][];
  /** Months, weather, what it is good for. */
  seasons: [string, string, string][];
  reach: [string, string][];
  stay: string[];
  faqs: { question: string; answer: string }[];
  /** Other park ids for the cards at the foot. */
  near: string[];
  sources: { label: string; href: string }[];
  /** More of our own pages about this park. */
  links: [string, string][];
}

export const NTCA_LIST = { label: 'National Tiger Conservation Authority: list of tiger reserves', href: 'https://ntca.gov.in/tiger-reserves/' };
export const NTCA_PROFILE = { label: 'NTCA: illustrative profile of tiger reserves, 2023 (PDF)', href: 'https://ntca.gov.in/assets/uploads/Reports/TR_profile/Illustrative_profile_tiger_reserves.pdf' };
export const TIGERS_2022 = { label: 'NTCA and Wildlife Institute of India: status of tigers 2022 (PDF)', href: 'https://ntca.gov.in/assets/uploads/Reports/AITM/status_of_tiger-copredators-2022.pdf' };
export const COURT = { label: 'Supreme Court of India: judgment of 17 November 2025 (PDF)', href: 'https://api.sci.gov.in/supremecourt/1995/2997/2997_1995_1_1501_66003_Judgement_17-Nov-2025.pdf' };
export const MP_PORTAL = { label: 'Madhya Pradesh forest department: safari booking portal', href: 'https://forest.mponline.gov.in/' };
export const MH_PORTAL = { label: 'Maharashtra forest department: safari booking portal', href: 'https://safaribooking.mahaforest.gov.in/' };

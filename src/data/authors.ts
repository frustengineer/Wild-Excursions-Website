/** The team, in one place: articles, /our-team/, /about/ and the Person schema all read this file. */
import hardikAvatar from '../assets/team/hardik-patel-founder-wild-excursions.webp';
import adityaAvatar from '../assets/team/aditya-sharma-management-trainee-wild-excursions.webp';
import nehaAvatar from '../assets/team/neha-joshi-management-trainee-wild-excursions.webp';
import priyaAvatar from '../assets/team/priya-menon-operations-manager-wild-excursions.webp';
import amitAvatar from '../assets/team/amit-kulkarni-sales-manager-wild-excursions.webp';
import ananyaAvatar from '../assets/team/ananya-deshmukh-accounts-manager-wild-excursions.webp';
import abhayAvatar from '../assets/team/abhay-gupta-marketing-manager-wild-excursions.webp';
import tejasAvatar from '../assets/team/tejas-paliya-technology-head-wild-excursions.webp';

const SITE = 'https://wildexcursions.in';

/**
 * To add someone: a line here and an entry in authorProfiles below. `place`, `years` (e.g.
 * "12 years in Tadoba"), `languages` and `linkedin` show only once filled in, so leave
 * them out until confirmed. Naturalists and drivers get `group: 'field'`.
 */
export interface TeamMember {
  slug: string; name: string; role: string; group?: 'field';
  place?: string; years?: string; languages?: string; linkedin?: string;
}
export const teamMembers: TeamMember[] = [
  { slug: 'hardik-patel', name: 'Hardik Patel', role: 'Founder' },
  { slug: 'abhay-gupta', name: 'Abhay Gupta', role: 'Marketing Manager' },
  { slug: 'tejas-paliya', name: 'Tejas Paliya', role: 'Technology Head' },
  { slug: 'ananya-deshmukh', name: 'Ananya Deshmukh', role: 'Accounts Manager' },
  { slug: 'amit-kulkarni', name: 'Amit Kulkarni', role: 'Sales Manager' },
  { slug: 'priya-menon', name: 'Priya Menon', role: 'Operations Manager' },
  { slug: 'neha-joshi', name: 'Neha Joshi', role: 'Management Trainee' },
  { slug: 'aditya-sharma', name: 'Aditya Sharma', role: 'Management Trainee' },
];

/** Portrait and one-line bio for the author box shown at the end of an article. */
export const authorProfiles: Record<string, { photo: ImageMetadata; bio: string }> = {
  'hardik-patel': {
    photo: hardikAvatar,
    bio: 'Hardik founded Wild Excursions in 2022 and runs it from our offices in Nagpur and Umred. He plans trips across Central India’s tiger reserves and files guests’ permits the day the booking window opens.',
  },
  'abhay-gupta': {
    photo: abhayAvatar,
    bio: 'Abhay leads marketing at Wild Excursions and writes most of the field guides on this site, working from the team’s own drives and the reserves’ official rules.',
  },
  'ananya-deshmukh': {
    photo: ananyaAvatar,
    bio: 'Ananya manages the accounts at Wild Excursions, from guest payments and receipts to paying the lodges and drivers.',
  },
  'amit-kulkarni': {
    photo: amitAvatar,
    bio: 'Amit manages sales at Wild Excursions and helps guests choose the right park, dates and stay before they book.',
  },
  'priya-menon': {
    photo: priyaAvatar,
    bio: 'Priya manages operations at Wild Excursions and keeps the permits, jeeps, stays and transfers of every trip running together.',
  },
  'neha-joshi': {
    photo: nehaAvatar,
    bio: 'Neha is learning every side of the work at Wild Excursions, from the first enquiry to the day guests travel home.',
  },
  'aditya-sharma': {
    photo: adityaAvatar,
    bio: 'Aditya is training with the Wild Excursions team and helps keep each guest’s plans, papers and pickups in order.',
  },
  'tejas-paliya': {
    photo: tejasAvatar,
    bio: 'Tejas heads technology at Wild Excursions and keeps the permit, pricing and availability data on this site in step with the reserves’ official portals.',
  },
};

/** Default expert byline for articles without a named author. */
export const DEFAULT_AUTHOR = 'Hardik Patel';

/** Team member for a byline name; unknown or team-style names fall back to the default expert. */
export const authorFor = (name?: string) =>
  teamMembers.find((m) => m.name === name) ?? teamMembers.find((m) => m.name === DEFAULT_AUTHOR)!;

/** schema.org Person linked to the person's card on /our-team/. */
export function personSchema(name?: string, jobTitle?: string) {
  const member = authorFor(name);
  const url = `${SITE}/our-team/#${member.slug}`;
  return {
    '@type': 'Person',
    '@id': url,
    name: member.name,
    jobTitle: member.name === name && jobTitle ? jobTitle : member.role,
    url,
    worksFor: { '@id': `${SITE}/#organization` },
  };
}

import hardikAvatar from '../../hardik.webp';
import abhayAvatar from '../../abhay.webp';
import tejasAvatar from '../../tejas.webp';
import nagendraAvatar from '../../nagendra.webp';
import harishAvatar from '../../harish.webp';

const SITE = 'https://wildexcursions.in';

export const teamMembers = [
  { slug: 'hardik-patel', name: 'Hardik Patel', role: 'Founder', nickname: 'The Route Planner' },
  { slug: 'abhay-gupta', name: 'Abhay Gupta', role: 'Marketing Head', nickname: 'The Storyteller' },
  { slug: 'tejas-paliya', name: 'Tejas Paliya', role: 'Technology Head', nickname: 'The Code Whisperer' },
  { slug: 'nagendra-soni', name: 'Nagendra Soni', role: 'Sales Head', nickname: 'The Closer' },
  { slug: 'harish-sontake', name: 'Harish Sontake', role: 'Video Editor', nickname: 'The Frame Chaser' },
] as const;

/** Portrait and one-line bio for the author box shown at the end of an article. */
export const authorProfiles: Record<string, { photo: ImageMetadata; bio: string }> = {
  'hardik-patel': {
    photo: hardikAvatar,
    bio: 'Hardik founded Wild Excursions and runs its safaris from Umred, about two hours from Tadoba’s gates. He plans trips across Central India’s tiger reserves and files guests’ permits the day the booking window opens.',
  },
  'abhay-gupta': {
    photo: abhayAvatar,
    bio: 'Abhay leads marketing at Wild Excursions and writes most of the field guides on this site, working from the team’s own drives and the reserves’ official rules.',
  },
  'tejas-paliya': {
    photo: tejasAvatar,
    bio: 'Tejas heads technology at Wild Excursions and keeps the permit, pricing and availability data on this site in step with the reserves’ official portals.',
  },
  'nagendra-soni': {
    photo: nagendraAvatar,
    bio: 'Nagendra heads sales at Wild Excursions and plans dates, gates and stays with travellers every day of the season.',
  },
  'harish-sontake': {
    photo: harishAvatar,
    bio: 'Harish shoots and edits Wild Excursions’ films on safari, which means more days in the forest than anyone else on the team.',
  },
};

/** Default expert byline for articles without a named author. */
export const DEFAULT_AUTHOR = 'Hardik Patel';

/** Team member for a byline name; unknown or team-style names fall back to the default expert. */
export const authorFor = (name?: string) =>
  teamMembers.find((m) => m.name === name) ?? teamMembers.find((m) => m.name === DEFAULT_AUTHOR)!;

/** schema.org Person linked to the person's card on /about/. */
export function personSchema(name?: string, jobTitle?: string) {
  const member = authorFor(name);
  const url = `${SITE}/about/#${member.slug}`;
  return {
    '@type': 'Person',
    '@id': url,
    name: member.name,
    jobTitle: member.name === name && jobTitle ? jobTitle : member.role,
    url,
    worksFor: { '@id': `${SITE}/#organization` },
  };
}

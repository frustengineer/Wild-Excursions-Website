/**
 * The live sightings pages at /sightings. They belong to a separate app, which Netlify
 * shows under this address (see public/_redirects), so they are not in src/pages. Bor is
 * left out until it has enough sightings to be worth a link.
 */
export const SIGHTINGS_HOME = '/sightings';

const live = ['tadoba', 'pench', 'kanha', 'bandhavgarh', 'panna', 'tipeshwar', 'satpura', 'nagzira', 'umred-karhandla', 'pilibhit'];
/** The live page for a jungle, or nothing where there is none. */
export const sightingsPage = (jungle: string) => (live.includes(jungle) ? `${SIGHTINGS_HOME}/${jungle}` : undefined);

import { central } from './central';
import { north } from './north';
import { westEast } from './westEast';
import type { ParkGuide } from './types';

export type { ParkGuide };
export const PARKS_HUB = '/national-parks/';
/** Every park we sell safaris in, in the order the main page shows them. */
export const nationalParks: ParkGuide[] = [...central, ...north, ...westEast];
export const parkGuideById: Record<string, ParkGuide> = Object.fromEntries(nationalParks.map((park) => [park.id, park]));

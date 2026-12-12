import type { Tour } from '../data/tours';

/** Picks the longest option that still fits, so Layout's own truncation never has to cut mid-word. */
const fit = (max: number, options: string[]) => options.find((o) => o.length <= max) ?? options[options.length - 1];

/**
 * The title and description a tour page uses.
 *
 * Shared, because two layouts now render `/tours/<jungle>/<slug>/` — the original design and
 * TourDetailPage in its tour-page mode — and the SEO strings must not drift between them.
 */
export function tourPageMeta(tour: Tour) {
  const fromPrice = `₹${tour.price.toLocaleString('en-IN')}`;
  const [tripDays, tripNights] = (tour.duration.match(/\d+/g) ?? []).map(Number);
  const tripShort = tripDays ? `${tripDays}D/${tripNights ?? tripDays - 1}N` : tour.duration;
  const tourLead = tour.shortDescription.split(/\s[—–]\s|[,:]\s/)[0].replace(/\.$/, '').trim();
  /* Tour names read "<Park> <Type> Safari — <Variant>". The short form is the park plus the
   * variant: "Pench Tiger & Wildlife Safari — Extended Safari" becomes "Pench Extended Safari".
   * Cutting the type out with a regex instead left names like "Pench Tiger & Extended Safari". */
  const variant = tour.name.split(/\s[—–]\s/)[1];
  const shortName = variant ? `${tour.jungleLabel} ${variant}` : tour.name;

  const title = fit(60, [
    `${tour.name} (${tripShort}) from ${fromPrice} | Wild Excursions`,
    `${tour.name} (${tripShort}) from ${fromPrice}`,
    `${shortName} (${tripShort}) from ${fromPrice}`,
    `${tour.name} from ${fromPrice}`,
    `${shortName} from ${fromPrice}`,
    tour.name,
  ]);

  const description = fit(160, [
    `${tour.shortDescription} ${tour.duration} from ${fromPrice}: permits, stay and naturalist-led safaris included. Free quote in 24 hrs.`,
    `${tour.shortDescription} ${tour.duration} from ${fromPrice}, permits and stay included. Free quote in 24 hrs.`,
    `${tour.shortDescription} ${tour.duration} from ${fromPrice}, permits and stay included.`,
    `${tour.shortDescription} ${tour.duration} from ${fromPrice}.`,
    `${tourLead}. ${tour.duration} from ${fromPrice}: permits, stay and naturalist-led safaris included. Free quote in 24 hrs.`,
    `${tourLead}. ${tour.duration} from ${fromPrice}, permits and stay included. Free quote in 24 hrs.`,
    `${tourLead}. ${tour.duration} from ${fromPrice}, permits and stay included.`,
    tour.shortDescription,
  ]);

  return { title, description, fromPrice, tripShort };
}

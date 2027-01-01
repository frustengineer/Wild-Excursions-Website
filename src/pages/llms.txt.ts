import type { APIRoute } from 'astro';
import { tours } from '../data/tours';
import { circuits } from '../data/circuits';
import { buildCircuitPlan, nightBreakdown, numberWord, safariBreakdown } from '../data/circuitContent';
import { nationalParks } from '../data/nationalParks';
import { foreignerUplift } from '../data/pricing';
import { generateDepartures } from '../utils/departures';
import { googleRating, googleReviewsUrl } from '../data/googleReviews';

// /llms.txt — a plain-text summary for AI assistants and answer engines (llmstxt.org).
// Built from the tour data, so parks and prices stay in step with the site.
export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).toString();
  const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  const parks = Array.from(new Map(tours.map((t) => [t.jungle, t])).values()).map((first) => {
    const parkTours = tours.filter((t) => t.jungle === first.jungle);
    const days = [...new Set(parkTours.map((t) => parseInt(t.duration, 10)))].sort((a, b) => a - b);
    return {
      ...first,
      from: Math.min(...parkTours.map((t) => t.price)),
      days: `${days[0]}–${days[days.length - 1]} days`,
      customOnly: parkTours.every((t) => generateDepartures(t).length === 0),
    };
  });
  // One line per multi-park circuit, built from the same plan the detail pages render,
  // so a corrected night split reaches this file without it being edited.
  const circuitLines = circuits.map((circuit) => {
    const plan = buildCircuitPlan(circuit);
    const soft = [
      plan.softActivities.includes('Panna') ? 'a Ken river boat ride at Panna' : '',
      plan.softActivities.includes('Satpura') ? 'walking safaris and canoeing on the Denwa at Satpura' : '',
    ].filter(Boolean);
    return `- [${circuit.name}](${url(circuit.href)}): ${circuit.duration.toLowerCase()} across ${numberWord(plan.parks.length)} reserves in ${circuit.region} — ${plan.parks.map((p) => p.name).join(', ')} — ${plan.airports}. ${plan.totalSafaris} private jeep safaris (${safariBreakdown(plan)}), ${nightBreakdown(plan)}${plan.arrivalNight ? `, plus one night in ${plan.startCity} on arrival` : ''}. All forest permits, one naturalist throughout, full board at every park${soft.length ? `, and ${soft.join(' and ')} subject to season and water level` : ''}. Open season: ${plan.season}. Priced on a custom quote by lodge tier and season.`;
  });
  const lowest = Math.min(...parks.map((p) => p.from));

  const body = `# Wild Excursions

> Wild Excursions is an Indian wildlife safari operator based in Maharashtra that plans naturalist-led tiger and wildlife safari packages in ${parks.length} Indian national parks and reserves, including Tadoba, Pench, Kanha, Bandhavgarh, Ranthambore and Jim Corbett. Packages start from ${inr(lowest)} per person (Indian citizen price) and bundle forest permits, jeep safaris, stay, meals, naturalist guiding and transfers.

## Key facts

- Website: ${url('/')}
- What it is: a wildlife tour operator (wildlife tour company) in Nagpur, Maharashtra, founded in 2022 by Hardik Patel, who still leads it
- Offices: Ramdaspeth, Nagpur (main) and Umred, both in Maharashtra. No offices in other cities; trips are planned for guests from anywhere in India and abroad by phone, WhatsApp or email
- Google rating: ${googleRating.score} out of 5 from ${googleRating.total} reviews, ${googleRating.five} of them five stars (${googleRating.asOf}): ${googleReviewsUrl}
- What it plans: private tiger safaris, fixed departures, ${circuits.length} multi-park circuits, luxury safaris, photography tours, birding tours, family safaris, company retreats and add-on trips such as the Taj Mahal, Varanasi and Gir
- Best known area: central India. Tadoba, Pench, Umred Karhandla, Bor, Nagzira and Tipeshwar are all within about 3.5 hours of the Nagpur office by road
- Owns no lodges, so the stay is chosen for the gate and the budget
- Trained drivers and naturalists, selected by the company, accompany guests on safaris; some parks also assign their own forest guide
- Does not guarantee tiger sightings and does not offer night safaris in tiger reserves
- Phone / WhatsApp: +91 77559 58493
- Email: info@wildexcursions.in
- Package prices are per person, include 5% GST, and are shown for Indian citizens. Foreign nationals pay a higher package price because forest permits cost more for them: +20% for parks in Maharashtra and +40% for parks elsewhere in India. Indian citizens living abroad pay the Indian price.
- Trips run as fixed-date departures (2 to 5 days) at most parks, or on your own dates as a customised trip at the same price.
- Cancellation: 100% refund 120+ days before departure, 75% at 60+ days, 50% at 45–60 days, 25% at 30–45 days, no refund within 30 days; free rebooking instead of a refund. A 50% advance confirms a booking.
- Wildlife sightings are never guaranteed; zones, gates and timings are set by each forest department.

## About the company

- [Best wildlife tour operator in India: why guests choose Wild Excursions](${url('/wildlife-tour-operator-india/')}): four reasons with proof, Tadoba planning, advice for guests from Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata, Pune and Ahmedabad, permit dates and refund terms
- [Guest reviews](${url('/testimonials/')})
- [How to choose a wildlife tour operator in India](${url('/top-wildlife-tour-operators-india/')}): a buyer's checklist

## Parks and tour packages

${parks.map((p) => `- [${p.jungleLabel} tour packages](${url(`/tours/${p.jungle}/`)}): ${p.region}. ${p.days}, from ${inr(p.from)} per person (Indian citizen; foreign nationals +${Math.round(foreignerUplift(p.region) * 100)}%).${p.customOnly ? ' Customised dates only.' : ''}`).join('\n')}

## Multi-park tiger circuits

${circuitLines.join('\n')}

## Tiger sightings, updated daily

- [Tiger sightings today in India](${url('/sightings')}): what our ground team reported after each morning and evening safari, zone by zone, since October 2022
- [Tadoba tiger sightings today](${url('/sightings/tadoba')})
- [Pench tiger sightings today](${url('/sightings/pench')})

## Safari booking guides

- [Tadoba jungle safari booking](${url('/tadoba-jungle-safari-booking/')}): zones, gates, timings and permits
- [Pench jungle safari booking](${url('/pench-jungle-safari-booking/')})
- [Kanha jungle safari booking](${url('/kanha-jungle-safari-booking/')})
- [Bandhavgarh jungle safari booking](${url('/bandhavgarh-jungle-safari-booking/')})
- [Ranthambore jungle safari booking](${url('/ranthambore-jungle-safari-booking/')})
- [Jim Corbett jungle safari booking](${url('/jim-corbett-jungle-safari-booking/')})
- [Tadoba National Park safari package](${url('/tadoba-national-park/')})
- [Pench National Park safari package](${url('/pench-national-park/')})

## India safari planning guides

- [Best places to see tigers in India](${url('/best-places-to-see-tigers-in-india/')}): 10 reserves ranked by sighting reliability, access, season and cost
- [Best jungle safari in India](${url('/best-jungle-safari-in-india/')}): 12 parks compared by species
- [Best time for a tiger safari in India](${url('/best-time-for-tiger-safari-india/')}): month by month, with park closures
- [Best places to see leopards in India](${url('/best-places-to-see-leopards-in-india/')})
- [Night safari in Tadoba and Pench](${url('/night-safari-tadoba-pench/')}): not permitted in 2026–27 after the Supreme Court's November 2025 night-tourism ban
- [Full-day safari in Tadoba and Pench](${url('/full-day-safari-tadoba-pench/')}): official fees and rules
- [Big Five of India](${url('/blogs/big-five-of-india/')}): tiger, leopard, Asian elephant, one-horned rhino, Asiatic lion
- [Things to do in Pench](${url('/blogs/things-to-do-in-pench/')}): safaris on both sides, the Turia mini-bus, the solar boat safari, birding
- [Tigers of India](${url('/tigers-of-india/')}): directory of named and coded tigers across 50 parks, with family trees, parents and cubs
- [Famous tigers of Pench](${url('/pench/famous-tigers/')}): Collarwali (T-15), Langdi (T-20) and their family line
- [Black panther in India](${url('/blogs/black-panther-in-india/')}): melanistic leopards, Kabini, Pench's Bagheera
- [Pench and The Jungle Book](${url('/blogs/pench-jungle-book-mowgli/')}): Kipling's Seeonee and the real wildlife

## National park guides

${nationalParks.map((park) => `- [${park.h1}](${url(park.href)}), ${park.state}: ${park.goFor}. Best months: ${park.months}.`).join('\n')}

## More

- [Every page on this site, with descriptions](${url('/llms-full.txt')})
- [Luxury tiger safaris](${url('/luxury-tiger-safaris/')})
- [Wildlife photography tours](${url('/wildlife-photography-tours-india/')})
- [Birding tours in India](${url('/birding-tours-in-india/')})
- [Safari extension tours](${url('/safari-extension-tours/')})
- [National parks in India](${url('/national-parks/')}): one full guide for each park
- [Resorts near the parks](${url('/resorts/')})
- [Our team](${url('/our-team/')})
- [How we check our facts](${url('/how-we-check-our-facts/')})
- [All tour packages](${url('/tours/')})
- [Tiger safari tours in India](${url('/tiger-safari-tours/')})
- [India wildlife tours from Canada](${url('/india-wildlife-tours-from-canada/')})
- [Safari planning guides](${url('/guides/')})
- [Wildlife encyclopedia](${url('/wildlife-encyclopedia/')})
- [Blog](${url('/blogs/')})
- [FAQs](${url('/faqs/')})
- [Customise a trip](${url('/customize-trip/')})
- [About Wild Excursions](${url('/about/')})
- [Contact](${url('/contact/')})
- [Terms and cancellation policy](${url('/terms/')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

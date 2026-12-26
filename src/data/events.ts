import type { ImageMetadata } from 'astro';
import ravi from '../assets/events/ravi.jpg';
import behind from '../assets/events/behind.jpg';
import study from '../assets/events/study.jpg';
import shannon from '../assets/events/shannon.jpg';
import walker from '../assets/events/walker.jpg';
import collage from '../assets/events/collage.jpg';
import dayna from '../assets/events/dayna.jpg';
import riffoff from '../assets/events/riffoff.png';

/*
  To add an event: put the poster in src/assets/events, import it above,
  and add an entry here. Times are Minneapolis time with the UTC offset
  (-05:00 from March to early November, -06:00 the rest of the year).
  A future event moves to the "Next up" spot by itself, and drops out
  of it once it ends.
*/
export interface BeamEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  location: string;
  mapQuery: string;
  summary: string;
  description: string;
  details?: string[];
  image: ImageMetadata;
  alt: string;
}

export const events: BeamEvent[] = [
  {
    id: 'info-session',
    title: 'Info Session Kick Off',
    start: '2025-09-11T18:00:00-05:00',
    end: '2025-09-11T19:00:00-05:00',
    location: 'Bruininks Hall 131A',
    mapQuery: 'Bruininks Hall University of Minnesota',
    summary: 'With mix engineer Ravi Ray',
    description: 'The first event of the semester, with a talk by mix engineer Ravi Ray.',
    image: ravi,
    alt: 'Kick Off poster with guest speaker Ravi Ray, mix engineer, smiling in a blue hoodie',
  },
  {
    id: 'behind-the-curtain',
    title: 'Behind the Curtain',
    start: '2025-09-25T18:00:00-05:00',
    end: '2025-09-25T19:00:00-05:00',
    location: 'Fraser Hall 102',
    mapQuery: 'Fraser Hall University of Minnesota',
    summary: 'Sherri Katz on Broadway marketing',
    description: 'Guest speaker Sherri Katz on the marketing strategies behind major Broadway productions.',
    image: behind,
    alt: 'Behind the Curtain poster, an open envelope with a purple wax seal naming guest speaker Sherri Katz',
  },
  {
    id: 'study-sesh',
    title: 'Study Sesh',
    start: '2025-10-09T18:00:00-05:00',
    end: '2025-10-09T19:00:00-05:00',
    location: 'Bruininks Hall 220',
    mapQuery: 'Bruininks Hall University of Minnesota',
    summary: 'An hour to catch up on coursework together',
    description: 'A study hour for students to work together and catch up on coursework.',
    image: study,
    alt: 'Study Sesh poster, a student on a laptop at a library table',
  },
  {
    id: 'shannon-fitzgerald',
    title: 'Shannon Fitzgerald',
    start: '2025-11-06T18:00:00-06:00',
    end: '2025-11-06T19:00:00-06:00',
    location: 'Hanson Hall 1-107',
    mapQuery: 'Hanson Hall University of Minnesota',
    summary: 'Carlson Ventures Enterprise',
    description:
      'A talk by Shannon Fitzgerald, Associate Director of the Carlson Ventures Enterprise and Business Advisor for New Majority Capital.',
    image: shannon,
    alt: 'Guest Speaker poster with a portrait of Shannon Fitzgerald',
  },
  {
    id: 'walker-art-center',
    title: 'Walker Art Center Site Visit',
    start: '2025-11-14T10:00:00-06:00',
    end: '2025-11-14T12:00:00-06:00',
    location: 'Walker Art Center',
    mapQuery: 'Walker Art Center Minneapolis',
    summary: 'Offices, the building and behind the scenes',
    description: 'A morning inside the Walker, from the offices to the areas visitors do not usually see, ending with a Q&A.',
    details: [
      '10:00 Welcome and introductions',
      '10:10 Office tour',
      '10:30 Building tour',
      '11:15 Behind the scenes',
      '11:30 Q&A session',
    ],
    image: walker,
    alt: 'Walker Art Center Site Visit poster with the morning schedule taped over a photo of the building',
  },
  {
    id: 'collage-night',
    title: 'Collage Night',
    start: '2025-11-20T18:00:00-06:00',
    end: '2025-11-20T19:00:00-06:00',
    location: 'Hanson Hall 1-107',
    mapQuery: 'Hanson Hall University of Minnesota',
    summary: 'Cut, paste and meet people',
    description: 'A social night for students to make collages and meet each other.',
    image: collage,
    alt: 'Collage Night poster made of torn paper, stickers and cut-out flowers',
  },
  {
    id: 'dayna-frank',
    title: 'Dayna Frank',
    start: '2026-02-12T17:00:00-06:00',
    end: '2026-02-12T18:30:00-06:00',
    location: 'Hanson Hall 1-111',
    mapQuery: 'Hanson Hall University of Minnesota',
    summary: 'President and CEO, First Avenue Productions',
    description: 'A keynote from Dayna Frank, President and CEO of First Avenue Productions.',
    image: dayna,
    alt: 'Poster welcoming Dayna Frank, President and CEO of First Avenue Productions, over a field of stars',
  },
  {
    id: 'a-cappella-riff-off',
    title: 'A Cappella Riff-Off',
    start: '2026-04-24T19:00:00-05:00',
    end: '2026-04-24T21:00:00-05:00',
    location: '10 Church Street SE',
    mapQuery: '10 Church Street SE Minneapolis',
    summary: 'Four categories, and the crowd gets half the vote',
    description:
      'Campus a cappella groups go head to head in four categories. Half of the score comes from the audience vote and half from the judges.',
    image: riffoff,
    alt: 'A Cappella Riff Off in dripping gold letters above a microphone on a red wall',
  },
];

export const newestFirst = [...events].sort((a, b) => b.start.localeCompare(a.start));

const fmt = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', ...options }).format(new Date(iso));

export const shortDate = (e: BeamEvent) => fmt(e.start, { month: 'short', day: 'numeric', year: 'numeric' });
export const longDate = (e: BeamEvent) =>
  fmt(e.start, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
export const timeRange = (e: BeamEvent) => {
  const t = (iso: string) => fmt(iso, { hour: 'numeric', minute: '2-digit' });
  return `${t(e.start)} to ${t(e.end)}`;
};
export const mapUrl = (e: BeamEvent) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapQuery)}`;

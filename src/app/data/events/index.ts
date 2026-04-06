/**
 * EVENTS DATA - CENTRALIZED INDEX
 * 
 * MONTHLY EVENT STRUCTURE:
 * Each year contains monthly events with:
 * - Event poster
 * - Recording (YouTube/Google Drive)
 * - Panelist details
 * 
 * FOLDER STRUCTURE FOR UPLOADING:
 * /public/events/
 *   2023/
 *     november-poster.jpg
 *     december-poster.jpg
 *   2024/
 *     january-poster.jpg
 *     february-poster.jpg
 *   etc.
 */

import { MonthlyEvent } from './events2023';
import { events2022 } from './events2022';
import { events2023 } from './events2023';
import { events2024 } from './events2024';
import { events2025 } from './events2025';
import { events2026 } from './events2026';

/**
 * ALL PAST EVENTS - Combined from all years
 * Automatically sorted by date (newest first)
 */
export const allPastEvents: MonthlyEvent[] = [
  ...events2026,
  ...events2025,
  ...events2024,
  ...events2023,
  ...events2022,
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

/**
 * EVENTS BY YEAR - For year filtering
 */
export const eventsByYear: Record<string, MonthlyEvent[]> = {
  '2026': events2026,
  '2025': events2025,
  '2024': events2024,
  '2023': events2023,
  '2022': events2022,
};

/**
 * AVAILABLE YEARS - For year filter dropdown
 * Only shows years that have events
 */
export const availableYears = Object.keys(eventsByYear)
  .filter(year => eventsByYear[year].length > 0)
  .sort((a, b) => parseInt(b) - parseInt(a));

/**
 * UPCOMING EVENTS
 */
export interface UpcomingEvent {
  id: string;
  title: string;
  facilitator: string;
  date: string;
  time: string;
  type: 'Webinar' | 'Workshop' | 'Panel Discussion' | 'Networking';
  capacity: number;
  registered: number;
  location: string;
  posterUrl?: string;
  description: string;
}

export const upcomingEvents: UpcomingEvent[] = [
  // ADD UPCOMING EVENTS HERE
];

// Re-export types
export type { MonthlyEvent, Panelist } from './events2023';
export type PastEvent = MonthlyEvent; // For backward compatibility
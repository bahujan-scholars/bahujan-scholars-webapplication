/**
 * PAST EVENTS DATA - DEPRECATED
 * 
 * This file now redirects to the new organized structure.
 * Events are now organized by year in /src/app/data/events/
 * 
 * To add new events:
 * 1. Go to /src/app/data/events/pastEventsYYYY.ts
 * 2. Add your event data with poster URL
 * 3. Place poster in /public/events/YYYY/poster-name.jpg
 */

// Re-export from new structure
export { 
  allPastEvents as pastEvents, 
  upcomingEvents, 
  availableYears, 
  eventsByYear,
  type PastEvent, 
  type UpcomingEvent 
} from './events/index';
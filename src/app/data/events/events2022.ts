/**
 * EVENTS 2022 - Monthly Group Mentoring Events
 * 
 * Each event includes:
 * - Event details (title, date, description)
 * - Poster image (stored in /public/events/2022/)
 * - Recording link (YouTube or Google Drive)
 * - Panelist information
 */

export interface Panelist {
  name: string;
  affiliation: string;
  credentials?: string;
}

export interface MonthlyEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD format
  type: 'Webinar' | 'Workshop' | 'Panel Discussion' | 'Networking' | 'Q&A Session' | 'Talk';
  description: string;
  facilitator: string;
  panelists?: Panelist[];
  posterUrl?: string; // Path relative to /public/
  youtubeUrl?: string;
  recordingAvailable: boolean;
  participants?: number;
  location: string;
  time: string;
}

/**
 * 2022 EVENTS
 * Add events in chronological order (January to December)
 */
export const events2022: MonthlyEvent[] = [
  // Example structure - Replace with actual 2022 events when available
  {
    id: 'event-2022-dec',
    title: 'Year in Review & Looking Ahead',
    date: '2022-12-15',
    type: 'Panel Discussion',
    description: 'Reflecting on 2022 achievements and planning for 2023 group mentoring initiatives.',
    facilitator: 'Dr. Ananya Deshmukh',
    panelists: [
      { name: 'Dr. Ananya Deshmukh', affiliation: 'Stanford University' },
      { name: 'Prof. Ramesh Kumar', affiliation: 'IIT Delhi' }
    ],
    posterUrl: '/events/2022/december-poster.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=example',
    recordingAvailable: true,
    participants: 85,
    location: 'Virtual (Zoom)',
    time: '6:00 PM IST'
  },
  {
    id: 'event-2022-nov',
    title: 'Graduate School Applications Workshop',
    date: '2022-11-20',
    type: 'Workshop',
    description: 'Comprehensive workshop covering all aspects of graduate school applications.',
    facilitator: 'Dr. Priya Sharma',
    panelists: [
      { name: 'Dr. Priya Sharma', affiliation: 'MIT' },
      { name: 'Dr. Suresh Patel', affiliation: 'Cambridge University' }
    ],
    posterUrl: '/events/2022/november-poster.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=example',
    recordingAvailable: true,
    participants: 120,
    location: 'Virtual (Zoom)',
    time: '7:00 PM IST'
  },
  // Add more 2022 events as needed
];

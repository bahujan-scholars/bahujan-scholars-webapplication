/**
 * EVENT DATA STRUCTURE - 2026
 */

import { MonthlyEvent } from './events2023';
import firstGenWebinar from 'figma:asset/6b4e0baa2714fd971cef22d9b92b6a3cd85dce96.png';

export const events2026: MonthlyEvent[] = [
  // JANUARY 2026
  {
    id: '2026-01',
    month: 'January 2026',
    title: 'How did I Navigate the New Academic Environment?',
    date: '2026-01-25',
    time: '10:00 AM EST (8:30 PM IST)',
    type: 'Webinar',
    description: 'Listen to stories of the encounters first-generation scholars face and their strategies to deal with them.',
    posterUrl: firstGenWebinar,
    recordingUrl: 'https://umass-amherst.zoom.us/j/91279325499',
    recordingAvailable: false,
    youtubeUrl: '',
    panelists: [
      {
        name: 'Bharat Rathod',
        title: 'Asst. Dire.',
        affiliation: 'UMass Amherst',
      },
      {
        name: 'Swati Kamble',
        title: 'Researcher & Activist',
        affiliation: '',
      }
    ],
    participants: 0,
    location: 'Zoom: https://umass-amherst.zoom.us/j/91279325499',
  },
];
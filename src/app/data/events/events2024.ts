/**
 * EVENT DATA STRUCTURE - 2024
 * 
 * Add all 2024 monthly events here
 */

import { MonthlyEvent } from './events2023';

export const events2024: MonthlyEvent[] = [
  // SAMPLE EVENT - Replace with your real events
  {
    id: '2024-09',
    month: 'September 2024',
    title: 'Graduate School Application Strategies',
    date: '2024-09-15',
    time: '6:30 PM IST',
    type: 'Webinar',
    description: 'Learn effective strategies for applying to graduate programs, including tips on SOPs, recommendation letters, and selecting the right programs.',
    posterUrl: '/events/2024/september-poster.jpg', // Upload your poster here
    recordingUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Replace with actual YouTube link
    recordingAvailable: true,
    panelists: [
      {
        name: 'Dr. Sample Name',
        title: 'Associate Professor',
        affiliation: 'Sample University'
      },
    ],
    participants: 420,
    location: 'Online (Zoom)'
  },

  {
    id: '2024-08',
    month: 'August 2024',
    title: 'Funding Opportunities for Graduate Studies',
    date: '2024-08-20',
    time: '7:00 PM IST',
    type: 'Workshop',
    description: 'Explore various funding sources including scholarships, fellowships, and assistantships for graduate education.',
    posterUrl: '/events/2024/august-poster.jpg',
    recordingUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    recordingAvailable: true,
    panelists: [
      {
        name: 'Prof. Sample Name',
        title: 'Professor',
        affiliation: 'Another University'
      },
    ],
    participants: 380,
    location: 'Online (Zoom)'
  },

  // ADD YOUR REAL 2024 EVENTS HERE
  // Copy the structure above and fill in with your event details
];
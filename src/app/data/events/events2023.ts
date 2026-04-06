/**
 * EVENT DATA STRUCTURE - 2023
 * 
 * FOLDER STRUCTURE IN GOOGLE DRIVE:
 * Events/2023/November 2023/
 *   - Advisor-advisee Dynamics.jpg (poster)
 *   - Recording_12_17_23 event.mp4 (recording)
 *   - Panelists (document with panelist details)
 * 
 * HOW TO ADD EVENTS:
 * 1. Upload poster to: /public/events/2023/november-poster.jpg
 * 2. Upload recording to YouTube (or provide Google Drive link)
 * 3. Copy panelist details below
 */

export interface Panelist {
  name: string;
  title: string;
  affiliation: string;
  bio?: string;
}

export interface MonthlyEvent {
  id: string;
  month: string;                    // "November 2023"
  title: string;
  date: string;                     // YYYY-MM-DD
  time: string;
  type: 'Webinar' | 'Workshop' | 'Panel Discussion' | 'Networking';
  description: string;
  
  // Files from Google Drive folder
  posterUrl: string;                // /events/2023/november-poster.jpg
  recordingUrl?: string;            // YouTube or Google Drive link
  recordingAvailable: boolean;
  
  // Panelist information
  panelists: Panelist[];            // Array of panelists
  
  // Event stats
  participants: number;
  location: string;
}

export const events2023: MonthlyEvent[] = [
  // DECEMBER 2023
  {
    id: '2023-12',
    month: 'December 2023',
    title: 'How Does Advising Shape Students\' Scholarship and Career Paths?',
    date: '2023-12-17',
    time: '11:00 AM - 12:30 PM EST',
    type: 'Panel Discussion',
    description: 'To understand the sociocultural and academic aspects of the advisor-advisee relationship, and how an advisor can impact an advisee\'s scholarship and career success.',
    posterUrl: 'figma:asset/bebd519f34e8822611e65ada3e7c34638b4c4ab4.png',
    recordingUrl: '', // Add YouTube link if available
    recordingAvailable: false,
    panelists: [
      {
        name: 'Ankita Nikalje',
        title: 'Assistant Professor',
        affiliation: 'University of Wisconsin'
      },
      {
        name: 'Lalit Khandare',
        title: 'Associate Professor',
        affiliation: 'Pacific University'
      }
    ],
    participants: 350,
    location: 'Online (Zoom)'
  },

  // NOVEMBER 2023
  {
    id: '2023-11',
    month: 'November 2023',
    title: 'How to Build an Anti-Caste Campaign on Campus?',
    date: '2023-11-26',
    time: '11:00 AM - 12:30 PM EST',
    type: 'Panel Discussion',
    description: 'Join us to talk about different approaches, institutional and student activism, to build an anti-caste campaign and how to include caste in the protected category list to the anti-discrimination policy.',
    posterUrl: 'figma:asset/6f35869ff9b9b6c1e35e6f04cf1017c6350c0af3.png',
    recordingUrl: '', // Add YouTube link if available
    recordingAvailable: false,
    panelists: [
      {
        name: 'Chinnaiah Jangam',
        title: 'Faculty',
        affiliation: 'Carleton University'
      },
      {
        name: 'Debadatta Chakraborty',
        title: 'Doctoral Candidate',
        affiliation: 'UMass Amherst'
      }
    ],
    participants: 280,
    location: 'Online (Zoom)'
  },

  // ADD MORE 2023 MONTHS HERE
  // October, September, August, etc.
];
# Events Data Management Guide

## Overview
Events are organized by **Year > Month** with each month containing: poster, recording, and panelist details.

## Your Google Drive Structure (Match This!)

```
Bahujan Scholars website content/Archive-Past Events/
├── 2023/
│   ├── November 2023/
│   │   ├── Advisor-advisee Dynamics.jpg          (poster)
│   │   ├── Recording_12_17_23 event.mp4          (recording video)
│   │   └── Panelists                             (Google Doc with panelist details)
│   └── December 2023/
│       ├── poster.jpg
│       ├── recording.mp4
│       └── Panelists
├── 2024/
│   ├── January 2024/
│   ├── February 2024/
│   └── ... (monthly folders)
├── 2025/
└── 2026/
```

## Website File Structure

```
/public/events/
├── 2023/
│   ├── november-poster.jpg
│   ├── december-poster.jpg
├── 2024/
│   ├── january-poster.jpg
│   ├── february-poster.jpg
└── ...

/src/app/data/events/
├── events2023.ts
├── events2024.ts
├── events2025.ts
├── events2026.ts
└── index.ts
```

## Step-by-Step: Adding Your Real Events

### Step 1: Download Posters from Google Drive

1. Open each monthly folder in Google Drive
2. Download the poster image (JPG/PNG)
3. Rename it to: `monthname-poster.jpg` (e.g., `november-poster.jpg`)
4. Repeat for all months

### Step 2: Upload Recordings to YouTube

1. Download the MP4 recording from each monthly folder
2. Upload to your Bahujan Scholars YouTube channel
3. Copy the YouTube video ID (the part after `watch?v=`)
4. Example: `https://www.youtube.com/watch?v=ABC123` → Video ID is `ABC123`

### Step 3: Extract Panelist Details

Open the "Panelists" document in each folder and copy:
- Panelist name
- Title/position
- Affiliation (university/organization)
- Brief bio (optional)

### Step 4: Add Data to Code

Open `/src/app/data/events/events2023.ts` (or 2024, 2025, etc.) and add:

```typescript
export const events2023: MonthlyEvent[] = [
  // NOVEMBER 2023
  {
    id: '2023-11',
    month: 'November 2023',
    title: 'Advisor-Advisee Dynamics',
    date: '2023-11-17',            // YYYY-MM-DD format
    time: '7:00 PM IST',
    type: 'Webinar',
    description: 'Understanding advisor-advisee relationships in graduate education.',
    
    // POSTER: Upload to /public/events/2023/november-poster.jpg
    posterUrl: '/events/2023/november-poster.jpg',
    
    // RECORDING: Upload MP4 to YouTube, then paste URL here
    recordingUrl: 'https://www.youtube.com/watch?v=YOUR_ACTUAL_VIDEO_ID',
    recordingAvailable: true,
    
    // PANELISTS: Copy from "Panelists" Google Doc
    panelists: [
      {
        name: 'Dr. [Name from Google Doc]',
        title: '[Title from Google Doc]',
        affiliation: '[University from Google Doc]',
        bio: '[Optional bio]'
      },
      // Add more panelists from the document
    ],
    
    participants: 280,   // How many people attended
    location: 'Online (Zoom)'
  },

  // DECEMBER 2023
  {
    id: '2023-12',
    month: 'December 2023',
    title: '[Event title]',
    date: '2023-12-XX',
    time: '7:00 PM IST',
    type: 'Workshop',
    description: '[Event description]',
    posterUrl: '/events/2023/december-poster.jpg',
    recordingUrl: 'https://www.youtube.com/watch?v=VIDEO_ID',
    recordingAvailable: true,
    panelists: [
      // Add panelists here
    ],
    participants: 320,
    location: 'Online (Zoom)'
  },

  // Add more months...
];
```

## Quick Reference: Event Types

Use these exact values for `type`:
- `'Webinar'` - Online presentation/lecture
- `'Workshop'` - Interactive hands-on session
- `'Panel Discussion'` - Multiple speakers discussing a topic
- `'Networking'` - Networking/social event

## Bulk Adding (For Many Events)

### Template Spreadsheet

Create a spreadsheet with these columns:

| Year | Month | Day | Title | Description | Type | Participants | Panelist1_Name | Panelist1_Affiliation | YouTube_ID | Poster_Filename |
|------|-------|-----|-------|-------------|------|--------------|----------------|----------------------|------------|-----------------|
| 2023 | 11 | 17 | Advisor-Advisee Dynamics | Event desc | Webinar | 280 | Dr. Name | University | ABC123 | november-poster.jpg |
| 2023 | 12 | 15 | Next Event | Desc | Workshop | 320 | Prof. Name | Institute | XYZ789 | december-poster.jpg |

Then convert each row to the format above.

## What Gets Displayed on Website

For each event, users will see:
- ✅ Event poster (from `/public/events/YYYY/month-poster.jpg`)
- ✅ Event title and description
- ✅ List of panelists with their affiliations
- ✅ Date, time, and number of attendees
- ✅ "Watch Recording" button (links to YouTube)
- ✅ Organized by year with year filter dropdown

## Example: Complete November 2023 Event

```typescript
{
  id: '2023-11',
  month: 'November 2023',
  title: 'Advisor-Advisee Dynamics in Graduate Education',
  date: '2023-11-17',
  time: '7:00 PM IST',
  type: 'Webinar',
  description: 'An in-depth discussion on building healthy advisor-advisee relationships, navigating challenges, and maximizing mentorship opportunities in graduate programs.',
  posterUrl: '/events/2023/november-poster.jpg',
  recordingUrl: 'https://www.youtube.com/watch?v=ABC123XYZ',
  recordingAvailable: true,
  panelists: [
    {
      name: 'Dr. Rajesh Kumar',
      title: 'Associate Professor',
      affiliation: 'IIT Delhi',
      bio: 'Expert in graduate education mentorship with 15 years of experience.'
    },
    {
      name: 'Prof. Meena Iyer',
      title: 'Professor',
      affiliation: 'University of California, Berkeley'
    },
  ],
  participants: 280,
  location: 'Online (Zoom)'
}
```

## Checklist Per Event

- [ ] Downloaded poster from Google Drive
- [ ] Renamed poster to `monthname-poster.jpg`
- [ ] Placed poster in `/public/events/YYYY/`
- [ ] Uploaded recording to YouTube
- [ ] Copied YouTube video ID
- [ ] Opened "Panelists" Google Doc
- [ ] Copied all panelist details
- [ ] Added complete event object to `eventsYYYY.ts` file
- [ ] Verified event shows correctly on website

## Need Help?

The system automatically:
- Sorts events by date (newest first)
- Filters events by year
- Shows panelist details
- Links to YouTube recordings
- Displays event posters

Just add the data, and everything else works automatically!

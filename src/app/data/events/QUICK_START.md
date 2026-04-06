# 🚀 QUICK START: Adding Events from Your Posters

## You Have Event Posters/Pamphlets → Here's How to Add Them

### Step 1: Upload Your Event Poster Image

1. **Save your poster image** (JPG or PNG format)
2. **Name it descriptively**: `month-poster.jpg` (e.g., `november-poster.jpg`)
3. **Upload to**: `/public/events/YYYY/` folder
   - Example: `/public/events/2024/november-poster.jpg`

### Step 2: Extract Info from Your Poster

Look at your event poster and find:
- ✅ **Event Title** (main heading on poster)
- ✅ **Date** (when it happened)
- ✅ **Time** (e.g., "7:00 PM IST")
- ✅ **Speaker/Panelist Names** (who presented)
- ✅ **Topic/Description** (what it was about)

### Step 3: Add Event to Code

Open the file for that year (e.g., `/src/app/data/events/events2024.ts`)

Copy this template and fill it in:

```typescript
{
  id: '2024-11',                        // Year-Month
  month: 'November 2024',               // Month Year
  title: '[TITLE FROM POSTER]',         // Main title from poster
  date: '2024-11-15',                   // YYYY-MM-DD format
  time: '7:00 PM IST',                  // Time from poster
  type: 'Webinar',                      // Pick: Webinar, Workshop, Panel Discussion, or Networking
  description: '[DESCRIPTION FROM POSTER OR TOPIC]',
  
  // YOUR POSTER IMAGE PATH
  posterUrl: '/events/2024/november-poster.jpg',
  
  // RECORDING (if you uploaded to YouTube)
  recordingUrl: 'https://www.youtube.com/watch?v=VIDEO_ID',  // Optional
  recordingAvailable: true,  // Set to false if no recording yet
  
  // SPEAKERS/PANELISTS (from poster)
  panelists: [
    {
      name: '[SPEAKER NAME FROM POSTER]',
      title: 'Professor',              // Their title/position
      affiliation: '[UNIVERSITY NAME]' // Their institution
    },
    // Add more speakers if there were multiple
  ],
  
  participants: 250,  // How many attended (estimate if unknown)
  location: 'Online (Zoom)'
},
```

### Step 4: Save and Check

1. Save the file
2. The event will automatically appear on your Events page
3. Click on "Past Events" tab and select the year

---

## 📸 Example: Converting a Poster to Code

Let's say you have a poster that shows:
- Title: "PhD Application Workshop"
- Date: November 15, 2024
- Time: 6:00 PM IST
- Speaker: Dr. Rajesh Kumar, IIT Delhi
- Topic: "Navigating the PhD Application Process"

**You would add:**

```typescript
{
  id: '2024-11',
  month: 'November 2024',
  title: 'PhD Application Workshop',
  date: '2024-11-15',
  time: '6:00 PM IST',
  type: 'Workshop',
  description: 'Navigating the PhD Application Process with expert guidance on applications, SOPs, and interview preparation.',
  posterUrl: '/events/2024/november-poster.jpg',
  recordingUrl: 'https://www.youtube.com/watch?v=abc123',
  recordingAvailable: true,
  panelists: [
    {
      name: 'Dr. Rajesh Kumar',
      title: 'Professor',
      affiliation: 'IIT Delhi'
    },
  ],
  participants: 300,
  location: 'Online (Zoom)'
}
```

---

## 🎯 Where to Add Events

- **2024 events** → `/src/app/data/events/events2024.ts`
- **2023 events** → `/src/app/data/events/events2023.ts`
- **2025 events** → `/src/app/data/events/events2025.ts`

---

## ✨ Tips

1. **No recording yet?** Set `recordingAvailable: false` and remove the `recordingUrl` line
2. **Don't know attendance?** Use a reasonable estimate (200-400)
3. **Multiple speakers?** Add more objects in the `panelists` array
4. **Poster image not ready?** The system will show a placeholder with the title

---

## 🆘 Need Help?

You can:
1. Share your event posters with me and I'll help extract the info
2. Copy the template above and fill in what you can
3. Ask me to create the entries for you!

**Ready to add your events? Share a poster image and I'll help you convert it to code!**

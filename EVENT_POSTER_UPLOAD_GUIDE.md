# 📅 Event Poster Upload Guide

## Bahujan Scholars - Events & YouTube Page

This guide explains how to add event posters to the Events page.

---

## 🎨 Adding Event Posters

### Step 1: Prepare Your Event Posters

**Recommended Specifications:**
- **Format:** PNG or JPG
- **Dimensions:** 1920×1080px (16:9 aspect ratio) or 1200×630px
- **File Size:** Under 500KB for optimal loading
- **Design Guidelines:**
  - Use brand colors: Deep Blue (#1E3A8A), Teal (#14B8A6), Maroon (#7F1D1D)
  - Include event title, date, time, and facilitator name
  - Add Bahujan Scholars logo
  - Keep text readable and high contrast

### Step 2: Upload Posters to Figma

1. In your Figma file, create a new frame called "Event Posters"
2. Drag and drop your poster images into this frame
3. Export each poster as an individual asset
4. Figma will generate asset IDs (e.g., `abc123def456.png`)

### Step 3: Import Posters into Code

Once you have the Figma asset IDs, update `/src/app/pages/public/EventsPage.tsx`:

```tsx
// At the top of the file, add imports:
import poster1 from 'figma:asset/YOUR_ASSET_ID_1.png';
import poster2 from 'figma:asset/YOUR_ASSET_ID_2.png';
import poster3 from 'figma:asset/YOUR_ASSET_ID_3.png';
// Add more as needed

// Then in the upcomingEvents array, update posterUrl:
const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'Graduate School Applications 101',
    facilitator: 'Dr. Priya Sharma',
    date: '2026-02-15',
    time: '7:00 PM IST',
    type: 'Webinar',
    capacity: 50,
    registered: 32,
    location: 'Online (Zoom)',
    description: 'Learn the fundamentals of applying to graduate schools abroad...',
    posterUrl: poster1  // 👈 Add your imported poster here
  },
  {
    id: '2',
    title: 'Fellowship Funding Strategies',
    // ... other fields
    posterUrl: poster2  // 👈 Add your imported poster here
  },
  // Continue for all events...
];
```

### Step 4: Fallback Design

If no poster is uploaded (posterUrl is `undefined`), the page automatically shows:
- A gradient background with brand colors
- Calendar icon
- Event title overlay

This ensures the page always looks professional even without custom posters.

---

## 🎬 YouTube Integration

### Current Setup

The page is already configured to display YouTube videos from:
**Channel:** [@BahujanScholars-up6ek](https://www.youtube.com/@BahujanScholars-up6ek)

### Updating YouTube Videos

To add real YouTube videos, update the `youtubeVideos` array in `/src/app/pages/public/EventsPage.tsx`:

```tsx
const youtubeVideos: YouTubeVideo[] = [
  {
    id: 'yt1',
    videoId: 'ACTUAL_VIDEO_ID',  // 👈 Get from YouTube video URL
    title: 'How to Apply for PhD Programs in USA',
    description: 'A comprehensive guide to PhD applications...',
    publishedAt: '2026-01-15',
    thumbnailUrl: 'https://img.youtube.com/vi/ACTUAL_VIDEO_ID/maxresdefault.jpg',
    views: '2.3K',
    duration: '24:15'
  },
  // Add more videos...
];
```

**How to get YouTube Video ID:**
- From URL `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Video ID is: `dQw4w9WgXcQ`
- Thumbnail URL: `https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg`

---

## 🎯 Features Implemented

### Upcoming Events Section
✅ Event poster display with fallback design  
✅ Event type badges (Webinar, Workshop, Panel Discussion, Networking)  
✅ Date, time, location, and capacity information  
✅ Registration system (login or email-based)  
✅ Responsive grid layout  
✅ Hover effects and animations  

### YouTube Channel Section
✅ Direct link to Bahujan Scholars YouTube channel  
✅ Video grid with thumbnails  
✅ Play button overlays  
✅ Video duration, views, and publish date  
✅ Subscribe CTA button  
✅ Opens videos in new tab  

### Design Features
✅ Brand-aligned color scheme (blue, teal, maroon)  
✅ Gradient hero section  
✅ Tab navigation (Upcoming Events / YouTube)  
✅ Mobile-responsive design  
✅ Professional typography and spacing  

---

## 📋 Event Management Workflow

1. **Create Event Poster** in design tool (Canva, Figma, etc.)
2. **Export as PNG/JPG** with proper dimensions
3. **Upload to Figma** and get asset ID
4. **Import in code** using `figma:asset` scheme
5. **Update event details** in `upcomingEvents` array
6. **Test registration flow** to ensure it works

---

## 🎨 Design Tips

### Event Poster Design
- Use consistent branding across all posters
- Include event type icon (🎓 for Webinar, 🔧 for Workshop, etc.)
- Add QR code linking to registration page
- Include social media handles
- Use high-quality images of facilitators (if available)

### Color Palette
```css
Deep Blue: #1E3A8A (Primary CTA, headers)
Teal: #14B8A6 (Accents, success states)
Maroon: #7F1D1D (Secondary accents)
White: #FFFFFF (Backgrounds)
Gray: #6B7280 (Body text)
```

---

## 🚀 Future Enhancements

Potential features to add:
- [ ] Calendar integration (.ics file download)
- [ ] Add to Google Calendar button
- [ ] Event reminders via email/SMS
- [ ] Past event recordings section
- [ ] Live YouTube stream integration
- [ ] Event feedback and ratings
- [ ] Automatic YouTube API integration
- [ ] Event filtering and search

---

## 📞 Support

If you need help uploading posters or configuring YouTube videos, refer to:
- `/src/app/pages/public/EventsPage.tsx` - Main events page
- This guide - Setup instructions

**Brand Colors Reference:** `/src/styles/theme.css`  
**Component Library:** `/src/app/components/`

---

**Last Updated:** February 5, 2026  
**Platform:** Bahujan Scholars  
**Page Location:** `/events` (public route)

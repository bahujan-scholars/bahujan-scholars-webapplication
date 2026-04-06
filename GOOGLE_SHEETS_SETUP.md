# Google Sheets Integration Setup Guide

## Overview
The Bahujan Scholars platform automatically syncs all user registrations (mentors, mentees, and community members) to Google Sheets in real-time.

## Prerequisites
1. A Google Cloud Project with Google Sheets API enabled
2. A Service Account with access to Google Sheets API
3. A Google Sheet with the proper structure

## Environment Variables Required

### GOOGLE_SHEETS_CREDENTIALS
The complete JSON service account credentials. Example:
```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "key-id",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "your-service-account@project.iam.gserviceaccount.com",
  "client_id": "123456789",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/...",
  "universe_domain": "googleapis.com"
}
```

### GOOGLE_SHEET_ID
The ID from your Google Sheet URL:
```
https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
```

## Google Sheet Structure

Create a Google Sheet with **three tabs** (exact names required):

### Tab 1: "Mentors"
**Headers (Row 1):**
| Timestamp | Email | Name | Education Level | Subject | Occupation | Institution | International Experience | Motivation | Status |
|-----------|-------|------|----------------|---------|------------|-------------|-------------------------|------------|--------|

**Data Format:**
- **Timestamp**: ISO 8601 format (e.g., 2026-03-11T10:30:00.000Z)
- **Email**: User's email address
- **Name**: Full name (First Last)
- **Education Level**: bachelor, master, mphil, or phd
- **Subject**: Subject of highest degree
- **Occupation**: Current occupation/position
- **Institution**: Current institution/organization
- **International Experience**: yes/no + details if yes
- **Motivation**: Why they want to mentor
- **Status**: "Pending Review" (automatically set)

### Tab 2: "Mentees"
**Headers (Row 1):**
| Timestamp | Email | Name | Field of Study | Current Education Level | Target Degree | Motivation | Status |
|-----------|-------|------|----------------|------------------------|---------------|------------|--------|

**Data Format:**
- **Timestamp**: ISO 8601 format
- **Email**: User's email address
- **Name**: Full name (First Last)
- **Field of Study**: Area of academic interest
- **Current Education Level**: high-school, bachelor, master, mphil, or phd
- **Target Degree**: Degree they're pursuing or want to pursue
- **Motivation**: Academic aspirations and goals
- **Status**: "Pending Review" (automatically set)

### Tab 3: "Community Members"
**Headers (Row 1):**
| Timestamp | Email | Name | Interests | Status |
|-----------|-------|------|-----------|--------|

**Data Format:**
- **Timestamp**: ISO 8601 format
- **Email**: User's email address
- **Name**: Full name (First Last)
- **Interests**: Research areas, subject areas, and professional interests (comma-separated)
- **Status**: "Active" (automatically set)

## Sharing the Google Sheet

After creating the sheet:
1. Click **Share** in the top-right corner
2. Add the service account email (from `client_email` in your credentials) as an **Editor**
3. Click **Done**

Example service account email:
```
sheets-access@fabled-era-489911-v6.iam.gserviceaccount.com
```

## Testing the Integration

1. Complete the environment variable setup in the Figma Make interface
2. Register a new user (mentor, mentee, or community member)
3. Check your Google Sheet - the data should appear automatically in the appropriate tab
4. Check the server logs for any errors if data doesn't appear

## Troubleshooting

### "Failed to authenticate with Google"
- Verify your service account credentials are correctly formatted JSON
- Ensure the private key includes the full BEGIN/END markers
- Check that the Google Sheets API is enabled in your Google Cloud Project

### "Failed to append to Google Sheets"
- Verify the sheet ID is correct
- Ensure the service account has Editor access to the sheet
- Check that the tab names match exactly: "Mentors", "Mentees", "Community Members"
- Verify the headers are in Row 1

### Data not appearing
- Check the server logs in the Figma Make console
- Verify the tab names are spelled correctly (case-sensitive)
- Ensure the service account has not been deleted or revoked

## Security Notes

- **Never commit** service account credentials to version control
- Keep credentials in environment variables only
- Regularly rotate service account keys
- Use least-privilege access (Editor only for the specific sheet)
- Monitor access logs in Google Cloud Console

## Current Configuration

**Project ID**: fabled-era-489911-v6
**Service Account**: sheets-access@fabled-era-489911-v6.iam.gserviceaccount.com
**Sheet ID**: 1286AfAc6R9my513gll_OG1hWwvLoUmQptZBYf4zfj6s

✅ Configuration complete - system ready for use!

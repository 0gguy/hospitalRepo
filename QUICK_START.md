# Quick Start Guide - Easy Cure App

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5173`

## First Time Setup

1. You'll see the **Onboarding Screen** on first visit
2. Click "Join Us" to go to **Registration**
3. Fill in the registration form:
   - Name, Age, Email (required)
   - Phone number (required, format: 01XXXXXXXXX)
   - District (select from dropdown)
   - Password (minimum 6 characters)
   - NID Number (optional, but required for Patient History feature)
4. After registration, you'll be automatically logged in
5. You'll land on the **Dashboard** with 5 feature cards

## Testing Features

### 1. Appointment System
- Click on "Digital Queue + Appointment System" card
- Search for doctors
- Click "Book Appointment" on any doctor
- Select date and time
- Confirm booking to get queue number

### 2. Rare Cases
- Click on "Rare Case Documentation" card
- Browse rare medical cases
- Click on any case to see detailed information

### 3. ICU Tracker
- Click on "ICU Availability Tracker" card
- Search hospitals by name or district
- View real-time ICU bed availability
- Availability updates every 5 seconds (simulated)

### 4. Blood System
- Click on "Blood Availability System" card
- Search blood banks
- Filter by blood type
- View available units

### 5. Patient History
- Click on "Digital Prescription + Patient History" card
- **Note**: Only accessible if you registered with NID number
- View prescriptions, test results, and visit history

## Language Toggle

- Click the globe icon (🌐) in the header to switch between Bangla and English
- Language preference is saved in localStorage

## Logout

- Click on your name in the header
- Select "Logout" from the dropdown menu

## Notes

- All data is currently mocked/simulated
- No backend API is connected yet
- Images are loaded from Unsplash (placeholder URLs)
- All form validations are client-side only

## Troubleshooting

### Port Already in Use
If port 5173 is busy, Vite will automatically use the next available port.

### Build Errors
Run `npm run build` to check for TypeScript errors.

### Clear Storage
To reset onboarding or clear saved data:
- Open browser DevTools (F12)
- Go to Application/Storage tab
- Clear Local Storage


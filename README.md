# Easy Cure - Healthcare Automation App

A modern, multilingual healthcare management application built for Bangladesh, featuring digital queue management, appointment booking, ICU availability tracking, blood bank system, and patient history management.

## Features

- 🌐 **Multilingual Support**: Bangla (default) and English
- 🎨 **Modern UI**: Clean, minimal design with white, sky-blue, and emerald-green color palette
- 📱 **Responsive Design**: Works seamlessly on all devices
- 🔐 **User Authentication**: Registration and login with form validation
- 📅 **Appointment System**: Book appointments with doctors and view real-time queue
- 📋 **Rare Case Documentation**: Browse and learn about rare medical cases
- 🏥 **ICU Tracker**: Real-time ICU bed availability across hospitals
- 🩸 **Blood Availability**: Check blood availability by type and location
- 📊 **Patient History**: Digital prescriptions, test results, and medical history (requires NID)

## Tech Stack

- **React 18** with TypeScript
- **TailwindCSS** for styling
- **React Router** for navigation
- **Zustand** for state management
- **i18next** for internationalization
- **Vite** as build tool
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "hospital repo"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # Basic UI components (Button, Input, Card, etc.)
│   └── Header.tsx    # Header component with language toggle
├── pages/            # Page components
│   ├── Onboarding.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── AppointmentSystem.tsx
│   ├── RareCases.tsx
│   ├── ICUTracker.tsx
│   ├── BloodSystem.tsx
│   └── PatientHistory.tsx
├── layouts/          # Layout components
│   └── Layout.tsx
├── store/            # Zustand stores
│   ├── authStore.ts
│   └── languageStore.ts
├── i18n/             # Internationalization
│   ├── config.ts
│   └── locales/
│       ├── bn.json
│       └── en.json
├── types/            # TypeScript type definitions
│   └── index.ts
├── utils/            # Utility functions
│   ├── bdDistricts.ts
│   └── cn.ts
├── App.tsx           # Main app component
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Features in Detail

### Onboarding
First-time users see an onboarding screen with information about the app. This is stored in localStorage and won't show again.

### Authentication
- Registration with validation (name, age, email, phone, district, password)
- Optional NID number (required for patient history feature)
- Login with phone/email and password

### Dashboard
Main hub showing 5 feature cards:
1. Digital Queue + Appointment System
2. Rare Case Documentation
3. ICU Availability Tracker
4. Blood Availability System
5. Digital Prescription + Patient History

### Appointment System
- Search doctors by name or specialization
- View doctor details, qualifications, and available dates
- Book appointments with date and time selection
- Real-time queue number assignment

### Rare Cases
- Browse documented rare medical cases
- View case details, treatment methods, and medical images
- Educational resource for medical professionals

### ICU Tracker
- Search hospitals by name or district
- View total and available ICU beds
- Real-time updates (simulated)
- Visual availability indicators

### Blood System
- Search blood banks by location
- Filter by blood type
- View available units and last update time
- Contact information for each bank

### Patient History
- Accessible only with NID registration
- View previous prescriptions with medicines and tests
- Test results from connected hospitals
- Visit history and diagnoses
- Timeline-based UI

## Language Support

The app supports two languages:
- **Bangla (বাংলা)**: Default language
- **English**: Secondary language

Users can toggle between languages using the globe icon in the header.

## Design Guidelines

- **Color Palette**: White, sky-blue (primary-500/600), and emerald-green
- **Typography**: Inter for English, Noto Sans Bengali for Bangla
- **Icons**: Lucide React icons
- **Images**: Placeholder images from Unsplash (royalty-free)
- **Animations**: Smooth transitions and simple fade/slide animations
- **No Emojis**: Clean, professional design

## State Management

- **Auth Store**: User authentication and profile data
- **Language Store**: Current language preference
- Both stores use Zustand with localStorage persistence

## Future Enhancements

- Backend API integration
- Real-time notifications
- Payment gateway integration
- Telemedicine features
- Advanced search and filtering
- Export/print functionality for prescriptions

## License

This project is created for educational/demonstration purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


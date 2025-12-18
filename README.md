# cUNIected - Club Connection App

A fully integrated React application that combines club browsing, detailed club information, event management, and newsletter features. This app was compiled from three team member contributions into one cohesive application.

## Features

- **Club List View**: Browse all available clubs with filtering and favoriting capabilities
- **Club Detail Pages**: View detailed information about specific clubs (currently featuring GCC)
- **Event Management**: View upcoming events with RSVP functionality
- **Newsletter/Articles**: Read past event recaps and announcements
- **Firebase Integration**: Ready to connect with Firebase Firestore for dynamic data
- **Responsive Mobile UI**: iPhone-frame styled interface for mobile-first experience

## Project Structure

```
cUNIected-app/
├── public/
│   ├── images/              # Event and GCC-related images
│   │   ├── GCClogo.jpg
│   │   ├── GiveThanks.JPG
│   │   ├── Mid-Aut1.JPEG
│   │   ├── Mid-Aut2.JPEG
│   │   └── PastEvent.JPG
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── BottomNav.js         # Bottom navigation bar
│   │   ├── ClubHomeScreen.js    # GCC club detail page
│   │   ├── ClubListScreen.js    # Main clubs browsing page
│   │   ├── EventScreen.js       # Event detail with RSVP
│   │   └── NewsletterScreen.js  # Article/newsletter view
│   ├── images/                  # Club logo images
│   │   ├── picnic.png
│   │   ├── gourmand.png
│   │   ├── gcc.png
│   │   ├── taal.png
│   │   ├── design.png
│   │   ├── lion.png
│   │   ├── image.png
│   │   └── image copy.png
│   ├── styles/
│   │   ├── App.css
│   │   ├── BottomNav.css
│   │   ├── ClubHomeScreen.css
│   │   ├── ClubListScreen.css
│   │   ├── EventScreen.css
│   │   └── NewsletterScreen.css
│   ├── App.js                   # Main app with navigation logic
│   ├── App.test.js
│   ├── firebase.js              # Firebase configuration
│   ├── index.css
│   ├── index.js
│   ├── reportWebVitals.js
│   └── setupTests.js
├── .gitignore
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Step 1: Install Dependencies

```bash
cd cUNIected-app
npm install
```

### Step 2: Configure Firebase (Optional but Recommended)

The app includes Firebase setup for potential backend integration. To configure:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Get your Firebase configuration
4. Update `src/firebase.js` with your credentials:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};
```

### Step 3: Run the Application

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## How to Use

### Navigation Flow

1. **Clubs List Screen** (Default): 
   - Browse all clubs
   - Click the star to favorite/unfavorite clubs
   - Click on GCC club card to view details

2. **Club Detail Screen** (GCC):
   - View club information
   - Browse past events in carousel
   - Click "Read More" on Mid-Autumn Festival to view newsletter
   - Click on upcoming event to view RSVP form

3. **Newsletter Screen**:
   - Read event recaps and articles
   - View event photos

4. **Event Screen**:
   - View event details
   - Fill out RSVP form with name and email

5. **Bottom Navigation**:
   - "Clubs" button - Return to clubs list
   - Home icon - Go to GCC club detail
   - "Events" button - Placeholder for future functionality

## Data Sources

This compiled app integrates work from three team members:

1. **Club List Interface** (`my-clubs-app`):
   - Club browsing with 8 clubs
   - Star/favorite functionality
   - Club cards with images and info

2. **Club Detail Screens** (`cp4/checkpoint4`):
   - GCC club detailed view
   - Event screens
   - Newsletter/article view
   - Bottom navigation

3. **Firebase Integration** (from screenshot):
   - Events collection structure
   - Ready for dynamic data loading

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

### `npm run eject`
**Note: this is a one-way operation. Once you eject, you can't go back!**

## Technologies Used

- **React** 19.2.3 - UI framework
- **Firebase** 12.6.0 - Backend/database (configured but not actively used)
- **lucide-react** 0.561.0 - Icon library
- **react-router-dom** 7.10.1 - Navigation (included but not actively used)
- **react-scripts** 5.0.1 - Build tooling

## Future Enhancements

- Connect Firebase to load clubs and events dynamically
- Implement actual RSVP form submission
- Add user authentication
- Expand bottom navigation functionality
- Add more club detail pages beyond GCC
- Implement search and filter for clubs
- Add calendar integration for events

## Notes

- All original data from the three sources has been preserved
- The app currently uses static data (club list, event details)
- Firebase is configured but requires your credentials to connect
- The app is fully functional as a static prototype
- Click on GCC club (id: 3) to navigate to detailed views

## Troubleshooting

**Issue**: Images not loading
- Make sure all images are properly copied to `src/images/` and `public/images/`
- Check image paths in component files

**Issue**: Firebase errors
- Update `src/firebase.js` with valid credentials or comment out Firebase imports if not using

**Issue**: npm install fails
- Try `npm install --legacy-peer-deps`
- Make sure Node.js version is compatible (v14+)

## License

This project was created for educational purposes.

---

**Compiled by**: GitHub Copilot
**Date**: December 16, 2025

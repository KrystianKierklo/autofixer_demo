# AutofixerDemoApp

> **Recruitment demo project** — built to showcase mobile development skills as part of a job application process.

---

## ⚠️ Intellectual Property Notice

This project was created solely for recruitment and evaluation purposes. All assets included in this repository — including but not limited to logos, icons, illustrations, brand names, and visual identity elements — are the exclusive property of their respective owners and are used here strictly for demonstration purposes within this recruitment process.

**These assets must not be reproduced, distributed, modified, used commercially, or repurposed in any context outside of this recruitment evaluation.** No licence — implicit or explicit — is granted to any third party for any other use.

---

## About the Project

AutofixerDemoApp is a mobile application prototype built with **React Native** and **Expo**, designed to demonstrate a modern approach to building consumer-facing automotive apps. The app presents a fictional car management experience, including:

- 🚗 **Multi-car garage** — browse and switch between cars using a swipeable carousel
- 📊 **Statistics dashboard** — per-car stats cards with urgency indicators (upcoming service, insurance expiry)
- 📈 **Charts panel** — a bottom-sheet-based data visualisation layer with three interactive charts (monthly mileage, fuel consumption trend, cost breakdown)
- 🌍 **Bilingual UI** — full Polish / English language switching at runtime
- 🎨 **Light / Dark theme** — theme toggling with persistent context
- 🤖 **Fixi assistant bubble** — an animated AI assistant prompt placed above the navigation bar

The project demonstrates a production-grade component architecture, clean separation of concerns, and attention to UX details — animations, haptic feedback, safe area handling — all within a codebase that is fully typed with TypeScript.

---

## Tech Stack

| Layer        | Technology                       |
| ------------ | -------------------------------- |
| Framework    | React Native 0.88 / Expo 58      |
| Language     | TypeScript 6 (strict mode)       |
| Navigation   | expo-router (file-based)         |
| Animations   | react-native-reanimated 4        |
| Charts       | react-native-gifted-charts       |
| Bottom sheet | @gorhom/bottom-sheet v5          |
| Localisation | react-i18next                    |
| Icons        | expo-symbols (SF Symbols)        |
| Images       | expo-image                       |
| Carousel     | react-native-reanimated-carousel |

---

## Project Structure

```
AutofixerDemoApp/
├── src/
│   ├── app/                    # expo-router entry points & layout
│   ├── assets/
│   │   ├── icons/              # App icons and illustrations
│   │   └── locales/            # i18n translation files (pl / en)
│   ├── components/             # Reusable UI components
│   │   ├── CarStatsSection/    # Stats grid with urgency indicators
│   │   ├── CarsCarousel/       # Swipeable car selector
│   │   ├── ChartsSheet/        # Bottom sheet with 3 charts
│   │   ├── FixiBubble/         # Animated AI assistant bubble
│   │   └── TopBar/             # App header
│   ├── constants/              # Design tokens (colours, sizes)
│   ├── context/                # ThemeContext, LanguageContext
│   ├── hooks/                  # Shared hooks (useTheme, useTranslation)
│   ├── types/                  # TypeScript type definitions
│   └── views/
│       └── HomeView/           # Main screen (Container / Render pattern)
│           └── Navbar/         # Navbar with tab registry
└── package.json
```

---

## Running on a Simulator / Emulator

### Prerequisites

Make sure the following are installed on your machine:

- **Node.js** ≥ 20
- **npm** or **yarn**
- **Expo CLI** — `npm install -g expo-cli` _(or use `npx expo` directly)_
- For **iOS**: Xcode ≥ 15 with an iPhone simulator configured
- For **Android**: Android Studio with an AVD (Android Virtual Device) set up and running

### 1. Install dependencies

```bash
cd AutofixerDemoApp
npm install
```

### 2. Start the development server

```bash
npx expo start
```

### 3. Open in a simulator

After the Metro bundler starts, press:

- **`i`** — open in iOS Simulator _(macOS only, requires Xcode)_
- **`a`** — open in Android Emulator _(requires Android Studio AVD running)_

Alternatively, scan the QR code with the **Expo Go** app on a physical device.

### iOS Simulator (recommended for this project)

```bash
npx expo run:ios
```

> The app uses **expo-symbols** (SF Symbols) for icons, which are only available on iOS/macOS. On Android, icon fallbacks are used automatically — the UI remains functional but may differ visually.

### Android Emulator

```bash
# Start your AVD from Android Studio first, then:
npx expo run:android
```

### Troubleshooting

| Issue                       | Solution                                                                     |
| --------------------------- | ---------------------------------------------------------------------------- |
| `pod install` fails         | Run `cd ios && pod install` manually, ensure CocoaPods is installed          |
| Metro bundler cache issue   | Run `npx expo start --clear`                                                 |
| Reanimated crash on Android | Ensure `react-native-reanimated` plugin is listed first in `babel.config.js` |
| Simulator not detected      | Open Xcode → Platforms → install iOS Simulator runtime                       |

---

## Localisation

The app supports **Polish** (default) and **English**. Language can be switched at runtime via the globe icon in the navigation bar. Translation files live in:

```
src/assets/locales/
├── pl/
│   ├── common.json
│   └── navbar.json
└── en/
    ├── common.json
    └── navbar.json
```

---

_Built with ❤️ as a recruitment demo. Not intended for production use or commercial distribution._

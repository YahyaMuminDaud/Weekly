# weekly.

A minimalist weekly consistency app built with **Expo SDK 54**.

## Requirements
- Node.js v18+
- [Expo Go](https://expo.dev/go) on your phone (supports SDK 54)

## Setup

```bash
# 1. Unzip, then enter the folder
cd weekly

# 2. Install dependencies
npm install

# 3. Start the dev server
npx expo start
```

Scan the QR code with:
- **iOS** → Camera app
- **Android** → Expo Go app

---

## SDK 54 Notes
- **React Native 0.81** · **React 19.1**
- New Architecture enabled (`newArchEnabled: true` in app.json)
- `SafeAreaView` from core RN is deprecated in SDK 54 — replaced with `paddingTop` insets
- `@react-native-async-storage/async-storage` upgraded to `2.2.0`

---

## How it works

1. **Setup** — Add up to 7 tasks, then lock them in. No editing after locking.
2. **Active** — Tasks reveal one at a time. Complete each with "I DID THIS ✓". No skipping.
3. **Complete** — Finish all tasks = week complete + streak grows.
4. **Reset** — Auto-resets every Sunday. Miss the week = streak burns out.

## Streak & Flame
- Flame grows visually with consecutive completed weeks
- Week 5+ unlocks 30 randomized motivational messages
- Missing a week zeros the streak

## Dev Panel
Tap **DEV** in the header to test streaks without waiting a real week.

---

## Project Structure
```
weekly/
├── App.js                        ← Entry point, state, AsyncStorage
├── app.json                      ← Expo SDK 54 config
├── package.json
├── babel.config.js
└── src/
    ├── utils/
    │   └── constants.js          ← State defaults, messages, helpers
    └── components/
        ├── FlameIcon.js          ← Animated SVG flame (react-native-svg)
        ├── ProgressDots.js       ← Animated task progress dots
        ├── SetupScreen.js        ← Task input + lock phase
        ├── ActiveScreen.js       ← Active task phase + haptics
        ├── CompleteScreen.js     ← Week complete celebration
        └── DevPanel.js           ← Streak testing panel
```

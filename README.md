# TaskFlow — Production-Ready React Native Task Manager

TaskFlow is a premium, production-quality React Native + TypeScript Task Management application built from scratch. It features strict type safety, local persistence via AsyncStorage, dynamic dashboards, filter/search/sort tools, detailed productivity analytics, and custom progress components.

---

## 🎨 Visual Identity & Styling
The application strictly mirrors the design layout, margins, typography, and color schemes outlined in the UI design specification:

*   **Primary Green (`#3B6D11`)**: Applied to call-to-action buttons, the Floating Action Button (FAB), active tab bar items, active segmented priorities, and completion checkmarks.
*   **Secondary Charcoal (`#1A1A18`)**: Applied to page headings, submit buttons, primary input texts, and dark badge controls.
*   **Tertiary Grape (`#9A407B`)**: Applied to high-priority accent distributions, special icons, and active stats indicators.
*   **Neutral Off-white Canvas (`#F7F7F6`)**: Utilized as the primary background color for screens to present a clean, high-contrast user interface.
*   **Status & Priority badging**:
    *   **High Priority**: Coral/Red (`#C0392B`) text on a pastel pink (`#FFF0F0`) background.
    *   **Medium Priority**: Orange/Brown (`#B9770E`) text on a pastel yellow (`#FEF5E7`) background.
    *   **Low Priority**: Forest Green (`#3B6D11`) text on a pastel green (`#E0FFC6`) background.

---

## 📂 Project Architecture
The codebase adheres to a modular, decoupled architecture where presentation layers are separated from business logic hooks:

```text
src/
├── components/          # Reusable atomic UI elements
│   ├── Button.tsx       # Standard action buttons supporting loading, outline, and icons
│   ├── Input.tsx        # Form inputs with inline validation, active highlight, and password toggles
│   ├── TaskCard.tsx     # Custom task item with inline status check, priority badge, and long-press delete
│   └── PriorityBadge.tsx# Color-coded badges mapping Low, Medium, and High states
├── hooks/               # Composable business logic hooks
│   ├── useAuth.tsx      # AuthState Context & actions (simulated latency + validation)
│   ├── useTasks.tsx     # TasksState Context & CRUD tasks actions (persisted to storage)
│   ├── useFilters.ts    # Memoized search query, status, priority, and date-sorting filters
│   └── useStats.ts      # Calculated counts, percentages, and weekday distribution arrays
├── navigation/          # React Navigation setup
│   └── index.tsx        # Conditional root switcher and Bottom-Tab configurations
├── storage/             # Native storage layers
│   └── index.ts         # AsyncStorage wrapper with strict TypeScript models
├── types/               # Type and interface definitions
│   ├── index.ts         # Shared TypeScript interfaces for Task, AuthState, and Stats metrics
│   └── navigation.ts    # React Navigation Stack and Tab parameters typing
└── utils/               # Styling design tokens
    └── theme.ts         # Colors, typography, spacing ratios, and shadow presets
```

---

## ⚙️ Setup & Installation

Follow these steps to set up the project on your local machine:

### 1. Prerequisites
Ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/en/) (v18.0.0 or higher recommended)
*   [npm](https://www.npmjs.com/) (v9.0.0 or higher) or [yarn](https://yarnpkg.com/)
*   [Expo Go](https://expo.dev/client) app installed on your physical mobile device (Android or iOS) to preview live.

### 2. Install Project Dependencies
Clone the repository and run the install commands in the project root:
```bash
# Navigate to the task management directory
cd task-management-app

# Install dependencies
npm install
```

### 3. Run the Development Server
Launch the Expo development server:
```bash
npm run start
```
This command starts the Metro bundler and displays a QR code in your terminal.

---

## 📱 Running on Devices / Simulators

### Option A: Physical Devices (via Expo Go)
1. Open the camera app on your iOS device or the QR reader on your Android device and scan the terminal QR code.
2. Follow the prompt to open the **Expo Go** application.
3. The app will build and run instantly on your phone.

### Option B: Android Emulator
1. Open Android Studio and launch a virtual device (AVD).
2. Run the start command:
   ```bash
   npm run android
   ```
3. The Metro bundler will automatically install and open the application on your running emulator.

### Option C: iOS Simulator
1. Ensure Xcode is installed and the command-line tools are configured.
2. Run the start command:
   ```bash
   npm run ios
   ```
3. The app will launch in your configured Simulator environment.

---

## 🔬 Type Safety Verification
Verify that the TypeScript configuration runs cleanly without any warnings:
```bash
npx tsc --noEmit
```
This codebase is fully type-checked with strict options enabled.

---

## 📝 Key Assumptions & Notes
*   **Authentication Validation**: Real-time validation is performed inline on inputs. Valid email formats (checked via regex) and passwords (minimum 6 characters) are required. Login triggers a simulated 500ms API network delay before writing authorization flags to `AsyncStorage`.
*   **Task Validation**: Form inputs require the task title to be strictly **greater than 5 characters** (minimum 6 characters) before saving is allowed. An asterisk (`*`) denotes required fields.
*   **Dashboard List Scaling**: Scalability for large list sizes is handled via React Native's virtualized `<FlatList>` component to optimize render memory and garbage collection.
*   **Data Pre-Seeding**: To guarantee a visually complete first impression, the app checks if `AsyncStorage` is empty on startup. If no tasks are present, it pre-seeds the reference tasks matching the UI screenshots.

# eLoan Mobile (scaffold)

This folder is an Expo React Native scaffold that mirrors the web frontend structure from `eloan-app-frontend`.

It contains placeholder screens and components for every major page and admin area from the web app. Each file is a minimal, runnable React Native version that you can expand to match the original web UI.

Quick start (macOS):

```bash
# from workspace root
cd eloan-app-mobile
npm install
npm run start
```

Notes
- API base URL is configured in `src/api.js`. Default is set to `http://10.0.2.2:4000/api` (Android emulator). Use `http://localhost:4000/api` for iOS simulator or set your host IP for physical devices.
- Tokens are stored with `@react-native-async-storage/async-storage`.
- Navigation: `src/navigation/AppNavigator.jsx` uses an auth-aware stack. Users are routed to either the user stack or admin stack depending on `user.role` returned by `/users/me`.
- Backend: `eloan-app-backend/index.js` now reads an optional `CORS_ORIGIN` env var to permit mobile access during development.

Files converted / placeholders (high-level)
- `src/screens/` — screens for user flows: `Landing`, `Login`, `Register`, `LoanList`, `MyLoans`, `EMICalculator`, `Profile`, `Support`, `TicketDetail`.
- `src/screens/admin/` — admin screens: `Dashboard`, `ManageLoans`, `AddLoan`, `EditLoan`, `ManageApplications`, `ManageSupport`, `SupportTicketDetail`, `ManageUsers`, `ManageAdmins`, `Settings`.
- `src/components/` and subfolders — placeholders and small forms: login/register components, loan application modal placeholder, admin row/detail placeholders, user forms (change password, update profile, repayment schedule).
- `src/api.js` — axios instance with AsyncStorage interceptor.
- `src/context/AuthContext.jsx` — basic auth provider (fetches `/users/me`, signIn/signOut).
- `App.js` — entry wiring provider + navigator.

How to adapt web components
- Replace web CSS/Tailwind with React Native `StyleSheet` or use a Tailwind-for-RN library. Current placeholders use `StyleSheet`.
- Replace HTML elements with RN equivalents (View/Text/TextInput/FlatList/Modal).

Next steps (suggested)
1. Run the backend and Expo; sign in on mobile and verify `/users/me` is compatible.
2. Iterate feature-by-feature: pick a screen (for example `LoanList`) and port UI details from the web component into the corresponding RN screen.
3. For file uploads or device-specific features, add Expo modules (DocumentPicker, ImagePicker) and update backend endpoints if necessary.

If you want, I can now:
- Run the backend and start Expo here and report logs and smoke-test API calls.
- Continue converting UI details for every screen (I can do that in batches).


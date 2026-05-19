# Aura Quest Project Documentation

This project is a scalable mobile application built with **React Native (Expo)**, **NativeWind (Tailwind CSS)**, and **TypeScript**, paired with a **Node.js/Express** backend.

## 🏗️ Architecture Overview

The project uses a **Modular/Feature-based** architecture for the frontend and a **Layered (Controller-Service)** architecture for the backend. This ensures scalability, maintainability, and clear separation of concerns.

### 📱 Frontend (src/)

Located in the root `src/` directory, the frontend is organized by function and domain:

- **`@/api`**: External API client configurations (e.g., Axios instances).
- **`@/assets`**: Static assets like images, fonts, and icons.
- **`@/components`**: Shared, atomic UI components (Buttons, Inputs, Cards).
- **`@/features`**: The core of the app. Domain-driven modules (e.g., `home`, `auth`, `profile`). Each feature can have its own `screens/`, `components/`, and `hooks/`.
- **`@/hooks`**: Globally reusable React hooks.
- **`@/navigation`**: Navigation configuration and route definitions.
- **`@/services`**: Logic for interacting with external systems (e.g., AsyncStorage, Analytics).
- **`@/store`**: Global state management (e.g., Zustand or Redux).
- **`@/styles`**: Global CSS and Tailwind configurations.
- **`@/types`**: Global TypeScript interfaces and types.
- **`@/utils`**: Pure utility functions and formatters.

### 🖥️ Backend (backend/)

A dedicated Node.js environment using TypeScript, Prisma ORM, and Supabase:

- **`prisma/`**: Database schema and migrations.
- **`src/config/`**: Configuration for Prisma, Passport (Google Auth), and other services.
- **`src/controllers/`**: Handles incoming HTTP requests and sends responses.
- **`src/middleware/`**: Authentication and validation middlewares.
- **`src/services/`**: Core business logic and database interactions.
- **`src/models/`**: (Optional with Prisma) TypeScript types/interfaces.
- **`src/routes/`**: API Route definitions.

---

## 🔐 Authentication & Database

### Database (Supabase + Prisma 7)
- **ORM**: Prisma 7 is used for type-safe database queries.
- **Provider**: Supabase (PostgreSQL) is the cloud database provider.
- **Connection**: In Prisma 7, connection URLs are moved to `prisma.config.ts`. The backend uses `@prisma/adapter-pg` for direct database connections.
- **Setup**:
    1.  Ensure `DATABASE_URL` and `DIRECT_URL` are in `backend/.env`.
    2.  `prisma.config.ts` handles CLI and migration connections.
    3.  `PrismaClient` is instantiated with a `Pool` from `pg` and the `PrismaPg` adapter.

### Google OAuth
- **Strategy**: Native Google Sign-In on mobile, verified via backend.
- **Flow**: User logs in via Google -> App sends `idToken` to Backend -> Backend verifies token using `google-auth-library` -> Backend verifies/creates user in Supabase -> Backend issues a JWT for the mobile app.

---

## 🔧 Troubleshooting & Known Fixes

### 1. Android Build: Missing Async Storage Dependency
A known issue exists with `@react-native-async-storage/async-storage` (v3.0.3) where it fails to resolve its native dependency `storage-android:1.0.0` automatically.
- **Fix**: The `android/build.gradle` file was patched to include the local Maven repository path within `node_modules`.

### 2. Environment Variables (Expo)
All frontend environment variables must be prefixed with `EXPO_PUBLIC_` to be accessible in the Expo application.
- **Required**: `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` in root `.env`.

### 3. Google Sign-In: DEVELOPER_ERROR
This error typically occurs if the SHA-1 fingerprint of your debug keystore is not registered in the Google Cloud Console.
- **Fix**: Obtain your SHA-1 (e.g., via `keytool`) and add it to an **Android** credential in the Google Cloud Console.

---

## 🛠️ Setup Manual: Supabase & Google Console Configuration

Before running the application, you must complete the following external service configurations.

### 1. Supabase (Database)
1.  **Create Project**: Go to [Supabase](https://supabase.com/) and create a new project.
2.  **Environment Variables**: In `backend/.env`, set the following based on your project settings:
    -   `DATABASE_URL`: Found in **Settings > Database > Connection String > URI**.
    -   `DIRECT_URL`: Found in the same place.
3.  **Migrations**: Run `npx prisma migrate dev` in the `backend/` folder to sync the schema.

### 2. Google Cloud Console (OAuth)
1.  **Project**: Create a project in the [Google Cloud Console](https://console.cloud.google.com/).
2.  **OAuth Consent Screen**: Configure it as "External" and add `email` and `profile` scopes.
3.  **Web Client ID** (REQUIRED for Backend & Verification): 
    - Create a "Web application" credential.
    - Set `GOOGLE_CLIENT_ID` in `backend/.env`.
    - Set `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` in your root `.env` (Frontend).
4.  **Android Client ID** (REQUIRED for Mobile):
    - Create an "Android" credential.
    - Use your package name (`com.kaiobrunobm.auraquest`) and your debug SHA-1 fingerprint.

### 3. Frontend Environment Variables
Create a `.env` file in the root of the project:
```env
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID="your-web-client-id.apps.googleusercontent.com"
```

---

## 🚀 How to Run

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev`

### Mobile
1. `npm install`
2. `ANDROID_HOME=$HOME/Android/Sdk npx expo run:android`

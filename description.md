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

### Database (Supabase + Prisma)
- **ORM**: Prisma is used for type-safe database queries.
- **Provider**: Supabase (PostgreSQL) is the cloud database provider.
- **Connection**: Configured with connection pooling (using `DATABASE_URL` and `DIRECT_URL` for migrations).

### Google OAuth
- **Strategy**: Passport.js with `passport-google-oauth20`.
- **Flow**: User logs in via Google -> Backend verifies/creates user in Supabase -> Backend issues a JWT for the mobile app.

---

## 🛠️ Environment Variables (.env)

The following variables are required in `backend/.env`:

- `DATABASE_URL`: Supabase connection string (with pooling).
- `DIRECT_URL`: Supabase direct connection string (for migrations).
- `GOOGLE_CLIENT_ID`: From Google Cloud Console.
- `GOOGLE_CLIENT_SECRET`: From Google Cloud Console.
- `GOOGLE_CALLBACK_URL`: Typically `http://localhost:3000/auth/google/callback`.
- `JWT_SECRET`: A random string for signing tokens.

### 1. Path Aliases (`@/*`)
To avoid "import hell" (e.g., `../../../components`), we configured path aliases.
- **Files changed**: `tsconfig.json`, `babel.config.js`.
- **Usage**: `import { HomeScreen } from '@/features/home/screens/HomeScreen';`

### 2. Tailwind CSS (NativeWind)
Updated the content detection to include the new modular directory structure.
- **Files changed**: `tailwind.config.js`, `metro.config.js`.
- **Update**: Now monitors `./src/**/*.{js,ts,tsx}` for styling classes.

### 3. Entry Point Refactoring
`App.tsx` has been simplified to serve as the root provider and entry point, delegating screen rendering to the `@/features` directory.

### 4. Style Organization
Moved `global.css` to `src/styles/global.css` and updated `metro.config.js` to ensure NativeWind correctly processes the main stylesheet from its new location.

---

## 🚀 How to Run

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev`

### Mobile
1. `npm install`
2. `npx expo start`

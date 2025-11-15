# Paws & Preferences - Cat Swiping App

## Overview

Paws & Preferences is a Tinder-style cat swiping application that allows users to swipe through adorable cat photos. The app presents 15 random cat images per session, enabling users to "like" or "pass" on each cat through intuitive swipe gestures or button interactions. After completing all 15 swipes, users see a summary of their liked cats.

The application follows a playful, image-first design philosophy with smooth physics-based animations and minimal UI chrome, letting the cat photos take center stage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**UI Framework**: Implements shadcn/ui component library (New York style) built on top of Radix UI primitives. This provides accessible, customizable components with consistent styling through Tailwind CSS variables.

**Styling Approach**: 
- Tailwind CSS with custom configuration for design tokens
- CSS variables for theming (HSL color space for easy manipulation)
- Poppins font family from Google Fonts for friendly, modern typography
- Mobile-first responsive design with max-width constraints (480px on desktop)

**State Management**: 
- TanStack Query (React Query) for server state management and API data fetching
- Local React state (useState) for UI interactions like current swipe index and liked cats array
- No global state management library needed due to simple data flow

**Animation Library**: Framer Motion for gesture-based interactions (drag, swipe) and physics-based card animations. Provides smooth exit animations and rotation transforms based on drag distance.

**Routing**: Wouter for lightweight client-side routing (simpler alternative to React Router).

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript support via tsx for development.

**API Design**: RESTful JSON API with a single endpoint `/api/cats` that returns an array of 15 cat objects. Each cat object contains:
- Unique ID (generated with timestamp and random string)
- Image URL (fetched from cataas.com external API)
- Liked status (boolean, defaults to false)

**Data Storage**: Currently uses in-memory storage (MemStorage class) for user data. The storage interface (IStorage) is designed for future database integration, with methods for user CRUD operations.

**Session Management**: Infrastructure exists for connect-pg-simple session store (PostgreSQL), though not actively used in current implementation.

### Database Schema

**ORM**: Drizzle ORM configured for PostgreSQL dialect with schema-first approach.

**Schema Location**: `shared/schema.ts` contains Zod schemas for type validation:
- `catSchema`: Validates cat objects with id, imageUrl, and optional liked boolean
- `catResponseSchema`: Validates API response containing array of cats
- User schema exists but is not actively used for cat swiping functionality

**Migration System**: Drizzle Kit configured to output migrations to `./migrations` directory, controlled via `db:push` npm script.

### Design System

**Component Structure**: Follows atomic design principles with reusable UI components in `client/src/components/ui/`. All components support:
- Consistent border radius tokens (lg: 9px, md: 6px, sm: 3px)
- Elevation system through custom Tailwind classes (hover-elevate, active-elevate-2)
- Variant-based styling via class-variance-authority

**Spacing System**: Tailwind spacing units of 2, 4, 6, 8 for consistent layout rhythm.

**Color System**: HSL-based color tokens with semantic naming (primary, secondary, destructive, muted, accent) supporting both light and dark modes through CSS variables.

## External Dependencies

### Third-Party APIs

**Cat as a Service (cataas.com)**: External API providing random cat images. Images are fetched with unique timestamps to ensure variety and prevent caching issues. No API key required.

### Database Services

**Neon Database**: PostgreSQL database service (@neondatabase/serverless) configured but not actively storing cat swipe data in current implementation. Connection string expected via `DATABASE_URL` environment variable.

### UI Libraries

**Radix UI**: Headless accessible component primitives for complex UI patterns (dialogs, dropdowns, tooltips, etc.). Provides keyboard navigation, focus management, and ARIA attributes out of the box.

**shadcn/ui**: Pre-styled component layer on top of Radix UI, using Tailwind CSS. Components are copied into the project (not installed as npm dependency) for full customization control.

### Development Tools

**Replit Plugins**: 
- `vite-plugin-runtime-error-modal`: Displays runtime errors in development overlay
- `vite-plugin-cartographer`: Provides code navigation features
- `vite-plugin-dev-banner`: Shows development environment banner

These plugins only load in development mode when running on Replit platform.

### Key NPM Packages

- **Validation**: Zod for runtime type validation and schema definition
- **Forms**: React Hook Form with @hookform/resolvers for form state management
- **Date Handling**: date-fns for date manipulation and formatting
- **Utility**: clsx and tailwind-merge (via cn utility) for conditional className composition
- **Icons**: Lucide React for consistent icon set
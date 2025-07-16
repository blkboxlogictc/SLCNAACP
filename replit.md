# replit.md

## Overview

This is a React-based website for the NAACP Saint Lucie County Branch, designed as a mobile-responsive civil rights organization website. The application features a modern single-page design with multiple sections including hero, about, membership, events, youth council, contact, and donation components. The project uses a full-stack architecture with React frontend, Express backend, and PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Library**: Radix UI components with Tailwind CSS for styling
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with TypeScript support

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless)
- **API Design**: RESTful API endpoints with Express routes
- **Validation**: Zod schemas for runtime type validation

### Design System
- **Component Library**: Shadcn/ui (Radix UI + Tailwind CSS)
- **Styling**: Tailwind CSS with custom NAACP brand colors
- **Typography**: Inter font family
- **Theme**: Light mode with NAACP brand colors (navy blue and gold)

## Key Components

### Frontend Components
1. **Layout Components**:
   - `Navbar`: Sticky navigation with smooth scrolling
   - `Hero`: Full-screen hero section with call-to-action buttons
   - `Footer`: Organization info, contact details, and social links

2. **Content Sections**:
   - `About`: Mission, focus areas, and organizational information
   - `Membership`: Benefits, pricing, and signup forms
   - `Events`: Event cards with RSVP functionality
   - `YouthCouncil`: Youth programs and engagement opportunities
   - `Contact`: Contact form with validation
   - `Donate`: Donation interface with amount selection

3. **UI Components**:
   - `EventCard`: Reusable component for displaying events
   - Form components with validation and error handling
   - Toast notifications for user feedback

### Backend Components
1. **API Routes** (`server/routes.ts`):
   - `POST /api/contact`: Contact form submission
   - `GET /api/contact`: Retrieve contact submissions (admin)

2. **Data Storage** (`server/storage.ts`):
   - In-memory storage implementation for development
   - Interface-based design for easy database switching

3. **Database Schema** (`shared/schema.ts`):
   - Users table for potential authentication
   - Contact submissions table for form data

## Data Flow

### Contact Form Submission
1. User fills out contact form in frontend
2. Form data validated using Zod schema
3. POST request sent to `/api/contact` endpoint
4. Backend validates data and stores in database
5. Success/error response sent back to frontend
6. Toast notification displays result to user

### Event Management
- Static event data rendered in cards
- RSVP buttons trigger toast notifications
- Future enhancement: database-backed event management

### Navigation
- Smooth scrolling navigation between sections
- Mobile-responsive hamburger menu
- Fixed header with scroll-aware styling

## External Dependencies

### Frontend Dependencies
- **UI/Styling**: `@radix-ui/*`, `tailwindcss`, `class-variance-authority`
- **State Management**: `@tanstack/react-query`
- **Forms**: `react-hook-form`, `@hookform/resolvers`
- **Validation**: `zod`, `drizzle-zod`
- **Routing**: `wouter`
- **Utilities**: `clsx`, `date-fns`, `lucide-react`

### Backend Dependencies
- **Database**: `drizzle-orm`, `@neondatabase/serverless`
- **Validation**: `zod`
- **Development**: `tsx`, `esbuild`

### Development Tools
- **TypeScript**: Full type safety across frontend and backend
- **Vite**: Fast development server and build tool
- **ESBuild**: Backend bundling for production
- **PostCSS**: CSS processing with Tailwind

## Deployment Strategy

### Development Environment
- **Frontend**: Vite dev server with HMR
- **Backend**: Node.js with tsx for TypeScript execution
- **Database**: Neon serverless PostgreSQL
- **Environment**: Replit-optimized with cartographer plugin

### Production Build
1. **Frontend**: Vite builds static assets to `dist/public`
2. **Backend**: ESBuild bundles server code to `dist/index.js`
3. **Database**: Drizzle migrations applied via `db:push` script
4. **Deployment**: Single Node.js process serving both API and static files

### Configuration
- Environment variables for database connection
- Separate build and start commands for production
- Static file serving integrated with Express
- CORS and middleware configured for full-stack operation

### Mobile Responsiveness
- Tailwind CSS responsive design patterns
- Mobile-first approach with progressive enhancement
- Touch-friendly navigation and interactions
- Optimized images and performance considerations
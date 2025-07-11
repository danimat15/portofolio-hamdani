# Portfolio Website - Data Science & Full Stack Development

## Overview

This is a modern, responsive portfolio website built for a Data Science and Full Stack Developer. The application showcases a professional presence with sections for about, skills, projects, and contact information. It's built using React with TypeScript on the frontend and Express.js on the backend, featuring a clean, tech-focused design with smooth animations and a contact form functionality.

### Recent Changes (January 2025)
- Added Business page showcasing professional services including Data Analytics Consulting, Custom Web Development, and Machine Learning Solutions
- Added YouTube page featuring 3 educational channels: Data Science Tutorials, Full Stack Development, and Tech Career Journey
- Updated navigation system with dynamic routing using wouter for seamless page transitions
- Added direct links to business and YouTube pages from homepage hero section

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI components through shadcn/ui for accessible, customizable components
- **State Management**: React Query (@tanstack/react-query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: Built-in session handling with connect-pg-simple
- **API**: RESTful API endpoints for contact form submission

### Development Setup
- **Hot Module Replacement**: Vite dev server with React Fast Refresh
- **TypeScript**: Strict mode enabled with modern ES modules
- **Path Aliases**: Configured for clean imports (@/, @shared/)
- **Development Tools**: Runtime error overlay and Replit-specific tooling

## Key Components

### UI Components
- Complete shadcn/ui component library including forms, dialogs, toast notifications, and navigation
- Custom hero section with animated elements and tech-themed design
- Responsive navigation with mobile hamburger menu
- Project showcase with filtering capabilities
- Skills section with visual progress indicators
- Contact form with validation and submission handling

### Backend Services
- **Storage Layer**: Abstracted storage interface with in-memory implementation (ready for database migration)
- **Contact Management**: API endpoints for contact form submission and retrieval
- **User Management**: Basic user schema and operations (prepared for authentication)

### Data Models
- **Users**: Basic user structure with username/password
- **Contacts**: Contact form submissions with name, email, subject, message, and timestamps
- **Validation**: Zod schemas for type-safe data validation

## Data Flow

1. **Frontend to Backend**: Contact form submissions are validated client-side with React Hook Form and Zod, then sent to Express API
2. **Backend Processing**: Express routes handle form validation, create contact records, and return responses
3. **Database Operations**: Drizzle ORM manages database interactions with PostgreSQL
4. **State Management**: React Query handles API calls, caching, and error states
5. **UI Updates**: Toast notifications provide user feedback on form submissions

## External Dependencies

### Core Dependencies
- **Database**: Neon Database (serverless PostgreSQL)
- **UI Framework**: Radix UI primitives for accessible components
- **Validation**: Zod for schema validation
- **Date Handling**: date-fns for date manipulation
- **Icons**: Font Awesome for icons, Lucide React for UI icons

### Development Dependencies
- **Build Tools**: Vite, esbuild for production builds
- **TypeScript**: Full type safety across the application
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with autoprefixer

## Deployment Strategy

### Production Build
- **Frontend**: Vite builds optimized static assets to `dist/public`
- **Backend**: esbuild bundles Express server to `dist/index.js`
- **Database**: Drizzle migrations handle schema changes
- **Environment**: Production mode with NODE_ENV=production

### Development Environment
- **Dev Server**: Vite development server with HMR
- **API Server**: Express server running on development mode
- **Database**: Development database with push schema updates
- **Replit Integration**: Banner and development tooling for Replit environment

### Key Features
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Performance**: Optimized builds with code splitting and lazy loading
- **Accessibility**: ARIA-compliant components and keyboard navigation
- **SEO**: Meta tags and semantic HTML structure
- **Type Safety**: End-to-end TypeScript coverage
- **Error Handling**: Comprehensive error boundaries and validation
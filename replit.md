# Portfolio Website - Wanderson Almeida

## Overview

A sophisticated dark-mode portfolio website for Wanderson Almeida, showcasing professional software engineering expertise. Built as a full-stack application with modern React frontend and Express backend, featuring 3D interactive backgrounds, smooth animations, and a comprehensive contact management system. The site demonstrates advanced web development skills through its clean architecture, responsive design, and polished user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with custom CSS variables for consistent theming
- **UI Components**: Radix UI primitives with shadcn/ui component system for accessibility and consistency
- **Routing**: Wouter for lightweight client-side navigation
- **State Management**: TanStack Query for server state and caching
- **Animations**: Custom CSS animations with scroll reveal functionality
- **3D Graphics**: Three.js integration for interactive background effects

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript for end-to-end type safety
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Validation**: Zod for runtime type checking and API validation
- **Session Management**: In-memory storage with fallback options
- **Email Service**: SendGrid integration with graceful fallback for notifications

### Design System
- **Theme**: Fixed dark mode with carefully crafted color palette (#0D0D0D background, #FFFFFF primary text)
- **Typography**: Inter font family with custom CSS variables for consistent text hierarchy
- **Color Scheme**: Primary blue (#3B82F6), accent purple, with semantic color tokens
- **Responsive Design**: Mobile-first approach with breakpoints at 768px, 1024px, and 1440px+
- **Component Library**: Comprehensive UI component system based on Radix primitives

### Development Workflow
- **Build System**: Vite for fast development and optimized production builds
- **Code Quality**: ESBuild for server bundling and TypeScript compilation
- **Hot Reload**: Vite HMR with development middleware integration
- **Path Mapping**: Absolute imports with @ aliases for clean import statements

### Data Layer
- **ORM**: Drizzle with PostgreSQL for robust data persistence
- **Schema**: Shared TypeScript schemas between client and server
- **Validation**: Runtime validation with Zod schemas for API endpoints
- **Migrations**: Drizzle Kit for database schema management

### Performance Optimizations
- **Asset Loading**: Optimized font loading with preconnect hints
- **Code Splitting**: Automatic code splitting through Vite
- **Caching**: TanStack Query for intelligent data caching
- **Bundle Optimization**: Tree shaking and minification for production builds

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, TanStack Query for frontend state management
- **Express**: Web server framework with TypeScript support
- **Wouter**: Lightweight routing solution for React

### Database & ORM
- **PostgreSQL**: Primary database with Neon serverless hosting support
- **Drizzle ORM**: Type-safe database operations with automated migrations
- **Drizzle Kit**: Database schema management and migration tools

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Lucide React**: Modern icon library with consistent design language
- **Class Variance Authority**: Type-safe component variant management

### Email & Communication
- **SendGrid**: Email service provider for contact form notifications
- **Connect-pg-simple**: PostgreSQL session store for user sessions

### Development Tools
- **TypeScript**: Static type checking across the entire stack
- **Vite**: Fast build tool with hot module replacement
- **ESBuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility

### Animation & Graphics
- **Three.js**: 3D graphics library for interactive background effects
- **GSAP**: High-performance animation library (referenced in components)
- **CSS Animations**: Custom animations for scroll reveals and micro-interactions

### Form Handling
- **React Hook Form**: Performant form library with minimal re-renders
- **Hookform Resolvers**: Integration layer for validation libraries
- **Zod**: Schema validation for forms and API endpoints
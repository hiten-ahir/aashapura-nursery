# Overview

Ashapura Nursery is a full-stack web application for a plant nursery business located in Mandvi, Kutch, Gujarat. The application serves as a digital storefront showcasing their plant collection with features for browsing plants by category, viewing plant details, and contacting the business via WhatsApp integration. The site emphasizes the nursery's 15+ years of expertise and "Har Ghar Hariyali" (greenery in every home) mission.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with **React** and **TypeScript** using **Vite** as the build tool. It follows a component-based architecture with:

- **Styling**: Tailwind CSS with custom CSS variables for theming, including nature-inspired colors (forest green, lime green, golden)
- **UI Components**: shadcn/ui component library built on Radix UI primitives for consistent, accessible design
- **State Management**: TanStack Query (React Query) for server state management and API data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Fonts**: Google Fonts integration (Poppins, Open Sans, Dancing Script) for typography variety

## Backend Architecture
The backend uses **Express.js** with **TypeScript** implementing a RESTful API structure:

- **Server Framework**: Express.js with middleware for JSON parsing, request logging, and error handling
- **API Routes**: RESTful endpoints for plant operations (CRUD operations, search, filtering by category)
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) as default
- **Development Setup**: Vite integration for hot module replacement in development

## Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM with type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **ORM**: Drizzle ORM for type-safe database queries and schema definitions
- **Fallback Storage**: In-memory storage implementation for development/testing environments

## Database Schema Design
- **Plants Table**: Comprehensive plant data including common/botanical/Gujarati names, tags array for categorization, images array, descriptions, care instructions, and availability status
- **Users Table**: Basic user authentication structure with username/password fields
- **Flexible Tagging**: Array-based tagging system for multiple plant categories (flowering, foliage, fruit, medicinal, etc.)

## External Dependencies

### Core Technologies
- **Neon Database**: PostgreSQL hosting service for production database
- **Drizzle ORM**: Type-safe database toolkit and ORM
- **TanStack Query**: Server state management and data fetching
- **Tailwind CSS**: Utility-first CSS framework

### UI and Component Libraries
- **Radix UI**: Headless UI component primitives for accessibility
- **shadcn/ui**: Pre-built component library based on Radix UI
- **Lucide React**: Icon library for consistent iconography
- **Font Awesome**: Additional icons for social media and specific use cases

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

### Business Integrations
- **WhatsApp Business API**: Direct messaging integration for customer inquiries
- **Google Maps**: Location services for nursery directions
- **Unsplash**: Image hosting for plant gallery and testimonials

### Deployment and Monitoring
- **Replit**: Development and hosting platform
- **Replit-specific plugins**: Error overlay and cartographer for development experience
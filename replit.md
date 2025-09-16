# Shiva Sadhana E-Commerce Platform

## Overview

This is a full-stack web application for Shiva Sadhana, a spiritual e-commerce platform that offers spiritual products, travel packages, accommodation bookings, and sacred rituals. The platform serves as a comprehensive spiritual marketplace connecting users with authentic spiritual experiences, products, and services.

The application follows a modern full-stack architecture with a React frontend, Express backend, and PostgreSQL database, all designed to provide a seamless spiritual commerce experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with Shadcn/ui component library for consistent UI design
- **State Management**: TanStack Query for server state management and React Context for authentication
- **Routing**: Wouter for lightweight client-side routing
- **Component Strategy**: Modular component design with reusable UI components for products, bookings, and services

### Backend Architecture
- **Framework**: Express.js with TypeScript for type safety
- **API Design**: RESTful API structure with dedicated routes for authentication, products, travel packages, accommodations, bookings, and enquiries
- **Data Validation**: Zod schemas for input validation and type inference
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Tools**: Hot reloading with Vite integration and development middleware

### Data Storage Solutions
- **Database**: PostgreSQL as the primary database
- **ORM**: Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL for cloud hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Connection pooling with PostgreSQL session store

### Authentication and Authorization
- **Session Management**: Server-side session handling with PostgreSQL session store
- **User Roles**: Role-based access control with admin and regular user distinctions
- **Client Storage**: Local storage for user session persistence
- **Protection**: Route protection for admin and user-specific content

### Service Categories
The platform is organized around four main service categories:
- **Store**: Spiritual products including Rudraksha, handicrafts, and spiritual items
- **Travel**: Domestic and international spiritual tour packages
- **Accommodation**: Spiritual retreat accommodations with multiple image galleries
- **Shraddha Kriya**: Sacred ritual services including Pind Daan ceremonies

### Booking and Enquiry System
- **Universal Booking Modal**: Centralized booking interface for all service types
- **Form Management**: Pre-filled forms for authenticated users
- **Multi-channel Communication**: Integration with WhatsApp for direct communication
- **Status Tracking**: Booking status management (pending, confirmed, cancelled)

## External Dependencies

### UI and Styling Dependencies
- **Radix UI**: Comprehensive set of accessible UI primitives for dropdowns, dialogs, form controls
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe styling variants

### Form and Data Management
- **React Hook Form**: Form state management with validation
- **Hookform Resolvers**: Zod integration for form validation
- **TanStack Query**: Server state management and caching
- **Date-fns**: Date manipulation and formatting utilities

### Database and Backend Services
- **Neon Database**: Serverless PostgreSQL hosting platform
- **Drizzle ORM**: Type-safe database operations and migrations
- **Connect PG Simple**: PostgreSQL session store for Express

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Plugins**: Development environment integration for error handling and debugging

### Communication and External Integrations
- **WhatsApp Business API**: Direct customer communication channel
- **Email Services**: Customer notifications and enquiry management
- **Image Hosting**: External image storage for product and accommodation galleries
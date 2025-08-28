# City Simulator

## Overview

This is a city building simulator game built as a web application. The game features a 2D grid-based city where players can build various types of zones (residential, commercial, industrial) and structures (utilities, parks, entertainment) to create a thriving metropolis. The application includes real-time population growth, economic simulation, and happiness calculations based on city planning decisions. The game uses HTML5 Canvas for rendering and provides an intuitive toolbar-based interface for city construction.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for the main UI framework
- **Vite** as the build tool and development server with hot module replacement
- **Tailwind CSS** with **Radix UI** components for styling and UI primitives
- **HTML5 Canvas** for game rendering and 2D graphics
- **Zustand** for client-side state management with subscription middleware
- **React Query (TanStack Query)** for server state management and caching
- **React Three Fiber** ecosystem (@react-three/fiber, @react-three/drei, @react-three/postprocessing) for potential 3D graphics capabilities
- Custom game engine classes for city simulation logic (CityGrid, PopulationManager, EconomyManager, HappinessCalculator)

### Backend Architecture
- **Express.js** server with TypeScript
- **Memory-based storage** using a custom storage interface (IStorage) with in-memory implementation
- **Modular routing system** with dedicated routes file
- **Development/production middleware** handling with Vite integration in dev mode
- **Error handling middleware** for consistent error responses
- **Request logging middleware** for API endpoint monitoring

### Data Management
- **Drizzle ORM** configured for PostgreSQL database integration
- **Schema definition** in shared TypeScript files for type safety
- **Zod validation schemas** for data validation and type inference
- **Database migrations** support through Drizzle Kit
- **User management** system with username/password authentication schema

### Game Engine Design
- **Grid-based city simulation** with 80x60 cell grid system
- **Multiple simulation managers**: Population, Economy, and Happiness calculators
- **Real-time game loop** with requestAnimationFrame for smooth updates
- **Building placement system** with different zone types and structures
- **Historical data tracking** for population and happiness metrics over time
- **Canvas-based rendering** with zoom and pan capabilities

### State Management Pattern
- **Game state separation**: Core game logic separate from UI state
- **Audio management**: Centralized audio control with mute functionality  
- **Tool selection system**: Building tools with context-sensitive UI panels
- **Historical tracking**: Time-series data for charts and analytics

### Development Tooling
- **TypeScript configuration** with path aliases for clean imports
- **ESLint and PostCSS** for code quality and CSS processing
- **GLSL shader support** through Vite plugin for advanced graphics
- **Asset handling** for 3D models, audio files, and other game resources

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **drizzle-orm** and **drizzle-kit**: Modern TypeSQL ORM with type-safe database operations
- **express**: Web application framework for the backend server
- **vite**: Fast build tool and development server with ES modules support

### UI and Graphics Libraries  
- **@radix-ui/react-*** (multiple packages): Accessible, unstyled UI primitives for React
- **@react-three/fiber, @react-three/drei, @react-three/postprocessing**: React Three.js ecosystem for 3D graphics
- **tailwindcss**: Utility-first CSS framework for styling
- **@tanstack/react-query**: Powerful data synchronization for React applications

### State and Data Management
- **zustand**: Small, fast, and scalable state management solution
- **zod**: TypeScript-first schema validation library
- **date-fns**: Modern JavaScript date utility library
- **class-variance-authority**: For creating variant-based component APIs
- **clsx**: Utility for constructing className strings conditionally

### Development and Build Tools
- **tsx**: TypeScript execution engine for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **vite-plugin-glsl**: Vite plugin for GLSL shader imports
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit environment

### Audio and Interaction
- **cmdk**: Command palette component for React applications
- **@fontsource/inter**: Self-hosted Inter font family
- **nanoid**: URL-safe, unique string ID generator

### Session and Storage
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- Memory-based storage implementation as fallback/development option
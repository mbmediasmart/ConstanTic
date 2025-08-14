# ConstanTIC 2025 - Landing Page

## Overview

ConstanTIC 2025 is a modern, premium landing page for a technology event in Algeria scheduled for November 12, 2025. The project is built as a full-stack web application featuring an animated, tech-inspired design with French language content. The landing page serves as the primary marketing and registration platform for visitors, exhibitors, tech professionals, and startups interested in attending the digital technology salon.

## Recent Changes (January 2025)

### Hero Section PDF Download Button (Latest)
- Added premium PDF download button at top of hero section above registration buttons
- Uses exact gradient colors from #00ffce to #1c1335 as requested
- Features smooth animations: bouncing download icon, hover scale effects, text spacing
- Downloads ConstanTIC 2025 Press Kit directly with professional styling
- Positioned prominently for maximum visibility and user engagement

### Documents Section PDF Downloads
- Reverted to original API endpoint structure per user request
- Button 1 (Green): Uses /api/download/dossier-synthese endpoint
- Button 2 (Purple): Uses /api/download/dossier-presse endpoint  
- Button 3 (Blue): Disabled with "Bientôt disponible" state
- Maintained gradient styling and smooth animations for professional user experience

### Conferences Section Enhancement
- Enhanced conferences section with 3-tab structure (2024, 2023, 2021) for comprehensive historical coverage
- Added PDF download buttons for conference reports using gradient colors from #00ffce to #1c1335
- Integrated authentic ConstanTIC 2024 and 2021 conference PDF reports with proper download functionality
- Updated event dates: 2024 (4-6 Juin), 2021 (20-22 Décembre) for historical accuracy
- Implemented hover effects and smooth animations for download buttons with Download icons

### Gallery Section Updates
- Replaced stock photos with authentic ConstanTIC promotional materials
- Added genuine ConstanTIC 2021 promotional image featuring space satellite theme and official branding
- Enhanced 3-tab gallery structure (2024, 2023, 2021) with authentic event imagery
- Integrated real venue details and event dates for historical accuracy

### Navigation Menu Enhancement
- Added comprehensive Documents dropdown menu to navigation with animated interactions
- Integrated PDF downloads: Dossier Synthèse 2025, Dossier de Presse, and Dossier Synthèse 2024
- Implemented responsive design for both desktop dropdown and mobile navigation sections
- Added click-outside-to-close functionality and smooth animations for professional UX

### Visitor Registration Form Features
- Added conditional "Autre" text input that appears when "Autre" source option is selected
- Implemented smooth show/hide animations for the custom text field
- Form automatically includes custom text in "Autre: [custom text]" format when submitted
- Text input clears automatically when "Autre" option is unchecked

### Registration Form Updates
- Fixed CORS issues with Google Apps Script integration using multiple fallback methods (JSONP, iframe form submission, no-cors fetch)
- Updated visitor registration form with exact field specifications:
  - Required: Nom et prénom, Email, Téléphone, Fonction/Poste, Entreprise/Organisation, Ville/Wilaya
  - Multiple choice sources selection for event discovery
- Updated exhibitor registration form with specified requirements:
  - Required: Nom & prénom du responsable, Nom de la société/marque, Secteur d'activité, Email, Téléphone, Site web/réseau social, Type de stand (Aménagé/Nu)
  - Optional: Description des services/produits
- Both forms now integrate seamlessly with Google Sheets via Google Apps Script

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript running on Vite for fast development and optimized builds
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for consistent theming
- **Animations**: Framer Motion for smooth animations and transitions throughout the landing page
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and API interactions

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript for type safety across the entire stack
- **API Structure**: RESTful API design with `/api` prefix for all backend routes
- **Session Management**: PostgreSQL session store using connect-pg-simple for user sessions
- **Database ORM**: Drizzle ORM with PostgreSQL as the primary database

### Component Design Patterns
- **Compound Components**: Complex UI elements like accordions, dialogs, and carousels use compound component patterns
- **Render Props**: Flexible component composition with render prop patterns for customizable behavior
- **Custom Hooks**: Reusable logic abstracted into custom hooks (useIsMobile, useToast)
- **Scroll Animations**: Custom ScrollReveal component for entrance animations triggered by viewport intersection

### Styling Architecture
- **Design System**: Comprehensive design tokens with CSS custom properties for colors, spacing, and typography
- **Theme Support**: Built-in dark mode support with CSS variable switching
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Custom Components**: Extended component variants using class-variance-authority for consistent styling

### Development Tooling
- **Build System**: Vite for development server and production builds with TypeScript compilation
- **Code Quality**: ESbuild for server-side bundling and fast TypeScript compilation
- **Development Features**: Replit integration with runtime error overlay and cartographer for enhanced development experience

## External Dependencies

### Database & Storage
- **PostgreSQL**: Primary database using Neon Database serverless platform (`@neondatabase/serverless`)
- **Database Migration**: Drizzle Kit for schema management and migrations
- **Session Store**: PostgreSQL-backed session storage for user authentication

### UI & Animation Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives for building the component library
- **Framer Motion**: Animation library for smooth page transitions and interactive elements
- **Embla Carousel**: Lightweight carousel component for image galleries and content sliders
- **Lucide React**: Icon library providing consistent iconography throughout the application

### Form & Validation
- **React Hook Form**: Form state management with `@hookform/resolvers` for validation integration
- **Zod**: Schema validation integrated with Drizzle for type-safe database operations
- **Drizzle-Zod**: Bridge between Drizzle schema and Zod validation

### Development & Build Tools
- **TypeScript**: Type safety across frontend and backend codebases
- **Tailwind CSS**: Utility-first CSS framework with PostCSS integration
- **Date-fns**: Date manipulation library for countdown timer and event scheduling features
- **Class Variance Authority**: Utility for creating consistent component variants

### Utility Libraries
- **clsx**: Conditional CSS class name utility for dynamic styling
- **cmdk**: Command palette component for enhanced user interactions
- **nanoid**: Unique ID generation for session management and component keys
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Frontend (React + Vite)
- `npm install --legacy-peer-deps` - Install dependencies (use legacy flag for compatibility)
- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Build for production to `dist/` directory
- `npm run lint` - Run ESLint with React-specific rules
- `npm run preview` - Preview production build locally
- `npm run deploy` - Build and deploy to GitHub Pages

### Backend
- Backend is minimal Node.js in `backend/` directory (currently empty package.json)
- No specific backend commands configured yet

## Architecture Overview

### Project Structure
This is a **React + Vite** event management platform (Chinese market focused) with the following key characteristics:

**Frontend Architecture:**
- **React 18** with modern hooks and functional components
- **Vite** for fast development and optimized builds
- **React Router 6** for client-side routing
- **Ant Design 5.0** as primary UI component library
- **Tailwind CSS 4.x** for styling with custom gradient theme
- **Framer Motion** for animations and page transitions

**Design System:**
- **Gradient-based modern design** with purple-blue color scheme (#667eea → #764ba2)
- **Mobile-first responsive design** optimized for Chinese users
- **16-20px border radius** for cards and components
- **Custom Tailwind theme** with primary/secondary color palettes and animations

### Key Directories
- `src/components/` - Reusable UI components (Header, Navbar, EventCard)
- `src/pages/` - Route-based page components (Home, EventList, EventDetail, CreateEvent, Registration, Profile)
- `src/utils/mockData.js` - Mock data for events, users, and registrations
- `backend/` - Minimal backend setup (future expansion)

### Data Architecture
**Currently uses mock data** from `src/utils/mockData.js`:
- **Events**: Complete event objects with Chinese location data, pricing, approval requirements
- **Users**: Basic user profiles with avatar and registration history
- **Registrations**: Event registration tracking with approval status

### Routing Structure
- `/` - Event list and search (EventList)
- `/events/:id` - Event details page (EventDetail)
- `/create` - Create new event (CreateEvent)
- `/events/:id/register` - Event registration form (Registration)
- `/profile` - User profile and event management (Profile)

### Technology Integration
- **Framer Motion**: Page-level animations and transitions
- **Ant Design**: Form components, date pickers, buttons, modals
- **Lucide React + React Icons**: Icon system
- **Day.js**: Date formatting and manipulation
- **Styled Components**: Component-level styling alongside Tailwind

### Build Configuration
- **Vite config**: Optimized for Netlify deployment with manual chunk splitting
- **Tailwind**: Extended with custom animations, gradients, and Chinese font stack
- **ESLint**: React-specific rules with unused directive reporting

### Development Notes
- Uses `--legacy-peer-deps` for npm installs due to dependency compatibility
- Configured for port 3000 development server
- Built for Chinese market with location data in Chinese cities
- Mobile-optimized design with touch-friendly interactions
- Future backend integration planned for user auth, payments (WeChat Pay), and questionnaire filtering

### Current Limitations
- No backend API integration (uses mock data)
- No user authentication system
- No payment processing
- No image upload functionality
- No real-time features

The codebase is structured as an MVP for a Chinese event platform similar to Luma, with plans for WeChat integration, payment processing, and advanced questionnaire filtering as outlined in `todo.md`.
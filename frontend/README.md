# CoviScan React Frontend

This is the React-based frontend for the CoviScan COVID-19 detection system. It has been migrated from plain HTML/CSS/JavaScript to React with modern best practices.

## Features

- ✅ React functional components
- ✅ React Router for navigation
- ✅ Tailwind CSS for styling
- ✅ API service layer for backend communication
- ✅ Preserved all original functionality and UI appearance
- ✅ RTL (Arabic) support maintained

## Project Structure

```
react-frontend/
├── src/
│   ├── components/      # Shared components (Navbar, Footer)
│   ├── pages/          # Page components (Home, Scan, About, Tools)
│   ├── services/       # API service layer
│   ├── App.jsx         # Main app component with routing
│   ├── main.jsx        # Entry point
│   ├── index.css       # Tailwind CSS imports
│   └── App.css         # Additional styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── postcss.config.js   # PostCSS configuration
```

## Installation

1. Navigate to the react-frontend directory:
```bash
cd react-frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Development Server

1. Make sure your FastAPI backend is running on `http://localhost:8000`

2. Start the React development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## API Configuration

The API base URL is configured in `src/services/api.js`. By default, it points to:
- `http://localhost:8000`

If you need to change the API URL, edit the `API_BASE_URL` constant in `src/services/api.js`.

## Pages

- **Home** (`/`) - Landing page with hero section, features, and CTA
- **Scan** (`/scan`) - COVID-19 analysis form and results
- **About** (`/about`) - Information about the system
- **Tools** (`/tools`) - Additional tools and utilities

## Components

- **Navbar** - Navigation bar with active route highlighting
- **Footer** - Footer component (can show full or minimal version)

## API Service

The `src/services/api.js` file contains:
- `predictCovid(patientData)` - Sends patient data to `/predict` endpoint
- `healthCheck()` - Checks backend health status

## Styling

All styles use Tailwind CSS utility classes, maintaining the original design:
- Gradient backgrounds (primary to secondary)
- Card-based layouts
- Responsive grid systems
- Hover effects and animations
- RTL support for Arabic text

## Notes

- The UI appearance and business logic have been preserved exactly as in the original
- All API endpoints and request/response formats remain unchanged
- The form validation and error handling match the original implementation
- Scroll animations and interactions are maintained using React hooks


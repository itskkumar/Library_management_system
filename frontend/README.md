# Library System - Frontend

A modern React frontend for the Library System built with Vite, React Router, and Tailwind CSS.

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5174](http://localhost:5174) in your browser.

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx                 # Main App component with routing
│   ├── main.jsx                # React entry point
│   ├── App.css                 # App styles
│   ├── index.css               # Global styles
│   ├── components/
│   │   └── Navbar.jsx          # Navigation component
│   ├── pages/
│   │   ├── Login.jsx           # Login page (student/admin)
│   │   ├── AdminDashboard.jsx  # Admin dashboard with stats
│   │   ├── StudentDashboard.jsx# Student dashboard
│   │   ├── BooksList.jsx       # Browse & search books
│   │   ├── IssueBook.jsx       # Issue book form
│   │   └── ReturnBook.jsx      # Return book form
│   ├── services/
│   │   └── api.js              # Axios API client
│   └── assets/                 # Images & SVGs
├── public/                     # Static assets
├── index.html                  # HTML entry point
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
└── README.md                   # This file
```

## Available Scripts

### `npm run dev`
Runs the app in development mode.
- Local: [http://localhost:5174](http://localhost:5174)
- Network: [http://192.168.31.62:5174](http://192.168.31.62:5174)

### `npm run build`
Builds the app for production to the `dist/` folder.

### `npm run preview`
Preview production build locally.

### `npm run lint`
Run ESLint to check code quality.

## Features

### Student Features
- 👤 Login with email
- 📚 Browse all books with search functionality
- 📤 Request books
- 📋 Track book requests (pending/approved/rejected)
- 📥 Issue books to account
- 📤 Return borrowed books

### Admin Features
- 🔐 Secure admin login
- 📊 Dashboard with statistics (total books, students, issued books)
- ➕ Add new books to catalog
- 👥 Manage student accounts
- 📋 Approve/reject book requests
- 📑 View all issued books

## Dependencies

### Main Dependencies
- **react** (v19.2.4) - UI framework
- **react-dom** (v19.2.4) - React DOM rendering
- **react-router-dom** (v7.13.1) - Client-side routing
- **axios** (v1.13.6) - HTTP client
- **lucide-react** (v0.577.0) - Icon library
- **tailwindcss** (v3.4.17) - CSS utility framework

### Dev Dependencies
- **vite** (v8.0.0) - Build tool
- **eslint** (v9.39.4) - Code linter
- **@vitejs/plugin-react** - Vite React plugin
- **autoprefixer** - CSS vendor prefixer
- **postcss** - CSS transformation

## Configuration

### Backend API URL

Edit `src/services/api.js`:

```javascript
// Local development
const API_URL = 'http://localhost:5000';

// Network access (change IP to your machine's local IP)
const API_URL = 'http://192.168.31.62:5000';

// Environment variable
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

### Vite Configuration

`vite.config.js` includes:
- React plugin support
- Dev server bound to `0.0.0.0` for network access
- Auto port allocation if 5173 is busy

## Network Access

### Access from Same WiFi Network

Your machine IP: **192.168.31.62**

From another device:
```
http://192.168.31.62:5174/
```

Configure API to use network IP in `src/services/api.js`:
```javascript
const API_URL = 'http://192.168.31.62:5000';
```

## Common Issues

| Issue | Solution |
|-------|----------|
| Port 5173 already in use | Vite auto-increments to 5174 or kill the process: `lsof -i :5173` |
| Cannot reach backend API | Verify backend is running on port 5000, check `api.js` URL |
| Styling not loading | Ensure Tailwind CSS is properly configured, run `npm install` |
| Hot reload not working | Check Vite config has proper HMR settings |
| Build fails | Clear `node_modules` and run `npm install` again |

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Tips

1. **Use React DevTools** browser extension for debugging
2. **Check Network tab** in browser DevTools to debug API calls
3. **Use `console.log()`** for quick debugging
4. **Check API responses** in Network tab if data isn't loading

## Building for Production

```bash
npm run build
npm run preview
```

This creates an optimized build in the `dist/` folder.

## License

ISC License

## See Also

- [Main README](../README.md) - Full project documentation
- [Backend Setup](../README.md#backend-setup) - Backend configuration

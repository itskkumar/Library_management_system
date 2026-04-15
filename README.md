# Library System

A full-stack library management system built with Node.js/Express backend and React frontend with Vite.

## Project Overview

This application allows:
- **Students** to browse books, issue/return books, and request books
- **Admins** to manage books, students, approve/reject book requests, and view statistics
- **Database** management for users, students, books, and issue tracking

## Tech Stack

### Backend
- **Node.js** with **Express.js** (v5.2.1)
- **MySQL** with mysql2 driver
- **CORS** & body-parser for API middleware

### Frontend
- **React** (v19.2.4)
- **Vite** (v8.0.0) for build tooling
- **React Router DOM** (v7.13.1) for navigation
- **Axios** for HTTP requests
- **Tailwind CSS** for styling
- **Lucide React** for icons

## Project Structure

```
LibrarySystem/
├── server.js                 # Express server & API endpoints
├── db.js                     # MySQL database connection
├── setup_db.js               # Database initialization script
├── package.json              # Backend dependencies
├── README.md                 # This file
└── frontend/
    ├── src/
    │   ├── App.jsx           # Main React component
    │   ├── main.jsx          # React entry point
    │   ├── App.css
    │   ├── index.css
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── AdminDashboard.jsx
    │   │   ├── BooksList.jsx
    │   │   ├── IssueBook.jsx
    │   │   ├── Login.jsx
    │   │   ├── ReturnBook.jsx
    │   │   └── StudentDashboard.jsx
    │   ├── services/
    │   │   └── api.js        # Axios API client
    │   └── assets/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── postcss.config.js
    ├── tailwind.config.js
    └── README.md
```

## Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **MySQL** (v5.7 or higher)
- **npm** or **yarn**

### Installation

#### 1. Backend Setup

```bash
# Navigate to project root
cd /Users/arjunkumargond/Desktop/WEB\ DEVELOPMENT/LibrarySystem

# Install dependencies
npm install

# Set up database (creates tables and default admin user)
node setup_db.js
```

#### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install
```

### Configuration

#### Database Configuration

Edit `db.js` to match your MySQL credentials:

```javascript
const connection = mysql.createConnection({
    host: 'localhost',      // Change if MySQL is on different host
    user: 'root',           // Your MySQL username
    password: 'mysql@1234', // Your MySQL password
    database: 'library_db'  // Database name
});
```

**Recommended**: Use environment variables instead (create `.env` file):
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=mysql@1234
DB_NAME=library_db
PORT=5000
```

#### Frontend API Configuration

Edit `frontend/src/services/api.js` to point to your backend:

```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

For network access from other devices:
```javascript
const API_URL = 'http://192.168.31.62:5000';  // Use your local IP
```

## Running the Application

### Start Backend Server

```bash
# From project root
node server.js

# Expected output:
# Server is running on http://localhost:5000
# Successfully connected to the MySQL database.
```

### Start Frontend Development Server

```bash
# From frontend directory
npm run dev

# Expected output:
# ➜  Local:   http://localhost:5174/
# ➜  Network: http://192.168.31.62:5174/
```

### Build Frontend for Production

```bash
cd frontend
npm run build

# Output will be in frontend/dist/
```

## API Endpoints

### Authentication
- `POST /login` - User login
- `POST /admin/login` - Admin login
- `POST /student/login` - Student login validation

### Students
- `GET /students` - Get all students
- `POST /students` - Add new student
- `GET /students/:id` - Get student by ID

### Books
- `GET /books` - Get all books
- `POST /books` - Add new book
- `GET /books/:id` - Get book by ID
- `GET /books/search?q=query` - Search books by title or author

### Issue & Return
- `POST /issue-book` - Issue book to student
- `POST /return-book` - Return issued book
- `GET /issued-books` - Get all issued books

### Book Requests
- `POST /request-book` - Student requests a book
- `GET /admin/book-requests` - Admin views pending requests
- `POST /admin/handle-request` - Admin approves/rejects request
- `GET /student/book-requests/:email` - Student views their requests

### Statistics
- `GET /admin/total-books` - Total books count
- `GET /admin/total-students` - Total students count
- `GET /admin/issued-books` - Currently issued books count

## Default Credentials

### Admin
- **Email**: `admin@library.com`
- **Password**: `admin123`

(Created during `setup_db.js` initialization)

## Access from Network

### Your Local IP: `192.168.31.62`

**From another device on the same WiFi:**

```bash
# Frontend
http://192.168.31.62:5174/

# Backend API
http://192.168.31.62:5000/

# Test API connection
curl http://192.168.31.62:5000/
# Response: {"message":"Welcome to the Library System API!"}
```

## Database Schema

### Tables
- **users** - Admin/user credentials
- **students** - Student information
- **books** - Book catalog
- **issue_books** - Book issue/return tracking
- **book_requests** - Student book requests

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `Cannot find module 'mysql2'` | Run `npm install` in project root |
| Database connection error | Verify MySQL is running, check credentials in `db.js` |
| Port already in use | Change PORT in `server.js` or kill process: `lsof -i :5000` |
| CORS errors | Ensure backend is running and CORS middleware is enabled |
| Frontend can't reach backend | Check API URL in `frontend/src/services/api.js` |
| Vite dev server not accessible on network | Ensure `vite.config.js` has `server: { host: '0.0.0.0' }` |

## Development Notes

- Backend uses **callback-based** MySQL queries (not promises)
- Frontend uses **React Router** for page navigation
- **Hot Module Replacement (HMR)** enabled in Vite for live reload
- **Tailwind CSS** used for responsive UI

## Features

✅ Student registration & authentication  
✅ Book catalog with search functionality  
✅ Issue & return books  
✅ Book request system (approve/reject)  
✅ Admin dashboard with statistics  
✅ Responsive design (mobile-friendly)  
✅ Network accessible from any WiFi device  

## Future Enhancements

- [ ] Book reservations
- [ ] Fine calculation for overdue books
- [ ] Email notifications
- [ ] User roles & permissions
- [ ] Book ratings & reviews
- [ ] Automated reminders for due dates

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

ISC License

## Support

For issues or questions, refer to the frontend and backend README files in their respective directories.

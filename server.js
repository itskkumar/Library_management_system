const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Basic test route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Library System API!' });
});

// --- API ENDPOINTS ---

// 1. Login
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM users WHERE username = ? AND password = ?';
    db.query(sql, [username, password], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length > 0) {
            res.json({ message: 'Login successful!', user: results[0] });
        } else {
            res.status(401).json({ message: 'Invalid credentials.' });
        }
    });
});

// 2. Add Student
app.post('/students', (req, res) => {
    const { name, email, department } = req.body;
    const sql = 'INSERT INTO students (name, email, department) VALUES (?, ?, ?)';
    db.query(sql, [name, email, department], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Student added successfully!', studentId: result.insertId });
    });
});

// 3. Get All Students
app.get('/students', (req, res) => {
    const sql = 'SELECT * FROM students';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 4. Get Student by ID
app.get('/students/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM students WHERE student_id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Student not found' });
        res.json(results[0]);
    });
});

// 5. Add Book
app.post('/books', (req, res) => {
    const { title, author, publisher, category, total_copies, available_copies } = req.body;
    const sql = 'INSERT INTO books (title, author, publisher, category, total_copies, available_copies) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [title, author, publisher, category, total_copies, available_copies], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Book added successfully!', bookId: result.insertId });
    });
});

// 6. Get All Books
app.get('/books', (req, res) => {
    const sql = 'SELECT * FROM books';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 7. Search Books
app.get('/books/search', (req, res) => {
    const { q } = req.query; // Search query (title or author)
    if (!q) return res.status(400).json({ message: 'Search query "q" is required.' });

    const sql = 'SELECT * FROM books WHERE title LIKE ? OR author LIKE ?';
    const searchTerm = `%${q}%`;

    db.query(sql, [searchTerm, searchTerm], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 8. Get Book by ID
app.get('/books/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM books WHERE book_id = ?';
    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Book not found' });
        res.json(results[0]);
    });
});

// 9. Issue Book
app.post('/issue-book', (req, res) => {
    const { book_id, student_id } = req.body;
    const issueDate = new Date();

    const checkBookSql = 'SELECT available_copies FROM books WHERE book_id = ?';
    db.query(checkBookSql, [book_id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Book not found.' });
        if (results[0].available_copies <= 0) return res.status(400).json({ message: 'No copies available to issue.' });

        const issueSql = 'INSERT INTO issue_books (book_id, student_id, issue_date) VALUES (?, ?, ?)';
        db.query(issueSql, [book_id, student_id, issueDate], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });

            const updateBookSql = 'UPDATE books SET available_copies = available_copies - 1 WHERE book_id = ?';
            db.query(updateBookSql, [book_id], (err) => {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ message: 'Book issued successfully!', issueId: result.insertId });
            });
        });
    });
});

// 10. Return Book
app.post('/return-book', (req, res) => {
    const { book_id, student_id } = req.body;
    const returnDate = new Date();

    const returnSql = 'UPDATE issue_books SET return_date = ? WHERE book_id = ? AND student_id = ? AND return_date IS NULL';
    db.query(returnSql, [returnDate, book_id, student_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(400).json({ message: 'No active issue record found.' });

        const updateBookSql = 'UPDATE books SET available_copies = available_copies + 1 WHERE book_id = ?';
        db.query(updateBookSql, [book_id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Book returned successfully!' });
        });
    });
});

// --- BOOK REQUESTS APIs ---

// 10.1 Request a Book (Student)
app.post('/request-book', (req, res) => {
    const { book_id, student_email } = req.body;

    // First find the student ID by email
    const findStudentSql = 'SELECT student_id FROM students WHERE email = ?';
    db.query(findStudentSql, [student_email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: 'Student account not found.' });

        const student_id = results[0].student_id;

        // Check if book has available copies
        const checkBookSql = 'SELECT available_copies FROM books WHERE book_id = ?';
        db.query(checkBookSql, [book_id], (err, bookResults) => {
            if (err) return res.status(500).json({ error: err.message });
            if (bookResults.length === 0) return res.status(404).json({ message: 'Book not found.' });
            if (bookResults[0].available_copies <= 0) return res.status(400).json({ message: 'No copies available to request right now.' });

            // Prevent duplicate pending requests 
            const checkDuplicateSql = "SELECT * FROM book_requests WHERE book_id = ? AND student_id = ? AND status = 'pending'";
            db.query(checkDuplicateSql, [book_id, student_id], (err, dupResults) => {
                if (err) return res.status(500).json({ error: err.message });
                if (dupResults.length > 0) return res.status(400).json({ message: 'You already have a pending request for this book.' });

                // Finally, insert the request
                const requestSql = 'INSERT INTO book_requests (book_id, student_id) VALUES (?, ?)';
                db.query(requestSql, [book_id, student_id], (err, result) => {
                    if (err) return res.status(500).json({ error: err.message });
                    res.json({ message: 'Book request sent successfully!' });
                });
            });
        });
    });
});

// 10.2 Get Pending Book Requests (Admin)
app.get('/admin/book-requests', (req, res) => {
    const sql = `
        SELECT r.request_id, r.request_date, r.status, b.book_id, b.title, b.available_copies, s.student_id, s.name as student_name, s.email as student_email
        FROM book_requests r
        JOIN books b ON r.book_id = b.book_id
        JOIN students s ON r.student_id = s.student_id
        WHERE r.status = 'pending'
        ORDER BY r.request_date ASC
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 10.3 Approve or Reject Request (Admin)
app.post('/admin/handle-request', (req, res) => {
    const { request_id, action } = req.body; // action = 'approved' or 'rejected'

    // Validate action
    if (action !== 'approved' && action !== 'rejected') return res.status(400).json({ message: "Invalid action." });

    // Update request status
    const updateReqSql = 'UPDATE book_requests SET status = ? WHERE request_id = ? AND status = "pending"';
    db.query(updateReqSql, [action, request_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(400).json({ message: 'Request not found or already handled.' });

        if (action === 'approved') {
            // Need to automatically issue the book
            // First get the student and book IDs
            const getIdsSql = 'SELECT book_id, student_id FROM book_requests WHERE request_id = ?';
            db.query(getIdsSql, [request_id], (err, idsResult) => {
                if (err) return res.status(500).json({ error: err.message });
                const { book_id, student_id } = idsResult[0];

                // Follow standard issuing logic
                const issueDate = new Date();
                const issueSql = 'INSERT INTO issue_books (book_id, student_id, issue_date) VALUES (?, ?, ?)';
                db.query(issueSql, [book_id, student_id, issueDate], (err) => {
                    if (err) return res.status(500).json({ error: err.message });
                    const updateBookSql = 'UPDATE books SET available_copies = available_copies - 1 WHERE book_id = ?';
                    db.query(updateBookSql, [book_id], (err) => {
                        if (err) return res.status(500).json({ error: err.message });
                        res.json({ message: 'Request approved and book automatically issued!' });
                    });
                });
            });
        } else {
            res.json({ message: 'Request rejected successfully.' });
        }
    });
});

// 10.4 Get Student Book Requests
app.get('/student/book-requests/:email', (req, res) => {
    const { email } = req.params;
    const sql = `
        SELECT r.request_id, r.request_date, r.status, b.title 
        FROM book_requests r
        JOIN books b ON r.book_id = b.book_id
        JOIN students s ON r.student_id = s.student_id
        WHERE s.email = ?
        ORDER BY r.request_date DESC
    `;
    db.query(sql, [email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 11. Get Issued Books
app.get('/issued-books', (req, res) => {
    const sql = `
        SELECT ib.issue_id, b.title, b.book_id, s.student_id, s.name as student_name, s.email as student_email, ib.issue_date, ib.return_date 
        FROM issue_books ib 
        JOIN books b ON ib.book_id = b.book_id 
        JOIN students s ON ib.student_id = s.student_id
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// --- ADMIN DASHBOARD APIs ---

// 12. Admin Login
app.post('/admin/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM admins WHERE email=? AND password=?";

    db.query(sql, [email, password], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.length > 0) {
            res.json({
                message: "Admin login success",
                admin: result[0]
            });
        } else {
            res.status(401).json({
                message: "Invalid credentials"
            });
        }
    });
});

// 12.5 Student Login (Validation)
app.post('/student/login', (req, res) => {
    const { email } = req.body;
    const sql = "SELECT * FROM students WHERE email=?";

    db.query(sql, [email], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });

        if (result.length > 0) {
            res.json({ message: "Student login success", student: result[0] });
        } else {
            res.status(401).json({ message: "Student account not found. Please ask your library admin to register you." });
        }
    });
});

// 13. Get Total Books (Stats)
app.get('/admin/total-books', (req, res) => {
    const sql = 'SELECT COUNT(*) AS total FROM books';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ total: results[0].total });
    });
});

// 13. Get Total Students (Stats)
app.get('/admin/total-students', (req, res) => {
    const sql = 'SELECT COUNT(*) AS total FROM students';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ total: results[0].total });
    });
});

// 14. Get Total Issued Books (Stats - currently issued)
app.get('/admin/issued-books', (req, res) => {
    const sql = 'SELECT COUNT(*) AS total FROM issue_books WHERE return_date IS NULL';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ total: results[0].total });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

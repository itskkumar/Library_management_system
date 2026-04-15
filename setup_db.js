const db = require('./db');

const query = (sql, params = []) => new Promise((resolve, reject) => {
  db.query(sql, params, (err, result) => {
    if (err) return reject(err);
    resolve(result);
  });
});

const runStep = async (label, sql, params = []) => {
  try {
    await query(sql, params);
    console.log(`✅ ${label}`);
  } catch (err) {
    console.error(`❌ ${label}:`, err.message);
    if (err.sql) console.error('SQL:', err.sql);
    if (err.errno) console.error('Errno:', err.errno, 'SQLState:', err.sqlState);
    throw err;
  }
};

const createUsersTable = `
CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
) ENGINE=InnoDB`;

const createAdminsTable = `
CREATE TABLE IF NOT EXISTS admins (
  admin_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
) ENGINE=InnoDB`;

const createStudentsTable = `
CREATE TABLE IF NOT EXISTS students (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  department VARCHAR(255)
) ENGINE=InnoDB`;

const createBooksTable = `
CREATE TABLE IF NOT EXISTS books (
  book_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  publisher VARCHAR(255),
  category VARCHAR(100),
  total_copies INT DEFAULT 1,
  available_copies INT DEFAULT 1
) ENGINE=InnoDB`;

const createIssuedBooksTable = `
CREATE TABLE IF NOT EXISTS issue_books (
  issue_id INT AUTO_INCREMENT PRIMARY KEY,
  book_id INT NOT NULL,
  student_id INT NOT NULL,
  issue_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  return_date DATETIME NULL,
  CONSTRAINT fk_issue_book FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE,
  CONSTRAINT fk_issue_student FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
) ENGINE=InnoDB`;

const createBookRequestsTable = `
CREATE TABLE IF NOT EXISTS book_requests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  book_id INT NOT NULL,
  student_id INT NOT NULL,
  status ENUM('pending','approved','rejected') DEFAULT 'pending',
  request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_request_book FOREIGN KEY (book_id) REFERENCES books(book_id) ON DELETE CASCADE,
  CONSTRAINT fk_request_student FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
) ENGINE=InnoDB`;

async function setup() {
  try {
    console.log('Setting up database tables...');

    // Disable FK checks while resetting tables to align schema
    await query('SET FOREIGN_KEY_CHECKS = 0');
    const dropOrder = ['issue_books', 'issued_books', 'book_requests', 'books', 'students', 'admins', 'users'];
    for (const table of dropOrder) {
      await runStep(`Dropped ${table} if exists`, `DROP TABLE IF EXISTS ${table}`);
    }
    await query('SET FOREIGN_KEY_CHECKS = 1');

    await runStep('Users table ready.', createUsersTable);
    await runStep('Default user created (admin/admin123).', "INSERT IGNORE INTO users (username, password) VALUES ('admin', 'admin123')");

    await runStep('Admins table ready.', createAdminsTable);
    await runStep('Default admin created (admin@library.com/admin123).', "INSERT IGNORE INTO admins (name, email, password) VALUES ('Admin', 'admin@library.com', 'admin123')");

    await runStep('Students table ready.', createStudentsTable);
    await runStep('Books table ready.', createBooksTable);
    await runStep('Issue_books table ready.', createIssuedBooksTable);
    await runStep('Book_requests table ready.', createBookRequestsTable);

    console.log('Database setup complete!');
  } catch (err) {
    console.error('Database setup failed:', err.message);
  } finally {
    db.end();
  }
}

setup();

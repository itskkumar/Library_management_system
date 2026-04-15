import React, { useEffect, useState } from 'react';
import { getBooks, searchBooks, getIssuedBooks, requestBook, getStudentRequests } from '../services/api';
import Navbar from '../components/Navbar';

export default function StudentDashboard() {
    const [books, setBooks] = useState([]);
    const [myIssuedBooks, setMyIssuedBooks] = useState([]);
    const [myRequests, setMyRequests] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const studentEmail = localStorage.getItem('studentEmail');

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [booksRes, issuedRes, reqsRes] = await Promise.all([
                getBooks(),
                getIssuedBooks(),
                getStudentRequests(studentEmail)
            ]);

            setBooks(booksRes.data);
            setMyRequests(reqsRes.data);

            // Filter only active issues that belong to the logged-in student
            const activeIssues = issuedRes.data.filter(
                ib => ib.student_email === studentEmail && !ib.return_date
            );
            setMyIssuedBooks(activeIssues);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!search.trim()) {
            const res = await getBooks();
            return setBooks(res.data);
        }

        try {
            setLoading(true);
            const res = await searchBooks(search);
            setBooks(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <Navbar />
            <div className="content">
                <h1 className="page-title">Student Portal</h1>
                <p className="subtitle">Welcome back! Browse through our available collection.</p>

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
                    {/* My Issued Books Section */}
                    {myIssuedBooks.length > 0 && (
                        <div className="table-container" style={{ flex: 1, minWidth: '300px' }}>
                            <h2>My Issued Books</h2>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Issue Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {myIssuedBooks.map(book => (
                                        <tr key={book.issue_id}>
                                            <td><strong>{book.title}</strong></td>
                                            <td>{new Date(book.issue_date).toLocaleDateString()}</td>
                                            <td><span className="status-badge unavailable" style={{ marginTop: 0 }}>Active</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* My Requests Section */}
                    {myRequests.length > 0 && (
                        <div className="table-container" style={{ flex: 1, minWidth: '300px' }}>
                            <h2>Request Notifications</h2>
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Title</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {myRequests.map(req => (
                                        <tr key={req.request_id}>
                                            <td><strong>{req.title}</strong></td>
                                            <td>{new Date(req.request_date).toLocaleDateString()}</td>
                                            <td>
                                                <span className={`status-badge ${req.status === 'approved' ? 'available' : req.status === 'rejected' ? 'unavailable' : ''}`}
                                                    style={{
                                                        marginTop: 0,
                                                        background: req.status === 'pending' ? 'rgba(212, 175, 55, 0.2)' : undefined,
                                                        color: req.status === 'pending' ? '#d4af37' : undefined,
                                                        borderColor: req.status === 'pending' ? 'rgba(212, 175, 55, 0.4)' : undefined
                                                    }}>
                                                    {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                <h2>Library Catalog</h2>
                <form onSubmit={handleSearch} className="search-bar" style={{ marginTop: '1.5rem' }}>
                    <input
                        type="text"
                        placeholder="Search books by title or author..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>

                {loading ? <p>Loading catalog...</p> : (
                    <div className="books-grid">
                        {books.length > 0 ? books.map(book => (
                            <div key={book.book_id} className="book-card">
                                <h3>{book.title}</h3>
                                <p><strong>Author:</strong> {book.author}</p>
                                <p><strong>Category:</strong> {book.category || 'N/A'}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                    <div className={`status-badge ${book.available_copies > 0 ? 'available' : 'unavailable'}`} style={{ marginTop: 0 }}>
                                        {book.available_copies > 0 ? `${book.available_copies} Copies Available` : 'Not Available'}
                                    </div>
                                    {book.available_copies > 0 && (
                                        <button
                                            className="return-action-btn"
                                            onClick={async () => {
                                                try {
                                                    const res = await requestBook({ book_id: book.book_id, student_email: studentEmail });
                                                    alert(res.data.message);
                                                } catch (err) {
                                                    alert(err.response?.data?.message || 'Error requesting book');
                                                }
                                            }}
                                        >
                                            Request Book
                                        </button>
                                    )}
                                </div>
                            </div>
                        )) : (
                            <p>No books found matching your search.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

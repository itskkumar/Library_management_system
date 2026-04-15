import React, { useState, useEffect } from 'react';
import { issueBook, getBooks, getStudents, getPendingRequests, handleBookRequest } from '../services/api';
import Navbar from '../components/Navbar';

export default function IssueBook() {
    const [books, setBooks] = useState([]);
    const [students, setStudents] = useState([]);
    const [requests, setRequests] = useState([]);
    const [bookId, setBookId] = useState('');
    const [studentId, setStudentId] = useState('');
    const [msg, setMsg] = useState({ text: '', type: '' });
    const [loadingReqs, setLoadingReqs] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [bRes, sRes, reqRes] = await Promise.all([
                getBooks(),
                getStudents(),
                getPendingRequests()
            ]);

            setBooks(bRes.data.filter(b => b.available_copies > 0));
            setStudents(sRes.data);
            setRequests(reqRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingReqs(false);
        }
    };

    const handleIssue = async (e) => {
        e.preventDefault();
        if (!bookId || !studentId) {
            setMsg({ text: 'Please select both a student and a book.', type: 'error' });
            return;
        }

        try {
            const res = await issueBook({ book_id: parseInt(bookId), student_id: parseInt(studentId) });
            setMsg({ text: res.data.message || 'Book issued successfully!', type: 'success' });
            setBookId('');
            setStudentId('');
            fetchData(); // Refresh available books
        } catch (err) {
            setMsg({ text: err.response?.data?.message || 'Failed to issue book.', type: 'error' });
        }
    };

    const handleAction = async (requestId, action) => {
        try {
            const res = await handleBookRequest(requestId, action);
            setMsg({ text: res.data.message, type: 'success' });
            fetchData();
        } catch (err) {
            setMsg({ text: err.response?.data?.message || 'Error processing request', type: 'error' });
        }
    }

    return (
        <div className="page-container">
            <Navbar />
            <div className="content">
                <h1 className="page-title">Issue Books</h1>

                {msg.text && (
                    <div className={`alert-message ${msg.type}`}>
                        {msg.text}
                    </div>
                )}

                {/* Pending Requests Section */}
                <div className="table-container" style={{ marginBottom: '4rem' }}>
                    <h2>Pending Student Requests</h2>
                    {loadingReqs ? <p>Loading requests...</p> : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Student</th>
                                    <th>Book Requested</th>
                                    <th>Copies Left</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.length > 0 ? requests.map(req => (
                                    <tr key={req.request_id}>
                                        <td>
                                            <strong>{req.student_name}</strong>
                                            <div style={{ fontSize: '0.8rem', color: 'gray' }}>{req.student_email}</div>
                                        </td>
                                        <td>{req.title}</td>
                                        <td>
                                            <span style={{ color: req.available_copies > 0 ? 'inherit' : 'red' }}>
                                                {req.available_copies}
                                            </span>
                                        </td>
                                        <td>{new Date(req.request_date).toLocaleDateString()}</td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                <button
                                                    className="return-action-btn"
                                                    disabled={req.available_copies <= 0}
                                                    onClick={() => handleAction(req.request_id, 'approved')}
                                                    style={{ opacity: req.available_copies <= 0 ? 0.5 : 1 }}
                                                >
                                                    Approve & Issue
                                                </button>
                                                <button
                                                    className="return-action-btn"
                                                    style={{ background: 'var(--error-bg)', color: 'var(--error)', borderColor: 'var(--error)' }}
                                                    onClick={() => handleAction(req.request_id, 'rejected')}
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="text-center">No pending book requests! 🎉</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>

                <p className="subtitle">Or manually select a student and a book to issue below.</p>

                <form onSubmit={handleIssue} className="elegant-form">
                    <div className="input-group">
                        <label>Select Student</label>
                        <select value={studentId} onChange={(e) => setStudentId(e.target.value)} required>
                            <option value="">-- Choose Student --</option>
                            {students.map(s => <option key={s.student_id} value={s.student_id}>{s.name} ({s.department})</option>)}
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Select Book</label>
                        <select value={bookId} onChange={(e) => setBookId(e.target.value)} required>
                            <option value="">-- Choose Book --</option>
                            {books.map(b => <option key={b.book_id} value={b.book_id}>{b.title} by {b.author}</option>)}
                        </select>
                    </div>

                    <button type="submit" className="submit-btn mt-2">Issue Book Manually</button>
                </form>
            </div>
        </div>
    );
}

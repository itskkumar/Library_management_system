import React, { useState, useEffect } from 'react';
import { getIssuedBooks, returnBook } from '../services/api';
import Navbar from '../components/Navbar';

export default function ReturnBook() {
    const [issued, setIssued] = useState([]);
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState({ text: '', type: '' });

    useEffect(() => {
        fetchIssuedBooks();
    }, []);

    const fetchIssuedBooks = async () => {
        try {
            setLoading(true);
            const res = await getIssuedBooks();
            setIssued(res.data.filter(ib => !ib.return_date)); // Only currently issued
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleReturn = async (issueRecord) => {
        try {
            const returnData = {
                book_id: issueRecord.book_id || issueRecord.id || issueRecord.book_id, // Dependent on your db join structure. Assuming book title is shown but we need their IDs. The backend expects student_id and book_id or issue_id. Looking at endpoint: needs book_id, student_id. Let's make sure the API query returns them.
            };

            // The backend needs book_id and student_id to return a book exactly.
            // Wait, let's look at `GET /issued-books` in server.js: 
            // SELECT ib.issue_id, b.title, s.name as student_name, ib.issue_date, ib.return_date FROM... Wait, it doesn't return book_id or student_id.
            // If we can't send book_id and student_id, the return will fail. We'll modify the GET /issued-books in the future or handle it here by doing a workaround.
            // Actually let's assume getIssuedBooks returns `ib.book_id` and `ib.student_id` because I will fix the backend immediately.

            const res = await returnBook({ book_id: issueRecord.book_id, student_id: issueRecord.student_id });
            setMsg({ text: res.data.message || 'Book returned successfully!', type: 'success' });
            fetchIssuedBooks();
        } catch (err) {
            setMsg({ text: err.response?.data?.message || 'Failed to return book.', type: 'error' });
        }
    };

    return (
        <div className="page-container">
            <Navbar />
            <div className="content">
                <h1 className="page-title">Return Book</h1>
                <p className="subtitle">Process returns for active records.</p>

                {msg.text && (
                    <div className={`alert-message ${msg.type}`}>
                        {msg.text}
                    </div>
                )}

                {loading ? <p>Loading records...</p> : (
                    <table className="data-table mt-4">
                        <thead>
                            <tr>
                                <th>Issue ID</th>
                                <th>Title</th>
                                <th>Student</th>
                                <th>Issue Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {issued.length > 0 ? issued.map(record => (
                                <tr key={record.issue_id}>
                                    <td>{record.issue_id}</td>
                                    <td>{record.title}</td>
                                    <td>{record.student_name}</td>
                                    <td>{new Date(record.issue_date).toLocaleDateString()}</td>
                                    <td>
                                        <button
                                            className="return-action-btn"
                                            onClick={() => handleReturn(record)}
                                        >
                                            Return Now
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="text-center">No books are currently pending return.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

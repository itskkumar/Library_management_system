import React, { useEffect, useState } from 'react';
import { getAdminStats, getIssuedBooks } from '../services/api';
import Navbar from '../components/Navbar';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ totalBooks: 0, totalStudents: 0, issuedBooks: 0 });
    const [recentIssues, setRecentIssues] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const statsRes = await getAdminStats();
            setStats(statsRes);

            const issueRes = await getIssuedBooks();
            setRecentIssues(issueRes.data);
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
                <h1 className="page-title">Admin Dashboard</h1>

                {loading ? <p>Loading statistics...</p> : (
                    <>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <h3>Total Books</h3>
                                <p className="stat-number">{stats.totalBooks}</p>
                            </div>
                            <div className="stat-card">
                                <h3>Total Students</h3>
                                <p className="stat-number">{stats.totalStudents}</p>
                            </div>
                            <div className="stat-card">
                                <h3>Currently Issued</h3>
                                <p className="stat-number">{stats.issuedBooks}</p>
                            </div>
                        </div>

                        <div className="table-container">
                            <h2>Recent Issued Books</h2>
                            {recentIssues.length > 0 ? (
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Title</th>
                                            <th>Student</th>
                                            <th>Issue Date</th>
                                            <th>Return Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentIssues.map(issue => (
                                            <tr key={issue.issue_id}>
                                                <td>{issue.title}</td>
                                                <td>{issue.student_name}</td>
                                                <td>{new Date(issue.issue_date).toLocaleDateString()}</td>
                                                <td>{issue.return_date ? new Date(issue.return_date).toLocaleDateString() : 'Pending'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p>No books are currently issued.</p>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

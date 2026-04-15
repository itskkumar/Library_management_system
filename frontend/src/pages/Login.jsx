import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin, loginStudent } from '../services/api';

export default function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (role === 'admin') {
            try {
                const res = await loginAdmin(email, password);
                if (res.data.message === 'Admin login success') {
                    localStorage.setItem('role', 'admin');
                    navigate('/admin');
                }
            } catch (err) {
                setError('Invalid admin credentials.');
            }
        } else {
            // Student Login
            if (!email) {
                return setError('Please enter your email.');
            }
            try {
                await loginStudent(email);
                localStorage.setItem('role', 'student');
                localStorage.setItem('studentEmail', email);
                navigate('/student');
            } catch (err) {
                setError(err.response?.data?.message || 'Student account not found in system.');
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="login-title">Library Login</h1>
                <div className="role-selector">
                    <button
                        className={`role-btn ${role === 'student' ? 'active' : ''}`}
                        onClick={() => setRole('student')}
                        type="button"
                    >
                        Student
                    </button>
                    <button
                        className={`role-btn ${role === 'admin' ? 'active' : ''}`}
                        onClick={() => setRole('admin')}
                        type="button"
                    >
                        Admin
                    </button>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    {role === 'admin' && (
                        <div className="input-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                    )}

                    {error && <p className="error-text">{error}</p>}

                    <button type="submit" className="submit-btn">Login as {role === 'admin' ? 'Admin' : 'Student'}</button>
                </form>
            </div>
        </div>
    );
}

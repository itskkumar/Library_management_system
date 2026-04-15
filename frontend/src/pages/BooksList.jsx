import React, { useEffect, useState } from 'react';
import { getBooks, addBook } from '../services/api';
import Navbar from '../components/Navbar';

export default function BooksList() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    // New book form state
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [publisher, setPublisher] = useState('');
    const [category, setCategory] = useState('');
    const [totalCopies, setTotalCopies] = useState(1);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const res = await getBooks();
            setBooks(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddBook = async (e) => {
        e.preventDefault();
        try {
            const newBook = {
                title,
                author,
                publisher,
                category,
                total_copies: parseInt(totalCopies),
                available_copies: parseInt(totalCopies)
            };
            await addBook(newBook);
            setMessage('Book added successfully!');
            setShowForm(false);
            setTitle(''); setAuthor(''); setPublisher(''); setCategory(''); setTotalCopies(1);
            fetchBooks();
        } catch (err) {
            setMessage('Error adding book: ' + err.message);
        }
    };

    return (
        <div className="page-container">
            <Navbar />
            <div className="content">
                <div className="flex-header">
                    <h1 className="page-title">Manage Books</h1>
                    <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
                        {showForm ? 'Cancel' : '+ Add New Book'}
                    </button>
                </div>

                {message && <p className="alert-message">{message}</p>}

                {showForm && (
                    <form onSubmit={handleAddBook} className="elegant-form">
                        <h2>Add New Book</h2>
                        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
                        <input placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} required />
                        <input placeholder="Publisher" value={publisher} onChange={e => setPublisher(e.target.value)} required />
                        <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} required />
                        <input type="number" placeholder="Total Copies" value={totalCopies} onChange={e => setTotalCopies(e.target.value)} required min="1" />
                        <button type="submit" className="submit-btn mt-2">Save Book</button>
                    </form>
                )}

                {loading ? <p>Loading books...</p> : (
                    <table className="data-table mt-4">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Category</th>
                                <th>Total</th>
                                <th>Available</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map(book => (
                                <tr key={book.book_id}>
                                    <td>{book.book_id}</td>
                                    <td>{book.title}</td>
                                    <td>{book.author}</td>
                                    <td>{book.category}</td>
                                    <td>{book.total_copies}</td>
                                    <td>{book.available_copies}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

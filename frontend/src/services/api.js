import axios from 'axios';

// Prefer env-provided API base to avoid localhost breakage on other devices.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const loginAdmin = async (email, password) => {
    return await axios.post(`${API_URL}/admin/login`, { email, password });
};

export const loginStudent = async (email) => {
    return await axios.post(`${API_URL}/student/login`, { email });
};

export const getBooks = async () => {
    return await axios.get(`${API_URL}/books`);
};

export const searchBooks = async (query) => {
    return await axios.get(`${API_URL}/books/search?q=${query}`);
};

export const addBook = async (bookData) => {
    return await axios.post(`${API_URL}/books`, bookData);
};

export const issueBook = async (issueData) => {
    return await axios.post(`${API_URL}/issue-book`, issueData);
};

export const returnBook = async (returnData) => {
    return await axios.post(`${API_URL}/return-book`, returnData);
};

export const getIssuedBooks = async () => {
    return await axios.get(`${API_URL}/issued-books`);
};

export const getAdminStats = async () => {
    const [books, students, issued] = await Promise.all([
        axios.get(`${API_URL}/admin/total-books`),
        axios.get(`${API_URL}/admin/total-students`),
        axios.get(`${API_URL}/admin/issued-books`),
    ]);
    return {
        totalBooks: books.data.total,
        totalStudents: students.data.total,
        issuedBooks: issued.data.total,
    };
};

export const getStudents = async () => {
    return await axios.get(`${API_URL}/students`);
};

export const requestBook = async (requestData) => {
    return await axios.post(`${API_URL}/request-book`, requestData);
};

export const getPendingRequests = async () => {
    return await axios.get(`${API_URL}/admin/book-requests`);
};

export const handleBookRequest = async (request_id, action) => {
    return await axios.post(`${API_URL}/admin/handle-request`, { request_id, action });
};

export const getStudentRequests = async (email) => {
    return await axios.get(`${API_URL}/student/book-requests/${email}`);
};

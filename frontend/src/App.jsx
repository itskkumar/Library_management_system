import React, { useState, useEffect, useMemo } from 'react';
import {
  Book, Users, BookOpen, Search, Bell, Menu, X, LayoutDashboard,
  Library, UserCircle, Clock, CheckCircle, AlertCircle, TrendingUp,
  MoreVertical, Plus, Hash, BookType, User, Layers, Save, CheckCircle2,
  XCircle, UserPlus, GraduationCap, LogIn, Mail, Lock, LogOut,
  Send, Bookmark, UserCheck, Phone, MapPin, BadgeCheck
} from 'lucide-react';

import {
  loginAdmin, loginStudent, getBooks, getStudents, addBook, getIssuedBooks,
  issueBook, returnBook, requestBook, getPendingRequests, handleBookRequest, getStudentRequests
} from './services/api';
import axios from 'axios';

// --- Shared UI Components ---
const GlassCard = ({ children, className = "" }) => (
  <div className={`bg-white/80 backdrop-blur-md border border-white/40 shadow-xl shadow-slate-200/50 rounded-[2rem] ${className}`}>
    {children}
  </div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full gap-3 px-4 py-3 text-sm font-medium transition-all duration-300 rounded-2xl group ${active
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
      }`}
  >
    <Icon size={20} className={active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'} />
    <span>{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-sm" />}
  </button>
);

// --- Login & Registration Component ---
const LoginScreen = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', department: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (mode === 'login') {
        if (role === 'admin') {
          const res = await loginAdmin(formData.email, formData.password);
          if (res.data.message === 'Admin login success') {
            onLogin('admin', formData.email, res.data.admin);
          }
        } else {
          const res = await loginStudent(formData.email);
          if (res.data.message === 'Student login success') {
            onLogin('student', formData.email, res.data.student);
          }
        }
      } else {
        // Register Student
        await onRegister(formData);
        setMode('login');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication error.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#F8FAFC] overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-200/30 rounded-full blur-[120px]" />

      <GlassCard className={`w-full max-w-md p-10 border-indigo-100/50 shadow-2xl z-10 mx-4 transition-all duration-500 overflow-y-auto max-h-[90vh] ${mode === 'register' ? 'max-w-xl' : 'max-w-md'}`}>
        <div className="flex flex-col items-center text-center mb-8">
          <div className="p-4 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-200 mb-6">
            <Library className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
            {mode === 'login' ? 'Lumina Library' : 'Student Registration'}
          </h1>
          <p className="text-slate-500 font-medium text-sm px-6">
            {mode === 'login' ? 'Intelligent resource management system.' : 'Complete your profile to join our digital library.'}
          </p>
        </div>

        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
          <button type="button" onClick={() => { setMode('login'); setError(''); }} className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'login' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Sign In</button>
          <button type="button" onClick={() => { setMode('register'); setRole('student'); setError(''); }} className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'register' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>Register</button>
        </div>

        {mode === 'login' && (
          <div className="flex bg-slate-50 border border-slate-100 p-1 rounded-xl mb-6">
            <button type="button" onClick={() => setRole('student')} className={`flex-1 py-2 text-[9px] font-black uppercase tracking-tighter rounded-lg transition-all ${role === 'student' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}>Student Role</button>
            <button type="button" onClick={() => setRole('admin')} className={`flex-1 py-2 text-[9px] font-black uppercase tracking-tighter rounded-lg transition-all ${role === 'admin' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}>Admin Role</button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className={`grid grid-cols-1 ${mode === 'register' ? 'sm:grid-cols-2' : ''} gap-4`}>
            {mode === 'register' && (
              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative group">
                  <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input type="text" placeholder="Full name" required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-indigo-50 transition-all" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                </div>
              </div>
            )}

            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                <input
                  type={role === 'admin' && mode === 'login' ? 'email' : 'email'}
                  placeholder={role === 'admin' && mode === 'login' ? 'admin@library.com' : 'you@uni.edu'}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-indigo-50 transition-all"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {role === 'admin' && mode === 'login' && (
              <div className="space-y-1.5 sm:col-span-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                  <input type="password" placeholder="••••••••" required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-indigo-50 transition-all" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                </div>
              </div>
            )}

            {mode === 'register' && (
              <>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                    <input type="text" placeholder="e.g. CSE" required className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm outline-none focus:ring-4 focus:ring-indigo-50 transition-all" value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} />
                  </div>
                </div>
              </>
            )}
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-600 text-xs font-bold animate-in fade-in duration-200">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <button type="submit" disabled={isLoading} className={`w-full py-4 text-white rounded-2xl font-black text-sm shadow-xl transition-all flex items-center justify-center gap-3 mt-4 active:scale-95 disabled:opacity-70 ${mode === 'register' ? 'bg-violet-600 shadow-violet-200' : 'bg-indigo-600 shadow-indigo-200'}`}>
            {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{mode === 'login' ? <LogIn size={18} /> : <UserCheck size={18} />}{mode === 'login' ? 'Login Portal' : 'Register Member'}</>}
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [auth, setAuth] = useState({ isAuthenticated: false, role: '', email: '', userDetails: null });
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [requests, setRequests] = useState([]);
  const [activeLoans, setActiveLoans] = useState([]);
  const [adminStats, setAdminStats] = useState({ total_books: 0, total_students: 0, issued_books: 0 });

  const [showAddModal, setShowAddModal] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', publisher: '', category: '', totalCopies: 1 });
  const [manualIssue, setManualIssue] = useState({ bookId: '', studentId: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const fetchGlobalData = async () => {
    setLoading(true);
    try {
      // If Admin, fetch admin panel data
      if (auth.role === 'admin') {
        const [bRes, sRes, reqRes, aRes, statBook, statStud, statIssued] = await Promise.all([
          getBooks(),
          getStudents(),
          getPendingRequests(),
          getIssuedBooks(),
          axios.get('http://localhost:5000/admin/total-books'),
          axios.get('http://localhost:5000/admin/total-students'),
          axios.get('http://localhost:5000/admin/issued-books')
        ]);
        setBooks(bRes.data);
        setStudents(sRes.data);
        setRequests(reqRes.data);
        setActiveLoans(aRes.data.filter(l => !l.return_date)); // only active
        setAdminStats({
          total_books: statBook.data.total,
          total_students: statStud.data.total,
          issued_books: statIssued.data.total
        });
      } else {
        // If Student, fetch student dashboard data
        const [bRes, reqRes, aRes] = await Promise.all([
          getBooks(),
          getStudentRequests(auth.email),
          getIssuedBooks(),
        ]);
        setBooks(bRes.data);
        setRequests(reqRes.data);
        setActiveLoans(aRes.data.filter(l => l.student_email === auth.email && !l.return_date));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Run on initial login
  useEffect(() => {
    if (auth.isAuthenticated) {
      fetchGlobalData();
    }
  }, [auth.isAuthenticated, auth.role]); // added dependency correctly

  // Toast auto-hide
  useEffect(() => {
    if (msg.text) {
      const timer = setTimeout(() => setMsg({ text: '', type: '' }), 4000);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  // Auth Functions
  const handleLogin = (role, email, userDetails) => {
    setAuth({ isAuthenticated: true, role, email, userDetails });
    setActiveTab(role === 'admin' ? 'overview' : 'catalog');
  };

  const handleRegister = async (data) => {
    try {
      await axios.post('http://localhost:5000/students', { name: data.name, email: data.email, department: data.department });
      setMsg({ text: 'Registration successful! You can now log in.', type: 'success' });
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Error registering', type: 'error' });
    }
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, role: '', email: '', userDetails: null });
    setActiveTab('overview');
  };

  // Admin Actions
  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await addBook({
        title: newBook.title,
        author: newBook.author,
        publisher: newBook.publisher,
        category: newBook.category,
        total_copies: parseInt(newBook.totalCopies),
        available_copies: parseInt(newBook.totalCopies)
      });
      setNewBook({ title: '', author: '', publisher: '', category: '', totalCopies: 1 });
      setShowAddModal(false);
      setMsg({ text: 'Catalog entry saved.', type: 'success' });
      fetchGlobalData();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Failed to add book', type: 'error' });
    }
  };

  const handleManualIssue = async (e) => {
    e.preventDefault();
    if (!manualIssue.bookId || !manualIssue.studentId) return;
    try {
      await issueBook({ book_id: parseInt(manualIssue.bookId), student_id: parseInt(manualIssue.studentId) });
      setMsg({ text: `Loan confirmed.`, type: 'success' });
      setManualIssue({ bookId: '', studentId: '' });
      fetchGlobalData();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Issue failed', type: 'error' });
    }
  };

  const handleReturn = async (loan) => {
    try {
      await returnBook({ book_id: loan.book_id, student_id: loan.student_id });
      setMsg({ text: 'Book returned to collection.', type: 'success' });
      fetchGlobalData();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Return failed', type: 'error' });
    }
  };

  const handleRequestAction = async (id, action) => {
    try {
      await handleBookRequest(id, action);
      setMsg({ text: action === 'approved' ? 'Request issued.' : 'Request declined.', type: action === 'approved' ? 'success' : 'error' });
      fetchGlobalData();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Action failed', type: 'error' });
    }
  };

  // Student Actions
  const handleStudentRequest = async (book) => {
    try {
      await requestBook({ book_id: book.book_id, student_email: auth.email });
      setMsg({ text: `Reserved "${book.title}".`, type: 'success' });
      fetchGlobalData();
    } catch (err) {
      setMsg({ text: err.response?.data?.message || 'Request failed', type: 'error' });
    }
  };

  const filteredBooks = useMemo(() => {
    return books.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.author.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [books, searchQuery]);

  if (!auth.isAuthenticated) return <LoginScreen onLogin={handleLogin} onRegister={handleRegister} registeredStudents={students} />;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">

      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white/70 backdrop-blur-xl border-r border-slate-200 p-6 transition-transform duration-500 ease-in-out lg:translate-x-0 lg:static ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="p-2 bg-indigo-600 rounded-2xl shadow-lg"><Library className="text-white" size={24} /></div>
          <span className="text-xl font-black tracking-tight text-slate-800 uppercase">Lumina</span>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden p-2 text-slate-400"><X size={20} /></button>
        </div>

        <div className="space-y-2">
          <p className="px-4 mb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{auth.role.toUpperCase()} PORTAL</p>
          {auth.role === 'admin' ? (
            <>
              <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'overview'} onClick={() => { setActiveTab('overview'); setSidebarOpen(false); }} />
              <SidebarItem icon={Book} label="Collection" active={activeTab === 'inventory'} onClick={() => { setActiveTab('inventory'); setSidebarOpen(false); }} />
              <SidebarItem icon={BookOpen} label="Circulation" active={activeTab === 'issue'} onClick={() => { setActiveTab('issue'); setSidebarOpen(false); }} />
            </>
          ) : (
            <>
              <SidebarItem icon={Library} label="Library Catalog" active={activeTab === 'catalog'} onClick={() => { setActiveTab('catalog'); setSidebarOpen(false); }} />
              <SidebarItem icon={Bookmark} label="My Records" active={activeTab === 'my_activity'} onClick={() => { setActiveTab('my_activity'); setSidebarOpen(false); }} />
            </>
          )}
        </div>

        <div className="mt-auto space-y-4 fixed bottom-6 w-60">
          <GlassCard className="p-4 bg-indigo-50 border-indigo-100 !rounded-3xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center"><BadgeCheck size={20} className="text-indigo-600" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-none mb-1">Authenticated</p>
                <p className="text-sm font-bold text-slate-900 truncate">{auth.userDetails?.name || 'Admin'}</p>
              </div>
            </div>
          </GlassCard>
          <button onClick={handleLogout} className="flex items-center w-full gap-3 px-4 py-3 text-sm font-bold text-rose-500 hover:bg-rose-50 transition-all rounded-2xl"><LogOut size={20} /><span>Sign Out</span></button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-4 lg:p-10 lg:pl-10 space-y-10 overflow-auto pb-24">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-3 bg-white rounded-2xl shadow-sm border border-slate-100"><Menu size={20} /></button>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-slate-900 uppercase">{activeTab.replace('_', ' ')}</h1>
              <p className="text-slate-500 font-medium">
                {auth.role === 'student' ? `${auth.userDetails?.department || 'Member'} Portal` : 'Administrator Control Panel'}
              </p>
            </div>
          </div>
          {(activeTab === 'inventory' || activeTab === 'catalog') && (
            <div className="relative w-full sm:w-72">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search collection..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-50 outline-none transition-all shadow-sm" />
            </div>
          )}
        </header>

        {msg.text && (
          <div className={`p-4 rounded-2xl border flex items-center gap-3 animate-in slide-in-from-top duration-300 ${msg.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-rose-50 border-rose-100 text-rose-700'}`}>
            {msg.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-bold">{msg.text}</span>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">{[1, 2, 3, 4].map(i => <div key={i} className="h-40 bg-white rounded-[2rem] border border-slate-100 shadow-sm" />)}</div>
        ) : (
          <>
            {auth.role === 'student' && activeTab === 'my_activity' && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <GlassCard className="p-6">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Borrowed Books</h3>
                    <div className="flex items-end gap-2"><p className="text-4xl font-black text-slate-900">{activeLoans.length}</p></div>
                  </GlassCard>
                  <GlassCard className="p-6">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Requests</h3>
                    <div className="flex items-end gap-2"><p className="text-4xl font-black text-slate-900">{requests.length}</p></div>
                  </GlassCard>
                  <GlassCard className="p-6">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Department</h3>
                    <div className="flex items-end gap-2"><p className="text-2xl font-black text-emerald-600">{auth.userDetails?.department || 'N/A'}</p></div>
                  </GlassCard>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <GlassCard className="p-8">
                    <h2 className="text-xl font-black mb-6 uppercase tracking-tight">Active Loans</h2>
                    <div className="space-y-4">
                      {activeLoans.length > 0 ? activeLoans.map((loan, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                          <div className="flex items-center gap-4">
                            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Book size={18} /></div>
                            <div><p className="font-bold text-slate-900 text-sm">{loan.title}</p><p className="text-[10px] text-slate-500 uppercase tracking-tighter">Borrowed {new Date(loan.issue_date).toLocaleDateString()}</p></div>
                          </div>
                          <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase">Issued</span>
                        </div>
                      )) : <p className="text-sm text-slate-400 italic">No books currently held.</p>}
                    </div>
                  </GlassCard>
                  <GlassCard className="p-8">
                    <h2 className="text-xl font-black mb-6 flex items-center gap-2 uppercase tracking-tight">Status Feed</h2>
                    <div className="space-y-4">
                      {requests.length > 0 ? requests.map((req, idx) => (
                        <div key={idx} className={`flex items-center justify-between p-4 rounded-2xl border ${req.status === 'approved' ? 'bg-emerald-50/50 border-emerald-100' : req.status === 'rejected' ? 'bg-rose-50/50 border-rose-100' : 'bg-amber-50/30 border-amber-100/50'}`}>
                          <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-lg ${req.status === 'pending' ? 'bg-amber-100 text-amber-600' : 'bg-white text-slate-400'}`}><Bell size={18} /></div>
                            <div><p className="font-bold text-slate-800 text-sm">{req.title}</p><p className="text-[10px] uppercase tracking-tighter opacity-70">Requested {new Date(req.request_date).toLocaleDateString()}</p></div>
                          </div>
                          <span className={`text-[10px] font-black uppercase ${req.status === 'approved' ? 'text-emerald-600' : req.status === 'rejected' ? 'text-rose-600' : 'text-amber-600'}`}>{req.status}</span>
                        </div>
                      )) : <p className="text-sm text-slate-400 italic">No active requests.</p>}
                    </div>
                  </GlassCard>
                </div>
              </div>
            )}

            {auth.role === 'student' && activeTab === 'catalog' && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredBooks.map((book) => (
                  <GlassCard key={book.book_id} className="p-6 group hover:-translate-y-1 transition-all">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all"><Book size={24} /></div>
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${book.available_copies > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {book.available_copies > 0 ? `${book.available_copies} In Stock` : 'Out of Stock'}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 tracking-tight leading-tight mb-1">{book.title}</h3>
                    <p className="text-sm text-slate-500 font-medium mb-4">{book.author}</p>
                    <button onClick={() => handleStudentRequest(book)} disabled={book.available_copies === 0} className={`w-full py-3 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-2 ${book.available_copies > 0 ? 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-700' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
                      <Send size={14} /> Reserve Copy
                    </button>
                  </GlassCard>
                ))}
              </div>
            )}

            {auth.role === 'admin' && activeTab === 'overview' && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <GlassCard className="p-6 group hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-6"><div className="p-4 rounded-[1.2rem] bg-indigo-500 text-white shadow-lg"><Book size={24} /></div></div>
                    <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Total Books</h3><p className="text-4xl font-black text-slate-900">{adminStats.total_books}</p>
                  </GlassCard>
                  <GlassCard className="p-6 group hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-6"><div className="p-4 rounded-[1.2rem] bg-violet-500 text-white shadow-lg"><Users size={24} /></div></div>
                    <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Total Students</h3><p className="text-4xl font-black text-slate-900">{adminStats.total_students}</p>
                  </GlassCard>
                  <GlassCard className="p-6 group hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-6"><div className="p-4 rounded-[1.2rem] bg-emerald-500 text-white shadow-lg"><BookOpen size={24} /></div></div>
                    <h3 className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">Total Issued</h3><p className="text-4xl font-black text-slate-900">{adminStats.issued_books}</p>
                  </GlassCard>
                </div>
                <GlassCard className="p-8"><h2 className="text-xl font-black mb-6 uppercase tracking-tight">Active Circulars</h2><div className="space-y-6">
                  {activeLoans.length > 0 ? activeLoans.map((item, idx) => (
                    <div key={item.issue_id} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center font-black text-indigo-600 text-[10px] overflow-hidden">
                          {item.student_name[0]}{item.student_name[1]}
                        </div>
                        <div><p className="font-bold text-slate-900">{item.student_name}</p><p className="text-xs text-slate-500">Issued <span className="text-indigo-600 font-medium">"{item.title}"</span></p></div>
                      </div>
                      <p className="text-xs font-bold text-slate-400">{new Date(item.issue_date).toLocaleDateString()}</p>
                    </div>
                  )) : <p>No active loans.</p>}
                </div></GlassCard>
              </div>
            )}

            {auth.role === 'admin' && activeTab === 'inventory' && (
              <GlassCard className="overflow-hidden border-none pb-12">
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white/50"><h2 className="text-xl font-black text-slate-900 uppercase">Collection Audit</h2><button onClick={() => setShowAddModal(true)} className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2 px-6 font-bold text-xs"><Plus size={16} /> New Asset</button></div>
                <div className="overflow-x-auto"><table className="w-full text-left"><thead><tr className="bg-slate-50/50"><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">UID</th><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">Book Details</th><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">Availability</th></tr></thead><tbody className="divide-y divide-slate-100">
                  {filteredBooks.map((book) => (<tr key={book.book_id} className="group hover:bg-slate-50/80 transition-all"><td className="px-8 py-6 text-sm font-bold text-slate-400">#{book.book_id}</td><td className="px-8 py-6"><div><p className="font-black text-slate-900 leading-tight">{book.title}</p><p className="text-xs text-slate-500 font-medium">{book.author}</p></div></td><td className="px-8 py-6"><div className="flex flex-col gap-1.5 w-32"><div className="flex justify-between text-[10px] font-bold"><span className="text-indigo-600">{book.available_copies} In</span><span className="text-slate-400">{book.total_copies} Tot</span></div><div className="h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 rounded-full transition-all duration-1000" style={{ width: `${(book.available_copies / book.total_copies) * 100}%` }} /></div></div></td></tr>))}
                </tbody></table></div>
              </GlassCard>
            )}

            {auth.role === 'admin' && activeTab === 'issue' && (
              <div className="space-y-12 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2 space-y-12">
                    <section className="space-y-6">
                      <div className="flex items-center justify-between px-2"><h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2 uppercase">Requests</h2><span className="bg-amber-100 text-amber-700 text-[10px] font-black px-3 py-1 rounded-full uppercase">{requests.length} Pending</span></div>
                      <div className="grid grid-cols-1 gap-4">{requests.length > 0 ? requests.map((req) => (
                        <GlassCard key={req.request_id} className="p-6 border-none shadow-lg group"><div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"><div className="flex items-center gap-4"><div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shadow-inner"><UserCircle size={24} /></div><div><h3 className="font-black text-slate-900 leading-none mb-1">{req.student_name}</h3><p className="text-[10px] text-slate-500 uppercase tracking-tighter">{req.student_email}</p></div></div><div className="flex-1 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 group-hover:border-indigo-100 transition-colors"><div className="flex items-center justify-between"><span className="text-sm font-bold text-slate-700 italic">"{req.title}"</span><span className={`text-[10px] font-black px-2 py-0.5 rounded ${req.available_copies > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>{req.available_copies} Left</span></div></div><div className="flex items-center gap-2"><button onClick={() => handleRequestAction(req.request_id, 'approved')} disabled={req.available_copies <= 0} className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all disabled:opacity-30"><CheckCircle2 size={20} /></button><button onClick={() => handleRequestAction(req.request_id, 'rejected')} className="p-3 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all"><XCircle size={20} /></button></div></div></GlassCard>
                      )) : (<div className="p-12 text-center bg-white/30 border-2 border-dashed border-slate-200 rounded-[2rem] text-slate-400 font-bold text-sm uppercase">No pending entries</div>)}</div>
                    </section>
                    <section className="space-y-6">
                      <div className="flex items-center justify-between px-2"><h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2 uppercase">Active Loans</h2></div>
                      <div className="overflow-hidden bg-white/50 border border-slate-100 rounded-[2rem] shadow-xl"><table className="w-full text-left"><thead><tr className="bg-slate-50/50"><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student</th><th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Book</th><th className="px-8 py-5 text-right"></th></tr></thead><tbody className="divide-y divide-slate-100">{activeLoans.length > 0 ? activeLoans.map((loan) => (
                        <tr key={loan.issue_id} className="group hover:bg-white transition-all"><td className="px-8 py-5"><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-black text-indigo-600 uppercase">{loan.student_name[0]}{loan.student_name[1]}</div><span className="font-bold text-slate-800 text-sm">{loan.student_name}</span></div></td><td className="px-8 py-5 font-bold text-slate-700 text-sm italic">"{loan.title}"</td><td className="px-8 py-5 text-right"><button onClick={() => handleReturn(loan)} className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-indigo-600 transition-all">Mark Return</button></td></tr>
                      )) : (<tr><td colSpan="3" className="p-12 text-center text-slate-400 font-bold italic text-sm">No outstanding loans.</td></tr>)}</tbody></table></div>
                    </section>
                  </div>
                  <div className="space-y-6">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight px-2 uppercase">Quick Issue</h2>
                    <GlassCard className="p-8 sticky top-10 border-indigo-100"><form onSubmit={handleManualIssue} className="space-y-6"><div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Student</label><div className="relative"><GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><select className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-50 outline-none appearance-none transition-all cursor-pointer" value={manualIssue.studentId} onChange={e => setManualIssue({ ...manualIssue, studentId: e.target.value })}><option value="">Select Member</option>{students.map(s => <option key={s.student_id} value={s.student_id}>{s.name} ({s.department})</option>)}</select></div></div><div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Asset</label><div className="relative"><BookType className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><select className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-50 outline-none appearance-none transition-all cursor-pointer" value={manualIssue.bookId} onChange={e => setManualIssue({ ...manualIssue, bookId: e.target.value })}><option value="">Select Book</option>{books.filter(b => b.available_copies > 0).map(b => (<option key={b.book_id} value={b.book_id}>{b.title} ({b.available_copies} In)</option>))}</select></div></div><button type="submit" className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 group"><UserPlus size={20} className="group-hover:scale-110 transition-transform" />Complete Entry</button></form></GlassCard>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Add Book Modal (Inventory) */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"><GlassCard className="w-full max-w-xl p-8 animate-in zoom-in-95 border-indigo-100/50 shadow-2xl"><div className="flex justify-between items-center mb-8"><div className="flex items-center gap-3"><div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl"><BookOpen size={20} /></div><h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Audit New Asset</h2></div><button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"><X size={20} /></button></div><form onSubmit={handleAddBook} className="grid grid-cols-1 md:grid-cols-2 gap-6"><div className="md:col-span-2"><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Asset Title</label><div className="relative"><BookType className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} /><input className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-50 transition-all outline-none" placeholder="Resource title" required value={newBook.title} onChange={e => setNewBook({ ...newBook, title: e.target.value })} /></div></div><div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Author</label><div className="relative"><User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-50 transition-all outline-none" placeholder="Author name" required value={newBook.author} onChange={e => setNewBook({ ...newBook, author: e.target.value })} /></div></div><div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Category</label><div className="relative"><Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-50 transition-all outline-none" placeholder="Sci-Fi, Tech..." required value={newBook.category} onChange={e => setNewBook({ ...newBook, category: e.target.value })} /></div></div><div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Total Stock</label><div className="relative"><Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input type="number" min="1" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-50 transition-all outline-none" placeholder="Qty" required value={newBook.totalCopies} onChange={e => setNewBook({ ...newBook, totalCopies: e.target.value })} /></div></div><div className="md:col-span-2 pt-4 flex gap-4"><button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition-all">Cancel</button><button type="submit" className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"><Save size={18} />Record Asset</button></div></form></GlassCard></div>
      )}

    </div>
  );
}

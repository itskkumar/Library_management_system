import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Library, LogOut, Menu, X, LayoutDashboard, BookOpen, Send, RotateCcw } from 'lucide-react';

export default function Navbar() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');
    const email = localStorage.getItem('studentEmail');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('role');
        localStorage.removeItem('studentEmail');
        navigate('/');
    };

    return (
        <nav className="library-header sticky top-0 z-40 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo & Branding */}
                    <Link to={role === 'admin' ? '/admin' : '/student'} className="flex items-center gap-3 group">
                        <div className="p-2 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 group-hover:shadow-lg group-hover:shadow-amber-500/30 transition-all">
                            <Library size={24} className="text-slate-900" />
                        </div>
                        <div className="hidden sm:flex flex-col">
                            <span className="library-header h1 m-0 text-lg font-bold">Lumina</span>
                            <span className="text-xs text-amber-300/70">Digital Library</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {role === 'admin' ? (
                            <>
                                <Link to="/admin" className="flex items-center gap-2 px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20">
                                    <LayoutDashboard size={18} />
                                    <span className="text-sm font-medium">Dashboard</span>
                                </Link>
                                <Link to="/admin/books" className="flex items-center gap-2 px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20">
                                    <BookOpen size={18} />
                                    <span className="text-sm font-medium">Manage Books</span>
                                </Link>
                                <Link to="/admin/issue" className="flex items-center gap-2 px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20">
                                    <Send size={18} />
                                    <span className="text-sm font-medium">Issue</span>
                                </Link>
                                <Link to="/admin/return" className="flex items-center gap-2 px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20">
                                    <RotateCcw size={18} />
                                    <span className="text-sm font-medium">Return</span>
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to="/student" className="flex items-center gap-2 px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20">
                                    <BookOpen size={18} />
                                    <span className="text-sm font-medium">Browse Books</span>
                                </Link>
                            </>
                        )}
                        
                        <button 
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-900 font-medium hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300 hover:scale-105"
                        >
                            <LogOut size={18} />
                            <span className="text-sm">Logout</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-all"
                    >
                        {mobileMenuOpen ? <X size={24} className="text-amber-300" /> : <Menu size={24} className="text-amber-300" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden pb-4 space-y-2 border-t border-white/10 mt-4 pt-4">
                        {role === 'admin' ? (
                            <>
                                <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all">Dashboard</Link>
                                <Link to="/admin/books" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all">Manage Books</Link>
                                <Link to="/admin/issue" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all">Issue Book</Link>
                                <Link to="/admin/return" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all">Return Book</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/student" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2 rounded-lg text-amber-300 hover:bg-white/10 transition-all">Browse Books</Link>
                            </>
                        )}
                        <button 
                            onClick={() => {
                                handleLogout();
                                setMobileMenuOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-900 font-medium hover:shadow-lg transition-all"
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
}

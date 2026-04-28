'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, GraduationCap, Search, ShoppingBag, User, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Courses', href: '/courses' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav 
      className={`w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'fixed top-0 bg-white py-3 shadow-xl' 
          : 'relative bg-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-transform shadow-lg shadow-primary/20">
                <GraduationCap size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-primary tracking-tighter leading-none uppercase">JCC</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Community College</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-primary hover:text-secondary transition-all uppercase tracking-widest relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-secondary group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Icons & Button */}
          <div className="hidden lg:flex items-center space-x-6">
            <button className="text-primary hover:text-secondary transition-colors">
              <Search size={20} />
            </button>
            
            {!isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="text-primary font-bold text-sm uppercase tracking-widest hover:text-secondary"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-secondary text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-secondary-hover transition-all shadow-lg shadow-secondary/20"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xs">
                    {user?.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase text-primary leading-none">{user?.name}</span>
                    <span className="text-[8px] font-bold uppercase text-muted-foreground">{user?.role}</span>
                  </div>
                </div>
                <button 
                  onClick={logout}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-primary hover:text-secondary transition-colors"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-primary/95 backdrop-blur-2xl transition-all duration-500 z-[100] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-6 text-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-3xl font-bold text-white hover:text-secondary transition-colors uppercase tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/admissions"
            className="bg-secondary text-white px-12 py-4 rounded-xl text-xl font-bold shadow-2xl shadow-secondary/40"
            onClick={() => setIsOpen(false)}
          >
            Enroll Now
          </Link>
          <button 
            onClick={() => setIsOpen(false)}
            className="mt-8 text-white/50 border border-white/20 p-4 rounded-full"
          >
            <X size={32} />
          </button>
        </div>
      </div>
    </nav>
  );
}

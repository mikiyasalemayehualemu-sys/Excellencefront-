import { useState, useEffect } from 'react';
import { Menu, X, Languages, Sun, Moon, Settings, User, LogOut, Shield } from 'lucide-react';
import { NAV_LINKS, LANGUAGES } from '../data/constants';
import { useTheme } from '../context/ThemeContext';
import { useLanguage, useTranslation } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useNavigate } from 'react-router-dom';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const { theme, toggleTheme } = useTheme();
    const { language, setLanguage } = useLanguage();
    const { user, isAuthenticated, logout } = useAuth();
    const t = useTranslation();
    const navigate = useNavigate();

    const currentLang = LANGUAGES.find(lang => lang.code === language) || LANGUAGES[0];

    const navLinks = [
        { name: t.nav.home, href: '/' }, // Use absolute paths for router
        { name: t.nav.features, href: '/#features' },
        { name: t.nav.menu, href: '/#menu' },
        { name: t.nav.gallery, href: '/#gallery' },
        { name: t.nav.visit, href: '/#contact' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        setIsProfileOpen(false);
        setIsMenuOpen(false);
        navigate('/');
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-in-out',
                isScrolled
                    ? 'bg-cream-light/60 dark:bg-coffee-950/60 backdrop-blur-2xl py-3 shadow-sm border-b border-coffee-100/30'
                    : 'bg-transparent py-8'
            )}
        >
            <div className="w-full max-w-[95vw] mx-auto px-4 md:px-8 flex items-center justify-between">
                <a href="/" className="flex items-center gap-2 md:gap-4 group" aria-label="Excellence Cafe and Coffee Roaster Home">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-coffee-800 dark:bg-accent rounded-xl md:rounded-2xl flex items-center justify-center text-cream-light font-bold text-xl md:text-2xl shadow-lg group-hover:bg-accent dark:group-hover:bg-coffee-700 transition-colors duration-500 transform group-hover:-rotate-3" aria-hidden="true">
                        EC
                    </div>
                    <div className="flex flex-col">
                        <span className="font-serif font-bold text-2xl md:text-3xl tracking-tight text-coffee-900 dark:text-cream-light leading-none">
                            Excellence Cafe
                        </span>
                        <span className="text-coffee-500 dark:text-accent-DEFAULT text-xs md:text-sm font-bold tracking-[0.2em] uppercase mt-0.5 md:mt-1 opacity-70">
                            and Roaster
                        </span>
                    </div>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6">
                    <div className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="font-bold text-coffee-800 dark:text-cream-dark hover:text-accent dark:hover:text-accent transition-all duration-300 relative group text-base tracking-wider uppercase"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                    </div>

                    <div className="h-6 w-px bg-coffee-200 dark:bg-coffee-700 mx-2" />

                    {/* Auth Section */}
                    {isAuthenticated && user ? (
                        <div className="relative">
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-3 pl-2 pr-4 py-1.5 bg-coffee-50 dark:bg-coffee-800/50 rounded-full border border-coffee-100 dark:border-coffee-700 hover:border-accent transition-all group"
                            >
                                <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="font-bold text-sm text-coffee-800 dark:text-cream-light max-w-[100px] truncate">
                                    {user.name}
                                </span>
                            </button>

                            <AnimatePresence>
                                {isProfileOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-3 w-64 bg-white dark:bg-coffee-900 rounded-3xl shadow-2xl border border-coffee-100 dark:border-coffee-800 overflow-hidden p-2"
                                    >
                                        <div className="p-3 border-b border-coffee-100 dark:border-coffee-800 mb-2">
                                            <p className="font-bold text-coffee-900 dark:text-cream-light truncate">{user.name}</p>
                                            <p className="text-xs text-coffee-500 truncate">{user.email}</p>
                                        </div>

                                        <div className="space-y-1">
                                            {user.role !== 'admin' && (
                                                <a
                                                    href="/profile"
                                                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-coffee-50 dark:hover:bg-coffee-800 text-sm font-semibold text-coffee-700 dark:text-cream-dark transition-colors"
                                                >
                                                    <User className="w-4 h-4 text-accent" />
                                                    Your Profile
                                                </a>
                                            )}
                                            {user.role === 'admin' && (
                                                <a
                                                    href="/admin"
                                                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-coffee-50 dark:hover:bg-coffee-800 text-sm font-semibold text-coffee-700 dark:text-cream-dark transition-colors"
                                                >
                                                    <Shield className="w-4 h-4 text-accent" />
                                                    Admin Dashboard
                                                </a>
                                            )}

                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/10 text-sm font-semibold text-red-500 transition-colors"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                Sign Out
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <a
                            href="/auth"
                            className="btn-pill-primary !py-2 !px-6 !text-sm whitespace-nowrap font-extrabold"
                        >
                            Sign Up
                        </a>
                    )}

                    {/* Settings Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                            className="p-3 bg-coffee-100 dark:bg-coffee-800 rounded-2xl text-coffee-900 dark:text-cream-light hover:scale-105 transition-all shadow-sm group"
                        >
                            <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                        </button>

                        <AnimatePresence>
                            {isSettingsOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-3 w-64 bg-white dark:bg-coffee-900 rounded-3xl shadow-2xl border border-coffee-100 dark:border-coffee-800 overflow-hidden p-4"
                                >
                                    <div className="space-y-4">
                                        {/* Theme Toggle */}
                                        <div className="flex items-center justify-between p-3 bg-coffee-50 dark:bg-coffee-800/50 rounded-2xl">
                                            <span className="text-sm font-bold text-coffee-700 dark:text-cream-light">Appearance</span>
                                            <button
                                                onClick={toggleTheme}
                                                className="p-2 bg-white dark:bg-coffee-700 rounded-xl shadow-sm text-coffee-900 dark:text-cream-light hover:scale-110 transition-transform"
                                            >
                                                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                                            </button>
                                        </div>

                                        {/* Language Grid */}
                                        <div>
                                            <div className="flex items-center gap-2 mb-2 px-1">
                                                <Languages className="w-4 h-4 text-accent" />
                                                <span className="text-xs font-bold text-coffee-500 uppercase tracking-wider">Language</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                {LANGUAGES.map((lang) => (
                                                    <button
                                                        key={lang.code}
                                                        onClick={() => {
                                                            setLanguage(lang.code as 'EN' | 'AM' | 'OM' | 'TI');
                                                            setIsSettingsOpen(false);
                                                        }}
                                                        className={cn(
                                                            "px-3 py-2 rounded-xl text-xs font-bold transition-all text-center border",
                                                            currentLang.code === lang.code
                                                                ? "bg-accent text-white border-accent"
                                                                : "bg-white dark:bg-coffee-800 text-coffee-600 dark:text-cream-dark border-coffee-100 dark:border-coffee-700 hover:border-accent"
                                                        )}
                                                    >
                                                        {lang.name}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Mobile Actions */}
                <div className="flex items-center gap-4 md:hidden">
                    {isAuthenticated && user ? (
                        <a
                            href={user.role === 'admin' ? '/admin' : '/profile'}
                            className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm shadow-md active:scale-95 transition-transform"
                            aria-label={user.role === 'admin' ? "Go to Dashboard" : "Go to Profile"}
                        >
                            {user.name.charAt(0).toUpperCase()}
                        </a>
                    ) : (
                        <a href="/auth" className="px-4 py-2 bg-accent text-white font-extrabold rounded-xl text-sm shadow-md active:scale-95 transition-transform">
                            Sign Up
                        </a>
                    )}

                    <button
                        className="w-10 h-10 flex items-center justify-center bg-coffee-50 dark:bg-coffee-800 rounded-xl text-coffee-900 dark:text-cream-light transition-all active:scale-90 shadow-md"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={cn(
                    'fixed inset-x-0 top-[80px] bg-cream-light/95 dark:bg-coffee-950/95 backdrop-blur-3xl md:hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-2xl border-t border-coffee-100 dark:border-coffee-800',
                    isMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
                )}
            >
                <div className="p-8 space-y-8 overflow-y-auto max-h-[80vh]">
                    {/* Mobile Profile Section */}
                    {isAuthenticated && user && (
                        <div className="bg-white dark:bg-coffee-900 rounded-2xl p-4 border border-coffee-100 dark:border-coffee-800 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold text-lg">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <p className="font-bold text-coffee-900 dark:text-cream-light">{user.name}</p>
                                    <p className="text-xs text-coffee-500">{user.email}</p>
                                </div>
                            </div>

                            <div className="grid gap-2">
                                {user.role !== 'admin' && (
                                    <a
                                        href="/profile"
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-coffee-50 dark:bg-coffee-800 text-sm font-bold text-coffee-700 dark:text-cream-dark"
                                    >
                                        <User className="w-4 h-4 text-accent" />
                                        Your Profile
                                    </a>
                                )}
                                {user.role === 'admin' && (
                                    <a
                                        href="/admin"
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-coffee-50 dark:bg-coffee-800 text-sm font-bold text-coffee-700 dark:text-cream-dark"
                                    >
                                        <Shield className="w-4 h-4 text-accent" />
                                        Admin Dashboard
                                    </a>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-red-50 dark:bg-red-900/10 text-sm font-bold text-red-500"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-col gap-3">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-lg font-serif font-bold text-coffee-800 dark:text-cream-light hover:text-accent transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Settings */}
                    <div className="pt-6 border-t border-coffee-100 dark:border-coffee-800 space-y-6">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-coffee-700 dark:text-cream-light">Dark Mode</span>
                            <button
                                onClick={toggleTheme}
                                className="p-3 bg-coffee-100 dark:bg-coffee-700 rounded-xl text-coffee-900 dark:text-cream-light"
                            >
                                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                            </button>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <Languages className="w-4 h-4 text-accent" />
                                <span className="text-[10px] font-bold tracking-widest uppercase text-coffee-500 dark:text-accent-DEFAULT">Select Language</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {LANGUAGES.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => {
                                            setLanguage(lang.code as 'EN' | 'AM' | 'OM' | 'TI');
                                            setIsMenuOpen(false);
                                        }}
                                        className={cn(
                                            "px-4 py-3 rounded-xl text-center text-xs font-bold border transition-all duration-300",
                                            language === lang.code
                                                ? "bg-accent text-white border-accent shadow-lg"
                                                : "bg-white dark:bg-coffee-800 text-coffee-700 dark:text-cream-dark border-coffee-200 dark:border-coffee-700"
                                        )}
                                    >
                                        {lang.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

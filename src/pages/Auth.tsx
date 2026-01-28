import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, ArrowRight, Loader2, ArrowLeft } from 'lucide-react';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Where to go after login (default to quiz if coming from there, else home)
    const from = location.state?.from?.pathname || '/';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Something went wrong');

            login(data.token, data.user);
            navigate(from, { replace: true });

        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-cream-light dark:bg-coffee-950 flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-500">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1956&auto=format&fit=crop')] opacity-10 bg-cover bg-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream-light/50 to-cream-light dark:via-coffee-950/50 dark:to-coffee-950" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-white/80 dark:bg-black/40 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-coffee-200/50 dark:border-coffee-800/50 relative z-10"
            >
                {/* Back Button */}
                <button
                    onClick={() => navigate('/')}
                    className="absolute top-4 left-4 z-20 p-2 text-coffee-500 hover:text-accent dark:text-coffee-400 dark:hover:text-accent transition-colors rounded-full hover:bg-coffee-100/50 dark:hover:bg-white/5"
                    aria-label="Back to Home"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>

                {/* Header Toggle */}
                <div className="flex text-lg font-bold border-b border-coffee-100 dark:border-coffee-800">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={`flex-1 py-6 transition-colors ${isLogin ? 'text-accent bg-accent/5' : 'text-coffee-400 hover:text-coffee-600 dark:text-coffee-600 dark:hover:text-coffee-400'}`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={`flex-1 py-6 transition-colors ${!isLogin ? 'text-accent bg-accent/5' : 'text-coffee-400 hover:text-coffee-600 dark:text-coffee-600 dark:hover:text-coffee-400'}`}
                    >
                        Sign Up
                    </button>
                </div>

                <div className="p-8">
                    <h2 className="text-2xl font-serif font-bold text-coffee-900 dark:text-cream-light mb-2 text-center">
                        {isLogin ? 'Welcome Back!' : 'Join the Club'}
                    </h2>
                    <p className="text-center text-coffee-500 dark:text-cream-dark/60 mb-8 text-sm">
                        {isLogin ? 'Ready for your daily brew?' : 'Start your coffee journey today.'}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {!isLogin && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                >
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl bg-cream-light/50 dark:bg-coffee-900/50 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-accent outline-none transition-all placeholder:text-coffee-400/70"
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-cream-light/50 dark:bg-coffee-900/50 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-accent outline-none transition-all placeholder:text-coffee-400/70"
                        />

                        <div className="relative">
                            <input
                                type="password"
                                placeholder="Password"
                                required
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl bg-cream-light/50 dark:bg-coffee-900/50 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-accent outline-none transition-all placeholder:text-coffee-400/70"
                            />
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/10 py-2 rounded-lg"
                            >
                                {error}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-accent hover:bg-accent-dark text-white font-bold rounded-xl shadow-lg hover:shadow-accent/20 transition-all transform active:scale-95 flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    {isLogin ? 'Login' : 'Create Account'}
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;

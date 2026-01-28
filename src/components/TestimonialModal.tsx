import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Heart } from 'lucide-react';

interface TestimonialModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const TestimonialModal = ({ isOpen, onClose }: TestimonialModalProps) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: '',
        quote: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus('idle');

        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_URL}/api/testimonials`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!res.ok) throw new Error('Failed to submit');

            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
                setFormData({ name: '', email: '', role: '', quote: '' });
            }, 2000);
        } catch (err) {
            console.error(err);
            setStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-coffee-950/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-lg bg-cream-light dark:bg-coffee-900 rounded-3xl shadow-2xl overflow-hidden border border-coffee-200/20"
                    >
                        {/* Header */}
                        <div className="p-6 md:p-8 bg-coffee-800 text-cream-light relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Heart size={120} />
                            </div>
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                            <h2 className="text-3xl font-serif font-bold mb-2">Share the Love</h2>
                            <p className="text-cream-dark/80">Tell us about your Excellence experience.</p>
                        </div>

                        {/* Form */}
                        <div className="p-6 md:p-8">
                            {status === 'success' ? (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Heart className="w-8 h-8 fill-current" />
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-coffee-900 dark:text-cream-light mb-2">
                                        Thank You!
                                    </h3>
                                    <p className="text-coffee-600 dark:text-cream-dark">
                                        Your words warm our hearts. We'll post it soon!
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-coffee-700 dark:text-cream-dark mb-1">Name</label>
                                            <input
                                                required
                                                type="text"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-coffee-800/50 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-accent outline-none transition-all"
                                                placeholder="Your Name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-coffee-700 dark:text-cream-dark mb-1">Role / City</label>
                                            <input
                                                required
                                                type="text"
                                                value={formData.role}
                                                onChange={e => setFormData({ ...formData, role: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-coffee-800/50 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-accent outline-none transition-all"
                                                placeholder="e.g. Coffee Lover"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-coffee-700 dark:text-cream-dark mb-1">Email <span className="text-xs opacity-60 font-normal">(Private)</span></label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-coffee-800/50 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-accent outline-none transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-coffee-700 dark:text-cream-dark mb-1">Your Message</label>
                                        <textarea
                                            required
                                            rows={3}
                                            value={formData.quote}
                                            onChange={e => setFormData({ ...formData, quote: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-coffee-800/50 border border-coffee-200 dark:border-coffee-700 focus:ring-2 focus:ring-accent outline-none transition-all resize-none"
                                            placeholder="What did you enjoy most?"
                                        />
                                    </div>

                                    {status === 'error' && (
                                        <p className="text-red-500 text-sm text-center">
                                            Connection failed. Please try again later.
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-accent hover:bg-accent-dark text-white rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            'Sending...'
                                        ) : (
                                            <>
                                                Share Story <Send className="w-4 h-4" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default TestimonialModal;

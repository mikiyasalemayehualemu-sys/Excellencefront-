import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Send, ArrowLeft } from 'lucide-react';

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialItem?: string;
}

const OrderModal = ({ isOpen, onClose, initialItem = '' }: OrderModalProps) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        item: initialItem,
        quantity: '1',
        notes: '',
        email: ''
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    // Update item if initialItem changes
    useEffect(() => {
        if (initialItem) {
            setFormData(prev => ({ ...prev, item: initialItem }));
        }
    }, [initialItem]);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const token = localStorage.getItem('token');
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

            const res = await fetch(`${API_URL}/api/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setStatus('success');
                setTimeout(() => {
                    onClose();
                    setStatus('idle');
                    setFormData(prev => ({ ...prev, notes: '', quantity: '1' }));
                }, 2000);
            } else {
                setStatus('error');
            }
        } catch (err) {
            setStatus('error');
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 30 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 30 }}
                        className="relative w-full max-w-lg bg-cream-light dark:bg-coffee-900 rounded-[2rem] shadow-2xl border border-coffee-200/50 dark:border-coffee-700 overflow-hidden flex flex-col max-h-[90dvh]"
                    >
                        {/* Header Buttons */}
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20 pointer-events-none">
                            {/* Back Button (Pointer events auto to enable click) */}
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-coffee-100 dark:hover:bg-coffee-800 transition-colors pointer-events-auto text-coffee-800 dark:text-cream-light backdrop-blur-sm bg-white/30 dark:bg-black/30"
                            >
                                <ArrowLeft className="w-6 h-6" />
                            </button>

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-coffee-100 dark:hover:bg-coffee-800 transition-colors pointer-events-auto text-coffee-800 dark:text-cream-light backdrop-blur-sm bg-white/30 dark:bg-black/30"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6 pt-20 overflow-y-auto custom-scrollbar flex-1">
                            {status === 'success' ? (
                                <div className="text-center py-10 space-y-4">
                                    <div className="w-20 h-20 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-500">
                                        <ShoppingBag className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-coffee-900 dark:text-cream-light">Order Placed!</h3>
                                    <p className="text-coffee-600 dark:text-cream-dark">We'll contact you shortly.</p>
                                </div>
                            ) : (
                                <>
                                    <div className="text-center mb-6">
                                        <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center mb-3">
                                            <ShoppingBag className="w-8 h-8 text-accent" />
                                        </div>
                                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-coffee-900 dark:text-cream-light">
                                            Place Order
                                        </h2>
                                        <p className="text-coffee-600 dark:text-cream-dark/80 text-xs md:text-sm">
                                            Confirm your details below.
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-coffee-700 dark:text-coffee-300 mb-1 ml-1">Coffee / Item</label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.item}
                                                onChange={(e) => setFormData({ ...formData, item: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:border-accent outline-none transition-colors dark:text-cream-light font-medium"
                                                placeholder="Enter item name..."
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-bold text-coffee-700 dark:text-coffee-300 mb-1 ml-1">Your Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:border-accent outline-none transition-colors dark:text-cream-light"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-coffee-700 dark:text-coffee-300 mb-1 ml-1">Quantity</label>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    required
                                                    value={formData.quantity}
                                                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:border-accent outline-none transition-colors dark:text-cream-light"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-bold text-coffee-700 dark:text-coffee-300 mb-1 ml-1">Email</label>
                                            <input
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:border-accent outline-none transition-colors dark:text-cream-light"
                                                placeholder="john@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-bold text-coffee-700 dark:text-coffee-300 mb-1 ml-1">Phone Number</label>
                                            <input
                                                type="tel"
                                                required
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:border-accent outline-none transition-colors dark:text-cream-light"
                                                placeholder="+251..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-bold text-coffee-700 dark:text-coffee-300 mb-1 ml-1">Notes (Optional)</label>
                                            <textarea
                                                value={formData.notes}
                                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-700 focus:border-accent outline-none transition-colors dark:text-cream-light resize-none h-20"
                                                placeholder="Any special requests?"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === 'loading'}
                                            className="w-full py-4 bg-accent hover:bg-accent-dark text-white rounded-xl font-bold transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:scale-100"
                                        >
                                            {status === 'loading' ? 'Processing...' : (
                                                <>
                                                    <Send className="w-5 h-5" /> Confirm Order
                                                </>
                                            )}
                                        </button>

                                        {status === 'error' && (
                                            <p className="text-red-500 text-sm text-center font-bold">Failed to submit order. Please try again.</p>
                                        )}
                                    </form>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default OrderModal;

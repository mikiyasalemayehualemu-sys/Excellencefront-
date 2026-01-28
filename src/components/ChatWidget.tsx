import { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { MessageCircle, X, Send, User, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const ChatWidget = () => {
    const { user, token } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState('');
    const socketRef = useRef<Socket | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Only connect if user is logged in and NOT an admin (Admin has their own dashboard chat)
    const shouldShow = user && user.role !== 'admin';

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    useEffect(() => {
        if (!isOpen || !user) return;

        // Init Socket
        socketRef.current = io(API_URL);
        socketRef.current.emit('join_room', user.id);

        // Fetch History
        fetch(`${API_URL}/api/messages/${user._id || user.id}`)
            .then(res => res.json())
            .then(data => setMessages(data))
            .catch(console.error);

        // Listen for new messages
        socketRef.current.on('receive_message', (msg) => {
            setMessages(prev => [...prev, msg]);
        });

        return () => {
            socketRef.current?.disconnect();
        };
    }, [shouldShow, user]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !user || !socketRef.current) return;

        const msgData = {
            conversationId: user._id || user.id,
            senderId: user._id || user.id,
            text: input,
            isAdmin: false
        };

        socketRef.current.emit('send_message', msgData);
        setInput('');
    };

    if (!shouldShow) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="absolute bottom-16 right-0 w-[90vw] md:w-80 bg-white dark:bg-coffee-900 rounded-2xl shadow-2xl border border-coffee-100 dark:border-coffee-800 overflow-hidden flex flex-col h-[400px]"
                    >
                        {/* Header */}
                        <div className="bg-coffee-900 text-cream-light p-4 flex justify-between items-center">
                            <h3 className="font-bold flex items-center gap-2">
                                <Shield className="w-4 h-4 text-accent" />
                                Excellence Support
                            </h3>
                            <button onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream-light dark:bg-coffee-950/50">
                            {messages.length === 0 && (
                                <p className="text-center text-xs text-coffee-400 mt-4">Send us a message, we're here to help!</p>
                            )}
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`flex ${msg.isAdmin ? 'justify-start' : 'justify-end'}`}
                                >
                                    <div
                                        className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${msg.isAdmin
                                            ? 'bg-coffee-100 dark:bg-coffee-800 text-coffee-900 dark:text-cream-light rounded-tl-none'
                                            : 'bg-accent text-white rounded-tr-none'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={sendMessage} className="p-3 bg-white dark:bg-coffee-900 border-t border-coffee-100 dark:border-coffee-800 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 px-3 py-2 rounded-xl bg-coffee-50 dark:bg-coffee-800 text-coffee-900 dark:text-cream-light text-sm outline-none focus:ring-1 focus:ring-accent"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className="p-2 bg-accent text-white rounded-xl hover:bg-accent-dark disabled:opacity-50 transition-colors"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-accent hover:bg-accent-dark text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
            </button>
        </div>
    );
};

export default ChatWidget;

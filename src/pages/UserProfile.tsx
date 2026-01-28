import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Package, Clock, CheckCircle, XCircle, Coffee, MessageCircle, Send, ArrowLeft, Trash2 } from 'lucide-react';
import { io, Socket } from 'socket.io-client';

import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
    const { user, token } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    useEffect(() => {
        if (user?.role === 'admin') {
            navigate('/admin', { replace: true });
        }
    }, [user, navigate]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await fetch(`${API_URL}/api/orders/my-orders`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setOrders(data);
                }
            } catch (err) {
                console.error('Failed to fetch orders', err);
            } finally {
                setLoading(false);
            }
        };

        if (token) fetchOrders();
    }, [token]);

    const [activeTab, setActiveTab] = useState<'orders' | 'messages'>('orders');

    // Chat State
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState('');
    const socketRef = useRef<Socket | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!user) return;

        // Connect Socket
        socketRef.current = io(API_URL);
        if (user._id || user.id) {
            socketRef.current.emit('join_room', user._id || user.id);
        }

        // Fetch History
        fetch(`${API_URL}/api/messages/${user._id || user.id}`)
            .then(res => res.json())
            .then(data => setMessages(data))
            .catch(console.error);

        // Listen
        socketRef.current.on('receive_message', (msg) => {
            setMessages(prev => [...prev, msg]);
        });

        // Listen for deletion
        socketRef.current.on('message_deleted', (data) => {
            // Support both old (string) and new (object) format for safety during transition
            const msgId = typeof data === 'string' ? data : data.id;
            setMessages(prev => prev.filter(m => m._id !== msgId));
        });

        return () => {
            socketRef.current?.disconnect();
        };
    }, [user]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

        // Mark as read if in messages tab
        if (activeTab === 'messages' && user && token) {
            const unreadIds = messages.filter(m => m.isAdmin && !m.read).map(m => m._id);
            if (unreadIds.length > 0) {
                // Call API
                fetch(`${API_URL}/api/messages/read-user`, {
                    method: 'PUT',
                    headers: { 'Authorization': `Bearer ${token}` }
                }).catch(console.error);

                // Update local state
                setMessages(prev => prev.map(m =>
                    m.isAdmin && !m.read ? { ...m, read: true } : m
                ));
            }
        }
    }, [messages, activeTab, user, token]);

    const deleteMessage = async (msgId: string) => {
        if (!confirm('Delete this message?')) return;
        try {
            await fetch(`${API_URL}/api/messages/${msgId}`, { method: 'DELETE' });
        } catch (err) {
            console.error('Failed to delete', err);
        }
    };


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

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'accepted': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
            case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
        }
    };

    return (
        <div className="pt-24 min-h-screen bg-cream-light dark:bg-coffee-950 px-4 md:px-8 pb-12">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="bg-white dark:bg-coffee-900 rounded-3xl p-8 shadow-sm mb-8">
                    <div className="flex items-center gap-4 mb-4">
                        <a href="/" className="p-2 hover:bg-coffee-50 dark:hover:bg-coffee-800 rounded-full transition-colors text-coffee-600 dark:text-coffee-400">
                            <ArrowLeft className="w-6 h-6" />
                        </a>
                        <div>
                            <h1 className="text-3xl font-display font-bold text-coffee-900 dark:text-cream-light">
                                Welcome, {user?.name}
                            </h1>
                            <p className="text-coffee-600 dark:text-coffee-400">{user?.email}</p>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <span className="text-xs font-bold px-3 py-1 bg-coffee-100 dark:bg-coffee-800 text-coffee-500 rounded-2xl">Excellence Member</span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`px-4 py-2 rounded-xl font-bold transition-all ${activeTab === 'orders'
                            ? 'bg-coffee-900 text-cream-light dark:bg-accent dark:text-white shadow-md'
                            : 'bg-white dark:bg-coffee-900 text-coffee-600 dark:text-coffee-400 hover:bg-coffee-50 dark:hover:bg-coffee-800'
                            }`}
                    >
                        My Orders
                    </button>
                    <button
                        onClick={() => setActiveTab('messages')}
                        className={`relative px-4 py-2 rounded-xl font-bold transition-all ${activeTab === 'messages'
                            ? 'bg-coffee-900 text-cream-light dark:bg-accent dark:text-white shadow-md'
                            : 'bg-white dark:bg-coffee-900 text-coffee-600 dark:text-coffee-400 hover:bg-coffee-50 dark:hover:bg-coffee-800'
                            }`}
                    >
                        Messages
                        {messages.filter(m => m.isAdmin && !m.read).length > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-5 min-w-[1.25rem] px-1.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm border-2 border-cream-light dark:border-coffee-950">
                                {messages.filter(m => m.isAdmin && !m.read).length}
                            </span>
                        )}
                    </button>
                </div>

                {/* Content */}
                {activeTab === 'orders' ? (
                    <>
                        {loading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
                            </div>
                        ) : orders.length === 0 ? (
                            <div className="text-center py-12 bg-white dark:bg-coffee-900 rounded-2xl shadow-sm">
                                <Coffee className="w-12 h-12 text-coffee-300 mx-auto mb-4" />
                                <p className="text-coffee-600 dark:text-coffee-400">No orders yet. Time for some coffee?</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {orders.map((order) => (
                                    <div key={order._id} className="bg-white dark:bg-coffee-900 rounded-2xl p-6 shadow-sm border border-coffee-100 dark:border-coffee-800 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-accent/30 transition-colors">
                                        <div>
                                            <div className="flex items-center gap-3 mb-1">
                                                <h3 className="font-bold text-lg text-coffee-900 dark:text-cream-light">{order.item}</h3>
                                                <span className={`text-xs px-2 py-1 rounded-full uppercase font-bold tracking-wider ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>

                                                {/* Chat Icon - Shortcut (No Badge) */}
                                                {order.status === 'accepted' && (
                                                    <button
                                                        onClick={() => setActiveTab('messages')}
                                                        className="ml-2 p-1.5 bg-accent/10 text-accent hover:bg-accent hover:text-white rounded-full transition-all"
                                                        title="Chat with Admin"
                                                    >
                                                        <MessageCircle className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                            <div className="text-sm text-coffee-600 dark:text-coffee-400">
                                                Qty: {order.quantity} • {new Date(order.createdAt).toLocaleDateString()}
                                            </div>
                                            {order.notes && (
                                                <p className="text-sm text-coffee-500 mt-2 italic">"{order.notes}"</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <div className="bg-white dark:bg-coffee-900 rounded-3xl shadow-sm border border-coffee-100 dark:border-coffee-800 overflow-hidden h-[600px] flex flex-col">
                        <div className="p-6 border-b border-coffee-100 dark:border-coffee-800 bg-coffee-50 dark:bg-coffee-800/30 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setActiveTab('orders')}
                                    className="p-2 bg-white dark:bg-coffee-800 rounded-full hover:bg-accent hover:text-white transition-colors shadow-sm"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                </button>
                                <div>
                                    <h2 className="text-xl font-bold text-coffee-900 dark:text-cream-light flex items-center gap-2">
                                        <MessageCircle className="w-5 h-5 text-accent" />
                                        Support Chat
                                    </h2>
                                    <p className="text-sm text-coffee-500">Direct line to Excellence Cafe and Coffee Roaster</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-cream-light dark:bg-coffee-950/50">
                            {messages.length === 0 && (
                                <div className="text-center py-12 opacity-50">
                                    <MessageCircle className="w-12 h-12 mx-auto mb-2 text-coffee-300" />
                                    <p>Start a conversation with us!</p>
                                </div>
                            )}
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`group flex ${msg.isAdmin ? 'justify-start' : 'justify-end'} items-center gap-2`}
                                >
                                    {/* User Delete (Only for their own messages) */}
                                    {!msg.isAdmin && (
                                        <button
                                            onClick={() => deleteMessage(msg._id)}
                                            className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-500 hover:bg-red-50 rounded transition-all order-first"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    )}

                                    <div
                                        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${msg.isAdmin
                                            ? 'bg-white dark:bg-coffee-800 text-coffee-900 dark:text-cream-light rounded-tl-none shadow-sm border border-coffee-100 dark:border-coffee-700'
                                            : 'bg-accent text-white rounded-tr-none shadow-md'
                                            }`}
                                    >
                                        <div className="font-bold text-[10px] opacity-70 mb-1 uppercase tracking-wider">
                                            {msg.isAdmin ? 'Admin' : 'You'}
                                        </div>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        <form onSubmit={sendMessage} className="p-4 bg-white dark:bg-coffee-900 border-t border-coffee-100 dark:border-coffee-800 flex gap-3">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your message..."
                                className="flex-1 px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 text-coffee-900 dark:text-cream-light outline-none focus:ring-2 focus:ring-accent/50 transition-all border border-transparent focus:border-accent"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim()}
                                className="px-6 py-3 bg-accent text-white rounded-xl hover:bg-accent-dark disabled:opacity-50 transition-all font-bold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95"
                            >
                                <Send className="w-4 h-4" />
                                Send
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserProfile;

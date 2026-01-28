import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Users, Search, LogOut, MessageCircle, X, Send, ArrowLeft, Trash2, Star } from 'lucide-react';
import { io, Socket } from 'socket.io-client';

interface UserData {
    _id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
    unreadCount?: number; // Added unread count
}

const AdminDashboard = () => {
    const { user, token, logout, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [users, setUsers] = useState<UserData[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    const [testimonials, setTestimonials] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'users' | 'orders' | 'testimonials'>('users');
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    // Chat State
    const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState('');
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        // Init Socket
        socketRef.current = io(API_URL);

        // Join Admin Room for notifications
        socketRef.current.emit('join_admin');

        return () => { socketRef.current?.disconnect(); };
    }, []);

    // Mark messages as read when opening chat
    useEffect(() => {
        if (selectedUser) {
            // Call API to mark as read
            fetch(`${API_URL}/api/messages/read/${selectedUser._id}`, { method: 'PUT' })
                .catch(console.error);

            // Reset local count
            setUsers(prev => prev.map(u =>
                u._id === selectedUser._id ? { ...u, unreadCount: 0 } : u
            ));
        }
    }, [selectedUser]);

    useEffect(() => {
        if (!selectedUser || !socketRef.current) return;

        // Join selected user's room
        socketRef.current.emit('join_room', selectedUser._id);

        // Fetch History
        fetch(`${API_URL}/api/messages/${selectedUser._id}`)
            .then(res => res.json())
            .then(data => setMessages(data))
            .catch(console.error);
    }, [selectedUser]);

    // Global Socket Listener
    useEffect(() => {
        if (!socketRef.current) return;

        const handleMsg = (msg: any) => {
            // Only add to chat if it matches current conversation
            if (selectedUser && msg.conversationId === selectedUser._id) {
                setMessages(prev => [...prev, msg]);
            }
        };

        const handleNotification = (msg: any) => {
            // Update user list unread counts (skip if currently viewing this user)
            setUsers(prev => prev.map(u => {
                if (u._id === msg.conversationId && !msg.isAdmin) {
                    if (selectedUser && selectedUser._id === u._id) return u; // Don't count if chat open
                    return { ...u, unreadCount: (u.unreadCount || 0) + 1 };
                }
                return u;
            }));
        };

        const handleDelete = (data: any) => {
            // Support both formats
            const msgId = data.id || data; // if string
            setMessages(prev => prev.filter(m => m._id !== msgId));

            // Decrement count if applicable (and we have the full object)
            if (typeof data === 'object' && !data.wasRead && !data.wasAdmin) {
                setUsers(prev => prev.map(u => {
                    if (u._id === data.conversationId) {
                        return { ...u, unreadCount: Math.max(0, (u.unreadCount || 0) - 1) };
                    }
                    return u;
                }));
            }
        };

        socketRef.current.on('receive_message', handleMsg);
        socketRef.current.on('admin_notification', handleNotification);
        socketRef.current.on('message_deleted', handleDelete);

        return () => {
            socketRef.current?.off('receive_message', handleMsg);
            socketRef.current?.off('admin_notification', handleNotification);
            socketRef.current?.off('message_deleted', handleDelete);
        };
    }, [selectedUser]);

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
        if (!input.trim() || !selectedUser || !socketRef.current || !user) return;

        const msgData = {
            conversationId: selectedUser._id,
            senderId: (user as any)._id || user.id,
            text: input,
            isAdmin: true
        };

        socketRef.current.emit('send_message', msgData);
        setInput('');
    };

    useEffect(() => {
        if (authLoading) return; // Wait for auth check

        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        const fetchData = async () => {
            try {
                const [usersRes, ordersRes, testimonialsRes] = await Promise.all([
                    fetch(`${API_URL}/api/admin/users`, { headers: { 'Authorization': `Bearer ${token}` } }),
                    fetch(`${API_URL}/api/orders`, { headers: { 'Authorization': `Bearer ${token}` } }),
                    fetch(`${API_URL}/api/testimonials`)
                ]);

                if (usersRes.ok) setUsers(await usersRes.json());
                if (ordersRes.ok) setOrders(await ordersRes.json());
                if (testimonialsRes.ok) setTestimonials(await testimonialsRes.json());
            } catch (err) {
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [user, navigate, token, authLoading]);

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        try {
            const res = await fetch(`${API_URL}/api/orders/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (res.ok) {
                setOrders(prev => prev.map(o => o._id === id ? { ...o, status: newStatus } : o));
            }
        } catch (err) {
            console.error('Failed to update status', err);
        }
    };

    const handleDeleteTestimonial = async (id: string) => {
        if (!confirm('Are you sure you want to delete this testimonial?')) return;
        try {
            const res = await fetch(`${API_URL}/api/testimonials/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                setTestimonials(prev => prev.filter(t => t._id !== id));
            }
        } catch (err) {
            console.error('Failed to delete testimonial', err);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'accepted': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
            case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
        }
    };

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-cream-light dark:bg-coffee-950">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
            </div>
        );
    }

    if (!user || user.role !== 'admin') return null;

    return (
        <div className="min-h-screen bg-cream-light dark:bg-coffee-950 pt-28 pb-12 px-4 md:px-8 transition-colors duration-500">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-coffee-900/50 p-4 md:p-6 rounded-3xl shadow-sm border border-coffee-100 dark:border-coffee-800">
                    <div className="flex items-center gap-3">
                        <Link to="/" className="p-2 hover:bg-coffee-50 dark:hover:bg-coffee-800 rounded-full transition-colors text-coffee-600 dark:text-coffee-400 shrink-0">
                            <ArrowLeft className="w-6 h-6" />
                        </Link>
                        <div>
                            <h1 className="text-xl md:text-3xl font-serif font-bold text-coffee-900 dark:text-cream-light flex items-center gap-2 md:gap-3">
                                <Shield className="w-6 h-6 md:w-8 md:h-8 text-accent shrink-0" />
                                Admin Dashboard
                            </h1>
                            <p className="text-sm md:text-base text-coffee-500 dark:text-cream-dark/60 mt-1">
                                Manage your community and orders.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 w-full md:w-auto mt-2 md:mt-0">
                        <div className="flex-1 md:flex-none px-3 py-2 bg-accent/10 text-accent font-bold rounded-xl border border-accent/20 text-sm whitespace-nowrap">
                            Admin: {user.name}
                        </div>
                        <button
                            onClick={() => { logout(); navigate('/'); }}
                            className="p-2 md:p-3 hover:bg-red-50 text-coffee-600 hover:text-red-500 rounded-xl transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Stats / Content */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Stats / Tabs */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-4 lg:space-y-4 lg:block">
                        <button
                            onClick={() => setActiveTab('users')}
                            className={`group w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 border ${activeTab === 'users'
                                ? 'bg-coffee-900 border-coffee-900 text-cream-light shadow-lg scale-[1.02]'
                                : 'bg-white dark:bg-coffee-900/40 border-coffee-100 dark:border-coffee-800 text-coffee-600 dark:text-cream-light hover:border-accent/50 hover:bg-white/80 dark:hover:bg-coffee-800'
                                }`}
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${activeTab === 'users' ? 'bg-white/10 text-accent' : 'bg-coffee-50 dark:bg-coffee-800 text-coffee-400 group-hover:text-accent'}`}>
                                <Users className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                                <div className={`text-xs font-bold uppercase tracking-wider mb-0.5 ${activeTab === 'users' ? 'text-cream-dark/60' : 'text-coffee-400'}`}>Total Users</div>
                                <div className="text-2xl font-bold leading-none">{users.length}</div>
                            </div>
                        </button>

                        <button
                            onClick={() => setActiveTab('orders')}
                            className={`group w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 border ${activeTab === 'orders'
                                ? 'bg-accent border-accent text-white shadow-lg scale-[1.02]'
                                : 'bg-white dark:bg-coffee-900/40 border-coffee-100 dark:border-coffee-800 text-coffee-600 dark:text-cream-light hover:border-accent/50 hover:bg-white/80 dark:hover:bg-coffee-800'
                                }`}
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${activeTab === 'orders' ? 'bg-white/20 text-white' : 'bg-coffee-50 dark:bg-coffee-800 text-coffee-400 group-hover:text-accent'}`}>
                                <Search className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                                <div className={`text-xs font-bold uppercase tracking-wider mb-0.5 ${activeTab === 'orders' ? 'text-white/80' : 'text-coffee-400'}`}>Total Orders</div>
                                <div className="text-2xl font-bold leading-none">{orders.length}</div>
                            </div>
                        </button>

                        <button
                            onClick={() => setActiveTab('testimonials')}
                            className={`group w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 border ${activeTab === 'testimonials'
                                ? 'bg-orange-500 border-orange-500 text-white shadow-lg scale-[1.02]'
                                : 'bg-white dark:bg-coffee-900/40 border-coffee-100 dark:border-coffee-800 text-coffee-600 dark:text-cream-light hover:border-accent/50 hover:bg-white/80 dark:hover:bg-coffee-800'
                                }`}
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${activeTab === 'testimonials' ? 'bg-white/20 text-white' : 'bg-coffee-50 dark:bg-coffee-800 text-coffee-400 group-hover:text-orange-500'}`}>
                                <Star className="w-6 h-6" />
                            </div>
                            <div className="text-left">
                                <div className={`text-xs font-bold uppercase tracking-wider mb-0.5 ${activeTab === 'testimonials' ? 'text-white/80' : 'text-coffee-400'}`}>Reviews</div>
                                <div className="text-2xl font-bold leading-none">{testimonials.length}</div>
                            </div>
                        </button>
                    </div>

                    {/* Main Table */}
                    <div className="lg:col-span-3 bg-white dark:bg-coffee-900/40 rounded-3xl shadow-sm border border-coffee-100 dark:border-coffee-800 overflow-hidden min-h-[500px]">
                        <div className="p-6 border-b border-coffee-100 dark:border-coffee-800 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-coffee-900 dark:text-cream-light">
                                {activeTab === 'users' ? 'Registered Users' : activeTab === 'orders' ? 'Recent Orders' : 'Testimonials'}
                            </h2>
                        </div>

                        <div className="overflow-x-auto">
                            {activeTab === 'users' && (
                                <>
                                    {/* Mobile Card View */}
                                    <div className="md:hidden space-y-4 p-4">
                                        {users.map(u => (
                                            <div key={u._id} className="bg-coffee-50 dark:bg-coffee-800/30 p-4 rounded-2xl border border-coffee-100 dark:border-coffee-700 space-y-3">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <div className="font-bold text-coffee-900 dark:text-cream-light">{u.name}</div>
                                                        <div className="text-sm text-coffee-500">{u.email}</div>
                                                    </div>
                                                    <span className={`px-2 py-1 rounded-lg text-xs font-bold ${u.role === 'admin' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-300'}`}>
                                                        {u.role.toUpperCase()}
                                                    </span>
                                                </div>

                                                <div className="flex justify-between items-center text-sm border-t border-coffee-200 dark:border-coffee-700 pt-3 mt-3">
                                                    <span className="text-coffee-400">Joined: {new Date(u.createdAt).toLocaleDateString()}</span>
                                                    {u.role !== 'admin' && (
                                                        <button
                                                            onClick={() => setSelectedUser(u)}
                                                            className="relative flex items-center gap-2 px-3 py-1.5 bg-coffee-100 text-coffee-600 dark:bg-coffee-800 dark:text-coffee-300 rounded-lg hover:bg-accent hover:text-white transition-colors text-xs font-bold"
                                                        >
                                                            <MessageCircle className="w-3.5 h-3.5" />
                                                            Message
                                                            {u.unreadCount ? (
                                                                <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                                                                    {u.unreadCount}
                                                                </span>
                                                            ) : null}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Desktop Table View */}
                                    <table className="w-full text-left hidden md:table">
                                        <thead className="bg-coffee-50 dark:bg-coffee-800/50 text-coffee-500 dark:text-coffee-400 text-xs uppercase tracking-wider">
                                            <tr>
                                                <th className="px-4 py-3 font-bold">User</th>
                                                <th className="px-4 py-3 font-bold">Role</th>
                                                <th className="px-4 py-3 font-bold">Joined</th>
                                                <th className="px-4 py-3 font-bold text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-coffee-100 dark:divide-coffee-800">
                                            {isLoading ? (
                                                <tr><td colSpan={4} className="px-4 py-8 text-center text-coffee-500">Loading...</td></tr>
                                            ) : users.map(u => (
                                                <tr key={u._id} className="hover:bg-coffee-50/50 dark:hover:bg-coffee-800/30 transition-colors">
                                                    <td className="px-4 py-3">
                                                        <div className="font-bold text-coffee-900 dark:text-cream-light text-sm">{u.name}</div>
                                                        <div className="text-xs text-coffee-500">{u.email}</div>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide ${u.role === 'admin' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-300'}`}>
                                                            {u.role}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-xs text-coffee-500">
                                                        {new Date(u.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        {u.role !== 'admin' && (
                                                            <button
                                                                onClick={() => setSelectedUser(u)}
                                                                className="relative inline-flex p-2 bg-coffee-100 text-coffee-600 dark:bg-coffee-800 dark:text-coffee-300 rounded-lg hover:bg-accent hover:text-white transition-colors"
                                                            >
                                                                <MessageCircle className="w-4 h-4" />
                                                                {u.unreadCount ? (
                                                                    <span className="absolute -top-2 -right-2 flex h-5 min-w-[1.25rem] px-1 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-white dark:border-coffee-900 shadow-sm">
                                                                        {u.unreadCount > 99 ? '99+' : u.unreadCount}
                                                                    </span>
                                                                ) : null}
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </>
                            )}

                            {activeTab === 'orders' && (
                                <table className="w-full text-left">
                                    <thead className="bg-coffee-50 dark:bg-coffee-800/50 text-coffee-500 dark:text-coffee-400 text-xs uppercase tracking-wider">
                                        <tr>
                                            <th className="px-6 py-4 font-bold">Item</th>
                                            <th className="px-6 py-4 font-bold">Customer</th>
                                            <th className="px-6 py-4 font-bold">Status</th>
                                            <th className="px-6 py-4 font-bold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-coffee-100 dark:divide-coffee-800">
                                        {orders.length === 0 ? (
                                            <tr><td colSpan={4} className="px-6 py-8 text-center text-coffee-500">No orders yet.</td></tr>
                                        ) : orders.map(o => (
                                            <tr key={o._id} className="hover:bg-coffee-50/50 dark:hover:bg-coffee-800/30 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="font-bold text-coffee-900 dark:text-cream-light">{o.item}</div>
                                                    <div className="text-sm text-coffee-500">Qty: {o.quantity}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-bold text-coffee-900 dark:text-cream-light">{o.name}</div>
                                                    <div className="text-sm text-coffee-500">{o.email}</div>
                                                    <div className="text-xs text-coffee-400">{o.phone}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded-lg text-xs font-bold uppercase ${getStatusColor(o.status)}`}>
                                                        {o.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-coffee-500 flex gap-2">
                                                    {o.status === 'pending' && (
                                                        <button
                                                            onClick={() => handleStatusUpdate(o._id, 'accepted')}
                                                            className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-md text-xs font-bold hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                                                        >
                                                            Accept
                                                        </button>
                                                    )}
                                                    {o.status === 'accepted' && (
                                                        <button
                                                            onClick={() => handleStatusUpdate(o._id, 'completed')}
                                                            className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded-md text-xs font-bold hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
                                                        >
                                                            Complete
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                            {activeTab === 'testimonials' && (
                                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {testimonials.map(t => (
                                        <div key={t._id} className="bg-coffee-50 dark:bg-coffee-800/30 p-6 rounded-2xl border border-coffee-100 dark:border-coffee-800 flex flex-col justify-between group hover:border-accent/30 transition-all">
                                            <div>
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm">
                                                            {t.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <h3 className="font-bold text-coffee-900 dark:text-cream-light">{t.name}</h3>
                                                            <span className="text-xs text-coffee-500 uppercase tracking-wider font-bold">{t.role.en || t.role}</span>
                                                        </div>
                                                    </div>
                                                    {t.isUserSubmission && (
                                                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-lg text-[10px] font-bold uppercase">
                                                            User Submitted
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-coffee-700 dark:text-coffee-300 italic mb-4">"{t.quote.en || t.quote}"</p>
                                            </div>
                                            <div className="flex justify-between items-center border-t border-coffee-200 dark:border-coffee-700 pt-4 mt-auto">
                                                <span className="text-xs text-coffee-400">
                                                    {new Date(t.createdAt).toLocaleDateString()}
                                                </span>
                                                <button
                                                    onClick={() => handleDeleteTestimonial(t._id)}
                                                    className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors text-xs font-bold"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    {testimonials.length === 0 && (
                                        <div className="col-span-full text-center py-12 text-coffee-500">
                                            No testimonials found.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                {/* Chat Modal */}
                {selectedUser && (
                    <div className="fixed inset-0 z-50 md:inset-auto md:bottom-6 md:right-6 flex items-end md:block sm:items-center justify-center pointer-events-none">
                        {/* Backdrop for mobile */}
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm md:hidden pointer-events-auto" onClick={() => setSelectedUser(null)} />

                        {/* Modal Container */}
                        <div className="relative w-full h-[90vh] md:h-[500px] md:w-[400px] bg-white dark:bg-coffee-900 md:rounded-2xl shadow-2xl border-t md:border border-coffee-100 dark:border-coffee-800 overflow-hidden flex flex-col pointer-events-auto rounded-t-3xl transition-all duration-300 ease-out animate-in slide-in-from-bottom-10 md:slide-in-from-right-10">
                            <div className="bg-coffee-900 text-cream-light p-4 flex justify-between items-center shrink-0">
                                <h3 className="font-bold flex items-center gap-2">
                                    <div className="p-1.5 bg-white/10 rounded-full">
                                        <MessageCircle className="w-4 h-4" />
                                    </div>
                                    Chat with {selectedUser.name}
                                </h3>
                                <button
                                    onClick={() => setSelectedUser(null)}
                                    className="p-1 hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream-light dark:bg-coffee-950/50">
                                {messages.length === 0 && (
                                    <div className="text-center py-12 opacity-50 text-sm">
                                        <p>No messages yet.</p>
                                        <p>Start the conversation!</p>
                                    </div>
                                )}
                                {messages.map((msg, idx) => (
                                    <div
                                        key={idx}
                                        className={`group flex ${msg.isAdmin ? 'justify-end' : 'justify-start'} items-center gap-2`}
                                    >
                                        {/* Delete Button (Only for Admin's own messages) */}
                                        {msg.isAdmin && (
                                            <button
                                                onClick={() => deleteMessage(msg._id)}
                                                className={`opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-500 hover:bg-red-50 rounded transition-all order-first`}
                                                title="Delete"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        )}

                                        <div
                                            className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.isAdmin
                                                ? 'bg-accent text-white rounded-tr-none'
                                                : 'bg-white dark:bg-coffee-800 text-coffee-900 dark:text-cream-light rounded-tl-none border border-coffee-100 dark:border-coffee-700'
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={sendMessage} className="p-3 bg-white dark:bg-coffee-900 border-t border-coffee-100 dark:border-coffee-800 flex gap-2 shrink-0 pb-8 md:pb-3 items-center">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Type a reply..."
                                    className="flex-1 px-4 py-3 rounded-xl bg-coffee-50 dark:bg-coffee-800 text-coffee-900 dark:text-cream-light text-sm outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim()}
                                    className="p-3 bg-accent text-white rounded-xl hover:bg-accent-dark disabled:opacity-50 transition-colors shadow-lg active:scale-95 flex-shrink-0"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;

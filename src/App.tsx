import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // HMR Trigger
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import Home from './pages/Home';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import UserProfile from './pages/UserProfile';

function App() {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <HelmetProvider>
                    <AuthProvider>
                        <div className="min-h-screen bg-cream-light dark:bg-coffee-950 transition-colors duration-500 overflow-x-hidden">
                            <SEO />
                            <Router>
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/auth" element={<Auth />} />
                                    <Route path="/admin" element={<AdminDashboard />} />
                                    <Route path="/profile" element={<UserProfile />} />
                                </Routes>
                            </Router>
                        </div>
                    </AuthProvider>
                </HelmetProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
}


export default App;

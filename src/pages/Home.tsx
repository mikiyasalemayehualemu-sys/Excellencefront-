import { useState } from 'react';
import ScrollJourney from '../components/ScrollJourney';
import MainRoastVisual from '../components/MainRoastVisual';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Menu from '../components/Menu';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import CoffeeQuiz from '../components/CoffeeQuiz';
import OrderModal from '../components/OrderModal';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [isQuizOpen, setIsQuizOpen] = useState(false);
    const [isOrderOpen, setIsOrderOpen] = useState(false);
    const [orderItem, setOrderItem] = useState('');
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleOpenQuiz = () => {
        if (isAuthenticated) {
            setIsQuizOpen(true);
        } else {
            navigate('/auth', { state: { from: { pathname: '/' } } });
        }
    };

    const handleOrder = (item: string) => {
        setOrderItem(item);
        setIsQuizOpen(false);
        setIsOrderOpen(true);
    };

    return (
        <>
            <Navbar />
            <ScrollJourney>
                <main>
                    {/* Pass the protected handler to Hero */}
                    <Hero onOpenQuiz={handleOpenQuiz} />
                    <Features />
                    <Menu />
                    <Gallery />
                    <Testimonials />
                    <Contact />
                </main>
                <Footer />
            </ScrollJourney>
            <MainRoastVisual />

            {/* Conditional Quiz Render not strictly needed if protected by button, 
                but good for safety. Auth check is done at button click. */}
            <CoffeeQuiz
                isOpen={isQuizOpen}
                onClose={() => setIsQuizOpen(false)}
                onShop={handleOrder}
            />
            <OrderModal
                isOpen={isOrderOpen}
                onClose={() => setIsOrderOpen(false)}
                initialItem={orderItem}
            />
        </>
    );
};

export default Home;

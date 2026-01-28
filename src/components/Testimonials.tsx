import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation, useLanguage } from '../context/LanguageContext';
import { Quote } from 'lucide-react';
import TestimonialModal from './TestimonialModal';

interface TestimonialData {
    name: string;
    role: { [key: string]: string };
    quote: { [key: string]: string };
}

const Testimonials = () => {
    const t = useTranslation();
    const { language } = useLanguage();
    const [dbItems, setDbItems] = useState<TestimonialData[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        fetch(`${API_URL}/api/testimonials`)
            .then(res => {
                if (!res.ok) throw new Error('Server error');
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setDbItems(data);
                }
            })
            .catch(err => {
                console.error('Failed to fetch testimonials, using fallback:', err);
                // Keep dbItems as empty array [], causing fallback to static items
            });
    }, []);

    // Use DB items if available, otherwise fallback to static translations
    const displayItems = dbItems.length > 0 ? dbItems : (t.testimonials.items || []);

    // Duplicate content for seamless marquee loop
    const marqueeItems = [...displayItems, ...displayItems];

    if (marqueeItems.length === 0) return null;

    return (
        <section className="py-20 md:py-28 bg-cream-light dark:bg-coffee-950 overflow-hidden relative transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 md:px-12 mb-12 md:mb-16 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="inline-flex flex-col items-center gap-4"
                >
                    <span className="kicker">{t.testimonials.subtitle}</span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-coffee-900 dark:text-cream-light leading-tight">
                        {t.testimonials.title} <span className="text-accent italic">{t.testimonials.titleAccent}</span>
                    </h2>
                </motion.div>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full overflow-hidden mask-fade-sides">
                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-cream-light dark:from-coffee-950 to-transparent z-20" />
                <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-cream-light dark:from-coffee-950 to-transparent z-20" />

                <motion.div
                    className="flex gap-6 md:gap-8 w-max px-4"
                    animate={{ x: "-50%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30, // Adjust for speed
                    }}
                >
                    {marqueeItems.map((item, index) => {
                        // Handle both DB structure (object) and Static structure (string)
                        const langKey = language.toLowerCase();

                        let role = '';
                        let quote = '';

                        // Check if role/quote are objects (DB) or strings (Static)
                        if (typeof item.role === 'object' && item.role !== null) {
                            role = (item.role as any)[langKey] || (item.role as any)['en'];
                        } else {
                            role = item.role as unknown as string;
                        }

                        if (typeof item.quote === 'object' && item.quote !== null) {
                            quote = (item.quote as any)[langKey] || (item.quote as any)['en'];
                        } else {
                            quote = item.quote as unknown as string;
                        }

                        return (
                            <div
                                key={index}
                                className="w-[300px] md:w-[400px] flex-shrink-0 p-8 rounded-[2rem] border border-coffee-200/20 dark:border-coffee-700/30 bg-white/40 dark:bg-white/[0.03] backdrop-blur-sm hover:border-accent/30 transition-colors duration-300"
                            >
                                <Quote className="w-8 h-8 text-accent/20 mb-4" />
                                <p className="text-lg text-coffee-700 dark:text-cream-dark/90 font-serif leading-relaxed mb-6 italic">
                                    "{quote}"
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-600 flex items-center justify-center text-white font-bold text-lg">
                                        {item.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-coffee-900 dark:text-cream-light">
                                            {item.name}
                                        </h4>
                                        <span className="text-xs uppercase tracking-wider text-accent font-medium">
                                            {role}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>

            <div className="mt-12 text-center relative z-30">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-8 py-3 bg-white dark:bg-coffee-800 text-coffee-900 dark:text-cream-light rounded-full font-medium shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border border-coffee-200/50 dark:border-coffee-700/50 backdrop-blur-sm group"
                >
                    Share Your Experience
                    <span className="inline-block ml-2 group-hover:scale-125 transition-transform duration-300">✍️</span>
                </button>
            </div>

            <TestimonialModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </section>
    );
};


export default Testimonials;

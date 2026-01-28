import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

interface HeroProps {
    onOpenQuiz: () => void;
}

const Hero = ({ onOpenQuiz }: HeroProps) => {
    const t = useTranslation();
    const { user } = useAuth();

    return (

        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-cream-light dark:bg-coffee-950 transition-colors duration-500 pt-32 md:pt-40 pb-16">

            {/* BACKGROUND IMAGE - Context ("What it's all about") */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop"
                    alt="Excellence Cafe and Coffee Roaster Ambiance"
                    className="w-full h-full object-cover opacity-30 dark:opacity-20 saturate-50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cream-light/90 via-cream-light/50 to-transparent dark:from-coffee-950/90 dark:via-coffee-950/50 dark:to-transparent" />
            </div>

            <div className="w-full max-w-[95vw] mx-auto px-4 md:px-0 relative z-[90] flex flex-col items-center md:items-start justify-between">
                {/* CONTENT LEFT (Repels Bean on Right) */}
                <div className="w-full md:w-[45%] lg:w-[42%] text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="kicker !text-coffee-500/60 dark:!text-cream-dark/40 !tracking-[0.8em]">{t.hero.established}</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
                        className="text-4xl md:text-7xl font-serif font-medium text-coffee-900/90 dark:text-cream-light/90 leading-[0.95] mb-8 md:mb-14 tracking-[-0.05em]"
                    >
                        {t.hero.title} <br /> <span className="text-accent/80 italic font-medium">{t.hero.titleAccent}</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                        className="flex flex-col gap-6 md:gap-12"
                    >
                        <p className="text-base md:text-xl text-coffee-700/70 dark:text-cream-dark/60 max-w-xl leading-relaxed font-light">
                            {t.hero.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 md:gap-6">
                            <a href="#menu" className="btn-pill-primary">
                                {t.hero.cta}
                            </a>
                            {user?.role !== 'admin' && (
                                <button onClick={onOpenQuiz} className="btn-blend group">
                                    Find Your Roast
                                    <span className="inline-block group-hover:translate-x-1 transition-transform ml-1">→</span>
                                </button>
                            )}
                        </div>

                    </motion.div>
                </div>
            </div >

            <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-cream-light dark:from-coffee-950 to-transparent pointer-events-none" />
        </section >
    );
};

export default Hero;

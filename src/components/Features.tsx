import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Award, Sparkles, Wind } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

const Features = () => {
    const t = useTranslation();

    return (
        <section id="features" className="py-10 md:py-16 bg-cream-light dark:bg-coffee-950 relative overflow-hidden transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 relative z-[90]">
                <div className="text-center mb-10 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex flex-col items-center gap-6 md:gap-10 p-8 md:p-12 rounded-[3rem] border border-white/20 dark:border-white/5 backdrop-blur-md bg-cream-light/80 dark:bg-black/20 shadow-xl"
                    >
                        <span className="text-accent font-bold tracking-[0.4em] md:tracking-[0.6em] uppercase text-xs md:text-sm">{t.features.subtitle}</span>
                        <div className="h-[2px] w-32 md:w-48 bg-accent/30" />
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-coffee-900 dark:text-cream-light leading-[1.1] tracking-tighter">
                            {t.features.title} <br /> <span className="text-accent italic">{t.features.titleAccent}</span>
                        </h2>
                    </motion.div>
                </div>

                {/* Single unified content block on the LEFT */}
                <div className="flex justify-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-[60%] lg:w-[55%] space-y-8 md:space-y-12"
                    >
                        {(t.features.items || []).map((item, index) => {
                            const icons = [Coffee, Wind, Award, Sparkles];
                            const Icon = icons[index % icons.length];

                            return (
                                <div key={index} className="group p-6 rounded-[2rem] border border-coffee-200/20 dark:border-coffee-700/30 bg-white/40 dark:bg-white/[0.02] hover:bg-white/60 dark:hover:bg-white/[0.05] transition-all duration-500 hover:border-accent/40 hover:shadow-[0_8px_30px_rgb(92,61,46,0.1)] flex gap-4 md:gap-6 items-start">
                                    <div className="w-12 h-12 md:w-16 md:h-16 bg-accent/10 rounded-2xl md:rounded-3xl flex items-center justify-center text-accent flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                                        <Icon className="w-6 h-6 md:w-8 md:h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl md:text-3xl font-serif font-bold text-coffee-900 dark:text-cream-light mb-2 md:mb-3 tracking-tight">
                                            {item.title}
                                        </h3>
                                        <p className="text-base md:text-lg text-coffee-600 dark:text-cream-dark leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Features;

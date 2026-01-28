import { motion } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';

const Gallery = () => {
    const t = useTranslation();

    return (
        <section id="gallery" className="py-10 md:py-16 bg-cream-light dark:bg-coffee-950 relative transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 relative z-[90]">
                <div className="text-center mb-10 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex flex-col items-center gap-6 md:gap-10 p-8 md:p-12 rounded-[3rem] border border-white/20 dark:border-white/5 backdrop-blur-md bg-cream-light/80 dark:bg-black/20 shadow-xl"
                    >
                        <span className="kicker">{t.gallery.subtitle}</span>
                        <div className="h-[2px] w-32 md:w-48 bg-accent/30" />
                        <h2 className="text-4xl md:text-7xl font-serif font-bold text-coffee-900 dark:text-cream-light leading-none tracking-tighter">
                            {t.gallery.title} <br /> <span className="text-accent italic font-medium">{t.gallery.titleAccent}</span>
                        </h2>

                    </motion.div>
                </div>

                {/* THE SCATTERED GALLERY: Images scatter from center, Text fills the void */}
                <div className="flex flex-col gap-12 md:gap-24 items-center w-full relative">
                    {(t.gallery.items || []).map((image, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div key={image.title} className="w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative">
                                {/* IMAGE BLOCK */}
                                <motion.div
                                    initial={{ opacity: 0, x: 0, scale: 0.8, rotate: (Math.random() * 10 - 5) }}
                                    whileInView={{
                                        opacity: 1,
                                        x: 0,
                                        scale: 1,
                                        rotate: isEven ? -3 : 3, // Slight tilt for organic feel
                                    }}
                                    viewport={{ once: true, margin: "-10%" }}
                                    transition={{
                                        duration: 0.8,
                                        delay: index * 0.1,
                                        type: "spring",
                                        bounce: 0.4
                                    }}
                                    className={`w-full md:w-[45%] relative group cursor-pointer ${isEven ? 'md:order-1' : 'md:order-2'}`}
                                >
                                    <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] aspect-[4/5] shadow-2xl border border-coffee-200/20 dark:border-coffee-700/30 group-hover:shadow-[0_8px_30px_rgb(92,61,46,0.1)] transition-all duration-500">
                                        <img
                                            src={image.url}
                                            alt={image.title}
                                            loading="lazy"
                                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-12">
                                            <p className="kicker !mb-2 !text-white">{t.gallery.subtitle}</p>
                                            <h4 className="text-white font-serif text-2xl md:text-4xl font-bold tracking-tight">
                                                {image.title}
                                            </h4>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* TEXT BLOCK (Opposite Side) */}
                                <motion.div
                                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.2 + (index * 0.1) }}
                                    className={`w-full md:w-[45%] flex flex-col justify-center gap-4 md:gap-6 ${isEven ? 'md:order-2 md:items-start text-left' : 'md:order-1 md:items-end text-right'}`}
                                >
                                    <div className={`p-6 md:p-10 rounded-[2rem] border border-coffee-200/20 dark:border-coffee-700/30 bg-white/40 dark:bg-white/[0.02] backdrop-blur-sm hover:border-accent/40 transition-colors duration-500 hover:shadow-[0_8px_30px_rgb(92,61,46,0.1)]`}>
                                        <h3 className="text-2xl md:text-4xl font-serif font-bold text-coffee-900 dark:text-cream-light mb-2">
                                            {image.title}
                                        </h3>
                                        <div className={`h-[2px] w-16 bg-accent/40 mb-4 ${isEven ? 'mr-auto' : 'ml-auto'}`} />
                                        <p className="text-base md:text-lg text-coffee-600 dark:text-cream-dark/80 leading-relaxed font-light">
                                            {image.description}
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Gallery;

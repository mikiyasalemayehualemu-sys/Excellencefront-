import { useState } from 'react';
import { Phone, MapPin, Instagram, Map as MapIcon, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/constants';

const Contact = () => {
    const t = useTranslation();
    const [isSatellite, setIsSatellite] = useState(true);

    return (
        <section id="contact" className="py-12 md:py-20 bg-cream-light dark:bg-coffee-950 relative transition-colors duration-500 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 relative z-[90]">
                <div className="text-center mb-16 md:mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex flex-col items-center gap-4 md:gap-8 p-8 md:p-12 rounded-[3rem] border border-white/20 dark:border-white/5 backdrop-blur-md bg-cream-light/80 dark:bg-black/20 shadow-xl"
                    >
                        <span className="kicker">{t.contact.subtitle}</span>
                        <div className="h-[2px] w-24 md:w-32 bg-accent/30" />
                        <h2 className="text-4xl md:text-7xl font-serif font-bold text-coffee-900 dark:text-cream-light leading-none tracking-tighter">
                            {t.contact.title} <span className="text-accent italic font-medium">{t.contact.titleAccent}</span>
                        </h2>
                        <p className="text-base md:text-lg text-coffee-700/80 dark:text-cream-dark/70 max-w-2xl leading-relaxed mt-4 md:mt-8 font-light text-center px-4">
                            {t.contact.description}
                        </p>
                    </motion.div>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 px-4 md:px-12">
                    {/* CONTENT SECTION (LEFT) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-[40%] flex flex-col gap-6"
                    >
                        {[
                            { icon: Phone, title: t.contact.directLine, value: CONTACT_INFO.phone, action: `tel:${CONTACT_INFO.phoneRaw}` },
                            { icon: MapPin, title: t.contact.roastHouse, value: t.contact.location, action: 'https://maps.google.com' },
                            { icon: Instagram, title: t.contact.socialStory, value: CONTACT_INFO.instagramHandle, action: CONTACT_INFO.instagram },
                        ].map((item) => (
                            <a
                                key={item.title}
                                href={item.action}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-6 p-6 md:p-8 rounded-[2rem] border border-coffee-200/20 dark:border-coffee-700/30 hover:border-accent/40 transition-all duration-500 bg-white/40 dark:bg-white/[0.02] hover:bg-white/60 dark:hover:bg-white/[0.05] backdrop-blur-sm hover:shadow-[0_8px_30px_rgb(92,61,46,0.1)]"
                            >
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-500 shrink-0">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-base md:text-lg font-bold text-coffee-900 dark:text-cream-light mb-1">{item.title}</h3>
                                    <p className="text-sm md:text-base text-coffee-600 dark:text-cream-dark/80 font-sans">{item.value}</p>
                                </div>
                            </a>
                        ))}
                    </motion.div>

                    {/* MAP SECTION (RIGHT) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-[60%]"
                    >
                        <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border border-coffee-200/20 dark:border-coffee-700/30 h-[400px] md:h-[500px] group">
                            <iframe
                                src={`${CONTACT_INFO.googleMapsEmbed}${isSatellite ? '&t=k' : '&t=m'}`}
                                style={{
                                    border: 0,
                                    position: 'absolute',
                                    width: '120%',
                                    height: '160%',
                                    top: '-140px',
                                    left: '-10%',
                                    filter: 'contrast(1.1) brightness(0.95)'
                                }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full transition-opacity duration-500"
                            ></iframe>

                            {/* View Toggle Button */}
                            <button
                                onClick={() => setIsSatellite(!isSatellite)}
                                className="absolute top-6 right-6 z-30 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 dark:bg-coffee-900/90 backdrop-blur-md border border-coffee-200/20 dark:border-coffee-700/30 shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 group-hover:opacity-100 md:opacity-0 opacity-100"
                            >
                                {isSatellite ? (
                                    <>
                                        <MapIcon className="w-4 h-4 text-coffee-700 dark:text-cream-light" />
                                        <span className="text-xs font-bold text-coffee-800 dark:text-cream-light uppercase tracking-wider">Map View</span>
                                    </>
                                ) : (
                                    <>
                                        <Layers className="w-4 h-4 text-coffee-700 dark:text-cream-light" />
                                        <span className="text-xs font-bold text-coffee-800 dark:text-cream-light uppercase tracking-wider">Satellite</span>
                                    </>
                                )}
                            </button>

                            {/* Shroud */}
                            <div className="absolute top-0 left-0 w-full h-16 bg-gradient-to-b from-cream-light/40 dark:from-coffee-950/40 to-transparent pointer-events-none z-10" />


                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

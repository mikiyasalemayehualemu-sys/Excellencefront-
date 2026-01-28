import { motion } from 'framer-motion';
import { useTranslation } from '../context/LanguageContext';

const MenuItem = ({ item, isLeft }: { item: { name: string; price: string; desc: string }, isLeft: boolean }) => (
    <div className={`w-full flex ${isLeft ? 'justify-start' : 'justify-end'} mb-2 md:mb-6 last:mb-0`}>
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-[48%] group"
        >
            <div className="p-6 md:p-8 rounded-[2rem] border border-coffee-200/20 dark:border-coffee-700/30 backdrop-blur-md bg-cream-light/40 dark:bg-black/20 hover:border-accent/40 transition-all duration-500 hover:bg-cream-light/60 dark:hover:bg-white/[0.05] hover:shadow-[0_8px_30px_rgb(92,61,46,0.1)]">
                <div className="flex justify-between items-baseline text-left mb-2 md:mb-4">
                    <h4 className="text-xl md:text-3xl font-serif font-bold text-coffee-900 dark:text-cream-light tracking-tight">
                        {item.name}
                    </h4>
                    <div className="flex-1 border-b border-dotted border-coffee-300/30 dark:border-coffee-700/30 mx-4 translate-y-[-4px]" />
                    <span className="font-bold text-accent text-xl md:text-3xl">
                        {item.price}
                    </span>
                </div>
                <p className="text-sm md:text-lg text-coffee-600 dark:text-cream-dark/60 font-sans leading-relaxed text-left">
                    {item.desc}
                </p>
            </div>
        </motion.div>
    </div>
);

const Menu = () => {
    const t = useTranslation();

    // Check if items exist before mapping to prevent errors during hot reload or if translation is missing
    const coffeeItems = t.menu.items?.coffee || [];
    const bitesItems = t.menu.items?.bites || [];

    // Combine all menu items and alternate them
    const allItems = [
        ...coffeeItems.map(item => ({ ...item, category: 'coffee' })),
        ...bitesItems.map(item => ({ ...item, category: 'bites' }))
    ];

    return (
        <section id="menu" className="py-10 md:py-16 bg-cream-light dark:bg-coffee-950 relative transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-4 md:px-12 relative z-[90]">
                <div className="text-center mb-10 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex flex-col items-center gap-6 md:gap-10 p-8 md:p-12 rounded-[3rem] border border-white/20 dark:border-white/5 backdrop-blur-md bg-cream-light/80 dark:bg-black/20 shadow-xl"
                    >
                        <span className="kicker">{t.menu.subtitle}</span>
                        <div className="h-[2px] w-32 md:w-48 bg-accent/30" />
                        <h2 className="text-4xl md:text-7xl font-serif font-bold text-coffee-900 dark:text-cream-light leading-none tracking-tighter">
                            {t.menu.title} <span className="text-accent italic font-medium">{t.menu.titleAccent}</span>
                        </h2>
                    </motion.div>
                </div>

                {/* GROUPED BY SIDE: First half LEFT, second half RIGHT */}
                <div className="flex flex-col">
                    {allItems.map((item, index) => {
                        const midpoint = Math.ceil(allItems.length / 2);
                        const isLeft = index >= midpoint;

                        return (
                            <MenuItem
                                key={item.name}
                                item={item}
                                isLeft={isLeft}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Menu;

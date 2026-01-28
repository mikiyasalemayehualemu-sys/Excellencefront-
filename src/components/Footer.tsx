import { Facebook, Instagram, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/constants';

const Footer = () => {
    return (
        <footer className="bg-cream-light dark:bg-coffee-950 border-t border-coffee-100 dark:border-coffee-800 py-16 md:py-24 transition-colors duration-500 relative z-10 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
                <div className="flex flex-col items-center gap-12">
                    {/* Branding */}
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="w-16 h-16 bg-coffee-800 dark:bg-accent rounded-2xl flex items-center justify-center text-cream-light font-bold text-2xl shadow-lg">
                            EC
                        </div>
                        <div>
                            <h3 className="font-serif font-bold text-3xl text-coffee-900 dark:text-cream-light">Excellence Cafe</h3>
                            <p className="text-base text-coffee-500 dark:text-cream-dark mt-2">Addis Ababa, Ethiopia</p>
                        </div>
                    </div>

                    {/* Social Media Icons */}
                    <div className="flex items-center gap-6">
                        <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-12 h-12 bg-green-500 text-white rounded-full shadow-md hover:scale-110 transition-all duration-300">
                            <Send className="w-5 h-5" />
                        </a>
                        <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="group flex items-center justify-center w-12 h-12 bg-accent text-white rounded-full shadow-md hover:scale-110 transition-all duration-300">
                            <Phone className="w-5 h-5" />
                        </a>
                        <a href={CONTACT_INFO.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-orange-500 text-white rounded-full shadow-md hover:scale-110 transition-all duration-300">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full shadow-md hover:scale-110 transition-all duration-300">
                            <Facebook className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-coffee-100 dark:border-coffee-800/50 mt-16 pt-8 text-center">
                    <p className="text-coffee-500 dark:text-cream-dark/40 text-sm">
                        © {new Date().getFullYear()} Excellence Cafe and Coffee Roaster. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

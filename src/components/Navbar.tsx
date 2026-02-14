import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-3 shadow-sm'
                    : 'bg-transparent py-5'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" onClick={() => window.scrollTo(0, 0)} className="block group">
                        <img
                            src="/booster-logo.png"
                            alt="Booster AI"
                            className="h-10 w-auto object-contain group-hover:opacity-90 transition-opacity" // Adjusted height for proportion
                        />
                        <span className="ml-2 bg-yellow-400 text-nara-black text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Modo Demo
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8 font-medium text-charcoal">
                        {[
                            { name: 'Producto', id: 'solutions' },
                            { name: 'Soluciones', id: 'features' }, // Mapped correctly to IDs
                            { name: 'Precios', id: 'pricing' },
                            { name: 'Recursos', id: 'sustainability' }
                        ].map((item) => (
                            <button
                                key={item.name}
                                onClick={() => scrollToSection(item.id)}
                                className="hover:text-rich-black transition-colors text-sm hover:underline decoration-accent-pink decoration-2 underline-offset-4"
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>

                    {/* CTA & Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://demo.boosterchile.com"
                            className="hidden md:block text-sm font-semibold text-rich-black hover:opacity-70"
                        >
                            Ingresar
                        </a>
                        <a
                            href="https://demo.boosterchile.com"
                            className="hidden md:block bg-rich-black text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-pink hover:shadow-lg hover:shadow-accent-pink/20 transition-all duration-300 transform hover:-translate-y-0.5"
                        >
                            Comenzar Gratis
                        </a>
                        <button
                            className="md:hidden p-2 text-rich-black"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
                    >
                        <div className="flex flex-col gap-6 text-xl font-bold text-rich-black">
                            {[
                                { name: 'Producto', id: 'solutions' },
                                { name: 'Soluciones', id: 'features' },
                                { name: 'Precios', id: 'pricing' },
                                { name: 'Recursos', id: 'sustainability' }
                            ].map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => scrollToSection(item.id)}
                                    className="text-left"
                                >
                                    {item.name}
                                </button>
                            ))}
                            <a href="https://demo.boosterchile.com" onClick={() => setIsMobileMenuOpen(false)} className="text-left">
                                Ingresar
                            </a>
                            <hr className="border-gray-100" />
                            <div className="flex flex-col gap-4">
                                <a
                                    href="https://demo.boosterchile.com"
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="w-full bg-accent-pink text-white py-4 rounded-full font-bold shadow-xl shadow-accent-pink/20"
                                >
                                    Comenzar Gratis
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

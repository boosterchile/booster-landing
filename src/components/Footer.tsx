import { Twitter, Linkedin, Instagram, Github } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top Section: Brand & Nav Grid */}
                <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 mb-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <a href="#" onClick={() => window.scrollTo(0, 0)} className="block mb-6">
                            <img
                                src="/booster-logo.png"
                                alt="Booster AI"
                                className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100"
                            />
                        </a>
                        <p className="text-charcoal/80 mb-6 max-w-sm leading-relaxed">
                            La plataforma logística que une eficiencia operativa con responsabilidad climática.
                            Transporta más, impacta menos.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: Twitter, href: "#" },
                                { icon: Linkedin, href: "#" },
                                { icon: Instagram, href: "#" },
                                { icon: Github, href: "#" }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    className="p-2 rounded-full bg-white border border-gray-200 text-charcoal hover:bg-rich-black hover:text-white hover:border-rich-black transition-all"
                                >
                                    <social.icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div>
                        <h4 className="font-bold text-rich-black mb-6">Producto</h4>
                        <ul className="space-y-4">
                            {['Características', 'Integraciones', 'Precios', 'Changelog', 'Documentación'].map(item => (
                                <li key={item}>
                                    <a href="#" className="text-gray-500 hover:text-accent-pink transition-colors font-medium text-sm">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-rich-black mb-6">Compañía</h4>
                        <ul className="space-y-4">
                            {['Sobre Nosotros', 'Blog', 'Carreras', 'Contacto', 'Prensa'].map(item => (
                                <li key={item}>
                                    <a href="#" className="text-gray-500 hover:text-accent-pink transition-colors font-medium text-sm">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-rich-black mb-6">Legal</h4>
                        <ul className="space-y-4">
                            {['Privacidad', 'Términos', 'Seguridad', 'Cookies'].map(item => (
                                <li key={item}>
                                    <a href="#" className="text-gray-500 hover:text-accent-pink transition-colors font-medium text-sm">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* CORFO Support Banner */}
                <div className="pt-8 border-t border-gray-200 flex justify-center mb-8">
                    <a
                        href="https://www.corfo.gob.cl/sites/cpp/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block hover:opacity-80 transition-opacity"
                    >
                        <img
                            src="/logo-corfo-footer.png"
                            alt="Con el apoyo de CORFO - Gobierno de Chile"
                            className="h-28 md:h-36 w-auto object-contain"
                        />
                    </a>
                </div>

                {/* Bottom Section: Copyright & Badges */}
                <div className="pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-sm text-gray-400 font-medium">
                        © {new Date().getFullYear()} Booster Inc. Todos los derechos reservados.
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs font-bold text-gray-600">Sistemas operativos</span>
                        </div>

                        {/* 1% for the planet text/badge placeholder since we don't have the icon svg yet, keeping it text based for now or using lucide leaf */}
                        <div className="flex items-center gap-1.5 text-xs font-bold text-rich-black opacity-60 hover:opacity-100 transition-opacity cursor-help" title="Miembro orgulloso de 1% for the Planet">
                            <span className="font-black">1%</span> FOR THE PLANET
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

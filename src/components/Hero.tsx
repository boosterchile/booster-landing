import { useState } from 'react';
import { ArrowRight, CheckCircle2, Leaf, Truck, MapPin, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero() {
    const [userType, setUserType] = useState<'shipper' | 'carrier'>('shipper');


    return (
        <section className="relative pt-28 pb-12 lg:pt-48 lg:pb-32 overflow-hidden bg-background-base">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* Left Content */}
                <div className="space-y-8 relative z-10">

                    {/* Client Type Toggle */}
                    <div className="inline-flex bg-gray-100 p-1 rounded-full relative">
                        <motion.div
                            className="absolute top-1 bottom-1 bg-white rounded-full shadow-sm z-0"
                            layoutId="toggleHighlight"
                            initial={false}
                            animate={{
                                left: userType === 'shipper' ? '4px' : '50%',
                                width: 'calc(50% - 4px)'
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                        <button
                            onClick={() => setUserType('shipper')}
                            className={`relative z-10 px-6 py-2 rounded-full text-sm font-bold transition-colors ${userType === 'shipper' ? 'text-rich-black' : 'text-gray-500'}`}
                        >
                            Soy Generador
                        </button>
                        <button
                            onClick={() => setUserType('carrier')}
                            className={`relative z-10 px-6 py-2 rounded-full text-sm font-bold transition-colors ${userType === 'carrier' ? 'text-rich-black' : 'text-gray-500'}`}
                        >
                            Soy Transportista
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={userType}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5rem] font-[900] tracking-tighter text-rich-black leading-[1.05] text-center lg:text-left mb-6">
                                {userType === 'shipper' ? (
                                    <>
                                        Tu carga segura, <br className="hidden sm:block" />
                                        tu huella <span className="relative inline-block text-rich-black">
                                            medida
                                            <svg className="absolute w-[105%] h-4 -bottom-1 -left-1 text-accent-pink opacity-50 z-[-1]" viewBox="0 0 100 10" preserveAspectRatio="none">
                                                <path d="M0 5 Q 50 12 100 5" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
                                            </svg>
                                        </span>.
                                    </>
                                ) : (
                                    <>
                                        Más kilómetros, <br className="hidden sm:block" />
                                        menos <span className="relative inline-block text-rich-black">
                                            vacíos
                                            <svg className="absolute w-[105%] h-4 -bottom-1 -left-1 text-accent-blue opacity-50 z-[-1]" viewBox="0 0 100 10" preserveAspectRatio="none">
                                                <path d="M0 5 Q 50 12 100 5" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
                                            </svg>
                                        </span>.
                                    </>
                                )}
                            </h1>

                            <p className="text-charcoal text-lg md:text-xl max-w-lg leading-relaxed font-medium text-center lg:text-left mx-auto lg:mx-0">
                                {userType === 'shipper'
                                    ? "Optimiza tus costos logísticos y obtén certificados de Huella de Carbono ISO 14064 válidos para tus reportes de sostenibilidad."
                                    : "Accede a la red de carga más grande de Latam. Elimina los retornos vacíos y recibe tus pagos en 48 horas garantizado."
                                }
                            </p>
                        </motion.div>
                    </AnimatePresence>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 pt-4"
                    >
                        <button
                            onClick={() => window.location.href = 'https://demo.boosterchile.com/app/quote'}
                            className="w-full sm:w-auto px-8 py-4 bg-accent-pink text-white rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl shadow-accent-pink/20 hover:-translate-y-1 flex items-center justify-center gap-2 group"
                        >
                            {userType === 'shipper' ? 'Cotizar Carga' : 'Buscar Carga'}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => window.location.href = userType === 'shipper' ? 'https://demo.boosterchile.com' : 'https://play.google.com/store'}
                            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-rich-black text-rich-black rounded-full font-bold text-lg hover:bg-rich-black hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                            {userType === 'shipper' ? 'Ver Demo' : 'Descargar App'}
                        </button>
                    </motion.div>

                    <div className="pt-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-sm text-charcoal/80 font-semibold justify-center lg:justify-start">
                        {userType === 'shipper' ? (
                            <>
                                <div className="flex items-center gap-2">
                                    <Leaf className="w-5 h-5 text-accent-lime" /> Certificación ISO 14064
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-accent-blue" /> Trazabilidad Satelital
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center gap-2">
                                    <Truck className="w-5 h-5 text-accent-blue" /> +400 Generadores
                                </div>
                                <div className="flex items-center gap-2">
                                    <Building2 className="w-5 h-5 text-accent-lime" /> Pagos Garantizados
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Right Content - Interactive Widget */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    className="relative lg:h-[600px] flex items-center justify-center mt-8 lg:mt-0"
                >
                    {/* Dynamic Background Blob */}
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full blur-3xl opacity-40 pointer-events-none transition-colors duration-500 ${userType === 'shipper' ? 'bg-gradient-to-tr from-lime-200 to-pink-100' : 'bg-gradient-to-tr from-blue-200 to-purple-100'}`} />

                    {/* Widget Card */}
                    <div className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden z-10 hover:scale-[1.01] transition-transform duration-500">
                        {userType === 'shipper' ? (
                            // SHIPPER: Quote Form Widget
                            <div className="p-8">
                                <div className="mb-6">
                                    <h3 className="text-2xl font-[900] text-rich-black tracking-tight mb-2">Cotiza tu envío</h3>
                                    <p className="text-gray-500 text-sm">Obtén precios instantáneos y reduce tu huella.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="relative">
                                        <div className="absolute left-4 top-3.5 text-gray-400">
                                            <div className="w-2 h-2 rounded-full border-[3px] border-rich-black"></div>
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="¿Dónde retiras?"
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 font-medium text-rich-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-pink/20 focus:border-accent-pink transition-all"
                                        />
                                    </div>
                                    <div className="relative">
                                        <div className="absolute left-4 top-3.5 text-gray-400">
                                            <MapPin size={16} className="text-accent-pink" />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="¿A dónde vas?"
                                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 font-medium text-rich-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-pink/20 focus:border-accent-pink transition-all"
                                        />
                                    </div>

                                    <div className="relative">
                                        <select className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 font-medium text-rich-black focus:outline-none focus:ring-2 focus:ring-accent-pink/20 focus:border-accent-pink transition-all appearance-none">
                                            <option value="" disabled selected>Tipo de Carga</option>
                                            <option value="pallets">Pallets Standard</option>
                                            <option value="container">Contenedor 20ft</option>
                                            <option value="bulk">Carga Granel</option>
                                        </select>
                                        <div className="absolute right-4 top-4 pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => window.location.href = 'https://demo.boosterchile.com/app/quote'}
                                        className="w-full bg-rich-black text-white font-bold py-4 rounded-xl mt-4 hover:bg-gray-800 transition-colors shadow-lg shadow-gray-900/10 flex items-center justify-center gap-2"
                                    >
                                        Ver Precio Estimado
                                        <ArrowRight size={18} />
                                    </button>
                                </div>

                                <div className="mt-6 flex items-center justify-center gap-4 border-t border-gray-50 pt-6">
                                    <div className="text-center">
                                        <div className="text-accent-lime font-bold text-sm">-24% CO2</div>
                                        <div className="text-[10px] text-gray-400 font-medium">Ahorro Promedio</div>
                                    </div>
                                    <div className="w-px h-8 bg-gray-100"></div>
                                    <div className="text-center">
                                        <div className="text-accent-blue font-bold text-sm">Instantáneo</div>
                                        <div className="text-[10px] text-gray-400 font-medium">Tiempo Respuesta</div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            // CARRIER: Existing Map Visual for Carriers
                            <>
                                {/* Map Header */}
                                <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-white text-xs font-bold text-gray-400 uppercase tracking-widest z-20 relative">
                                    <span>Ruta Activa</span>
                                    <div className="flex items-center gap-2 text-green-500">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                        </span>
                                        En Tránsito
                                    </div>
                                </div>

                                {/* Map Visual (Conceptual) */}
                                <div className="h-64 bg-gray-100 relative overflow-hidden group">
                                    {/* Placeholder for Map - Using a styled div to represent map texture */}
                                    <div className="absolute inset-0 bg-blue-50/50" style={{
                                        backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Chile_relief_location_map.jpg/618px-Chile_relief_location_map.jpg")',
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center -100px',
                                        filter: 'grayscale(100%) contrast(1.1) opacity(0.4)'
                                    }}></div>

                                    {/* Route PATH SVG Overlay */}
                                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
                                        {/* Santiago to North Route */}
                                        <path id="route-line" d="M 180 250 Q 190 150 185 80" stroke="#3b82f6" strokeWidth="3" fill="none" strokeDasharray="6 4" className="opacity-50" />
                                        <circle cx="180" cy="250" r="4" fill="white" stroke="#111827" strokeWidth="2" /> {/* Santiago */}
                                        <circle cx="185" cy="80" r="4" fill="#3b82f6" stroke="white" strokeWidth="2" /> {/* Antofagasta */}
                                    </svg>

                                    {/* Moving Element Container (Using offset-path) */}
                                    <div className="absolute inset-0 pointer-events-none animate-move-path path-santiago-antofagasta">
                                        {/* The Moving Object */}
                                        <div className="relative -ml-3 -mt-3">
                                            {/* Truck/Dot Icon */}
                                            <div className={`w-8 h-8 rounded-full shadow-lg flex items-center justify-center relative z-10 bg-accent-blue`}>
                                                <Truck className="w-4 h-4 text-white" />
                                            </div>
                                            {/* Ping Effect */}
                                            <div className={`absolute inset-0 rounded-full animate-ping opacity-50 bg-accent-blue`}></div>
                                        </div>
                                    </div>

                                    {/* Origin/Dest Labels */}
                                    <div className="absolute bottom-10 left-32 bg-rich-black text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg">Santiago</div>
                                    <div className="absolute top-16 left-32 bg-accent-pink text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg">Antofagasta</div>
                                </div>

                                {/* Stats Content - Homologating Tennders verifiable results */}
                                <div className="p-8 space-y-6 bg-white relative z-20">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                            <div className="text-gray-400 text-xs font-bold uppercase mb-1">Carga Retorno</div>
                                            <div className="text-2xl font-[900] text-accent-lime">100%</div>
                                            <div className="text-[10px] text-gray-400 mt-1">Ocupación</div>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                            <div className="text-gray-400 text-xs font-bold uppercase mb-1">Pago Rápido</div>
                                            <div className="text-2xl font-[900] text-accent-blue">48h</div>
                                            <div className="text-[10px] text-gray-400 mt-1">Garantizado</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 text-xs font-medium text-gray-500 bg-gray-50 p-3 rounded-xl">
                                        <CheckCircle2 className="w-4 h-4 text-accent-lime" />
                                        <span>Red de +400 Generadores verificados</span>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>

            </div >
        </section >
    )
}

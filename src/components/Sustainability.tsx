import { Leaf, Cpu, Activity, CheckCircle, Globe, BarChart3, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sustainability() {
    return (
        <section className="py-20 md:py-32 bg-rich-black text-white overflow-hidden relative" id="sustainability">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-lime/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header: Narrativa Maestra */}
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-white/10"
                    >
                        <Leaf className="w-4 h-4 text-accent-lime" />
                        <span className="text-sm font-semibold tracking-wide">COMPROMISO 1% FOR THE PLANET</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-6xl font-[900] tracking-tighter leading-tight mb-6">
                        Logística como motor de <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-lime to-accent-blue">regeneración</span>.
                    </h2>
                    <p className="text-xl text-gray-400 leading-relaxed">
                        Transformamos cada transacción en un acto de responsabilidad climática.
                        Booster no solo mueve carga; operamos como un motor de descarbonización sistémica.
                    </p>
                </div>

                {/* 1% Model Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
                    {[
                        { step: "01", title: "Compromiso", desc: "Donamos el 1% de ventas brutas, no solo de utilidades.", icon: Globe },
                        { step: "02", title: "Entrega", desc: "Fondos directos a ONGs ambientales certificadas.", icon: ArrowRight },
                        { step: "03", title: "Certificación", desc: "Auditorías externas para garantizar impacto real.", icon: CheckCircle },
                        { step: "04", title: "Amplificación", desc: "Inspiramos acción climática colectiva en la industria.", icon: Activity }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <div className="text-accent-lime font-mono text-xl mb-4 opacity-50">{item.step}</div>
                            <item.icon className="w-8 h-8 text-white mb-6" />
                            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed font-medium">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Green AI Section */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-2xl bg-accent-blue/20 text-accent-blue">
                                <Cpu className="w-8 h-8" />
                            </div>
                            <h3 className="text-3xl font-bold">IA Verde</h3>
                        </div>
                        <h4 className="text-2xl text-gray-300 font-medium mb-6 leading-relaxed">
                            La optimización es nuestra herramienta ética. Reducimos la huella ambiental mediante eficiencia técnica pura.
                        </h4>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-1 h-full bg-accent-lime/30 rounded-full"></div>
                                <div>
                                    <h5 className="text-white font-bold text-lg mb-1">0% Kilómetros Vacíos</h5>
                                    <p className="text-gray-400">Algoritmos que eliminan el desperdicio operativo conectando flujos de demanda en tiempo real.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-1 h-full bg-accent-blue/30 rounded-full"></div>
                                <div>
                                    <h5 className="text-white font-bold text-lg mb-1">-24% Intensidad de Carbono</h5>
                                    <p className="text-gray-400">Rutas inteligentes que reducen directamente las emisiones por tonelada-kilómetro transportada.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visual Abstract representation of "Living Network" */}
                    <div className="relative h-[400px] lg:h-[500px] bg-white/5 rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center group">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-40" />
                        <div className="relative z-10 text-center p-8">
                            <span className="text-6xl font-black text-white/10 block mb-4">CO2</span>
                            <div className="inline-flex flex-col items-center">
                                <span className="text-5xl md:text-7xl font-[900] text-accent-lime tracking-tighter">-4,250t</span>
                                <span className="text-sm font-mono text-gray-400 uppercase tracking-[0.2em] mt-2">Carbono Evitado 2024</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dashboard Concept */}
                <div className="bg-gradient-to-br from-gray-900 to-rich-black rounded-[40px] border border-white/10 p-8 md:p-16 text-center relative overflow-hidden">
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <BarChart3 className="w-12 h-12 text-accent-blue mx-auto mb-6" />
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">Transparencia Radical</h3>
                        <p className="text-gray-400 text-lg mb-8">
                            Tu impacto no es una cifra abstracta. Visualiza en tiempo real los kilogramos de CO2 ahorrados y la trazabilidad exacta de tu contribución al 1%.
                        </p>
                        <div className="inline-flex items-center gap-2 text-white font-bold border-b border-accent-lime pb-1">
                            Explorar Dashboard de Impacto <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

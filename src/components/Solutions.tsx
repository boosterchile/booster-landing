import { ArrowRight, Package, Truck, BarChart3, ShieldCheck } from 'lucide-react';

export default function Solutions() {
    return (
        <section className="py-16 md:py-24 bg-gray-50" id="solutions">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12 lg:mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-[900] tracking-tighter text-rich-black mb-6">
                        Una plataforma, <br /> dos soluciones potentes.
                    </h2>
                    <p className="text-lg md:text-xl text-charcoal font-medium">
                        Conectamos la oferta y la demanda para maximizar la eficiencia de cada kilómetro recorrido.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Card 1: Generadores de Carga */}
                    <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-pink/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent-pink/10 transition-all"></div>

                        <div className="relative z-10 h-full flex flex-col">
                            <div className="w-14 h-14 rounded-2xl bg-accent-pink/10 flex items-center justify-center mb-8">
                                <Package className="w-7 h-7 text-accent-pink" />
                            </div>

                            <h3 className="text-3xl font-[900] tracking-tight text-rich-black mb-4">
                                Generadores de Carga
                            </h3>
                            <p className="text-lg text-charcoal mb-8 leading-relaxed">
                                Reduce tu huella de carbono y optimiza tus costos logísticos con trazabilidad total.
                            </p>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {[
                                    "Trazabilidad en tiempo real",
                                    "Certificados de Huella de Carbono",
                                    "Reducción de costos por eficiencia"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 font-semibold text-charcoal/90">
                                        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                            <ShieldCheck className="w-3.5 h-3.5 text-accent-lime" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <button className="w-full py-4 rounded-full border-2 border-rich-black text-rich-black font-bold hover:bg-rich-black hover:text-white transition-colors flex items-center justify-center gap-2">
                                Cotizar Envío <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Card 2: Transportistas */}
                    <div className="bg-rich-black rounded-[2.5rem] p-10 shadow-xl border border-gray-800 hover:shadow-2xl transition-shadow relative overflow-hidden group text-white">
                        {/* Abstract Lines */}
                        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent"></div>

                        <div className="relative z-10 h-full flex flex-col">
                            <div className="w-14 h-14 rounded-2xl bg-accent-blue/20 flex items-center justify-center mb-8">
                                <Truck className="w-7 h-7 text-accent-blue" />
                            </div>

                            <h3 className="text-3xl font-[900] tracking-tight text-white mb-4">
                                Transportistas
                            </h3>
                            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                                Elimina los retornos vacíos y accede a carga certificada para aumentar tus ingresos.
                            </p>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {[
                                    "0% Kilómetros Vacíos",
                                    "Pago garantizado y rápido",
                                    "Optimización de flota con IA"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 font-semibold text-gray-200">
                                        <div className="w-6 h-6 rounded-full bg-blue-900/50 flex items-center justify-center flex-shrink-0">
                                            <BarChart3 className="w-3.5 h-3.5 text-accent-blue" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <button className="w-full py-4 rounded-full bg-white text-rich-black font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 mt-auto">
                                Unirme como Transportista <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

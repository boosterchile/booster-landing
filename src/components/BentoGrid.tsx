import { motion } from 'framer-motion';
import { Bot, Zap, Leaf, Map, ShieldCheck, Wallet } from 'lucide-react';

const features = [
    {
        title: "Optimización IA",
        description: "Nuestros algoritmos conectan carga y camiones para rutas 100% eficientes.",
        icon: Bot,
        className: "lg:col-span-2 bg-rich-black text-white",
        iconColor: "text-accent-pink"
    },
    {
        title: "0% Retornos Vacíos",
        description: "La pesadilla del transportista, resuelta. Siempre viaja cargado.",
        icon: Wallet,
        className: "lg:row-span-2 bg-white border border-gray-200 shadow-xl shadow-gray-200/50",
        iconColor: "text-rich-black"
    },
    {
        title: "Eco-Friendly",
        description: "Reduce emisiones y obtén certificados válidos.",
        icon: Leaf,
        className: "bg-gray-50 border border-gray-100",
        iconColor: "text-accent-lime"
    },
    {
        title: "Trazabilidad Total",
        description: "Visibilidad satelital de tu carga en todo momento.",
        icon: Map,
        className: "bg-gray-50 border border-gray-100",
        iconColor: "text-accent-blue"
    },
    {
        title: "Pagos Rápidos",
        description: "Flujo de caja saludable para transportistas.",
        icon: Zap,
        className: "bg-gray-50 border border-gray-100",
        iconColor: "text-yellow-500"
    },
    {
        title: "Carga Segura",
        description: "Verificación rigurosa de todos los actores.",
        icon: ShieldCheck,
        className: "lg:col-span-2 bg-accent-blue/5 border border-accent-blue/10",
        iconColor: "text-accent-blue"
    }
];

export default function BentoGrid() {
    return (
        <section className="py-16 md:py-24 bg-white" id="features">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-12 lg:mb-16 max-w-2xl">
                    <h2 className="text-4xl md:text-6xl font-[900] tracking-tighter text-rich-black mb-6">
                        Tecnología que mueve <br />
                        al <span className="text-gray-400">mundo real.</span>
                    </h2>
                    <p className="text-lg md:text-xl text-charcoal font-medium leading-relaxed">
                        Nuestra plataforma reemplaza la incertidumbre con datos, eficiencia y sostenibilidad verificada.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto lg:auto-rows-[280px]">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5 }}
                            className={`p-8 rounded-3xl flex flex-col justify-between overflow-hidden relative group transition-all duration-300 ${feature.className}`}
                        >
                            <div className="relative z-10">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-white/10 ${feature.iconColor === 'text-rich-black' ? 'bg-gray-100' : ''}`}>
                                    <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                                </div>
                                <h3 className="text-2xl font-bold tracking-tight mb-2">{feature.title}</h3>
                                <p className={`font-medium ${feature.className.includes('text-white') ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {feature.description}
                                </p>
                            </div>

                            {/* Decorative gradients/shapes */}
                            {feature.className.includes('rich-black') && (
                                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent-pink/20 transition-all" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

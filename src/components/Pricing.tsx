import { Check, Info } from 'lucide-react';
import { motion } from 'framer-motion';


const plans = [
    {
        name: 'Gratis',
        description: 'Para transportistas que recién comienzan.',
        price: '$0',
        period: '/mes',
        commission: '5% por transacción',
        features: [
            'Acceso a todas las ofertas de carga',
            'Trazabilidad de Huella de Carbono (Sin certificado)',
            'Pasarela de Pagos Segura',
            'App Móvil para Choferes',
            'Soporte por Email'
        ],
        cta: 'Comenzar Gratis',
        popular: false,
        color: 'bg-white',
        textColor: 'text-nara-black',
        buttonColor: 'bg-gray-100 text-nara-black hover:bg-gray-200'
    },
    {
        name: 'Individual',
        description: 'Para dueños de camión que buscan crecer.',
        price: '$15.000',
        period: '/mes',
        commission: '5% por transacción',
        features: [
            'Todo lo del plan Gratis',
            'Certificación Huella de Carbono ISO 14064',
            'Optimización de Rutas (Seguridad, Eco, Costos)',
            'Alertas de Carga Premium',
            'Soporte Prioritario por WhatsApp'
        ],
        cta: 'Prueba Gratis 30 Días',
        popular: true,
        color: 'bg-nara-black',
        textColor: 'text-white',
        buttonColor: 'bg-accent-blue text-white hover:bg-blue-600'
    },
    {
        name: 'Empresa',
        description: 'Para flotas que necesitan eficiencia a escala.',
        price: 'A medida',
        period: '',
        commission: 'Desde 2% por transacción',
        features: [
            'Todo lo del plan Individual',
            'Comisión regresiva según tamaño de flota',
            'Gestión de Flota Avanzada',
            'API de Integración ERP',
            'Account Manager Dedicado'
        ],
        cta: 'Cotizar Plan',
        popular: false,
        color: 'bg-white',
        textColor: 'text-nara-black',
        buttonColor: 'bg-rich-black text-white hover:bg-gray-800'
    }
];

export default function Pricing() {


    return (
        <section className="py-24 bg-background-base relative overflow-hidden" id="pricing">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-[900] text-nara-black mb-6 tracking-tight"
                    >
                        Planes transparentes para <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-electric">Transportistas.</span>
                    </motion.h2>
                    <p className="text-xl text-gray-500">
                        Únete a la red más eficiente. Paga solo cuando ganas o mejora tu operación con herramientas premium.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 items-start">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`rounded-[2.5rem] p-8 lg:p-10 relative transition-transform hover:-translate-y-2 duration-300 ${plan.popular ? 'shadow-2xl shadow-blue-900/20 scale-105 z-10' : 'shadow-xl shadow-gray-100 border border-gray-100'}`}
                            style={{ backgroundColor: plan.name === 'Individual' ? '#111827' : 'white' }}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-lime text-nara-black font-bold px-4 py-1 rounded-full text-sm shadow-lg">
                                    MÁS POPULAR
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className={`text-xl font-bold mb-2 ${plan.textColor}`}>{plan.name}</h3>
                                <p className={`text-sm ${plan.name === 'Individual' ? 'text-gray-400' : 'text-gray-500'}`}>{plan.description}</p>
                            </div>

                            <div className="mb-8 flex items-baseline gap-1">
                                <span className={`text-5xl font-[900] tracking-tighter ${plan.textColor}`}>{plan.price}</span>
                                <span className={`text-sm font-medium ${plan.name === 'Individual' ? 'text-gray-400' : 'text-gray-500'}`}>{plan.period}</span>
                            </div>

                            <div className="mb-8 p-4 rounded-xl bg-opacity-10 bg-current">
                                <div className="flex items-center gap-2 mb-1">
                                    <Info size={16} className={plan.name === 'Individual' ? 'text-accent-blue' : 'text-gray-400'} />
                                    <span className={`text-xs font-bold uppercase tracking-wide ${plan.name === 'Individual' ? 'text-gray-300' : 'text-gray-500'}`}>Comisión por Carga</span>
                                </div>
                                <p className={`font-bold text-lg ${plan.textColor}`}>{plan.commission}</p>
                            </div>

                            <ul className="space-y-4 mb-10">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <div className={`mt-0.5 min-w-[20px] h-5 rounded-full flex items-center justify-center ${plan.name === 'Individual' ? 'bg-blue-500/20 text-accent-blue' : 'bg-green-100 text-green-600'}`}>
                                            <Check size={12} strokeWidth={3} />
                                        </div>
                                        <span className={`text-sm font-medium ${plan.name === 'Individual' ? 'text-gray-300' : 'text-gray-600'}`}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => window.location.href = 'https://demo.boosterchile.com'}
                                className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98] ${plan.buttonColor}`}
                            >
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

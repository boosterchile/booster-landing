import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, Upload, User, Truck, FileText, Smartphone, CreditCard, AlertCircle } from 'lucide-react';

export default function DriverOnboarding() {
    const [step, setStep] = useState(1);
    const totalSteps = 3;

    const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps + 1));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-nara-black">Registro de Conductor</h1>
                <p className="text-charcoal mt-2">Completa tu perfil para comenzar a tomar cargas.</p>
            </div>

            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10 rounded-full"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-accent-blue transition-all duration-500 rounded-full" style={{ width: `${((step - 1) / totalSteps) * 100}%` }}></div>

                {[1, 2, 3].map((s) => (
                    <div key={s} className={`flex flex-col items-center gap-2 bg-gray-50 p-2 rounded-xl transition-colors ${step >= s ? 'bg-white' : ''}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-sm border-4 ${step > s ? 'bg-accent-lime text-white border-accent-lime' :
                                step === s ? 'bg-accent-blue text-white border-white ring-4 ring-blue-100' :
                                    'bg-gray-200 text-gray-500 border-white'
                            }`}>
                            {step > s ? <CheckCircle2 size={18} /> : s}
                        </div>
                        <span className={`text-xs font-bold ${step >= s ? 'text-nara-black' : 'text-gray-400'}`}>
                            {s === 1 ? 'Datos Personales' : s === 2 ? 'Vehículo' : 'Documentos'}
                        </span>
                    </div>
                ))}
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden relative min-h-[500px]">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="p-8 lg:p-12"
                        >
                            <h2 className="text-xl font-bold text-nara-black mb-6 flex items-center gap-2">
                                <User className="text-accent-blue" />
                                Datos Personales
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal">Nombre Completo</label>
                                    <input type="text" placeholder="Ej. Juan Pérez" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal">RUT</label>
                                    <input type="text" placeholder="12.345.678-9" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal flex items-center gap-2"><Smartphone size={14} /> Teléfono</label>
                                    <input type="tel" placeholder="+56 9 1234 5678" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal flex items-center gap-2"><CreditCard size={14} /> Cuenta Bancaria</label>
                                    <input type="text" placeholder="Banco Estado - Cuenta RUT" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all" />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="p-8 lg:p-12"
                        >
                            <h2 className="text-xl font-bold text-nara-black mb-6 flex items-center gap-2">
                                <Truck className="text-accent-blue" />
                                Datos del Vehículo
                            </h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal">Patente Camión</label>
                                    <div className="relative">
                                        <input type="text" placeholder="ABCD-12" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all uppercase font-mono tracking-wider" />
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 bg-yellow-400 text-[10px] font-bold px-1 rounded border border-black">CHL</div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal">Tipo de Camión</label>
                                    <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all appearance-none">
                                        <option>Seleccionar...</option>
                                        <option>Rampla Plana</option>
                                        <option>Furgón Cerrado</option>
                                        <option>Sider (Cortina)</option>
                                        <option>Tolva</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal">Capacidad (Toneladas)</label>
                                    <input type="number" placeholder="28" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-charcoal">Año Fabricación</label>
                                    <input type="number" placeholder="2020" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue transition-all" />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="p-8 lg:p-12"
                        >
                            <h2 className="text-xl font-bold text-nara-black mb-6 flex items-center gap-2">
                                <FileText className="text-accent-blue" />
                                Documentación
                            </h2>

                            <div className="space-y-4">
                                {[
                                    { label: 'Licencia de Conducir (Clase A5)', id: 'licencia' },
                                    { label: 'Padrón del Vehículo', id: 'padron' },
                                    { label: 'Revisión Técnica al día', id: 'rt' }
                                ].map((doc) => (
                                    <div key={doc.id} className="border-2 border-dashed border-gray-200 rounded-2xl p-6 hover:bg-gray-50 hover:border-accent-blue transition-all cursor-pointer group">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-accent-blue group-hover:scale-110 transition-transform">
                                                    <Upload size={20} />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-nara-black">{doc.label}</div>
                                                    <div className="text-xs text-gray-400">PDF o JPG (Máx 5MB)</div>
                                                </div>
                                            </div>
                                            <span className="text-xs font-bold text-accent-blue opacity-0 group-hover:opacity-100 transition-opacity bg-blue-100 px-3 py-1 rounded-full">Subir Archivo</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 flex items-start gap-3 bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                                <AlertCircle className="text-yellow-600 shrink-0 mt-0.5" size={18} />
                                <p className="text-xs text-yellow-800 leading-relaxed">
                                    Tus documentos serán validados manualmente por nuestro equipo de seguridad en menos de 24 horas hábiles. Recibirás una notificación cuando tu cuenta esté activa.
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {step > 3 && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="p-8 lg:p-12 text-center h-[500px] flex flex-col items-center justify-center"
                        >
                            <div className="w-24 h-24 rounded-full bg-green-100 text-green-500 flex items-center justify-center mb-6 animate-bounce">
                                <CheckCircle2 size={48} />
                            </div>
                            <h2 className="text-3xl font-bold text-nara-black mb-2">¡Todo Listo!</h2>
                            <p className="text-charcoal max-w-md mx-auto mb-8">
                                Hemos recibido tu información. Tu perfil está en proceso de validación. Puedes explorar el dashboard mientras esperas.
                            </p>
                            <button onClick={() => window.location.href = '/app'} className="bg-rich-black text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">
                                Ir al Dashboard
                            </button>
                        </motion.div>
                    )}

                </AnimatePresence>

                {/* Footer Actions */}
                {step <= 3 && (
                    <div className="absolute bottom-0 left-0 w-full p-6 bg-white border-t border-gray-100 flex items-center justify-between">
                        <button
                            onClick={prevStep}
                            className={`font-bold text-gray-500 hover:text-nara-black px-4 py-2 ${step === 1 ? 'invisible' : ''}`}
                        >
                            Atrás
                        </button>
                        <button
                            onClick={nextStep}
                            className="bg-rich-black text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center gap-2 shadow-lg shadow-gray-900/10"
                        >
                            {step === 3 ? 'Finalizar Registro' : 'Continuar'}
                            <ChevronRight size={18} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

import { useState } from 'react';
import { MapPin, Calendar, Box, Truck, Info, CheckCircle2, ArrowRight } from 'lucide-react';
import ShipmentMap from '../../components/ShipmentMap';

export default function BookShipment() {
    const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);

    const vehicles = [
        {
            id: 'flatbed',
            name: 'Camión Plano',
            capacity: '28 Ton',
            price: '$450.000',
            time: 'Llega en 2 hrs',
            icon: Truck,
            recommended: true
        },
        {
            id: 'closed',
            name: 'Furgón Cerrado',
            capacity: '26 Ton',
            price: '$480.000',
            time: 'Llega en 4 hrs',
            icon: Truck,
            recommended: false
        },
        {
            id: 'sider',
            name: 'Sider (Cortina)',
            capacity: '27 Ton',
            price: '$520.000',
            time: 'Llega mañana',
            icon: Truck,
            recommended: false
        }
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 h-auto lg:h-[calc(100vh-140px)]">
            {/* Left Panel - Form & Selection */}
            <div className="w-full lg:w-1/3 flex flex-col gap-4 sm:gap-6 overflow-y-auto">

                {/* Route Inputs */}
                <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-nara-black mb-4">Tu Ruta</h2>
                    <div className="space-y-4 relative">
                        <div className="absolute left-3.5 top-4 bottom-10 w-0.5 bg-gray-200"></div>

                        <div className="relative">
                            <div className="absolute left-0 top-3 text-nara-black">
                                <div className="w-3 h-3 rounded-full border-[3px] border-nara-black bg-white"></div>
                            </div>
                            <div className="pl-8">
                                <label className="text-xs font-bold text-gray-400 block mb-1">ORIGEN</label>
                                <input type="text" defaultValue="Santiago, RM" className="w-full font-medium text-nara-black border-b border-gray-200 pb-2 focus:outline-none focus:border-nara-black transition-colors" />
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute left-0 top-3 text-accent-pink">
                                <MapPin size={16} fill="currentColor" className="text-accent-pink" />
                            </div>
                            <div className="pl-8">
                                <label className="text-xs font-bold text-gray-400 block mb-1">DESTINO</label>
                                <input type="text" defaultValue="Valparaíso, V" className="w-full font-medium text-nara-black border-b border-gray-200 pb-2 focus:outline-none focus:border-nara-black transition-colors" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex gap-4">
                        <div className="flex-1">
                            <label className="text-xs font-bold text-gray-400 block mb-1 flex items-center gap-1"><Calendar size={10} /> FECHA</label>
                            <input type="date" className="w-full font-medium text-nara-black border-b border-gray-200 pb-2 focus:outline-none focus:border-nara-black" />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs font-bold text-gray-400 block mb-1 flex items-center gap-1"><Box size={10} /> CARGA</label>
                            <select className="w-full font-medium text-nara-black border-b border-gray-200 pb-2 focus:outline-none focus:border-nara-black bg-transparent">
                                <option>Pallets</option>
                                <option>Granel</option>
                                <option>Contenedor</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Vehicle Selection */}
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-400 text-xs uppercase tracking-wider px-2">Vehículos Disponibles</h3>
                    {vehicles.map((v) => (
                        <div
                            key={v.id}
                            onClick={() => setSelectedVehicle(v.id)}
                            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all relative ${selectedVehicle === v.id
                                ? 'bg-nara-black border-nara-black text-white shadow-lg'
                                : 'bg-white border-transparent hover:border-gray-200 text-nara-black'
                                }`}
                        >
                            {v.recommended && (
                                <div className="absolute -top-3 right-4 bg-accent-lime text-nara-black text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                                    RECOMENDADO
                                </div>
                            )}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${selectedVehicle === v.id ? 'bg-gray-800' : 'bg-gray-100'}`}>
                                        <v.icon size={20} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">{v.name}</div>
                                        <div className={`text-xs ${selectedVehicle === v.id ? 'text-gray-400' : 'text-gray-500'}`}>{v.capacity} • {v.time}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-lg">{v.price}</div>
                                    <div className={`text-[10px] ${selectedVehicle === v.id ? 'text-gray-400' : 'text-gray-400'}`}><Info size={10} className="inline mr-1" />Est.</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <button disabled={!selectedVehicle} className="w-full bg-accent-blue disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-4 rounded-2xl mt-auto shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                    Solicitar Camión
                    <ArrowRight size={20} />
                </button>

            </div>

            {/* Right Panel - Map */}
            <div className="flex-1 bg-gray-100 rounded-2xl sm:rounded-[2.5rem] overflow-hidden relative shadow-inner min-h-[300px] lg:min-h-0">
                <ShipmentMap />

                {/* Floating Info Cards Overlay (Still visible over map) */}
                <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 bg-white/90 backdrop-blur p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-lg border border-white/50 max-w-[200px] sm:max-w-xs pointer-events-none">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-green-100 text-green-600 p-1.5 rounded-lg"><CheckCircle2 size={16} /></div>
                        <span className="font-bold text-xs text-nara-black">Ruta Optimizada (Eco)</span>
                    </div>
                    <p className="text-[10px] text-gray-500 leading-tight mb-2">
                        La ruta verde ahorra un 12% de combustible y es más segura.
                    </p>
                    <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                        <div className="w-3 h-1 bg-red-400 rounded-full opacity-50"></div>
                        <span className="text-[10px] text-gray-400">Rutas Alternativas (Ineficientes)</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

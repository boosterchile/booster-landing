
import { useNavigate } from 'react-router-dom';
import { Package, Truck, TrendingUp, AlertCircle, Plus } from 'lucide-react';

export default function Dashboard() {
    const navigate = useNavigate();

    const stats = [
        { title: 'Cargas Activas', value: '12', icon: Package, color: 'bg-blue-500', iconColor: 'text-white' },
        { title: 'Vehículos en Ruta', value: '8', icon: Truck, color: 'bg-green-500', iconColor: 'text-white' },
        { title: 'Ahorro CO2 (kg)', value: '1,240', icon: TrendingUp, color: 'bg-emerald-500', iconColor: 'text-white' },
        { title: 'Alertas', value: '2', icon: AlertCircle, color: 'bg-amber-500', iconColor: 'text-white' },
    ];

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-rich-black">Panel de Control</h1>
                    <p className="text-gray-500 mt-1">Bienvenido de vuelta, Felipe.</p>
                </div>
                <button
                    onClick={() => navigate('/app/quote')}
                    className="bg-accent-pink text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-accent-pink/20 hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
                >
                    <Plus size={20} />
                    Nueva Carga
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-3 sm:gap-4 hover:shadow-md transition-shadow group cursor-default overflow-hidden">
                        <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl ${stat.color} ${stat.iconColor} shadow-lg shadow-gray-200 group-hover:scale-110 transition-transform shrink-0`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 font-medium mb-1">{stat.title}</p>
                            <h3 className="text-2xl sm:text-3xl font-black text-rich-black">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Activity Chart Area */}
                <div className="lg:col-span-2 bg-white p-4 sm:p-8 rounded-2xl sm:rounded-[2.5rem] shadow-sm border border-gray-100 min-h-[300px] sm:min-h-[400px] flex flex-col">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-rich-black">Actividad de Envíos</h3>
                        <select className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1 text-sm font-medium text-gray-600 outline-none focus:ring-2 focus:ring-accent-blue/20">
                            <option>Últimos 7 días</option>
                            <option>Este mes</option>
                        </select>
                    </div>
                    <div className="flex-1 bg-gray-50 rounded-3xl flex flex-col items-center justify-center border-2 border-dashed border-gray-200 gap-4 relative overflow-hidden group">
                        <TrendingUp size={48} className="text-gray-300 group-hover:text-accent-blue transition-colors" />
                        <p className="text-gray-400 font-medium">Gráfico de actividad en tiempo real</p>
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/50 pointer-events-none"></div>
                    </div>
                </div>

                {/* Recent Shipments Sidebar */}
                <div className="bg-rich-black text-white p-4 sm:p-8 rounded-2xl sm:rounded-[2.5rem] shadow-xl flex flex-col">
                    <h3 className="text-xl font-bold mb-6">Envíos Recientes</h3>
                    <div className="space-y-4 flex-1">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group border border-white/5 hover:border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-accent-blue/20 flex items-center justify-center text-accent-blue group-hover:bg-accent-blue group-hover:text-white transition-colors">
                                    <Package size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="font-bold text-sm">Carga #{8942 + i}</h4>
                                        <span className="text-[10px] font-bold bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">EN RUTA</span>
                                    </div>
                                    <p className="text-xs text-gray-400">Hace {i * 2 + 5} min • Santiago → Valparaíso</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-8 py-4 rounded-xl border border-gray-700 hover:bg-gray-700 hover:text-white text-gray-300 transition-colors text-sm font-bold flex items-center justify-center gap-2 group">
                        Ver Todo
                        <TrendingUp size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
}

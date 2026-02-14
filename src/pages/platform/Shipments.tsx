import { Package, Search, Filter } from 'lucide-react';

export default function Shipments() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-rich-black">Mis Cargas</h1>
                    <p className="text-gray-500">Gestiona y monitorea tus envíos activos e históricos.</p>
                </div>
                <button className="bg-rich-black text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-opacity-90 flex items-center gap-2">
                    <Package size={18} />
                    Nueva Solicitud
                </button>
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Buscar por ID, Origen o Destino..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue"
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center gap-2">
                        <Filter size={16} />
                        Filtros
                    </button>
                    <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 bg-white focus:outline-none">
                        <option>Todos los Estados</option>
                        <option>En Tránsito</option>
                        <option>Entregado</option>
                        <option>Pendiente</option>
                    </select>
                </div>
            </div>

            {/* Shipments List (Placeholder) */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-12 text-center">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Package className="text-gray-300" size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">No hay cargas activas</h3>
                    <p className="text-gray-500 max-w-sm mx-auto mb-6">
                        Aún no tienes envíos registrados en la plataforma. Comienza cotizando tu primera carga.
                    </p>
                    <a href="/app/quote" className="text-accent-blue font-bold hover:underline">
                        Crear una solicitud ahora
                    </a>
                </div>
            </div>
        </div>
    );
}

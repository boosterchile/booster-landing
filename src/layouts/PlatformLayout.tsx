import { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Truck,
    Package,
    Map,
    FileText,
    Settings,
    Bell,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Menu,
    X
} from 'lucide-react';

export default function PlatformLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    const navigation = [
        { name: 'Inicio', href: '/app', icon: LayoutDashboard },
        { name: 'Nueva Carga', href: '/app/quote', icon: Map },
        { name: 'Mis Cargas', href: '/app/shipments', icon: Package },
        { name: 'Flota', href: '/app/fleet', icon: Truck },
        { name: 'Documentos', href: '/app/documents', icon: FileText },
        { name: 'Configuración', href: '/app/settings', icon: Settings },
    ];

    const handleNavClick = () => {
        setMobileOpen(false);
    };

    const sidebarContent = (
        <>
            {/* Logo Area */}
            <div className="h-16 flex flex-col items-center justify-center border-b border-gray-800 relative">
                <button
                    onClick={() => setMobileOpen(false)}
                    className="absolute right-3 top-4 lg:hidden text-gray-400 hover:text-white"
                >
                    <X size={20} />
                </button>
                {collapsed ? (
                    <div className="w-8 h-8 bg-accent-blue rounded-lg flex items-center justify-center font-bold text-lg">B</div>
                ) : (
                    <>
                        <img src="/booster-logo.png" alt="Booster" className="h-6 opacity-90 brightness-0 invert" />
                        <span className="absolute bottom-2 right-4 bg-yellow-400 text-[8px] text-nara-black px-1.5 py-0.5 rounded font-bold uppercase tracking-wider transform rotate-[-5deg]">
                            Modo Demo
                        </span>
                    </>
                )}
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                {navigation.map((item) => {
                    const isActive = location.pathname === item.href || (item.href !== '/app' && location.pathname.startsWith(item.href));
                    return (
                        <NavLink
                            key={item.name}
                            to={item.href}
                            onClick={handleNavClick}
                            className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-3 rounded-xl transition-all group
                  ${isActive
                                    ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/20'
                                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'}
                `}
                            title={collapsed ? item.name : ''}
                        >
                            <item.icon size={20} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'} />
                            {!collapsed && <span className="font-medium text-sm">{item.name}</span>}
                        </NavLink>
                    )
                })}
            </nav>

            {/* User Profile (Bottom) */}
            <div className="p-4 border-t border-gray-800">
                <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-pink to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-inner shrink-0">
                        FV
                    </div>
                    {!collapsed && (
                        <div className="flex-1 overflow-hidden">
                            <div className="text-sm font-bold truncate">Felipe V.</div>
                            <div className="text-xs text-gray-500 truncate">Generador</div>
                        </div>
                    )}
                    {!collapsed && <LogOut size={16} className="text-gray-500 hover:text-white cursor-pointer shrink-0" />}
                </div>
            </div>
        </>
    );

    return (
        <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">

            {/* === MOBILE SIDEBAR (fixed overlay, completely outside flex flow) === */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-40 w-64
                    bg-rich-black text-white flex flex-col
                    transition-transform duration-300
                    lg:hidden
                    ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                {sidebarContent}
            </aside>

            {/* === DESKTOP SIDEBAR (part of flex flow, always visible) === */}
            <aside
                className={`
                    hidden lg:flex flex-col relative z-20
                    bg-rich-black text-white transition-all duration-300
                    ${collapsed ? 'w-20' : 'w-64'}
                `}
            >
                {sidebarContent}
                {/* Collapse Toggle - Desktop only */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute -right-3 top-20 w-6 h-6 bg-accent-blue text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                    {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                </button>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">

                {/* Header */}
                <header className="h-14 lg:h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm relative z-10 shrink-0">
                    <div className="flex items-center gap-3">
                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="lg:hidden text-gray-600 hover:text-rich-black transition-colors p-1"
                        >
                            <Menu size={22} />
                        </button>
                        <h2 className="text-lg lg:text-xl font-bold text-rich-black">
                            {navigation.find(n => n.href === location.pathname)?.name || 'Inicio'}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4 lg:gap-6">
                        <button className="relative text-gray-400 hover:text-rich-black transition-colors">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-pink rounded-full"></span>
                        </button>
                        <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
                        <button className="text-sm font-semibold text-gray-600 hover:text-accent-blue transition-colors hidden sm:block">
                            Ayuda
                        </button>
                    </div>
                </header>

                {/* Content Scrollable Area */}
                <div className="flex-1 overflow-auto p-3 sm:p-4 lg:p-10">
                    <Outlet />
                </div>

            </main>
        </div>
    );
}

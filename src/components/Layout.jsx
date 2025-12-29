import React from 'react';
import { Package, PlusCircle, List, Tag, ShoppingCart } from 'lucide-react';

export default function Layout({ children, activeTab, onTabChange }) {
    const menuItems = [
        { id: 'stock-list', label: 'Stok Listesi', icon: List },
        { id: 'checkout', label: 'Hızlı Satış (Kasa)', icon: ShoppingCart },
        { id: 'add-stock', label: 'Yeni Stok Girişi', icon: PlusCircle },
        { id: 'brands', label: 'Markalar', icon: Tag },
    ];

    return (
        <div className="flex flex-col md:flex-row h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
            {/* Desktop Sidebar (Hidden on Mobile) */}
            <aside className="hidden md:flex w-64 bg-white border-r border-gray-200 flex-col">
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                    <div className="flex items-center gap-2 text-indigo-600">
                        <Package className="w-8 h-8" />
                        <h1 className="text-xl font-bold tracking-tight">Stok Takip</h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {menuItems.map(item => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => onTabChange(item.id)}
                                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <Icon className="w-5 h-5 flex-shrink-0" />
                                {item.label}
                            </button>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-200 text-xs text-center text-gray-400">
                    v1.2 (Mobile)
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-auto pb-20 md:pb-0">
                {/* Mobile Header */}
                <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-center sticky top-0 z-10 shadow-sm">
                    <div className="flex items-center gap-2 text-indigo-600">
                        <Package className="w-6 h-6" />
                        <h1 className="text-lg font-bold">Stok Takip</h1>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-4 md:px-8 md:py-8">
                    {children}
                </div>
            </main>

            {/* Mobile Bottom Navigation (Visible only on Mobile) */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around p-2 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                {menuItems.map(item => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`flex flex-col items-center justify-center w-full py-1 ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}
                        >
                            <Icon className={`w-6 h-6 ${isActive ? 'fill-current opacity-20' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
                            <span className="text-[10px] mt-1 font-medium">{item.label.replace(' (Kasa)', '')}</span>
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}

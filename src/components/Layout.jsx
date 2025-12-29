import React from 'react';
import { Package, PlusCircle, List, Tag } from 'lucide-react';

export default function Layout({ children, activeTab, onTabChange }) {
    const menuItems = [
        { id: 'stock-list', label: 'Stok Listesi', icon: List },
        { id: 'add-stock', label: 'Yeni Stok Girişi', icon: PlusCircle },
        { id: 'brands', label: 'Markalar', icon: Tag },
    ];

    return (
        <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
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
                    v1.1
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="container mx-auto px-8 py-8">
                    {children}
                </div>
            </main>
        </div>
    );
}

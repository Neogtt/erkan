import React, { useState } from 'react';
import { Plus, Trash2, Tag } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export default function BrandManager({ brands, onAddBrand, onDeleteBrand }) {
    const [newBrandName, setNewBrandName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newBrandName.trim()) return;

        const newBrand = {
            id: uuidv4(),
            name: newBrandName.trim()
        };
        onAddBrand(newBrand);
        setNewBrandName('');
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5 text-indigo-600" />
                Marka Yönetimi
            </h2>

            {/* Add Brand Form */}
            <form onSubmit={handleSubmit} className="mb-8 flex gap-2">
                <input
                    type="text"
                    value={newBrandName}
                    onChange={(e) => setNewBrandName(e.target.value)}
                    placeholder="Yeni Marka Adı..."
                    className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                />
                <button
                    type="submit"
                    disabled={!newBrandName.trim()}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                    <Plus className="w-4 h-4 mr-1" />
                    Ekle
                </button>
            </form>

            {/* Brand List */}
            <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">Kayıtlı Markalar ({brands.length})</h3>
                {brands.length === 0 && (
                    <p className="text-gray-400 text-sm italic">Henüz marka eklenmemiş.</p>
                )}
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {brands.map((brand) => (
                        <li key={brand.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-200 group hover:border-indigo-200 transition-colors">
                            <span className="font-medium text-gray-900">{brand.name}</span>
                            <button
                                onClick={() => onDeleteBrand(brand.id)}
                                className="text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                                title="Markayı Sil"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

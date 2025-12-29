import React, { useState } from 'react';
import { Plus, Save } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { PRODUCT_TYPES, COLORS } from '../data/constants';

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL'];
const GENDERS = ['Erkek', 'Kadın', 'Çocuk'];

export default function AddStockForm({ onAdd, brands }) {
    const [formData, setFormData] = useState({
        type: '',
        brand: '',
        color: '',
        gender: 'Erkek',
        size: 'M',
        purchasePrice: '',
        quantity: '1',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const newItem = {
            id: uuidv4(),
            ...formData,
            // Default to Tişört if empty (should check validation generally)
            type: formData.type || 'Tişört',
            purchasePrice: parseFloat(formData.purchasePrice),
            quantity: parseInt(formData.quantity, 10),
            createdAt: new Date().toISOString(),
        };
        onAdd(newItem);

        // Reset form smartly
        setFormData(prev => ({
            ...prev,
            purchasePrice: '',
            quantity: '1',
            // Keep brand/type/color as user might add similar items
        }));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" />
                Yeni Stok Girişi
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* Marka Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Marka</label>
                        <select
                            value={formData.brand}
                            onChange={e => setFormData({ ...formData, brand: e.target.value })}
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        >
                            <option value="">Seçiniz...</option>
                            {brands.map(brand => (
                                <option key={brand.id} value={brand.name}>{brand.name}</option>
                            ))}
                        </select>
                        {brands.length === 0 && (
                            <p className="mt-1 text-xs text-red-500">Önce "Markalar" menüsünden marka ekleyin.</p>
                        )}
                    </div>

                    {/* Ürün Tipi Dropdown */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ürün Tipi</label>
                        <select
                            required
                            value={formData.type}
                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        >
                            <option value="">Seçiniz...</option>
                            {PRODUCT_TYPES.map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>

                    {/* Renk Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Renk</label>
                        <select
                            value={formData.color}
                            onChange={e => setFormData({ ...formData, color: e.target.value })}
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        >
                            <option value="">Seçiniz...</option>
                            {COLORS.map(c => (
                                <option key={c.name} value={c.name}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Cinsiyet */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cinsiyet</label>
                        <select
                            value={formData.gender}
                            onChange={e => setFormData({ ...formData, gender: e.target.value })}
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                        >
                            {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                    </div>

                    {/* Fiyat */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Alış Fiyatı (TL)</label>
                        <div className="relative rounded-md shadow-sm">
                            <input
                                type="number"
                                required
                                min="0"
                                step="0.01"
                                value={formData.purchasePrice}
                                onChange={e => setFormData({ ...formData, purchasePrice: e.target.value })}
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    {/* Adet */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Adet</label>
                        <div className="relative rounded-md shadow-sm">
                            <input
                                type="number"
                                required
                                min="1"
                                value={formData.quantity}
                                onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                                className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-2"
                                placeholder="1"
                            />
                        </div>
                    </div>
                </div>

                {/* Beden Selection - Full Width */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Beden</label>
                    <div className="flex flex-wrap gap-2">
                        {SIZES.map(size => (
                            <button
                                key={size}
                                type="button"
                                onClick={() => setFormData({ ...formData, size })}
                                className={`px-3 py-2 text-sm font-medium rounded-md border transition-all ${formData.size === size
                                        ? 'bg-indigo-600 text-white border-indigo-600 ring-2 ring-indigo-200'
                                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <button
                        type="submit"
                        className="w-full md:w-auto md:px-8 flex items-center justify-center py-2.5 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        <Save className="w-4 h-4 mr-2" />
                        Stoka Ekle
                    </button>
                </div>
            </form>
        </div>
    );
}

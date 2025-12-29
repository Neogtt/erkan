import React, { useState, useRef } from 'react';
import { Printer, Trash2, QrCode } from 'lucide-react';
import { printElement } from '../utils/printHelper';
import QRCodeLabel from './QRCodeLabel';

export default function StockList({ stock, onDelete }) {
    const [printingProduct, setPrintingProduct] = useState(null);

    // Trigger print only when printingProduct is updated and truthy
    React.useEffect(() => {
        if (printingProduct) {
            // Small delay to allow React to render the hidden container
            setTimeout(() => {
                printElement('printable-content');
                // Optional: Clear printing product after print starts
                // setPrintingProduct(null); 
            }, 100);
        }
    }, [printingProduct]);

    const onPrintClick = (product) => {
        setPrintingProduct(product);
    };

    if (stock.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                <QrCode className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Stok yok</h3>
                <p className="mt-1 text-sm text-gray-500">Yeni ürün ekleyerek başlayın.</p>
            </div>
        );
    }

    return (
        <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
            {/* Print Component - Off-screen */}
            <div style={{ position: 'absolute', top: '-10000px', left: '-10000px' }}>
                <div id="printable-content" className="print-container">
                    {printingProduct && Array.from({ length: Number(printingProduct.quantity) || 1 }).map((_, i) => (
                        <div key={i} className="page-break">
                            <QRCodeLabel product={printingProduct} />
                        </div>
                    ))}
                </div>
            </div>

            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marka</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ürün</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Renk</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cinsiyet</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Beden</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Adet</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Alış Fiyatı</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {stock.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{item.brand || '-'}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.type}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.color || '-'}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.gender}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-indigo-100 text-indigo-800">
                                    {item.size}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                {item.quantity}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(item.purchasePrice)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                <button
                                    onClick={() => onPrintClick(item)}
                                    className="text-indigo-600 hover:text-indigo-900 inline-flex items-center"
                                    title="QR Yazdır"
                                >
                                    <Printer className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => onDelete(item.id)}
                                    className="text-red-600 hover:text-red-900 inline-flex items-center"
                                    title="Sil"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

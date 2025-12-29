import React, { useEffect, useState, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { doc, updateDoc, increment, addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';
import { ScanBarcode, ShoppingCart, CheckCircle, XCircle } from 'lucide-react';

export default function Checkout({ stock }) {
    const [scanResult, setScanResult] = useState(null);
    const [foundProduct, setFoundProduct] = useState(null);
    const [message, setMessage] = useState(null); // { type: 'success'|'error', text: '' }

    // Using reference to control the scanner instance if needed, 
    // but Html5QrcodeScanner handles its own lifecycle mostly.

    useEffect(() => {
        // Initialize scanner
        const scanner = new Html5QrcodeScanner(
            "reader",
            { fps: 10, qrbox: { width: 250, height: 250 } },
            /* verbose= */ false
        );

        scanner.render(onScanSuccess, onScanFailure);

        function onScanSuccess(decodedText, decodedResult) {
            // Handle the scanned code
            // Format expectation: JSON string or just ID? 
            // Our QRCodeLabel generated a JSON string. Let's try to parse it.
            // Or maybe it just encoded the ID? 
            // Looking at QRCodeLabel.jsx: value={JSON.stringify(productData)}

            try {
                const data = JSON.parse(decodedText);
                // We assume the data has an 'id' field
                if (data && data.id) {
                    setScanResult(data.id);
                    // Stop searching if found? 
                    // scanner.clear(); // Optional: stop scanning after find
                }
            } catch (e) {
                console.log("Scan parse error (might be plain text ID)", e);
                // Maybe it is just the ID directly?
                setScanResult(decodedText);
            }
        }

        function onScanFailure(error) {
            // handle scan failure, usually better to ignore and keep scanning.
            // console.warn(`Code scan error = ${error}`);
        }

        return () => {
            scanner.clear().catch(error => {
                console.error("Failed to clear html5QrcodeScanner. ", error);
            });
        };
    }, []);

    // When scanResult changes, find the product in the provided stock list
    useEffect(() => {
        if (scanResult) {
            const product = stock.find(p => p.id === scanResult);
            if (product) {
                setFoundProduct(product);
                setMessage(null); // Clear previous messages
            } else {
                setFoundProduct(null);
                setMessage({ type: 'error', text: 'Ürün stokta bulunamadı!' });
            }
        }
    }, [scanResult, stock]);

    const handleSell = async () => {
        if (!foundProduct) return;

        if (foundProduct.quantity <= 0) {
            setMessage({ type: 'error', text: 'Stokta ürün kalmadı!' });
            return;
        }

        try {
            const productRef = doc(db, "products", foundProduct.id);

            // Decrement quantity
            await updateDoc(productRef, {
                quantity: increment(-1)
            });

            // Log transaction (Optional but good practice)
            await addDoc(collection(db, "transactions"), {
                productId: foundProduct.id,
                type: 'OUT',
                quantity: 1,
                timestamp: new Date().toISOString()
            });

            setMessage({ type: 'success', text: 'Satış Başarılı! Stok düşüldü.' });

            // Reset for next scan
            // setTimeout(() => {
            //    setFoundProduct(null);
            //    setScanResult(null);
            //    setMessage(null);
            // }, 2000);

        } catch (error) {
            console.error("Sale error:", error);
            setMessage({ type: 'error', text: 'Satış işlemi sırasında hata oluştu.' });
        }
    };

    return (
        <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <ScanBarcode className="w-6 h-6 text-indigo-600" />
                Hızlı Satış (Kasa)
            </h2>

            {/* Scanner Container */}
            <div id="reader" width="100%"></div>

            {/* Product Info & Action */}
            {foundProduct && (
                <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100 animate-in fade-in slide-in-from-bottom-4">
                    <h3 className="font-semibold text-lg text-indigo-900">{foundProduct.brand} - {foundProduct.type}</h3>
                    <p className="text-sm text-indigo-700">Renk: {foundProduct.color} | Beden: {foundProduct.size}</p>
                    <div className="mt-2 flex justify-between items-center">
                        <span className="text-2xl font-bold text-indigo-600">
                            {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(foundProduct.purchasePrice)}
                        </span>
                        <span className={`text-sm font-medium px-2 py-1 rounded ${foundProduct.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            Stok: {foundProduct.quantity}
                        </span>
                    </div>

                    <button
                        onClick={handleSell}
                        disabled={foundProduct.quantity <= 0}
                        className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        Satış Yap (Stoktan Düş)
                    </button>
                </div>
            )}

            {/* Messages */}
            {message && (
                <div className={`mt-4 p-4 rounded-lg flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                    {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    <span className="font-medium">{message.text}</span>
                </div>
            )}
        </div>
    );
}

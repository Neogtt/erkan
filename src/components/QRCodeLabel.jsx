import React, { forwardRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const QRCodeLabel = forwardRef(({ product }, ref) => {
    if (!product) return null;

    return (
        <div ref={ref} className="p-4 border border-gray-200 bg-white inline-block text-center w-[300px]">
            <div className="flex flex-col items-center gap-2">
                <h4 className="font-bold text-sm text-gray-600 uppercase tracking-widest">{product.brand}</h4>
                <h3 className="font-bold text-lg uppercase leading-none">{product.type}</h3>

                <QRCodeCanvas
                    value={JSON.stringify({ id: product.id, type: product.type, size: product.size })}
                    size={120}
                />

                <div className="flex items-center gap-4 mt-1 font-mono text-xl font-bold">
                    <span>{product.gender === 'Erkek' ? 'Man' : 'Woman'}</span>
                    <span>•</span>
                    <span className="bg-black text-white px-2 py-0.5 rounded">{product.size}</span>
                </div>

                <div className="text-gray-500 text-xs mt-1">
                    {product.id.slice(0, 8)}
                </div>
            </div>
        </div>
    );
});

QRCodeLabel.displayName = 'QRCodeLabel';

export default QRCodeLabel;

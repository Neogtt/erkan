import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import AddStockForm from './components/AddStockForm';
import StockList from './components/StockList';
import BrandManager from './components/BrandManager';

function App() {
  // --- STATE: Stock Data ---
  const [stock, setStock] = useState(() => {
    const saved = localStorage.getItem('stok_takip_data');
    return saved ? JSON.parse(saved) : [];
  });

  // --- STATE: Brand Data ---
  const [brands, setBrands] = useState(() => {
    const saved = localStorage.getItem('stok_takip_brands');
    return saved ? JSON.parse(saved) : [];
  });

  // --- STATE: Navigation ---
  const [activeTab, setActiveTab] = useState('stock-list'); // stock-list, add-stock, brands

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem('stok_takip_data', JSON.stringify(stock));
  }, [stock]);

  useEffect(() => {
    localStorage.setItem('stok_takip_brands', JSON.stringify(brands));
  }, [brands]);

  // --- HANDLERS: Stock ---
  const handleAddStock = (newItem) => {
    setStock(prev => [newItem, ...prev]);
    setActiveTab('stock-list'); // Auto navigate back to list
  };

  const handleDeleteStock = (id) => {
    if (confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
      setStock(prev => prev.filter(item => item.id !== id));
    }
  };

  // --- HANDLERS: Brands ---
  const handleAddBrand = (newBrand) => {
    setBrands(prev => [...prev, newBrand]);
  };

  const handleDeleteBrand = (id) => {
    if (confirm('Bu markayı silmek istediğinize emin misiniz?')) {
      setBrands(prev => prev.filter(b => b.id !== id));
    }
  };

  // --- RENDER CONTENT ---
  const renderContent = () => {
    switch (activeTab) {
      case 'add-stock':
        return <AddStockForm onAdd={handleAddStock} brands={brands} />;
      case 'brands':
        return <BrandManager brands={brands} onAddBrand={handleAddBrand} onDeleteBrand={handleDeleteBrand} />;
      case 'stock-list':
      default:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Stok Listesi</h2>
              <div className="flex gap-2">
                <span className="text-sm text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                  Toplam Ürün: {stock.length}
                </span>
                <span className="text-sm text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
                  Toplam Adet: {stock.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0)}
                </span>
              </div>
            </div>
            <StockList stock={stock} onDelete={handleDeleteStock} />
          </div>
        );
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;

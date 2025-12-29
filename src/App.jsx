import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase'; // Import Firestore instance
import Layout from './components/Layout';
import AddStockForm from './components/AddStockForm';
import StockList from './components/StockList';
import BrandManager from './components/BrandManager';
import Checkout from './components/Checkout';

function App() {
  // --- STATE: Stock & Brands (Real-time from Firebase) ---
  const [stock, setStock] = useState([]);
  const [brands, setBrands] = useState([]);
  const [activeTab, setActiveTab] = useState('stock-list'); // stock-list, add-stock, brands

  // --- FIRESTORE SUBSCRIPTIONS ---
  useEffect(() => {
    // 1. Subscribe to 'products' collection
    const unsubStock = onSnapshot(collection(db, "products"), (snapshot) => {
      const stockData = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
      // Sort by createdAt descending if exists
      stockData.sort((a, b) => (new Date(b.createdAt) - new Date(a.createdAt)));
      setStock(stockData);
    });

    // 2. Subscribe to 'brands' collection
    const unsubBrands = onSnapshot(collection(db, "brands"), (snapshot) => {
      const brandData = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
      setBrands(brandData);
    });

    return () => {
      unsubStock();
      unsubBrands();
    };
  }, []);

  // --- HANDLERS: Stock (Firestore) ---
  const handleAddStock = async (newItem) => {
    try {
      // Remove 'id' if generic UUID was used, let Firestore generate one
      // or keep it if you want custom IDs. Using Firestore auto-ID is cleaner.
      // We'll strip the manually generated ID if it exists and let Firestore assign one,
      // OR we can setDoc with that ID. Simplest is addDoc.
      const { id, ...itemData } = newItem;
      await addDoc(collection(db, "products"), itemData);
      setActiveTab('stock-list');
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Stok eklenirken hata oluştu!");
    }
  };

  const handleDeleteStock = async (id) => {
    if (confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
      try {
        await deleteDoc(doc(db, "products", id));
      } catch (error) {
        console.error("Error deleting document: ", error);
        alert("Silinirken hata oluştu.");
      }
    }
  };

  // --- HANDLERS: Brands (Firestore) ---
  const handleAddBrand = async (newBrand) => {
    try {
      const { id, ...brandData } = newBrand;
      await addDoc(collection(db, "brands"), brandData);
    } catch (error) {
      console.error("Error adding brand: ", error);
    }
  };

  const handleDeleteBrand = async (id) => {
    if (confirm('Bu markayı silmek istediğinize emin misiniz?')) {
      try {
        await deleteDoc(doc(db, "brands", id));
      } catch (error) {
        console.error("Error deleting brand: ", error);
      }
    }
  };

  // --- RENDER CONTENT ---
  const renderContent = () => {
    switch (activeTab) {
      case 'checkout':
        return <Checkout stock={stock} />;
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

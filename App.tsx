
import React, { useState, useEffect } from 'react';
import { Product, ProductType } from './types';
import { HANDBAGS, ATELIER_BOOTS } from './constants.tsx';
import { ProductGrid } from './components/ProductGrid';
import { AssistantFab } from './components/AssistantFab';
import { MasterDashboard } from './components/MasterDashboard';

const App: React.FC = () => {
  const [tab, setTab] = useState<'ready' | 'atelier' | 'b2b' | 'admin'>('ready');
  const [products, setProducts] = useState<Product[]>([]);

  // Inicializar productos desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem('upcycling_boots_inventory');
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      // Ahora inicializamos vacío por defecto para que el usuario suba lo suyo
      setProducts([]);
      localStorage.setItem('upcycling_boots_inventory', JSON.stringify([]));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('upcycling_boots_inventory', JSON.stringify(newProducts));
  };

  const handleAddProduct = (newProduct: Product) => {
    const updated = [newProduct, ...products];
    saveProducts(updated);
    setTab(newProduct.type === ProductType.READY_TO_WEAR ? 'ready' : 'atelier');
  };

  const handleClearCatalog = () => {
    saveProducts([]);
    alert('Catálogo borrado. Puedes empezar de cero.');
  };

  const handlePurchase = (product: Product) => {
    const confirmed = window.confirm(`¿Deseas iniciar la adquisición de "${product.name}" por ${product.price}€? Nuestro concierge contactará contigo.`);
    if (confirmed) {
      const updated = products.map(p => p.id === product.id ? { ...p, status: 'sold_out' as const } : p);
      saveProducts(updated);
      alert('Reserva enviada. Un asesor premium de Upcycling Boots te contactará en breve.');
    }
  };

  const rtwProducts = products.filter(p => p.type === ProductType.READY_TO_WEAR);
  const atelierProducts = products.filter(p => p.type === ProductType.ATELIER_BOOT);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setTab('ready')}>
            <div className="bg-black p-2 rounded-lg shadow-md flex-shrink-0 flex items-center justify-center w-14 h-14">
               <img src="logo.png" alt="Logo" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl md:text-2xl font-bold tracking-tighter uppercase luxury-font leading-none">Upcycling Boots</h1>
              <p className="text-[8px] tracking-[0.3em] uppercase text-malibu-sunset font-bold mt-1">Authentic Heritage Handbags</p>
            </div>
          </div>
          
          <nav className="flex gap-6 md:gap-8 text-[10px] uppercase tracking-widest font-bold">
            <button 
              onClick={() => setTab('ready')}
              className={`pb-2 border-b-2 transition-all ${tab === 'ready' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}
            >
              Ready to Wear
            </button>
            <button 
              onClick={() => setTab('atelier')}
              className={`pb-2 border-b-2 transition-all ${tab === 'atelier' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}
            >
              The Atelier
            </button>
            <button 
              onClick={() => setTab('b2b')}
              className={`pb-2 border-b-2 transition-all ${tab === 'b2b' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}
            >
              B2B
            </button>
            <button 
              onClick={() => setTab('admin')}
              className={`pb-2 border-b-2 transition-all flex items-center gap-1 ${tab === 'admin' ? 'border-malibu-sunset text-malibu-sunset' : 'border-transparent text-gray-300 hover:text-malibu-sunset'}`}
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
              Subir Bolso
            </button>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
             <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold border-l pl-4 border-gray-200">
               California Luxury
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full py-12 px-4">
        {tab === 'ready' && (
          <section className="animate-in fade-in duration-700">
            <div className="text-center mb-16">
              <h2 className="text-5xl luxury-font mb-4 italic">Ready to Wear</h2>
              <p className="text-gray-400 text-sm tracking-widest uppercase">Piezas Únicas de Disponibilidad Inmediata</p>
            </div>
            {rtwProducts.length > 0 ? (
              <ProductGrid 
                products={rtwProducts} 
                onAction={handlePurchase} 
                actionLabel="Adquirir esta pieza"
              />
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                <p className="luxury-font text-xl text-gray-400 italic">No hay piezas listas para llevar actualmente.</p>
                <button onClick={() => setTab('admin')} className="mt-4 text-[10px] uppercase tracking-widest font-bold text-malibu-sunset">Añadir primera pieza</button>
              </div>
            )}
          </section>
        )}

        {tab === 'atelier' && (
          <section className="animate-in fade-in duration-700">
            <div className="text-center mb-16">
              <h2 className="text-5xl luxury-font mb-4 italic">The Atelier</h2>
              <p className="text-gray-400 text-sm tracking-widest uppercase">Selecciona tu bota • Creamos tu bolso</p>
            </div>
            {atelierProducts.length > 0 ? (
              <ProductGrid 
                products={atelierProducts} 
                onAction={handlePurchase} 
                actionLabel="Elegir para diseño"
              />
            ) : (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                <p className="luxury-font text-xl text-gray-400 italic">No hay botas disponibles en el Atelier.</p>
                <button onClick={() => setTab('admin')} className="mt-4 text-[10px] uppercase tracking-widest font-bold text-malibu-sunset">Subir bota para Atelier</button>
              </div>
            )}
          </section>
        )}

        {tab === 'admin' && (
          <section className="animate-in slide-in-from-right duration-500">
            <MasterDashboard onAddProduct={handleAddProduct} onClearCatalog={handleClearCatalog} />
          </section>
        )}

        {tab === 'b2b' && (
          <section className="animate-in fade-in duration-700 px-4">
            <div className="max-w-4xl mx-auto bg-white p-16 rounded-[3rem] border border-gray-100 text-center">
              <h2 className="text-4xl luxury-font mb-6">Retail Partnerships</h2>
              <p className="text-gray-500 mb-10 leading-loose max-w-2xl mx-auto">
                Ofrecemos colecciones cápsula para boutiques exclusivas. Si eres una tienda y buscas piezas con alma californiana, contacta con nuestro equipo de logística.
              </p>
              <a href="mailto:stores@upcyclingboots.com" className="bg-black text-white px-10 py-4 uppercase text-xs tracking-[0.3em] hover:bg-malibu-sunset transition-colors">Solicitar Dossier B2B</a>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white py-16 border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50 grayscale">
            <img src="logo.png" alt="Footer Logo" className="h-8 w-auto" />
            <span className="luxury-font text-lg font-bold">UPCYCLING BOOTS</span>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-gray-400">
            <a href="#" className="hover:text-black">Instagram</a>
            <a href="#" className="hover:text-black">Atelier Journal</a>
            <a href="#" className="hover:text-black">Sostenibilidad</a>
          </div>
          <p className="text-[10px] text-gray-300 uppercase tracking-widest">© 2024 Handmade in California</p>
        </div>
      </footer>

      <AssistantFab />
    </div>
  );
};

export default App;

import React, { useState } from 'react';
import { Sliders, Save, CheckCircle2, Image, Layers, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const AdminTryOnManager = () => {
  const { products, showToast } = useShop();

  const [selectedProduct, setSelectedProduct] = useState(products[0] || null);
  const [arEnabled, setArEnabled] = useState(true);
  const [garmentType, setGarmentType] = useState('T-shirts');
  const [transparentGarmentImage, setTransparentGarmentImage] = useState(
    selectedProduct?.image || (selectedProduct?.images && selectedProduct?.images[0]) || ''
  );
  const [leftShoulder, setLeftShoulder] = useState(0.35);
  const [rightShoulder, setRightShoulder] = useState(0.65);

  const handleSelectProduct = (p) => {
    setSelectedProduct(p);
    setTransparentGarmentImage(p.image || (p.images && p.images[0]) || '');
    setGarmentType(p.category || 'T-shirts');
  };

  const handleSave = () => {
    showToast(`Virtual Try-On assets configured for ${selectedProduct?.name} ✨`);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl space-y-6 text-gray-900 animate-fadeIn">
      
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-xl font-black text-black flex items-center gap-2">
            AR / Virtual Try-On Asset Configurator <Sparkles className="w-4 h-4 text-purple-600" />
          </h2>
          <p className="text-xs text-gray-500 font-medium">Configure garment transparent PNGs and landmark anchor points per catalog product.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Select Product */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Select Product</h3>
          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {products.map(p => (
              <button
                key={p.id || p._id}
                onClick={() => handleSelectProduct(p)}
                className={`w-full p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                  (selectedProduct?.id === p.id || selectedProduct?._id === p.id)
                    ? 'border-purple-600 bg-purple-50 ring-2 ring-purple-500/20'
                    : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <img src={p.image || (p.images && p.images[0])} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="text-xs font-extrabold text-black line-clamp-1">{p.name}</h4>
                  <p className="text-[10px] text-gray-500 font-bold">₹{p.price} • {p.category}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Config Inputs */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-black uppercase">AR Availability</span>
              <button
                onClick={() => setArEnabled(!arEnabled)}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  arEnabled ? 'bg-emerald-500 text-white' : 'bg-gray-300 text-gray-700'
                }`}
              >
                {arEnabled ? 'Virtual Try-On Enabled' : 'Disabled'}
              </button>
            </div>

            <div className="space-y-3 text-xs font-bold">
              <div>
                <label className="text-gray-600 block mb-1">Transparent Garment Overlay Image URL</label>
                <input
                  type="text"
                  value={transparentGarmentImage}
                  onChange={(e) => setTransparentGarmentImage(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white border border-gray-200 font-bold text-black"
                />
              </div>

              <div>
                <label className="text-gray-600 block mb-1">Garment Type Category</label>
                <select
                  value={garmentType}
                  onChange={(e) => setGarmentType(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white border border-gray-200 font-bold text-black"
                >
                  <option>T-shirts</option>
                  <option>Shirts</option>
                  <option>Hoodies</option>
                  <option>Jackets</option>
                  <option>Cargo Pants</option>
                  <option>Jeans</option>
                </select>
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-gray-600 block">Left Shoulder Anchor Point: {leftShoulder}</label>
                <input
                  type="range"
                  min="0.2"
                  max="0.5"
                  step="0.01"
                  value={leftShoulder}
                  onChange={(e) => setLeftShoulder(parseFloat(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>
            </div>

            <button
              onClick={handleSave}
              className="w-full py-3.5 rounded-xl bg-black text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <Save className="w-4 h-4" /> Save Virtual Try-On Configuration
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

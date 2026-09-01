import React, { useRef, useState, useEffect } from 'react';
import { Camera, X, RefreshCw, ShoppingBag, Sparkles, Sliders, CheckCircle2, AlertCircle } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { apiClient } from '../../api/apiClient';

export const VirtualTryOnModal = ({ isOpen, onClose, initialProduct }) => {
  const { addToCart, showToast } = useShop();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);

  const [selectedProduct, setSelectedProduct] = useState(initialProduct);
  const [availableProducts, setAvailableProducts] = useState([]);
  const [garmentScale, setGarmentScale] = useState(1.0);
  const [offsetY, setOffsetY] = useState(0);
  const [isScanning, setIsScanning] = useState(true);
  const [capturedSnapshot, setCapturedSnapshot] = useState(null);

  useEffect(() => {
    if (initialProduct) setSelectedProduct(initialProduct);
  }, [initialProduct]);

  useEffect(() => {
    if (isOpen) {
      startCamera();
      loadTryOnProducts();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen]);

  const loadTryOnProducts = async () => {
    try {
      const res = await apiClient.getTryOnProducts();
      if (res.success && res.data) {
        setAvailableProducts(res.data);
      }
    } catch (err) {
      console.log('Failed to load try-on products:', err.message);
    }
  };

  const startCamera = async () => {
    setCameraError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
      setCameraActive(true);
      setTimeout(() => setIsScanning(false), 2500);
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraError('Camera access unavailable. Please grant browser camera permissions or try another browser.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setCameraActive(false);
  };

  const handleCapture = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/png');
    setCapturedSnapshot(dataUrl);
    showToast('Virtual Try-On preview captured! 📸');
  };

  const handleAddToCart = () => {
    if (selectedProduct) {
      addToCart(selectedProduct, 'L', 'Standard');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-gray-950 rounded-3xl border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white tracking-tight flex items-center gap-2">
                Brand Adda Virtual Try-On Studio <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
              </h2>
              <p className="text-[11px] text-gray-400 font-medium">Real-time browser camera garment overlay</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden">
          
          {/* Main Camera / Canvas Viewport */}
          <div className="lg:col-span-8 relative bg-black flex items-center justify-center min-h-[380px] sm:min-h-[460px] overflow-hidden">
            
            {cameraError ? (
              <div className="p-8 text-center space-y-4 max-w-md">
                <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
                <p className="text-sm font-bold text-white">{cameraError}</p>
                <p className="text-xs text-gray-400">Virtual Try-On currently unavailable for this environment. You can still shop products normally.</p>
                <button onClick={startCamera} className="px-5 py-2.5 rounded-full bg-white text-black font-extrabold text-xs">
                  Retry Camera
                </button>
              </div>
            ) : capturedSnapshot ? (
              <div className="relative w-full h-full">
                <img src={capturedSnapshot} alt="Captured TryOn" className="w-full h-full object-cover" />
                <button
                  onClick={() => setCapturedSnapshot(null)}
                  className="absolute top-4 right-4 px-4 py-2 rounded-full bg-black/70 text-white text-xs font-bold flex items-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Retake Photo
                </button>
              </div>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover transform -scale-x-100"
                />

                {/* Garment Overlay Image */}
                {selectedProduct && (
                  <div
                    className="absolute pointer-events-none transition-all duration-75 flex items-center justify-center"
                    style={{
                      transform: `translateY(${offsetY}px) scale(${garmentScale})`,
                      top: '22%',
                      width: '48%',
                      maxWidth: '360px'
                    }}
                  >
                    <img
                      src={selectedProduct.transparentGarmentImage || selectedProduct.image || (selectedProduct.images && selectedProduct.images[0])}
                      alt={selectedProduct.name}
                      className="w-full h-auto object-contain drop-shadow-2xl opacity-90 filter contrast-105"
                    />
                  </div>
                )}

                {/* Alignment Frame & Scanning Effect */}
                {isScanning && (
                  <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center bg-black/20">
                    <div className="w-64 h-80 border-2 border-dashed border-purple-400 rounded-3xl animate-pulse flex items-center justify-center">
                      <p className="text-xs font-extrabold text-purple-300 bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-md">
                        Align shoulders inside frame...
                      </p>
                    </div>
                  </div>
                )}

                {!isScanning && (
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 backdrop-blur-md">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> AR Alignment Ready
                  </div>
                )}

              </div>
            )}

            {/* Floating Action Controls */}
            {cameraActive && !capturedSnapshot && (
              <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-4 z-10">
                <button
                  onClick={handleCapture}
                  className="px-6 py-3 rounded-full bg-white text-black font-black text-xs flex items-center gap-2 shadow-2xl hover:scale-105 transition-all"
                >
                  <Camera className="w-4 h-4" /> Capture Snapshot
                </button>
              </div>
            )}

          </div>

          {/* Right Control & Product Selector Panel */}
          <div className="lg:col-span-4 bg-gray-900 border-l border-white/10 p-5 flex flex-col justify-between space-y-6">
            
            {/* Selected Garment Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Active Garment</h3>
              
              {selectedProduct ? (
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <img
                    src={selectedProduct.image || (selectedProduct.images && selectedProduct.images[0])}
                    alt={selectedProduct.name}
                    className="w-16 h-16 rounded-xl object-cover bg-black"
                  />
                  <div>
                    <h4 className="text-sm font-black text-white line-clamp-1">{selectedProduct.name}</h4>
                    <p className="text-xs font-extrabold text-purple-400 mt-0.5">₹{selectedProduct.price}</p>
                    <span className="inline-block text-[10px] text-gray-400 font-medium capitalize mt-1">
                      {selectedProduct.category || 'T-shirts'}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-gray-400">Select a garment below to overlay on live camera.</p>
              )}

              {/* Garment Fit Adjustments */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs font-bold text-gray-300">
                  <span className="flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-purple-400" /> Garment Scale</span>
                  <span className="text-purple-400">{Math.round(garmentScale * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.7"
                  max="1.4"
                  step="0.05"
                  value={garmentScale}
                  onChange={(e) => setGarmentScale(parseFloat(e.target.value))}
                  className="w-full accent-purple-500 bg-gray-800 rounded-lg h-2"
                />

                <div className="flex items-center justify-between text-xs font-bold text-gray-300 pt-2">
                  <span>Vertical Position (Y)</span>
                  <span className="text-purple-400">{offsetY}px</span>
                </div>
                <input
                  type="range"
                  min="-60"
                  max="60"
                  step="5"
                  value={offsetY}
                  onChange={(e) => setOffsetY(parseInt(e.target.value))}
                  className="w-full accent-purple-500 bg-gray-800 rounded-lg h-2"
                />
              </div>

              {/* Product Carousel Selector */}
              <div className="space-y-2 pt-3">
                <h4 className="text-xs font-bold text-gray-400">Try Other Catalog Products</h4>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {availableProducts.slice(0, 8).map((p) => (
                    <button
                      key={p.id || p._id}
                      onClick={() => setSelectedProduct(p)}
                      className={`flex-shrink-0 w-14 h-14 rounded-xl border p-1 transition-all ${
                        (selectedProduct?.id === p.id || selectedProduct?._id === p.id)
                          ? 'border-purple-500 ring-2 ring-purple-500/50 bg-purple-500/20'
                          : 'border-white/10 hover:border-white/30 bg-black/40'
                      }`}
                    >
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover rounded-lg" />
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl hover:opacity-95 transition-all"
            >
              <ShoppingBag className="w-4 h-4" /> Add Selected Garment to Cart ✨
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

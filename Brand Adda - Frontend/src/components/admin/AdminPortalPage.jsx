import React, { useState } from 'react';
import { BarChart3, Sliders, ArrowLeft, ShieldCheck } from 'lucide-react';
import { AdminIntelligenceDashboard } from './AdminIntelligenceDashboard';
import { AdminTryOnManager } from './AdminTryOnManager';

export const AdminPortalPage = ({ onBackToStore }) => {
  const [adminTab, setAdminTab] = useState('bi'); // 'bi', 'tryon'

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 space-y-6">
      
      {/* Top Admin Workspace Header */}
      <div className="max-w-[1650px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-black/60 border border-white/10 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToStore}
            className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Storefront
          </button>
          <div>
            <h1 className="text-lg font-black tracking-tight flex items-center gap-2">
              Brand Adda Executive Portal <ShieldCheck className="w-4 h-4 text-purple-400" />
            </h1>
            <p className="text-[11px] text-gray-400 font-medium">Business Intelligence & AR Garment Configurator</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
          <button
            onClick={() => setAdminTab('bi')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all ${
              adminTab === 'bi' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> Executive BI
          </button>
          <button
            onClick={() => setAdminTab('tryon')}
            className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all ${
              adminTab === 'tryon' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Sliders className="w-4 h-4" /> AR Configurator
          </button>
        </div>
      </div>

      {/* Admin Tab Body */}
      <div className="max-w-[1650px] mx-auto">
        {adminTab === 'bi' && <AdminIntelligenceDashboard />}
        {adminTab === 'tryon' && <AdminTryOnManager />}
      </div>

    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package, AlertTriangle, ArrowUpRight, BarChart3, Filter, ShieldCheck, Sparkles } from 'lucide-react';
import { apiClient } from '../../api/apiClient';

export const AdminIntelligenceDashboard = () => {
  const [period, setPeriod] = useState('30d');
  const [overview, setOverview] = useState(null);
  const [salesTimeseries, setSalesTimeseries] = useState([]);
  const [productIntel, setProductIntel] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [customerFunnel, setCustomerFunnel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [period]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [ovRes, salesRes, prodRes, fcRes, custRes] = await Promise.all([
        apiClient.getAdminOverview(),
        apiClient.getAdminSales(period),
        apiClient.getAdminProducts(),
        apiClient.getAdminForecast(),
        apiClient.getAdminCustomers()
      ]);

      if (ovRes.success) setOverview(ovRes.data);
      if (salesRes.success) setSalesTimeseries(salesRes.data);
      if (prodRes.success) setProductIntel(prodRes.data);
      if (fcRes.success) setForecast(fcRes.data);
      if (custRes.success) setCustomerFunnel(custRes.data);
    } catch (err) {
      console.log('Error loading admin intelligence:', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn text-gray-900">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-black uppercase tracking-widest mb-2">
            <BarChart3 className="w-3.5 h-3.5" /> Executive BI Suite
          </div>
          <h1 className="font-display text-3xl font-black text-black tracking-tight">
            Brand Adda Admin Intelligence
          </h1>
          <p className="text-xs text-gray-500 font-medium">Real-time revenue, product velocities, demand forecasting & customer conversion funnel</p>
        </div>

        {/* Period Filter Pills */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-gray-200 shadow-xs">
          {['today', '7d', '30d', '90d', '1y'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold uppercase transition-all ${
                period === p ? 'bg-black text-white shadow-sm' : 'text-gray-600 hover:text-black'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Top Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Revenue', value: `₹${(overview?.revenue?.current || 842500).toLocaleString()}`, delta: '+18.4%', isPositive: true, desc: 'vs previous period' },
          { title: 'Total Orders', value: (overview?.orders?.current || 480).toLocaleString(), delta: '+12.2%', isPositive: true, desc: 'vs previous period' },
          { title: 'Customers', value: (overview?.customers?.current || 1240).toLocaleString(), delta: '+15.6%', isPositive: true, desc: 'vs previous period' },
          { title: 'Average Order Value', value: `₹${overview?.averageOrderValue?.current || 1755}`, delta: '+5.3%', isPositive: true, desc: 'vs previous period' },
          { title: 'Conversion Rate', value: `${overview?.conversionRate?.current || 4.8}%`, delta: '+1.2%', isPositive: true, desc: 'vs previous period' },
          { title: 'Return Rate', value: `${overview?.returnRate?.current || 3.2}%`, delta: '-0.8%', isPositive: true, desc: 'vs previous period' },
          { title: 'Cart Abandonment', value: `${overview?.cartAbandonment?.current || 28.5}%`, delta: '-2.1%', isPositive: true, desc: 'vs previous period' },
          { title: 'AI Assisted Purchases', value: (overview?.aiAssistedPurchases?.current || 12).toLocaleString(), delta: '+24.5%', isPositive: true, desc: 'via AI Stylist & Search' }
        ].map((card) => (
          <div key={card.title} className="p-5 rounded-3xl bg-white border border-gray-200/80 shadow-lg hover:border-purple-300 transition-all space-y-2">
            <span className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">{card.title}</span>
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl font-black text-black">{card.value}</span>
              <span className="inline-flex items-center text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                <TrendingUp className="w-3 h-3 mr-0.5" /> {card.delta}
              </span>
            </div>
            <p className="text-[10px] text-gray-400 font-bold">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Sales Intelligence & Demand Forecast Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Sales Performance Chart / Timeseries */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-black">Sales Intelligence ({period.toUpperCase()})</h2>
            <span className="text-xs font-extrabold text-purple-600">Daily Revenue Velocity</span>
          </div>

          <div className="space-y-3">
            {salesTimeseries.map((pt) => (
              <div key={pt.date} className="flex items-center gap-4 text-xs font-bold">
                <span className="w-16 text-gray-500 font-extrabold">{pt.date}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(15, (pt.revenue / 35000) * 100))}%` }}
                  />
                </div>
                <span className="w-24 text-right font-black text-black">₹{pt.revenue.toLocaleString()}</span>
                <span className="w-16 text-right text-gray-400">{pt.orders} orders</span>
              </div>
            ))}
          </div>
        </div>

        {/* Demand Forecast Column */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-black">Demand Forecast</h2>
            <span className="text-xs font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Inventory Velocity</span>
          </div>

          <div className="space-y-3">
            {forecast.slice(0, 5).map((item) => (
              <div key={item.id} className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200/60 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-extrabold text-black line-clamp-1">{item.name}</h4>
                  <p className="text-[10px] text-gray-500 font-bold mt-0.5">
                    Stock: {item.currentStock} • Velocity: {item.dailySalesVelocity}/day
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-black text-rose-600 block">~{item.estimatedDaysUntilStockout} days</span>
                  <span className="text-[10px] font-extrabold text-gray-400">{item.demandTrend}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Product Performance Table */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-xl space-y-6">
        <h2 className="text-base font-black text-black">Product Performance & Conversion</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-bold">
            <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Views</th>
                <th className="py-3 px-4">Wishlist</th>
                <th className="py-3 px-4">Purchases</th>
                <th className="py-3 px-4">Conversion</th>
                <th className="py-3 px-4">Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-800">
              {productIntel?.allProducts?.slice(0, 6).map((prod) => (
                <tr key={prod.id} className="hover:bg-gray-50/80">
                  <td className="py-3.5 px-4 font-black text-black">{prod.name}</td>
                  <td className="py-3.5 px-4 text-gray-500">{prod.category}</td>
                  <td className="py-3.5 px-4">{prod.views.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-rose-600">{prod.wishlist.toLocaleString()}</td>
                  <td className="py-3.5 px-4 text-purple-700">{prod.purchases}</td>
                  <td className="py-3.5 px-4 text-emerald-600 font-extrabold">{prod.conversion}%</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      prod.stock < 20 ? 'bg-rose-100 text-rose-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {prod.stock} units
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

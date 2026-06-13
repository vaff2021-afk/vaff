/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sliders, TrendingUp, Users, DollarSign, Wallet, ShieldCheck, Activity, BarChart3, ChevronRight, CheckCircle } from 'lucide-react';
import { PilotSimulatorInput } from '../types';

export default function DashboardEnterprise() {
  const [inputs, setInputs] = useState<PilotSimulatorInput>({
    numberOfAffiliates: 350,
    averageOrderValue: 250000,
    commissionRate: 15,
    ordersPerAffiliate: 15,
  });

  const [activeTab, setActiveTab] = useState<'calculator' | 'products'>('calculator');
  const [campaignSuccess, setCampaignSuccess] = useState(false);

  // Recalculations
  const monthlyTotalSales = inputs.numberOfAffiliates * inputs.ordersPerAffiliate * inputs.averageOrderValue;
  const totalCommissionPaid = (monthlyTotalSales * inputs.commissionRate) / 100;
  const netEarnings = monthlyTotalSales - totalCommissionPaid;
  const marketingSaving = monthlyTotalSales * 0.25 - totalCommissionPaid; // 25% typical media cost vs performance commission

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);
  };

  const handleSliderChange = (key: keyof PilotSimulatorInput, val: number) => {
    setInputs((prev) => ({
      ...prev,
      [key]: val,
    }));
  };

  // SVG Chart points calculations based on dynamic input value
  // We simulate Month 1 of VAFF being low, and rising to Month 6 (fully optimized)
  const baseSales = [0.15, 0.28, 0.45, 0.65, 0.85, 1.0]; // scale multipliers over 6 months
  const chartPoints = baseSales.map((mult, idx) => {
    const x = 50 + idx * 80; // horizontal separation
    const maxSalesInChart = monthlyTotalSales * 1.2;
    const currentSales = monthlyTotalSales * mult;
    // Map vertical: chart height is 160. padding top 20, padding bottom 20.
    const y = 180 - (currentSales / maxSalesInChart) * 140;
    return { x, y, val: currentSales, month: `Tháng ${idx + 1}` };
  });

  const svgPathD = `M ${chartPoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;

  const products = [
    { name: 'Tinh chất dưỡng sáng da Serum Glow S', category: 'Mỹ phẩm', price: 320000, commission: '20%', ctvCount: 240, orders: 1250 },
    { name: 'Trà thảo mộc thanh lộc Slim Detox', category: 'Thực phẩm sạch', price: 180000, commission: '18%', ctvCount: 180, orders: 980 },
    { name: 'Nước xịt thơm phòng tinh dầu sả chanh', category: 'Hóa mỹ phẩm', price: 120000, commission: '15%', ctvCount: 140, orders: 670 },
  ];

  const handleLaunchCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    setCampaignSuccess(true);
    setTimeout(() => {
      setCampaignSuccess(false);
    }, 4000);
  };

  return (
    <div id="enterprise-panel" className="p-6 rounded-3xl glass-panel-accent border border-cyan-500/20 text-white relative">
      <div className="absolute top-2 right-2 flex items-center space-x-1 px-2.5 py-1 rounded bg-cyan-400/10 text-[10px] text-cyan-300 font-mono">
        <Activity className="w-3 h-3 animate-pulse text-cyan-400" />
        <span>LIVE SIMULATOR</span>
      </div>

      <div className="border-b border-white/5 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold font-display text-white">Bảng Điều Khiển - Doanh Nghiệp</h3>
          <p className="text-xs text-slate-400">Thiết lập tham số để giả lập chiến dịch tiếp thị và quản trị doanh thu.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-lg self-start">
          <button
            onClick={() => setActiveTab('calculator')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'calculator' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Mô phỏng Doanh số
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              activeTab === 'products' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sản Phẩm Tiêu Biểu
          </button>
        </div>
      </div>

      {activeTab === 'calculator' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sliders Configuration */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>Cấu Hình Chiến Dịch</span>
            </div>

            {/* Slider 1: CTV */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Số CTV thực chiến hoạt động</span>
                <span className="text-cyan-400 font-bold font-mono">{inputs.numberOfAffiliates} người</span>
              </div>
              <input
                type="range"
                min="50"
                max="1500"
                step="25"
                value={inputs.numberOfAffiliates}
                onChange={(e) => handleSliderChange('numberOfAffiliates', Number(e.target.value))}
                className="w-full accent-cyan-400 h-1 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 2: Orders per CTV */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Số đơn trung bình / CTV / Tháng</span>
                <span className="text-cyan-400 font-bold font-mono">{inputs.ordersPerAffiliate} đơn</span>
              </div>
              <input
                type="range"
                min="3"
                max="50"
                step="1"
                value={inputs.ordersPerAffiliate}
                onChange={(e) => handleSliderChange('ordersPerAffiliate', Number(e.target.value))}
                className="w-full accent-cyan-400 h-1 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 3: Price */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Giá trị đơn hàng trung bình (AOV)</span>
                <span className="text-cyan-400 font-bold font-mono">{inputs.averageOrderValue.toLocaleString('vi-VN')} đ</span>
              </div>
              <input
                type="range"
                min="50000"
                max="1000000"
                step="10000"
                value={inputs.averageOrderValue}
                onChange={(e) => handleSliderChange('averageOrderValue', Number(e.target.value))}
                className="w-full accent-cyan-400 h-1 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 4: Commission Rate */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Tỷ lệ hoa hồng thỏa thuận</span>
                <span className="text-cyan-400 font-bold font-mono">{inputs.commissionRate}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="35"
                step="1"
                value={inputs.commissionRate}
                onChange={(e) => handleSliderChange('commissionRate', Number(e.target.value))}
                className="w-full accent-cyan-400 h-1 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-lg border border-white/5 bg-slate-900/40 text-[11px] text-slate-400 leading-relaxed">
              💡 <b>Lưu ý:</b> Khác với chạy quảng cáo Facebook/TikTok thông thường cần bỏ ngân sách trả trước, mô hình VAFF chỉ trả hoa hồng <b>khi có đơn hàng thành công thực tế</b>.
            </div>
          </div>

          {/* Core calculated results panel */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Value boxes grids */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Dự phóng Doanh Số</span>
                <div className="text-base sm:text-lg font-extrabold text-cyan-400 font-mono">
                  {formatCurrency(monthlyTotalSales)}
                </div>
                <span className="text-[9px] text-slate-500">Mỗi tháng vận hành</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Chi Phí Hoa Hồng CTV</span>
                <div className="text-base sm:text-lg font-extrabold text-violet-400 font-mono">
                  {formatCurrency(totalCommissionPaid)}
                </div>
                <span className="text-[9px] text-slate-500">Tại {inputs.commissionRate}% hoa hồng sạch</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Doanh Thu Ròng Ước Tính</span>
                <div className="text-base sm:text-lg font-extrabold text-emerald-400 font-mono">
                  {formatCurrency(netEarnings)}
                </div>
                <span className="text-[9px] text-slate-500">Sau khi khấu trừ quảng cáo CTV</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Mức Tiết Kiệm Kênh Ads</span>
                <div className="text-base sm:text-lg font-extrabold text-vaff-gold font-mono">
                  {formatCurrency(marketingSaving)}
                </div>
                <span className="text-[9px] text-slate-500">So với chi trả media ads truyền thống</span>
              </div>
            </div>

            {/* Dynamic Interactive SVG Chart */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
                  Đồ Thị Tăng Trưởng Doanh Số VAFF (Dự tính 6 tháng)
                </span>
                <span className="text-[10px] text-emerald-400 font-bold uppercase bg-emerald-400/10 px-1.5 py-0.5 rounded">
                  X3 Doanh số
                </span>
              </div>

              <div className="relative w-full h-[180px] bg-slate-950/40 rounded-lg p-2 flex flex-col justify-end">
                {/* SVG path mapping */}
                <svg className="absolute inset-0 w-full h-full p-6 overflow-visible" viewBox="0 0 500 180" preserveAspectRatio="none">
                  {/* Grid parallel lines */}
                  <line x1="50" y1="20" x2="450" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="50" y1="80" x2="450" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="50" y1="140" x2="450" y2="140" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                  {/* Gradient fill area */}
                  <path
                    d={`${svgPathD} L ${chartPoints[chartPoints.length - 1].x} 180 L ${chartPoints[0].x} 180 Z`}
                    fill="url(#grad)"
                    opacity="0.15"
                  />
                  <defs>
                    <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>

                  {/* Animated Stroke Line */}
                  <path d={svgPathD} fill="none" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Nodes & tooltip pointers */}
                  {chartPoints.map((item, idx) => (
                    <g key={idx}>
                      <circle cx={item.x} cy={item.y} r="4" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
                      <text x={item.x} y={item.y - 10} fill="#94a3b8" fontSize="8" fontWeight="bold" textAnchor="middle">
                        {(item.val / 1000000).toFixed(0)}Tr
                      </text>
                      <text x={item.x} y="172" fill="#64748b" fontSize="8" textAnchor="middle">
                        {item.month}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* Top Products table & Fast launch integration mock */
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              Bao Phủ Nhãn Hàng Đang Chạy Với CTV
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500 font-semibold">
                    <th className="py-2.5">Tên sản phẩm</th>
                    <th className="py-2.5">Danh mục</th>
                    <th className="py-2.5">Giá bán lẻ</th>
                    <th className="py-2.5">Mức hoa hồng</th>
                    <th className="py-2.5">CTV Chiến</th>
                    <th className="py-2.5">Số đơn tháng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {products.map((p, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 font-semibold text-white">{p.name}</td>
                      <td className="py-3 text-slate-400">{p.category}</td>
                      <td className="py-3 font-mono font-bold text-cyan-300">{p.price.toLocaleString('vi-VN')} đ</td>
                      <td className="py-3 text-emerald-400 font-bold">{p.commission}</td>
                      <td className="py-3 font-mono">{p.ctvCount} CTV</td>
                      <td className="py-3 font-serif font-bold text-emerald-400">+{p.orders} đơn</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Pilot Creator */}
          <form onSubmit={handleLaunchCampaign} className="p-5 rounded-xl border border-dashed border-cyan-500/20 bg-slate-900/30 space-y-4">
            <div className="text-slate-300 text-xs font-bold uppercase tracking-wider">
              Khởi Tạo Thử Nghiệm Sản Phẩm Lên Hệ Thống
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Tên nhãn hàng / Tên sản phẩm</label>
                <input
                  required
                  placeholder="Ví dụ: Dầu Gội Organic vaff"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-xs focus:border-cyan-400 outline-none"
                  type="text"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Danh mục ngách</label>
                <input
                  required
                  placeholder="Tiêu dùng / Tiện ích / Gia dụng"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-xs focus:border-cyan-400 outline-none"
                  type="text"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mức hoa hồng mong muốn (%)</label>
                <input
                  required
                  defaultValue="15"
                  placeholder="Ví dụ: 15"
                  className="w-full bg-slate-950 border border-white/10 rounded-lg p-2 text-xs focus:border-cyan-400 outline-none"
                  type="number"
                  min="5"
                  max="45"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[10px] text-slate-500">
                * VAFF sẽ liên hệ kiểm duyệt nguồn gốc trước khi cho CTV lấy link.
              </span>
              <button
                type="submit"
                className="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-colors"
              >
                <span>Nộp Hồ Sơ Kích Hoạt Pilot</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {campaignSuccess && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-xs font-semibold flex items-center space-x-2 animate-fade-in">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Yêu cầu thử nghiệm đã được ghi nhận thành công! Đội ngũ kiểm soát viên VAFF sẽ liên hệ bạn ngay.</span>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Network, ArrowRightLeft, ShieldAlert, Package, CheckSquare, Award, ArrowRight, Share2, TrendingUp, HelpCircle } from 'lucide-react';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const roles = [
    {
      id: 1,
      title: 'Doanh Nghiệp / Nhà Sản Xuất',
      badge: 'Cung cấp Sản phẩm & Chính sách',
      color: 'border-cyan-500/30 hover:border-cyan-400',
      textColor: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      icon: <Package className="w-5 h-5 text-cyan-400" />,
      items: [
        'Đăng tải sản phẩm, thiết lập chính sách hoa hồng & thưởng hấp dẫn.',
        'Cung cấp bộ tài liệu, kịch bản, mẫu video & content mẫu có sẵn.',
        'Đồng hành & hỗ trợ thông tin nguồn cung ổn định cho đội ngũ bán hàng.'
      ],
      flowLabel: 'Tạo tài liệu và sản phẩm sạch'
    },
    {
      id: 2,
      title: 'Hệ Thống Trung Tâm VAFF.VN',
      badge: 'Bộ Máy Kết Nối - Đồng Hành',
      color: 'border-amber-500/30 hover:border-amber-400',
      textColor: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      icon: <Network className="w-5 h-5 text-amber-400" />,
      items: [
        'Game hóa (Gamification) thử thách, tính toán kinh nghiệm EXP thăng cấp.',
        'Tự động đối soát đơn hàng, đảm bảo hoa hồng sạch, chia sẻ nhóm chuẩn.',
        'Đào tạo chiến thuật tiếp thị thực tế, kích hoạt tinh thần đội nhóm liên tục.'
      ],
      flowLabel: 'Kết nối truyền thông & Số hóa game hóa'
    },
    {
      id: 3,
      title: 'Người Bán Online / Affiliate / KOC',
      badge: 'Nhận Nhiệm Vụ & Tạo Doanh Số',
      color: 'border-amber-500/30 hover:border-amber-400',
      textColor: 'text-vaff-gold',
      bgColor: 'bg-amber-500/10',
      icon: <Award className="w-5 h-5 text-vaff-gold" />,
      items: [
        'Nhận nhiệm vụ hàng ngày: chọn sản phẩm phù hợp sở thích.',
        'Lấy link tiếp thị riêng biệt, sáng tạo nội dung chia sẻ lên TikTok, FB, Zalo.',
        'Tạo đơn hàng, nhận hoa hồng tức thì. Tích lũy để thăng cấp, lên Trưởng phòng.'
      ],
      flowLabel: 'Lan tỏa thương hiệu, đột phá doanh số'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Visual glowing elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gradient-to-r from-violet-600/5 to-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-bold">
            <ArrowRightLeft className="w-3.5 h-3.5 text-cyan-400" />
            <span>Quy Trình Hoạt Động Khép Kín</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-display">
            Mô Hình Vận Hành Trạm VAFF.VN
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Sự phối hợp 3 bên chặt chẽ được số hóa giúp đơn giản hóa khâu quảng cáo cho nhãn hàng và gia tăng tối đa thu nhập của người tiếp thị.
          </p>
        </motion.div>

        {/* 3-Column Flow layout resembling the image */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          
          {/* Subtle directional background link (Desktop only) */}
          <div className="hidden lg:block absolute top-[45px] left-[25%] right-[25%] h-0.5 bg-gradient-to-r from-cyan-500/20 via-amber-500/30 to-amber-500/20 z-0" />

          {roles.map((role, idx) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative z-10 p-6 rounded-2xl glass-panel border ${role.color} transition-all duration-300 ${
                activeStep === idx ? 'scale-[1.02] bg-slate-900/90 shadow-lg shadow-violet-500/5' : ''
              }`}
              onMouseEnter={() => setActiveStep(idx)}
              onMouseLeave={() => setActiveStep(null)}
            >
              {/* Header inside Card */}
              <div className="flex items-start justify-between mb-6">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                    BÊN THAM GIA 0{role.id}
                  </span>
                  <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                    {role.icon}
                    {role.title}
                  </h3>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold text-white bg-white/5`}>
                  {role.id}
                </div>
              </div>

              {/* Badge */}
              <div className="mb-6 inline-block">
                <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${role.bgColor} ${role.textColor}`}>
                  {role.badge}
                </span>
                <span className="ml-2 text-[10px] text-slate-500 font-mono">Real-time sync</span>
              </div>

              {/* Bullet details */}
              <ul className="space-y-4">
                {role.items.map((item, bulletIdx) => (
                  <li key={bulletIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <CheckSquare className={`w-4 h-4 shrink-0 mt-0.5 ${role.textColor}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Dynamic Action Trigger Label */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-medium text-slate-400">
                <span>Dòng truyền tin:</span>
                <span className={`font-semibold ${role.textColor}`}>
                  {role.flowLabel}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Connected Loop Summary representation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-16 p-6 rounded-2xl bg-gradient-to-tr from-slate-900 via-slate-950 to-slate-900 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-xl bg-amber-500/10 shrink-0">
              <Share2 className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Mô hình tuần hoàn thông minh</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Doanh nghiệp cung cấp kịch bản → VAFF Game hóa thúc đẩy → KOC/CTV sản xuất nội dung quy mô lớn → Tạo doanh số & Thưởng đội nhóm → Doanh nghiệp tăng lợi nhuận & CTV có sự nghiệp thăng tiến trọn vẹn.
              </p>
            </div>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="shrink-0 flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-black bg-amber-400 hover:bg-amber-300 text-slate-950 transition-colors"
          >
            <span>Đăng ký tham gia ngay</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

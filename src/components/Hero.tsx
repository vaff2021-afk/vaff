/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, ShieldCheck, Users, TrendingUp, Building2, Zap, ArrowRight } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Decorative tech glowing meshes */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '4s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
              <span>Cơ Chế Game Hóa (Gamification) Thăng Tiến Đầu Tiên</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Nền Tảng Đồng Hành <br />
              <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                Tạo Thu Nhập
              </span>{' '}
              &{' '}
              <span className="bg-gradient-to-r from-amber-500 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
                Xây Sự Nghiệp
              </span> <br />
              Online Vững Bền
            </h1>

            <p className="max-w-2xl mx-auto lg:mx-0 text-slate-400 text-base sm:text-lg font-normal leading-relaxed">
              Giải pháp kết nối trực tiếp cộng đồng người bán online, KOC, Reviewer với Doanh nghiệp sản xuất. Giúp tối ưu hóa doanh số bằng mô hình game hóa tăng tương tác, thăng chức rõ ràng và phát triển đội nhóm bền vững.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onScrollToSection('contact')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-black bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-xl shadow-amber-500/25 transition-all hover:scale-105"
              >
                <Zap className="w-4 h-4 fill-slate-950 text-slate-950" />
                <span>Đăng Ký Tham Gia Ngay</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
              <button
                onClick={() => onScrollToSection('contact')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 rounded-xl text-base font-semibold border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <span>Tư vấn Doanh Nghiệp</span>
              </button>
            </div>

            {/* Quick Badges inside Hero */}
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-y-4 gap-x-8 text-xs text-slate-400 font-medium">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Không xây sàn tập trung</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Thưởng đội nhóm linh hoạt</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                <span>Đồng hành cùng Doanh Nghiệp</span>
              </span>
            </div>
          </motion.div>

          {/* Hero Right Visual Column - Custom Isometric Live Dashboard Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[32px] p-6 glass-panel border border-white/10 glowing-border-yellow overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-amber-600/10 via-transparent to-cyan-500/10 pointer-events-none" />

              {/* Status Header */}
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/5">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-mono font-medium text-emerald-400 uppercase tracking-widest">
                    Hệ Thống VAFF.VN Live
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-500">2026-ACTIVE</div>
              </div>

              {/* Central Circle Orbit Illustration */}
              <div className="relative h-44 flex items-center justify-center">
                {/* Rotating ring */}
                <div className="absolute w-36 h-36 rounded-full border border-dashed border-cyan-400/30 animate-spin" style={{ animationDuration: '30s' }} />
                <div className="absolute w-44 h-44 rounded-full border border-dashed border-amber-500/20 animate-spin" style={{ animationDuration: '40s', animationDirection: 'reverse' }} />

                {/* Central VAFF Logo Sphere */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600 flex flex-col items-center justify-center shadow-lg shadow-amber-500/50 z-10 relative">
                  <span className="text-sm font-black text-slate-950 tracking-widest text-shadow">VAFF</span>
                  <p className="text-[7px] text-slate-900 uppercase font-extrabold tracking-wider">KẾT NỐI CTV</p>
                </div>

                {/* Floating Node 1: Manufacturer */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/10 p-2.5 rounded-lg flex items-center space-x-1.5 shadow-md">
                  <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[10px] font-bold text-white">NHÀ SẢN XUẤT</span>
                </div>

                {/* Floating Node 2: Affiliate */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-900 border border-white/10 p-2.5 rounded-lg flex items-center space-x-1.5 shadow-md">
                  <Users className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] font-bold text-white">ONLINE SELLERS</span>
                </div>

                {/* Left Connector Arrow visual */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="text-[8px] font-bold text-cyan-400 bg-cyan-400/10 px-1 py-0.5 rounded">Sản phẩm</span>
                  <div className="w-6 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent my-1" />
                </div>

                {/* Right Connector Arrow visual */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="text-[8px] font-bold text-amber-400 bg-amber-400/10 px-1 py-0.5 rounded">Doanh số</span>
                  <div className="w-6 h-0.5 bg-gradient-to-l from-amber-500 to-transparent my-1" />
                </div>
              </div>

              {/* Platform Metrics List */}
              <div className="mt-8 space-y-3.5">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between hover:border-amber-500/30 transition-all">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-cyan-400/10 rounded-lg">
                      <Users className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-[11px] text-slate-400 font-medium uppercase">Cộng Tác Viên (Affiliate)</h4>
                      <p className="text-sm font-bold text-white">15,420+ Thành viên hoạt động</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-400/15 text-emerald-400 font-bold px-2 py-0.5 rounded-full">+12% tuần</span>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between hover:border-cyan-500/30 transition-all">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-amber-500/10 rounded-lg">
                      <Building2 className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-[11px] text-slate-400 font-medium uppercase">Doanh Nghiệp Đồng Hành</h4>
                      <p className="text-sm font-bold text-white">85+ Nhãn hàng sản xuất</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-amber-400/15 text-amber-400 font-bold px-2 py-0.5 rounded-full">Top 5 Ngành</span>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between hover:border-amber-500/30 transition-all">
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-amber-500/10 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-[11px] text-slate-400 font-medium uppercase">Hoa hồng & Thưởng Chi Trả</h4>
                      <p className="text-sm font-bold text-white font-display">5.82 Tỷ VNĐ</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-cyan-400/15 text-cyan-400 font-bold px-2 py-0.5 rounded-full">Tự động 100%</span>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

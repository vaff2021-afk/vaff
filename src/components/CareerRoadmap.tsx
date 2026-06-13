/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, ShieldAlert, Sparkles, Trophy, Users, DollarSign, ArrowUpRight, Flame } from 'lucide-react';
import { RoadmapStep } from '../types';

export default function CareerRoadmap() {
  const [activeStep, setActiveStep] = useState<number>(4); // Default highlighting highest Ecommerce director step!

  const steps: RoadmapStep[] = [
    {
      level: 'STEP 01',
      title: 'Newbie',
      description: 'Bắt đầu đặt những bước tiến đầu tiên vào ngành công nghiệp bán lẻ internet.',
      requirements: 'Hoàn thành bài nhập môn & Liên kết thành công 1 tài khoản mạng xã hội.',
      perks: [
        'Tham gia miễn phí cộng đồng thực chiến VAFF',
        'Tải trọn bộ tài liệu kịch bản bán hàng mẫu',
        'Tỷ lệ hoa hồng cơ bản theo từng nhãn hàng'
      ],
      reward: 'Mở khóa link tiếp thị vaff',
      color: 'border-slate-500/30 text-slate-400 bg-slate-900/40 text-slate-400'
    },
    {
      level: 'STEP 02',
      title: 'Seller',
      description: 'Trở thành chiến binh bán hàng thực thụ với doanh số cá nhân đều đặn.',
      requirements: 'Đạt tối thiểu 15 đơn hàng thành công trong tháng đầu tiên.',
      perks: [
        'Cấp chứng chỉ Seller Đồng của cộng đồng',
        'Hỗ trợ công cụ quét kịch bản tự động',
        'Huấn luyện trực tiếp 1-1 tối ưu chuyển đổi'
      ],
      reward: 'Thưởng nóng +50k khi đạt level',
      color: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5 text-cyan-400'
    },
    {
      level: 'STEP 03',
      title: 'Pro Member',
      description: 'Nâng tột đỉnh trình độ sáng tạo nội dung, review chuyển đổi đột biến.',
      requirements: 'Đạt doanh số cá nhân từ 15 triệu/tháng.',
      perks: [
        'Được doanh nghiệp gửi tặng sản phẩm mẫu (Free Sample) trải nghiệm',
        'Tăng tỷ lệ hoa hồng tối đa (+3% đến 5% tùy nhãn)',
        'Mở quyền tham gia sự kiện Affiliate hàng quý của VAFF'
      ],
      reward: 'Bộ quà tặng hiện vật trị giá 500k',
      color: 'border-blue-500/30 text-blue-400 bg-blue-500/5 text-blue-400'
    },
    {
      level: 'STEP 04',
      title: 'Leader',
      description: 'Chuyển dịch vai trò, bắt đầu đào tạo hỗ trợ các thành viên khác gia tăng sức mạnh.',
      requirements: 'Xây dựng đội nhóm đạt tối thiểu 10 thành viên cùng hoạt động.',
      perks: [
        'Hưởng hoa hồng quản lý theo doanh số đội nhóm',
        'Đồng tổ chức đào tạo các khóa học của học viện VAFF',
        'Xử lý ưu tiên các cổng rút tiền hạn định đặc quyền'
      ],
      reward: 'Mở khóa cơ chế Hoa hồng Nhóm',
      color: 'border-violet-500/30 text-violet-400 bg-violet-500/5 text-violet-400'
    },
    {
      level: 'STEP 05',
      title: 'Trưởng Phòng Ecommerce',
      description: 'Cấp quản trị cao cấp nhất trên hệ thống, nắm quyền phát triển thị trường vaff.',
      requirements: 'Doanh số toàn đội nhóm đạt mức từ 100 Triệu VNĐ / Tháng.',
      perks: [
        'Thưởng nóng thêm 10% DOANH SỐ của toàn đội nhóm do bạn quản lý',
        'Ký cam kết đồng hành, bổ nhiệm danh hiệu chính thức của hệ thống VAFF',
        'Đội ngũ chăm sóc và cung cấp tài liệu riêng tư thiết kế độc quyền'
      ],
      reward: '+10% Doanh số nhóm + Vinh danh ban điều hành',
      color: 'border-amber-500 Glowing-border-amber text-vaff-gold bg-amber-500/10 text-vaff-gold'
    }
  ];

  return (
    <section id="roadmap" className="py-24 bg-slate-900 border-t border-white/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-vaff-gold text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 animate-bounce" />
            <span>Thăng Cấp Nhận Thưởng</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-display">
            Lộ Trình Kỳ Tích Thăng Tiến VAFF.VN
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Không giống với Affiliate thông thường nơi bạn đứng yên một chỗ, tại VAFF bạn có con đường thăng chức rõ ràng, biến đam mê online thành một sự nghiệp thăng tiến vĩ đại.
          </p>
        </div>

        {/* Dynamic interactive Roadmap grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => {
            const isSelected = activeStep === idx;
            return (
              <div
                key={step.level}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer group p-6 rounded-2xl glass-panel border transition-all duration-300 relative overflow-hidden flex flex-col justify-between min-h-[360px] ${
                  isSelected 
                    ? 'border-violet-500 bg-slate-950/80 shadow-lg shadow-violet-500/10 ring-1 ring-violet-500/30' 
                    : 'border-white/5 bg-slate-950/40 hover:border-white/15'
                }`}
              >
                {/* Gradient subtle element for highlighted */}
                {isSelected && (
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400" />
                )}

                <div className="space-y-4">
                  {/* Top Level indicator */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`}>
                      {step.level}
                    </span>
                    {idx === 4 && (
                      <span className="flex items-center text-[8px] bg-amber-400/15 text-vaff-gold font-bold px-1.5 py-0.5 rounded uppercase font-mono animate-pulse">
                        Cột Mốc Vàng
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className={`text-lg font-black font-display tracking-tight transition-colors ${
                    isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'
                  }`}>
                    {step.title}
                  </h3>

                  {/* Short Desc */}
                  <p className="text-xs text-slate-400 leading-normal font-normal">
                    {step.description}
                  </p>

                  <hr className="border-white/5" />

                  {/* Requirements details inside */}
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">Yêu Cầu Thăng Hạng</span>
                    <p className="text-xs text-slate-200 font-medium">
                      {step.requirements}
                    </p>
                  </div>
                </div>

                {/* Bottom Reward detail */}
                <div className="mt-8 pt-4 border-t border-white/5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block mb-1">Quyền Lợi & Thưởng</span>
                  <div className="flex items-start space-x-1">
                    <Sparkles className="w-4 h-4 text-vaff-gold shrink-0 mt-0.5" />
                    <p className="text-xs text-emerald-400 font-bold leading-tight">
                      {step.reward}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected index deep breakdown */}
        <div className="mt-8 p-6 rounded-2xl bg-slate-950/70 border border-violet-500/20 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-2 py-0.5 rounded">
                  Chi Tiết Cấp Độ
                </span>
                <h4 className="text-lg font-bold text-white font-display">
                  {steps[activeStep].title}
                </h4>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm">
                Danh sách các chương trình đặc quyền và khóa đào tạo chuyên biệt thuộc phân khúc này:
              </p>
              
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {steps[activeStep].perks.map((perk, i) => (
                  <li key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-300">
                    <span className="inline-block w-1.5 h-1.5 bg-violet-500 rounded-full mt-2" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 md:max-w-xs text-center shrink-0 space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Mục Tiêu Doanh Số Nhóm</span>
              <p className="text-sm font-black text-white font-mono">
                {activeStep === 4 ? '100.000.000 đ' : activeStep === 3 ? '10 thành viên' : activeStep === 2 ? '15.000.000 đ' : activeStep === 1 ? '15 đơn hàng' : 'Bán thô'}
              </p>
              <button 
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:bg-violet-500 text-white font-bold text-xs rounded-lg transition-transform hover:scale-105"
              >
                Đăng kí Chinh phục Cột mốc
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

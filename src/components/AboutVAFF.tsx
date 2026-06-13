/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Target, Zap, Users, Building, ArrowRight } from 'lucide-react';

export default function AboutVAFF() {
  return (
    <section id="introduction" className="py-20 bg-slate-900 border-t border-white/5 relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Definition Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 px-3 py-1 bg-amber-400/10 rounded-full">
            Hệ sinh thái VAFF
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Nền Tảng Tiếp Thị Liên Kết Hoàn Hảo
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            VAFF.VN là giải pháp đột phá kết nối trực tiếp **Doanh nghiệp sản xuất** và **Cộng tác viên (CTV/KOC)** dựa trên cơ chế Game hóa hành vi để bán hàng hiệu quả và bền vững nhất.
          </p>
        </motion.div>

        {/* Simplified Two-Column Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Dành cho doanh nghiệp */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="p-6 sm:p-8 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-amber-500/20 transition-all duration-300 space-y-6"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">Dành Cho Doanh Nghiệp</h3>
                <p className="text-xs text-amber-400/80 font-medium">Mở rộng kênh bán hàng tự động không giới hạn</p>
              </div>
            </div>

            <ul className="space-y-3.5 text-slate-300 text-sm">
              <li className="flex items-start">
                <span className="text-amber-400 mr-2.5 mt-0.5">✔</span>
                <span>**Sở hữu đội ngũ bán hàng online** (CTV, Affiliate, KOC) chất lượng cao và gắn kết dài lâu.</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-400 mr-2.5 mt-0.5">✔</span>
                <span>**Bảo vệ giá trị thương hiệu**, tuyệt đối không phá giá sản phẩm nhờ cơ chế quản lý phân vùng minh bạch.</span>
              </li>
              <li className="flex items-start">
                <span className="text-amber-400 mr-2.5 mt-0.5">✔</span>
                <span>**Tối ưu chi phí marketing**, chỉ chi trả hoa hồng trên đơn hàng thực tế phát sinh thành công.</span>
              </li>
            </ul>
          </motion.div>

          {/* Card 2: Dành cho cộng tác viên */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="p-6 sm:p-8 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-cyan-500/20 transition-all duration-300 space-y-6"
          >
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">Dành Cho CTV & KOC</h3>
                <p className="text-xs text-cyan-400/80 font-medium font-display">Tạo lập thu nhập & Xây sự nghiệp online</p>
              </div>
            </div>

            <ul className="space-y-3.5 text-slate-300 text-sm">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2.5 mt-0.5">✔</span>
                <span>**Nguồn hàng dồi dào, trực tiếp từ nhà sản xuất** với mức hoa hồng tối ưu, cam kết không trung gian phá giá.</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2.5 mt-0.5">✔</span>
                <span>**Được hỗ trợ đào tạo thực chiến bài bản** từ Newbie đến chuyên nghiệp, tặng sẵn kho tài nguyên & kịch bản nội dung.</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2.5 mt-0.5">✔</span>
                <span>**Thăng cấp nhận thưởng vượt trội**: Tích lũy hiệu số bán hàng để thăng chức Trưởng phòng và nhận thêm hoa hồng nhóm.</span>
              </li>
            </ul>
          </motion.div>

        </div>

        {/* Extra Philosophy Lines */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center p-6 rounded-2xl bg-gradient-to-r from-amber-500/5 via-cyan-500/5 to-slate-950 border border-white/5"
        >
          <p className="text-xs sm:text-sm text-slate-400">
            Triết lý vận hành của VAFF: <span className="text-white font-bold">"KẾT NỐI - ĐỒNG HÀNH - THỊNH VƯỢNG"</span>. Chúng tôi tạo ra giá trị bền vững thay vì chạy theo các chiến dịch thời vụ chớp nhoáng.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

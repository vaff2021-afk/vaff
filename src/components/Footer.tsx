/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Award, Mail, Phone, MapPin, Globe, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';
import VaffLogo from './VaffLogo';

export default function Footer() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const faqs: FAQItem[] = [
    {
      id: 'fa1',
      question: 'Doanh nghiệp có cần đóng phí duy trì hàng tháng để sử dụng VAFF?',
      answer: 'Hoàn toàn không. Điểm vượt trội của mô hình VAFF.VN là chúng tôi hoạt động theo hiệu quả chuyển đổi đơn hàng thực tế (CPA). Doanh nghiệp chỉ chi trả phần hoa hồng sạch khi có đơn hàng giao nhận thành công. Gói dịch vụ tư vấn ngách và hỗ trợ khởi điểm hoàn toàn miễn phí cho các nhãn hàng đạt chuẩn chất lượng.'
    },
    {
      id: 'fa2',
      question: 'Tôi là người mới tinh vẽ tiếp thị, có thể tham gia được không?',
      answer: 'Chắc chắn được. VAFF thiết lập cơ chế Lộ trình Thăng Tiến từ phân cấp Newbie. Ngay khi đăng ký, bạn được dẫn dắt tham gia các phòng zoom đào tạo từ cơ bản đến nâng cao (Học quay phim, dựng clip, ghép nhạc, cách gắn link tối ưu,...). Toàn bộ kho mẫu video và kịch bản có sẵn giúp bạn ra đơn ngay trong 3 ngày đầu tiên.'
    },
    {
      id: 'fa3',
      question: 'Cơ chế thăng chức Trưởng phòng Ecommerce và nhận thưởng 10% nhóm hoạt động ra sao?',
      answer: 'Khi bạn đạt đến mức độ Leader và bắt đầu có đội ngũ CTV hoạt động chung, nếu tổng doanh số toàn đội nhóm của bạn cán mốc từ 100 Triệu đồng trong tháng, bạn sẽ được thăng chức Trưởng phòng Ecommerce. Hệ thống sẽ tự động tính toán tổng doanh số nhóm và thưởng thêm 10% doanh số đó vào ví của bạn định kỳ ngày 01 hàng tháng.'
    },
    {
      id: 'fa4',
      question: 'Đối soát và thanh toán hoa hồng diễn ra trong bao lâu?',
      answer: 'Đối soát đơn hàng diễn ra hoàn toàn tự động dựa trên API liên kết với các đơn vị vận chuyển hàng đầu. Khi đơn được ghi nhận giao thành công, số dư hoa hồng khả dụng sẽ lập tức hiển thị trên ví của bạn. Bạn có thể tiến hành rút tiền 24/7 trực tiếp về thẻ ngân hàng mà không cần đợi một thời điểm cụ thể nào trong tháng.'
    },
    {
      id: 'fa5',
      question: 'Hệ thống Game hóa (Gamification) giúp doanh nghiệp đột phá doanh thu như thế nào?',
      answer: 'Con người luôn có xu hướng chán nản nếu chỉ tiếp thị đơn điệu. VAFF tạo ra hệ thống Quests (nhiệm vụ) ngắn hạn hàng ngày như: "Đăng 1 video", "Đạt 5 clicks". Việc làm nhiệm vụ giúp CTV nhận thêm Điểm Kinh Nghiệm (EXP) để lên cấp (Level up) lấy các gói quà tặng và danh hiệu. Sự thi đua trên Bảng Xếp Hạng thôi thúc CTV tham gia tạo nội dung liên tục, giúp sản phẩm của doanh nghiệp luôn xuất hiện phủ sóng diện rộng.'
    }
  ];

  const handleToggleFaq = (id: string) => {
    setOpenFaq(prev => (prev === id ? null : id));
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-white/5 relative overflow-hidden">
      
      {/* Accordion FAQ Grid */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        
        {/* Title FAQ */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Bạn có câu hỏi?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Giải Đáp Câu Hỏi Thường Gặp
          </h2>
          <p className="text-slate-400 text-sm">
            Mọi thắc mắc của Doanh nghiệp và Cộng tác viên được hệ thống giải đáp chi tiết nhất.
          </p>
        </div>

        {/* FAQs list accordion */}
        <div className="space-y-4">
          {faqs.map((f) => {
            const isOpen = openFaq === f.id;
            return (
              <div 
                key={f.id}
                className="rounded-2xl border border-white/5 bg-slate-900/40 overflow-hidden hover:border-amber-500/20 transition-all"
              >
                <button
                  type="button"
                  onClick={() => handleToggleFaq(f.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left text-white font-bold text-sm sm:text-base outline-none hover:bg-white/[0.01]"
                >
                  <span>{f.question}</span>
                  <ChevronDown className={`w-4 h-4 text-cyan-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-slate-300 border-t border-white/5 pt-3 leading-relaxed animate-fade-in bg-slate-950/20">
                    {f.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Corporate Info Footer */}
      <div className="border-t border-white/5 py-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left side brand details */}
            <div className="md:col-span-5 space-y-4">
              <VaffLogo size="sm" />

              <p className="text-xs text-slate-500 leading-relaxed">
                VAFF.VN là hệ sinh thái số hóa đột phá giúp tạo thu nhập bền vững cho cộng tác viên và mở rộng tệp doanh thu tự động không giới hạn cho doanh nghiệp thông qua cơ chế Game hóa chiến binh tiếp thị.
              </p>
            </div>

            {/* Right side contact channels */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Channel 1: Hotline & Email */}
              <div className="space-y-3">
                <h5 className="text-xs font-black text-white uppercase tracking-wider">Kênh hỗ trợ chính</h5>
                <ul className="space-y-2.5 text-xs">
                  <li className="flex items-center space-x-2 text-slate-400">
                    <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Hotline: 0916387850</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Email: vaff2021@gmail.com</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-400">
                    <Globe className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Website: www.vaff.vn</span>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-400 group">
                    <span className="font-bold text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded font-mono">FB</span>
                    <a 
                      href="https://www.facebook.com/vaff.vn" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-amber-400 transition-colors"
                    >
                      facebook.com/vaff.vn
                    </a>
                  </li>
                  <li className="flex items-center space-x-2 text-slate-400 group">
                    <span className="font-bold text-[9px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded font-mono">ZL</span>
                    <a 
                      href="https://zalo.me/0916387850" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-amber-400 transition-colors"
                    >
                      zalo.me/0916387850
                    </a>
                  </li>
                </ul>
              </div>

              {/* Channel 2: Office address */}
              <div className="space-y-3">
                <h5 className="text-xs font-black text-white uppercase tracking-wider">Văn phòng đại diện</h5>
                <p className="text-xs text-slate-500 flex items-start space-x-2 leading-relaxed">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Địa chỉ văn phòng: Tầng 3, P.310, Tòa nhà SBI, Công viên phần mềm Quang Trung, P.Trung Mỹ Tây, HCM Việt Nam.</span>
                </p>
              </div>

            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
            <p className="text-[10px] text-slate-600">
              © 2026 VAFF.VN - Vietnam Affiliate For Future. All Rights Reserved. Bảo lưu mọi quyền thương mại.
            </p>
            <div className="flex items-center space-x-1 text-[10px] text-slate-600">
              <span>Bảo trợ bởi</span>
              <span className="text-slate-400 font-bold tracking-widest text-[9px] uppercase">Học Viện Media VAFF</span>
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
}

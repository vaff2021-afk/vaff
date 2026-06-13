/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, User, Phone, Link2, Building, Layers, Sparkles, ClipboardList } from 'lucide-react';

export default function RegistrationForm() {
  const [role, setRole] = useState<'ctv' | 'enterprise'>('ctv');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [extraInput, setExtraInput] = useState(''); // social link for CTV, company name for enterprise
  const [experience, setExperience] = useState('Chưa có kinh nghiệm');
  const [category, setCategory] = useState('Mỹ phẩm & Làm đẹp');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Clean up states
      setName('');
      setPhone('');
      setExtraInput('');
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden border-t border-white/5">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-600/10 via-amber-500/5 to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-4"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-bold">
            <ClipboardList className="w-3.5 h-3.5 text-amber-400" />
            <span>Đồng Hành Chiến Thắng</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display">
            Gia Nhập Hệ Thống VAFF.VN Ngay Hôm Nay
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Hãy để chúng tôi đồng hành cùng bạn trên con đường bứt phá giới hạn doanh số hoặc kiến tạo thu nhập vô song.
          </p>
        </motion.div>

        {/* Dynamic Multi-tab Registration layout with glassmorphism */}
        <motion.div 
          initial={{ opacity: 0, y: 45, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="p-6 sm:p-10 rounded-3xl glass-panel-accent border border-white/10 glowing-border-yellow shadow-2xl"
        >
          
          {/* Main Toggle between CTV and Enterprise */}
          <div className="grid grid-cols-2 gap-4 mb-8 bg-slate-900/60 p-1.5 rounded-2xl border border-white/5">
            <button
              type="button"
              onClick={() => {
                setRole('ctv');
                setIsSubmitted(false);
              }}
              className={`py-3.5 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center space-x-2 transition-all ${
                role === 'ctv' 
                  ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <User className="w-4 h-4 shrink-0 text-inherit" />
              <span>Dành cho CTV / KOC / Reviewer</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRole('enterprise');
                setIsSubmitted(false);
              }}
              className={`py-3.5 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center space-x-2 transition-all ${
                role === 'enterprise' 
                  ? 'bg-gradient-to-r from-amber-400 to-emerald-500 text-slate-950 shadow-lg shadow-amber-500/25' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Building className="w-4 h-4 shrink-0 text-inherit" />
              <span>Dành cho Doanh Nghiệp</span>
            </button>
          </div>

          {isSubmitted ? (
            /* Success Feedback card inside the panel */
            <div className="text-center py-12 space-y-6 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-3xl font-bold animate-bounce mx-auto">
                ✓
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white font-display">Gửi Thông Tin Thành Công!</h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
                  {role === 'ctv' 
                    ? 'Hệ thống đã ghi nhận hồ sơ chiến binh tiếp thị của bạn. Đội ngũ tổng đài viên VAFF sẽ liên hệ bạn qua Zalo/SĐT để cung cấp kho phim và mã kịch bản.' 
                    : 'Hệ thống đã tiếp nhận yêu cầu phân tích thương hiệu. Chuyên viên tư vấn thiết kế ngách truyền thông của VAFF sẽ kết nối với bạn trong vòng 24 giờ.'}
                </p>
              </div>

              <div className="flex justify-center pt-2">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold border border-white/10 text-slate-300 hover:text-white"
                >
                  Nộp thông tin khác
                </button>
              </div>
            </div>
          ) : (
            /* Input Submission form based on role */
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {role === 'ctv' ? 'Họ và tên của bạn' : 'Họ tên người liên hệ đại diện'}
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={role === 'ctv' ? 'Ví dụ: Nguyễn Văn A' : 'Ví dụ: Trịnh Văn B - CEO'}
                      className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:border-amber-400 outline-none"
                      type="text"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Số điện thoại (Nhận liên lạc Zalo)
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ví dụ: 0987xxxxxx"
                      className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:border-amber-400 outline-none"
                      type="tel"
                      pattern="[0-9]{10,13}"
                    />
                  </div>
                </div>

                {role === 'ctv' ? (
                  /* Social Links input for CTV */
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Link mạng xã hội chính của bạn (TikTok, Facebook, Instagram)
                    </label>
                    <div className="relative flex items-center">
                      <Link2 className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                      <input
                        required
                        value={extraInput}
                        onChange={(e) => setExtraInput(e.target.value)}
                        placeholder="Ví dụ: tiktok.com/@vaff.affiliate"
                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:border-amber-400 outline-none"
                        type="url"
                      />
                    </div>
                  </div>
                ) : (
                  /* Company Name input for Enterprise */
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Tên doanh nghiệp / Nhãn hàng sản xuất
                    </label>
                    <div className="relative flex items-center">
                      <Building className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                      <input
                        required
                        value={extraInput}
                        onChange={(e) => setExtraInput(e.target.value)}
                        placeholder="Ví dụ: Công ty Dược mỹ phẩm Thiên Nhiên"
                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:border-amber-400 outline-none"
                        type="text"
                      />
                    </div>
                  </div>
                )}

                {role === 'ctv' ? (
                  /* Experience select for CTV */
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Kinh nghiệm làm tiếp thị liên kết (Affiliate / KOC)
                    </label>
                    <div className="relative flex items-center">
                      <Layers className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:border-amber-400 outline-none"
                      >
                        <option value="Chưa có kinh nghiệm">Chưa có kinh nghiệm (Người mới sẽ được đào tạo từ gốc)</option>
                        <option value="Dưới 6 tháng">Dưới 6 tháng (Đã biết quay dựng video cơ bản)</option>
                        <option value="Trên 6 tháng">Trên 6 tháng (Đã từng ra đơn trên TikTok Shop / Shopee)</option>
                        <option value="KOC chuyên nghiệp">KOC chuyên nghiệp (Có kênh trên 50.000 người theo dõi)</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  /* Niche product sector select for Enterprise */
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Lĩnh vực ngành hàng chính của doanh nghiệp
                    </label>
                    <div className="relative flex items-center">
                      <Layers className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none" />
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:border-amber-400 outline-none"
                      >
                        <option value="Mỹ phẩm & Làm đẹp">Mỹ phẩm & Làm đẹp</option>
                        <option value="Thực phẩm chức năng & Sức khỏe">Thực phẩm chức năng & Sức khỏe</option>
                        <option value="Thời trang & Phụ kiện">Thời trang & Phụ kiện</option>
                        <option value="Hóa mỹ phẩm & Đồ gia dụng">Hóa mỹ phẩm & Đồ gia dụng</option>
                        <option value="Sách & Thiết bị học tập">Sách & Thiết bị học tập</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl text-sm font-black flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.01]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-slate-950" />
                      <span>Đăng Ký Tư Vấn Đồng Hành Toàn Diện</span>
                    </>
                  )}
                </button>
              </div>

              {/* Consent alert */}
              <p className="text-[10px] text-slate-500 text-center">
                * Bằng cách nhấp vào đăng ký, bạn đồng ý cho phép bộ phận kiểm duyệt VAFF liên lạc khảo sát qua Zalo/Điện thoại. Chúng tôi hoàn toàn bảo mật thông tin cá nhân của bạn 100%.
              </p>
            </form>
          )}

        </motion.div>

      </div>
    </section>
  );
}

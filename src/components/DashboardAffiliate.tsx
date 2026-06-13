/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Award, Zap, CheckCircle2, TrendingUp, Users, ShoppingBag, ListChecks, Trophy, Gift, ArrowUpRight, Flame, Sparkles } from 'lucide-react';
import { AffiliateQuest, LeaderboardUser } from '../types';

export default function DashboardAffiliate() {
  const [level, setLevel] = useState(5);
  const [exp, setExp] = useState(650);
  const [maxExp, setMaxExp] = useState(1000);
  const [balance, setBalance] = useState(520000);
  const [orderCount, setOrderCount] = useState(3);
  
  // Confetti / Congrats state
  const [showLevelUpAlert, setShowLevelUpAlert] = useState(false);
  const [showCashoutAlert, setShowCashoutAlert] = useState(false);

  // Live interactive quest list
  const [quests, setQuests] = useState<AffiliateQuest[]>([
    { id: 'q1', description: 'Đăng 3 video review trên TikTok & Zalo', progress: 2, total: 3, expReward: 150, coinReward: 30000, completed: false, category: 'video' },
    { id: 'q2', description: 'Đạt tối thiểu 5 click chia sẻ từ link tiếp thị', progress: 4, total: 5, expReward: 100, coinReward: 10000, completed: false, category: 'click' },
    { id: 'q3', description: 'Chốt thành công 1 đơn hàng đầu tiên hôm nay', progress: 0, total: 1, expReward: 300, coinReward: 50000, completed: false, category: 'order' }
  ]);

  const leaderboard: LeaderboardUser[] = [
    { rank: 1, name: 'Huy Nguyễn (Hải Phòng)', avatar: 'H', ordersCount: 15, revenue: '3.820.000 đ', level: 9 },
    { rank: 2, name: 'Linh Trần (Hải Dương)', avatar: 'L', ordersCount: 12, revenue: '2.540.000 đ', level: 8 },
    { rank: 3, name: 'Nam Nguyễn (Doanh nhân mầm)', avatar: 'N', ordersCount: orderCount, revenue: `${balance.toLocaleString('vi-VN')} đ`, level: level },
    { rank: 4, name: 'Như Quỳnh (TP. HCM)', avatar: 'Q', ordersCount: 7, revenue: '1.240.000 đ', level: 6 }
  ];

  // Action: Complete a quest step
  const handleQuestAction = (questId: string) => {
    setQuests(prevQuests => 
      prevQuests.map(q => {
        if (q.id === questId && !q.completed) {
          const newProgress = Math.min(q.progress + 1, q.total);
          const isCompletedNow = newProgress === q.total;
          
          if (isCompletedNow) {
            // Reward live additions!
            const nextExp = exp + q.expReward;
            const nextBalance = balance + q.coinReward;
            
            // Check for level up triggers
            if (nextExp >= maxExp) {
              setLevel(prevLevel => prevLevel + 1);
              setExp(nextExp - maxExp);
              setMaxExp(prevMax => Math.floor(prevMax * 1.2)); // increase difficulties
              setBalance(nextBalance + 100000); // 100k Bonus reward!
              setShowLevelUpAlert(true);
              setTimeout(() => {
                setShowLevelUpAlert(false);
              }, 6000);
            } else {
              setExp(nextExp);
              setBalance(nextBalance);
            }

            if (q.category === 'order') {
              setOrderCount(prev => prev + 1);
            }
          }

          return {
            ...q,
            progress: newProgress,
            completed: isCompletedNow
          };
        }
        return q;
      })
    );
  };

  const handleCashout = () => {
    setShowCashoutAlert(true);
    setTimeout(() => {
      setShowCashoutAlert(false);
    }, 4500);
  };

  const handleResetSimulator = () => {
    setLevel(5);
    setExp(650);
    setMaxExp(1000);
    setBalance(520000);
    setOrderCount(3);
    setQuests([
      { id: 'q1', description: 'Đăng 3 video review trên TikTok & Zalo', progress: 2, total: 3, expReward: 150, coinReward: 30000, completed: false, category: 'video' },
      { id: 'q2', description: 'Đạt tối thiểu 5 click chia sẻ từ link tiếp thị', progress: 4, total: 5, expReward: 100, coinReward: 10000, completed: false, category: 'click' },
      { id: 'q3', description: 'Chốt thành công 1 đơn hàng đầu tiên hôm nay', progress: 0, total: 1, expReward: 300, coinReward: 50000, completed: false, category: 'order' }
    ]);
  };

  return (
    <div id="affiliate-panel" className="p-6 rounded-3xl glass-panel-accent border border-violet-500/20 text-white relative">
      <div className="absolute top-2 right-2 flex items-center space-x-1 px-2.5 py-1 rounded bg-violet-400/10 text-[10px] text-violet-300 font-mono">
        <Flame className="w-3.5 h-3.5 text-vaff-gold animate-bounce" />
        <span>CTV SIMULATOR</span>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Profile Card & Quests */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* User profile capsule card */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-950/70 via-indigo-950/50 to-slate-950 border border-violet-400/10 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-500 to-amber-400 flex items-center justify-center font-bold text-lg text-white shadow-md shadow-violet-500/20">
                  NAM
                </div>
                {/* Level Tag overlay */}
                <span className="absolute -bottom-1 -right-1 bg-vaff-gold text-slate-950 font-bold font-mono text-[9px] px-1.5 py-0.5 rounded-full border border-slate-950">
                  LV.{level}
                </span>
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="text-base font-bold text-white font-display">Nam Nguyễn</h4>
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-violet-500/20 border border-violet-500/30 text-[9px] text-violet-300 font-semibold uppercase">
                    PRO MEMBER
                  </span>
                </div>
                <p className="text-xs text-slate-400">Kiếm tiền & tích lũy thăng cấp sự nghiệp</p>
              </div>
            </div>

            {/* EXP Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-vaff-gold" />
                  Kinh nghiệm thăng cấp (EXP)
                </span>
                <span className="text-violet-300 font-mono font-bold">
                  {exp} / {maxExp} EXP
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden p-[1px] border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 rounded-full transition-all duration-500"
                  style={{ width: `${(exp / maxExp) * 100}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-0.5">
                Cần thêm {maxExp - exp} EXP để thăng cấp tiếp theo. Thăng cấp nhận ngay <b>100k</b> vào tài khoản!
              </p>
            </div>

            {/* Financial indicators (balance) */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5">
                <span className="text-[9px] uppercase font-bold text-slate-500 block">Doanh Thu Hôm Nay</span>
                <span className="text-base font-black font-mono text-emerald-400">
                  {balance.toLocaleString('vi-VN')} đ
                </span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 flex flex-col justify-between">
                <span className="text-[9px] uppercase font-bold text-slate-500 block">Đơn Hàng Thực Hiện</span>
                <span className="text-sm font-black text-white">{orderCount} đơn thành công</span>
              </div>
            </div>
          </div>

          {/* Quests checkers: "Nhiệm vụ hôm nay" */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-violet-400" />
                Nhiệm Vụ Nhận Tiền Hàng Ngày
              </h4>
              <button 
                onClick={handleResetSimulator}
                className="text-[10px] text-slate-500 hover:text-white underline"
              >
                Reset tiến độ giả lập
              </button>
            </div>

            <div className="space-y-2.5">
              {quests.map((q) => (
                <div 
                  key={q.id}
                  className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                    q.completed 
                      ? 'bg-slate-900/30 border-emerald-500/20 opacity-75' 
                      : 'bg-slate-900/60 border-white/5 hover:border-violet-500/20'
                  }`}
                >
                  <div className="space-y-1">
                    <p className={`text-xs font-semibold ${q.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                      {q.description}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] text-slate-400 font-medium">Tiến độ:</span>
                      <span className="text-[10px] text-cyan-400 font-bold font-mono">
                        {q.progress}/{q.total}
                      </span>
                      <span className="text-[10px] text-slate-600">•</span>
                      <span className="text-[9px] bg-amber-400/10 text-vaff-gold font-bold px-1.5 py-0.5 rounded">
                        +{q.coinReward.toLocaleString('vi-VN')} đ
                      </span>
                      <span className="text-[9px] bg-violet-400/10 text-violet-300 font-bold px-1.5 py-0.5 rounded">
                        +{q.expReward} EXP
                      </span>
                    </div>
                  </div>

                  <button
                    disabled={q.completed}
                    onClick={() => handleQuestAction(q.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                      q.completed
                        ? 'bg-emerald-500/10 text-emerald-400 flex items-center gap-1 cursor-default'
                        : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white'
                    }`}
                  >
                    {q.completed ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Đã Xong</span>
                      </>
                    ) : (
                      <span>Làm Nhiệm Vụ</span>
                    )}
                  </button>
                </div>
              ))}
            </div>
            
            <p className="text-[10px] text-slate-500 text-center">
              * Click "Làm Nhiệm Vụ" để hoàn thành từng bước trải nghiệm cơ chế Game hóa của VAFF.
            </p>
          </div>

        </div>

        {/* Right side: Leaderboard & Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Real-time leaderboard */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-3.5">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-vaff-gold" />
              Bảng Xếp Hạng Doanh Số Hôm Nay
            </h4>

            <div className="space-y-2">
              {leaderboard.map((user) => (
                <div 
                  key={user.rank}
                  className={`flex items-center justify-between p-2 rounded-lg ${
                    user.rank === 3 ? 'bg-violet-500/10 border border-violet-500/20' : 'bg-slate-950/40'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    {/* Rank Circle */}
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
                      user.rank === 1 ? 'bg-amber-400 text-slate-950' :
                      user.rank === 2 ? 'bg-slate-300 text-slate-950' : 
                      'bg-slate-800 text-slate-200'
                    }`}>
                      {user.rank}
                    </span>
                    
                    {/* User Avatar & Name */}
                    <div className="w-7 h-7 rounded bg-white/5 flex items-center justify-center font-mono font-bold text-xs text-slate-300">
                      {user.avatar}
                    </div>
                    <div>
                      <h5 className="text-[11px] font-bold text-white flex items-center gap-1">
                        {user.name}
                        {user.rank === 3 && <span className="text-[9px] text-violet-400 font-semibold">(Bạn)</span>}
                      </h5>
                      <p className="text-[9px] text-slate-400">Level {user.level} - {user.ordersCount} đơn</p>
                    </div>
                  </div>
                  
                  {/* Earnings */}
                  <span className="text-[10px] font-mono font-bold text-emerald-400">
                    {user.revenue}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Wallet Actions / Simulated Cashout */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
              <Gift className="w-4 h-4 text-cyan-400" />
              Thanh Toán & Rút Quỹ 24/7
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              VAFF.VN tích hợp cổng thanh toán tự động, rút tiền mọi lúc khi tích lũy tủ hoa hồng đạt hạn mức tối thiểu chỉ từ 50.000đ. Không chờ tháng.
            </p>

            <button 
              onClick={handleCashout}
              className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all font-display"
            >
              <span>Rút tiền hoa hồng về tài khoản</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          
        </div>

      </div>

      {/* Floating System Announcements */}
      {showLevelUpAlert && (
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 bg-slate-950/95 border border-vaff-gold rounded-2xl p-6 text-center space-y-4 shadow-2xl glowing-border-purple animate-bounce z-50">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-400 text-slate-950 text-2xl font-black">
            🎉
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-vaff-gold uppercase font-display tracking-widest">
              LÊN CẤP THẦN TỐC (LEVEL UP!)
            </h3>
            <p className="text-xs text-white">
              Chúc mừng Nam Nguyễn đã thăng cấp thành công lên <b>LEVEL 6 - PRO LEADER</b>!
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Hệ thống tự động cộng thêm <b>+100,000 đ</b> thưởng nóng vào tài khoản chính của bạn. Con đường thăng lên Trưởng phòng Ecommerce đang mở rộng!
          </p>
          <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
            ⭐ TIẾP TỤC HÀNH TRÌNH CHINH PHỤC THU NHẬP NHÓM
          </div>
        </div>
      )}

      {showCashoutAlert && (
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 bg-slate-950/95 border border-emerald-500 rounded-2xl p-6 text-center space-y-4 shadow-2xl glowing-border-blue z-50">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-400 text-slate-950 text-2xl font-black">
            💸
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-emerald-400 uppercase font-display tracking-widest">
              Giao Dịch Đang Xử Lý
            </h3>
            <p className="text-xs text-white">
              Đơn rút <b>{balance.toLocaleString('vi-VN')}đ</b> của bạn đã được đối soát tự động thành công.
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Dòng tiền sẽ được chuyển về tài khoản ngân hàng liên kết của bạn trong vòng ít phút (Tự động hóa 24/7 không quản ngày nghỉ).
          </p>
          <div className="text-[10px] text-vaff-gold font-bold uppercase tracking-wider">
            ✨ CẢM ƠN BẠN ĐÃ ĐỒNG HÀNH TRÊN HỆ THỐNG VAFF
          </div>
        </div>
      )}

    </div>
  );
}

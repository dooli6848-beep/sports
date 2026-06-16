import { motion } from 'motion/react';

export default function Sleep() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant px-container-margin py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-full border border-outline-variant overflow-hidden">
             <img 
               src="/src/assets/images/athlete_sleep_recovery_1781577880996.jpg" 
               alt="User" 
               className="w-full h-full object-cover" 
             />
           </div>
           <h1 className="font-display text-2xl text-primary tracking-tighter italic uppercase font-bold">PERFORMANCE</h1>
        </div>
        <button className="material-symbols-outlined text-primary">notifications</button>
      </header>

      <main className="max-w-lg mx-auto w-full px-container-margin py-6 space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="font-display text-2xl text-primary font-bold tracking-tight italic uppercase">지난밤 수면</h2>
          <div className="px-4 py-1.5 bg-surface-container rounded-full font-mono text-[10px] font-extrabold text-on-surface-variant border border-outline-variant uppercase tracking-widest">
            4월 12일
          </div>
        </div>

        {/* Sleep Score Hero */}
        <div className="grid grid-cols-2 gap-3">
          <section className="col-span-2 bg-surface-container-high/50 glass-card p-8 rounded-2xl relative overflow-hidden backdrop-blur-sm">
             <div className="relative z-10 space-y-1">
               <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-bold italic mb-2">수면 점수</p>
               <div className="flex items-baseline gap-2">
                 <span className="font-display text-6xl text-secondary font-black italic">85</span>
                 <span className="font-display text-2xl text-on-surface-variant font-bold">/100</span>
               </div>
               <p className="font-sans text-sm text-on-surface-variant leading-relaxed font-medium mt-4 max-w-[280px]">
                 충분한 휴식을 취하셨습니다. 심박 변이도가 높은 회복 상태를 나타냅니다.
               </p>
             </div>
             <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-secondary/5 blur-[80px] rounded-full pointer-events-none" />
          </section>

          <div className="bg-surface-container-low/30 glass-card p-5 rounded-2xl border-white/5">
             <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-3">취침 시간</p>
             <div className="flex items-center gap-3">
               <span className="material-symbols-outlined text-secondary text-2xl">bedtime</span>
               <span className="font-display text-xl text-primary font-bold italic">오후 10:45</span>
             </div>
          </div>
          <div className="bg-surface-container-low/30 glass-card p-5 rounded-2xl border-white/5">
             <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold mb-3">기상 시간</p>
             <div className="flex items-center gap-3">
               <span className="material-symbols-outlined text-secondary text-2xl group-hover:rotate-45 transition-transform">wb_sunny</span>
               <span className="font-display text-xl text-primary font-bold italic">오전 06:30</span>
             </div>
          </div>
        </div>

        {/* Phases Chart Section */}
        <section className="glass-card rounded-2xl p-8 space-y-8">
           <div className="flex justify-between items-center">
             <div className="space-y-1">
               <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">총 수면 시간</p>
               <p className="font-display text-3xl text-primary font-bold italic">7시간 45분</p>
             </div>
             <div className="text-right space-y-1">
               <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">수면 효율</p>
               <p className="font-display text-3xl text-secondary font-black italic">92%</p>
             </div>
           </div>

           {/* Phases Bar Chart */}
           <div className="h-24 flex items-end gap-1.5">
             {[40, 65, 30, 50, 70, 85, 45, 60, 20, 55, 75, 40].map((h, i) => {
               const colorClass = ['bg-[#03c6b2]', 'bg-[#44e2cd]', 'bg-[#99d4ae]'][i % 3];
               return (
                 <motion.div 
                   key={i}
                   initial={{ height: 0 }}
                   animate={{ height: `${h}%` }}
                   transition={{ duration: 1, delay: i * 0.05 }}
                   className={`flex-1 ${colorClass} rounded-t-sm transition-all hover:scale-x-125`}
                 />
               );
             })}
           </div>

           <div className="flex justify-between pt-6 border-t border-outline-variant/30 gap-2 flex-wrap">
             {[
               { l: '깊은 잠 (1시간 12분)', c: 'bg-[#03c6b2]' },
               { l: '렘 수면 (2시간 05분)', c: 'bg-[#44e2cd]' },
               { l: '얕은 잠 (4시간 28분)', c: 'bg-[#99d4ae]' },
             ].map(phase => (
               <div key={phase.l} className="flex items-center gap-2">
                 <div className={`w-2 h-2 rounded-full ${phase.c} ring-2 ring-white/5`} />
                 <span className="font-mono text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">{phase.l}</span>
               </div>
             ))}
           </div>
        </section>

        {/* AI Insight */}
        <section className="p-6 rounded-2xl border border-secondary/20 bg-secondary/5 relative overflow-hidden">
          <div className="flex gap-4 relative z-10">
            <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center shrink-0 border border-secondary/20">
              <span className="material-symbols-outlined text-secondary text-2xl">auto_awesome</span>
            </div>
            <div className="space-y-1">
              <p className="font-display text-xl text-secondary font-bold italic tracking-tight">회복 통찰</p>
              <p className="font-sans text-sm text-secondary/80 leading-relaxed font-medium mt-2">
                이번 주 평균보다 깊은 잠을 25% 더 잤습니다. 어제 오후 2시 이후 카페인을 섭취하지 않은 것이 도움이 된 것 같습니다.
              </p>
            </div>
          </div>
          <div className="absolute -left-4 -top-4 w-24 h-24 bg-secondary/10 blur-[40px] rounded-full pointer-events-none" />
        </section>

        {/* Previous History */}
        <section className="space-y-4">
          <h3 className="font-mono text-xs text-on-surface-variant uppercase tracking-widest font-bold italic px-2">이전 기록</h3>
          <div className="space-y-2">
            {[
              { d: '4월 11일 목요일', t: '6시간 12분', s: '72', c: 'text-error' },
              { d: '4월 10일 수요일', t: '8시간 05분', s: '89', c: 'text-secondary' },
            ].map(item => (
              <div key={item.d} className="flex justify-between items-center p-5 bg-surface-container/50 glass-card rounded-2xl hover:bg-surface-container-high/50 transition-colors">
                <span className="font-display text-lg text-primary font-bold">{item.d}</span>
                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest font-bold">{item.t}</span>
                  <span className={`font-display text-2xl font-black italic ${item.c}`}>{item.s}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

import { motion } from 'motion/react';

export default function Profile() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant px-container-margin py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant">
            <img 
               src="/src/assets/images/fitness_woman_profile_1781577897006.jpg" 
               alt="Profile" 
               className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-display text-2xl text-primary tracking-tighter italic uppercase font-bold">PERFORMANCE</h1>
        </div>
        <button className="material-symbols-outlined text-primary">notifications</button>
      </header>

      <main className="max-w-lg mx-auto w-full px-container-margin pt-10 pb-8">
        {/* Profile Hero */}
        <section className="text-center mb-12">
          <div className="inline-block relative mb-6">
            <div className="w-32 h-32 rounded-full p-1 kinetic-gradient">
              <div className="w-full h-full rounded-full bg-surface p-1">
                <img 
                   src="/src/assets/images/fitness_woman_profile_1781577897006.jpg" 
                   alt="Avatar" 
                   className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-secondary text-surface px-3 py-1 rounded-full font-mono text-[10px] font-bold shadow-lg">
              LVL 42
            </div>
          </div>
          <h2 className="font-display text-4xl text-primary font-extrabold italic tracking-tight mb-2">이규진</h2>
          <p className="font-mono text-xs text-on-surface-variant uppercase tracking-[0.2em] font-medium italic">엘리트 퍼포머 • 2023년 12월 가입</p>
          
          <div className="flex justify-center gap-3 mt-8">
            <div className="glass-card rounded-2xl px-6 py-4 flex flex-col items-center min-w-[100px]">
              <span className="material-symbols-outlined text-secondary text-2xl mb-1">workspace_premium</span>
              <span className="font-mono text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">뱃지</span>
              <span className="font-display text-2xl text-primary font-bold italic">12</span>
            </div>
            <div className="glass-card rounded-2xl px-6 py-4 flex flex-col items-center min-w-[100px]">
              <span className="material-symbols-outlined text-secondary text-2xl mb-1">bolt</span>
              <span className="font-mono text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">연속 기록</span>
              <span className="font-display text-2xl text-primary font-bold italic">148</span>
            </div>
          </div>
        </section>

        {/* Daily Goals Bento */}
        <section className="space-y-4 mb-10">
          <div className="flex justify-between items-center">
            <h3 className="font-display text-xl text-primary font-bold tracking-tight">일일 목표</h3>
            <button className="text-secondary font-mono text-xs uppercase font-extrabold tracking-widest">수정</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card p-6 rounded-2xl col-span-2">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary">local_fire_department</span>
                  <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest font-bold">에너지 소모</span>
                </div>
                <span className="font-display text-lg text-primary font-bold">85%</span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 1 }} className="h-full kinetic-gradient" />
              </div>
              <div className="mt-3 flex justify-between items-baseline">
                <span className="font-display text-2xl text-primary font-extrabold italic">750 <span className="text-xs font-sans text-on-surface-variant not-italic lowercase">kcal</span></span>
                <span className="font-display text-xl text-on-surface-variant font-bold">/ 900</span>
              </div>
            </div>
            <div className="glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-secondary text-sm">water_drop</span>
                <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">수분 섭취</span>
              </div>
              <div className="font-display text-2xl text-primary font-extrabold italic">2.4<span className="text-xs font-sans ml-1 text-on-surface-variant not-italic lowercase">L</span></div>
              <div className="text-[10px] font-mono text-secondary mt-2 tracking-widest font-bold uppercase">+0.5L 남음</div>
            </div>
            <div className="glass-card p-5 rounded-2xl">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-secondary text-sm">bedtime</span>
                <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">수면</span>
              </div>
              <div className="font-display text-2xl text-primary font-extrabold italic">7.5<span className="text-xs font-sans ml-1 text-on-surface-variant not-italic lowercase">h</span></div>
              <div className="text-[10px] font-mono text-secondary mt-2 tracking-widest font-bold uppercase">최적 범위</div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="space-y-4 mb-10">
          <h3 className="font-display text-xl text-primary font-bold tracking-tight">연동된 서비스</h3>
          <div className="space-y-3">
            <div className="glass-card flex items-center justify-between p-4 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center border border-white/5">
                   <span className="material-symbols-outlined text-error text-2xl">favorite</span>
                </div>
                <div>
                  <p className="font-display text-lg text-primary font-bold">Apple Health</p>
                  <p className="font-sans text-xs text-on-surface-variant">최근 동기화: 2분 전</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-secondary px-3 py-1 bg-secondary/10 rounded-full ring-1 ring-secondary/20">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest italic">연결됨</span>
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
            </div>
            <div className="glass-card flex items-center justify-between p-4 rounded-2xl opacity-60 grayscale">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center">
                   <span className="material-symbols-outlined text-on-surface-variant">fitness_center</span>
                </div>
                <div>
                  <p className="font-display text-lg text-on-surface font-bold">Google Fit</p>
                  <p className="font-sans text-xs text-on-surface-variant">연결되지 않음</p>
                </div>
              </div>
              <button className="px-4 py-1.5 border border-outline-variant rounded-full font-mono text-[10px] font-bold uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all">연결하기</button>
            </div>
          </div>
        </section>

        {/* Settings Links */}
        <section className="space-y-2 mb-12">
          <h3 className="font-display text-xl text-primary font-bold tracking-tight mb-4">환경 설정</h3>
          {[
            { l: '계정 상세 정보', i: 'person' },
            { l: '개인정보 및 보안', i: 'lock' },
            { l: '알림 설정', i: 'notifications_active' },
          ].map(item => (
            <button key={item.l} className="w-full glass-card flex items-center justify-between p-5 rounded-2xl hover:bg-surface-container-low transition-colors group">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">{item.i}</span>
                <span className="font-display text-lg text-primary font-bold tracking-tight">{item.l}</span>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
            </button>
          ))}
          <button className="w-full mt-6 py-4 flex items-center justify-center gap-2 text-error border border-error/20 rounded-2xl hover:bg-error/10 transition-all font-mono text-sm font-extrabold uppercase tracking-[0.2em] italic">
            <span className="material-symbols-outlined">logout</span>
            로그아웃
          </button>
        </section>

        <p className="text-center font-mono text-[10px] text-on-surface-variant/40 py-8 uppercase tracking-[0.4em] italic">Performance OS v2.4.1 (Build 890)</p>
      </main>
    </div>
  );
}

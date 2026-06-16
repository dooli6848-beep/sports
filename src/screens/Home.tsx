import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant px-container-margin py-4 flex justify-between items-center transition-opacity">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border border-outline-variant overflow-hidden">
             <img 
              src="/src/assets/images/performance_athlete_home_1781577849345.jpg" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-display text-2xl text-primary tracking-tighter italic uppercase font-bold">PERFORMANCE</h1>
        </div>
        <button className="material-symbols-outlined text-primary">notifications</button>
      </header>

      <main className="px-container-margin py-6 space-y-6 max-w-lg mx-auto w-full">
        {/* Main Goal Card */}
        <section className="bg-surface-container-highest/30 glass-card rounded-xl p-6 relative overflow-hidden backdrop-blur-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">오늘의 걸음</span>
              <h2 className="font-display text-5xl text-primary mt-1 font-extrabold tracking-tight italic">8,432</h2>
            </div>
            <div className="text-right">
              <span className="font-mono text-xs text-secondary uppercase font-bold">목표: 10,000</span>
            </div>
          </div>

          {/* Progress Ring Simulation */}
          <div className="flex justify-center py-4 relative">
            <svg className="w-48 h-48 -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="80"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-surface-container-high"
              />
              <motion.circle
                cx="96"
                cy="96"
                r="80"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray="502"
                initial={{ strokeDashoffset: 502 }}
                animate={{ strokeDashoffset: 502 * (1 - 0.84) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="text-secondary"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-3xl mb-1">footprint</span>
              <span className="font-display text-3xl text-primary font-bold">84%</span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary text-sm">trending_up</span>
              <span className="font-sans text-sm text-on-surface-variant">어제보다 1,200걸음 더 많이 걸었습니다</span>
            </div>
            <button 
              onClick={() => navigate('/history', { state: { from: 'home' } })}
              className="bg-primary text-surface px-4 py-2 rounded-lg font-display text-sm font-bold active:scale-95 transition-transform uppercase"
            >
              운동 기록
            </button>
          </div>
        </section>

        {/* Small Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: '걸음', value: '8.4k', icon: 'directions_run' },
            { label: '시간', value: '45분', icon: 'timer' },
            { label: '칼로리', value: '320', icon: 'local_fire_department' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card rounded-xl p-4 flex flex-col items-center text-center">
              <span className="material-symbols-outlined text-on-surface-variant mb-2">{stat.icon}</span>
              <span className="font-mono text-[10px] text-on-surface-variant block uppercase tracking-widest">{stat.label}</span>
              <span className="font-display text-xl text-primary font-bold">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Weekly Chart */}
        <section className="glass-card rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-display text-lg text-primary font-bold">주간 활동</h3>
            <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest italic">8월 12일 - 18일</span>
          </div>
          <div className="flex items-end justify-between h-32 gap-2">
            {[60, 45, 85, 70, 0, 0, 0].map((height, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-surface-container-high rounded-t-lg relative group h-full overflow-hidden">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`absolute bottom-0 w-full rounded-t-lg ${i === 3 ? 'kinetic-gradient shadow-[0_-4px_10px_rgba(68,226,205,0.3)]' : 'bg-secondary-container/50'}`}
                  />
                </div>
                <span className={`font-mono text-[10px] ${i === 3 ? 'text-secondary font-bold' : 'text-on-surface-variant'}`}>
                  {['월', '화', '수', '목', '금', '토', '일'][i]}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Insight Banner */}
        <section className="bg-primary-container/10 border border-primary-container/20 rounded-xl p-4 flex items-center gap-4">
          <div className="bg-primary-container/20 p-2 rounded-lg">
            <span className="material-symbols-outlined text-primary-container">lightbulb</span>
          </div>
          <p className="font-sans text-sm text-primary-container leading-relaxed font-medium">
            사용자님은 상위 18%에 해당할 만큼 활동적입니다. 계속 정진하세요!
          </p>
        </section>
      </main>
    </div>
  );
}

import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function Activity() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant px-container-margin py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 rounded-full border border-outline-variant overflow-hidden">
             <img 
               src="/src/assets/images/fitness_enthusiast_activity_1781577865727.jpg" 
               alt="User" 
               className="w-full h-full object-cover"
             />
           </div>
           <h1 className="font-display text-2xl text-primary tracking-tighter italic uppercase font-bold">PERFORMANCE</h1>
        </div>
        <button className="material-symbols-outlined text-primary">notifications</button>
      </header>

      <main className="px-container-margin py-6 max-w-lg mx-auto w-full space-y-8">
        <div>
          <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">일일 진행 상황</span>
          <h2 className="font-display text-3xl text-primary font-bold italic">활동</h2>
        </div>

        {/* Bento Metrics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 glass-card rounded-xl p-6 flex flex-col justify-between h-40 active:bg-surface-container-low transition-colors">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-3xl">local_fire_department</span>
              <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">KCAL</span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <span className="font-display text-5xl text-primary font-extrabold italic">1,842</span>
                <span className="font-display text-xl text-on-surface-variant ml-2 font-bold">/ 2,200</span>
              </div>
              <div className="w-16 h-16 relative">
                <svg className="w-full h-full rotate-[-90deg]">
                  <circle cx="32" cy="32" r="28" fill="transparent" strokeWidth="4" className="text-surface-variant" stroke="currentColor" />
                  <motion.circle 
                    cx="32" cy="32" r="28" fill="transparent" strokeWidth="4" 
                    strokeDasharray="175"
                    initial={{ strokeDashoffset: 175 }}
                    animate={{ strokeDashoffset: 175 * (1 - 0.84) }}
                    transition={{ duration: 1 }}
                    className="text-secondary" stroke="currentColor" strokeLinecap="round" 
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 space-y-4">
            <span className="font-mono text-[10px] text-on-surface-variant block uppercase tracking-widest">거리</span>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-2xl text-primary font-bold">12.4</span>
              <span className="font-mono text-xs text-secondary font-bold">KM</span>
            </div>
            <div className="h-1 bg-surface-variant rounded-full overflow-hidden">
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 0.75 }} transition={{ duration: 1 }} className="h-full kinetic-gradient origin-left" />
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 space-y-4">
            <span className="font-mono text-[10px] text-on-surface-variant block uppercase tracking-widest">강도</span>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-2xl text-primary font-extrabold italic uppercase">높음</span>
              <span className="material-symbols-outlined text-error text-sm">trending_up</span>
            </div>
            <div className="flex gap-1.5">
              {[1, 1, 1, 0].map((active, i) => (
                <div key={i} className={`h-1 flex-1 rounded-full ${active ? 'bg-secondary' : 'bg-surface-variant'}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <section className="space-y-6">
          <h3 className="font-display text-xl text-primary font-bold tracking-tight">타임라인</h3>
          <div className="relative pl-8 space-y-8">
            <div className="absolute left-6 top-4 bottom-4 w-[1px] bg-outline-variant" />
            
            {[
              { title: '아침 러닝', time: '07:30 AM', duration: '45분', type: '유산소', icon: 'directions_run', metrics: [{ l: '페이스', v: "5'12\"" }, { l: '심박수', v: '158', u: 'BPM' }] },
              { title: '요가 세션', time: '11:15 AM', duration: '30분', type: '회복', icon: 'self_improvement', metrics: [{ l: '플로우 강도', v: '낮음' }] },
              { title: '근력 운동', time: '05:45 PM', duration: '60분', type: '근성장', icon: 'fitness_center', metrics: [{ l: '볼륨', v: '4,200', u: 'KG' }, { l: '세트', v: '24' }] },
            ].map((activity, i) => (
              <motion.div 
                key={activity.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="absolute -left-10 top-0 w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary z-10">
                  <span className="material-symbols-outlined">{activity.icon}</span>
                </div>
                <div className="glass-card rounded-xl p-5 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-display text-lg text-primary font-bold">{activity.title}</h4>
                      <p className="font-sans text-sm text-on-surface-variant">{activity.time} • {activity.duration}</p>
                    </div>
                    <span className="px-3 py-1 bg-surface-container-highest/50 rounded font-mono text-[10px] text-primary uppercase font-bold tracking-widest">{activity.type}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {activity.metrics.map(m => (
                      <div key={m.l} className="bg-surface-container-low/50 p-3 rounded-lg border border-outline-variant/30">
                        <span className="block font-mono text-[10px] text-on-surface-variant uppercase tracking-tighter mb-1">{m.l}</span>
                        <span className="font-display text-xl text-primary font-bold">{m.v} <span className="text-xs text-on-surface-variant">{m.u}</span></span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="glass-card rounded-xl overflow-hidden group">
          <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30">
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">최근 경로</span>
            <button 
              onClick={() => navigate('/history', { state: { from: 'activity' } })}
              className="text-secondary text-[10px] font-bold uppercase tracking-widest hover:underline"
            >
              상세 정보
            </button>
          </div>
          <div className="h-48 relative overflow-hidden">
             <img 
               src="/src/assets/images/neon_route_map_1781577910927.jpg" 
               alt="Route Map" 
               className="w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover:scale-105 transition-transform duration-700" 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
             <div className="absolute bottom-4 left-4 flex items-center gap-2">
               <span className="material-symbols-outlined text-secondary text-xl">location_on</span>
               <span className="font-mono text-[10px] text-primary tracking-widest font-bold uppercase">CENTRAL PARK CIRCUIT</span>
             </div>
          </div>
        </section>
      </main>

      <button className="fixed right-6 bottom-28 w-14 h-14 bg-secondary text-surface rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform z-40">
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>
    </div>
  );
}

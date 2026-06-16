import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function History() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || 'home';

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Search/Filter Bar */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant px-container-margin py-4 transition-all">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(from === 'home' ? '/' : '/activity')}
              className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors"
            >
              arrow_back
            </button>
            <h1 className="font-display text-2xl text-primary italic uppercase font-bold tracking-tighter">PERFORMANCE</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-primary">notifications</span>
            <div className="w-8 h-8 rounded-full border border-outline-variant overflow-hidden">
               <img 
                 src="/src/assets/images/performance_athlete_home_1781577849345.jpg" 
                 alt="User" 
                 className="w-full h-full object-cover"
               />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div>
            <span className="font-mono text-xs text-secondary uppercase tracking-[0.2em] mb-1 block font-bold">보관 및 분석</span>
            <h2 className="font-display text-4xl mt-1 text-primary font-extrabold italic leading-none">데이터 히스토리</h2>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high border border-outline-variant rounded-lg text-on-surface font-mono text-[10px] font-bold uppercase tracking-widest hover:bg-surface-container-highest">
              <span className="material-symbols-outlined text-lg">cloud_upload</span>
              클라우드 저장
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-surface rounded-lg font-mono text-[10px] font-extrabold uppercase tracking-widest hover:opacity-90">
              <span className="material-symbols-outlined text-lg">download</span>
              데이터 내보내기
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-container-margin py-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className="md:col-span-3 space-y-6">
            <div className="glass-card rounded-xl p-4 space-y-4">
               <h3 className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest border-b border-outline-variant pb-2 font-bold italic">기간</h3>
               <nav className="flex flex-col gap-2">
                 {['일', '주', '월', '직접 설정'].map((t, i) => (
                   <button 
                     key={t}
                     className={`w-full text-left px-3 py-2 font-display text-lg rounded-md transition-all ${
                       i === 0 ? 'text-primary bg-surface-container-highest border-l-4 border-secondary' : 'text-on-surface-variant hover:bg-surface-container-high'
                     }`}
                   >
                     {t}
                   </button>
                 ))}
               </nav>
            </div>
            
            <div className="glass-card rounded-xl p-4 space-y-4">
               <h3 className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest border-b border-outline-variant pb-2 font-bold italic">날짜 선택</h3>
               <div className="flex items-center justify-between">
                 <span className="font-sans text-sm text-primary">2023년 10월 24일</span>
                 <span className="material-symbols-outlined text-on-surface-variant text-xl">calendar_today</span>
               </div>
               <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                 <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1 }} className="h-full kinetic-gradient" />
               </div>
            </div>
          </aside>

          {/* Main Visualizer */}
          <div className="md:col-span-9 space-y-8">
            <section className="glass-card rounded-2xl p-8 relative overflow-hidden min-h-[400px] flex flex-col justify-between">
               <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                 <span className="material-symbols-outlined text-[160px] text-secondary">show_chart</span>
               </div>
               
               <div className="relative z-10">
                 <div className="flex justify-between items-start mb-12">
                   <div>
                     <h3 className="font-display text-2xl text-primary font-bold tracking-tight italic">성과 트렌드</h3>
                     <p className="font-sans text-sm text-on-surface-variant mt-1">현재 기간의 일일 활동 분포</p>
                   </div>
                   <div className="flex gap-6">
                     <div className="flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full kinetic-gradient ring-4 ring-secondary/20" />
                       <span className="font-mono text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">걸음</span>
                     </div>
                     <div className="flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-secondary-container" />
                       <span className="font-mono text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">칼로리</span>
                     </div>
                   </div>
                 </div>

                 {/* Trend Bars */}
                 <div className="h-64 w-full flex items-end justify-between gap-2 border-b border-outline-variant pb-1 mb-2">
                   {[40, 60, 45, 85, 70, 55, 30].map((h, i) => (
                     <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1.2, delay: i * 0.1 }}
                        className={`flex-1 rounded-t-lg transition-opacity hover:opacity-100 ${
                          i === 3 ? 'kinetic-gradient shadow-[0_-10px_20px_rgba(68,226,205,0.3)] opacity-100' : 'bg-secondary-container/20 opacity-50'
                        }`}
                      />
                   ))}
                 </div>
                 <div className="flex justify-between px-1">
                   {['월', '화', '수', '목', '금', '토', '일'].map((d, i) => (
                     <span key={d} className={`font-mono text-[10px] ${i === 3 ? 'text-secondary font-extrabold' : 'text-on-surface-variant'}`}>{d}</span>
                   ))}
                 </div>
               </div>
            </section>

            {/* Records List */}
            <section className="glass-card rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/20">
                <h3 className="font-display text-xl text-primary font-bold tracking-tight">일일 기록</h3>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">search</span>
                  <input 
                    type="text" 
                    placeholder="기록 검색..."
                    className="bg-surface-dim border border-outline-variant py-2 pl-10 pr-4 text-sm focus:border-secondary transition-all rounded-full w-48 text-primary placeholder:text-on-surface-variant/50"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-outline-variant bg-surface-container-low/40">
                      <th className="px-6 py-4 font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">날짜</th>
                      <th className="px-6 py-4 font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">걸음</th>
                      <th className="px-6 py-4 font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">칼로리</th>
                      <th className="px-6 py-4 font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">활동 시간</th>
                      <th className="px-6 py-4 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {[
                      { d: '2023년 10월 26일', s: '12,482', c: '542 kcal', t: '1시간 22분', highlight: true },
                      { d: '2023년 10월 25일', s: '9,211', c: '410 kcal', t: '58분' },
                      { d: '2023년 10월 24일', s: '8,450', c: '385 kcal', t: '45분' },
                      { d: '2023년 10월 23일', s: '10,120', c: '490 kcal', t: '1시간 05분' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-surface-container-low/40 transition-colors cursor-pointer group">
                        <td className="px-6 py-5 font-display text-lg text-primary font-bold italic">{row.d}</td>
                        <td className={`px-6 py-5 font-display text-2xl font-black italic ${row.highlight ? 'text-secondary' : 'text-primary'}`}>{row.s}</td>
                        <td className="px-6 py-5 font-sans text-sm text-on-surface font-medium">{row.c}</td>
                        <td className="px-6 py-5 font-sans text-sm text-on-surface font-medium">{row.t}</td>
                        <td className="px-6 py-5 text-right">
                          <button className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">more_vert</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

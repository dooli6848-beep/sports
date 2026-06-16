import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', label: '홈', icon: 'home' },
    { path: '/activity', label: '활동', icon: 'fitness_center' },
    { path: '/sleep', label: '수면', icon: 'bedtime' },
    { path: '/profile', label: '프로필', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 bg-surface-container-low border-t border-outline-variant flex justify-around items-center pt-2 pb-8 px-4">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center transition-all ${
              isActive ? 'text-secondary font-bold' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <motion.span
              animate={{
                fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
              }}
              className="material-symbols-outlined text-[24px]"
            >
              {item.icon}
            </motion.span>
            <span className="font-mono text-[10px] mt-1 tracking-widest uppercase">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

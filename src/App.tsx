/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Home from './screens/Home.tsx';
import Activity from './screens/Activity.tsx';
import Sleep from './screens/Sleep.tsx';
import Profile from './screens/Profile.tsx';
import History from './screens/History.tsx';
import BottomNav from './components/BottomNav.tsx';

function AnimatedRoutes() {
  const location = useLocation();

  // Navigation transitions Map
  // Spec says: History -> Home (push_back), Home -> History (push)
  // Others are "none" (we'll use fade for better UX).

  const getPageTransition = (pathname: string) => {
    if (pathname === '/history') return {
      initial: { x: '100%', opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: '100%', opacity: 0 },
    };
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    };
  };

  const isHistoryTab = location.pathname === '/history';

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <motion.div {...getPageTransition(location.pathname)} transition={{ type: 'spring', damping: 25, stiffness: 200 }}>
              <Home />
            </motion.div>
          } />
          <Route path="/activity" element={
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Activity />
            </motion.div>
          } />
          <Route path="/sleep" element={
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Sleep />
            </motion.div>
          } />
          <Route path="/profile" element={
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Profile />
            </motion.div>
          } />
          <Route path="/history" element={
            <motion.div {...getPageTransition(location.pathname)} transition={{ type: 'spring', damping: 25, stiffness: 200 }}>
                <History />
            </motion.div>
          } />
        </Routes>
      </AnimatePresence>
      {!isHistoryTab && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

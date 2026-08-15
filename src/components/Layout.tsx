import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from './Navigation';
import AudioToggle from './AudioToggle';
import ConfettiSecret from './ConfettiSecret';

export default function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-900 overflow-x-hidden">
      <ConfettiSecret />
      <Navigation />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="min-h-screen"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <AudioToggle />
    </div>
  );
}

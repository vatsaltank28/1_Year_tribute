import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navigation() {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'The Story', path: '/story' },
    { name: 'The Album', path: '/album' },
  ];

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20 shadow-lg flex gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `px-6 py-2 rounded-full font-display font-bold text-sm tracking-wide transition-colors ${
                isActive
                  ? 'bg-electric-purple text-white'
                  : 'text-white/80 hover:text-white'
              }`
            }
          >
            {() => (
              <motion.div
                whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                {item.name}
              </motion.div>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

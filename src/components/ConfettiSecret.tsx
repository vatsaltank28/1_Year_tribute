import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ConfettiSecret() {
  const [clickCount, setClickCount] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    if (clickCount >= 5) {
      setShowSecret(true);
      const timer = setTimeout(() => {
        setShowSecret(false);
        setClickCount(0);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [clickCount]);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-24 h-24 z-40 opacity-0 cursor-default"
        onClick={() => setClickCount(c => c + 1)}
        title="Nothing to see here..."
      />

      <AnimatePresence>
        {showSecret && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="fixed inset-0 z-[200] pointer-events-none flex items-center justify-center overflow-hidden"
          >
            {/* Simple CSS-based confetti approximation using Framer Motion */}
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: "50vw", y: "50vh",
                  scale: 0,
                  rotate: 0
                }}
                animate={{
                  x: `${Math.random() * 100}vw`,
                  y: `${Math.random() * 100}vh`,
                  scale: Math.random() * 1.5 + 0.5,
                  rotate: Math.random() * 360
                }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={`absolute w-4 h-4 rounded-sm ${
                  ['bg-hot-pink', 'bg-electric-purple', 'bg-sunny-yellow', 'bg-lime-400', 'bg-sky-400'][Math.floor(Math.random() * 5)]
                }`}
                style={{
                  left: 0, top: 0,
                }}
              />
            ))}

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-black/80 text-white font-display font-black text-4xl p-8 rounded-3xl border-4 border-hot-pink z-10 text-center"
            >
              🎉 YOU FOUND A SECRET! 🎉
              <p className="font-body text-lg font-normal mt-4 text-gray-300">
                (I probably should have hidden this better.)
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

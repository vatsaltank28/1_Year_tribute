import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Moon, MessageSquare, MonitorPlay, WifiOff } from 'lucide-react';

export default function Story() {
  const navigate = useNavigate();
  const [minimapGlitched, setMinimapGlitched] = useState(false);
  const [minimapClicks, setMinimapClicks] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const handleMinimapClick = () => {
    const newClicks = minimapClicks + 1;
    setMinimapClicks(newClicks);
    if (newClicks >= 3) {
      setMinimapGlitched(true);
    }
  };

  return (
    <div ref={containerRef} className="bg-gray-900 text-white pb-32">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-1 bg-lime-500 z-50 origin-left"
        style={{ width: progressBarWidth }}
      />

      {/* 5. Beyond the Rift (Roblox + Sky) */}
      <section className="min-h-screen flex flex-col items-center justify-center py-20 px-4 bg-gradient-to-br from-sunny-yellow/20 to-hot-pink/20">
        <div className="max-w-2xl w-full space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="bg-sunny-yellow text-black p-8 rounded-3xl shadow-xl border-4 border-black"
          >
            <h2 className="text-5xl font-display font-black mb-4 flex items-center gap-4">
              <MonitorPlay size={40} />
              Beyond the Rift
            </h2>
            <p className="text-xl font-body font-bold mb-6">Roblox speedruns and chaotic laughter.</p>
            <div className="bg-white/50 p-4 rounded-xl border border-black/20">
              <p className="font-body italic text-lg">"Remember when we spent 3 hours trying to jump over that one block?"</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="bg-sky-400 text-black p-8 rounded-3xl shadow-xl border-4 border-black relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/30 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2" />
            <h3 className="text-4xl font-display font-black mb-2">And then... Sky.</h3>
            <p className="text-lg font-body font-bold">Dreamy, calm, the exact opposite of our Roblox energy.</p>
          </motion.div>
        </div>
      </section>

      {/* 6. Late Nights & Moodswings */}
      <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-gradient-to-b from-gray-900 to-blue-950 text-white relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `twinkle ${Math.random() * 3 + 2}s infinite`
              }}
            />
          ))}
        </div>

        <div className="max-w-2xl w-full z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Moon className="w-16 h-16 mx-auto mb-6 text-blue-200" />
            <h2 className="text-5xl font-display font-bold text-blue-100 mb-6">Late Nights & Moodswings</h2>
            <p className="text-xl font-body text-blue-200/80 mb-8 max-w-lg mx-auto leading-relaxed">
              Those hours when everything gets a little quieter, jokes turn into real talk, and someone almost gets caught being awake at 3 AM.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 7. Through the Boards (Sincere beat) */}
      <section className="min-h-screen flex items-center justify-center py-32 px-4 bg-gray-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="max-w-xl w-full text-center space-y-8"
        >
          <div className="w-16 h-1 bg-white/20 mx-auto mb-12 rounded-full" />
          <h2 className="text-4xl font-display font-medium text-white/90">Through the Boards</h2>
          <p className="text-xl font-body text-white/70 leading-relaxed font-light">
            No jokes here. Just wanted to say I'm really glad we were there for each other through 12th boards. It was stressful, but having you to vent to made it a lot easier. We survived.
          </p>
          <div className="w-16 h-1 bg-white/20 mx-auto mt-12 rounded-full" />
        </motion.div>
      </section>

      {/* 8. Little Joys (Rapid fire) */}
      <section className="py-32 px-4 bg-gradient-to-t from-lime-900/40 to-gray-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-display font-black text-center mb-16 text-lime-400">Little Joys</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* SIM Card Saga */}
            <motion.div
              initial={{ opacity: 0, y: 50, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              className="bg-hot-pink text-black p-8 rounded-3xl shadow-xl border-4 border-black"
            >
              <WifiOff className="mb-4" size={32} />
              <h3 className="text-3xl font-display font-black mb-2">The SIM Card Saga</h3>
              <p className="font-body font-bold text-lg mb-4">Quest: Get a SIM card.</p>
              <div className="bg-black/10 rounded-lg p-3">
                <span className="font-mono text-sm">Status: [||||||||  ] Still Loading...</span>
              </div>
              <p className="mt-4 font-body text-sm italic">Scientists remain baffled.</p>
            </motion.div>

            {/* Minimap Gag */}
            <motion.div
              initial={{ opacity: 0, y: 50, rotate: 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              onClick={handleMinimapClick}
              className={`p-8 rounded-3xl shadow-xl border-4 border-black cursor-pointer transition-colors ${
                minimapGlitched ? 'bg-red-500 text-white' : 'bg-electric-purple text-white'
              }`}
            >
              <h3 className="text-3xl font-display font-black mb-4">Endless Cameras</h3>
              <p className="font-body font-bold text-lg mb-4">I once said I have cameras everywhere. I don't.</p>
              <p className="font-body text-sm opacity-80">(I might.)</p>

              {minimapGlitched && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 bg-black text-red-500 font-mono p-4 rounded-xl text-sm font-bold border border-red-500"
                >
                  ⚠ SYSTEM OVERRIDE ⚠<br/>
                  TARGET LOCATED: probably overthinking a text
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 9. Worth Saying Properly */}
      <section className="py-32 px-4 bg-gray-900 text-center">
        <div className="max-w-2xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 p-12 rounded-3xl backdrop-blur-sm"
          >
            <MessageSquare className="w-12 h-12 mx-auto mb-6 text-sunny-yellow" />
            <h3 className="text-3xl font-display font-bold text-white mb-6">Worth Saying Properly</h3>
            <p className="text-xl font-body text-white/80 leading-relaxed mb-8">
              Your English and your poetry. It is genuinely pleasing to the ears. Even if you sometimes mix up "edible" and "eligible".
            </p>
            <p className="text-lg font-body text-white/60 italic">
              (And we're not talking about your 10th percentage. Don't worry.)
            </p>
          </motion.div>
        </div>
      </section>

      {/* 10. Next Button */}
      <section className="py-20 flex justify-center px-4">
        <motion.button
          onClick={() => navigate('/album')}
          whileHover={{ scale: 1.1, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
          className="bg-electric-purple text-white font-display font-bold text-2xl py-6 px-10 rounded-full shadow-[0_0_40px_rgba(157,78,221,0.4)] border-4 border-black flex items-center gap-4"
        >
          Wanna see the receipts?
          <ArrowRight strokeWidth={4} />
        </motion.button>
      </section>

    </div>
  );
}

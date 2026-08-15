import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import HeroHex from '../components/HeroHex';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [rankClickCount, setRankClickCount] = useState(0);

  const rankTitles = [
    "Epic",
    "Mythic (in our hearts)",
    "Grandmaster (on a bad day)",
    "Permanent Resident of Epic"
  ];

  const currentRank = rankTitles[rankClickCount % rankTitles.length];

  const handleRankClick = () => {
    setRankClickCount(prev => prev + 1);
  };

  const containerRef = useRef<HTMLDivElement>(null);

  // Basic scroll progress for the whole page
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900 text-white pb-32">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-1 bg-hot-pink z-50 origin-left"
        style={{ width: progressBarWidth }}
      />

      {/* 1. Cold Open */}
      <section className="min-h-screen flex flex-col items-center justify-center pt-20 px-4 text-center relative overflow-hidden">
        <HeroHex />

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="relative z-10 -mt-10"
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold mb-4 tracking-tight drop-shadow-lg text-transparent bg-clip-text bg-gradient-to-r from-sunny-yellow via-hot-pink to-electric-purple">
            1 YEAR.<br/>295 MATCHES.<br/>0 REGRETS.
          </h1>
          <p className="text-xl md:text-2xl font-body italic text-white/80">
            (mostly.)
          </p>
        </motion.div>

        <motion.div
          className="absolute bottom-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* 2. The Origin Story */}
      <section className="min-h-screen flex items-center justify-center py-20 px-4">
        <div className="max-w-2xl w-full">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl font-display font-bold mb-12 text-bright-lime flex items-center gap-3"
          >
            <MessageCircle className="text-hot-pink" />
            How it started
          </motion.h2>

          <div className="space-y-6 font-body text-lg">
            {/* Bubble 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white/10 p-4 rounded-2xl rounded-tl-sm w-[80%] border border-white/5"
            >
              "wait is your name from [anime]??"
            </motion.div>

            {/* Bubble 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-electric-purple/80 text-white p-4 rounded-2xl rounded-tr-sm w-[80%] ml-auto border border-electric-purple"
            >
              "lol no"
            </motion.div>

            {/* Pivot */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.4 }}
              className="text-center mt-12 text-2xl font-display text-sunny-yellow italic p-8"
            >
              ...and that one wrong guess turned into a year of everything.
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Stats - Wrapped Style */}
      <section className="py-20 px-4">
        <div className="max-w-md mx-auto space-y-12">

          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, rotate: -5, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: -2, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.05, rotate: 0 }}
            className="bg-hot-pink rounded-3xl p-8 shadow-xl border-4 border-black relative overflow-hidden"
          >
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 rounded-full blur-xl" />
            <h3 className="text-8xl font-display font-black text-black">295</h3>
            <h4 className="text-3xl font-display font-bold text-white mt-2">Matches Played</h4>
            <p className="font-body mt-4 text-black text-lg font-bold">Bugs blamed on Fatema: also 295.</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, rotate: 5, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: 2, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.05, rotate: 0 }}
            className="bg-lime-500 rounded-3xl p-8 shadow-xl border-4 border-black text-black"
          >
            <h4 className="text-2xl font-display font-bold mb-4">Mains:</h4>
            <h3 className="text-5xl font-display font-black">Odette & Wanwan</h3>
            <div className="mt-6 bg-black/10 p-4 rounded-xl transform -rotate-2 border-2 border-dashed border-black/30">
              <p className="font-body font-bold">Certified menace behavior on the map.</p>
            </div>
          </motion.div>

          {/* Card 3 - Epic Gag */}
          <motion.div
            initial={{ opacity: 0, rotate: -3, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            onClick={handleRankClick}
            className="bg-electric-purple rounded-3xl p-8 shadow-xl border-4 border-black cursor-pointer select-none"
          >
            <h4 className="text-2xl font-display font-bold mb-2">Rank:</h4>
            <h3 className="text-5xl font-display font-black text-sunny-yellow drop-shadow-md">
              {currentRank}
            </h3>
            <p className="font-body mt-4 text-white/90">
              {rankClickCount === 0 ? "Tap to reveal the truth." : "Vibe: also epic. Coincidence? We think not."}
            </p>
          </motion.div>

          {/* Card 4 - Mystery */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-gray-800 rounded-3xl p-8 shadow-xl border-2 border-white/20 text-center"
          >
            <h3 className="text-3xl font-display text-white mb-2">MVP Streak: <span className="text-red-400">Broken</span></h3>
            <p className="font-body text-gray-400">Story on page 3.</p>
          </motion.div>

        </div>
      </section>

      {/* 4. Next Button */}
      <section className="py-20 flex justify-center px-4">
        <motion.button
          onClick={() => navigate('/story')}
          whileHover={{ scale: 1.1, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          className="bg-sunny-yellow text-black font-display font-bold text-2xl py-6 px-10 rounded-full shadow-[0_0_40px_rgba(255,190,11,0.4)] border-4 border-black flex items-center gap-4"
        >
          Keep scrolling, it gets worse (better)
          <ArrowRight strokeWidth={4} />
        </motion.button>
      </section>

    </div>
  );
}

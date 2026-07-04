import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const IntroSplash = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <motion.div
            initial={{ scale: 0.3, opacity: 0, rotate: -15 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 1.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="flex flex-col items-center gap-6"
          >
            <motion.img
              src="https://cdn.corenexis.com/files/c/8335126720.png"
              alt="Frame Zero"
              className="w-28 h-28 object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.35)]"
              initial={{ y: 20 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-display text-4xl md:text-5xl font-bold tracking-wider"
            >
              <span className="text-white drop-shadow-[0_0_18px_rgba(255,255,255,0.7)]">Frame</span>{" "}
              <span className="text-neon-gold drop-shadow-[0_0_18px_rgba(212,175,55,0.7)]">Zero</span>
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 1.2, ease: "easeInOut" }}
              className="h-[2px] w-40 bg-gradient-to-r from-transparent via-white/70 to-transparent origin-left"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroSplash;

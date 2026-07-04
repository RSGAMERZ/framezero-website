import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const DISCORD_URL = "https://discord.gg/WPFCyv4SGU";
const STORAGE_KEY = "fz_discord_promo_seen";

const DiscordPromo = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY)) return;
    const showTimer = setTimeout(() => setShow(true), 2400);
    const hideTimer = setTimeout(() => {
      setShow(false);
      localStorage.setItem(STORAGE_KEY, "1");
    }, 2400 + 3000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 20 }}
          className="fixed bottom-6 left-6 z-[9998] flex items-center gap-3 px-5 py-4 rounded-2xl glass-strong border border-[#5865F2]/40 shadow-[0_0_30px_rgba(88,101,242,0.35)] hover:scale-[1.03] transition-transform max-w-xs"
        >
          <div className="w-10 h-10 rounded-full bg-[#5865F2]/20 border border-[#5865F2]/40 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="#5865F2" className="w-5 h-5">
              <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3c-.18.322-.39.756-.534 1.1a18.27 18.27 0 0 0-5.048 0A11.6 11.6 0 0 0 10.436 3a19.74 19.74 0 0 0-3.76 1.37C3.11 9.518 2.126 14.53 2.62 19.474a19.9 19.9 0 0 0 6.033 3.048c.487-.66.92-1.362 1.293-2.101a12.9 12.9 0 0 1-2.037-.972c.171-.126.338-.257.5-.392 3.928 1.79 8.18 1.79 12.062 0 .164.135.331.266.5.392a12.87 12.87 0 0 1-2.04.973c.373.738.805 1.44 1.293 2.1a19.87 19.87 0 0 0 6.036-3.047c.5-5.177-.838-10.144-3.943-15.106ZM9.68 16.4c-1.183 0-2.157-1.093-2.157-2.436 0-1.343.955-2.436 2.157-2.436 1.204 0 2.176 1.093 2.157 2.436 0 1.343-.953 2.436-2.157 2.436Zm7.974 0c-1.183 0-2.157-1.093-2.157-2.436 0-1.343.955-2.436 2.157-2.436 1.204 0 2.176 1.093 2.157 2.436 0 1.343-.953 2.436-2.157 2.436Z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white leading-tight">Join our Discord</p>
            <p className="text-xs text-muted-foreground">Get <span className="text-neon-gold font-bold">10% OFF</span> on your first order</p>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              setShow(false);
              localStorage.setItem(STORAGE_KEY, "1");
            }}
            className="text-muted-foreground hover:text-white transition-colors"
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default DiscordPromo;

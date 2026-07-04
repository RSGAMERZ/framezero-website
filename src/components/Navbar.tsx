import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const navItems = ["Dashboard", "Videos", "Services"];
const CONTACT_ROUTE = "/contact";
const DISCORD_URL = "https://discord.gg/WPFCyv4SGU";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <a href="/" className="flex items-center gap-2">
          <img src="https://cdn.corenexis.com/files/c/8335126720.png" alt="Frame Zero" className="h-10 w-auto" />
          <span className="font-display text-lg font-bold tracking-wider">
            <span className="text-white" style={{ textShadow: "0 0 10px rgba(255,255,255,0.9), 0 0 20px rgba(255,255,255,0.6), 0 0 30px rgba(255,255,255,0.4)" }}>Frame</span>
            <span className="text-neon-gold text-glow-gold ml-1">Zero</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-primary after:to-secondary after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </a>
            </li>
          ))}
          <li>
            <Link
              to={CONTACT_ROUTE}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-primary after:to-secondary after:transition-all after:duration-300 hover:after:w-full"
            >
              Contact
            </Link>
          </li>
          <li>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5865F2]/10 border border-[#5865F2]/40 text-sm font-medium text-white hover:bg-[#5865F2]/20 hover:shadow-[0_0_20px_rgba(88,101,242,0.4)] transition-all"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#5865F2]">
                <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3c-.18.322-.39.756-.534 1.1a18.27 18.27 0 0 0-5.048 0A11.6 11.6 0 0 0 10.436 3a19.74 19.74 0 0 0-3.76 1.37C3.11 9.518 2.126 14.53 2.62 19.474a19.9 19.9 0 0 0 6.033 3.048c.487-.66.92-1.362 1.293-2.101a12.9 12.9 0 0 1-2.037-.972c.171-.126.338-.257.5-.392 3.928 1.79 8.18 1.79 12.062 0 .164.135.331.266.5.392a12.87 12.87 0 0 1-2.04.973c.373.738.805 1.44 1.293 2.1a19.87 19.87 0 0 0 6.036-3.047c.5-5.177-.838-10.144-3.943-15.106ZM9.68 16.4c-1.183 0-2.157-1.093-2.157-2.436 0-1.343.955-2.436 2.157-2.436 1.204 0 2.176 1.093 2.157 2.436 0 1.343-.953 2.436-2.157 2.436Zm7.974 0c-1.183 0-2.157-1.093-2.157-2.436 0-1.343.955-2.436 2.157-2.436 1.204 0 2.176 1.093 2.157 2.436 0 1.343-.953 2.436-2.157 2.436Z" />
              </svg>
              Discord
            </a>
          </li>
        </ul>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass-strong"
          >
            <ul className="flex flex-col gap-4 p-6">
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to={CONTACT_ROUTE}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#5865F2] hover:text-white transition-colors"
                  onClick={() => setOpen(false)}
                >
                  Discord
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

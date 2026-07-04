import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const DISCORD_URL = "https://discord.com/channels/@me/1486424277317189772";

const Contact = () => (
  <div className="bg-gradient-dark min-h-screen flex flex-col items-center justify-center px-4">
    <Link
      to="/"
      className="absolute top-6 left-6 font-display text-lg font-bold tracking-wider text-foreground flex items-center gap-1.5"
    >
      <img src="https://cdn.corenexis.com/files/c/8335126720.png" alt="Frame Zero" className="h-10 w-auto" />
      <span className="text-neon-gold text-glow-gold text-xl">Frame Zero</span>
    </Link>

    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-8"
    >
      <motion.h1
        className="font-display text-3xl md:text-5xl font-bold text-center"
        style={{ color: "#d4a017", textShadow: "0 0 20px rgba(212,160,23,0.5)" }}
      >
        Contact Us
      </motion.h1>

      <p className="text-muted-foreground text-center max-w-md">
        Reach out to us on Discord — we'd love to hear from you!
      </p>

      <motion.a
        href={DISCORD_URL}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-4 px-8 py-5 rounded-2xl glass border-glow card-glow group cursor-pointer"
      >
        {/* Discord SVG icon */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 71 55"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#5865F2] group-hover:drop-shadow-[0_0_12px_rgba(88,101,242,0.6)] transition-all duration-300"
        >
          <path
            d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3## 44.2785 53.4eli 44.2898 53.4806 44.3433C53.8361 44.6363 54.2083 44.9293 54.5834 45.2082C54.7121 45.304 54.7037 45.5041 54.5623 45.5858C52.7936 46.6197 50.9549 47.4931 49.0223 48.2228C48.8964 48.2707 48.8404 48.4172 48.902 48.5383C49.9683 50.6035 51.1857 52.57 52.5765 54.435C52.6325 54.5139 52.7332 54.5477 52.8256 54.5195C58.6247 52.7249 64.5073 50.0174 70.5802 45.5576C70.6334 45.5182 70.667 45.459 70.6726 45.3942C72.1542 30.0791 68.1697 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978ZM23.7259 37.3253C20.2276 37.3253 17.3451 34.1136 17.3451 30.1693C17.3451 26.225 20.1717 23.0133 23.7259 23.0133C27.308 23.0133 30.1626 26.2532 30.1066 30.1693C30.1066 34.1136 27.28 37.3253 23.7259 37.3253ZM47.3178 37.3253C43.8196 37.3253 40.9371 34.1136 40.9371 30.1693C40.9371 26.225 43.7636 23.0133 47.3178 23.0133C50.8999 23.0133 53.7545 26.2532 53.6986 30.1693C53.6986 34.1136 50.8999 37.3253 47.3178 37.3253Z"
            fill="currentColor"
          />
        </svg>

        <div className="flex flex-col">
          <span className="font-display text-lg font-bold text-foreground group-hover:text-[#5865F2] transition-colors duration-300">
            Discord
          </span>
          <span className="text-xs text-muted-foreground">Click to message us</span>
        </div>

        <ArrowRight className="w-6 h-6 text-muted-foreground group-hover:text-[#5865F2] group-hover:translate-x-1 transition-all duration-300" />
      </motion.a>
    </motion.div>
  </div>
);

export default Contact;

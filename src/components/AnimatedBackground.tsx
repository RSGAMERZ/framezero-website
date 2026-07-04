import { motion } from "framer-motion";

const AnimatedBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Subtle radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at top, hsl(220 60% 50% / 0.04), transparent 60%), radial-gradient(ellipse at bottom, hsl(200 50% 45% / 0.03), transparent 60%)",
        }}
      />

      {/* Very subtle grid */}
      <motion.div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 30%) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 30%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Very dim floating orbs */}
      <motion.div
        className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full blur-3xl"
        style={{ background: "hsl(220 60% 50% / 0.06)" }}
        animate={{ x: [0, 80, -40, 0], y: [0, 60, 30, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] rounded-full blur-3xl"
        style={{ background: "hsl(200 50% 45% / 0.05)" }}
        animate={{ x: [0, -100, 40, 0], y: [0, 40, -60, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 left-1/4 w-[30rem] h-[30rem] rounded-full blur-3xl"
        style={{ background: "hsl(0 0% 20% / 0.08)" }}
        animate={{ x: [0, 60, -80, 0], y: [0, -50, 20, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default AnimatedBackground;

import { motion } from "framer-motion";
import { Users, Flame, Film, Sparkles, Handshake } from "lucide-react";
import { useNavigate } from "react-router-dom";

const specialties = [
  {
    icon: Flame,
    title: "CTR Domination",
    desc: "Fire thumbnails that demand clicks.",
  },
  {
    icon: Sparkles,
    title: "Proffessional Video Editing",
    desc: "Smooth animations that keep audiences hooked.",
  },
  {
    icon: Film,
    title: "Elite Video Editing",
    desc: "Transforming raw footage into cinematic experiences.",
  },
];

const TeamRSSection = () => {
  const navigate = useNavigate();
  return (
    <section id="team-rs" className="py-28 relative">
      <div className="section-divider mb-28" />
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Users className="w-6 h-6 text-neon-gold" />
            <h2
              className="font-display text-3xl md:text-5xl font-bold bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(255,200,80,0.45)]"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #fff1a8 0%, #ffd24a 35%, #f59e0b 65%, #b8860b 100%)",
              }}
            >
              What is Frame Zero?
            </h2>
            <Users className="w-6 h-6 text-neon-gold" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl p-6 md:p-10 space-y-5 border border-white/15 shadow-[0_20px_60px_-20px_rgba(150,120,220,0.55),0_0_40px_rgba(180,150,240,0.18)] backdrop-blur-xl"
          style={{
            backgroundImage:
              "linear-gradient(140deg, rgba(180,150,240,0.22) 0%, rgba(155,120,225,0.18) 35%, rgba(120,90,200,0.22) 65%, rgba(90,70,160,0.28) 100%)",
          }}
        >
          <p className="text-cyan-300 font-bold text-xl md:text-2xl drop-shadow-[0_0_16px_rgba(34,211,238,0.5)]">
            We are Frame Zero
          </p>
          <p className="text-cyan-400 leading-relaxed text-base md:text-lg drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]">
            A professional group of people who help creators rise and dominate the digital stage. Our mission is unstoppable: to grow your channel, amplify your reach, and make every piece of content shine brighter.
          </p>
          <p className="text-foreground font-semibold text-lg">We specialize in:</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {specialties.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="rounded-xl p-5 bg-background/40 border border-neon-gold/20 hover:border-neon-gold/60 transition-colors"
              >
                <s.icon className="w-7 h-7 text-neon-gold mb-3" />
                <h3 className="font-display font-bold text-neon-gold mb-1">{s.title}</h3>
                <p className="text-sm text-cyan-400/90">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-cyan-400 italic text-base md:text-lg">…and many more.</p>

          <p className="text-cyan-400 leading-relaxed text-base md:text-lg drop-shadow-[0_0_12px_rgba(34,211,238,0.4)]">
            We're more than just a service—we're partners in your journey. With Frame Zero, you don't just get edits, you get strategy, creativity, and results.
          </p>
          <p className="text-cyan-300 font-bold text-lg md:text-xl drop-shadow-[0_0_16px_rgba(34,211,238,0.5)]">
            Together, we turn ambition into achievement, and vision into reality.
          </p>

          <div className="flex justify-center pt-2">
            <button
              onClick={() => navigate("/contact")}
              className="flex items-center gap-2 px-7 py-3 rounded-full bg-neon-gold/20 border border-neon-gold text-neon-gold font-display font-bold text-sm md:text-base hover:bg-neon-gold/30 transition-colors shadow-[0_0_25px_hsl(45_90%_55%/0.3)]"
            >
              <Handshake className="w-5 h-5" />
              WORK WITH US
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamRSSection;

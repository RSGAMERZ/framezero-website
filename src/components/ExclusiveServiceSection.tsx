import { motion } from "framer-motion";
import { Crown, CheckCircle2, Sparkles } from "lucide-react";

const included = [
  "Thumbnail design",
  "Animation",
  "Video editing",
  "Script writing",
  "Channel management",
  "SEO writing",
  "Replay renders",
];

const reasons = [
  {
    title: "Effortless management",
    desc: "One service handles everything — no more texting dozens of freelancers. We deliver an entire team under one roof.",
  },
  { title: "Fair pricing", desc: "Transparent rates with no hidden fees. You pay for value, not overhead." },
  { title: "Guaranteed 2× views", desc: "Our optimized pipeline is built to double your view count — or we keep working until it does." },
  { title: "Special offer for small creators", desc: "Heavily discounted plans for growing channels. We believe in backing creators early." },
];

const ExclusiveServiceSection = () => {
  return (
    <section id="exclusive" className="py-28 relative">
      <div className="section-divider mb-28" />
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-glow mb-5">
            <Crown className="w-4 h-4 text-foreground" />
            <span className="text-xs tracking-[0.2em] font-display text-muted-foreground uppercase">
              Exclusive Service
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-glow text-foreground mb-3">
            Full Channel Manager
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            One package. One team. Everything your channel needs to scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* What's included */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl glass border-glow card-glow card-premium p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-5 h-5 text-foreground" />
              <h3 className="font-display text-xl font-semibold text-foreground">What's included</h3>
            </div>
            <ul className="space-y-3">
              {included.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-foreground/70 flex-shrink-0" />
                  <span className="text-sm md:text-base">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Why choose */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl glass border-glow card-glow card-premium p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-5 h-5 text-foreground" />
              <h3 className="font-display text-xl font-semibold text-foreground">Why should you choose</h3>
            </div>
            <ul className="space-y-5">
              {reasons.map((r, i) => (
                <motion.li
                  key={r.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="border-l-2 border-foreground/20 pl-4 hover:border-foreground/60 transition-colors"
                >
                  <p className="font-display text-sm font-semibold text-foreground mb-1">{r.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExclusiveServiceSection;

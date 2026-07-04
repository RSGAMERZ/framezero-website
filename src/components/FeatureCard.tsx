import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
  onClick: () => void;
}

const FeatureCard = ({ icon: Icon, title, description, index, onClick }: FeatureCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: index * 0.12 }}
    whileHover={{ y: -10 }}
    onClick={onClick}
    className="group cursor-pointer rounded-2xl glass border-glow card-glow p-8 flex flex-col items-start gap-5 relative overflow-hidden"
  >
    {/* Hover glow effect */}
    <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/20 transition-all duration-300 relative">
      <Icon className="w-7 h-7 text-primary group-hover:text-secondary transition-colors duration-300" />
    </div>
    <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
    <p className="font-body text-sm text-muted-foreground leading-relaxed">{description}</p>
    <span className="text-xs text-primary/60 group-hover:text-primary font-medium tracking-wide transition-colors duration-300">
      Learn more →
    </span>
  </motion.div>
);

export default FeatureCard;

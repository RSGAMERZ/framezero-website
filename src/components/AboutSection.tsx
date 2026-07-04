import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const AboutSection = () => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    supabase.from("about_content").select("*").limit(1).maybeSingle().then(({ data }) => setData(data));
  }, []);

  const body = data?.body ?? "";
  const title = data?.title ?? "I'm RS";
  const image = data?.image_url ?? "https://i.postimg.cc/G35bmnK7/Untitled.png";

  return (
    <section id="about" className="py-28 relative">
      <div className="section-divider mb-28" />
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-5"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-neon-gold" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-neon-gold text-glow-gold">{title}</h2>
            <Sparkles className="w-5 h-5 text-neon-gold" />
          </div>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 leading-relaxed text-base md:text-lg drop-shadow-[0_0_20px_rgba(59,130,246,0.7)] whitespace-pre-line">
            {body || "Rudra aka RS is the founder of FrameZero, a creative team that helps content creators with video editing, thumbnail design, script writing, and content solutions. Skilled in creative direction, leadership, branding, and project management, he is an experienced video editor and channel manager dedicated to delivering high-quality content. With a passion for creativity and innovation, he aims to help creators grow while building FrameZero into a successful venture and becoming a successful entrepreneur."}
          </p>
          <p className="text-cyan-300 font-bold text-lg drop-shadow-[0_0_16px_rgba(34,211,238,0.5)]">
            ~FOUNDER (RS)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-shrink-0"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-neon-gold shadow-[0_0_40px_hsl(45_90%_55%/0.15)]">
              <img src={image} alt="RS" className="w-full h-full object-cover" />
            </div>
            <p className="text-red-500 font-bold text-sm md:text-base flex items-center gap-1.5 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
              +5 Years of Experience on Youtube
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

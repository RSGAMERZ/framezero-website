import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const ToolsSection = () => {
  const [tools, setTools] = useState<any[]>([]);
  useEffect(() => {
    supabase
      .from("tools")
      .select("*")
      .eq("visible", true)
      .order("sort_order")
      .then(({ data }) => setTools(data ?? []));
  }, []);

  return (
    <section id="tools" className="py-28 relative">
      <div className="section-divider mb-28" />
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold text-center text-glow text-foreground mb-4"
        >
          Tools We Use
        </motion.h2>
        <p className="text-center text-muted-foreground mb-16 max-w-lg mx-auto">
          Industry-standard software powering our content creation pipeline.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="flex flex-col items-center gap-4 p-8 rounded-2xl glass border-glow card-glow cursor-pointer group"
            >
              <div className="relative">
                <img
                  src={tool.logo_url}
                  alt={tool.name}
                  loading="lazy"
                  className="w-16 h-16 object-contain transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <span className="font-display text-xs tracking-wider text-muted-foreground group-hover:text-foreground transition-colors duration-300 text-center">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;

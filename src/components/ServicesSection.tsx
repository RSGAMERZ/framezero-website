import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { getIcon } from "@/lib/icons";
import { supabase } from "@/integrations/supabase/client";

const ServicesSection = () => {
  const [services, setServices] = useState<any[]>([]);
  useEffect(() => {
    supabase
      .from("services")
      .select("*")
      .eq("visible", true)
      .order("sort_order")
      .then(({ data }) => setServices(data ?? []));
  }, []);

  return (
    <section id="services" className="py-28 relative">
      <div className="section-divider mb-28" />
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold text-center text-glow text-foreground mb-4"
        >
          Our Services
        </motion.h2>
        <p className="text-center text-muted-foreground mb-16 max-w-lg mx-auto">
          End-to-end solutions to elevate your YouTube channel.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {services.map((service, i) => {
            const Icon = getIcon(service.icon);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.04 }}
                className="flex flex-col items-center gap-4 p-8 rounded-2xl glass border-glow card-glow cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/20 transition-all duration-300">
                  <Icon className="w-7 h-7 text-primary group-hover:text-secondary transition-colors duration-300" />
                </div>
                <span className="font-display text-sm tracking-wider text-muted-foreground group-hover:text-foreground transition-colors duration-300 text-center font-semibold">
                  {service.name}
                </span>
                {service.portfolio_link && (
                  <Link
                    to={service.portfolio_link}
                    className="mt-1 px-4 py-1.5 text-xs font-semibold rounded-lg bg-primary/20 text-primary hover:bg-primary/30 hover:text-primary-foreground transition-all duration-300 border border-primary/30"
                  >
                    View Portfolio
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

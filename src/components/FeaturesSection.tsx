import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import FeatureCard from "./FeatureCard";
import FeatureModal from "./FeatureModal";
import { getIcon } from "@/lib/icons";
import { supabase } from "@/integrations/supabase/client";

const FeaturesSection = () => {
  const [features, setFeatures] = useState<any[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    supabase
      .from("features")
      .select("*")
      .eq("visible", true)
      .order("sort_order")
      .then(({ data }) => setFeatures(data ?? []));
  }, []);

  return (
    <>
      <section id="features" className="py-28 relative">
        <div className="section-divider mb-28" />
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-bold text-center text-glow text-foreground mb-4"
          >
            Powerful Features
          </motion.h2>
          <p className="text-center text-muted-foreground mb-16 max-w-lg mx-auto">
            ADDITIONAL FEATURES WE PROVIDE TO U
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <FeatureCard
                key={f.id}
                icon={getIcon(f.icon)}
                title={f.title}
                description={f.description}
                index={i}
                onClick={() => setSelected(i)}
              />
            ))}
          </div>
        </div>
      </section>

      <FeatureModal
        open={selected !== null}
        onClose={() => setSelected(null)}
        feature={
          selected !== null && features[selected]
            ? {
                icon: getIcon(features[selected].icon),
                title: features[selected].title,
                description: features[selected].description,
                detail: features[selected].detail,
              }
            : null
        }
      />
    </>
  );
};

export default FeaturesSection;

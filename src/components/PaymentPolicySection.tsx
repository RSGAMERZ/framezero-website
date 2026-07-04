import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getIcon } from "@/lib/icons";
import { supabase } from "@/integrations/supabase/client";

const PaymentPolicySection = () => {
  const [policies, setPolicies] = useState<any[]>([]);
  useEffect(() => {
    supabase
      .from("payment_policies")
      .select("*")
      .order("sort_order")
      .then(({ data }) => setPolicies(data ?? []));
  }, []);

  return (
    <section id="payment-policy" className="py-28 relative">
      <div className="section-divider mb-28" />
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold text-center text-glow text-foreground mb-16"
        >
          Payment Policy
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {policies.map((p, i) => {
            const Icon = getIcon(p.icon);
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card rounded-2xl p-8 text-center flex flex-col items-center gap-4 border-glow"
              >
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PaymentPolicySection;

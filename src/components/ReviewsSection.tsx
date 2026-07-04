import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getGradient } from "@/lib/gradients";

type Review = {
  id: string;
  creator_name: string;
  rating: number;
  review: string;
  channel_url: string | null;
  channel_logo_url: string | null;
  channel_name: string | null;
  gradient: string | null;
};

const ReviewsSection = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    supabase
      .from("reviews")
      .select("*")
      .eq("visible", true)
      .order("sort_order")
      .then(({ data }) => setReviews((data as Review[]) ?? []));
  }, []);

  if (!reviews.length) return null;

  return (
    <section id="reviews" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-glow text-foreground tracking-wider">
            CREATOR REVIEWS
          </h2>
          <p className="text-muted-foreground mt-3">Trusted by creators around the world</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => {
            const g = getGradient(r.gradient);
            return (
            <motion.a
              key={r.id}
              href={r.channel_url ?? "#"}
              target={r.channel_url ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl p-6 flex flex-col gap-4 border border-white/10 hover:border-white/30 hover:-translate-y-1 transition-all"
              style={{ background: g.css, boxShadow: `0 8px 30px hsl(0 0% 0% / 0.5), ${g.glow}` }}
            >
              <Quote className="w-6 h-6 text-primary opacity-60" />
              <p className="text-foreground/90 text-sm leading-relaxed flex-1">{r.review}</p>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${idx < r.rating ? "fill-neon-gold text-neon-gold" : "text-muted-foreground/40"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-border/40">
                {r.channel_logo_url && (
                  <img
                    src={r.channel_logo_url}
                    alt={r.creator_name}
                    className="w-11 h-11 rounded-full border border-primary/40"
                  />
                )}
                <div>
                  <div className="font-semibold text-foreground text-sm">{r.creator_name}</div>
                  {r.channel_name && (
                    <div className="text-xs text-muted-foreground">{r.channel_name}</div>
                  )}
                </div>
              </div>
            </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;

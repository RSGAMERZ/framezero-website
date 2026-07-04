import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type Item = { id?: string; url: string; made_by: string; title?: string };

const fallbackSamples: Item[] = [
  { url: "https://i.postimg.cc/J4n8JRKJ/sample-1.png", made_by: "" },
  { url: "https://i.postimg.cc/Wb3VrsS3/sample-2.png", made_by: "" },
  { url: "https://i.postimg.cc/ZKRm3JjK/sample-3.png", made_by: "" },
  { url: "https://i.postimg.cc/yYbHy2ry/sample-4.jpg", made_by: "" },
  { url: "https://i.postimg.cc/bYL8sZxm/sample-5.png", made_by: "" },
  { url: "https://i.postimg.cc/8cyV3YkP/sample-6.jpg", made_by: "" },
  { url: "https://i.postimg.cc/kGjdZHM7/sample-7.jpg", made_by: "" },
  { url: "https://i.postimg.cc/tJrHfcR0/sample-8.jpg", made_by: "" },
  { url: "https://i.postimg.cc/6qHNSP6x/sample-9.jpg", made_by: "" },
  { url: "https://i.postimg.cc/J0TWgF7n/sample-10.png", made_by: "" },
];

const ThumbnailPortfolio = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    supabase
      .from("portfolio_items")
      .select("*")
      .eq("slug", "thumbnails")
      .eq("visible", true)
      .order("sort_order")
      .then(({ data }) => {
        const rows = (data ?? []) as any[];
        setItems(rows.length ? rows.map((r) => ({ id: r.id, url: r.url, made_by: r.made_by, title: r.title })) : fallbackSamples);
        setLoaded(true);
      });
  }, []);

  const display = loaded ? items : fallbackSamples;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-5xl font-bold text-center mb-16"
          style={{
            color: "#facc15",
            textShadow: "0 0 20px rgba(250,204,21,0.6), 0 0 40px rgba(250,204,21,0.3)",
          }}
        >
          Thumbnail Samples
        </motion.h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {display.map((item, i) => (
            <motion.div
              key={item.id ?? i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className="rounded-xl overflow-hidden border border-white/10 shadow-lg cursor-pointer bg-card"
              onClick={() => setSelected(item.url)}
            >
              <img
                src={item.url}
                alt={item.title || `Thumbnail sample ${i + 1}`}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              {item.made_by && (
                <div className="px-4 py-3 text-sm font-medium text-foreground/90 border-t border-white/10">
                  Created by <span className="text-yellow-400">{item.made_by}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center gap-4 mt-16 mb-8"
        >
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-500/50 shadow-lg">
            <img
              src="https://i.postimg.cc/0NDY5Rwm/Screenshot-2026-04-13-152752.png"
              alt="Shankyboi"
              className="w-full h-full object-cover"
            />
          </div>
          <p
            className="text-lg font-bold"
            style={{
              color: "#d4a017",
              textShadow: "0 0 10px rgba(212,160,23,0.5)",
            }}
          >
            Made by Shankyboi (Frame Zero THUMBNAIL DESIGNER)
          </p>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm cursor-pointer"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelected(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selected}
              alt="Full view"
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThumbnailPortfolio;

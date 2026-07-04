import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

type Item = {
  id: string;
  slug: string;
  kind: string;
  url: string;
  title: string;
  made_by: string;
};

const isVideoUrl = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

const getYoutubeId = (url: string) => {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
};

const PortfolioPage = ({ slug, title }: { slug: string; title: string }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Item | null>(null);

  useEffect(() => {
    supabase
      .from("portfolio_items" as any)
      .select("*")
      .eq("slug", slug)
      .eq("visible", true)
      .order("sort_order")
      .then(({ data }) => setItems(((data as any[]) ?? []) as Item[]));
  }, [slug]);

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
          className="font-display text-4xl md:text-5xl font-bold text-center mb-16 text-glow text-foreground"
        >
          {title}
        </motion.h1>

        {items.length === 0 && (
          <p className="text-center text-muted-foreground">No items yet. Check back soon.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((it, i) => {
            const ytId = getYoutubeId(it.url);
            const isUploadedVideo = !ytId && (it.kind === "video" || isVideoUrl(it.url));
            const thumb = ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : it.url;
            return (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-xl overflow-hidden border border-white/10 shadow-lg cursor-pointer glass-card"
                onClick={() => setSelected(it)}
              >
                {isUploadedVideo ? (
                  <video src={it.url} className="w-full h-auto object-cover aspect-video" muted playsInline preload="metadata" />
                ) : (
                  <img src={thumb} alt={it.title || "Portfolio item"} className="w-full h-auto object-cover aspect-video" loading="lazy" />
                )}
                {(it.title || it.made_by) && (
                  <div className="p-3">
                    {it.title && <div className="font-semibold text-foreground truncate">{it.title}</div>}
                    {it.made_by && <div className="text-xs text-muted-foreground">Made by {it.made_by}</div>}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white"
              onClick={() => setSelected(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              {getYoutubeId(selected.url) ? (
                <div className="aspect-video w-full">
                  <iframe
                    className="w-full h-full rounded-lg"
                    src={`https://www.youtube.com/embed/${getYoutubeId(selected.url)}?autoplay=1`}
                    title={selected.title}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (selected.kind === "video" || isVideoUrl(selected.url)) ? (
                <video src={selected.url} className="max-w-full max-h-[85vh] mx-auto rounded-lg" controls autoPlay playsInline />
              ) : (
                <img src={selected.url} alt={selected.title} className="max-w-full max-h-[85vh] mx-auto object-contain rounded-lg" />
              )}
              {(selected.title || selected.made_by) && (
                <div className="text-center mt-4">
                  {selected.title && <div className="text-lg font-semibold text-white">{selected.title}</div>}
                  {selected.made_by && <div className="text-sm text-white/70">Made by {selected.made_by}</div>}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const EditingPortfolio = () => <PortfolioPage slug="editing" title="Video Editing Portfolio" />;
export const AnimationsPortfolio = () => <PortfolioPage slug="animations" title="Animations Portfolio" />;

export default PortfolioPage;

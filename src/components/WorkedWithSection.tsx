import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Plus, Youtube } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import GradientPicker from "@/components/GradientPicker";
import { getGradient, GradientKey } from "@/lib/gradients";

interface Channel {
  id: string;
  channel_id: string;
  channel_name: string;
  subscriber_count: number;
  thumbnail_url: string;
  channel_url: string;
  gradient: string | null;
}

const formatSubs = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1)}K`;
  return `${n}`;
};

const formSchema = z.object({
  password: z.string().min(1, "Password required").max(100),
  channel_name: z.string().trim().min(1, "Channel name required").max(200),
  subscriber_count: z.coerce.number().int().min(0, "Must be 0 or more").max(1e12),
  thumbnail_url: z.string().trim().url("Must be a valid URL").max(1000),
  channel_url: z.string().trim().url("Must be a valid URL").max(1000),
  gradient: z.string().min(1).max(30),
});

type Step = "password" | "details";

const WorkedWithSection = () => {
  const { toast } = useToast();
  const [channels, setChannels] = useState<Channel[]>([]);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("password");
  const [password, setPassword] = useState("");
  const [channelName, setChannelName] = useState("");
  const [subscriberCount, setSubscriberCount] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [channelUrl, setChannelUrl] = useState("");
  const [gradient, setGradient] = useState<GradientKey>("gold");
  const [busy, setBusy] = useState(false);

  const resetForm = () => {
    setStep("password");
    setPassword("");
    setChannelName("");
    setSubscriberCount("");
    setThumbnailUrl("");
    setChannelUrl("");
    setGradient("gold");
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      const { data } = await supabase
        .from("channels")
        .select("*")
        .order("created_at", { ascending: false });
      if (active && data) setChannels(data as Channel[]);
    };
    load();

    const ch = supabase
      .channel("channels-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "channels" }, () => load())
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(ch);
    };
  }, []);

  const verifyPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      toast({ title: "Password required", variant: "destructive" });
      return;
    }
    setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("add-channel", {
        body: { password, verify_only: true },
      });
      const serverError = await parseServerError(error, data);
      if (serverError) {
        toast({
          title: "Wrong password",
          description: "The password you entered is incorrect.",
          variant: "destructive",
        });
        return;
      }
      setStep("details");
    } catch (err: any) {
      toast({ title: "Failed", description: err.message ?? "Could not verify password", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  };

  const parseServerError = async (error: any, data: any): Promise<string | null> => {
    if (error) {
      try {
        const ctx: any = (error as any).context;
        if (ctx?.json) return (await ctx.json())?.error ?? null;
        if (ctx?.text) return await ctx.text();
      } catch (_) { /* ignore */ }
      return error.message ?? null;
    }
    if ((data as any)?.error) return (data as any).error;
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = formSchema.safeParse({
      password,
      channel_name: channelName,
      subscriber_count: subscriberCount,
      thumbnail_url: thumbnailUrl,
      channel_url: channelUrl,
      gradient,
    });
    if (!parsed.success) {
      toast({ title: "Invalid input", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("add-channel", {
        body: parsed.data,
      });

      const serverError = await parseServerError(error, data);
      if (serverError) {
        if (/invalid password/i.test(serverError)) {
          toast({ title: "Wrong password", description: "The password you entered is incorrect.", variant: "destructive" });
          setStep("password");
        } else {
          toast({ title: "Failed", description: serverError, variant: "destructive" });
        }
        return;
      }

      toast({ title: "Channel added", description: (data as any).channel?.channel_name });
      resetForm();
      setOpen(false);
    } catch (err: any) {
      toast({ title: "Failed", description: err.message ?? "Could not add channel", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  };

  const looped = channels.length > 0 ? [...channels, ...channels] : [];

  return (
    <section id="worked-with" className="py-28 relative overflow-hidden">
      <div className="section-divider mb-20" />
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <Youtube className="w-6 h-6 text-neon-gold" />
            <h2 className="text-3xl md:text-5xl font-bold text-neon-gold text-glow-gold font-serif rounded-md shadow-md">
              Our Clients
            </h2>
          </motion.div>

          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 px-5 py-2 rounded-full bg-neon-gold/15 border border-neon-gold/60 text-neon-gold font-display font-bold text-sm hover:bg-neon-gold/25 transition-colors shadow-[0_0_20px_hsl(45_90%_55%/0.2)]"
          >
            <Plus className="w-4 h-4" />
            Add Channel
          </button>
        </div>

        {channels.length === 0 ? (
          <p className="text-center py-10 text-4xl font-mono text-popover shadow-md">
            COMING SOON...
          </p>
        ) : (
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

            <div className="overflow-hidden">
              <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused]" style={{ width: "max-content" }}>
                {looped.map((c, i) => {
                  const g = getGradient(c.gradient);
                  return (
                    <a
                      key={`${c.id}-${i}`}
                      href={c.channel_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 w-64 rounded-2xl p-5 border border-white/10 hover:border-white/30 transition-all group hover:-translate-y-1"
                      style={{ background: g.css, boxShadow: `0 8px 30px hsl(0 0% 0% / 0.5), ${g.glow}` }}
                    >
                      <div className="flex flex-col items-center text-center gap-3">
                        <img
                          src={c.thumbnail_url}
                          alt={c.channel_name}
                          loading="lazy"
                          className="w-20 h-20 rounded-full border-2 border-white/30 object-cover"
                          style={{ boxShadow: g.glow }}
                        />
                        <h3 className="font-display font-bold text-foreground line-clamp-1">
                          {c.channel_name}
                        </h3>
                        <p className="text-sm text-white/85 font-semibold">
                          {formatSubs(c.subscriber_count)} subscribers
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      <Dialog
        open={open}
        onOpenChange={(v) => {
          setOpen(v);
          if (!v) resetForm();
        }}
      >
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-neon-gold">
              {step === "password" ? "Enter Password" : "Add Channel"}
            </DialogTitle>
          </DialogHeader>

          {step === "password" ? (
            <form onSubmit={verifyPassword} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-password">Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={busy}>
                {busy && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Continue
              </Button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ch-name">Channel name</Label>
                <Input
                  id="ch-name"
                  value={channelName}
                  onChange={(e) => setChannelName(e.target.value)}
                  placeholder="e.g. RS Gamerz"
                  required
                  maxLength={200}
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ch-subs">Subscribers</Label>
                <Input
                  id="ch-subs"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={subscriberCount}
                  onChange={(e) => setSubscriberCount(e.target.value)}
                  placeholder="e.g. 12500"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ch-logo">Logo URL</Label>
                <Input
                  id="ch-logo"
                  type="url"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="https://..."
                  required
                  maxLength={1000}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ch-url">Channel URL</Label>
                <Input
                  id="ch-url"
                  type="url"
                  value={channelUrl}
                  onChange={(e) => setChannelUrl(e.target.value)}
                  placeholder="https://youtube.com/@channelname"
                  required
                  maxLength={1000}
                />
              </div>
              <GradientPicker value={gradient} onChange={setGradient} />
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep("password")}
                  disabled={busy}
                >
                  Back
                </Button>
                <Button type="submit" disabled={busy} className="flex-1">
                  {busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                  Add Channel
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default WorkedWithSection;

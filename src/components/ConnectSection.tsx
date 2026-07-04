import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, MessageCircle, Send, Loader2, X, Check, ShieldAlert, Zap } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const EMAIL = "officialframezero@gmail.com";
const DISCORD = "rsgamerz075";

const SERVICES = [
  "Channel Manager",
  "Thumbnail Designing",
  "Animations",
  "Video Editing",
  "Script Writing",
  "Rec Management",
  "Replay Renders",
  "Other",
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email").max(255, "Email too long"),
  service: z.enum(SERVICES, { errorMap: () => ({ message: "Please select a service" }) }),
  message: z.string().trim().min(1, "Message is required").max(1000, "Message too long"),
});

const ConnectSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState<{ name: string; email: string; service: string; message: string }>({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      toast({
        title: "Invalid input",
        description: parsed.error.issues[0].message,
        variant: "destructive",
      });
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        "service_rj4xww7",
        "template_hrmaqlb",
        {
          from_name: parsed.data.name,
          from_email: parsed.data.email,
          reply_to: parsed.data.email,
          service: parsed.data.service,
          message: parsed.data.message,
          to_email: EMAIL,
        },
        { publicKey: "3VnpGxd4TuBg2wl1l" },
      );
      toast({
        title: "Message sent",
        description: "Thanks! We'll get back to you soon.",
      });
      setForm({ name: "", email: "", service: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      toast({
        title: "Failed to send",
        description: "Something went wrong. Please try again or email us directly.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="connect" className="relative py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-neon-gold text-glow-gold">
            Connect To Us
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Have a project in mind? Drop us a message — we'll get back to you fast.
          </p>
        </motion.div>

        {/* Comparison cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-premium-grey rounded-2xl p-6 md:p-8 relative"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-500/20 to-gray-700/10 border border-gray-500/20 flex items-center justify-center">
                <ShieldAlert size={22} className="text-gray-400" />
              </div>
              <h3 className="font-display text-xl font-bold text-gray-300 tracking-wide">
                Other agency
              </h3>
            </div>
            <ul className="space-y-3 relative z-10">
              {["Late response", "Late delivery", "low quality work", "no revisions", "high charges"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-400 text-sm md:text-base py-1.5 px-3 rounded-lg bg-gray-500/5 border border-gray-500/10">
                  <div className="w-6 h-6 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                    <X size={12} className="text-red-400" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card-premium-green rounded-2xl p-6 md:p-8 relative"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-700/10 border border-emerald-500/20 flex items-center justify-center">
                <Zap size={22} className="text-emerald-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-emerald-300 tracking-wide">
                Frame Zero
              </h3>
            </div>
            <ul className="space-y-3 relative z-10">
              {["Faster response", "meet deadline", "High quality work", "Unlimited revisions", "Balanced charges"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-emerald-200 text-sm md:text-base py-1.5 px-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-emerald-400" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 glass rounded-2xl p-8 flex flex-col gap-6"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-neon-gold text-glow-gold mb-1">
                Frame Zero
              </h3>
              <p className="text-sm text-muted-foreground">Contact Details</p>
            </div>

            <a
              href={`mailto:${EMAIL}`}
              className="group flex items-start gap-4 p-4 rounded-xl glass hover:border-primary/40 border border-transparent transition-all duration-300"
            >
              <div className="w-11 h-11 shrink-0 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                <p className="font-medium text-foreground break-all group-hover:text-primary transition-colors">
                  {EMAIL}
                </p>
              </div>
            </a>

            <div className="group flex items-start gap-4 p-4 rounded-xl glass border border-transparent">
              <div className="w-11 h-11 shrink-0 rounded-full bg-secondary/10 border border-secondary/30 flex items-center justify-center text-secondary">
                <MessageCircle size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Discord</p>
                <p className="font-medium text-foreground break-all">{DISCORD}</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass rounded-2xl p-8 flex flex-col gap-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  maxLength={100}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  maxLength={255}
                  required
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="service">Service</Label>
              <Select
                value={form.service}
                onValueChange={(value) => setForm({ ...form, service: value })}
              >
                <SelectTrigger id="service">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your project..."
                rows={6}
                maxLength={1000}
                required
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-primary-foreground font-medium hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {sending ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ConnectSection;

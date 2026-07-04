import { Youtube, Twitter, MessageCircle } from "lucide-react";

const Footer = () => (
  <footer className="relative pt-20 pb-10">
    <div className="section-divider mb-12" />
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <a href="/" className="flex items-center gap-2">
          <img src="https://cdn.corenexis.com/files/c/8335126720.png" alt="Frame Zero" className="h-10 w-auto" />
          <span className="font-display text-lg font-bold tracking-wider text-neon-gold text-glow-gold">Frame Zero</span>
        </a>

        <div className="flex gap-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-foreground transition-colors duration-300">Terms</a>
          <a href="#" className="hover:text-foreground transition-colors duration-300">Support</a>
        </div>

        <div className="flex items-center gap-3">
          {[Youtube, Twitter, MessageCircle].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-10 h-10 rounded-full glass border-glow flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-10">
        © 2026 Frame Zero. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;

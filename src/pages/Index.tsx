import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import MouseTrail from "@/components/MouseTrail";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TeamRSSection from "@/components/TeamRSSection";
import ToolsSection from "@/components/ToolsSection";
import ServicesSection from "@/components/ServicesSection";
import ExclusiveServiceSection from "@/components/ExclusiveServiceSection";
import FeaturesSection from "@/components/FeaturesSection";
import PaymentPolicySection from "@/components/PaymentPolicySection";
import WorkedWithSection from "@/components/WorkedWithSection";
import ConnectSection from "@/components/ConnectSection";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";
import IntroSplash from "@/components/IntroSplash";
import DiscordPromo from "@/components/DiscordPromo";
import { supabase } from "@/integrations/supabase/client";

const SECTIONS: Record<string, React.ComponentType> = {
  hero: HeroSection,
  about: AboutSection,
  teamrs: TeamRSSection,
  tools: ToolsSection,
  services: ServicesSection,
  exclusive: ExclusiveServiceSection,
  features: FeaturesSection,
  reviews: ReviewsSection,
  payment: PaymentPolicySection,
  worked: WorkedWithSection,
  connect: ConnectSection,
};

const Index = () => {
  const [order, setOrder] = useState<string[] | null>(null);

  useEffect(() => {
    supabase
      .from("section_visibility")
      .select("section_key, visible, sort_order")
      .order("sort_order")
      .then(({ data }) => {
        const keys = (data ?? []).filter((s) => s.visible).map((s) => s.section_key);
        setOrder(keys.length ? keys : Object.keys(SECTIONS));
      });
  }, []);

  const keys = order ?? Object.keys(SECTIONS);

  return (
    <div className="bg-gradient-dark min-h-screen">
      <IntroSplash />
      <DiscordPromo />
      <MouseTrail />
      <Navbar />
      {keys.map((k) => {
        const Section = SECTIONS[k];
        return Section ? <Section key={k} /> : null;
      })}
      <Footer />
    </div>
  );
};

export default Index;

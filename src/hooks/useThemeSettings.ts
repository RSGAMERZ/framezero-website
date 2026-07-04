import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export const useThemeSettings = () => {
  useEffect(() => {
    const apply = (t: any) => {
      if (!t) return;
      const root = document.documentElement;
      root.style.setProperty("--primary", t.primary_color);
      root.style.setProperty("--secondary", t.secondary_color);
      root.style.setProperty("--accent", t.accent_color);
      root.style.setProperty("--background", t.background_color);
      root.style.setProperty("--foreground", t.foreground_color);
    };

    supabase
      .from("theme_settings")
      .select("*")
      .limit(1)
      .maybeSingle()
      .then(({ data }) => apply(data));

    const channel = supabase
      .channel("theme-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "theme_settings" },
        (payload) => apply(payload.new),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
};

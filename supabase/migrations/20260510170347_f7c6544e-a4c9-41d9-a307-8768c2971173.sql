
-- =========================================================
-- Helper trigger function for updated_at (already may exist; create if missing)
-- =========================================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- =========================================================
-- PROFILES
-- =========================================================
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  display_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = user_id);

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Auto-create profile + first user becomes admin
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  is_first_user BOOLEAN;
BEGIN
  INSERT INTO public.profiles (user_id, email, display_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));

  SELECT NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') INTO is_first_user;
  IF is_first_user THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin');
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user');
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =========================================================
-- HERO
-- =========================================================
CREATE TABLE public.hero_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL DEFAULT 'TEAM RS',
  subtitle TEXT NOT NULL DEFAULT 'Premium YouTube channel management',
  cta_text TEXT NOT NULL DEFAULT 'Get Started',
  cta_link TEXT NOT NULL DEFAULT '#services',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.hero_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Hero readable by everyone" ON public.hero_content FOR SELECT USING (true);
CREATE POLICY "Admins manage hero" ON public.hero_content FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_hero_updated_at BEFORE UPDATE ON public.hero_content
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.hero_content DEFAULT VALUES;

-- =========================================================
-- ABOUT
-- =========================================================
CREATE TABLE public.about_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL DEFAULT 'About RS',
  body TEXT NOT NULL DEFAULT 'Founder of Team RS.',
  image_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.about_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "About readable by everyone" ON public.about_content FOR SELECT USING (true);
CREATE POLICY "Admins manage about" ON public.about_content FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_about_updated_at BEFORE UPDATE ON public.about_content
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.about_content DEFAULT VALUES;

-- =========================================================
-- SERVICES
-- =========================================================
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'Sparkles',
  portfolio_link TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Services readable by everyone" ON public.services FOR SELECT USING (true);
CREATE POLICY "Admins manage services" ON public.services FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_services_updated_at BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.services (name, icon, portfolio_link, sort_order) VALUES
  ('Thumbnail Designing','Palette','/portfolio/thumbnails',0),
  ('Animations','Sparkles',null,1),
  ('Video Editing','Film',null,2),
  ('Script Writing','PenTool',null,3),
  ('Rec Management','Settings',null,4),
  ('SEO Writing','Search',null,5),
  ('Replay Renders','Film',null,6),
  ('Unique Video Ideas','Camera',null,7);

-- =========================================================
-- TOOLS
-- =========================================================
CREATE TABLE public.tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Tools readable by everyone" ON public.tools FOR SELECT USING (true);
CREATE POLICY "Admins manage tools" ON public.tools FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_tools_updated_at BEFORE UPDATE ON public.tools
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.tools (name, logo_url, sort_order) VALUES
  ('Premiere Pro','https://img.icons8.com/color/512/adobe-premiere-pro.png',0),
  ('After Effects','https://img.icons8.com/color/512/adobe-after-effects.png',1),
  ('Blender','https://img.icons8.com/color/512/blender-3d.png',2),
  ('Photoshop','https://img.icons8.com/color/512/adobe-photoshop.png',3),
  ('DaVinci Resolve','https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/DaVinci_Resolve_17_logo.svg/512px-DaVinci_Resolve_17_logo.svg.png',4);

-- =========================================================
-- FEATURES
-- =========================================================
CREATE TABLE public.features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT NOT NULL DEFAULT 'Sparkles',
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  detail TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.features ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Features readable by everyone" ON public.features FOR SELECT USING (true);
CREATE POLICY "Admins manage features" ON public.features FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_features_updated_at BEFORE UPDATE ON public.features
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.features (icon, title, description, detail, sort_order) VALUES
  ('Upload','Upload Manager','Easily upload and schedule videos.','Drag-and-drop uploads, bulk scheduling, thumbnail generation, and automatic metadata optimization for maximum reach.',0),
  ('BarChart3','Analytics Dashboard','View real-time stats and growth trends.','Track views, watch time, subscriber growth, audience demographics, and traffic sources with beautiful interactive charts.',1),
  ('DollarSign','Monetization Tools','Track revenue and optimize earnings.','Monitor ad revenue, sponsorship deals, Super Chats, and memberships. Get AI-powered suggestions to boost your income.',2),
  ('Users','Community Manager','Engage with subscribers and comments.','Respond to comments, manage community posts, run polls, and analyze audience sentiment all from one place.',3);

-- =========================================================
-- PAYMENT POLICIES
-- =========================================================
CREATE TABLE public.payment_policies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  icon TEXT NOT NULL DEFAULT 'Shield',
  text TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.payment_policies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Payment policies readable by everyone" ON public.payment_policies FOR SELECT USING (true);
CREATE POLICY "Admins manage payment policies" ON public.payment_policies FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_payment_policies_updated_at BEFORE UPDATE ON public.payment_policies
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.payment_policies (icon, text, sort_order) VALUES
  ('Shield','Security fee of ₹250 is required for unmonetized channels.',0),
  ('Wallet','We accept payment through UPI, PhonePe, and Google Pay.',1),
  ('MessageCircle','Contact us to know more about payment-related queries.',2);

-- =========================================================
-- THEME SETTINGS
-- =========================================================
CREATE TABLE public.theme_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  primary_color TEXT NOT NULL DEFAULT '220 60% 50%',
  secondary_color TEXT NOT NULL DEFAULT '270 60% 55%',
  accent_color TEXT NOT NULL DEFAULT '185 70% 50%',
  background_color TEXT NOT NULL DEFAULT '222 47% 6%',
  foreground_color TEXT NOT NULL DEFAULT '210 40% 98%',
  heading_font TEXT NOT NULL DEFAULT 'Orbitron',
  body_font TEXT NOT NULL DEFAULT 'Inter',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.theme_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Theme readable by everyone" ON public.theme_settings FOR SELECT USING (true);
CREATE POLICY "Admins manage theme" ON public.theme_settings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_theme_updated_at BEFORE UPDATE ON public.theme_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.theme_settings DEFAULT VALUES;

-- =========================================================
-- SECTION VISIBILITY / ORDER
-- =========================================================
CREATE TABLE public.section_visibility (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL,
  visible BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.section_visibility ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Section visibility readable by everyone" ON public.section_visibility FOR SELECT USING (true);
CREATE POLICY "Admins manage section visibility" ON public.section_visibility FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER update_section_visibility_updated_at BEFORE UPDATE ON public.section_visibility
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.section_visibility (section_key, label, sort_order) VALUES
  ('hero','Hero',0),
  ('about','About',1),
  ('teamrs','Team RS',2),
  ('tools','Tools',3),
  ('services','Services',4),
  ('features','Features',5),
  ('payment','Payment Policy',6),
  ('worked','Worked With',7),
  ('connect','Connect',8);

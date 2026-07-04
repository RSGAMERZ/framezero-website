CREATE TABLE public.admin_emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.admin_emails ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin emails readable by everyone" ON public.admin_emails FOR SELECT USING (true);
CREATE POLICY "Public can manage admin emails" ON public.admin_emails FOR ALL USING (true) WITH CHECK (true);
INSERT INTO public.admin_emails (email) VALUES ('rsmeowgaming@gmail.com') ON CONFLICT DO NOTHING;
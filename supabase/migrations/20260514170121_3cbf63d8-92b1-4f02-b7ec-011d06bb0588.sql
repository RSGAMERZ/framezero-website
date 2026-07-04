
-- Drop old admin-only management policies and replace with public ALL policies
DO $$
DECLARE
  t text;
BEGIN
  FOR t IN SELECT unnest(ARRAY[
    'hero_content','about_content','services','tools','features',
    'payment_policies','theme_settings','section_visibility'
  ]) LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Admins manage %s" ON public.%I', t, t);
    EXECUTE format('DROP POLICY IF EXISTS "Admins manage hero" ON public.%I', t);
    EXECUTE format('DROP POLICY IF EXISTS "Admins manage about" ON public.%I', t);
    EXECUTE format('DROP POLICY IF EXISTS "Admins manage theme" ON public.%I', t);
    EXECUTE format('DROP POLICY IF EXISTS "Admins manage section visibility" ON public.%I', t);
    EXECUTE format('DROP POLICY IF EXISTS "Admins manage payment policies" ON public.%I', t);
  END LOOP;
END $$;

CREATE POLICY "Public can manage hero" ON public.hero_content FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public can manage about" ON public.about_content FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public can manage services" ON public.services FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public can manage tools" ON public.tools FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public can manage features" ON public.features FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public can manage payment policies" ON public.payment_policies FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public can manage theme" ON public.theme_settings FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Public can manage section visibility" ON public.section_visibility FOR ALL USING (true) WITH CHECK (true);

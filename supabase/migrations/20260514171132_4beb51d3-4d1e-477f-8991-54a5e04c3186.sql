CREATE TABLE public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_name text NOT NULL DEFAULT 'Creator',
  rating int NOT NULL DEFAULT 5,
  review text NOT NULL DEFAULT '',
  channel_url text,
  channel_logo_url text,
  channel_name text,
  sort_order int NOT NULL DEFAULT 0,
  visible boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Reviews readable by everyone" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Public can manage reviews" ON public.reviews FOR ALL USING (true) WITH CHECK (true);

CREATE TRIGGER update_reviews_updated_at
BEFORE UPDATE ON public.reviews
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.section_visibility (section_key, label, visible, sort_order)
VALUES ('reviews', 'Reviews', true, COALESCE((SELECT MAX(sort_order)+1 FROM public.section_visibility), 0));
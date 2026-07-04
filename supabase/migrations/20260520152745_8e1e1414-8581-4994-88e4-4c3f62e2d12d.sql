CREATE TABLE public.portfolio_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'video',
  url TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  made_by TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Portfolio readable by everyone" ON public.portfolio_items FOR SELECT USING (true);
CREATE POLICY "Public can manage portfolio" ON public.portfolio_items FOR ALL USING (true) WITH CHECK (true);
CREATE TRIGGER update_portfolio_items_updated_at BEFORE UPDATE ON public.portfolio_items FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE INDEX idx_portfolio_items_slug ON public.portfolio_items(slug);

UPDATE public.services SET portfolio_link = '/portfolio/editing' WHERE name = 'Video Editing';
UPDATE public.services SET portfolio_link = '/portfolio/animations' WHERE name = 'Animations';
ALTER TABLE public.channels ADD COLUMN IF NOT EXISTS gradient text DEFAULT 'gold';
ALTER TABLE public.reviews ADD COLUMN IF NOT EXISTS gradient text DEFAULT 'blue';
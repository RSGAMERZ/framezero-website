UPDATE public.section_visibility SET sort_order = sort_order + 1 WHERE sort_order >= 5;
INSERT INTO public.section_visibility (section_key, label, visible, sort_order) VALUES ('exclusive', 'Exclusive Service', true, 5)
ON CONFLICT (section_key) DO UPDATE SET sort_order = 5, visible = true;
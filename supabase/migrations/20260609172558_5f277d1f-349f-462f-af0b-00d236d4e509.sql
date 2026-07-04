CREATE POLICY "Anyone can read portfolio objects" ON storage.objects FOR SELECT USING (bucket_id = 'portfolio');
CREATE POLICY "Anyone can upload portfolio objects" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'portfolio');
CREATE POLICY "Anyone can delete portfolio objects" ON storage.objects FOR DELETE USING (bucket_id = 'portfolio');
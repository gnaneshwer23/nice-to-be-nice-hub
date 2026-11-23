DROP POLICY "Visitors can send contact messages" ON public.contact_submissions;
CREATE POLICY "Visitors can send contact messages" ON public.contact_submissions FOR INSERT TO anon, authenticated
WITH CHECK (char_length(first_name) BETWEEN 1 AND 60 AND char_length(last_name) BETWEEN 1 AND 60 AND char_length(message) <= 2000 AND email = lower(email) AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');
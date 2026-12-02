CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL DEFAULT '',
  topic text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contact_submissions_name_length CHECK (char_length(btrim(name)) BETWEEN 1 AND 100),
  CONSTRAINT contact_submissions_email_format CHECK (char_length(email) BETWEEN 3 AND 254 AND email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'),
  CONSTRAINT contact_submissions_company_length CHECK (char_length(company) <= 120),
  CONSTRAINT contact_submissions_topic_allowed CHECK (topic IN ('Mobile app', 'Website or web app', 'Automation', 'Integration', 'AI', 'Not sure yet')),
  CONSTRAINT contact_submissions_message_length CHECK (char_length(btrim(message)) BETWEEN 10 AND 2000)
);
GRANT INSERT ON public.contact_submissions TO anon;
GRANT INSERT ON public.contact_submissions TO authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit contact requests"
  ON public.contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
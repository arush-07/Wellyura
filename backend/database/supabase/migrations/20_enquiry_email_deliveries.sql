BEGIN;

CREATE TABLE IF NOT EXISTS public.enquiry_email_deliveries (
  request_id uuid PRIMARY KEY
    REFERENCES public.personalised_housing_requests(id)
    ON DELETE CASCADE,
  resend_email_id text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.enquiry_email_deliveries
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.enquiry_email_deliveries
FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT
ON TABLE public.enquiry_email_deliveries
TO service_role;

COMMIT;

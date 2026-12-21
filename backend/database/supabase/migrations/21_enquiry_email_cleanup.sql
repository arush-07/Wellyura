-- Wellyura enquiry email rate-limit cleanup.
-- Requires the existing Supabase Cron integration.

BEGIN;

CREATE INDEX IF NOT EXISTS
enquiry_email_rate_limits_window_start_idx
ON public.enquiry_email_rate_limits (window_start);

-- Remove an existing copy of this cleanup schedule.
SELECT cron.unschedule(jobid)
FROM cron.job
WHERE jobname = 'wellyura-enquiry-rate-limit-cleanup';

-- Run daily at 03:00 UTC / 08:30 IST.
SELECT cron.schedule(
  'wellyura-enquiry-rate-limit-cleanup',
  '0 3 * * *',
  $cron$
    DELETE FROM public.enquiry_email_rate_limits
    WHERE window_start < now() - interval '24 hours';
  $cron$
);

COMMIT;

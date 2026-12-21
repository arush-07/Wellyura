BEGIN;

CREATE TABLE IF NOT EXISTS public.enquiry_email_rate_limits (
  scope text NOT NULL,
  identifier text NOT NULL,
  window_start timestamptz NOT NULL,
  attempts integer NOT NULL DEFAULT 1,
  PRIMARY KEY (scope, identifier, window_start)
);

ALTER TABLE public.enquiry_email_rate_limits
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.enquiry_email_rate_limits
FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLE public.enquiry_email_rate_limits
TO service_role;

CREATE OR REPLACE FUNCTION public.consume_enquiry_email_limit(
  p_scope text,
  p_identifier text
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_limit integer;
  v_seconds integer;
  v_window timestamptz;
  v_attempts integer;
BEGIN
  CASE p_scope
    WHEN 'contact_email' THEN
      v_limit := 3;
      v_seconds := 900;
    WHEN 'contact_global' THEN
      v_limit := 30;
      v_seconds := 900;
    WHEN 'housing_user' THEN
      v_limit := 5;
      v_seconds := 3600;
    ELSE
      RETURN false;
  END CASE;

  IF p_identifier IS NULL
     OR length(p_identifier) NOT BETWEEN 1 AND 128 THEN
    RETURN false;
  END IF;

  v_window := to_timestamp(
    floor(extract(epoch FROM now()) / v_seconds)
    * v_seconds
  );

  INSERT INTO public.enquiry_email_rate_limits AS limits
    (scope, identifier, window_start, attempts)
  VALUES
    (p_scope, p_identifier, v_window, 1)
  ON CONFLICT (scope, identifier, window_start)
  DO UPDATE SET attempts = limits.attempts + 1
  WHERE limits.attempts < v_limit
  RETURNING attempts INTO v_attempts;

  RETURN v_attempts IS NOT NULL
    AND v_attempts <= v_limit;
END;
$$;

REVOKE ALL ON FUNCTION
public.consume_enquiry_email_limit(text, text)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION
public.consume_enquiry_email_limit(text, text)
TO service_role;

COMMIT;

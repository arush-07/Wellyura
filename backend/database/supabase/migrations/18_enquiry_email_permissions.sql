-- Allow the enquiry email Edge Function to read
-- saved personalised accommodation requests.

GRANT SELECT ON TABLE public.personalised_housing_requests
TO service_role;

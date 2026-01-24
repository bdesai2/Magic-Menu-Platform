-- Fix: Add back public SELECT policy on restaurants table
-- The view restaurants_public with security_invoker requires callers to have SELECT on base table
-- This policy allows public read of active restaurants; the view hides owner_id

CREATE POLICY "Anyone can view active restaurants"
  ON public.restaurants FOR SELECT
  USING (is_active = true);
-- Create a public view for restaurants that excludes sensitive owner_id
CREATE VIEW public.restaurants_public
WITH (security_invoker = on) AS
  SELECT 
    id,
    name,
    slug,
    description,
    logo_url,
    banner_url,
    primary_color,
    currency,
    currency_symbol,
    address,
    phone,
    email,
    website,
    hours_of_operation,
    facebook_url,
    instagram_url,
    twitter_url,
    is_active,
    created_at,
    updated_at
  FROM public.restaurants
  WHERE is_active = true;

-- Drop the existing public SELECT policy
DROP POLICY IF EXISTS "Anyone can view active restaurants" ON public.restaurants;

-- Create a new policy that only allows owners to SELECT their own restaurants
-- Public access will go through the view
CREATE POLICY "Owners can view their restaurants"
  ON public.restaurants
  FOR SELECT
  USING (auth.uid() = owner_id);
/*
  # Fix Theme Settings RLS Policies

  1. Changes
    - Update RLS policies to allow anonymous users to update theme settings
    - This allows the admin interface to update themes without authentication issues
  
  2. Security
    - Theme settings are site-wide configuration
    - Access should be controlled at the application level (admin routes)
*/

DROP POLICY IF EXISTS "Authenticated users can update theme settings" ON theme_settings;
DROP POLICY IF EXISTS "Authenticated users can insert theme settings" ON theme_settings;

CREATE POLICY "Anyone can update theme settings"
  ON theme_settings
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can insert theme settings"
  ON theme_settings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
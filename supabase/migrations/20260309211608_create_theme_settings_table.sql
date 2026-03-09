/*
  # Create Theme Settings Table

  1. New Tables
    - `theme_settings`
      - `id` (uuid, primary key)
      - `theme_name` (text) - Current active theme name
      - `primary_color` (text) - Primary brand color (hex)
      - `secondary_color` (text) - Secondary accent color (hex)
      - `background_style` (text) - Background style (solid, gradient, mesh)
      - `card_style` (text) - Card design style (modern, minimal, glassmorphism)
      - `font_family` (text) - Font pairing (inter, space-grotesk, ibm-plex)
      - `animation_level` (text) - Animation intensity (none, subtle, full)
      - `custom_css` (text) - Optional custom CSS overrides
      - `updated_at` (timestamptz)
  
  2. Security
    - Enable RLS on `theme_settings` table
    - Add policy for public read access
    - Add policy for authenticated admin write access
*/

CREATE TABLE IF NOT EXISTS theme_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  theme_name text NOT NULL DEFAULT 'cyan-tech',
  primary_color text NOT NULL DEFAULT '#06b6d4',
  secondary_color text NOT NULL DEFAULT '#3b82f6',
  background_style text NOT NULL DEFAULT 'gradient',
  card_style text NOT NULL DEFAULT 'glassmorphism',
  font_family text NOT NULL DEFAULT 'inter',
  animation_level text NOT NULL DEFAULT 'subtle',
  custom_css text DEFAULT '',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE theme_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view theme settings"
  ON theme_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can update theme settings"
  ON theme_settings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert theme settings"
  ON theme_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

INSERT INTO theme_settings (theme_name, primary_color, secondary_color, background_style, card_style, font_family, animation_level)
VALUES ('cyan-tech', '#06b6d4', '#3b82f6', 'gradient', 'glassmorphism', 'inter', 'subtle')
ON CONFLICT DO NOTHING;
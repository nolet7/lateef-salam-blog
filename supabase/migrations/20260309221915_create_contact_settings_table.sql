/*
  # Create contact settings table

  1. New Tables
    - `contact_settings`
      - `id` (uuid, primary key)
      - `email` (text) - Contact email address
      - `phone` (text) - Phone number (optional)
      - `response_time` (text) - Expected response time
      - `availability` (text) - Availability information
      - `linkedin_url` (text) - LinkedIn profile URL
      - `github_url` (text) - GitHub profile URL
      - `twitter_url` (text) - Twitter profile URL (optional)
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `contact_settings` table
    - Add policy for anyone to read contact settings (public)
    - Add policy for authenticated users to update contact settings

  3. Initial Data
    - Insert default contact settings
*/

CREATE TABLE IF NOT EXISTS contact_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL DEFAULT 'nolet7@gmail.com',
  phone text DEFAULT '',
  response_time text DEFAULT 'Usually within 24-48 hours',
  availability text DEFAULT 'Open to collaboration and consulting opportunities',
  linkedin_url text DEFAULT 'https://linkedin.com',
  github_url text DEFAULT 'https://github.com',
  twitter_url text DEFAULT '',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE contact_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view contact settings"
  ON contact_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can update contact settings"
  ON contact_settings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM contact_settings LIMIT 1) THEN
    INSERT INTO contact_settings (email, response_time, availability, linkedin_url, github_url)
    VALUES (
      'nolet7@gmail.com',
      'Usually within 24-48 hours',
      'Open to collaboration and consulting opportunities',
      'https://linkedin.com',
      'https://github.com'
    );
  END IF;
END $$;

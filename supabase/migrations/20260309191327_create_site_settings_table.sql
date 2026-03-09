/*
  # Create site settings table for editable content

  1. New Tables
    - `site_settings`
      - `id` (uuid, primary key) - Unique identifier
      - `key` (text, unique) - Setting key (e.g., 'homepage_title', 'about_content')
      - `value` (text) - Setting value (JSON or plain text)
      - `updated_at` (timestamptz) - Last update timestamp
      - `updated_by` (uuid) - User who last updated the setting
  
  2. Security
    - Enable RLS on `site_settings` table
    - Add policy for public read access
    - Add policy for authenticated users to update settings
  
  3. Initial Data
    - Insert default homepage content
    - Insert default about page content
*/

CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL,
  updated_at timestamptz DEFAULT now(),
  updated_by uuid REFERENCES auth.users(id)
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read site settings"
  ON site_settings
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can update site settings"
  ON site_settings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert site settings"
  ON site_settings
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

INSERT INTO site_settings (key, value) VALUES
  ('homepage_title', 'Lateef Salam'),
  ('homepage_subtitle', 'Senior SRE & Platform Engineer'),
  ('homepage_description', 'Building resilient infrastructure at scale | AZ-104 | AZ-305 | CKA | Terraform | Prometheus'),
  ('homepage_bio', 'I design and operate enterprise-grade cloud infrastructure across Azure and Kubernetes. I write about Platform Engineering, SRE, GitOps, observability, and multi-cloud architecture.'),
  ('about_title', 'About Me'),
  ('about_content', '{"sections": [{"title": "Who I Am", "content": "I''m a Senior Site Reliability Engineer and Platform Engineer specializing in building and operating large-scale cloud infrastructure. With expertise in Azure, Kubernetes, and Infrastructure as Code, I help organizations build resilient, scalable, and cost-effective platforms."}, {"title": "What I Do", "content": "My work focuses on platform engineering, observability, GitOps workflows, and multi-cloud architecture. I''m passionate about automation, reliability engineering, and building developer-friendly platforms that enable teams to ship faster and more reliably."}, {"title": "Certifications & Skills", "content": "I hold Azure certifications (AZ-104, AZ-305) and CKA (Certified Kubernetes Administrator). My technology stack includes Terraform, Prometheus, Kubernetes, Azure, and various GitOps and observability tools."}]}'),
  ('projects_intro', 'Here are some of the projects and initiatives I''ve worked on.')
ON CONFLICT (key) DO NOTHING;
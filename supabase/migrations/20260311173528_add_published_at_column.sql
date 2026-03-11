/*
  # Add published_at column to blog_posts table

  1. Changes
    - Add `published_at` column to `blog_posts` table
      - Type: timestamptz (timestamp with time zone)
      - Default: now() for existing rows
      - Allows admins to set custom publication dates
    
  2. Data Migration
    - Populate existing rows with their `created_at` value as the initial `published_at`
    
  3. Notes
    - This column will be used for displaying and sorting posts by publication date
    - Admins can edit this date to schedule posts or backdate content
*/

-- Add published_at column with default value
ALTER TABLE blog_posts 
ADD COLUMN IF NOT EXISTS published_at timestamptz DEFAULT now();

-- Update existing rows to use their created_at as published_at
UPDATE blog_posts 
SET published_at = created_at 
WHERE published_at IS NULL OR published_at = now();

-- Remove the default so future inserts require explicit value
ALTER TABLE blog_posts 
ALTER COLUMN published_at DROP DEFAULT;
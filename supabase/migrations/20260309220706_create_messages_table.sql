/*
  # Create messages table for contact form

  1. New Tables
    - `messages`
      - `id` (uuid, primary key)
      - `name` (text) - Name of the person sending the message
      - `email` (text) - Email address for response
      - `subject` (text) - Message subject
      - `message` (text) - Message content
      - `status` (text) - Status: 'new', 'read', 'replied'
      - `created_at` (timestamptz) - When the message was sent
      - `updated_at` (timestamptz) - When the status was last updated

  2. Security
    - Enable RLS on `messages` table
    - Add policy for anyone to insert messages (public contact form)
    - Add policy for authenticated admin users to read all messages
    - Add policy for authenticated admin users to update message status
*/

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a message"
  ON messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all messages"
  ON messages
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update message status"
  ON messages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS messages_created_at_idx ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS messages_status_idx ON messages(status);

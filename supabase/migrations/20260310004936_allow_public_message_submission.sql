/*
  # Allow Public Message Submission

  ## Issue
  Anonymous users cannot submit messages through the contact form due to RLS policy issues.
  
  ## Changes
  1. Drop and recreate INSERT policy with proper configuration
  2. Ensure anon role can insert without authentication

  ## Security
  - Only INSERT is affected - no data exposure risk
  - SELECT and UPDATE remain restricted to authenticated users
  - Contact form submissions are inherently public operations
*/

-- Drop existing INSERT policy
DROP POLICY IF EXISTS "Anyone can submit a message" ON messages;

-- Create new INSERT policy that explicitly allows anon role
CREATE POLICY "Enable insert for anon users"
  ON messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

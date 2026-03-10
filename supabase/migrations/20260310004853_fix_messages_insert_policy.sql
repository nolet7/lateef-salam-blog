/*
  # Fix Messages Insert Policy

  ## Issue
  The "Anyone can submit a message" policy is not allowing anonymous users to insert messages.
  
  ## Changes
  1. Drop and recreate the INSERT policy for messages table
  2. Ensure the policy explicitly allows both anon and authenticated roles
  3. Remove the WITH CHECK condition to allow all inserts

  ## Security
  - Public contact form submissions remain allowed
  - Only INSERT operations are affected
  - SELECT and UPDATE policies remain restricted
*/

-- Drop the existing INSERT policy
DROP POLICY IF EXISTS "Anyone can submit a message" ON messages;

-- Recreate the INSERT policy without restrictions
CREATE POLICY "Anyone can submit a message"
  ON messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

/*
# Create pharmacy contact messages

1. New Tables
- `contact_messages`
- `id` (uuid, primary key): unique identifier for each visitor message.
- `name` (text): visitor name, limited to 120 characters.
- `email` (text): visitor email address, limited to 254 characters.
- `phone` (text): optional visitor phone number, limited to 40 characters.
- `message` (text): visitor request, limited to 2000 characters.
- `created_at` (timestamptz): creation time for the message.

2. Security
- Enable row level security on `contact_messages`.
- Grant INSERT only to anonymous and authenticated visitors because the public website only submits new messages.
- Add separate CRUD policies. New messages can be inserted after database length checks; existing messages cannot be read, changed, or deleted through the public client.

3. Important Notes
- This is a single-tenant public pharmacy site without sign-in.
- No visitor account, administrative view, or public message listing is created.
*/

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 40),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit contact messages" ON public.contact_messages;
CREATE POLICY "Public can submit contact messages"
ON public.contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Public cannot read contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot read contact messages"
ON public.contact_messages FOR SELECT
TO anon, authenticated
USING (false);

DROP POLICY IF EXISTS "Public cannot update contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot update contact messages"
ON public.contact_messages FOR UPDATE
TO anon, authenticated
USING (false)
WITH CHECK (false);

DROP POLICY IF EXISTS "Public cannot delete contact messages" ON public.contact_messages;
CREATE POLICY "Public cannot delete contact messages"
ON public.contact_messages FOR DELETE
TO anon, authenticated
USING (false);
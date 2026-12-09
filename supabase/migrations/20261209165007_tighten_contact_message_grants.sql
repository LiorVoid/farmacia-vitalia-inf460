/*
# Tighten contact message privileges

1. Modified Tables
- `contact_messages`: retain public INSERT access for the contact form and remove public SELECT, UPDATE, and DELETE privileges.

2. Security
- Anonymous and authenticated website visitors can submit a new message.
- Anonymous and authenticated website visitors cannot read, edit, or delete submitted messages through the Data API.
- Row-level policies remain deny-by-default for reading, editing, and deleting.

3. Important Notes
- This is a follow-up hardening migration for the pharmacy contact form.
- No data is removed or changed.
*/

REVOKE SELECT, UPDATE, DELETE ON public.contact_messages FROM anon, authenticated;
GRANT INSERT ON public.contact_messages TO anon, authenticated;
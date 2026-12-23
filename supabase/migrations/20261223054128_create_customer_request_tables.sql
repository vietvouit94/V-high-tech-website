/*
# Create customer request tables with staff-only management

1. New tables
- `repair_requests`: stores Apple repair booking submissions from customers.
  - Customer fields: name, phone, email, device type, device model, issue, preferred date/time, notes.
  - Staff fields: status, internal notes, assigned staff member.
  - Timestamps: created_at and updated_at.
- `quote_requests`: stores education technology quotation requests from organizations.
  - Contact fields: name, organization, phone, email, organization type.
  - Request fields: equipment category, quantity, installation area, message.
  - Staff fields: status, internal notes, assigned staff member.
  - Timestamps: created_at and updated_at.

2. Staff authorization
- Adds `is_staff()` and `is_admin()` helpers that read the immutable `role` value from authenticated users' `app_metadata`.
- The expected roles are `staff` and `admin`.
- No public signup or customer account is created by this migration.

3. Security
- Enables Row Level Security on both request tables.
- Anonymous visitors can INSERT only customer-submitted fields.
- Anonymous visitors cannot SELECT, UPDATE, or DELETE any request.
- Authenticated staff can SELECT and update request workflow fields only.
- Delete access is intentionally not granted; requests should be closed or cancelled instead.
- Staff-only policies are enforced in the database, not only in the admin interface.
- Customer data is never exposed to another customer.

4. Integrity and performance
- Adds validation checks for required text lengths, quantity bounds, and allowed workflow statuses.
- Adds indexes for status/date filtering and phone search.
- Adds an update timestamp trigger without allowing clients to forge `updated_at`.

5. Important notes
- This migration creates no sample rows and does not create passwords or staff accounts.
- Staff accounts must later be provisioned through Supabase Auth with `app_metadata.role` set to `staff` or `admin`.
*/

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_metadata' ->> 'role') IN ('staff', 'admin'),
    false
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin',
    false
  );
$$;

CREATE OR REPLACE FUNCTION public.set_request_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TABLE IF NOT EXISTS public.repair_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(btrim(full_name)) BETWEEN 2 AND 120),
  phone text NOT NULL CHECK (char_length(btrim(phone)) BETWEEN 8 AND 20),
  email text CHECK (email IS NULL OR char_length(btrim(email)) BETWEEN 3 AND 254),
  device_type text NOT NULL CHECK (char_length(btrim(device_type)) BETWEEN 2 AND 80),
  device_model text CHECK (device_model IS NULL OR char_length(btrim(device_model)) <= 120),
  issue_description text NOT NULL CHECK (char_length(btrim(issue_description)) BETWEEN 5 AND 2000),
  preferred_date date,
  preferred_time_slot text CHECK (preferred_time_slot IS NULL OR char_length(btrim(preferred_time_slot)) <= 80),
  customer_notes text CHECK (customer_notes IS NULL OR char_length(customer_notes) <= 2000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'completed', 'cancelled')),
  internal_notes text,
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(btrim(full_name)) BETWEEN 2 AND 120),
  organization_name text NOT NULL CHECK (char_length(btrim(organization_name)) BETWEEN 2 AND 200),
  phone text NOT NULL CHECK (char_length(btrim(phone)) BETWEEN 8 AND 20),
  email text CHECK (email IS NULL OR char_length(btrim(email)) BETWEEN 3 AND 254),
  organization_type text CHECK (organization_type IS NULL OR char_length(btrim(organization_type)) <= 120),
  equipment_category text NOT NULL CHECK (char_length(btrim(equipment_category)) BETWEEN 2 AND 160),
  quantity integer CHECK (quantity IS NULL OR quantity BETWEEN 1 AND 100000),
  installation_area text CHECK (installation_area IS NULL OR char_length(btrim(installation_area)) <= 200),
  message text CHECK (message IS NULL OR char_length(message) <= 3000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'quoted', 'completed', 'cancelled')),
  internal_notes text,
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.repair_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT INSERT (
  full_name,
  phone,
  email,
  device_type,
  device_model,
  issue_description,
  preferred_date,
  preferred_time_slot,
  customer_notes
) ON public.repair_requests TO anon, authenticated;
GRANT SELECT ON public.repair_requests TO authenticated;
GRANT UPDATE (status, internal_notes, assigned_to) ON public.repair_requests TO authenticated;

GRANT INSERT (
  full_name,
  organization_name,
  phone,
  email,
  organization_type,
  equipment_category,
  quantity,
  installation_area,
  message
) ON public.quote_requests TO anon, authenticated;
GRANT SELECT ON public.quote_requests TO authenticated;
GRANT UPDATE (status, internal_notes, assigned_to) ON public.quote_requests TO authenticated;

DROP POLICY IF EXISTS "Public can submit repair requests" ON public.repair_requests;
CREATE POLICY "Public can submit repair requests"
ON public.repair_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND internal_notes IS NULL
  AND assigned_to IS NULL
);

DROP POLICY IF EXISTS "Staff can view repair requests" ON public.repair_requests;
CREATE POLICY "Staff can view repair requests"
ON public.repair_requests FOR SELECT
TO authenticated
USING (public.is_staff());

DROP POLICY IF EXISTS "Staff can update repair requests" ON public.repair_requests;
CREATE POLICY "Staff can update repair requests"
ON public.repair_requests FOR UPDATE
TO authenticated
USING (public.is_staff())
WITH CHECK (public.is_staff());

DROP POLICY IF EXISTS "Repair requests cannot be deleted through the API" ON public.repair_requests;
CREATE POLICY "Repair requests cannot be deleted through the API"
ON public.repair_requests FOR DELETE
TO authenticated
USING (false);

DROP POLICY IF EXISTS "Public can submit quote requests" ON public.quote_requests;
CREATE POLICY "Public can submit quote requests"
ON public.quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND internal_notes IS NULL
  AND assigned_to IS NULL
);

DROP POLICY IF EXISTS "Staff can view quote requests" ON public.quote_requests;
CREATE POLICY "Staff can view quote requests"
ON public.quote_requests FOR SELECT
TO authenticated
USING (public.is_staff());

DROP POLICY IF EXISTS "Staff can update quote requests" ON public.quote_requests;
CREATE POLICY "Staff can update quote requests"
ON public.quote_requests FOR UPDATE
TO authenticated
USING (public.is_staff())
WITH CHECK (public.is_staff());

DROP POLICY IF EXISTS "Quote requests cannot be deleted through the API" ON public.quote_requests;
CREATE POLICY "Quote requests cannot be deleted through the API"
ON public.quote_requests FOR DELETE
TO authenticated
USING (false);

DROP TRIGGER IF EXISTS repair_requests_set_updated_at ON public.repair_requests;
CREATE TRIGGER repair_requests_set_updated_at
BEFORE UPDATE ON public.repair_requests
FOR EACH ROW
EXECUTE FUNCTION public.set_request_updated_at();

DROP TRIGGER IF EXISTS quote_requests_set_updated_at ON public.quote_requests;
CREATE TRIGGER quote_requests_set_updated_at
BEFORE UPDATE ON public.quote_requests
FOR EACH ROW
EXECUTE FUNCTION public.set_request_updated_at();

CREATE INDEX IF NOT EXISTS repair_requests_status_created_idx
ON public.repair_requests (status, created_at DESC);

CREATE INDEX IF NOT EXISTS repair_requests_phone_idx
ON public.repair_requests (phone);

CREATE INDEX IF NOT EXISTS quote_requests_status_created_idx
ON public.quote_requests (status, created_at DESC);

CREATE INDEX IF NOT EXISTS quote_requests_phone_idx
ON public.quote_requests (phone);

REVOKE EXECUTE ON FUNCTION public.is_staff() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_staff() TO authenticated;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

REVOKE EXECUTE ON FUNCTION public.set_request_updated_at() FROM PUBLIC, anon, authenticated;

/*
# Tighten customer request table grants

1. Scope
- Updates only the privileges on `repair_requests` and `quote_requests` created by the previous migration.
- No rows, columns, or table definitions are removed or changed.

2. Security changes
- Revokes default table-level SELECT, INSERT, UPDATE, and DELETE privileges from `anon` and `authenticated`.
- Grants anonymous visitors INSERT only on customer-submitted columns.
- Grants authenticated users SELECT and workflow-field UPDATE only; the existing staff-only RLS policies remain the authorization boundary.
- Keeps DELETE unavailable through the Data API.

3. Important notes
- Customers can submit requests but cannot read any request.
- Authenticated users without `app_metadata.role` equal to `staff` or `admin` still cannot view or update requests because RLS remains enabled.
*/

REVOKE ALL PRIVILEGES ON TABLE public.repair_requests FROM anon, authenticated;
REVOKE ALL PRIVILEGES ON TABLE public.quote_requests FROM anon, authenticated;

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

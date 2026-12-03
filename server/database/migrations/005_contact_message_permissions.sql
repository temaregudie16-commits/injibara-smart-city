-- Add permissions for the citizen contact-message inbox.
INSERT INTO permissions (code, description) VALUES
  ('contacts:read', 'View citizen contact messages'),
  ('contacts:write', 'Update citizen contact message status')
ON CONFLICT (code) DO NOTHING;

-- Give both permissions to SUPER_ADMIN and ADMIN.
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.code IN ('SUPER_ADMIN', 'ADMIN')
  AND p.code IN ('contacts:read', 'contacts:write')
ON CONFLICT DO NOTHING;

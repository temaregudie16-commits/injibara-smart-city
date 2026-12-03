CREATE TABLE IF NOT EXISTS roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code varchar(40) NOT NULL UNIQUE,
  name varchar(100) NOT NULL,
  description text,
  is_system_role boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT roles_code_not_blank CHECK (length(trim(code)) > 0)
);

CREATE TABLE IF NOT EXISTS permissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code varchar(100) NOT NULL UNIQUE,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT permissions_code_not_blank CHECK (length(trim(code)) > 0)
);

CREATE TABLE IF NOT EXISTS role_permissions (
  role_id uuid NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  permission_id uuid NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role_id uuid NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
  department_id uuid REFERENCES departments(id) ON DELETE SET NULL,
  email varchar(254) NOT NULL UNIQUE,
  full_name varchar(160) NOT NULL,
  password_hash text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  last_login_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT users_email_not_blank CHECK (length(trim(email)) > 0),
  CONSTRAINT users_full_name_not_blank CHECK (length(trim(full_name)) > 0),
  CONSTRAINT users_password_hash_not_blank CHECK (length(password_hash) > 0)
);

CREATE INDEX IF NOT EXISTS idx_users_role_active ON users (role_id, is_active);
CREATE INDEX IF NOT EXISTS idx_users_department ON users (department_id);

INSERT INTO roles (code, name, description) VALUES
  ('SUPER_ADMIN', 'Super Administrator', 'Full system access'),
  ('ADMIN', 'Administrator', 'Municipal system administration'),
  ('CITY_MANAGER', 'City Manager', 'City-wide service oversight'),
  ('TRAFFIC_OFFICER', 'Traffic Officer', 'Traffic service operations'),
  ('WASTE_MANAGER', 'Waste Manager', 'Waste service operations'),
  ('ENVIRONMENT_OFFICER', 'Environment Officer', 'Environmental monitoring'),
  ('UTILITY_OFFICER', 'Utility Officer', 'Water and electricity operations'),
  ('CITIZEN', 'Citizen', 'Citizen self-service access')
ON CONFLICT (code) DO NOTHING;

INSERT INTO permissions (code, description) VALUES
  ('dashboard:read', 'View dashboard'),
  ('traffic:read', 'View traffic data'), ('traffic:write', 'Manage traffic data'),
  ('waste:read', 'View waste data'), ('waste:write', 'Manage waste data'),
  ('streetlights:read', 'View streetlight data'), ('streetlights:write', 'Manage streetlights'),
  ('water:read', 'View water data'), ('water:write', 'Manage water data'),
  ('electricity:read', 'View electricity data'), ('electricity:write', 'Manage electricity data'),
  ('environment:read', 'View environment data'), ('environment:write', 'Manage environment data'),
  ('complaints:read', 'View complaints'), ('complaints:write', 'Manage complaints'),
  ('notifications:read', 'View notifications'), ('notifications:write', 'Manage notifications'),
  ('reports:read', 'View reports'),
  ('users:read', 'View user accounts'), ('users:write', 'Manage user accounts'),
  ('devices:read', 'View IoT devices'), ('devices:write', 'Manage IoT devices'),
  ('settings:read', 'View system settings'), ('settings:write', 'Manage system settings')
ON CONFLICT (code) DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.code = 'SUPER_ADMIN'
ON CONFLICT DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.code = 'ADMIN' AND p.code <> 'settings:write'
ON CONFLICT DO NOTHING;

INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE (r.code = 'CITY_MANAGER' AND p.code IN ('dashboard:read', 'traffic:read', 'waste:read', 'streetlights:read', 'water:read', 'electricity:read', 'environment:read', 'complaints:read', 'reports:read', 'devices:read'))
   OR (r.code = 'TRAFFIC_OFFICER' AND p.code IN ('dashboard:read', 'traffic:read', 'traffic:write', 'complaints:read', 'complaints:write'))
   OR (r.code = 'WASTE_MANAGER' AND p.code IN ('dashboard:read', 'waste:read', 'waste:write', 'complaints:read', 'complaints:write'))
   OR (r.code = 'ENVIRONMENT_OFFICER' AND p.code IN ('dashboard:read', 'environment:read', 'environment:write', 'complaints:read', 'complaints:write'))
   OR (r.code = 'UTILITY_OFFICER' AND p.code IN ('dashboard:read', 'water:read', 'water:write', 'electricity:read', 'electricity:write', 'streetlights:read', 'streetlights:write', 'complaints:read', 'complaints:write'))
   OR (r.code = 'CITIZEN' AND p.code IN ('complaints:read', 'complaints:write', 'notifications:read'))
ON CONFLICT DO NOTHING;

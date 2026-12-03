INSERT INTO departments (code, name, description)
VALUES
  ('CITY_ADMIN', 'City Administration', 'Central municipal administration'),
  ('TRAFFIC', 'Traffic Management', 'Road traffic and incident management'),
  ('WASTE', 'Waste Management', 'Waste collection and sanitation services'),
  ('UTILITIES', 'Public Utilities', 'Water and electricity services'),
  ('ENVIRONMENT', 'Environment', 'Environmental monitoring and response')
ON CONFLICT (code) DO NOTHING;

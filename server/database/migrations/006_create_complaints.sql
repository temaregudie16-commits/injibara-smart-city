CREATE TABLE IF NOT EXISTS complaints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  citizen_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  title varchar(160) NOT NULL,
  description text NOT NULL,
  category varchar(80) NOT NULL,
  location varchar(240) NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'SUBMITTED',
  staff_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT complaints_status_valid CHECK (status IN ('SUBMITTED','IN_REVIEW','IN_PROGRESS','RESOLVED','REJECTED')),
  CONSTRAINT complaints_title_not_blank CHECK (length(trim(title)) > 0),
  CONSTRAINT complaints_description_not_blank CHECK (length(trim(description)) > 0),
  CONSTRAINT complaints_category_not_blank CHECK (length(trim(category)) > 0),
  CONSTRAINT complaints_location_not_blank CHECK (length(trim(location)) > 0)
);
CREATE INDEX IF NOT EXISTS idx_complaints_citizen_created ON complaints (citizen_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_complaints_status_created ON complaints (status, created_at DESC);
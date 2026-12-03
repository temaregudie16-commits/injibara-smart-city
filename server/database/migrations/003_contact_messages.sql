CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(120) NOT NULL,
  email varchar(254) NOT NULL,
  subject varchar(160) NOT NULL,
  message text NOT NULL,
  status varchar(20) NOT NULL DEFAULT 'NEW',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contact_messages_status_valid CHECK (status IN ('NEW', 'IN_PROGRESS', 'RESOLVED')),
  CONSTRAINT contact_messages_name_not_blank CHECK (length(trim(name)) > 0),
  CONSTRAINT contact_messages_email_not_blank CHECK (length(trim(email)) > 0),
  CONSTRAINT contact_messages_subject_not_blank CHECK (length(trim(subject)) > 0),
  CONSTRAINT contact_messages_body_not_blank CHECK (length(trim(message)) > 0)
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status_created
  ON contact_messages (status, created_at DESC);

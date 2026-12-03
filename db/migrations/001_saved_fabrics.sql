CREATE TABLE IF NOT EXISTS saved_fabrics (
  user_id TEXT NOT NULL,
  fabric_slug TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, fabric_slug),
  CONSTRAINT saved_fabrics_note_length CHECK (char_length(note) <= 1000)
);

CREATE INDEX IF NOT EXISTS saved_fabrics_user_created_idx
  ON saved_fabrics (user_id, created_at DESC);

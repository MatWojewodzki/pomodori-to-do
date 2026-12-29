ALTER TABLE settings
ADD COLUMN timer_skipping_enabled INTEGER NOT NULL CHECK (timer_skipping_enabled in (0, 1)) DEFAULT 1;
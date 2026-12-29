ALTER TABLE settings
ADD COLUMN timer_auto_start_enabled
INTEGER NOT NULL CHECK (timer_auto_start_enabled IN (0, 1)) DEFAULT 0;
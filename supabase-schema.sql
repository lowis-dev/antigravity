-- Drop existing tables to rebuild with correct types
DROP TABLE IF EXISTS bids;
DROP TABLE IF EXISTS watches;
DROP TABLE IF EXISTS users;

-- Create users table (Using TEXT for ID to support custom string IDs)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  badges JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create watches table
CREATE TABLE IF NOT EXISTS watches (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  images JSONB DEFAULT '[]'::jsonb,
  current_bid NUMERIC DEFAULT 0,
  starting_price NUMERIC NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'coming_soon', 'ended')),
  seller_id TEXT REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create bids table
CREATE TABLE IF NOT EXISTS bids (
  id TEXT PRIMARY KEY,
  watch_id TEXT NOT NULL REFERENCES watches(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id),
  amount NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_bids_watch_id ON bids(watch_id);
CREATE INDEX IF NOT EXISTS idx_bids_timestamp ON bids(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_watches_status ON watches(status);
CREATE INDEX IF NOT EXISTS idx_watches_ends_at ON watches(ends_at);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE watches ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Enable read access for all users" ON users
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON users
  FOR INSERT WITH CHECK (true);

-- RLS Policies for watches table
CREATE POLICY "Enable read access for all users" ON watches
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON watches
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON watches
  FOR UPDATE USING (true);

-- RLS Policies for bids table
CREATE POLICY "Enable read access for all users" ON bids
  FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON bids
  FOR INSERT WITH CHECK (true);

-- Function to automatically update watch current_bid
CREATE OR REPLACE FUNCTION update_watch_current_bid()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE watches
  SET current_bid = NEW.amount
  WHERE id = NEW.watch_id AND NEW.amount > current_bid;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update current_bid when a new bid is inserted
CREATE TRIGGER trigger_update_watch_current_bid
  AFTER INSERT ON bids
  FOR EACH ROW
  EXECUTE FUNCTION update_watch_current_bid();

-- Enable realtime for tables
ALTER PUBLICATION supabase_realtime ADD TABLE bids;
ALTER PUBLICATION supabase_realtime ADD TABLE watches;

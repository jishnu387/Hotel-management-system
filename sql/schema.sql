CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  preferred_vibe TEXT NOT NULL DEFAULT 'all',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS hotels (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  about TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL DEFAULT 0,
  vibe TEXT NOT NULL DEFAULT 'all',
  category TEXT NOT NULL DEFAULT 'Curated Stay',
  image TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT '',
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  check_in TEXT NOT NULL DEFAULT '2:00 PM',
  check_out TEXT NOT NULL DEFAULT '11:00 AM',
  facilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  food_facilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  host_name TEXT NOT NULL DEFAULT '',
  host_phone TEXT NOT NULL DEFAULT '',
  owner_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS wishlists (
  id SERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  hotel_id INTEGER NOT NULL REFERENCES hotels(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, hotel_id)
);

CREATE INDEX IF NOT EXISTS idx_hotels_price ON hotels(price);
CREATE INDEX IF NOT EXISTS idx_hotels_vibe ON hotels(vibe);
CREATE INDEX IF NOT EXISTS idx_hotels_city ON hotels(city);
CREATE INDEX IF NOT EXISTS idx_wishlists_user_id ON wishlists(user_id);
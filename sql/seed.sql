INSERT INTO users (id, full_name, email, preferred_vibe)
VALUES
  ('user-1', 'Jishnu Radhakrishnan', 'jishnu@example.com', 'all')
ON CONFLICT (email) DO NOTHING;

INSERT INTO hotels (
  title,
  description,
  about,
  price,
  vibe,
  category,
  image,
  city,
  state,
  address,
  location,
  latitude,
  longitude,
  facilities,
  food_facilities,
  host_name,
  owner_id
)
VALUES
  (
    'The Leela Palace',
    'Experience royal luxury, beautiful architecture and premium hospitality.',
    'An iconic luxury waterfront residence featuring manicured gardens, serene pools, and attentive concierge care.',
    12500,
    'city',
    'Luxury Palace',
    'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'Chennai',
    'Tamil Nadu',
    'Adyar, Chennai, Tamil Nadu',
    'Chennai, Tamil Nadu',
    13.0102,
    80.2577,
    '["Pool & Water", "Spa & Wellness", "24/7 Concierge & Wi-Fi", "Parking & Transfer"]'::jsonb,
    '["Breakfast Buffet", "Fine Dining & Grill", "24/7 In-Room Dining"]'::jsonb,
    'StayScape Concierge',
    'user-1'
  ),
  (
    'Misty Ridge Budget Stay',
    'Cozy hillside stay with fresh mountain air and peaceful views.',
    'A clean, comfortable budget retreat ideal for weekend hill escapes without crossing ₹2,000.',
    1850,
    'hills',
    'Budget Stay',
    'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'Ooty',
    'Tamil Nadu',
    'Fern Hill Road, Ooty',
    'Ooty, Tamil Nadu',
    11.4102,
    76.6950,
    '["Parking & Transfer", "24/7 Concierge & Wi-Fi"]'::jsonb,
    '["Breakfast Buffet", "Cafe, Coffee & Bar"]'::jsonb,
    'Hillside Hosts',
    'user-1'
  );
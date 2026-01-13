-- Insert Users
INSERT INTO users (id, name, badges) VALUES
  ('user_current', 'You', '["Verified"]'::jsonb),
  ('1', 'James Morrison', '["Verified Seller", "Power Buyer"]'::jsonb),
  ('2', 'Sarah Chen', '["Verified Seller"]'::jsonb),
  ('3', 'Marcus Williams', '["Power Buyer", "Collector"]'::jsonb),
  ('4', 'Elena Rodriguez', '["Verified Seller", "Collector"]'::jsonb),
  ('5', 'David Park', '["Power Buyer"]'::jsonb);

-- Insert Watches
INSERT INTO watches (id, title, description, images, current_bid, starting_price, ends_at, status, seller_id) VALUES
  ('1', 'Rolex Submariner Date 41mm', 'Iconic diving watch with black ceramic bezel. Mint condition, full set with box and papers from 2023.', 
   '["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800", "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800", "https://images.unsplash.com/photo-1611881698009-5d27fb0c5f48?w=800"]'::jsonb, 
   14500, 12000, NOW() + INTERVAL '2 days', 'active', '1'),
   
  ('2', 'Omega Speedmaster Professional Moonwatch', 'The legendary chronograph that went to the moon. Hesalite crystal, manual wind movement.', 
   '["https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800", "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800"]'::jsonb, 
   6200, 5000, NOW() + INTERVAL '5 hours', 'active', '2'),
   
  ('3', 'Patek Philippe Nautilus 5711/1A', 'The ultimate sports luxury watch. Stainless steel with blue dial. Discontinued model.', 
   '["https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800", "https://images.unsplash.com/photo-1611881698009-5d27fb0c5f48?w=800"]'::jsonb, 
   125000, 100000, NOW() + INTERVAL '7 days', 'active', '4'),
   
  ('4', 'Audemars Piguet Royal Oak', 'Rose gold case with chocolate brown dial. 41mm case, automatic movement.', 
   '["https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800"]'::jsonb, 
   0, 45000, NOW() + INTERVAL '10 days', 'coming_soon', '1'),
   
  ('5', 'Cartier Santos de Cartier', 'Steel and gold medium model. Classic square case with integrated bracelet.', 
   '["https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800"]'::jsonb, 
   0, 7500, NOW() + INTERVAL '14 days', 'coming_soon', '2'),
   
  ('6', 'Jaeger-LeCoultre Reverso Classic', 'Art Deco icon with reversible case. Manual wind movement, elegant dress watch.', 
   '["https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800"]'::jsonb, 
   8900, 7000, NOW() + INTERVAL '1 day', 'active', '3');

-- Insert Bids
INSERT INTO bids (id, watch_id, user_id, amount, timestamp) VALUES
  ('1', '1', '3', 14500, NOW() - INTERVAL '2 hours'),
  ('2', '1', '5', 14000, NOW() - INTERVAL '5 hours'),
  ('3', '1', '3', 13500, NOW() - INTERVAL '8 hours'),
  ('4', '1', '2', 12500, NOW() - INTERVAL '12 hours'),
  ('5', '2', '1', 6200, NOW() - INTERVAL '1 hour'),
  ('6', '2', '4', 5800, NOW() - INTERVAL '3 hours'),
  ('7', '3', '5', 125000, NOW() - INTERVAL '1 day'),
  ('8', '3', '3', 120000, NOW() - INTERVAL '2 days'),
  ('9', '6', '4', 8900, NOW() - INTERVAL '30 minutes'),
  ('10', '6', '1', 8200, NOW() - INTERVAL '2 hours');

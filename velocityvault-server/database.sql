CREATE DATABASE IF NOT EXISTS ecommerce;

USE ecommerce;

DROP TABLE IF EXISTS products;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT NOT NULL,
  ratings DECIMAL(2, 1) NOT NULL DEFAULT 0.0,
  feedback TEXT NOT NULL,
  image VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (title, quantity, price, description, ratings, feedback, image) VALUES
  ('Lamborghini Revuelto Noir', 3, 608000.00, 'Modern V12 hybrid flagship with razor-cut aero, electric boost, and a dark studio showroom presence.', 4.9, 'Explosive, theatrical, and perfect for the racing-game style garage.', 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=95'),
  ('Ferrari F80 Shadowline', 2, 3900000.00, 'Ferrari halo hypercar inspired by hybrid race technology, ultra-low stance, and extreme aero balance.', 5.0, 'Looks and feels like a future Le Mans prototype for the street.', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=95'),
  ('McLaren W1 Carbon Black', 2, 2100000.00, 'Carbon-heavy McLaren flagship with brutal hybrid response and active aero made for high-speed control.', 4.9, 'A digital-feeling weapon with perfect supercar drama.', 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=2400&q=95'),
  ('Bugatti Tourbillon Eclipse', 1, 4200000.00, 'Ultra-luxury hybrid hypercar with sculpted bodywork, massive power, and watch-inspired interior detail.', 5.0, 'The definition of modern speed luxury with insane road presence.', 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=2400&q=95'),
  ('Porsche 911 GT3 RS Weissach', 6, 285000.00, 'Track-bred 911 with active aero, lightweight materials, and a screaming naturally aspirated flat-six.', 4.8, 'Sharp, planted, and premium enough to feel like a boss-level machine.', 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=2400&q=95'),
  ('Aston Martin Valhalla Stealth', 3, 1000000.00, 'Mid-engine hybrid supercar with aggressive aero, British luxury, and race-inspired precision.', 4.7, 'Futuristic but classy, with a cockpit that feels properly special.', 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=2400&q=95'),
  ('Mercedes AMG One Nightfall', 2, 2800000.00, 'Formula 1 derived road hypercar with hybrid power, complex aero, and championship-level engineering.', 4.8, 'Feels like owning a piece of the future grid.', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=2400&q=95'),
  ('Koenigsegg Jesko Attack', 1, 3400000.00, 'Swedish megacar with outrageous aero, lightweight construction, and top-tier track performance.', 5.0, 'Wild engineering, huge speed, and a proper hypercar fantasy.', 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=2400&q=95'),
  ('Rimac Nevera R Phantom', 3, 2500000.00, 'Electric hypercar with instant torque, four-motor precision, and silent launch violence.', 4.9, 'Feels like teleportation with luxury materials around you.', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=2400&q=95'),
  ('Pagani Utopia Roadster Nero', 1, 3400000.00, 'Handcrafted Italian hypercar with sculpted carbon surfaces and analog emotional performance.', 5.0, 'Every panel looks like art and every drive feels rare.', 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=2400&q=95'),
  ('Corvette ZR1 Carbon Aero', 8, 185000.00, 'American mid-engine supercar with huge V8 power, aggressive aero kit, and track-ready cooling.', 4.6, 'Big speed, big sound, and incredible value for the performance.', 'https://images.unsplash.com/photo-1549927681-0b673b8243ab?auto=format&fit=crop&w=2400&q=95'),
  ('Ford Mustang GTD Dark Horse', 5, 325000.00, 'Road-legal performance machine with motorsport suspension, carbon bodywork, and race-bred attitude.', 4.7, 'Feels muscular, modern, and ready for a night race.', 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=2400&q=95'),
  ('Maserati MC20 Icona Black', 4, 285000.00, 'Italian carbon supercar with butterfly doors, twin-turbo punch, and premium grand touring detail.', 4.5, 'Stylish, fast, and exotic without feeling overdone.', 'https://images.unsplash.com/photo-1526726538690-5cbf956ae2fd?auto=format&fit=crop&w=2400&q=95'),
  ('Lotus Emira GT Black', 9, 125000.00, 'Lightweight driver-focused coupe with sharp handling, low weight, and modern exotic proportions.', 4.4, 'A precision car for people who love corners more than numbers.', 'https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=2400&q=95'),
  ('Nissan GT-R Final Edition', 7, 225000.00, 'Modernized performance icon with all-wheel-drive launch power and legendary street-racer presence.', 4.6, 'Still feels like a PlayStation hero car in real life.', 'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?auto=format&fit=crop&w=2400&q=95'),
  ('Audi R8 GT Legacy Noir', 4, 250000.00, 'Final-era V10 exotic with clean design, daily usability, and a high-revving soundtrack.', 4.6, 'Premium, usable, and still dramatic when pushed hard.', 'https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&w=2400&q=95'),
  ('BMW M Hybrid Concept', 6, 210000.00, 'Futuristic M performance coupe concept with hybrid torque, wide stance, and aggressive lighting.', 4.4, 'Looks ready for a neon street race and feels seriously quick.', 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=2400&q=95'),
  ('Lexus LFA Successor Black', 2, 950000.00, 'Modern V10-inspired Lexus halo car concept with luxury precision and an unforgettable soundtrack.', 4.9, 'Premium Japanese engineering with true collector energy.', 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=2400&q=95'),
  ('Acura NSX Type S Evo', 5, 190000.00, 'Hybrid all-wheel-drive supercar with precise torque vectoring and everyday comfort.', 4.5, 'Smooth, futuristic, and easy to drive fast.', 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=2400&q=95'),
  ('Pininfarina Battista Edizione', 2, 2400000.00, 'Electric Italian hyper GT with elegant bodywork, brutal acceleration, and premium cabin design.', 4.8, 'Luxury, silence, and unbelievable speed in one futuristic package.', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2400&q=95');

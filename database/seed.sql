-- ==============================================================================
-- AB SUPER MARKET - INITIAL DATABASE SEED DATA
-- Official public business display settings and supermarket departments
-- ==============================================================================

USE `ab_supermarket`;

-- Official Business Settings (Matching exact business details)
INSERT INTO `website_settings` (`setting_key`, `setting_value`) VALUES
('business_name', 'AB SUPER MARKET'),
('owner_name', 'A. BALA SUBRAMANIYAM'),
('address', '10/717, Surandai Road, Pavoorchatram, Tamil Nadu, India.'),
('phone', '+91 97919 14224'),
('owner_phone', '+91 94862 85457'),
('whatsapp', '+91 97919 14224'),
('email', 'absupermarket2011@gmail.com'),
('category', 'Supermarket / Hypermarket / Grocery and Household Retail'),
('opening_hours', 'Monday - Sunday: 7:00 AM - 10:00 PM'),
('google_maps_url', 'https://maps.google.com/?q=10/717,+Surandai+Road,+Pavoorchatram,+Tamil+Nadu,+India')
ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`);

-- ------------------------------------------------------------------------------
-- Departments Seed Data (All 22 Non-Vegetable Hypermarket Categories)
-- ------------------------------------------------------------------------------
DELETE FROM `departments`;
INSERT INTO `departments` (`code`, `name`, `description`, `image_url`, `group_id`, `group_name`, `tag`, `display_order`, `is_active`) VALUES
('atta-rice-dal', 'Atta, Rice & Dal', 'Premium basmati & daily rice grains, whole wheat atta, and unpolished dals & pulses.', '/assets/images/departments/atta-rice-dal.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Daily Staples', 1, 1),
('beverages', 'Beverages', 'Refreshing soft drinks, fruit juices, packaged bottled beverages, tea, and coffee.', '/assets/images/departments/beverages.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Chilled & Refreshing', 2, 1),
('breakfast-spreads', 'Breakfast & Spreads', 'Breakfast cereals, cornflakes, honey, peanut butter, fruit jams, and spreads.', '/assets/images/departments/breakfast-spreads.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Morning Fuel', 3, 1),
('chocolates-sweets', 'Chocolates & Sweets', 'Assorted chocolates, festive sweet boxes, traditional delicacies, and candies.', '/assets/images/departments/chocolates-sweets.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Sweet Delights', 4, 1),
('cooking-oils-ghee', 'Cooking Oils & Ghee', 'Pure sunflower oil, groundnut oil, cooking oils, and aromatic cow ghee jars.', '/assets/images/departments/cooking-oils-ghee.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Oils & Ghee', 5, 1),
('dairy-products', 'Dairy & Breakfast', 'Fresh milk, butter, cheese, paneer, curd, yoghurt, and daily dairy essentials.', '/assets/images/departments/dairy-products.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Dairy & Chilled', 6, 1),
('home-care', 'Home Care', 'Liquid laundry detergents, dishwashing gels, floor cleaners, and household sanitizers.', '/assets/images/departments/home-care.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Clean Home', 7, 1),
('instant-food-noodles', 'Instant Food & Noodles', 'Instant noodles, pasta varieties, ready-to-cook mixes, and quick meal packs.', '/assets/images/departments/instant-food-noodles.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Instant Food', 8, 1),
('masalas-spices', 'Masalas & Spices', 'Pure Indian spice powders, turmeric, chili, garam masala, and aromatic whole spices.', '/assets/images/departments/masalas-spices.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Authentic Aroma', 9, 1),
('personal-care', 'Personal Care', 'Shampoos, bath soaps, face washes, skincare lotions, oral care, and daily hygiene.', '/assets/images/departments/personal-care.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Self Wellness', 10, 1),
('salt-sugar', 'Salt & Sugar', 'Crystal refined sugar, iodized table salt, rock salt, jaggery, and pantry basics.', '/assets/images/departments/salt-sugar.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Kitchen Basics', 11, 1),
('sauces-pickles', 'Sauces & Pickles', 'Traditional Indian mango & lime pickles, tomato ketchup, chilli sauces, and condiments.', '/assets/images/departments/sauces-pickles.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Zesty Flavors', 12, 1),
('snacks-beverages', 'Snacks & Beverages', 'Crispy chips, namkeen savories, packaged party snacks, and cool drinks.', '/assets/images/departments/snacks-beverages.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Crunch Time', 13, 1),
('snacks-biscuits', 'Snacks & Biscuits', 'Chocolate chip cookies, cream biscuits, crackers, wafers, and tea-time snacks.', '/assets/images/departments/snacks-biscuits.jpg', 'grocery-food', 'Grocery & Food Essentials', 'Tea-Time Favorites', 14, 1),
('hair-accessories', 'Hair Accessories', 'Colorful scrunchies, hair clips, headbands, pins, and everyday styling accessories.', '/assets/images/departments/hair-accessories.jpg', 'fashion-lifestyle', 'Fashion & Lifestyle Accessories', 'Hair Styling', 15, 1),
('jewellery-fashion-accessories', 'Jewellery & Fashion Accessories', 'Statement earrings, necklaces, bangles, bracelets, and trendy fashion accessories.', '/assets/images/departments/jewellery-fashion-accessories.jpg', 'fashion-lifestyle', 'Fashion & Lifestyle Accessories', 'Trend & Glamour', 16, 1),
('gift-items', 'Gift Items', 'Wrapped gift boxes, celebration hampers, greeting gifts, and festive presents.', '/assets/images/departments/gift-items.jpg', 'fashion-lifestyle', 'Fashion & Lifestyle Accessories', 'Celebration', 17, 1),
('toys', 'Toys', 'Soft teddy bears, dolls, toy vehicles, building blocks, and educational kids toys.', '/assets/images/departments/toys.jpg', 'fashion-lifestyle', 'Fashion & Lifestyle Accessories', 'Kids Corner', 18, 1),
('bags-pouches', 'Bags & Pouches', 'Stylish handbags, purses, wallets, travel pouches, and compact utility bags.', '/assets/images/departments/bags-pouches.jpg', 'fashion-lifestyle', 'Fashion & Lifestyle Accessories', 'Travel & Daily', 19, 1),
('beauty-accessories', 'Beauty Accessories', 'Makeup brushes, rose-gold mirrors, beauty sponges, manicure tools, and pouches.', '/assets/images/departments/beauty-accessories.jpg', 'fashion-lifestyle', 'Fashion & Lifestyle Accessories', 'Beauty Essentials', 20, 1),
('storage-utility-products', 'Storage & Utility Products', 'Airtight storage containers, modular kitchen organizers, baskets, and home utility.', '/assets/images/departments/storage-utility-products.jpg', 'home-utility', 'Home & Utility', 'Kitchen Organization', 21, 1),
('combo-offers', 'Combo Offers', 'Curated monthly grocery combo packs, home care bundles, and family value packs.', '/assets/images/departments/combo-offers.jpg', 'special-offers', 'Special Offers', 'Value Savings', 22, 1);

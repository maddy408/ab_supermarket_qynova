<?php
// backend/models/Setting.php

require_once __DIR__ . '/../config/database.php';

class Setting {
    private PDO $db;

    public function __construct() {
        $this->db = Database::getConnection();
    }

    public function getAll(): array {
        $stmt = $this->db->query("SELECT setting_key, setting_value FROM website_settings");
        $results = [];
        while ($row = $stmt->fetch()) {
            $results[$row['setting_key']] = $row['setting_value'];
        }
        return $results;
    }

    public function getPublicSettings(): array {
        $all = $this->getAll();
        return [
            'business_name'   => $all['business_name'] ?? 'AB SUPER MARKET',
            'owner_name'      => $all['owner_name'] ?? 'A. BALA SUBRAMANIAM',
            'address'         => $all['address'] ?? '10/717, Surandai Road, Pavoorchatram - 627808, Tamil Nadu, India.',
            'phone'           => $all['phone'] ?? '+91 97919 14224',
            'owner_phone'     => $all['owner_phone'] ?? '+91 94862 85457',
            'whatsapp'        => $all['whatsapp'] ?? '+91 97919 14224',
            'email'           => $all['email'] ?? 'absupermarket2011@gmail.com',
            'category'        => $all['category'] ?? 'Supermarket / Hypermarket / Grocery and Household Retail',
            'opening_hours'   => $all['opening_hours'] ?? 'Monday - Sunday: 7:00 AM - 10:00 PM',
            'google_maps_url' => $all['google_maps_url'] ?? 'https://maps.google.com/?q=8.916881,77.381744',
            'latitude'        => $all['latitude'] ?? '8.916881',
            'longitude'       => $all['longitude'] ?? '77.381744',
            'weekly_holiday'  => $all['weekly_holiday'] ?? 'None (Open all 7 days)',
            'facebook_url'    => $all['facebook_url'] ?? '',
            'instagram_url'   => $all['instagram_url'] ?? '',
            'youtube_url'     => $all['youtube_url'] ?? '',
            'hero_image'      => $all['hero_image'] ?? '/hero-cart.jpg',
            'updated_at'      => $all['updated_at'] ?? date('Y-m-d H:i:s'),
        ];
    }

    public function updateSettings(array $data): void {
        $allowedKeys = [
            'business_name', 'owner_name', 'address', 'phone',
            'owner_phone', 'whatsapp', 'email', 'category',
            'opening_hours', 'google_maps_url', 'latitude', 'longitude',
            'weekly_holiday', 'facebook_url', 'instagram_url', 'youtube_url',
            'hero_image'
        ];
        $data['updated_at'] = date('Y-m-d H:i:s');
        $allowedKeys[] = 'updated_at';
        $stmt = $this->db->prepare(
            "INSERT INTO website_settings (setting_key, setting_value) VALUES (?, ?)
             ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)"
        );
        foreach ($allowedKeys as $key) {
            if (array_key_exists($key, $data)) {
                $stmt->execute([$key, (string)$data[$key]]);
            }
        }
    }
}

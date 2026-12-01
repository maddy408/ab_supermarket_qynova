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
            'owner_name'      => $all['owner_name'] ?? 'A. BALA SUBRAMANIYAM',
            'address'         => $all['address'] ?? '10/717, Surandai Road, Pavoorchatram, Tamil Nadu, India.',
            'phone'           => $all['phone'] ?? '+91 97919 14224',
            'whatsapp'        => $all['whatsapp'] ?? '+91 97919 14224',
            'email'           => $all['email'] ?? 'absupermarket2011@gmail.com',
            'category'        => $all['category'] ?? 'Supermarket / Hypermarket / Grocery and Household Retail',
            'opening_hours'   => $all['opening_hours'] ?? 'Monday - Sunday: 7:00 AM - 10:00 PM',
            'google_maps_url' => $all['google_maps_url'] ?? 'https://maps.google.com/?q=10/717,+Surandai+Road,+Pavoorchatram,+Tamil+Nadu,+India'
        ];
    }

    public function updateBatch(array $settings): bool {
        $this->db->beginTransaction();
        try {
            $stmt = $this->db->prepare(
                "INSERT INTO website_settings (setting_key, setting_value) 
                 VALUES (:key, :val) 
                 ON DUPLICATE KEY UPDATE setting_value = :val2"
            );
            foreach ($settings as $key => $val) {
                $stmt->execute([
                    ':key'  => $key,
                    ':val'  => (string)$val,
                    ':val2' => (string)$val
                ]);
            }
            $this->db->commit();
            return true;
        } catch (Exception $e) {
            $this->db->rollBack();
            throw $e;
        }
    }
}

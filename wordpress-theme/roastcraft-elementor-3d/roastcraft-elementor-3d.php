<?php
/**
 * Plugin Name: RoastCraft Elementor 3D Showcase
 * Description: Adds a custom interactive Three.js 3D Coffee & Roast Orbit Elementor widget for WooCommerce product hero sections.
 * Version: 1.0.0
 * Author: Avinash Sahani
 * Text Domain: roastcraft-elementor-3d
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('elementor/widgets/register', function ($widgets_manager) {
    require_once __DIR__ . '/widgets/class-roastcraft-3d-hero-widget.php';
    $widgets_manager->register(new \RoastCraft_3D_Hero_Widget());
});

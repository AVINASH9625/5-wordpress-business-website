<?php
/**
 * RoastCraft Child Theme Functions
 * Integrates WooCommerce theme support, Three.js 3D stage assets, and custom roast metadata.
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style(
        'roastcraft-parent-style',
        get_template_directory_uri() . '/style.css',
        array(),
        wp_get_theme()->parent()->get('Version')
    );

    wp_enqueue_style(
        'roastcraft-child-style',
        get_stylesheet_uri(),
        array('roastcraft-parent-style'),
        '1.0.0'
    );

    wp_enqueue_style(
        'roastcraft-showcase-css',
        get_stylesheet_directory_uri() . '/assets/css/style.css',
        array('roastcraft-child-style'),
        '1.0.0'
    );
});

add_action('after_setup_theme', function () {
    add_theme_support('woocommerce');
    add_theme_support('wc-product-gallery-zoom');
    add_theme_support('wc-product-gallery-lightbox');
    add_theme_support('wc-product-gallery-slider');
    add_theme_support('title-tag');
    register_nav_menus(array(
        'primary' => __('RoastCraft Primary Menu', 'roastcraft-child'),
    ));
});

/**
 * Display custom origin & tasting note badge on WooCommerce product cards.
 */
add_action('woocommerce_after_shop_loop_item_title', function () {
    global $product;
    if (!$product) {
        return;
    }
    $origin = get_post_meta($product->get_id(), '_roastcraft_origin', true);
    $roast = get_post_meta($product->get_id(), '_roastcraft_roast_level', true);
    if ($origin || $roast) {
        echo '<div class="rc-meta-badge">';
        if ($origin) {
            echo '<span>' . esc_html($origin) . '</span>';
        }
        if ($roast) {
            echo '<span> · ' . esc_html($roast) . '</span>';
        }
        echo '</div>';
    }
}, 15);

/**
 * Live WooCommerce cart count fragment for header mini-cart.
 */
add_filter('woocommerce_add_to_cart_fragments', function ($fragments) {
    if (function_exists('WC') && WC()->cart) {
        $count = WC()->cart->get_cart_contents_count();
        $fragments['span.rc-cart-count'] = '<span class="rc-cart-count">' . esc_html((string) $count) . '</span>';
    }
    return $fragments;
});

<?php
if (!defined('ABSPATH')) {
    exit;
}
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header class="rc-wp-header">
  <div class="rc-wp-nav">
    <a class="rc-logo" href="<?php echo esc_url(home_url('/')); ?>">
      <?php bloginfo('name'); ?>
    </a>
    <nav aria-label="<?php esc_attr_e('Primary', 'roastcraft-child'); ?>">
      <?php
      wp_nav_menu(array(
          'theme_location' => 'primary',
          'container'      => false,
          'fallback_cb'    => false,
      ));
      ?>
    </nav>
    <?php if (function_exists('wc_get_cart_url') && function_exists('WC') && WC()->cart) : ?>
      <a class="rc-cart-link" href="<?php echo esc_url(wc_get_cart_url()); ?>">
        Cart (<span class="rc-cart-count"><?php echo esc_html((string) WC()->cart->get_cart_contents_count()); ?></span>)
      </a>
    <?php endif; ?>
  </div>
</header>

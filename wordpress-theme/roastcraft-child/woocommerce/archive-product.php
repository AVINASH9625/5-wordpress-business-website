<?php
/**
 * Custom WooCommerce Shop Archive Template (RoastCraft Child)
 */
defined('ABSPATH') || exit;
get_header('shop');
?>
<section class="rc-shop-banner">
  <div class="rc-shop-inner">
    <h1><?php woocommerce_page_title(); ?></h1>
    <p><?php esc_html_e('Freshly roasted Indian estates — Chikmagalur, Coorg, Araku Valley & Wayanad.', 'roastcraft-child'); ?></p>
  </div>
</section>
<section class="rc-shop-grid-wrap">
  <?php
  if (woocommerce_product_loop()) {
      woocommerce_output_all_notices();
      woocommerce_catalog_ordering();
      woocommerce_product_loop_start();
      while (have_posts()) {
          the_post();
          wc_get_template_part('content', 'product');
      }
      woocommerce_product_loop_end();
      woocommerce_pagination();
  } else {
      do_action('woocommerce_no_products_found');
  }
  ?>
</section>
<?php
get_footer('shop');

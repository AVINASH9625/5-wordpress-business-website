<?php
/**
 * Front Page Template for RoastCraft Child Theme.
 * Supports Elementor canvas content or renders the bespoke 3D Hero + WooCommerce featured loop.
 */
get_header();
?>
<main id="primary" class="site-main">
  <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
    <?php the_content(); ?>
  <?php endwhile; endif; ?>

  <?php if (class_exists('WooCommerce')) : ?>
    <section class="rc-featured-shop">
      <h2><?php esc_html_e('Small-Batch Single Origins', 'roastcraft-child'); ?></h2>
      <?php echo do_shortcode('[products limit="4" columns="4" orderby="popularity"]'); ?>
    </section>
  <?php endif; ?>
</main>
<?php
get_footer();

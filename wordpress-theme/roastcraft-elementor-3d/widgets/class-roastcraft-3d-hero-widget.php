<?php
if (!defined('ABSPATH')) {
    exit;
}

class RoastCraft_3D_Hero_Widget extends \Elementor\Widget_Base {
    public function get_name() {
        return 'roastcraft_3d_hero';
    }

    public function get_title() {
        return esc_html__('RoastCraft 3D Coffee Stage', 'roastcraft-elementor-3d');
    }

    public function get_icon() {
        return 'eicon-parallax';
    }

    public function get_categories() {
        return array('general');
    }

    protected function register_controls() {
        $this->start_controls_section('content_section', array(
            'label' => esc_html__('Hero Content', 'roastcraft-elementor-3d'),
            'tab'   => \Elementor\Controls_Manager::TAB_CONTENT,
        ));

        $this->add_control('eyebrow', array(
            'label'   => esc_html__('Eyebrow', 'roastcraft-elementor-3d'),
            'type'    => \Elementor\Controls_Manager::TEXT,
            'default' => 'Small-Batch Indian Estates · Roasted Daily in Mumbai',
        ));

        $this->add_control('headline', array(
            'label'   => esc_html__('Headline', 'roastcraft-elementor-3d'),
            'type'    => \Elementor\Controls_Manager::TEXT,
            'default' => 'Slow-roasted craft coffee, poured with warmth.',
        ));

        $this->add_control('cta_label', array(
            'label'   => esc_html__('Button Label', 'roastcraft-elementor-3d'),
            'type'    => \Elementor\Controls_Manager::TEXT,
            'default' => 'Explore Single Origins',
        ));

        $this->add_control('cta_url', array(
            'label'   => esc_html__('Button Link', 'roastcraft-elementor-3d'),
            'type'    => \Elementor\Controls_Manager::URL,
            'default' => array('url' => '#shop'),
        ));

        $this->end_controls_section();
    }

    protected function render() {
        $settings = $this->get_settings_for_display();
        $cta_url = !empty($settings['cta_url']['url']) ? $settings['cta_url']['url'] : '#shop';
        ?>
        <section class="rc-elementor-3d-hero">
          <div class="rc-hero-copy">
            <span class="rc-eyebrow"><?php echo esc_html($settings['eyebrow']); ?></span>
            <h1><?php echo esc_html($settings['headline']); ?></h1>
            <a class="rc-btn-primary" href="<?php echo esc_url($cta_url); ?>">
              <?php echo esc_html($settings['cta_label']); ?>
            </a>
          </div>
          <div id="roastcraft-3d-mount" class="rc-3d-canvas-host" aria-label="Interactive 3D Coffee Roast Stage"></div>
        </section>
        <?php
    }
}

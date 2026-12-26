# Installing RoastCraft WordPress, WooCommerce & Elementor Build

This project includes **both**:
1. A **live static storefront (`index.html`, `css/`, `js/`)** that works immediately on GitHub Pages without PHP.
2. **Real WordPress Child Theme & Elementor 3D Widget PHP files (`wordpress-theme/`)** ready for LocalWP, XAMPP, or Hostinger WordPress hosting.

## Step-by-Step WordPress Setup
1. Install **WordPress** locally with [LocalWP](https://localwp.com/) or on your **Hostinger Business/WordPress** plan.
2. In **WP Admin → Plugins → Add New**, install and activate:
   - **WooCommerce**
   - **Elementor**
3. In **WP Admin → Appearance → Themes → Add New**, install **Hello Elementor** (parent theme).
4. Zip `wordpress-theme/roastcraft-child/` → upload via **Appearance → Themes → Add New → Upload Theme** → **Activate**.
5. Zip `wordpress-theme/roastcraft-elementor-3d/` → upload via **Plugins → Add New → Upload Plugin** → **Activate**.
6. Create 4 WooCommerce products (`Chikmagalur Monsooned Malabar`, `Coorg Honey Estate`, `Araku Valley Reserve`, `Wayanad Espresso Dark`) with optional custom meta fields `_roastcraft_origin` and `_roastcraft_roast_level`.
7. Edit your Home page with **Elementor**, drag in the **"RoastCraft 3D Coffee Stage"** widget, and publish!

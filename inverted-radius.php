<?php
/**
 * Plugin Name:       Inverted Radius
 * Description:       Add inverted radius effects to your Gutenberg blocks for unique design possibilities.
 * Tags:              block, gutenberg, radius, design, styling, border, shape, visual-effects
 * Plugin URI:        https://github.com/qarayahya/inverted-radius
 * Version:           0.1.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            blocklayouts
 * Author URI:        https://blocklayouts.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       inverted-radius
 *
 * @package InvertedRadius
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

/**
 * Enqueue block editor assets
 */
function inverted_radius_block_editor_assets() {

	$asset_file = include plugin_dir_path( __FILE__ ) . 'build/index.asset.php';

	wp_enqueue_script(
		'inverted-radius-editor-scripts',
		plugin_dir_url( __FILE__ ) . 'build/index.js',
		$asset_file['dependencies'],
		$asset_file['version'],
		true
	);
}
add_action( 'enqueue_block_editor_assets', 'inverted_radius_block_editor_assets' );

/**
 * Register and enqueue stylesheet for the editor & frontend.
 *
 * @since 0.1.0
 */
function inverted_radius_enqueue_block_styles() {
	wp_enqueue_style(
		'inverted-radius-block-styles',
		plugins_url( '/build/style.css', __FILE__ ),
		array(),
		'1.0.0'
	);
}
add_action( 'enqueue_block_assets', 'inverted_radius_enqueue_block_styles' );
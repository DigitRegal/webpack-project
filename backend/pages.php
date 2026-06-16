<?php

// Шаблон
add_filter('template_include', function ($template) {
    global $post;
    return get_template_directory() . '/backend/templates/landing.php';
    return $template;
});

// Стили
add_action('wp_enqueue_scripts', function () {
    global $post;
    wp_enqueue_style('app', get_asset_path('app.css'), [], null);
});

// Скрипты
add_action('wp_enqueue_scripts', function () {
    global $post;
    wp_enqueue_script('app', get_asset_path('app.js'), [], null, true);
});
<?php

function printData($data)
{
    print_r('<pre><p style="background-color: beige; color: maroon; padding: 10px; margin: 5px; border: 1px maroon solid;">');
    print_r($data);
    print_r('</p></pre>');
}

// Функция для получения пути из манифеста
function get_asset_path($asset_name)
{
    $manifest_path = get_template_directory() . '/assets/manifest.json';
    if (file_exists($manifest_path)) {
        $manifest = json_decode(file_get_contents($manifest_path), true);
    }

    return get_template_directory_uri() . $manifest[$asset_name];
}

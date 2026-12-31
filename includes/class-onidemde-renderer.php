<?php
defined('ABSPATH') || exit;

final class ONIDEMDE_Renderer {
    public static function tokens($text, $sample, $settings, $html = false) {
        $values = array_merge($sample['vars'] ?? array(), array(
            'customer_name' => $sample['customer'],
            'customer_first_name' => $sample['first'],
            'order_number' => $sample['order'],
            'order_total' => $sample['total'],
            'date' => $sample['date'],
            'site_name' => $settings['brand'] ?: get_bloginfo('name'),
        ));
        $allowed = $sample['allowed'] ?? array_keys($values);
        if (isset($sample['allowed'])) {
            foreach (ONIDEMDE_Models::variables() as $definition) {
                $key = $definition['key'];
                if (!in_array($key, $allowed, true) || !array_key_exists($key, $values)) {
                    $values[$key] = in_array($key,array('order_url','tracking_url','payment_url','website_url'),true) ? '' : '—';
                }
            }
        }
        $tokens = array();
        foreach ($values as $key => $value) {
            $tokens['{{' . $key . '}}'] = $html ? esc_attr($value) : (string) $value;
        }
        return strtr((string) $text, $tokens);
    }

    // Color fallback first, then CSS gradient for mail clients that support it.
    private static function background($data, $key, $fallback) {
        $color = sanitize_hex_color($data[$key] ?? '') ?: $fallback;
        $end = sanitize_hex_color($data[$key . '_end'] ?? '') ?: $color;
        $angle = max(0, min(360, (int) ($data[$key . '_angle'] ?? 135)));
        $style = 'background-color:' . esc_attr($color) . ';';
        if (($data[$key . '_mode'] ?? '') === 'gradient') {
            $style .= 'background-image:linear-gradient(' . $angle . 'deg,' . esc_attr($color) . ',' . esc_attr($end) . ');';
        }
        return $style;
    }

    private static function border($data, $radius_key = 'radius') {
        $width = max(0, min(8, (int) ($data['border_width'] ?? 0)));
        $radius = max(0, min(48, (int) ($data[$radius_key] ?? 0)));
        $color = sanitize_hex_color($data['border_color'] ?? '') ?: '#dce3e9';
        return 'border:' . $width . 'px solid ' . esc_attr($color) . ';border-radius:' . $radius . 'px;';
    }

    public static function light_surface($hex) {
        $hex = sanitize_hex_color($hex) ?: '#ffffff';
        if (strlen($hex) === 4) {
            $hex = '#' . $hex[1] . $hex[1] . $hex[2] . $hex[2] . $hex[3] . $hex[3];
        }
        return min(hexdec(substr($hex,1,2)), hexdec(substr($hex,3,2)), hexdec(substr($hex,5,2))) >= 220;
    }

    // Accept only sanitized hex colors and darken a pale accent for legibility
    // on the standard light WooCommerce content. No arbitrary CSS is accepted.
    public static function native_palette($settings) {
        $hex = sanitize_hex_color($settings['accent'] ?? '') ?: '#17475b';
        if (strlen($hex) === 4) {
            $hex = '#' . $hex[1] . $hex[1] . $hex[2] . $hex[2] . $hex[3] . $hex[3];
        }
        $rgb = array(hexdec(substr($hex,1,2)), hexdec(substr($hex,3,2)), hexdec(substr($hex,5,2)));
        $tint = array_map(static function ($v) { return (int) round(0.08 * $v + 0.92 * 255); }, $rgb);
        $border = array_map(static function ($v) { return (int) round(0.23 * $v + 0.77 * 255); }, $rgb);
        // Contrast against the pale table header as well as white.
        for ($i = 0; $i < 12; $i++) {
            $l = array_map(static function ($v) {
                $v /= 255;
                return $v <= 0.04045 ? $v / 12.92 : pow(($v + 0.055) / 1.055, 2.4);
            }, $rgb);
            $luma = 0.2126 * $l[0] + 0.7152 * $l[1] + 0.0722 * $l[2];
            if ($luma <= 0.14) {
                break;
            }
            $rgb = array_map(static function ($v) { return (int) floor($v * 0.82); }, $rgb);
        }
        return array('ink'=>sprintf('#%02x%02x%02x', $rgb[0], $rgb[1], $rgb[2]),
            'tint'=>sprintf('#%02x%02x%02x', $tint[0], $tint[1], $tint[2]),
            'border'=>sprintf('#%02x%02x%02x', $border[0], $border[1], $border[2]));
    }

    private static function native_body($sample, $s, $block = array()) {
        $variant = $block['native_style'] ?? 'standard';
        $palette = ($s['native_palette'] ?? '') === 'theme' && self::light_surface(($block['bg'] ?? '') ?: $s['surface']) && ($block['bg_mode'] ?? '') !== 'gradient' && (!empty($block['bg']) || ($s['surface_mode'] ?? '') !== 'gradient') ? self::native_palette($s) : null;
        if ($variant !== 'standard' && $sample['kind'] === 'order') {
            $accent = esc_attr($palette ? $palette['ink'] : $s['accent']);
            $ink = esc_attr($s['text']);
            $border = '#dce3e9';
            $head = 'padding:12px 8px;font-weight:bold;color:' . $ink . ';';
            $rule = 'border-bottom:1px solid ' . $border . ';';
            $total = 'font-weight:bold;';
            $table = 'width:100%;border-collapse:collapse;font-size:14px;';
            if ($variant === 'ledger') {
                $head .= 'border-top:3px solid ' . $accent . ';border-bottom:1px solid ' . $border . ';';
                $total .= 'border-top:2px solid ' . $accent . ';font-size:16px;';
            } elseif ($variant === 'receipt') {
                $head .= 'border-bottom:2px dashed ' . $border . ';';
                $rule = 'border-bottom:1px dashed ' . $border . ';';
                $total .= 'border-top:2px solid ' . $accent . ';font-size:18px;color:' . $accent . ';';
            } elseif ($variant === 'card') {
                $table .= 'border:1px solid ' . $border . ';';
                $head .= 'background:#f2f6f8;border-bottom:1px solid ' . $border . ';';
                $total .= 'background:#f2f6f8;';
            } elseif ($variant === 'neutral') {
                $border = '#dcdcdc';
                $table .= 'border:1px solid ' . $border . ';background:#f7f7f7;';
                $head = 'padding:13px 12px;background:#eeeeee;border-bottom:1px solid ' . $border . ';font-weight:bold;color:' . $accent . ';';
                $rule = 'border-bottom:1px solid ' . $border . ';';
                $total .= 'background:#eeeeee;font-size:16px;color:' . $ink . ';';
            } else {
                $head .= 'border-bottom:1px solid ' . $border . ';';
                $total .= 'color:' . $accent . ';font-size:16px;';
            }
            if ($palette) {
                $head .= 'background-color:' . esc_attr($palette['tint']) . ';color:' . $accent . ';border-color:' . esc_attr($palette['border']) . ';';
                $rule .= 'border-color:' . esc_attr($palette['border']) . ';';
            }
            $html = '<p style="margin:0 0 18px;line-height:1.6;">' . esc_html($sample['message']) . '</p>';
            $html .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="' . $table . '">';
            $html .= '<tr><td colspan="2" style="' . $head . '">Pedido #' . esc_html($sample['order']) . ' <span style="font-weight:normal;font-size:12px;">· ' . esc_html($sample['date']) . '</span></td></tr>';
            foreach (array(array('Produto de exemplo × 1','R$ 149,90'),array('Frete','R$ 15,00'),array('Total',$sample['total'])) as $i => $row) {
                $style = 'padding:11px 8px;' . $rule . ($i === 2 ? $total : 'font-weight:normal;');
                $html .= '<tr><td style="' . $style . '">' . esc_html($row[0]) . '</td><td align="right" style="' . $style . 'white-space:nowrap;">' . esc_html($row[1]) . '</td></tr>';
            }
            $address_style = 'margin:18px 0 0;line-height:1.5;font-size:13px;';
            if ($variant === 'neutral') {
                $address_style .= 'background:#f7f7f7;border:1px solid #dcdcdc;padding:12px;color:' . $ink . ';';
            }
            $html .= '</table><p style="' . $address_style . '"><strong>Endereço de entrega (exemplo)</strong><br>Maria Oliveira<br>Rua Exemplo, 123 · Cidade / UF</p>';
            return $html;
        }
        $accent = esc_attr($palette ? $palette['ink'] : $s['accent']);
        $border = $palette ? esc_attr($palette['border']) : '#dce3e9';
        $header_bg = $palette ? esc_attr($palette['tint']) : '#f0f4f6';
        $html = '<p style="margin:0 0 20px;line-height:1.6;">' . esc_html($sample['message']) . '</p>';
        if ($sample['kind'] === 'order') {
            $html .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-size:14px;">';
            $html .= '<tr><td colspan="2" style="padding:12px;background:' . $header_bg . ';font-weight:bold;color:' . $accent . ';">Pedido #' . esc_html($sample['order']) . ' <span style="font-weight:normal;">· ' . esc_html($sample['date']) . '</span></td></tr>';
            foreach (array(array('Produto de exemplo × 1', 'R$ 149,90'), array('Frete', 'R$ 15,00'), array('Total', $sample['total'])) as $i => $row) {
                $weight = $i === 2 ? 'bold' : 'normal';
                $html .= '<tr><td style="padding:11px 8px;border-bottom:1px solid ' . $border . ';font-weight:' . $weight . ';">' . esc_html($row[0]) . '</td><td align="right" style="padding:11px 8px;border-bottom:1px solid ' . $border . ';white-space:nowrap;font-weight:' . $weight . ';">' . esc_html($row[1]) . '</td></tr>';
            }
            $html .= '</table><p style="margin:18px 0 0;line-height:1.5;font-size:13px;"><strong>Endereço de entrega (exemplo)</strong><br>Maria Oliveira<br>Rua Exemplo, 123 · Cidade / UF</p>';
        }
        return $html;
    }

    private static function picture($source, $alt, $block, $available, $logo = false) {
        $configured = max(0, min(720, (int) ($block['image_width'] ?? 0)));
        $requested = $configured > 0 ? $configured : ($logo ? 180 : $available);
        $actual = max(1, min($requested, $available));
        return '<img src="' . esc_url($source, array('http','https')) . '" alt="' . esc_attr($alt) . '" width="' . $actual . '" style="display:inline-block;width:' . $actual . 'px;max-width:100%;height:auto;border:0;vertical-align:middle;">';
    }

    private static function timeline($block, $sample, $s) {
        $accent = esc_attr($s['accent']);
        $current = max(1, min(4, (int) ($block['active_step'] ?? 2)));
        $title = esc_html(self::tokens($block['text'], $sample, $s));
        $html = '<div style="font-weight:bold;margin:0 0 12px;">' . $title . '</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;table-layout:fixed;"><tr>';
        for ($i = 1; $i <= 4; $i++) {
            $active = $i <= $current;
            $html .= '<td width="25%" align="center" valign="middle" style="padding:0 2px 6px;border-bottom:3px solid ' . ($active ? $accent : '#dce5eb') . ';"><span style="display:inline-block;width:27px;height:27px;line-height:27px;text-align:center;border-radius:50%;font-size:12px;font-weight:bold;background-color:' . ($active ? $accent : '#e6edf1') . ';color:' . ($active ? '#ffffff' : '#526575') . ';">' . ($i < $current ? '&#10003;' : (string) $i) . '</span></td>';
        }
        $html .= '</tr><tr>';
        for ($i = 1; $i <= 4; $i++) {
            $label = self::tokens($block['step_' . $i], $sample, $s);
            $html .= '<td width="25%" align="center" valign="top" style="padding:7px 2px 0;font-size:11px;line-height:1.35;word-wrap:break-word;font-weight:' . ($i === $current ? 'bold' : 'normal') . ';">' . esc_html($label) . '</td>';
        }
        return $html . '</tr></table><div style="font-size:10px;margin-top:10px;">Etapas ilustrativas · exemplo</div>';
    }

    private static function tracking($block, $sample, $s) {
        $accent = esc_attr($s['accent']);
        $vals = $sample['vars'] ?? array();
        $html = '<div style="font-weight:bold;margin:0 0 12px;">' . esc_html(self::tokens($block['text'], $sample, $s)) . '</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size:13px;width:100%;border-collapse:collapse;">';
        foreach (array('Transportadora' => 'shipping_carrier', 'Código de rastreio' => 'tracking_code', 'Previsão de entrega' => 'delivery_estimate') as $label => $key) {
            $html .= '<tr><td style="padding:6px 4px;vertical-align:top;">' . esc_html($label) . '</td><td style="padding:6px 4px;text-align:right;font-weight:bold;word-wrap:break-word;">' . esc_html($vals[$key] ?? 'Não disponível') . '</td></tr>';
        }
        $link = esc_url(self::tokens($block['url'] ?: '{{tracking_url}}', $sample, $s), array('http','https'));
        $html .= '</table>';
        if ($link && $block['button_text'] !== '') {
            $html .= '<div style="margin-top:13px;"><a href="' . $link . '" style="display:inline-block;padding:10px 18px;border-radius:5px;background-color:' . $accent . ';color:#ffffff;text-decoration:none;font-weight:bold;font-size:13px;">' . esc_html(self::tokens($block['button_text'], $sample, $s)) . '</a></div>';
        }
        return $html . '<div style="font-size:10px;margin-top:9px;">Dados de rastreio fictícios · exemplo</div>';
    }

    private static function social($block, $sample, $s) {
        $platforms = array(
            'instagram' => array('IG','Instagram','#a94e81'),
            'facebook' => array('f','Facebook','#4267a8'),
            'youtube' => array('▶','YouTube','#c44942'),
            'linkedin' => array('in','LinkedIn','#316994'),
            'whatsapp' => array('WA','WhatsApp','#28865a'),
        );
        $enabled = array();
        foreach ($platforms as $key => $definition) {
            if (!empty($block['social_' . $key])) {
                $enabled[$key] = $definition;
            }
        }
        $demo = !$enabled;
        $list = $demo ? $platforms : $enabled;
        $html = '<div style="font-weight:bold;margin-bottom:10px;">' . esc_html(self::tokens($block['text'], $sample, $s)) . '</div>';
        foreach ($list as $key => $item) {
            $badge = '<span style="display:inline-block;min-width:25px;height:25px;line-height:25px;text-align:center;border-radius:50%;font-size:12px;font-weight:bold;color:#ffffff;background-color:' . $item[2] . ';">' . esc_html($item[0]) . '</span><span style="display:block;font-size:10px;line-height:1.45;margin-top:3px;">' . esc_html($item[1]) . '</span>';
            $link = !$demo ? esc_url($block['social_' . $key], array('http','https')) : '';
            $html .= '<span style="display:inline-block;text-align:center;vertical-align:top;padding:5px 6px;">' . ($link ? '<a href="' . $link . '" style="color:inherit;text-decoration:none;">' . $badge . '</a>' : $badge) . '</span>';
        }
        return $html . ($demo ? '<div style="font-size:10px;margin-top:7px;">Exemplo de redes · configure os links</div>' : '');
    }

    private static function store_footer($block, $sample, $s) {
        $brand = $s['brand'] ?: get_bloginfo('name');
        $website = esc_url(self::tokens($block['url'] ?: '{{website_url}}', $sample, $s), array('http','https'));
        $html = '<div style="font-weight:bold;margin-bottom:6px;">' . esc_html($brand) . '</div>';
        if ($block['text'] !== '') {
            $html .= '<div style="margin:4px 0;">' . nl2br(esc_html(self::tokens($block['text'], $sample, $s))) . '</div>';
        }
        if ($website) {
            $html .= '<div style="margin:6px 0;word-wrap:break-word;"><a href="' . $website . '" style="color:inherit;text-decoration:underline;">' . esc_html($website) . '</a></div>';
        }
        if ($block['footer_address'] !== '') {
            $html .= '<div style="margin:6px 0;">' . nl2br(esc_html($block['footer_address'])) . '</div>';
        }
        if ($block['footer_email'] !== '') {
            $html .= '<div style="margin:4px 0;word-wrap:break-word;">' . esc_html($block['footer_email']) . '</div>';
        }
        if ($block['footer_phone'] !== '') {
            $html .= '<div style="margin:4px 0;">' . esc_html($block['footer_phone']) . '</div>';
        }
        return $html;
    }

    public static function render($model, $sample) {
        $s = $model['settings'];
        $live = !empty($sample['live']);
        $font = esc_attr($s['font']) . ',Arial,sans-serif';
        $width = absint($s['width']);
        $lang = $live ? get_bloginfo('language') : 'pt-BR';
        $html = '<!DOCTYPE html><html lang="' . esc_attr($lang) . '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . esc_html($live ? $sample['subject'] : self::tokens($s['subject'], $sample, $s)) . '</title>' . ($live ? $sample['head_styles'] : '') . '</head>';
        $html .= '<body style="margin:0;padding:0;' . self::background($s, 'background', '#eef2f5') . 'font-family:' . $font . ';color:' . esc_attr($s['text']) . ';word-wrap:break-word;">';
        if ($s['preheader'] !== '') {
            $html .= '<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">' . esc_html(self::tokens($s['preheader'], $sample, $s)) . '</div>';
        }
        $html .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="' . self::background($s, 'background', '#eef2f5') . '"><tr><td align="center" style="padding:22px 10px;">';
        $html .= '<!--[if mso]><table role="presentation" width="' . $width . '" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->';
        $html .= '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:' . $width . 'px;' . self::background($s, 'surface', '#ffffff') . self::border($s) . 'height:' . absint($s['min_height'] ?? 0) . 'px;overflow:hidden;color:' . esc_attr($s['text']) . ';font-family:' . $font . ';">';
        if (!$live) $html .= '<tr><td align="center" style="padding:9px;font-size:11px;background:#fff4d5;color:#754d10;font-family:Arial,sans-serif;">PRÉVIA · Dados de exemplo</td></tr>';
        $brand_link = $live ? ($sample['native_brand_link'] ?? null) : null;
        if ($brand_link && !in_array('logo', array_column($model['blocks'], 'type'), true)) {
            $html .= '<tr><td align="center" style="padding:12px;">' . $brand_link['fragment'] . '</td></tr>';
            $brand_link = null;
        }
        foreach ($model['blocks'] as $block) {
            $type = $block['type'];
            $context = $sample['context'] ?? null;
            if ($live && (in_array($type, array('timeline','tracking'), true) || ($type === 'image' && !$block['image']))) {
                continue;
            }
            if ($live && $type === 'social' && !array_filter(array_intersect_key($block, array_flip(array('social_instagram','social_facebook','social_youtube','social_linkedin','social_whatsapp'))))) {
                continue;
            }
            if (is_array($context) && (($type === 'timeline' && !$context['timeline']) || ($type === 'tracking' && !$context['tracking']))) {
                continue; // Preserve the draft, but do not render incompatible logistics blocks.
            }
            $bg = $block['bg'] ?: $s['surface'];
            $color = $block['color'] ?: $s['text'];
            $size = absint($block['size']);
            $pad = absint($block['pad']);
            $align = esc_attr($block['align']);
            $inner_width = max(20, min(100, (int) ($block['content_width'] ?? 100)));
            $height = absint($block['min_height'] ?? 0);
            $available_image = max(1, (int) (($width - $pad * 2 - 2 * absint($block['border_width'] ?? 0)) * $inner_width / 100));
            $block_bg = !$block['bg'] && ($block['bg_mode'] ?? 'solid') !== 'gradient' ? 'background-color:transparent;' : self::background($block, 'bg', $bg);
            $style = 'padding:' . $pad . 'px;' . $block_bg . self::border($block) . 'height:' . $height . 'px;color:' . esc_attr($color) . ';font-family:' . $font . ';font-weight:' . esc_attr($block['weight']) . ';font-size:' . $size . 'px;line-height:1.55;text-align:' . $align . ';';
            $content = nl2br(esc_html($live && !empty($block['onidemde_native_heading']) ? $sample['native_heading'] : self::tokens($block['text'], $sample, $s)));
            if ($type === 'logo') {
                $content = $s['logo'] ? self::picture($s['logo'], $s['brand'], $block, $available_image, true) : '<strong>' . esc_html($s['brand'] ?: get_bloginfo('name')) . '</strong>';
                if ($brand_link) {
                    // The original destination is retained and checked after rendering.
                    $url = esc_url($brand_link['href'], array('http','https'));
                    $content = '<a href="' . $url . '" style="color:inherit;text-decoration:none;"' .
                        ($brand_link['title'] !== '' ? ' title="' . esc_attr($brand_link['title']) . '"' : '') .
                        ($brand_link['label'] !== '' ? ' aria-label="' . esc_attr($brand_link['label']) . '"' : '') . '>' . $content . '</a>';
                    $brand_link = null;
                }
            } elseif ($type === 'heading') {
                if ($live && !empty($block['onidemde_native_heading']) && !empty($sample['native_heading_html'])) {
                    $content = $sample['native_heading_html'];
                }
                $content = '<h1 style="font-size:' . $size . 'px;font-weight:' . esc_attr($block['weight']) . ';line-height:1.25;margin:0;color:' . esc_attr($color) . ';">' . $content . '</h1>';
            } elseif ($type === 'native') {
                $content = $live ? $sample['native_html'] : self::native_body($sample, $s, $block);
            } elseif ($type === 'image') {
                $content = $block['image'] ? self::picture($block['image'], $block['alt'], $block, $available_image) : '<span style="font-size:13px;color:#68798a;">Imagem não selecionada</span>';
            } elseif ($type === 'timeline') {
                $content = self::timeline($block, $sample, $s);
            } elseif ($type === 'tracking') {
                $content = self::tracking($block, $sample, $s);
            } elseif ($type === 'social') {
                $content = self::social($block, $sample, $s);
            } elseif ($type === 'store_footer') {
                $content = self::store_footer($block, $sample, $s);
            } elseif ($type === 'html') {
                $content = ONIDEMDE_Models::sanitize_html(self::tokens($block['html'] ?? '', $sample, $s, true));
            } elseif ($type === 'button') {
                $button_bg = $block['bg'] ?: $s['accent'];
                $button_color = $block['color'] ?: '#ffffff';
                $style = 'padding:' . $pad . 'px;text-align:' . $align . ';height:' . $height . 'px;';
                // Use merchant-provided URLs or fictitious order/tracking URLs. Merchant-provided links are optional.
                $url = self::tokens($block['url'] ?: home_url('/'), $sample, $s);
                $url = esc_url($url, array('http', 'https'));
                if (!$url) {
                    continue;
                }
                $content = '<a href="' . $url . '" style="display:inline-block;padding:12px 24px;' . self::border($block, 'button_radius') . self::background($block, 'bg', $button_bg) . 'color:' . esc_attr($button_color) . ';text-decoration:none;font-size:' . $size . 'px;font-family:' . $font . ';font-weight:' . esc_attr($block['weight']) . ';">' . $content . '</a>';
            } elseif ($type === 'divider') {
                $content = '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td style="border-top:1px solid ' . esc_attr($block['color'] ?: '#d9e2e8') . ';font-size:0;line-height:0;">&nbsp;</td></tr></table>';
            } elseif ($type === 'space') {
                $style = 'font-size:0;line-height:' . absint($block['height']) . 'px;' . $block_bg . self::border($block);
                $content = '&nbsp;';
            }
            if ($inner_width < 100 && $type !== 'space') {
                $content = '<table role="presentation" align="' . $align . '" width="' . $inner_width . '%" cellpadding="0" cellspacing="0" border="0" style="width:' . $inner_width . '%;margin:' . ($align === 'center' ? '0 auto' : ($align === 'right' ? '0 0 0 auto' : '0 auto 0 0')) . ';"><tr><td align="' . $align . '">' . $content . '</td></tr></table>';
            }
            $html .= '<tr><td align="' . $align . '" style="' . $style . '">' . $content . '</td></tr>';
        }
        if ($live) {
            $html .= '<tr><td style="padding:0;">' . $sample['native_footer'] . '</td></tr>';
        }
        $html .= '</table><!--[if mso]></td></tr></table><![endif]--></td></tr></table></body></html>';
        return $html;
    }
}

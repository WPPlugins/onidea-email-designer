<?php
defined('ABSPATH') || exit;

/**
 * Semantic profiles for the model editor only. Never changes WooCommerce triggers.
 */
final class ONIDEMDE_Contexts {
    const OPTION = 'onidemde_context_profiles_v1';

    public static function profile_choices() {
        return array(
            'generic' => 'Comunicação genérica',
            'order' => 'Atualização de pedido',
            'payment' => 'Pagamento / cobrança',
            'paid' => 'Pagamento confirmado (evento verificado)',
            'shipping' => 'Expedição / rastreamento',
            'account' => 'Conta do cliente',
        );
    }

    private static function core_events() {
        // translators: Keep {{customer_name}} and {{customer_first_name}} unchanged in template greetings.
        return array(
            'new_order' => array('order','Novo pedido (administração)','Novo pedido #{{order_number}}',__('Order details for {{customer_name}}.', 'onidea-email-designer'),'Novo pedido #{{order_number}}', 'Novo pedido recebido pela loja.', '', '', false, false, 'Recebido'),
            'customer_on_hold_order' => array('payment','Pedido em espera','Seu pedido #{{order_number}} está em espera',__('Hello, {{customer_first_name}}!', 'onidea-email-designer'),'Pedido #{{order_number}} · em espera','Confira as orientações e detalhes do pedido.','Consultar pedido','{{order_url}}',false,false,'Em espera'),
            'customer_processing_order' => array('order','Pedido em processamento','Seu pedido #{{order_number}} está em processamento',__('Hello, {{customer_first_name}}!', 'onidea-email-designer'),'Pedido #{{order_number}} · em processamento','Confira os detalhes e os próximos passos.','Consultar pedido','{{order_url}}',true,false,'Em processamento'),
            'customer_completed_order' => array('order','Pedido concluído','Seu pedido #{{order_number}} foi concluído',__('Hello, {{customer_first_name}}!', 'onidea-email-designer'),'Pedido #{{order_number}} · concluído','Confira os dados da atualização do pedido.','Consultar pedido','{{order_url}}',false,false,'Concluído'),
            'customer_invoice' => array('payment','Detalhes do pedido / fatura','Informações do pedido #{{order_number}}','Olá, {{customer_first_name}}! Consulte os detalhes e, quando houver, as instruções de pagamento do pedido.','Detalhes do pedido #{{order_number}}','Confira as informações e instruções disponíveis.','Consultar pedido','{{order_url}}',false,false,'A consultar'),
            'customer_refunded_order' => array('order','Atualização de reembolso','Atualização de reembolso · pedido #{{order_number}}','Olá, {{customer_first_name}}! Uma atualização de reembolso foi registrada. Confira os dados originais para entender valores e condições.','Reembolso · pedido #{{order_number}}','Informações sobre a atualização de reembolso.','Consultar pedido','{{order_url}}',false,false,'Atualização de reembolso'),
            'cancelled_order' => array('order','Pedido cancelado','Pedido #{{order_number}} cancelado','Foi registrada uma atualização de cancelamento. Confira os dados do pedido abaixo.','Pedido #{{order_number}} · cancelado','Informações sobre o cancelamento.','','',false,false,'Cancelado'),
            'customer_cancelled_order' => array('order','Pedido cancelado (cliente)','Seu pedido #{{order_number}} foi cancelado','Olá, {{customer_first_name}}! Seu pedido foi cancelado. Confira os detalhes e entre em contato se precisar.','Pedido #{{order_number}} · cancelado','Confira as informações do cancelamento.','Consultar pedido','{{order_url}}',false,false,'Cancelado'),
            'failed_order' => array('payment','Falha no pedido','Falha no pedido #{{order_number}}','O pedido não foi concluído como previsto. Consulte os dados originais para verificar a ocorrência.','Falha · pedido #{{order_number}}','Confira os dados do pedido.','','',false,false,'Falha'),
            'customer_failed_order' => array('payment','Falha no pedido (cliente)','Atualização do pedido #{{order_number}}','Olá, {{customer_first_name}}! Não foi possível concluir o pedido como previsto. Confira as orientações abaixo.','Atualização · pedido #{{order_number}}','Consulte as informações do pedido.','Consultar pedido','{{order_url}}',false,false,'Falha'),
            'customer_note' => array('order','Nota ao cliente','Uma nova informação sobre o pedido #{{order_number}}','Olá, {{customer_first_name}}! Há uma nova nota sobre seu pedido. Consulte a mensagem original abaixo.','Nota · pedido #{{order_number}}','Confira a atualização enviada pela loja.','Consultar pedido','{{order_url}}',false,false,'Atualização'),
            'customer_reset_password' => array('account','Redefinição de senha','Solicitação de redefinição de senha','Olá, {{customer_first_name}}! Se você solicitou a redefinição, siga as instruções originais desta mensagem. Use somente o link de segurança emitido pelo WooCommerce.','Redefinição de senha · {{site_name}}','Confira as instruções de segurança para sua conta.','','',false,false,''),
            'customer_new_account' => array('account','Nova conta','Bem-vindo(a) à {{site_name}}','Olá, {{customer_first_name}}! Sua conta foi cadastrada. Consulte as informações originais de acesso abaixo.','Bem-vindo(a) à {{site_name}}','Confira as informações da sua nova conta.','Visitar a loja','{{website_url}}',false,false,''),
        );
    }

    public static function registered_profile($id) {
        $profiles = ONIDEMDE_Storage::get(self::OPTION, array());
        $value = is_array($profiles) ? ($profiles[$id] ?? 'generic') : 'generic';
        return is_string($value) && isset(self::profile_choices()[$value]) ? $value : 'generic';
    }

    public static function set_profile($id, $profile) {
        if (isset(self::core_events()[$id]) || !isset(self::profile_choices()[$profile])) {
            return new WP_Error('onidemde_context', __('This email type does not allow this profile.', 'onidea-email-designer'));
        }
        $profiles = ONIDEMDE_Storage::get(self::OPTION, array());
        $profiles = is_array($profiles) ? $profiles : array();
        $profiles[$id] = $profile;
        update_option(self::OPTION, $profiles, false);
        return self::registered_profile($id) === $profile ? true : new WP_Error('onidemde_context_save', __('Unable to save the profile.', 'onidea-email-designer'));
    }

    public static function for_email($id, $email = array()) {
        $core = self::core_events();
        $known = isset($core[$id]);
        $profile = $known ? $core[$id][0] : self::registered_profile($id);
        $customer = !empty($email['customer']) || strpos($id, 'customer_') === 0;
        $title = !empty($email['title']) ? wp_strip_all_tags($email['title']) : 'Notificação';
        if ($known) {
            $entry = $core[$id];
        } else {
            $greeting = $customer ? 'Olá, {{customer_first_name}}! ' : '';
            $manual = array(
                'order' => array('order','Pedido · perfil manual','Atualização do pedido #{{order_number}}',$greeting . 'Confira as informações originais do pedido.','Atualização do pedido #{{order_number}}','Confira os dados desta notificação.',$customer ? 'Consultar pedido' : '',$customer ? '{{order_url}}' : '',false,false,'Atualização'),
                'payment' => array('payment','Pagamento · perfil manual','Informações de pagamento do pedido #{{order_number}}',$greeting . 'Confira as instruções originais de pagamento e os dados do pedido.','Pagamento · pedido #{{order_number}}','Veja as informações desta notificação.','','',false,false,'A consultar'),
                'paid' => array('order','Pagamento confirmado · perfil manual','Pagamento confirmado · pedido #{{order_number}}',$greeting . 'O pagamento do pedido foi confirmado. Confira as informações originais e os próximos passos.','Pagamento confirmado · pedido #{{order_number}}','Confira a confirmação e os dados do pedido.',$customer ? 'Consultar pedido' : '',$customer ? '{{order_url}}' : '',false,false,'Pagamento confirmado'),
                'shipping' => array('shipping','Logística · perfil manual','Acompanhe o pedido #{{order_number}}',$greeting . 'Confira as informações de transporte disponíveis. A previsão ilustrativa é de até {{delivery_business_days}} dias úteis.','Acompanhamento · pedido #{{order_number}}','Confira as informações logísticas disponíveis.',$customer ? 'Consultar pedido' : '',$customer ? '{{order_url}}' : '',true,true,'Atualização logística'),
                'account' => array('account','Conta · perfil manual','Informações da sua conta',$greeting . 'Confira as instruções originais desta comunicação.','Informações da conta · {{site_name}}','Consulte as orientações da mensagem.','','',false,false,''),
                'generic' => array('generic','Extensão · perfil genérico',$title,$greeting . 'Confira as informações originais desta notificação.',$title,'Confira os detalhes da mensagem.','','',false,false,''),
            );
            $entry = $manual[$profile];
        }
        list($family,$label,$headline,$intro,$subject,$preheader,$cta,$cta_url,$timeline,$tracking,$status) = $entry;
        $order = in_array($family, array('order','payment','shipping'), true);
        $vars = array('site_name','website_url','date');
        if ($customer || $order) {
            $vars = array_merge($vars, array('customer_first_name','customer_name','customer_email'));
        }
        if ($order) {
            $vars = array_merge($vars, array('order_number','order_total','order_status','payment_method'));
            if ($customer) {
                $vars[] = 'order_url';
            }
        }
        if ($family === 'payment') {
            $vars = array_merge($vars, array('payment_due_days','payment_due_date','payment_url'));
        }
        if ($timeline || $tracking) {
            $vars = array_merge($vars, array('shipping_carrier','shipping_method','delivery_estimate','delivery_business_days','delivery_estimated_date','dispatch_business_days','delivery_installment','delivery_total','shipping_city','shipping_state'));
        }
        if ($tracking) {
            $vars = array_merge($vars, array('tracking_code','tracking_url'));
        }
        // An extension profile is a manual suggestion, not detection of its event semantics.
        return array('profile'=>$profile,'family'=>$family,'label'=>$label,'headline'=>$headline,'intro'=>$intro,'subject'=>$subject,'preheader'=>$preheader,
            'cta'=>$cta,'cta_url'=>$cta_url,'timeline'=>$timeline,'tracking'=>$tracking,'order'=>$order,'status'=>$status,'known'=>$known,'customer'=>$customer,'variables'=>array_values(array_unique($vars)),
            'step_labels'=>$tracking ? array('Pedido recebido','Em preparação','Em trânsito','Entregue') : array('Pedido recebido','Em processamento','Preparação','Expedição'),
            'active_step'=>$tracking ? 3 : 2,
            'guidance'=>$profile==='paid' ? 'Use este perfil somente se a extensão disparar este e-mail após confirmação real do pagamento.' : ($family==='payment' ? 'Dados de cobrança, Pix/QR Code e links reais dependem do gateway. Preserve o conteúdo nativo.' : ($family==='account' ? 'Preserve os links de conta e segurança nativos; não utilize dados de pedidos.' : ($tracking ? 'Rastreio, prazos e etapas são amostras até a integração da transportadora.' : ($family==='generic' ? 'Perfil não identificado. Valide o significado da notificação antes de escolher outro perfil.' : 'O status do pedido não comprova, por si só, pagamento recebido ou entrega física.')))));
    }
}

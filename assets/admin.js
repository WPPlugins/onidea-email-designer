(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const root = $('#onidemde-app');
  const cfg = window.ONIDEMDEConfig;
  if (!root || !cfg)
    return;
  const esc = v => String(v ?? '').replace(
    /[&<>"']/g,
    c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])
  );
  // Native WordPress script translations: literal English gettext keys.
  const __ = window.wp?.i18n?.__ || (message => message);
  const uiLocale = String(cfg.locale || 'pt_BR').toLowerCase();
  const releaseVersion = [cfg.releaseLabel, cfg.version].filter(Boolean).join(' · ');
  const uiText = {
    "Selecionar todas": ["Select all", __("Select all", "onidea-email-designer")],
    "Desmarcar todas": ["Deselect all", __("Deselect all", "onidea-email-designer")],
    /* translators: %1$s: Number of selected notifications; %2$s: Number of eligible notifications. */
    "%1$s de %2$s elegíveis selecionadas": ["%1$s of %2$s eligible selected", __("%1$s of %2$s eligible selected", "onidea-email-designer")],
    "Selecione os modelos salvos. As demais notificações mantêm o envio nativo.": [
      "Select saved templates. Other notifications retain native delivery.",
      __("Select saved templates. Other notifications retain native delivery.", "onidea-email-designer")
    ],
    "Manter cores originais": ["Keep original colors", __("Keep original colors", "onidea-email-designer")],
    "Harmonizar com o tema": ["Match theme colors", __("Match theme colors", "onidea-email-designer")],
    "Harmoniza títulos e tabelas reconhecidas em superfícies claras. Dados e links permanecem protegidos.": [
      "Matches recognized headings and tables on light surfaces. Data and links remain protected.",
      __(
        "Matches recognized headings and tables on light surfaces. Data and links remain protected.",
        "onidea-email-designer"
      )
    ],
    "O assunto e o título enviados, assim como o idioma do conteúdo nativo, seguem o WooCommerce.": [
      "The delivered subject and heading, as well as the language of native content, follow WooCommerce.",
      __(
        "The delivered subject and heading, as well as the language of native content, follow WooCommerce.",
        "onidea-email-designer"
      )
    ],
    "Paleta do tema": ["Theme palette", __("Theme palette", "onidea-email-designer")],
    "Publicar em lote": ["Publish in bulk", __("Publish in bulk", "onidea-email-designer")],
    "Publicar modelos em lote": ["Publish templates in bulk", __("Publish templates in bulk", "onidea-email-designer")],
    "Publicar selecionados": ["Publish selected", __("Publish selected", "onidea-email-designer")],
    "Já publicado": ["Already published", __("Already published", "onidea-email-designer")],
    "A publicar": ["Ready to publish", __("Ready to publish", "onidea-email-designer")],
    "Não elegível em HTML": ["Not eligible as HTML", __("Not eligible as HTML", "onidea-email-designer")],
    "Selecione as notificações. Serão usadas as versões salvas do tema ou dos rascunhos individuais.": [
      "Select notifications. Saved theme or individual draft versions will be used.",
      __(
        "Select notifications. Saved theme or individual draft versions will be used.",
        "onidea-email-designer"
      )
    ],
    "O lote substitui apenas as publicações escolhidas. Se uma validação falhar, nada será publicado. Nenhum e-mail será enviado.": [
      "The batch replaces only selected publications. If any validation fails, nothing is published. No email is sent.",
      __(
        "The batch replaces only selected publications. If any validation fails, nothing is published. No email is sent.",
        "onidea-email-designer"
      )
    ],
    "Salve ou descarte as alterações pendentes antes de publicar em lote.": [
      "Save or discard pending changes before publishing in bulk.",
      __("Save or discard pending changes before publishing in bulk.", "onidea-email-designer")
    ],
    "Nenhuma notificação HTML habilitada para publicação em lote.": [
      "No enabled HTML notification is available for bulk publication.",
      __("No enabled HTML notification is available for bulk publication.", "onidea-email-designer")
    ],
    "Selecione ao menos uma notificação.": [
      "Select at least one notification.",
      __("Select at least one notification.", "onidea-email-designer")
    ],
    "Modelos salvos · sem envio": ["Saved templates · no delivery", __("Saved templates · no delivery", "onidea-email-designer")],
    "Revisar assunto e título no WooCommerce": [
      "Review subject and heading in WooCommerce",
      __("Review subject and heading in WooCommerce", "onidea-email-designer")
    ],
    "Idioma do WordPress": ["WordPress language", __("WordPress language", "onidea-email-designer")],
    "Harmonização visual protegida": [
      "Protected native color harmonization",
      __("Protected native color harmonization", "onidea-email-designer")
    ],
    "Preservação das cores originais": ["Preservation of original colors", __("Preservation of original colors", "onidea-email-designer")],
    "Publicação em lote sem alterar autorização": [
      "Batch publication without changing authorization",
      __("Batch publication without changing authorization", "onidea-email-designer")
    ],
    "Rejeição integral de lote inválido": [
      "Complete rejection of an invalid batch",
      __("Complete rejection of an invalid batch", "onidea-email-designer")
    ],
    "Prévia ilustrativa · confira a publicação para envios reais": [
      "Illustrative preview · check publication for real emails",
      __("Illustrative preview · check publication for real emails", "onidea-email-designer")
    ],
    "Link original do logotipo": ["Original logo link", __("Original logo link", "onidea-email-designer")],
    "Preservação do logotipo vinculado sem bloco": [
      "Native linked logo without a model block",
      __("Native linked logo without a model block", "onidea-email-designer")
    ],
    "Título com link original": ["Heading with native link", __("Heading with native link", "onidea-email-designer")],
    "Links não preservados": ["Links not preserved", __("Links not preserved", "onidea-email-designer")],
    "Outra região": ["Other region", __("Other region", "onidea-email-designer")],
    "Regiões múltiplas": ["Multiple regions", __("Multiple regions", "onidea-email-designer")],
    "Integridade do pacote": ["Package integrity", __("Package integrity", "onidea-email-designer")],
    "Versão e readme": ["Version and readme", __("Version and readme", "onidea-email-designer")],
    "Licença e créditos": ["License and credits", __("License and credits", "onidea-email-designer")],
    "19 modelos originais": ["19 original templates", __("19 original templates", "onidea-email-designer")],
    "Integração de tradução": ["WordPress translation support", __("WordPress translation support", "onidea-email-designer")],
    "Arquivos visuais": ["Visual assets", __("Visual assets", "onidea-email-designer")],
    "Verificação local de arquivos. Não substitui o Plugin Check nem os testes de entrega.": [
      "Local file checks. Not a substitute for Plugin Check or delivery tests.",
      __(
        "Local file checks. Not a substitute for Plugin Check or delivery tests.",
        "onidea-email-designer"
      )
    ],
    "Desenvolvido por Alan Valle": ["Developed by Alan Valle", __("Developed by Alan Valle", "onidea-email-designer")],
    "Editor visual": ["Visual editor", __("Visual editor", "onidea-email-designer")],
    "E-mails": ["Emails", __("Emails", "onidea-email-designer")],
    "Temas e modelos": ["Themes and templates", __("Themes and templates", "onidea-email-designer")],
    "Publicação": ["Publication", __("Publication", "onidea-email-designer")],
    "Diagnóstico": ["Diagnostics", __("Diagnostics", "onidea-email-designer")],
    "Integração desativada": ["Integration disabled", __("Integration disabled", "onidea-email-designer")],
    "Integração ativa": ["Integration active", __("Integration active", "onidea-email-designer")],
    "Integração bloqueada": ["Integration blocked", __("Integration blocked", "onidea-email-designer")],
    "Tipo de e-mail": ["Email type", __("Email type", "onidea-email-designer")],
    "Desfazer": ["Undo", __("Undo", "onidea-email-designer")],
    "Refazer": ["Redo", __("Redo", "onidea-email-designer")],
    "Prévia HTML": ["HTML preview", __("HTML preview", "onidea-email-designer")],
    "Enviar teste": ["Send test", __("Send test", "onidea-email-designer")],
    "Salvar individual": ["Save individual draft", __("Save individual draft", "onidea-email-designer")],
    "Validar rascunho": ["Validate draft", __("Validate draft", "onidea-email-designer")],
    "Publicar modelo": ["Publish template", __("Publish template", "onidea-email-designer")],
    "Republicar modelo": ["Republish template", __("Republish template", "onidea-email-designer")],
    "Sem publicação": ["Not published", __("Not published", "onidea-email-designer")],
    "Publicado · integração ativa": ["Published · integration active", __("Published · integration active", "onidea-email-designer")],
    "Publicado · integração pausada": ["Published · integration paused", __("Published · integration paused", "onidea-email-designer")],
    "Publicado · ambiente incompatível": [
      "Published · incompatible environment",
      __("Published · incompatible environment", "onidea-email-designer")
    ],
    "Envio nativo": ["Native email", __("Native email", "onidea-email-designer")],
    "Tema da loja": ["Store theme", __("Store theme", "onidea-email-designer")],
    "Tema herdado": ["Inherited theme", __("Inherited theme", "onidea-email-designer")],
    "Rascunho individual": ["Individual draft", __("Individual draft", "onidea-email-designer")],
    "Individual": ["Individual", __("Individual", "onidea-email-designer")],
    "Herdar tema da loja": ["Inherit store theme", __("Inherit store theme", "onidea-email-designer")],
    "Recuperar rascunho": ["Restore draft", __("Restore draft", "onidea-email-designer")],
    "Ver tipos disponíveis": ["View available email types", __("View available email types", "onidea-email-designer")],
    "Perfil editorial": ["Editorial profile", __("Editorial profile", "onidea-email-designer")],
    "Aplicar perfil": ["Apply profile", __("Apply profile", "onidea-email-designer")],
    "Orientações": ["Guidance", __("Guidance", "onidea-email-designer")],
    "Estilo do e-mail": ["Email style", __("Email style", "onidea-email-designer")],
    "Construção": ["Build", __("Build", "onidea-email-designer")],
    "Elementos": ["Elements", __("Elements", "onidea-email-designer")],
    "Camadas": ["Layers", __("Layers", "onidea-email-designer")],
    "Biblioteca de modelos": ["Template library", __("Template library", "onidea-email-designer")],
    "Identidade": ["Identity", __("Identity", "onidea-email-designer")],
    "Conteúdo": ["Content", __("Content", "onidea-email-designer")],
    "Estrutura": ["Layout", __("Layout", "onidea-email-designer")],
    "Estilo": ["Style", __("Style", "onidea-email-designer")],
    "Logotipo": ["Logo", __("Logo", "onidea-email-designer")],
    "Título": ["Heading", __("Heading", "onidea-email-designer")],
    "Texto": ["Text", __("Text", "onidea-email-designer")],
    "Imagem": ["Image", __("Image", "onidea-email-designer")],
    "Botão": ["Button", __("Button", "onidea-email-designer")],
    "Divisor": ["Divider", __("Divider", "onidea-email-designer")],
    "Espaçamento": ["Spacing", __("Spacing", "onidea-email-designer")],
    "Rodapé": ["Footer", __("Footer", "onidea-email-designer")],
    "Atendimento": ["Support", __("Support", "onidea-email-designer")],
    "HTML personalizado": ["Custom HTML", __("Custom HTML", "onidea-email-designer")],
    "Linha do tempo": ["Timeline", __("Timeline", "onidea-email-designer")],
    "Rastreamento": ["Tracking", __("Tracking", "onidea-email-designer")],
    "Redes sociais": ["Social networks", __("Social networks", "onidea-email-designer")],
    "Rodapé institucional": ["Store footer", __("Store footer", "onidea-email-designer")],
    "Conteúdo WooCommerce": ["WooCommerce content", __("WooCommerce content", "onidea-email-designer")],
    "Alinhamento": ["Alignment", __("Alignment", "onidea-email-designer")],
    "Esquerda": ["Left", __("Left", "onidea-email-designer")],
    "Centro": ["Center", __("Center", "onidea-email-designer")],
    "Direita": ["Right", __("Right", "onidea-email-designer")],
    "Cor": ["Color", __("Color", "onidea-email-designer")],
    "Cor inicial": ["Start color", __("Start color", "onidea-email-designer")],
    "Cor final": ["End color", __("End color", "onidea-email-designer")],
    "Direção": ["Direction", __("Direction", "onidea-email-designer")],
    "Sólido": ["Solid", __("Solid", "onidea-email-designer")],
    "Gradiente": ["Gradient", __("Gradient", "onidea-email-designer")],
    "Padrão": ["Default", __("Default", "onidea-email-designer")],
    "Automático": ["Automatic", __("Automatic", "onidea-email-designer")],
    "Fonte": ["Font", __("Font", "onidea-email-designer")],
    "Cor de texto": ["Text color", __("Text color", "onidea-email-designer")],
    "Largura do e-mail": ["Email width", __("Email width", "onidea-email-designer")],
    "Altura mínima": ["Minimum height", __("Minimum height", "onidea-email-designer")],
    "Borda": ["Border", __("Border", "onidea-email-designer")],
    "Cor da borda": ["Border color", __("Border color", "onidea-email-designer")],
    "Raio da borda": ["Border radius", __("Border radius", "onidea-email-designer")],
    "Tamanho da fonte": ["Font size", __("Font size", "onidea-email-designer")],
    "Espaçamento interno": ["Padding", __("Padding", "onidea-email-designer")],
    "Dimensões": ["Dimensions", __("Dimensions", "onidea-email-designer")],
    "Largura": ["Width", __("Width", "onidea-email-designer")],
    "Altura": ["Height", __("Height", "onidea-email-designer")],
    "Nome do modelo": ["Template name", __("Template name", "onidea-email-designer")],
    "Nome da marca": ["Brand name", __("Brand name", "onidea-email-designer")],
    "URL do logotipo": ["Logo URL", __("Logo URL", "onidea-email-designer")],
    "URL da imagem": ["Image URL", __("Image URL", "onidea-email-designer")],
    "Selecionar logotipo": ["Select logo", __("Select logo", "onidea-email-designer")],
    "Selecionar imagem": ["Select image", __("Select image", "onidea-email-designer")],
    "Assunto": ["Subject", __("Subject", "onidea-email-designer")],
    "Prévia": ["Preview", __("Preview", "onidea-email-designer")],
    "Preheader": ["Preheader", __("Preheader", "onidea-email-designer")],
    "Estilo geral": ["General style", __("General style", "onidea-email-designer")],
    "Área de edição": ["Editing area", __("Editing area", "onidea-email-designer")],
    "Texto alternativo": ["Alt text", __("Alt text", "onidea-email-designer")],
    "Texto do botão": ["Button text", __("Button text", "onidea-email-designer")],
    "Link": ["Link", __("Link", "onidea-email-designer")],
    "Endereço da loja": ["Store address", __("Store address", "onidea-email-designer")],
    "Telefone": ["Phone", __("Phone", "onidea-email-designer")],
    "E-mail": ["Email", __("Email", "onidea-email-designer")],
    "Salvar identidade": ["Save identity", __("Save identity", "onidea-email-designer")],
    "Definir como padrão": ["Set as default", __("Set as default", "onidea-email-designer")],
    "Só neste e-mail": ["Only this email", __("Only this email", "onidea-email-designer")],
    "Aplicar modelo": ["Apply template", __("Apply template", "onidea-email-designer")],
    "Visualizar modelo": ["Preview template", __("Preview template", "onidea-email-designer")],
    "Visualizar": ["View", __("View", "onidea-email-designer")],
    "Editar": ["Edit", __("Edit", "onidea-email-designer")],
    "Abrir editor": ["Open editor", __("Open editor", "onidea-email-designer")],
    "Visual": ["Visual", __("Visual", "onidea-email-designer")],
    "Código gerado": ["Generated code", __("Generated code", "onidea-email-designer")],
    "Baixar HTML": ["Download HTML", __("Download HTML", "onidea-email-designer")],
    "Aplicar HTML": ["Apply HTML", __("Apply HTML", "onidea-email-designer")],
    "Editar código HTML": ["Edit HTML code", __("Edit HTML code", "onidea-email-designer")],
    "Cancelar": ["Cancel", __("Cancel", "onidea-email-designer")],
    "Fechar": ["Close", __("Close", "onidea-email-designer")],
    "Restaurar": ["Restore", __("Restore", "onidea-email-designer")],
    "Remover": ["Remove", __("Remove", "onidea-email-designer")],
    "Retirar": ["Withdraw", __("Withdraw", "onidea-email-designer")],
    "Copiar": ["Copy", __("Copy", "onidea-email-designer")],
    "Inserir": ["Insert", __("Insert", "onidea-email-designer")],
    "Variáveis": ["Variables", __("Variables", "onidea-email-designer")],
    "Variáveis disponíveis": ["Available variables", __("Available variables", "onidea-email-designer")],
    "Publicações": ["Publications", __("Publications", "onidea-email-designer")],
    "Ativar integração": ["Enable integration", __("Enable integration", "onidea-email-designer")],
    "Desativar integração": ["Disable integration", __("Disable integration", "onidea-email-designer")],
    "Integração autorizada": ["Integration authorized", __("Integration authorized", "onidea-email-designer")],
    "Integração bloqueada por compatibilidade": [
      "Integration blocked by compatibility",
      __("Integration blocked by compatibility", "onidea-email-designer")
    ],
    "Central de diagnóstico": ["Diagnostics center", __("Diagnostics center", "onidea-email-designer")],
    "Executar verificações": ["Run checks", __("Run checks", "onidea-email-designer")],
    "Atualizar verificações": ["Refresh checks", __("Refresh checks", "onidea-email-designer")],
    "Baixar relatório": ["Download report", __("Download report", "onidea-email-designer")],
    "Ambiente de execução": ["Runtime environment", __("Runtime environment", "onidea-email-designer")],
    "Integridade do motor": ["Engine integrity", __("Engine integrity", "onidea-email-designer")],
    "Segurança de modelos": ["Template security", __("Template security", "onidea-email-designer")],
    "Notificações compatíveis": ["Supported notifications", __("Supported notifications", "onidea-email-designer")],
    "Teste de entrega": ["Delivery testing", __("Delivery testing", "onidea-email-designer")],
    "Não executado": ["Not run", __("Not run", "onidea-email-designer")],
    "Não identificado": ["Unknown", __("Unknown", "onidea-email-designer")],
    "Não detectado": ["Not detected", __("Not detected", "onidea-email-designer")],
    "Não verificado": ["Not checked", __("Not checked", "onidea-email-designer")],
    "Indisponível": ["Unavailable", __("Unavailable", "onidea-email-designer")],
    "Disponível": ["Available", __("Available", "onidea-email-designer")],
    "Revisar": ["Review", __("Review", "onidea-email-designer")],
    "OK na simulação": ["Passed in simulation", __("Passed in simulation", "onidea-email-designer")],
    "Formato nativo": ["Native format", __("Native format", "onidea-email-designer")],
    "Simulação padrão": ["Standard simulation", __("Standard simulation", "onidea-email-designer")],
    "Visitante": ["Guest", __("Guest", "onidea-email-designer")],
    "Notificação": ["Notification", __("Notification", "onidea-email-designer")],
    "Último processamento": ["Last processing", __("Last processing", "onidea-email-designer")],
    "Ações": ["Actions", __("Actions", "onidea-email-designer")],
    "Publicado": ["Published", __("Published", "onidea-email-designer")],
    "Sem resultado": ["No result", __("No result", "onidea-email-designer")],
    "Sem atividade registrada": ["No activity recorded", __("No activity recorded", "onidea-email-designer")],
    "Notificação habilitada": ["Notification enabled", __("Notification enabled", "onidea-email-designer")],
    "Notificação desabilitada": ["Notification disabled", __("Notification disabled", "onidea-email-designer")],
    "Texto simples": ["Plain text", __("Plain text", "onidea-email-designer")],
    "Produção": ["Production", __("Production", "onidea-email-designer")],
    "Ambiente de testes": ["Staging", __("Staging", "onidea-email-designer")],
    "Desenvolvimento": ["Development", __("Development", "onidea-email-designer")],
    "Alterações não salvas": ["Unsaved changes", __("Unsaved changes", "onidea-email-designer")],
    "Conteúdo protegido": ["Protected content", __("Protected content", "onidea-email-designer")],
    "Validação do rascunho": ["Draft validation", __("Draft validation", "onidea-email-designer")],
    "Prévia do HTML de e-mail": ["Email HTML preview", __("Email HTML preview", "onidea-email-designer")],
    "Parâmetros de envio": ["Sending parameters", __("Sending parameters", "onidea-email-designer")],
    "Sem disparos, sem dados de clientes": ["No email sent, no customer data", __("No email sent, no customer data", "onidea-email-designer")],
    "Disponível para publicação": ["Ready for publication", __("Ready for publication", "onidea-email-designer")],
    "Publicação segura": ["Safe publication", __("Safe publication", "onidea-email-designer")],
    "Não compatível": ["Not supported", __("Not supported", "onidea-email-designer")],
    "Dados de exemplo": ["Sample data", __("Sample data", "onidea-email-designer")],
    "Gerencie os modelos publicados.": ["Manage published templates.", __("Manage published templates.", "onidea-email-designer")],
    "Ativar os modelos publicados nos próximos e-mails compatíveis do WooCommerce? Valide primeiro em ambiente de testes.": [
      "Enable published templates for the next supported WooCommerce emails? Test them on a staging site first.",
      __(
        "Enable published templates for the next supported WooCommerce emails? Test them on a staging site first.",
        "onidea-email-designer"
      )
    ],
  };
  const tr = value => {
    const text = String(value ?? '');
    const entry = Object.prototype.hasOwnProperty.call(uiText, text) ? uiText[text] : null;
    if (!entry)
      return text;
    return uiLocale.startsWith('pt') && entry[0] === entry[1] ? text : entry[1];
  };
  const clone = v => JSON.parse(JSON.stringify(v));
  const uid = () => 'b-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  const icon = name => '<span aria-hidden="true" class="dashicons dashicons-' + name + '"></span>';
  const categories = {
    logo: ['Logotipo', 'format-image', 'Identidade'],
    heading: ['Título', 'heading', 'Conteúdo'],
    text: ['Texto', 'editor-alignleft', 'Conteúdo'],
    image: ['Imagem', 'format-image', 'Conteúdo'],
    button: ['Botão', 'button', 'Conteúdo'],
    divider: ['Divisor', 'minus', 'Estrutura'],
    space: ['Espaçamento', 'sort', 'Estrutura'],
    footer: ['Rodapé', 'align-center', 'Estrutura'],
    support: ['Atendimento', 'admin-comments', 'Conteúdo'],
    html: ['HTML personalizado', 'editor-code', 'Conteúdo'],
    timeline: ['Linha do tempo', 'clock', 'WooCommerce'],
    tracking: ['Rastreamento', 'location-alt', 'WooCommerce'],
    social: ['Redes sociais', 'share', 'Identidade'],
    store_footer: ['Rodapé institucional', 'admin-site-alt3', 'Identidade'],
    native: ['Conteúdo WooCommerce', 'cart', 'WooCommerce']
  };
  const groups = ['Identidade', 'Conteúdo', 'Estrutura', 'WooCommerce'];
  const emails = Object.values(cfg.emails || {});
  const models = clone(cfg.models || {});
  const contexts = clone(cfg.contexts || {});
  const samples = clone(cfg.samples || {});
  let healthReport = null;
  let live = Object.assign({enabled: false, published: {}, eligible: [], last: {}, ready: false}, clone(cfg.live || {}));
  const presetFor = key => cfg.presets.find(p => p.key === key) || cfg.presets[0];
  let theme = Object.assign({key: cfg.presets[0].key, settings: {}, configured: false}, clone(cfg.theme || {}));
  let themeDraft = Object.assign({}, cfg.defaults, presetFor(theme.key).settings, theme.settings);
  let themeDirty = false;
  const usesGlobal = id => !models[id] || models[id].use_global === true;
  const contextOf = id => contexts[id]
    || {
    label: 'Notificação',
    family: 'generic',
    known: null,
    timeline: true,
    tracking: true,
    variables: (cfg.variables || []).map(v => v.key),
    guidance: ''
  };
  const compatible = (type, id=emailId) => type === 'timeline' ? contextOf(id).timeline : type === 'tracking' ? contextOf(id).tracking : true;
  const initial = emails.find(e => e.id === 'customer_processing_order') || emails[0];
  let emailId = initial ? initial.id : '';
  let previewEmailId = emailId,
  draftThemeKey = theme.key,
  libraryFilter = cfg.presets.some(p => p.collection === 'atelier') ? 'atelier' : 'all',
  libraryQuery = '';
  let active = 'editor',
  device = 'desktop',
  leftTab = 'elements',
  selected = null,
  properties = 'content';
  let editorHeight = '1000',
  model = null,
  base = '',
  history = [],
  future = [],
  busy = false,
  drag = null,
  modal = null;
  const sample = (id=emailId) => samples[id]
    || {
    kind: 'generic',
    message: 'Conteúdo de exemplo.',
    customer: 'Maria Oliveira',
    first: 'Maria',
    order: '1024',
    total: 'R$ 164,90',
    date: '01/01/2026'
  };
  const currentEmail = () => cfg.emails[emailId] || {};
  const signature = m => JSON.stringify(m);
  const dirty = () => !!model && signature(model) !== base;
  const hex = (v, fallback) => /^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(v || '') ? v : fallback;
  const num = (v, min, max, fallback) => Number.isFinite(Number(v)) && v !== '' ? Math.max(min, Math.min(max, Number(v))) : fallback;
  const url = v => {
    try {
      const u = new URL(String(v));
      return ['https:', 'http:'].includes(u.protocol) && !u.username && !u.password
        ? u.href
        : '';
    } catch (_) {
      return '';
    }
  };
  const font = v => ['Arial', 'Verdana', 'Georgia', 'Tahoma', 'Trebuchet MS'].includes(v) ? v : 'Arial';
  const al = v => ['left', 'center', 'right'].includes(v) ? v : 'left';
  const tokenValues = (settings, id=emailId) => {
    const s = sample(id),
    values = {
      ...(s.vars || {}),
      customer_name: s.customer,
      customer_first_name: s.first,
      order_number: s.order,
      order_total: s.total,
      site_name: settings.brand || cfg.defaults.brand,
      date: s.date
    };
    if (s.allowed)
      for (const v of cfg.variables || []) {
        if (!s.allowed.includes(v.key)
          || !Object.prototype.hasOwnProperty.call(values, v.key))
          values[v.key] = ['order_url', 'tracking_url', 'payment_url', 'website_url'].includes(v.key) ? '' : '—';
      }return values;
  };
  const tokens = (str, settings, escapeValues=false, id=emailId) => {
    const values = tokenValues(settings, id);
    return String(str || '').replace(
      /\{\{([a-z_]+)\}\}/g,
      (match, k) => Object.prototype.hasOwnProperty.call(values, k)
        ? (escapeValues ? esc(values[k]) : values[k])
        : match
    );
  };
  const styleBg = (obj, key, fallback) => {
    const start = hex(obj[key], fallback), end = hex(obj[key + '_end'], start);
    return 'background-color:' + start + ';'
      + (obj[key + '_mode'] === 'gradient'
      ? 'background-image:linear-gradient(' + num(obj[key + '_angle'], 0, 360, 135) + 'deg,'
      + start
      + ','
      + end
      + ');'
      : '');
  };
  const styleBorder = (obj, key='radius') => 'border:' + num(obj.border_width, 0, 8, 0) + 'px solid '
    + hex(obj.border_color, '#dce3e9')
    + ';border-radius:'
    + num(obj[key], 0, 48, 0)
    + 'px;';
  const blockBg = (b, s) => b.type === 'button' || (!b.bg && b.bg_mode !== 'gradient')
    ? 'background-color:transparent;'
    : styleBg(b, 'bg', hex(s.surface, '#fff'));
  const varCatalog = cfg.variables
    || ['customer_first_name', 'customer_name', 'order_number', 'order_total', 'site_name', 'date'].map(key => ({key, label: key, group: 'Variáveis'}));
  function blockOf(type, fields = {}) {
    return Object.assign({}, cfg.blockDefaults[type], fields, {type, id: fields.id || uid()});
  }
  const omitImage = (p, b, ctx, id) => b.type === 'image' && ctx
    && ((p.key === 'delivery-connect' && !ctx.timeline && !ctx.tracking)
    || (p.key === 'maison-editorial' && !ctx.timeline && !ctx.tracking
    && id !== 'customer_completed_order'));
  function fromPreset(p, keep = null, visual = null, id=emailId) {
    const ctx = contexts[id];
    const settings = Object.assign(
      {},
      cfg.defaults,
      p.settings,
      visual || {},
      {
        name: p.name,
        theme_key: p.key,
        subject: ctx?.subject || cfg.emails[id]?.title || '',
        preheader: ctx?.preheader || ''
      }
    );
    if (keep)
      Object.assign(
        settings,
        {brand: keep.brand, logo: keep.logo, subject: keep.subject, preheader: keep.preheader}
      );
    let blocks = p.blocks.map(b => blockOf(b.type, b));
    if (visual && Number(visual.logo_width) > 0)
      blocks.forEach(b => {
        if (b.type === 'logo')
          b.image_width = num(visual.logo_width, 0, 720, 0);
      });
    // Theme colors that matched the original accent inherit the customized global accent.
    if (visual && p.settings.accent && settings.accent !== p.settings.accent)
      blocks.forEach(b => {
        for (const k of ['bg', 'color', 'border_color', 'bg_end'])
          if (b[k] === p.settings.accent)
            b[k] = settings.accent;
      });
    if (ctx) {
      blocks = blocks.filter(b => compatible(b.type, id) && !omitImage(p, b, ctx, id) && !(b.type === 'button' && !ctx.cta));
      let heading = blocks.find(b => b.type === 'heading' && b.text !== '{{site_name}}');
      if (!heading) {
        heading = blockOf('heading', {text: ctx.headline, align: 'left', size: 25, pad: 20});
        const at = Math.max(0, blocks.findIndex(b => b.type === 'text' || b.type === 'native'));
        blocks.splice(at, 0, heading);
      }
      else heading.text = ctx.headline;
      const nativeAt = blocks.findIndex(b => b.type === 'native');
      const intro = blocks.find((b, i) => b.type === 'text' && i < nativeAt);
      if (intro)
        intro.text = ctx.intro;
      else blocks.splice(
        blocks.indexOf(heading) + 1,
        0,
        blockOf('text', {text: ctx.intro, align: heading.align, size: 15, pad: 18})
      );
      for (const b of blocks) {
        if (b.type === 'button') {
          b.text = ctx.cta;
          b.url = ctx.cta_url || '{{website_url}}';
        }
        if (b.type === 'support')
          b.text = 'Precisa de ajuda? Nossa equipe está à disposição.';
        if (b.type === 'timeline') {
          b.text = ctx.tracking ? 'Jornada da entrega' : 'Etapas do pedido';
          (ctx.step_labels || []).forEach((label, i) => b['step_' + (i + 1)] = label);
          b.active_step = ctx.active_step || 2;
        }
      }
    }
    return {settings, blocks};
  }
  function globalModel(id=emailId) {
    return fromPreset(presetFor(theme.key), null, theme.settings, id);
  }
  // Batch publication uses saved theme/individual drafts, never the open unsaved editor.
  function storedModel(id) {
    const saved = models[id];
    return saved && !usesGlobal(id) && Array.isArray(saved.blocks)
      ? {
      settings: Object.assign({}, cfg.defaults, saved.settings),
      blocks: saved.blocks.map(b => blockOf(b.type, b))
    }
      : globalModel(id);
  }
  function load(id) {
    emailId = id;
    if (!id) {
      model = null;
      return;
    }
    model = storedModel(id);
    base = signature(model);
    history = [];
    future = [];
    selected = null;
    properties = 'content';
  }
  if (emailId)
    load(emailId);
  const selectedBlock = () => model && model.blocks.find(b => b.id === selected);
  const selectedName = () => selectedBlock() ? categories[selectedBlock().type][0] : 'Estilo do e-mail';
  const button = (action, label, glyph, cls='', extra='') => '<button type="button" class="onidemde-btn ' + cls + '" data-action="' + action
    + '" '
    + extra
    + '>'
    + (glyph ? icon(glyph) : '')
    + '<span>'
    + esc(tr(label))
    + '</span></button>';
  const iconButton = (action, label, glyph, extra='') => '<button type="button" class="onidemde-icon-btn" data-action="' + action
    + '" title="'
    + esc(tr(label))
    + '" aria-label="'
    + esc(tr(label))
    + '" '
    + extra
    + '>'
    + icon(glyph)
    + '</button>';
  const opt = (value, label, checked) => '<option value="' + esc(value) + '" ' + (checked ? 'selected' : '') + '>' + esc(label) + '</option>';
  const field = (label, key, value, kind='text', extra='') => '<label class="onidemde-field"><span>' + esc(tr(label))
    + '</span><input data-field="'
    + key
    + '" type="'
    + kind
    + '" value="'
    + esc(value)
    + '" '
    + extra
    + '></label>';
  const textarea = (label, key, value) => '<label class="onidemde-field"><span>' + esc(tr(label))
    + '</span><textarea data-field="'
    + key
    + '" rows="4" maxlength="3000">'
    + esc(value)
    + '</textarea></label>';
  const selectField = (label, key, value, choices) => '<label class="onidemde-field"><span>' + esc(tr(label))
    + '</span><select data-field="'
    + key
    + '">'
    + choices.map(([v, l]) => opt(v, tr(l), v === value)).join('')
    + '</select></label>';
  const colorField = (label, key, value, fallback, inherit=false) => '<div class="onidemde-field"><span>' + esc(tr(label))
    + '</span><div class="onidemde-color"><input aria-label="'
    + esc(tr(label))
    + '" type="color" data-field="'
    + key
    + '" value="'
    + hex(value, fallback).replace(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i, '#$1$1$2$2$3$3')
    + '"><code>'
    + esc(value || 'Padrão')
    + '</code>'
    + (inherit
    ? '<button type="button" data-action="clear-color" data-key="' + key
    + '" title="Herdar padrão" aria-label="Herdar padrão">'
    + icon('image-rotate')
    + '</button>'
    : '')
    + '</div></div>';
  const rangeField = (label, key, value, min, max, unit='px') => '<label class="onidemde-field"><span>' + esc(tr(label)) + ' <output>'
    + esc(value)
    + ' '
    + esc(unit)
    + '</output></span><input data-field="'
    + key
    + '" data-unit="'
    + esc(unit)
    + '" type="range" value="'
    + esc(value)
    + '" min="'
    + min
    + '" max="'
    + max
    + '"></label>';
  const gradientField = (label, obj, key, fallback, inherit=false) => {
    const mode = obj[key + '_mode'] === 'gradient' ? 'gradient' : 'solid';
    return '<div class="onidemde-gradient-control"><div class="onidemde-gradient-top"><strong>'
      + esc(tr(label))
      + '</strong><div class="onidemde-segment">'
      + ['solid', 'gradient'].map(v => '<button type="button" data-action="gradient-mode" data-key="' + key
      + '" data-value="'
      + v
      + '" class="'
      + (mode === v ? 'is-active' : '')
      + '">'
      + (v === 'solid' ? 'Sólido' : 'Gradiente')
      + '</button>').join('')
      + '</div></div><div class="onidemde-gradient-swatch" data-gradient-swatch="'
      + key
      + '" style="'
      + styleBg(obj, key, fallback)
      + '"></div>'
      + colorField(mode === 'gradient' ? 'Cor inicial' : 'Cor', key, obj[key], fallback, inherit)
      + (mode === 'gradient'
      ? colorField('Cor final', key + '_end', obj[key + '_end'], fallback)
      + rangeField('Direção', key + '_angle', obj[key + '_angle'], 0, 360, '°')
      : '')
      + '</div>';
  };
  const alignment = b => '<div class="onidemde-field"><span>' + esc(tr('Alinhamento'))
    + '</span><div class="onidemde-align-options">'
    + [
    ['left', 'Esquerda', 'editor-alignleft'],
    ['center', 'Centro', 'editor-aligncenter'],
    ['right', 'Direita', 'editor-alignright']
  ].map(([v, l, i]) => '<button type="button" data-action="align" data-value="' + v + '" class="'
    + (b.align === v ? 'is-active' : '')
    + '" title="'
    + esc(tr(l))
    + '" aria-label="'
    + esc(tr(l))
    + '" aria-pressed="'
    + (b.align === v ? 'true' : 'false')
    + '">'
    + icon(i)
    + '<small>'
    + esc(tr(l))
    + '</small></button>').join('')
    + '</div></div>';
  const pictureWidth = (b, logo=false) => {
    const n = Math.round(num(b.image_width, 0, 720, 0));
    return n > 0 ? n + 'px' : logo ? '180px' : '100%';
  };
  function imageSizeField(b) {
    const v = Math.round(num(b.image_width, 0, 720, 0));
    return '<div class="onidemde-image-size onidemde-field"><span>Tamanho da '
      + (b.type === 'logo' ? 'logo' : 'imagem')
      + ' <small>'
      + (v === 0 ? 'Automático' : v + ' px')
      + '</small></span><div class="onidemde-image-size-row"><input type="range" min="0" max="720" step="1" aria-label="Largura da imagem" data-field="image_width" value="'
      + v
      + '"><input type="number" min="0" max="720" step="1" aria-label="Largura em pixels" data-field="image_width" value="'
      + v
      + '"></div><p class="onidemde-help">0 = automático ('
      + (b.type === 'logo' ? '180 px' : 'largura disponível')
      + '). A proporção é preservada.</p></div>';
  }
  const previewPolicy = '<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src https: http:; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\';">';
  function isolatedPreview(html) {
    const value = String(html || '');
    return /<head(?:\s[^>]*)?>/i.test(value)
      ? value.replace(/<head(?:\s[^>]*)?>/i, m => m + previewPolicy)
      : '<!doctype html><html><head>' + previewPolicy + '</head><body>' + value
      + '</body></html>';
  }
  const help = t => '<p class="onidemde-help">' + esc(tr(t)) + '</p>';
  function header() {
    const items = [
      ['editor', 'Editor visual', 'layout'],
      ['emails', 'E-mails', 'email-alt2'],
      ['templates', 'Temas e modelos', 'screenoptions'],
      ['publication', 'Publicação', 'upload'],
      ['health', 'Diagnóstico', 'shield-alt']
    ];
    return '<header class="onidemde-header"><div class="onidemde-header-main"><div class="onidemde-brand"><div class="onidemde-brand-symbol">'
      + icon('email-alt2')
      + '</div><div><h1>Onidea <span>Email Designer</span></h1><p>Professional Email Builder for WooCommerce</p></div></div><div class="onidemde-header-right"><span class="onidemde-mode"><i></i> '
      + esc(tr(live.enabled
      ? (live.ready ? 'Integração ativa' : 'Integração bloqueada')
      : 'Integração desativada'))
      + '</span><span class="onidemde-version">'
      + esc(releaseVersion)
      + '</span></div></div><nav class="onidemde-nav" aria-label="Menu do plugin">'
      + items.map(([id, label, glyph]) => '<button data-action="nav" data-value="' + id + '" type="button" class="'
      + (active === id ? 'is-active' : '')
      + '" '
      + (active === id ? 'aria-current="page"' : '')
      + '>'
      + icon(glyph)
      + esc(tr(label))
      + '</button>').join('')
      + '</nav></header>';
  }
  function toolbar() {
    return '<section class="onidemde-toolbar"><div class="onidemde-toolbar-main"><div class="onidemde-type"><label for="onidemde-email-select">'
      + esc(tr('Tipo de e-mail'))
      + '</label><select id="onidemde-email-select" '
      + (busy ? 'disabled' : '')
      + '>'
      + emails.map(e => opt(e.id, e.title, e.id === emailId)).join('')
      + '</select></div><div class="onidemde-toolbar-sep"></div><div class="onidemde-history">'
      + iconButton('undo', 'Desfazer', 'undo', history.length ? '' : 'disabled')
      + iconButton('redo', 'Refazer', 'redo', future.length ? '' : 'disabled')
      + '</div><div class="onidemde-device" aria-label="Tamanho da prévia"><button data-action="device" data-value="desktop" type="button" class="'
      + (device === 'desktop' ? 'is-active' : '')
      + '" title="Desktop" aria-label="Desktop">'
      + icon('desktop')
      + '</button><button data-action="device" data-value="mobile" type="button" class="'
      + (device === 'mobile' ? 'is-active' : '')
      + '" title="Mobile" aria-label="Mobile">'
      + icon('smartphone')
      + '</button></div></div><div class="onidemde-toolbar-actions"><span id="onidemde-save-status" class="onidemde-save-status"></span>'
      + button('code', 'HTML', 'editor-code', 'onidemde-secondary')
      + button('preview', 'Prévia HTML', 'visibility', 'onidemde-ghost')
      + button('test', 'Enviar teste', 'email-alt2', 'onidemde-secondary')
      + button('save', 'Salvar individual', 'saved', 'onidemde-primary')
      + '</div></section>';
  }
  function leftPanel() {
    return '<aside class="onidemde-sidebar onidemde-left"><div class="onidemde-panel-head"><h2>'
      + esc(tr('Construção'))
      + '</h2><p>Adicione e organize componentes.</p></div><div class="onidemde-panel-tabs"><button data-action="left-tab" data-value="elements" class="'
      + (leftTab === 'elements' ? 'is-active' : '')
      + '">'
      + esc(tr('Elementos'))
      + '</button><button data-action="left-tab" data-value="structure" class="'
      + (leftTab === 'structure' ? 'is-active' : '')
      + '">Camadas <span>'
      + model.blocks.length
      + '</span></button></div><div class="onidemde-panel-scroll">'
      + (leftTab === 'elements'
      ? groups.map(g => '<section class="onidemde-component-group"><h3>' + esc(tr(g))
      + '</h3><div class="onidemde-elements">'
      + Object.entries(categories).filter(([, a]) => a[2] === g).map(([type, a]) => '<button data-action="add" data-tone="'
      + (a[2] === 'Identidade'
      ? 'teal'
      : a[2] === 'Estrutura'
      ? 'gold'
      : a[2] === 'WooCommerce'
      ? 'violet'
      : type === 'html' ? 'indigo' : type === 'image' ? 'green' : type === 'button' ? 'orange' : 'blue')
      + '" data-type="'
      + type
      + '" '
      + (type === 'native'
      ? 'disabled title="Já presente no modelo"'
      : !compatible(type)
      ? 'disabled title="Incompatível com o perfil da notificação"'
      : 'draggable="true" data-drag-type="' + type
      + '" title="Arraste ou clique para inserir"')
      + ' class="onidemde-element"><span class="onidemde-element-icon">'
      + icon(a[1])
      + '</span><span>'
      + esc(tr(a[0]))
      + '</span>'
      + (type === 'native' ? icon('lock') : '')
      + '</button>').join('')
      + '</div></section>').join('')
      : '<div class="onidemde-layer-list">'
      + model.blocks.map((b, i) => '<button draggable="true" data-drag-id="' + esc(b.id)
      + '" data-action="select" data-id="'
      + esc(b.id)
      + '" class="onidemde-layer '
      + (selected === b.id ? 'is-active' : '')
      + '">'
      + icon('menu')
      + icon(categories[b.type][1])
      + '<span>'
      + esc(tr(categories[b.type][0]))
      + '</span><small>'
      + (i + 1)
      + '</small></button>').join('')
      + '</div>')
      + '</div><div class="onidemde-panel-bottom">'
      + button(
      'nav',
      'Biblioteca de modelos',
      'screenoptions',
      'onidemde-secondary onidemde-full',
      'data-value="templates"'
    )
      + '<p>'
      + icon('info-outline')
      + ' Clique ou arraste os elementos.</p></div></aside>';
  }
  function nativePalette(settings, b={}) {
    const rgbOf = value => {
      const c = hex(value, '#ffffff').replace(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i, '#$1$1$2$2$3$3');
      return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    };
    const surface = rgbOf(b.bg || settings.surface);
    if (settings.native_palette !== 'theme' || Math.min(...surface) < 220
      || b.bg_mode === 'gradient'
      || (!b.bg && settings.surface_mode === 'gradient'))
      return null;
    let ink = rgbOf(settings.accent);
    const tint = ink.map(v => Math.round(.08 * v + .92 * 255)), border = ink.map(v => Math.round(.23 * v + .77 * 255));
    const light = v => {
      v /= 255;
      return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
    };
    for (let i = 0; i < 12; i++) {
      if (.2126 * light(ink[0]) + .7152 * light(ink[1]) + .0722 * light(ink[2]) <= .14)
        break;
      ink = ink.map(v => Math.floor(v * .82));
    }
    const toHex = arr => '#' + arr.map(v => v.toString(16).padStart(2, '0')).join('');
    return {ink: toHex(ink), tint: toHex(tint), border: toHex(border)};
  }
  function nativeHTML(s, settings, b={}) {
    if (s.kind !== 'order')
      return '<p class="onidemde-native-message">' + esc(s.message) + '</p>';
    const palette = nativePalette(settings, b), accent = palette?.ink || hex(settings.accent, '#17475b');
    return '<div class="onidemde-native-variant native-'
      + (['standard', 'minimal', 'ledger', 'receipt', 'card', 'neutral'].includes(b.native_style)
      ? b.native_style
      : 'standard')
      + (palette ? ' onidemde-native-harmonized' : '')
      + '" style="--native-accent:'
      + accent
      + ';'
      + (palette ? '--native-tint:' + palette.tint + ';--native-border:' + palette.border + ';' : '')
      + '"><p class="onidemde-native-message">'
      + esc(s.message)
      + '</p><div class="onidemde-order-heading" style="color:'
      + accent
      + '">Pedido #'
      + esc(s.order)
      + ' <small>· '
      + esc(s.date)
      + '</small></div><table class="onidemde-order-table"><tbody><tr><td>Produto de exemplo × 1</td><td>R$ 149,90</td></tr><tr><td>Frete</td><td>R$ 15,00</td></tr><tr><th>Total</th><th>'
      + esc(s.total)
      + '</th></tr></tbody></table><div class="onidemde-address"><strong>Endereço de entrega (exemplo)</strong><br>Maria Oliveira<br>Rua Exemplo, 123 · Cidade / UF</div></div>';
  }
  const networks = [
    ['instagram', 'IG', 'Instagram', '#a94e81'],
    ['facebook', 'f', 'Facebook', '#4267a8'],
    ['youtube', '▶', 'YouTube', '#c44942'],
    ['linkedin', 'in', 'LinkedIn', '#316994'],
    ['whatsapp', 'WA', 'WhatsApp', '#28865a']
  ];
  function timelineHTML(b, s, id=emailId) {
    const current = num(b.active_step, 1, 4, 2), accent = hex(s.accent, '#17475b');
    return '<div class="onidemde-content-title">' + esc(tokens(b.text, s, false, id))
      + '</div><div class="onidemde-timeline" style="--track-accent:'
      + accent
      + '">'
      + [1, 2, 3, 4].map(i => '<div class="onidemde-timeline-step ' + (i <= current ? 'is-done' : '')
      + (i === current ? ' is-current' : '')
      + '"><span class="onidemde-step-mark">'
      + (i < current ? '✓' : i)
      + '</span><span class="onidemde-step-line"></span><span class="onidemde-step-label">'
      + esc(tokens(b['step_' + i], s, false, id))
      + '</span></div>').join('')
      + '</div><div class="onidemde-demo-label">Etapas de exemplo</div>';
  }
  function trackingHTML(b, s, id=emailId) {
    const vars = sample(id).vars || {};
    return '<div class="onidemde-content-title">' + esc(tokens(b.text, s, false, id))
      + '</div><table class="onidemde-tracking-table"><tbody>'
      + [
      ['Transportadora', 'shipping_carrier'],
      ['Código de rastreio', 'tracking_code'],
      ['Previsão de entrega', 'delivery_estimate']
    ].map(([label, key]) => '<tr><td>' + label + '</td><td><strong>' + esc(vars[key] || 'Não disponível')
      + '</strong></td></tr>').join('')
      + '</tbody></table>'
      + (b.button_text
      ? '<span class="onidemde-tracking-button" style="background:'
      + hex(s.accent, '#17475b')
      + '">'
      + esc(tokens(b.button_text, s, false, id))
      + '</span>'
      : '')
      + '<div class="onidemde-demo-label">Rastreio de exemplo</div>';
  }
  function socialHTML(b, s, id=emailId) {
    const enabled = networks.filter(n => url(b['social_' + n[0]]));
    const list = enabled.length ? enabled : networks;
    return '<div class="onidemde-content-title">' + esc(tokens(b.text, s, false, id))
      + '</div><div class="onidemde-social-icons" style="justify-content:'
      + (b.align === 'left' ? 'flex-start' : b.align === 'right' ? 'flex-end' : 'center')
      + '">'
      + list.map(([key, initial, name, color]) => '<div class="onidemde-social-item"><span style="background:' + color + '">'
      + esc(initial)
      + '</span><small>'
      + name
      + '</small></div>').join('')
      + '</div>'
      + (!enabled.length
      ? '<div class="onidemde-demo-label">Exemplo de redes · configure os links</div>'
      : '');
  }
  function storeFooterHTML(b, s, id=emailId) {
    const brand = s.brand || cfg.defaults.brand,
    website = url(tokens(b.url || '{{website_url}}', s, false, id)) || url(cfg.website);
    return '<div class="onidemde-store-footer-content"><strong>' + esc(brand)
      + '</strong>'
      + (b.text ? '<div>' + esc(tokens(b.text, s, false, id)).replace(/\n/g, '<br>') + '</div>' : '')
      + (website ? '<div class="onidemde-footer-site">' + esc(website) + '</div>' : '')
      + (b.footer_address ? '<div>' + esc(b.footer_address).replace(/\n/g, '<br>') + '</div>' : '')
      + (b.footer_email ? '<div>' + esc(b.footer_email) + '</div>' : '')
      + (b.footer_phone ? '<div>' + esc(b.footer_phone) + '</div>' : '')
      + '</div>';
  }
  function contentHTML(b, s, id=emailId) {
    if (!compatible(b.type, id))
      return '<div class="onidemde-context-omitted">' + icon('warning')
        + ' Componente preservado no rascunho, mas omitido da prévia e do teste para este perfil.</div>';
    const t = esc(tokens(b.text, s, false, id)).replace(/\n/g, '<br>');
    if (b.type === 'logo')
      return url(s.logo)
        ? '<img class="onidemde-email-logo" referrerpolicy="no-referrer" src="'
        + esc(url(s.logo))
        + '" alt="'
        + esc(s.brand)
        + '" style="width:'
        + pictureWidth(b, true)
        + ';max-width:100%;height:auto;">'
        : '<strong class="onidemde-logo-text">' + esc(s.brand || cfg.defaults.brand)
        + '</strong>';
    if (b.type === 'heading')
      return '<strong class="onidemde-email-heading">' + t + '</strong>';
    if (b.type === 'native')
      return nativeHTML(sample(id), s, b);
    if (b.type === 'timeline')
      return timelineHTML(b, s, id);
    if (b.type === 'tracking')
      return trackingHTML(b, s, id);
    if (b.type === 'social')
      return socialHTML(b, s, id);
    if (b.type === 'store_footer')
      return storeFooterHTML(b, s, id);
    if (b.type === 'image')
      return url(b.image)
        ? '<img class="onidemde-email-image" referrerpolicy="no-referrer" src="'
        + esc(url(b.image))
        + '" alt="'
        + esc(b.alt)
        + '" style="width:'
        + pictureWidth(b)
        + ';max-width:100%;height:auto;">'
        : '<div class="onidemde-image-placeholder">' + icon('format-image') + '<span>'
        + esc(tr('Selecionar imagem'))
        + '</span></div>';
    if (b.type === 'button')
      return '<span class="onidemde-email-button" style="'
        + styleBg(b, 'bg', hex(s.accent, '#17475b'))
        + styleBorder(b, 'button_radius')
        + 'color:'
        + hex(b.color, '#ffffff')
        + '">'
        + t
        + '</span>';
    if (b.type === 'html') {
      const fragment = tokens(b.html, s, true, id);
      const doc = '<!doctype html><html><head><meta charset="utf-8">' + previewPolicy
        + '<style>body{margin:0;font-family:'
        + font(s.font)
        + ',Arial,sans-serif;color:'
        + hex(b.color, hex(s.text, '#273649'))
        + ';font-size:'
        + num(b.size, 10, 48, 16)
        + 'px;text-align:'
        + al(b.align)
        + ';overflow-wrap:anywhere}img{max-width:100%;height:auto}</style></head><body>'
        + fragment
        + '</body></html>';
      return '<iframe class="onidemde-html-block-frame" title="Prévia isolada do componente HTML" referrerpolicy="no-referrer" sandbox srcdoc="'
        + esc(doc)
        + '" style="height:'
        + num(b.height, 4, 600, 150)
        + 'px" tabindex="-1"></iframe>';
    }
    if (b.type === 'divider')
      return '<div style="border-top:1px solid ' + hex(b.color, '#d9e2e8') + '"></div>';
    if (b.type === 'space')
      return '<div style="height:' + num(b.height, 4, 100, 20) + 'px"></div>';
    return t;
  }
  function canvasHTML() {
    const s = model.settings;
    return '<div class="onidemde-canvas-top"><div><span class="onidemde-dot"></span><strong>'
      + esc(tr('Área de edição'))
      + '</strong><span class="onidemde-canvas-caption"> · Dados de exemplo</span></div><div class="onidemde-canvas-controls"><label class="onidemde-height-control" title="Altura da área de edição">'
      + icon('sort')
      + '<select id="onidemde-editor-height" aria-label="Altura do editor">'
      + [
      ['900', '900 px'],
      ['1000', '1.000 px'],
      ['1200', '1.200 px'],
      ['1400', '1.400 px'],
      ['auto', 'Ajustar ao conteúdo']
    ].map(([v, l]) => opt(v, l, v === editorHeight)).join('')
      + '</select></label><button data-action="settings" class="onidemde-text-btn">'
      + icon('admin-generic')
      + ' Estilo geral</button></div></div><div class="onidemde-canvas-scroll"><div class="onidemde-email-shell '
      + (device === 'mobile' ? 'is-mobile' : '')
      + '" style="--email-width:'
      + num(s.width, 440, 720, 600)
      + 'px;'
      + styleBg(s, 'background', '#eef2f5')
      + '"><div class="onidemde-mail-head"><div><span>'
      + esc(tr('Assunto'))
      + '</span><strong>'
      + esc(tokens(s.subject || currentEmail().title, s))
      + '</strong></div><div><span>'
      + esc(tr('Prévia'))
      + '</span><small>'
      + esc(tokens(s.preheader || 'Sem preheader personalizado', s))
      + '</small></div></div><div class="onidemde-mail-body" style="'
      + styleBg(s, 'surface', '#fff')
      + styleBorder(s)
      + 'min-height:'
      + num(s.min_height, 0, 1200, 0)
      + 'px;font-family:'
      + esc(font(s.font))
      + ',Arial,sans-serif;color:'
      + hex(s.text, '#273649')
      + '">'
      + model.blocks.map((b, i) => '<div class="onidemde-drop" data-drop-index="' + i
      + '" title="Solte um elemento aqui"><span></span></div><div role="button" tabindex="0" aria-label="Editar '
      + esc(tr(categories[b.type][0]))
      + '" draggable="true" data-drag-id="'
      + esc(b.id)
      + '" data-action="select" data-id="'
      + esc(b.id)
      + '" class="onidemde-block '
      + (selected === b.id ? 'is-selected' : '')
      + '" style="'
      + blockBg(b, s)
      + (b.type === 'button' ? '' : styleBorder(b))
      + 'min-height:'
      + num(b.min_height, 0, 600, 0)
      + 'px;color:'
      + hex(b.color, hex(s.text, '#273649'))
      + ';font-size:'
      + num(b.size, 10, 48, 16)
      + 'px;padding:'
      + (b.type === 'space' ? 0 : num(b.pad, 0, 60, 16))
      + 'px;text-align:'
      + al(b.align)
      + ';font-weight:'
      + (b.weight === 'bold' ? 'bold' : 'normal')
      + '"><span class="onidemde-block-label">'
      + icon('move')
      + esc(tr(categories[b.type][0]))
      + (b.type === 'native' ? icon('lock') : '')
      + '</span><div class="onidemde-block-actions">'
      + iconButton('up', 'Mover acima', 'arrow-up-alt2', 'data-id="' + esc(b.id) + '"')
      + iconButton('down', 'Mover abaixo', 'arrow-down-alt2', 'data-id="' + esc(b.id) + '"')
      + (b.type === 'native'
      ? ''
      : iconButton('duplicate', 'Duplicar', 'admin-page', 'data-id="' + esc(b.id) + '"')
      + iconButton('delete', 'Excluir', 'trash', 'data-id="' + esc(b.id) + '"'))
      + '</div><div class="onidemde-block-content" style="width:'
      + num(b.content_width, 20, 100, 100)
      + '%;margin:'
      + (b.align === 'center' ? '0 auto' : b.align === 'right' ? '0 0 0 auto' : '0 auto 0 0')
      + '">'
      + contentHTML(b, s)
      + '</div></div>').join('')
      + '<div class="onidemde-drop onidemde-drop-end" data-drop-index="'
      + model.blocks.length
      + '"><span></span></div></div><div class="onidemde-canvas-note">'
      + icon('lock')
      + ' '
      + esc(tr('Prévia ilustrativa · confira a publicação para envios reais'))
      + '</div></div></div>';
  }
  function generalProps(s) {
    return '<div class="onidemde-prop-title">Modelo</div>'
      + field('Nome do modelo', 'name', s.name, 'text', 'maxlength="100"')
      + field('Nome da marca', 'brand', s.brand, 'text', 'maxlength="100"')
      + field('URL do logotipo', 'logo', s.logo, 'url', 'placeholder="https://…"')
      + button('media-logo', 'Selecionar logotipo', 'format-image', 'onidemde-secondary onidemde-full')
      + '<div class="onidemde-prop-title">Mensagens</div>'
      + field('Assunto (somente teste)', 'subject', s.subject, 'text', 'maxlength="200"')
      + field('Preheader', 'preheader', s.preheader, 'text', 'maxlength="200"')
      + help('O assunto e o título enviados, assim como o idioma do conteúdo nativo, seguem o WooCommerce.')
      + '<div class="onidemde-prop-title">Aparência</div>'
      + colorField('Cor de destaque', 'accent', s.accent, '#17475b')
      + gradientField('Fundo externo', s, 'background', '#eef2f5')
      + gradientField('Fundo do conteúdo', s, 'surface', '#ffffff')
      + colorField('Cor do texto', 'text', s.text, '#273649')
      + selectField(
      'Conteúdo WooCommerce',
      'native_palette',
      s.native_palette || 'original',
      [['original', 'Manter cores originais'], ['theme', 'Harmonizar com o tema']]
    )
      + help('Harmoniza títulos e tabelas reconhecidas em superfícies claras. Dados e links permanecem protegidos.')
      + selectField(
      'Fonte',
      'font',
      s.font,
      ['Arial', 'Verdana', 'Georgia', 'Tahoma', 'Trebuchet MS'].map(x => [x, x])
    )
      + rangeField('Largura do e-mail', 'width', s.width, 440, 720)
      + rangeField('Altura mínima', 'min_height', s.min_height, 0, 1200)
      + '<div class="onidemde-prop-title">Bordas do e-mail</div>'
      + rangeField('Raio dos cantos', 'radius', s.radius, 0, 48)
      + rangeField('Espessura', 'border_width', s.border_width, 0, 8)
      + colorField('Cor da borda', 'border_color', s.border_color, '#dce3e9')
      + '<div class="onidemde-prop-title">'
      + esc(tr('Variáveis'))
      + '</div>'
      + help('Use as variáveis no assunto e nos textos.')
      + variables();
  }
  function variables() {
    const ctx = contextOf(emailId),
    list = contexts[emailId] ? varCatalog.filter(v => ctx.variables.includes(v.key)) : varCatalog;
    const groups = [...new Set(list.map(v => v.group))];
    const phrases = [];
    if (ctx.variables.includes('delivery_business_days'))
      phrases.push('Previsão de entrega: até {{delivery_business_days}} dias úteis.');
    if (ctx.variables.includes('dispatch_business_days'))
      phrases.push('Prazo estimado para expedição: {{dispatch_business_days}} dias úteis.');
    if (ctx.variables.includes('payment_due_date'))
      phrases.push('Data de vencimento: {{payment_due_date}}.');
    if (ctx.variables.includes('payment_due_days'))
      phrases.push('Prazo para pagamento: {{payment_due_days}} dia(s).');
    if (ctx.variables.includes('customer_first_name'))
      phrases.push('Olá, {{customer_first_name}}!');
    return '<div class="onidemde-variable-panel">'
      + (contexts[emailId]
      ? '<p class="onidemde-help">Variáveis do e-mail. Dados de integração são ilustrativos.</p>'
      : '')
      + (phrases.length
      ? '<div class="onidemde-phrase-list"><strong>Sugestões de texto</strong>'
      + phrases.map(v => '<button type="button" data-action="insert-var" data-value="' + esc(v) + '">'
      + icon('plus-alt2')
      + '<span>'
      + esc(v)
      + '</span></button>').join('')
      + '</div>'
      : '')
      + '<input type="search" class="onidemde-variable-search" aria-label="Buscar variável" placeholder="Buscar variável…"><div class="onidemde-vars-groups">'
      + groups.map(g => '<section class="onidemde-variable-group"><h4>' + esc(g) + '</h4>'
      + list.filter(v => v.group === g).map(v => '<div class="onidemde-variable-row" data-search="'
      + esc((v.label + ' ' + v.key).toLowerCase())
      + '"><button type="button" class="onidemde-variable-insert" data-action="insert-var" data-value="{{'
      + esc(v.key)
      + '}}" title="Inserir variável"><strong>'
      + esc(v.label)
      + (v.integration ? ' <span class="onidemde-integration-label">Integração</span>' : '')
      + '</strong><code>{{'
      + esc(v.key)
      + '}}</code></button>'
      + iconButton('copy-var', 'Copiar variável', 'admin-page', 'data-value="{{' + esc(v.key) + '}}"')
      + '</div>').join('')
      + '</section>').join('')
      + '</div></div>';
  }
  function blockProps(b) {
    const s = model.settings;
    if (properties === 'style') {
      return '<div class="onidemde-prop-title">Estilo do componente</div>' + alignment(b)
        + colorField(
        b.type === 'button'
          ? 'Texto do botão'
          : b.type === 'divider' ? 'Cor da linha' : 'Cor do texto',
        'color',
        b.color,
        b.type === 'button' ? '#ffffff' : b.type === 'divider' ? '#d9e2e8' : s.text,
        true
      )
        + gradientField(
        b.type === 'button' ? 'Fundo do botão' : 'Fundo',
        b,
        'bg',
        b.type === 'button' ? s.accent : s.surface,
        true
      )
        + rangeField('Tamanho da fonte', 'size', b.size, 10, 48)
        + selectField('Peso', 'weight', b.weight, [['normal', 'Regular'], ['bold', 'Negrito']])
        + '<div class="onidemde-prop-title">'
        + esc(tr('Dimensões'))
        + '</div>'
        + rangeField('Largura do conteúdo', 'content_width', b.content_width, 20, 100, '%')
        + (['logo', 'image'].includes(b.type) ? imageSizeField(b) : '')
        + rangeField('Altura mínima', 'min_height', b.min_height, 0, 600)
        + rangeField('Espaçamento interno', 'pad', b.pad, 0, 60)
        + (b.type === 'space' ? rangeField('Altura', 'height', b.height, 4, 100) : '')
        + '<div class="onidemde-prop-title">Bordas</div>'
        + rangeField(
        'Raio dos cantos',
        b.type === 'button' ? 'button_radius' : 'radius',
        b.type === 'button' ? b.button_radius : b.radius,
        0,
        b.type === 'button' ? 40 : 48
      )
        + rangeField('Espessura', 'border_width', b.border_width, 0, 8)
        + colorField('Cor da borda', 'border_color', b.border_color, '#dce3e9')
        + help('O gradiente usa a cor inicial como fallback em clientes de e-mail incompatíveis.');

    }
    if (b.type === 'html')
      return '<div class="onidemde-prop-title">Código do componente</div>'
        + button('edit-code', 'Editar código HTML', 'editor-code', 'onidemde-primary onidemde-full')
        + help('HTML isolado. Tags ativas, scripts e atributos inseguros são removidos ao salvar ou gerar a prévia.')
        + rangeField('Altura da prévia do bloco', 'height', b.height, 40, 600)
        + '<div class="onidemde-prop-title">'
        + esc(tr('Variáveis'))
        + '</div>'
        + variables();
    if (b.type === 'native')
      return selectField(
        'Estilo do resumo',
        'native_style',
        b.native_style || 'standard',
        [
          ['standard', 'Padrão'],
          ['minimal', 'Minimalista'],
          ['ledger', 'Executivo'],
          ['receipt', 'Recibo'],
          ['card', 'Cartão'],
          ['neutral', 'Neutro']
        ]
      )
        + '<div class="onidemde-protected">'
        + icon('lock')
        + '<strong>'
        + esc(tr('Conteúdo protegido'))
        + '</strong><p>Conteúdo original do WooCommerce. Pode ser movido, mas não excluído ou duplicado.</p></div>'
        + help('Os estilos do resumo são apenas para prévia. As cores nativas podem ser harmonizadas no estilo geral.');
    if (b.type === 'logo')
      return field('URL do logotipo', 'logo', s.logo, 'url', 'data-scope="settings" placeholder="https://…"')
        + button('media-logo', 'Selecionar logotipo', 'format-image', 'onidemde-secondary onidemde-full')
        + field('Nome da marca', 'brand', s.brand, 'text', 'data-scope="settings" maxlength="100"')
        + imageSizeField(b)
        + help('A imagem da logo é compartilhada, mas o tamanho é independente em cada componente.');
    if (b.type === 'image')
      return field('URL da imagem', 'image', b.image, 'url', 'placeholder="https://…"')
        + button('media-image', 'Biblioteca de mídia', 'format-image', 'onidemde-secondary onidemde-full')
        + field('Texto alternativo', 'alt', b.alt, 'text', 'maxlength="150"')
        + imageSizeField(b)
        + help('Use texto alternativo descritivo e imagens leves.');
    if (b.type === 'timeline')
      return field('Título', 'text', b.text, 'text', 'maxlength="100"')
        + selectField(
        'Etapa destacada (exemplo)',
        'active_step',
        String(b.active_step),
        [['1', '1 · ' + b.step_1], ['2', '2 · ' + b.step_2], ['3', '3 · ' + b.step_3], ['4', '4 · ' + b.step_4]]
      )
        + [1, 2, 3, 4].map(i => field('Etapa ' + i, 'step_' + i, b['step_' + i], 'text', 'maxlength="60"')).join('')
        + help('Etapas ilustrativas, não usadas nos envios reais.');
    if (b.type === 'tracking')
      return field('Título', 'text', b.text, 'text', 'maxlength="100"')
        + field('Texto do botão', 'button_text', b.button_text, 'text', 'maxlength="100"')
        + field('Link', 'url', b.url, 'text', 'placeholder="{{tracking_url}}"')
        + help('Dados ilustrativos; este bloco não é usado nos envios reais.')
        + variables();
    if (b.type === 'social')
      return field('Título', 'text', b.text, 'text', 'maxlength="100"')
        + networks.map(([key, initial, name]) => field(name, 'social_' + key, b['social_' + key], 'url', 'placeholder="https://…"')).join('')
        + help('Informe somente as redes que deseja exibir. Sem links, aparecem ícones demonstrativos sem destino.');
    if (b.type === 'store_footer')
      return textarea('Mensagem do rodapé', 'text', b.text)
        + field('Site', 'url', b.url, 'text', 'placeholder="{{website_url}}"')
        + textarea('Endereço (opcional)', 'footer_address', b.footer_address)
        + field('E-mail de contato', 'footer_email', b.footer_email, 'email', 'maxlength="150"')
        + field('Telefone (opcional)', 'footer_phone', b.footer_phone, 'text', 'maxlength="60"')
        + help('Sem URL personalizada, usa o endereço da loja.')
        + variables();
    if (b.type === 'divider')
      return help('Altere a cor e o espaçamento na aba Estilo.');
    if (b.type === 'space')
      return rangeField('Altura', 'height', b.height, 4, 100);
    return alignment(b)
      + textarea(b.type === 'button' ? 'Rótulo do botão' : 'Texto', 'text', b.text)
      + (b.type === 'button'
      ? field('Destino do botão', 'url', b.url, 'text', 'placeholder="https://… ou {{order_url}}"')
      + help('Use links disponíveis no perfil, como {{order_url}}, {{payment_url}}, {{tracking_url}} ou {{website_url}}. Sem endereço, aponta para a loja.')
      : '')
      + '<div class="onidemde-prop-title">'
      + esc(tr('Variáveis disponíveis'))
      + '</div>'
      + variables();
  }
  function inspectorHTML() {
    const b = selectedBlock();
    return '<aside class="onidemde-sidebar onidemde-right"><div class="onidemde-panel-head onidemde-inspector-head"><div class="onidemde-inspector-icon">'
      + icon(b ? categories[b.type][1] : 'admin-customizer')
      + '</div><div><h2>'
      + esc(tr(selectedName()))
      + '</h2><p>'
      + (b ? 'Propriedades do elemento' : 'Identidade e configurações')
      + '</p></div>'
      + (b ? iconButton('settings', 'Estilo geral', 'admin-generic') : '')
      + '</div>'
      + (b
      ? '<div class="onidemde-panel-tabs"><button data-action="properties" data-value="content" class="'
      + (properties === 'content' ? 'is-active' : '')
      + '">'
      + esc(tr('Conteúdo'))
      + '</button><button data-action="properties" data-value="style" class="'
      + (properties === 'style' ? 'is-active' : '')
      + '">'
      + esc(tr('Estilo'))
      + '</button></div>'
      : '')
      + '<div class="onidemde-panel-scroll onidemde-inspector-fields">'
      + (b ? blockProps(b) : generalProps(model.settings))
      + '</div>'
      + (b
      ? '<div class="onidemde-panel-bottom">'
      + button('settings', 'Estilo geral', 'admin-generic', 'onidemde-secondary onidemde-full')
      + '</div>'
      : '')
      + '</aside>';
  }
  function warningCount() {
    if (!model || !contexts[emailId])
      return {blocks: 0, vars: 0};
    const ctx = contextOf(emailId),
    allowed = new Set(ctx.variables),
    fields = [model.settings.subject, model.settings.preheader];
    for (const b of model.blocks)
      if (compatible(b.type))
        for (const k of ['text', 'url', 'html', 'button_text', 'step_1', 'step_2', 'step_3', 'step_4'])
          fields.push(b[k]);
    const used = new Set(fields.flatMap(v => Array.from(String(v || '').matchAll(/\{\{([a-z_]+)\}\}/g), m => m[1])));
    return {
      blocks: model.blocks.filter(b => !compatible(b.type)).length,
      vars: [...used].filter(k => !allowed.has(k)).length
    };
  }
  function contextStrip() {
    const ctx = contextOf(emailId),
    inherit = usesGlobal(emailId),
    archived = !!models[emailId] && models[emailId].use_global === true,
    w = warningCount();
    const pub = live.published[emailId], eligible = live.eligible.includes(emailId), warnings = w.blocks + w.vars;
    const publicationStatus = eligible
      ? (pub
      ? (live.enabled
      ? (live.ready ? 'Publicado · integração ativa' : 'Publicado · ambiente incompatível')
      : 'Publicado · integração pausada')
      : 'Sem publicação')
      : 'Envio nativo';
    const publishControls = eligible
      ? '<div class="onidemde-context-publication" aria-label="Publicação do e-mail"><span class="onidemde-publication-state '
      + (pub ? 'is-published' : '')
      + '" title="'
      + esc(publicationStatus)
      + '">'
      + icon('upload')
      + '<span>'
      + esc(tr(publicationStatus))
      + '</span></span><div class="onidemde-context-publish-actions">'
      + button('preflight', 'Validar rascunho', 'shield-alt', 'onidemde-secondary')
      + button('publish', pub ? 'Republicar modelo' : 'Publicar modelo', 'upload', 'onidemde-primary')
      + '</div></div>'
      : live.eligible.length
      ? '<div class="onidemde-context-publication is-native" aria-label="Publicação do e-mail"><span class="onidemde-publication-state" title="Esta notificação ainda utiliza o envio nativo">'
      + icon('email-alt2')
      + '<span>'
      + esc(tr('Envio nativo'))
      + '</span></span>'
      + button('nav', 'Ver tipos disponíveis', 'email-alt2', 'onidemde-secondary', 'data-value="publication"')
      + '</div>'
      : '';
    const profileSelect = ctx.known === false
      ? '<div class="onidemde-profile-control"><label>' + esc(tr('Perfil editorial'))
      + '<select id="onidemde-profile-choice">'
      + Object.entries(cfg.profiles || {}).map(([v, l]) => opt(v, l, ctx.profile === v)).join('')
      + '</select></label>'
      + button('save-profile', 'Aplicar perfil', 'saved', 'onidemde-secondary')
      + '</div>'
      : '';
    const themeActions = '<div class="onidemde-context-actions">'
      + button('nav', 'Temas e modelos', 'screenoptions', 'onidemde-secondary', 'data-value="templates"')
      + (!inherit || dirty()
      ? button('inherit', 'Herdar tema da loja', 'image-rotate', 'onidemde-secondary')
      : '')
      + (archived
      ? button('restore-local', 'Recuperar rascunho', 'backup', 'onidemde-secondary')
      : '')
      + '</div>';
    const guidance = '<div class="onidemde-context-tip ' + (warnings ? 'has-warning' : '')
      + '"><button type="button" id="onidemde-context-tip-button" class="onidemde-context-tip-button" aria-label="'
      + (warnings ? 'Orientações e ' + warnings + ' alerta(s)' : 'Orientações')
      + '" aria-describedby="onidemde-context-tooltip">'
      + icon(warnings ? 'warning' : 'info-outline')
      + (warnings ? '<span class="onidemde-tip-count">' + warnings + '</span>' : '')
      + '</button><div class="onidemde-tip-panel" id="onidemde-context-tooltip" role="tooltip"><strong>'
      + (warnings ? 'Orientações e alertas' : 'Orientações')
      + '</strong><p>'
      + esc(ctx.guidance
      || 'O rascunho não modifica os envios. A publicação é independente.')
      + '</p>'
      + (!eligible && live.eligible.length
      ? '<p>Esta notificação mantém o envio nativo; personalize apenas a prévia.</p>'
      : '')
      + ((w.blocks || w.vars)
      ? '<p class="onidemde-tip-warning">' + w.blocks
      + ' componente(s) incompatível(is) e '
      + w.vars
      + ' variável(is) fora do perfil. Prévias e testes omitem componentes incompatíveis e neutralizam dados indisponíveis. O rascunho é preservado.</p>'
      : '')
      + '</div></div>';
    return '<section class="onidemde-context-strip onidemde-context-compact" aria-label="Contexto e publicação da notificação"><div class="onidemde-context-main"><div class="onidemde-context-icon">'
      + icon(inherit ? 'admin-appearance' : 'edit')
      + '</div><div class="onidemde-context-text"><strong>'
      + esc(ctx.label)
      + '</strong><div class="onidemde-context-meta">'
      + (inherit
      ? '<span class="onidemde-state is-global">' + esc(tr('Tema da loja')) + '</span>'
      : '<span class="onidemde-state is-local">' + esc(tr('Individual')) + '</span>')
      + '<span class="onidemde-context-model">'
      + esc(inherit ? presetFor(theme.key).name : (model.settings.name || 'Rascunho'))
      + '</span></div></div></div>'
      + themeActions
      + profileSelect
      + publishControls
      + guidance
      + '</section>';
  }
  function editor() {
    return '<div class="onidemde-editor-controls" aria-label="Controles do editor">'
      + toolbar()
      + '<div id="onidemde-context-strip">'
      + contextStrip()
      + '</div></div><div class="onidemde-workspace '
      + (editorHeight === 'auto' ? 'is-auto-height' : '')
      + '" style="--onidemde-editor-height:'
      + num(editorHeight, 900, 1400, 1000)
      + 'px">'
      + leftPanel()
      + '<main class="onidemde-canvas" id="onidemde-canvas">'
      + canvasHTML()
      + '</main><div id="onidemde-inspector">'
      + inspectorHTML()
      + '</div></div><div class="onidemde-editor-foot"><span>'
      + icon('shield-alt')
      + ' '
      + (live.enabled
      ? (live.ready
      ? 'Integração ativa · modelos publicados e compatíveis.'
      : 'Integração bloqueada · envio nativo.')
      : 'Integração desativada · envio nativo.')
      + '</span><span>'
      + model.blocks.length
      + ' elementos</span></div>';
  }
  function emailList() {
    return '<section class="onidemde-page"><div class="onidemde-page-title"><div><h2>E-mails do WooCommerce</h2><p>Gerencie os modelos de cada notificação.</p></div><a class="onidemde-btn onidemde-secondary" href="'
      + esc(cfg.wooSettings)
      + '">'
      + icon('external')
      + ' Configurações WooCommerce</a></div><div class="onidemde-stats"><div><span>Tipos reconhecidos</span><strong>'
      + emails.length
      + '</strong></div><div><span>Ativos no WooCommerce</span><strong>'
      + emails.filter(e => e.enabled).length
      + '</strong></div><div><span>Rascunhos individuais</span><strong>'
      + emails.filter(e => !usesGlobal(e.id)).length
      + '</strong></div></div><div class="onidemde-table-wrap"><table class="onidemde-table"><thead><tr><th>'
      + esc(tr('Notificação'))
      + '</th><th>Destinatário</th><th>WooCommerce</th><th>Modelo Onidea</th><th></th></tr></thead><tbody>'
      + emails.map(e => '<tr><td><div class="onidemde-email-row"><div class="onidemde-row-icon">'
      + icon('email-alt2')
      + '</div><div><strong>'
      + esc(e.title)
      + '</strong><small>'
      + esc(contextOf(e.id).label)
      + ' · '
      + esc(e.description || e.id)
      + '</small></div></div></td><td>'
      + (e.customer ? 'Cliente' : 'Administração')
      + '</td><td><span class="onidemde-status '
      + (e.enabled ? 'is-green' : '')
      + '">'
      + (e.enabled ? 'Ativo' : 'Desativado')
      + '</span></td><td><span class="onidemde-status '
      + (!usesGlobal(e.id) ? 'is-blue' : 'is-green')
      + '">'
      + (!usesGlobal(e.id)
      ? 'Individual'
      : models[e.id]?.use_global ? 'Tema padrão · rascunho guardado' : 'Tema da loja')
      + '</span></td><td>'
      + button('edit-email', 'Editar', 'edit', 'onidemde-secondary', 'data-id="' + esc(e.id) + '"')
      + '</td></tr>').join('')
      + '</tbody></table></div></section>';
  }
  function previewModel(p, visual=null, id=previewEmailId) {
    const branding = visual || {brand: themeDraft.brand || cfg.defaults.brand, logo: themeDraft.logo || ''};
    return fromPreset(p, null, branding, id);
  }
  function previewMessage(m, id=previewEmailId, compact=false) {
    const s = m.settings, ratio = compact ? 0.49 : 1;
    const cardStyle = styleBg(s, 'surface', '#fff') + styleBorder(s) + 'font-family:' + font(s.font)
      + ',Arial,sans-serif;color:'
      + hex(s.text, '#273649')
      + ';width:100%;max-width:'
      + num(s.width, 440, 720, 600) * ratio
      + 'px;'
      + (compact ? '' : 'min-height:' + num(s.min_height, 0, 1200, 0) + 'px;');
    return '<div class="onidemde-specimen ' + (compact ? 'is-compact' : 'is-full')
      + '" style="'
      + styleBg(s, 'background', '#edf1f5')
      + '"><div class="onidemde-preview-message" style="'
      + cardStyle
      + '">'
      + m.blocks.filter(b => compatible(b.type, id)).map(b => {
      const st = blockBg(b, s) + (b.type === 'button' ? '' : styleBorder(b)) + 'color:'
        + hex(b.color, hex(s.text, '#273649'))
        + ';font-size:'
        + Math.max(compact ? 7 : 10, num(b.size, 10, 48, 16) * ratio)
        + 'px;padding:'
        + (b.type === 'space' ? 0 : num(b.pad, 0, 60, 16) * ratio)
        + 'px;text-align:'
        + al(b.align)
        + ';font-weight:'
        + (b.weight === 'bold' ? 'bold' : 'normal')
        + ';'
        + (compact ? '' : 'min-height:' + num(b.min_height, 0, 600, 0) + 'px;');
      const displayBlock = compact && b.type === 'logo'
        ? {
        ...b,
        image_width: Math.max(1, Math.round((Number(b.image_width) > 0 ? num(b.image_width, 1, 720, 180) : 180) * ratio))
      }
        : b;
      const body = b.type === 'space'
        ? '<div style="height:' + num(b.height, 4, 100, 20) * ratio + 'px"></div>'
        : contentHTML(displayBlock, s, id);
      return '<div class="onidemde-preview-block preview-' + esc(b.type) + '" style="' + st
        + '"><div style="width:'
        + num(b.content_width, 20, 100, 100)
        + '%;margin:'
        + (b.align === 'center' ? '0 auto' : b.align === 'right' ? '0 0 0 auto' : '0 auto 0 0')
        + '">'
        + body
        + '</div></div>';
    }).join('')
      + '</div></div>';
  }
  function mini(p) {
    return previewMessage(previewModel(p), previewEmailId, true);
  }
  function themePreviewHTML() {
    const p = presetFor(draftThemeKey);
    return '<div class="onidemde-live-mail">' + previewMessage(previewModel(p, themeDraft), previewEmailId, true)
      + '</div>';
  }
  function themeLogoHTML() {
    return url(themeDraft.logo)
      ? '<img referrerpolicy="no-referrer" src="' + esc(url(themeDraft.logo))
      + '" alt="Logotipo da loja">'
      : '<span>' + icon('format-image') + '</span>';
  }
  function refreshThemePreview() {
    const el = $('#onidemde-live-preview');
    if (el)
      el.innerHTML = themePreviewHTML();
    const logo = $('#onidemde-theme-logo');
    if (logo)
      logo.innerHTML = themeLogoHTML();
    const status = $('#onidemde-theme-dirty');
    if (status) {
      status.textContent = themeDirty
        ? 'Alterações não salvas'
        : 'Identidade ' + (theme.configured ? 'salva' : 'inicial');
      status.classList.toggle('is-dirty', themeDirty);
    }
  }
  function updateThemeField(t) {
    if (busy)
      return;
    const key = t.dataset.theme;
    if (t.dataset.hex === '1' && !/^#[a-f0-9]{6}$/i.test(t.value)) {
      t.setAttribute('aria-invalid', 'true');
      return;
    }
    t.removeAttribute('aria-invalid');
    themeDraft[key] = t.type === 'number' ? num(t.value, Number(t.min), Number(t.max), Number(t.min)) : t.value;
    themeDirty = true;
    if (t.type === 'color' || t.dataset.hex === '1')
      document.querySelectorAll('[data-theme="' + key + '"]').forEach(el => {
        if (el !== t) {
          el.value = themeDraft[key];
          el.removeAttribute('aria-invalid');
        }
      });
    refreshThemePreview();
  }
  function stageTheme(key) {
    const p = cfg.presets.find(x => x.key === key);
    if (!p || key === draftThemeKey)
      return;
    if (themeDirty
      && !window.confirm('Trocar a composição em edição? As cores e dimensões não salvas serão substituídas pelos padrões do novo tema.')) {
      const select = $('#onidemde-theme-select');
      if (select)
        select.value = draftThemeKey;
      return;
    }
    draftThemeKey = key;
    themeDraft = Object.assign(
      {},
      cfg.defaults,
      p.settings,
      {
        brand: themeDraft.brand || cfg.defaults.brand,
        logo: themeDraft.logo || '',
        logo_width: themeDraft.logo_width || 0,
        native_palette: themeDraft.native_palette || 'original'
      }
    );
    themeDirty = true;
    render();
  }
  function resetThemeDraft() {
    draftThemeKey = theme.key;
    themeDraft = Object.assign({}, cfg.defaults, presetFor(theme.key).settings, theme.settings);
    themeDirty = false;
    render();
  }
  function showThemePreview(global, key) {
    const p = presetFor(global ? draftThemeKey : key);
    const m = previewModel(p, global ? themeDraft : null);
    modal = {type: 'theme-preview'};
    dialog(
      p.name + ' · ' + (cfg.emails[previewEmailId]?.title || 'Notificação'),
      '<div class="onidemde-full-preview-meta"><strong>'
        + esc(tokens(m.settings.subject, m.settings, false, previewEmailId))
        + '</strong><span>Prévia · dados de exemplo</span></div>'
        + previewMessage(m, previewEmailId, false),
      button('close-modal', 'Fechar', 'no-alt', 'onidemde-secondary'),
      'onidemde-modal-wide onidemde-theme-preview-modal'
    );
  }
  function themePanel() {
    const chosen = presetFor(theme.key),
    inherited = emails.filter(e => usesGlobal(e.id)).length,
    individual = emails.length - inherited;
    const field = (label, key, type='text') => '<label class="onidemde-field"><span>' + esc(label) + '</span><input type="'
      + type
      + '" data-theme="'
      + key
      + '" value="'
      + esc(themeDraft[key] || '')
      + '" maxlength="200"></label>';
    const color = (label, key) => {
      const c = hex(themeDraft[key], hex(cfg.defaults[key], '#ffffff')).replace(
        /^#([a-f0-9])([a-f0-9])([a-f0-9])$/i,
        '#$1$1$2$2$3$3'
      );
      return '<div class="onidemde-color-tile"><span>' + esc(label)
        + '</span><div class="onidemde-color-control"><input type="color" data-theme="'
        + key
        + '" value="'
        + c
        + '" aria-label="'
        + esc(label)
        + '"><input type="text" data-theme="'
        + key
        + '" data-hex="1" maxlength="7" value="'
        + esc(c.toUpperCase())
        + '" aria-label="'
        + esc(label)
        + ' em HEX" spellcheck="false"></div></div>';
    };
    const number = (label, key, min, max) => '<label class="onidemde-field"><span>' + esc(label)
      + '</span><input data-theme="'
      + key
      + '" type="number" min="'
      + min
      + '" max="'
      + max
      + '" value="'
      + num(themeDraft[key], min, max, min)
      + '"></label>';
    const mode = (label, key) => '<label class="onidemde-field"><span>' + esc(label)
      + '</span><select data-theme="'
      + key
      + '">'
      + [['solid', 'Sólido'], ['gradient', 'Gradiente']].map(([v, l]) => opt(v, l, themeDraft[key] === v)).join('')
      + '</select></label>';
    const advanced = '<details class="onidemde-theme-advanced"><summary>' + icon('admin-settings')
      + ' Aparência avançada</summary><div class="onidemde-advanced-grid">'
      + mode('Fundo externo', 'background_mode')
      + color('Cor final externa', 'background_end')
      + number('Direção externa (°)', 'background_angle', 0, 360)
      + mode('Fundo do conteúdo', 'surface_mode')
      + color('Cor final interna', 'surface_end')
      + number('Direção interna (°)', 'surface_angle', 0, 360)
      + number('Raio dos cantos (px)', 'radius', 0, 48)
      + number('Espessura da borda (px)', 'border_width', 0, 8)
      + color('Cor da borda', 'border_color')
      + number('Altura mínima (px)', 'min_height', 0, 1200)
      + '</div></details>';
    return '<section class="onidemde-theme-studio"><div class="onidemde-studio-head"><div class="onidemde-studio-head-main"><div class="onidemde-studio-symbol">'
      + icon('admin-appearance')
      + '</div><div><h3>Identidade visual</h3><p>Tema ativo: <strong>'
      + esc(chosen.name)
      + '</strong></p></div></div><div class="onidemde-studio-metrics"><div><strong>'
      + inherited
      + '</strong><span>Herdando</span></div><div><strong>'
      + individual
      + '</strong><span>Individuais</span></div></div></div><div class="onidemde-studio-grid"><div class="onidemde-studio-controls"><div class="onidemde-studio-section"><h4>'
      + icon('screenoptions')
      + ' Tema e marca</h4><div class="onidemde-studio-pair"><label class="onidemde-field"><span>Tema padrão da loja</span><select id="onidemde-theme-select">'
      + cfg.presets.map(p => opt(p.key, p.name, draftThemeKey === p.key)).join('')
      + '</select></label>'
      + field('Nome da marca', 'brand')
      + '</div><div class="onidemde-brand-media"><div id="onidemde-theme-logo" class="onidemde-theme-logo">'
      + themeLogoHTML()
      + '</div><div class="onidemde-brand-media-fields">'
      + field('Logotipo (URL)', 'logo', 'url')
      + '<div class="onidemde-logo-actions">'
      + button('media-theme-logo', 'Biblioteca de mídia', 'format-image', 'onidemde-secondary')
      + button('remove-theme-logo', 'Remover', 'trash', 'onidemde-ghost')
      + '</div></div></div><div class="onidemde-brand-size">'
      + number('Largura da logo (px)', 'logo_width', 0, 720)
      + '<span>0 = tamanho original de cada modelo.</span></div></div><div class="onidemde-studio-section"><h4>'
      + icon('art')
      + ' Paleta de cores</h4><div class="onidemde-palette-grid">'
      + color('Destaque', 'accent')
      + color('Fundo externo', 'background')
      + color('Conteúdo', 'surface')
      + color('Texto', 'text')
      + '</div><label class="onidemde-field onidemde-native-palette-field"><span>'
      + esc(tr('Conteúdo WooCommerce'))
      + '</span><select data-theme="native_palette">'
      + [['original', 'Manter cores originais'], ['theme', 'Harmonizar com o tema']].map(([v, l]) => opt(v, tr(l), (themeDraft.native_palette || 'original') === v)).join('')
      + '</select></label>'
      + help('Harmoniza títulos e tabelas reconhecidas em superfícies claras. Dados e links permanecem protegidos.')
      + '</div><div class="onidemde-studio-section"><h4>'
      + icon('editor-textcolor')
      + ' Tipografia e dimensões</h4><div class="onidemde-studio-pair"><label class="onidemde-field"><span>'
      + esc(tr('Fonte'))
      + '</span><select data-theme="font">'
      + ['Arial', 'Verdana', 'Georgia', 'Tahoma', 'Trebuchet MS'].map(v => opt(v, v, themeDraft.font === v)).join('')
      + '</select></label>'
      + number('Largura do e-mail (px)', 'width', 440, 720)
      + '</div>'
      + advanced
      + '</div></div><aside class="onidemde-studio-preview"><div class="onidemde-studio-preview-head"><div><strong>Prévia ao vivo</strong><span>Identidade aplicada à notificação</span></div>'
      + icon('desktop')
      + '</div><label class="onidemde-field"><span>Simular e-mail</span><select id="onidemde-preview-email">'
      + emails.map(e => opt(e.id, e.title, e.id === previewEmailId)).join('')
      + '</select></label><div id="onidemde-live-preview">'
      + themePreviewHTML()
      + '</div>'
      + button('preview-theme', 'Visualizar e-mail completo', 'visibility', 'onidemde-secondary onidemde-full')
      + '</aside></div><div class="onidemde-studio-footer"><div><span id="onidemde-theme-dirty" class="onidemde-theme-dirty '
      + (themeDirty ? 'is-dirty' : '')
      + '">'
      + (themeDirty
      ? 'Alterações não salvas'
      : theme.configured ? 'Identidade salva' : 'Identidade inicial')
      + '</span><p>Rascunhos individuais são preservados.</p></div><div class="onidemde-studio-actions">'
      + button('reset-theme-draft', 'Restaurar', 'image-rotate', 'onidemde-secondary')
      + button('save-theme-identity', 'Salvar identidade', 'saved', 'onidemde-primary')
      + '</div></div></section>';
  }
  function templateCard(p) {
    const ctx = contextOf(previewEmailId),
    adapted = p.blocks.some(b => !compatible(b.type, previewEmailId) || (omitImage(p, b, ctx, previewEmailId)));
    const active = p.key === theme.key;
    return '<article class="onidemde-template-card onidemde-gallery-card '
      + (active ? 'is-current' : '')
      + '"><div class="onidemde-gallery-visual">'
      + mini(p)
      + '<button type="button" class="onidemde-gallery-expand" title="Visualizar e-mail completo" aria-label="Visualizar '
      + esc(p.name)
      + '" data-action="preview-template" data-key="'
      + esc(p.key)
      + '">'
      + icon('visibility')
      + '</button></div><div class="onidemde-gallery-info"><div class="onidemde-gallery-title"><h3>'
      + esc(p.name)
      + '</h3><span class="onidemde-gallery-palette" aria-label="Paleta do tema">'
      + ['accent', 'background', 'surface', 'text'].map(k => '<i style="background:' + hex(p.settings[k], hex(cfg.defaults[k], '#fff'))
      + '"></i>').join('')
      + '</span></div><p>'
      + esc(p.description)
      + '</p><div class="onidemde-gallery-tags">'
      + (p.recommended ? '<span>' + esc(p.recommended) + '</span>' : '')
      + (active ? '<span class="is-current-label">Tema padrão</span>' : '')
      + (adapted ? '<span>Adaptado ao evento</span>' : '')
      + '</div><div class="onidemde-gallery-actions">'
      + button(
      'set-global',
      active ? 'Tema padrão' : 'Definir como padrão',
      'admin-appearance',
      active ? 'onidemde-secondary' : 'onidemde-primary',
      'data-key="' + esc(p.key) + '" ' + (active && theme.configured ? 'disabled' : '')
    )
      + button(
      'apply-template',
      'Só neste e-mail',
      'edit',
      'onidemde-secondary',
      'data-key="' + esc(p.key) + '" ' + (!model ? 'disabled' : '')
    )
      + '</div></div></article>';
  }
  function libraryItems() {
    const query = libraryQuery.trim().toLocaleLowerCase('pt-BR');
    const match = p => !query || [p.name, p.description, p.recommended].join(' ').toLocaleLowerCase('pt-BR').includes(query);
    const groups = [
      ['atelier', 'Coleção Atelier', cfg.presets.filter(p => p.collection === 'atelier')],
      ['premium', 'Coleção Premium', cfg.presets.filter(p => p.premium && p.collection !== 'atelier')],
      ['classic', 'Coleção Clássica', cfg.presets.filter(p => !p.premium)]
    ];
    const selected = groups.filter(([key]) => libraryFilter === 'all' || libraryFilter === key).map(([key, name, items]) => [name, items.filter(match)]).filter(([, items]) => items.length);
    return selected.length
      ? selected.map(([name, items]) => '<section class="onidemde-library-group"><div class="onidemde-library-heading"><h3>'
      + name
      + '</h3><span>'
      + items.length
      + ' modelos</span></div><div class="onidemde-template-grid">'
      + items.map(templateCard).join('')
      + '</div></section>').join('')
      : '<div class="onidemde-gallery-empty">' + icon('search')
      + ' Nenhum modelo encontrado.</div>';
  }
  function updateLibrary() {
    const list = $('#onidemde-library-results');
    if (list)
      list.innerHTML = libraryItems();
    document.querySelectorAll('[data-action="filter-library"]').forEach(el => {
      const isActive = el.dataset.value === libraryFilter;
      el.classList.toggle('is-active', isActive);
      el.setAttribute('aria-pressed', String(isActive));
    });
  }
  function templates() {
    const counts = {
      all: cfg.presets.length,
      atelier: cfg.presets.filter(p => p.collection === 'atelier').length,
      premium: cfg.presets.filter(p => p.premium && p.collection !== 'atelier').length,
      classic: cfg.presets.filter(p => !p.premium).length
    };
    return '<section class="onidemde-page onidemde-template-page"><div class="onidemde-page-title"><div><h2>'
      + esc(tr('Temas e modelos'))
      + '</h2><p>Configure a marca, escolha a composição e personalize cada notificação.</p></div>'
      + (model
      ? '<span class="onidemde-context">' + icon('email-alt2') + ' Editor: '
      + esc(currentEmail().title)
      + '</span>'
      : '')
      + '</div>'
      + themePanel()
      + '<div class="onidemde-gallery-toolbar"><div class="onidemde-gallery-tabs" aria-label="Coleções">'
      + [['atelier', 'Atelier'], ['premium', 'Premium'], ['classic', 'Clássicos'], ['all', 'Todos']].filter(([k]) => counts[k]).map(([k, label]) => '<button type="button" data-action="filter-library" data-value="' + k
      + '" aria-pressed="'
      + (libraryFilter === k)
      + '" class="'
      + (libraryFilter === k ? 'is-active' : '')
      + '">'
      + esc(label)
      + ' <span>'
      + counts[k]
      + '</span></button>').join('')
      + '</div><label class="onidemde-gallery-search">'
      + icon('search')
      + '<input id="onidemde-library-search" type="search" placeholder="Buscar modelo..." value="'
      + esc(libraryQuery)
      + '" aria-label="Buscar modelo"></label></div><div id="onidemde-library-results">'
      + libraryItems()
      + '</div></section>';
  }
  const liveResults = {
    applied: 'Layout aplicado ao HTML',
    format: 'Formato não elegível · original mantido',
    structure: 'Estrutura não reconhecida · original mantido',
    model: 'Modelo inválido · original mantido',
    variable: 'Variável indisponível · original mantido',
    content: 'Conteúdo não validado · original mantido',
    links: 'Links protegidos · original mantido',
    error: 'Falha de processamento · original mantido',
    environment: 'Ambiente incompatível · original mantido'
  };
  function liveDate(value) {
    return value ? new Date(Number(value) * 1000).toLocaleString('pt-BR') : '';
  }
  function liveLinkDetail(last) {
    if (last?.code !== 'links' || !last.link_details?.total)
      return '';
    const names = {
      brand: 'Logotipo',
      heading: 'Título',
      header: 'Cabeçalho',
      body: 'Corpo',
      footer: 'Rodapé',
      other: 'Outra região',
      mixed: 'Regiões múltiplas'
    };
    const zones = Object.keys(names).filter(k => Number(last.link_details[k]) > 0).map(k => tr(names[k]) + ': ' + Number(last.link_details[k]));
    return '<small>' + esc(tr('Links não preservados')) + ': '
      + esc(Number(last.link_details.total))
      + (zones.length ? ' · ' + esc(zones.join(' / ')) : '')
      + '</small>';
  }
  function batchCandidates() {
    return emails.filter(e => live.eligible.includes(e.id)).map(e => {
      const published = live.published[e.id];
      return {
        id: e.id,
        title: e.title,
        enabled: e.enabled === true && e.format === 'html',
        published: !!published,
        at: Number(published?.at) || 0,
        source: usesGlobal(e.id) ? 'Tema da loja' : 'Rascunho individual',
        name: usesGlobal(e.id) ? presetFor(theme.key).name : (models[e.id]?.settings?.name || '')
      };
    });
  }
  function batchPayload(ids) {
    const selected = new Set(ids), payload = {};
    for (const e of batchCandidates()) {
      if (selected.has(e.id) && e.enabled)
        payload[e.id] = {expected_at: e.at, model: storedModel(e.id)};
    }
    return payload;
  }
  function publication() {
    const count = Object.keys(live.published).length;
    const rows = emails.map(e => {
      const eligible = live.eligible.includes(e.id),
      pub = live.published[e.id],
      last = live.last[e.id],
      available = eligible && e.enabled === true && e.format === 'html';
      return '<div class="onidemde-publication-row"><div class="onidemde-publication-email"><span class="onidemde-health-icon '
        + (pub ? 'ok' : '')
        + '">'
        + icon('email-alt2')
        + '</span><div><strong>'
        + esc(e.title)
        + '</strong><small>'
        + esc(e.id)
        + '</small></div></div><div><span class="onidemde-status '
        + (pub ? 'is-green' : '')
        + '">'
        + (pub
        ? 'Publicado'
        : available
        ? 'Disponível para publicação'
        : eligible ? 'Verificar formato/ativação' : 'Envio nativo')
        + '</span>'
        + (pub
        ? '<small>' + esc(liveDate(pub.at)) + '</small>'
        + (pub.native_palette === 'theme'
        ? '<small class="onidemde-publication-palette">' + esc(tr('Paleta do tema'))
        + '</small>'
        : '')
        : '')
        + '</div><div><strong>'
        + esc(last ? liveResults[last.code] || 'Original mantido' : 'Sem atividade registrada')
        + '</strong>'
        + (last ? '<small>' + esc(liveDate(last.at)) + '</small>' : '')
        + liveLinkDetail(last)
        + '</div><div class="onidemde-publication-actions">'
        + button('edit-email', 'Abrir editor', 'edit', 'onidemde-secondary', 'data-id="' + esc(e.id) + '"')
        + (pub
        ? button('unpublish', 'Retirar', 'undo', 'onidemde-secondary', 'data-id="' + esc(e.id) + '"')
        : '')
        + '</div></div>';
    }).join('');
    return '<section class="onidemde-page"><div class="onidemde-page-title"><div><h2>'
      + esc(tr('Publicação'))
      + '</h2><p>Gerencie os modelos publicados.</p></div>'
      + '<div class="onidemde-publication-top-actions">'
      + button('nav', 'Abrir editor', 'layout', 'onidemde-secondary', 'data-value="editor"')
      + button(
      'publish-batch',
      'Publicar em lote',
      'upload',
      'onidemde-primary', (!live.ready || !batchCandidates().some(e => e.enabled) ? 'disabled' : '')
    )
      + '</div></div><div class="onidemde-publication-control"><div class="onidemde-publication-summary"><span class="onidemde-health-icon '
      + (live.enabled ? 'ok' : '')
      + '">'
      + icon('shield-alt')
      + '</span><div><h3>'
      + (live.enabled
      ? (live.ready ? 'Integração ativa' : 'Integração bloqueada por compatibilidade')
      : 'Integração desativada')
      + '</h3><p>'
      + count
      + ' modelo(s) publicado(s). '
      + (live.enabled && live.ready
      ? 'Apenas modelos publicados e compatíveis.'
      : 'Todos os disparos permanecem nativos.')
      + '</p></div></div>'
      + button(
      'set-live',
      live.enabled ? 'Desativar integração' : 'Ativar integração',
      live.enabled ? 'controls-pause' : 'controls-play',
      live.enabled ? 'onidemde-secondary' : 'onidemde-primary',
      'data-value="' + (live.enabled ? '0' : '1') + '" '
        + (!live.enabled && (!count || !live.ready) ? 'disabled' : '')
    )
      + '</div><div class="onidemde-publication-note">'
      + icon('info-outline')
      + '<div><strong>Publicação segura</strong><p>A publicação usa uma cópia do modelo. Alterações no rascunho não afetam o envio. Dados e links nativos são preservados; incompatibilidades mantêm o e-mail original. Rastreio e etapas são apenas para prévia.</p>'
      + (url(cfg.wooSettings)
      ? '<a href="' + esc(url(cfg.wooSettings))
      + '" target="_blank" rel="noopener noreferrer">'
      + esc(tr('Revisar assunto e título no WooCommerce'))
      + '</a>'
      : '')
      + (url(cfg.languageSettings)
      ? ' <span aria-hidden="true"> · </span> <a href="'
      + esc(url(cfg.languageSettings))
      + '" target="_blank" rel="noopener noreferrer">'
      + esc(tr('Idioma do WordPress'))
      + '</a>'
      : '')
      + (!live.ready
      ? '<p><strong>Requisitos não atendidos.</strong> Confira a Central de diagnóstico. O envio permanece nativo.</p>'
      : '')
      + '</div></div><div class="onidemde-publication-list"><div class="onidemde-publication-row onidemde-publication-heading"><strong>'
      + esc(tr('Notificação'))
      + '</strong><strong>'
      + esc(tr('Publicação'))
      + '</strong><strong>'
      + esc(tr('Último processamento'))
      + '</strong><strong>'
      + esc(tr('Ações'))
      + '</strong></div>'
      + rows
      + '</div><p class="onidemde-help">Diagnóstico: último resultado de layout por tipo, por até sete dias. Sem dados de clientes.</p></section>';
  }
  const probeNames = {
    dom: 'PHP DOM indisponível',
    unsupported: 'Não compatível',
    not_applicable: 'Não se aplica',
    ...liveResults,
    applied: 'Layout aplicado na simulação'
  };
  const checks = {
    render: 'Renderização do modelo',
    native: 'Preservação de título, corpo, rodapé e links',
    no_demo: 'Omissão de rastreio e etapas fictícias',
    guest: 'Pedido sem cadastro',
    variable: 'Fallback por variável indisponível',
    structure: 'Fallback por estrutura desconhecida',
    links: 'Fallback por perda de link protegido',
    linked_brand: 'Link original do logotipo',
    linked_brand_without_logo: 'Preservação do logotipo vinculado sem bloco',
    linked_heading: 'Título com link original',
    palette: 'Harmonização visual protegida',
    palette_original: 'Preservação das cores originais',
    batch: 'Publicação em lote sem alterar autorização',
    batch_reject: 'Rejeição integral de lote inválido',
    refund: 'Reembolso total e parcial · valores originais',
    account: 'Conta e senha · links originais e isolamento',
    invoice_note: 'Fatura e nota · conteúdo original',
    events: 'Notificações padrão · simulação'
  };
  const securityChecks = {
    required_native: 'Conteúdo WooCommerce obrigatório',
    unique_native: 'Bloco nativo único',
    active_html: 'Neutralização de HTML ativo',
    safe_urls: 'Protocolos e credenciais nas URLs',
    numeric_bounds: 'Limites e campos numéricos',
    text_escape: 'Escape de conteúdo dinâmico'
  };
  function securityPanel(r) {
    const data = r?.security || {},
    keys = Object.keys(securityChecks),
    available = !!r?.security,
    passed = keys.filter(k => data[k] === true).length;
    return '<div class="onidemde-health-card onidemde-security-card"><div class="onidemde-security-title"><h3>'
      + icon('shield-alt')
      + ' '
      + esc(tr('Segurança de modelos'))
      + '</h3>'
      + healthBadge(
      available ? passed + '/' + keys.length + ' verificações locais' : 'Não executado',
      available ? (passed === keys.length ? 'ok' : 'warn') : 'neutral'
    )
      + '</div><div class="onidemde-security-grid">'
      + keys.map(k => '<div class="onidemde-security-item"><strong>' + esc(tr(securityChecks[k]))
      + '</strong>'
      + healthBadge(
      !available ? 'Não executado' : data[k] === true ? 'OK na simulação' : 'Revisar',
      !available ? 'neutral' : data[k] === true ? 'ok' : 'warn'
    )
      + '</div>').join('')
      + '</div><p class="onidemde-note">Verificações locais de segurança; não substituem uma auditoria ou o Plugin Check.</p></div>';
  }
  const packageChecks = {
    readme_version: 'Versão e readme',
    license: 'Licença e créditos',
    templates: '19 modelos originais',
    translations: 'Integração de tradução',
    assets: 'Arquivos visuais'
  };
  function packagePanel(r) {
    const data = r?.package || {},
    keys = Object.keys(packageChecks),
    available = !!r?.package,
    passed = keys.filter(k => data[k] === true).length;
    return '<div class="onidemde-health-card onidemde-security-card"><div class="onidemde-security-title"><h3>'
      + icon('archive')
      + ' '
      + esc(tr('Integridade do pacote'))
      + '</h3>'
      + healthBadge(
      available ? passed + '/' + keys.length + ' verificações locais' : 'Não executado',
      available ? (passed === keys.length ? 'ok' : 'warn') : 'neutral'
    )
      + '</div><div class="onidemde-security-grid">'
      + keys.map(k => '<div class="onidemde-security-item"><strong>' + esc(tr(packageChecks[k]))
      + '</strong>'
      + healthBadge(
      !available ? 'Não executado' : data[k] === true ? 'Disponível' : 'Revisar',
      !available ? 'neutral' : data[k] === true ? 'ok' : 'warn'
    )
      + '</div>').join('')
      + '</div><p class="onidemde-note">'
      + esc(tr('Verificação local de arquivos. Não substitui o Plugin Check nem os testes de entrega.'))
      + '</p><a href="https://wordpress.org/plugins/plugin-check/" target="_blank" rel="noopener noreferrer">Plugin Check</a></div>';
  }
  const envNames = {
    local: 'Local',
    development: 'Desenvolvimento',
    staging: 'Ambiente de testes',
    production: 'Produção',
    unknown: 'Não identificado'
  };
  const formatNames = {html: 'HTML', plain: 'Texto simples', multipart: 'Multipart', unknown: 'Não identificado'};
  const healthBadge = (label, state='neutral') => '<span class="onidemde-check-badge is-' + state + '">'
    + icon(state === 'ok' ? 'yes-alt' : state === 'warn' ? 'warning' : 'info-outline')
    + esc(tr(label))
    + '</span>';
  function probeBadge(code) {
    return healthBadge(
      probeNames[code] || 'Não verificado',
      code === 'applied'
        ? 'ok'
        : code === 'not_applicable' || code === 'unsupported' ? 'neutral' : 'warn'
    );
  }
  function probeDetails(r) {
    return '<div class="onidemde-probe-grid"><div><small>Cenário padrão</small>'
      + probeBadge(r.normal)
      + '</div><div><small>Compra como visitante</small>'
      + probeBadge(r.guest)
      + '</div></div>'
      + (r.omitted
      ? '<p class="onidemde-note">' + esc(r.omitted)
      + ' bloco(s) ilustrativo(s) omitido(s) no envio.</p>'
      : '')
      + '<p class="onidemde-help">Teste com dados de exemplo; não substitui o envio real.</p>';
  }
  function health() {
    const r = healthReport,
    e = r?.environment || {},
    t = r?.self_tests || {},
    results = t.results || {},
    total = Object.keys(checks).length,
    passed = Object.keys(checks).filter(k => results[k] === true).length;
    const erows = r
      ? [
      ['WordPress', e.wordpress || 'Não detectado', e.wordpress_ok, 'Requisito de projeto: 6.2+'],
      ['WooCommerce', e.woocommerce || 'Não detectado', e.woocommerce_ok, 'Requisito de projeto: 8.0+'],
      ['PHP', e.php || 'Não detectado', e.php_ok, 'Requisito de projeto: 7.4+'],
      ['PHP DOM', e.dom ? 'Disponível' : 'Indisponível', e.dom, 'Necessário para preservar HTML nativo'],
      [
        'Hook de envio',
        e.hook ? 'Registrado' : 'Não detectado',
        e.hook,
        'Registro local; não comprova disparo real'
      ],
      [
        'Armazenamento HPOS',
        e.hpos === 'enabled' ? 'Ativo' : e.hpos === 'disabled' ? 'Inativo' : 'Não detectado',
        null,
        'Detecção, não certificação de compatibilidade'
      ],
      [
        'Ambiente WordPress',
        envNames[e.type] || 'Não identificado',
        e.type === 'production' ? false : null,
        'Use ambiente de testes para validar envios'
      ]
    ]
      : [
      ['WooCommerce', emails.length ? 'Detectado' : 'Não detectado', !!emails.length, 'Notificações registradas'],
      [
        'Requisitos da integração',
        live.ready ? 'Atendidos' : 'Não atendidos',
        live.ready,
        'WordPress, WooCommerce, PHP e DOM'
      ],
      ['Integração', live.enabled ? (live.ready ? 'Autorizada' : 'Bloqueada') : 'Desativada', null, 'Estado atual']
    ];
    const env = erows.map(([title, value, state, detail]) => '<div class="onidemde-health-row"><span class="onidemde-health-icon '
      + (state === true ? 'ok' : '')
      + '">'
      + icon(state === true ? 'yes-alt' : 'info-outline')
      + '</span><div><strong>'
      + esc(tr(title))
      + '</strong><small>'
      + esc(tr(detail))
      + '</small></div>'
      + healthBadge(value, state === true ? 'ok' : state === false ? 'warn' : 'neutral')
      + '</div>').join('');
    const checksHtml = Object.entries(checks).map(([key, label]) => '<div class="onidemde-health-row"><div><strong>' + esc(label)
      + '</strong></div>'
      + healthBadge(
      !r
        ? 'Não executado'
        : !t.available ? 'Indisponível' : results[key] === true ? 'OK na simulação' : 'Revisar',
      !r || !t.available ? 'neutral' : results[key] === true ? 'ok' : 'warn'
    )
      + '</div>').join('');
    const published = r?.published || {}, formats = r?.formats || {};
    const rows = live.eligible.map(id => {
      const meta = cfg.emails[id], f = formats[id], probe = published[id], pub = live.published[id];
      return '<div class="onidemde-homolog-row"><div><strong>' + esc(meta?.title || id)
        + '</strong><small>'
        + esc(id)
        + '</small></div><div>'
        + healthBadge(
        !r ? 'Não verificado' : !f ? 'Não registrado' : formatNames[f.format] || 'Desconhecido',
        f?.format === 'html' ? 'ok' : r ? 'warn' : 'neutral'
      )
        + (f
        ? '<small>' + (f.enabled ? 'Notificação habilitada' : 'Notificação desabilitada')
        + '</small>'
        : '')
        + '</div><div>'
        + healthBadge(pub ? 'Publicado' : 'Sem publicação', pub ? 'ok' : 'neutral')
        + '</div><div>'
        + (probe
        ? probeBadge(probe.normal)
        + (probe.omitted
        ? '<small>' + esc(probe.omitted) + ' bloco(s) ilustrativo(s) omitido(s)</small>'
        : '')
        : '<small>' + esc(tr('Sem resultado')) + '</small>')
        + '</div><div>'
        + (probe ? probeBadge(probe.guest) : '<small>' + esc(tr('Sem resultado')) + '</small>')
        + '</div></div>';
    }).join('');
    return '<section class="onidemde-page onidemde-homolog"><div class="onidemde-page-title"><div><h2>'
      + esc(tr('Central de diagnóstico'))
      + '</h2><p>Verifique a compatibilidade e os modelos publicados.</p></div><div class="onidemde-homolog-actions">'
      + button(
      'health-run',
      r ? 'Atualizar verificações' : 'Executar verificações',
      'shield-alt',
      'onidemde-primary'
    )
      + button('health-export', 'Baixar relatório', 'download', 'onidemde-secondary', r ? '' : 'disabled')
      + '</div></div><div class="onidemde-homolog-summary"><div class="onidemde-homolog-metric"><span>'
      + icon('admin-tools')
      + ' Ambiente</span><strong>'
      + esc(r ? envNames[e.type] || 'Indefinido' : 'A verificar')
      + '</strong><small>'
      + esc(r ? 'WordPress ' + (e.wordpress || '—') : 'Execute o diagnóstico')
      + '</small></div><div class="onidemde-homolog-metric"><span>'
      + icon('shield-alt')
      + ' Motor HTML</span><strong>'
      + esc(r ? (t.available ? passed + '/' + total : 'Indisponível') : '—')
      + '</strong><small>'
      + esc(r ? 'Verificações sintéticas' : 'Nenhuma verificação executada')
      + '</small></div><div class="onidemde-homolog-metric"><span>'
      + icon('email-alt2')
      + ' Publicações</span><strong>'
      + Object.keys(live.published).length
      + '</strong><small>'
      + esc(live.enabled
      ? (live.ready ? 'Integração autorizada' : 'Integração bloqueada')
      : 'Integração desativada')
      + '</small></div></div><div class="onidemde-publication-note">'
      + icon('info-outline')
      + '<div><strong>'
      + esc(tr('Sem disparos, sem dados de clientes'))
      + '</strong><p>Verificações locais com dados de exemplo. Não alteram configurações nem comprovam entrega.</p>'
      + (r ? '<small>Atualizado: ' + esc(liveDate(r.at)) + '</small>' : '')
      + '</div></div><div class="onidemde-health"><div class="onidemde-health-card"><h3>'
      + icon('admin-tools')
      + ' Ambiente de execução</h3>'
      + env
      + '</div><div class="onidemde-health-card onidemde-checks"><h3>'
      + icon('shield-alt')
      + ' Integridade do motor</h3>'
      + checksHtml
      + '</div></div>'
      + securityPanel(r)
      + packagePanel(r)
      + '<div class="onidemde-health-card onidemde-homolog-list"><h3>'
      + icon('email-alt2')
      + ' Notificações compatíveis</h3><div class="onidemde-homolog-row onidemde-publication-heading"><strong>'
      + esc(tr('Notificação'))
      + '</strong><strong>'
      + esc(tr('Formato nativo'))
      + '</strong><strong>'
      + esc(tr('Publicação'))
      + '</strong><strong>'
      + esc(tr('Simulação padrão'))
      + '</strong><strong>'
      + esc(tr('Visitante'))
      + '</strong></div>'
      + rows
      + '</div><div class="onidemde-health-card"><h3>'
      + icon('email-alt2')
      + ' Teste de entrega</h3><div class="onidemde-homolog-delivery"><div><strong>SMTP</strong>'
      + healthBadge('Teste necessário')
      + '</div><div><strong>SPF / DKIM / DMARC</strong>'
      + healthBadge('Verificação externa')
      + '</div><div><strong>Gmail / Outlook / mobile</strong>'
      + healthBadge('Teste necessário')
      + '</div></div><p class="onidemde-note">Teste a entrega no seu ambiente. DNS, SMTP e reputação do remetente exigem verificação externa.</p></div></section>';
  }
  function unavailable() {
    return '<section class="onidemde-empty">' + icon('cart')
      + '<h2>WooCommerce não disponível</h2><p>Ative o WooCommerce para que o editor reconheça os tipos de e-mail da loja.</p><a class="onidemde-btn onidemde-primary" href="plugins.php">Ver plugins</a></section>';
  }
  function status() {
    const s = $('#onidemde-save-status');
    if (!s)
      return;
    s.innerHTML = dirty()
      ? '<i class="pending"></i> Alterações não salvas'
      : !usesGlobal(emailId)
      ? '<i></i> Rascunho individual'
      : '<i class="neutral"></i> Tema herdado';
    const undo = $('[data-action="undo"]'), redo = $('[data-action="redo"]');
    if (undo)
      undo.disabled = !history.length;
    if (redo)
      redo.disabled = !future.length;
  }
  function render() {
    root.innerHTML = header() + '<div class="onidemde-body">'
      + (!model && active !== 'health' && active !== 'templates' && active !== 'publication'
      ? unavailable()
      : active === 'editor'
      ? editor()
      : active === 'emails'
      ? emailList()
      : active === 'templates' ? templates() : active === 'publication' ? publication() : health())
      + '</div><footer class="onidemde-footer"><span class="onidemde-footer-author">'
      + (cfg.brandIcon && url(cfg.brandIcon)
      ? '<img src="' + esc(url(cfg.brandIcon)) + '" alt="" width="18" height="18">'
      : '')
      + esc(tr('Desenvolvido por Alan Valle'))
      + ' · '
      + (cfg.authorWebsite && url(cfg.authorWebsite)
      ? '<a href="' + esc(url(cfg.authorWebsite))
      + '" target="_blank" rel="noopener noreferrer">Onidea</a>'
      : 'Onidea')
      + '</span><span>Onidea Email Designer · '
      + esc(releaseVersion)
      + '</span></footer><div id="onidemde-modal-root"></div><div id="onidemde-toast" role="status" aria-live="polite"></div>';
    status();
  }
  function canvas() {
    const target = $('#onidemde-canvas');
    if (target) {
      const scroll = $('.onidemde-canvas-scroll', target)?.scrollTop || 0;
      target.innerHTML = canvasHTML();
      const el = $('.onidemde-canvas-scroll', target);
      if (el)
        el.scrollTop = scroll;
    }
    const strip = $('#onidemde-context-strip');
    if (strip)
      strip.innerHTML = contextStrip();
    status();
  }
  function inspector() {
    const area = $('#onidemde-inspector');
    if (area)
      area.innerHTML = inspectorHTML();
  }
  function selection(id) {
    selected = id;
    properties = 'content';
    canvas();
    inspector();
    document.querySelectorAll('.onidemde-layer').forEach(el => el.classList.toggle('is-active', el.dataset.id === id));
  }
  function remember() {
    history.push(clone(model));
    if (history.length > 60)
      history.shift();
    future = [];
  }
  function refreshEditor() {
    const scroll = $('.onidemde-canvas-scroll')?.scrollTop || 0;
    render();
    const el = $('.onidemde-canvas-scroll');
    if (el)
      el.scrollTop = scroll;
  }
  function add(type, index) {
    if (!compatible(type))
      return toast('Este componente não é adequado ao perfil da notificação.', 'error');
    if (!cfg.blockDefaults[type] || type === 'native'
      || model.blocks.length >= Number(cfg.maxBlocks))
      return toast('Limite de elementos atingido.', 'error');
    remember();
    const b = blockOf(type, type === 'html' && contexts[emailId] ? {html: '<p style="margin:0;">{{site_name}}</p>'} : {});
    const at = Number.isInteger(index)
      ? index
      : (selected ? model.blocks.findIndex(v => v.id === selected) + 1 : model.blocks.length - 1);
    model.blocks.splice(Math.max(0, at), 0, b);
    selected = b.id;
    properties = 'content';
    refreshEditor();
  }
  function move(id, to) {
    const from = model.blocks.findIndex(b => b.id === id);
    if (from < 0 || to < 0 || to > model.blocks.length || from === to || from + 1 === to)
      return;
    remember();
    const [item] = model.blocks.splice(from, 1);
    model.blocks.splice(to > from ? to - 1 : to, 0, item);
    selected = id;
    refreshEditor();
  }
  function remove(id) {
    const idx = model.blocks.findIndex(b => b.id === id);
    if (idx < 0 || model.blocks[idx].type === 'native')
      return;
    remember();
    model.blocks.splice(idx, 1);
    if (selected === id)
      selected = null;
    refreshEditor();
  }
  function toast(msg, type='success') {
    const target = $('#onidemde-toast');
    if (!target)
      return;
    target.innerHTML = '<div class="onidemde-toast ' + (type === 'error' ? 'is-error' : '') + '">'
      + icon(type === 'error' ? 'warning' : 'yes-alt')
      + '<span>'
      + esc(tr(msg))
      + '</span></div>';
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => {
      if (target.isConnected)
        target.innerHTML = '';
    }, 5000);
  }
  function switchEmail(id) {
    if (!cfg.emails[id] || id === emailId)
      return true;
    if (dirty() && !window.confirm('Há alterações não salvas. Trocar de e-mail e descartá-las?'))
      return false;
    load(id);
    previewEmailId = id;
    active = 'editor';
    render();
    return true;
  }
  function selectPreset(key) {
    const p = cfg.presets.find(v => v.key === key);
    if (!p || !model)
      return;
    if (!window.confirm('Aplicar ' + p.name
      + ' somente neste e-mail? A estrutura será adaptada ao perfil da notificação. Salve como rascunho individual para manter a exceção.'))
      return;
    remember();
    model = fromPreset(p, model.settings);
    selected = null;
    properties = 'content';
    active = 'editor';
    render();
    toast('Modelo aplicado ao editor.');
  }
  async function request(action, extra={}) {
    const fd = new URLSearchParams({
      action: 'onidemde_' + action,
      nonce: cfg.nonce,
      email_id: emailId,
      model: ['save', 'preview', 'send_test', 'publish', 'preflight'].includes(action)
        ? JSON.stringify(model)
        : '',
      ...extra
    });
    const res = await fetch(
      cfg.ajax,
      {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'},
        credentials: 'same-origin',
        body: fd
      }
    );
    let body;
    try {
      body = await res.json();
    } catch (_) {
      throw new Error('Resposta inválida do servidor. Recarregue a página e tente novamente.');
    }
    if (!body.success)
      throw new Error(body.data?.message || 'Não foi possível concluir a operação.');
    return body.data;
  }
  function setBusy(value) {
    busy = value;
    root.classList.toggle('onidemde-busy', value);
    root.setAttribute('aria-busy', String(value));
  }
  async function runHealth() {
    if (busy)
      return;
    setBusy(true);
    try {
      const result = await request('health');
      healthReport = result.report;
      live = result.report.live;
      render();
      toast(result.message);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  async function preflight() {
    if (busy || !model || !live.eligible.includes(emailId))
      return;
    setBusy(true);
    try {
      const r = await request('preflight');
      modal = {type: 'preflight'};
      dialog(
        'Validação do rascunho',
        probeDetails(r.preflight),
        button('close-modal', 'Fechar', 'yes-alt', 'onidemde-primary')
      );
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  function exportHealth() {
    if (!healthReport)
      return;
    const u = URL.createObjectURL(new Blob([JSON.stringify(healthReport, null, 2)], {type: 'application/json;charset=utf-8'})),
    a = document.createElement('a');
    a.href = u;
    a.download = 'onidea-email-designer-diagnostico-' + cfg.version + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  async function liveAction(action, extra={}) {
    if (busy)
      return;
    setBusy(true);
    try {
      const result = await request(action, extra);
      live = result.live;
      healthReport = null;
      modal = null;
      render();
      toast(result.message);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  async function publish() {
    if (!model || !live.eligible.includes(emailId) || busy)
      return;
    if (!window.confirm('Publicar uma cópia do modelo atual? '
      + (live.enabled
      ? 'O próximo disparo elegível poderá usar esta versão. '
      : 'Ela só será usada após ativar a integração. ')
      + 'Nenhum e-mail será enviado agora. Rascunhos permanecem independentes.'))
      return;
    await liveAction('publish');
  }
  function batchCount(selected, total) {
    return tr('%1$s de %2$s elegíveis selecionadas').replace('%1$s', String(selected)).replace(
      '%2$s',
      String(total)
    );
  }
  function openBatch() {
    if (busy || !live.ready)
      return;
    if (dirty() || themeDirty)
      return toast('Salve ou descarte as alterações pendentes antes de publicar em lote.', 'error');
    const list = batchCandidates(),
    available = list.filter(e => e.enabled),
    selected = available.filter(e => !e.published).length;
    if (!available.length)
      return toast('Nenhuma notificação HTML habilitada para publicação em lote.', 'error');
    modal = {type: 'batch'};
    const rows = list.map(e => '<label class="onidemde-batch-row ' + (!e.enabled ? 'is-disabled' : '')
      + '"><input type="checkbox" data-batch-id="'
      + esc(e.id)
      + '" '
      + (!e.enabled ? 'disabled' : e.published ? '' : 'checked')
      + '><span class="onidemde-batch-row-main"><strong>'
      + esc(e.title)
      + '</strong><small>'
      + esc(tr(e.source))
      + (e.name ? ' · ' + esc(e.name) : '')
      + '</small></span><span class="onidemde-batch-status '
      + (e.published ? 'is-existing' : '')
      + '">'
      + esc(tr(!e.enabled ? 'Não elegível em HTML' : e.published ? 'Já publicado' : 'A publicar'))
      + '</span></label>').join('');
    const toolbar = '<div class="onidemde-batch-toolbar">'
      + button(
      'toggle-batch-all',
      selected === available.length ? 'Desmarcar todas' : 'Selecionar todas',
      'yes-alt',
      'onidemde-secondary onidemde-batch-toggle',
      'aria-controls="onidemde-batch-list"'
    )
      + '<span class="onidemde-batch-count" data-batch-count role="status" aria-live="polite">'
      + esc(batchCount(selected, available.length))
      + '</span></div>';
    dialog(
      'Publicar modelos em lote',
      '<p>'
        + esc(tr('Selecione os modelos salvos. As demais notificações mantêm o envio nativo.'))
        + '</p>'
        + toolbar
        + '<div id="onidemde-batch-list" class="onidemde-batch-list" role="group" aria-label="'
        + esc(tr('Notificações compatíveis'))
        + '">'
        + rows
        + '</div><p class="onidemde-note onidemde-batch-note">'
        + icon('info-outline')
        + ' '
        + esc(tr('O lote substitui apenas as publicações escolhidas. Se uma validação falhar, nada será publicado. Nenhum e-mail será enviado.'))
        + '</p>',
      button('close-modal', 'Cancelar', '', 'onidemde-secondary')
        + button('confirm-batch', 'Publicar selecionados', 'upload', 'onidemde-primary', selected ? '' : 'disabled'),
      'onidemde-batch-modal'
    );
  }
  function batchInputs() {
    return Array.from(root.querySelectorAll('[data-batch-id]:not(:disabled)'));
  }
  function syncBatchSelection() {
    const inputs = batchInputs(), selected = inputs.filter(input => input.checked).length;
    const submit = $('[data-action="confirm-batch"]', root);
    const toggle = $('[data-action="toggle-batch-all"]', root);
    const counter = $('[data-batch-count]', root);
    if (submit)
      submit.disabled = selected === 0;
    if (toggle) {
      toggle.disabled = inputs.length === 0;
      const caption = toggle.lastElementChild;
      if (caption)
        caption.textContent = tr(inputs.length && selected === inputs.length ? 'Desmarcar todas' : 'Selecionar todas');
    }
    if (counter)
      counter.textContent = batchCount(selected, inputs.length);
  }
  function toggleBatchAll() {
    if (busy || modal?.type !== 'batch')
      return;
    const inputs = batchInputs(), select = inputs.some(input => !input.checked);
    inputs.forEach(input => {
      input.checked = select;
    });
    syncBatchSelection();
  }
  async function confirmBatch() {
    if (busy || modal?.type !== 'batch' || dirty() || themeDirty)
      return;
    const ids = Array.from(root.querySelectorAll('[data-batch-id]:checked:not(:disabled)')).map(e => e.dataset.batchId);
    const data = batchPayload(ids);
    if (!Object.keys(data).length)
      return toast('Selecione ao menos uma notificação.', 'error');
    // All candidates were explicitly chosen in the dialog, individually or
    // via select all. Previous publications stay unchecked on opening.
    await liveAction('publish_batch', {batch_models: JSON.stringify(data)});
  }
  async function unpublish(id) {
    if (!live.published[id]
      || !window.confirm('Retirar esta publicação e restaurar o envio original para este tipo? O rascunho será preservado.'))
      return;
    await liveAction('unpublish', {email_id: id});
  }
  async function setLive(enabled) {
    if (enabled && (!live.ready || !Object.keys(live.published).length))
      return;
    if (!window.confirm(enabled
      ? 'Ativar os modelos publicados nos próximos e-mails compatíveis do WooCommerce? Valide primeiro em ambiente de testes.'
      : 'Desativar a integração e restaurar os e-mails originais? Os modelos publicados serão mantidos.'))
      return;
    await liveAction('set_live', {enabled: enabled ? '1' : '0'});
  }
  async function save() {
    if (busy)
      return;
    if (models[emailId]?.use_global === true
      && !window.confirm('Salvar como individual substituirá o rascunho guardado deste e-mail. Continuar?'))
      return;
    setBusy(true);
    try {
      const result = await request('save');
      models[emailId] = result.model;
      model = {settings: result.model.settings, blocks: result.model.blocks};
      base = signature(model);
      refreshEditor();
      toast(result.message);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  async function commitTheme(key, settings) {
    if (busy)
      return;
    const cleanInherited = !!model && usesGlobal(emailId) && !dirty();
    setBusy(true);
    try {
      const r = await request('save_theme', {theme_key: key, theme_settings: JSON.stringify(settings)});
      theme = r.theme;
      draftThemeKey = theme.key;
      themeDraft = Object.assign({}, cfg.defaults, presetFor(theme.key).settings, theme.settings);
      themeDirty = false;
      if (cleanInherited)
        load(emailId);
      render();
      toast(r.message);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  function setGlobal(key) {
    const p = cfg.presets.find(x => x.key === key);
    if (!p)
      return;
    if (!window.confirm('Definir ' + p.name
      + ' como tema padrão da loja? Notificações que herdam o tema serão atualizadas. Rascunhos individuais não serão sobrescritos.'))
      return;
    if (themeDirty && !window.confirm('Descartar alterações não salvas da identidade do tema?'))
      return;
    const visual = Object.assign(
      {},
      cfg.defaults,
      p.settings,
      {
        brand: theme.configured
          ? theme.settings.brand
          : (model?.settings.brand || theme.settings.brand || cfg.defaults.brand),
        logo: theme.configured
          ? theme.settings.logo
          : (model?.settings.logo || theme.settings.logo || ''),
        logo_width: theme.settings.logo_width || 0,
        native_palette: theme.settings.native_palette || 'original'
      }
    );
    return commitTheme(key, visual);
  }
  async function setInheritance(inherit) {
    if (!model || busy)
      return;
    if (!window.confirm(inherit
      ? 'Voltar ao tema da loja? Alterações locais não salvas serão descartadas; o rascunho individual salvo continuará guardado.'
      : 'Recuperar o rascunho individual guardado? Alterações locais não salvas serão descartadas.'))
      return;
    if (!models[emailId]) {
      if (inherit) {
        load(emailId);
        render();
        toast('Tema da loja carregado.');
      }return;
    }
    setBusy(true);
    try {
      const r = await request('set_inheritance', {inherit: inherit ? '1' : '0'});
      if (r.model)
        models[emailId] = r.model;
      load(emailId);
      active = 'editor';
      render();
      toast(r.message);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  async function setContext(profile) {
    if (busy || !profile || contextOf(emailId).known !== false || profile === contextOf(emailId).profile)
      return;
    if (!window.confirm('Alterar o perfil editorial desta extensão? O gatilho e os rascunhos salvos não serão modificados.'))
      return;
    const regenerate = usesGlobal(emailId) && !dirty();
    setBusy(true);
    try {
      const r = await request('set_context', {profile});
      contexts[emailId] = r.context;
      samples[emailId] = r.sample;
      if (regenerate)
        load(emailId);
      render();
      toast(r.message);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  function dialog(title, body, actions, width='') {
    const area = $('#onidemde-modal-root');
    area.innerHTML = '<div class="onidemde-modal-overlay"><section class="onidemde-modal ' + width
      + '" role="dialog" aria-modal="true" aria-label="'
      + esc(tr(title))
      + '"><header><div><h2>'
      + esc(tr(title))
      + '</h2><p>'
      + esc(tr(modal?.type === 'batch' ? 'Modelos salvos · sem envio' : 'Dados de exemplo'))
      + '</p></div>'
      + iconButton('close-modal', 'Fechar', 'no-alt')
      + '</header><div class="onidemde-modal-content">'
      + body
      + '</div><footer>'
      + actions
      + '</footer></section></div>';
    const f = area.querySelector('input,button');
    if (f)
      f.focus();
  }
  function closeModal() {
    if (busy)
      return;
    $('#onidemde-modal-root').innerHTML = '';
    modal = null;
  }
  async function preview() {
    if (busy)
      return;
    setBusy(true);
    try {
      const r = await request('preview');
      modal = {type: 'preview', html: r.html};
      showPreview(false);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  function showPreview(source) {
    if (!modal || modal.type !== 'preview')
      return;
    dialog(
      'Prévia do HTML de e-mail',
      '<div class="onidemde-preview-tabs">'
        + button('preview-visual', 'Visual', 'visibility', source ? 'onidemde-secondary' : 'onidemde-primary')
        + button(
        'preview-source',
        'Código gerado',
        'editor-code',
        source ? 'onidemde-primary' : 'onidemde-secondary'
      )
        + '</div>'
        + (source
        ? '<textarea class="onidemde-code-input" readonly aria-label="HTML gerado">'
        + esc(modal.html)
        + '</textarea>'
        + help('O código final é somente leitura. Para editar HTML livremente, utilize o componente HTML personalizado.')
        : '<iframe title="Prévia do HTML gerado" id="onidemde-html-preview" referrerpolicy="no-referrer" sandbox></iframe>'),
      button('close-modal', 'Fechar', '', 'onidemde-secondary')
        + button('export', 'Baixar HTML', 'download', 'onidemde-primary'),
      'onidemde-modal-wide'
    );
    if (!source)
      $('#onidemde-html-preview').srcdoc = isolatedPreview(modal.html);
  }
  function editCode() {
    const current = selectedBlock(), existing = current && current.type === 'html';
    if (!existing && model.blocks.length >= Number(cfg.maxBlocks))
      return toast('Limite de elementos atingido.', 'error');
    const b = existing ? current : blockOf('html', contexts[emailId] ? {html: '<p style="margin:0;">{{site_name}}</p>'} : {});
    modal = {
      type: 'code',
      id: existing ? b.id : null,
      draft: b,
      index: current
        ? model.blocks.findIndex(v => v.id === current.id) + 1
        : Math.max(0, model.blocks.length - 1)
    };
    dialog(
      'Editar HTML personalizado',
      '<div class="onidemde-code-layout"><div><label class="onidemde-field"><span>Código HTML</span><textarea id="onidemde-html-code" class="onidemde-code-input" maxlength="12000" spellcheck="false">'
        + esc(b.html || '')
        + '</textarea></label>'
        + help('O conteúdo é sanitizado pelo servidor. Scripts, formulários e iframes não são permitidos. O bloco nativo do WooCommerce continua protegido.')
        + '</div><aside><h3>'
        + esc(tr('Variáveis'))
        + '</h3>'
        + variables()
        + '</aside></div>',
      button('close-modal', 'Cancelar', '', 'onidemde-secondary')
        + button('apply-code', 'Aplicar HTML', 'saved', 'onidemde-primary'),
      'onidemde-modal-wide'
    );
  }
  function applyCode() {
    if (busy || !modal || modal.type !== 'code')
      return;
    const b = modal.id ? model.blocks.find(x => x.id === modal.id) : modal.draft, input = $('#onidemde-html-code');
    if (!b || !input)
      return;
    remember();
    b.html = input.value;
    if (!modal.id)
      model.blocks.splice(modal.index, 0, b);
    selected = b.id;
    properties = 'content';
    closeModal();
    refreshEditor();
    toast('Código aplicado ao rascunho.');
  }
  let lastVariableTarget = null;
  function insertVariable(value) {
    const t = modal?.type === 'code' ? $('#onidemde-html-code') : lastVariableTarget;
    if (t && t.isConnected && !t.readOnly && typeof t.selectionStart === 'number') {
      const isUrl = t.dataset.field === 'url';
      if (isUrl
        && !['{{tracking_url}}', '{{order_url}}', '{{website_url}}', '{{payment_url}}'].includes(value)) {
        return toast('Escolha uma variável de link para o destino do botão.', 'error');
      }const start = isUrl ? 0 : t.selectionStart, end = isUrl ? t.value.length : t.selectionEnd;
      t.setRangeText(value, start, end, 'end');
      t.dispatchEvent(new Event('input', {bubbles: true}));
      t.focus();
      return;
    }
    const b = selectedBlock();
    if (b
      && ['text', 'heading', 'button', 'footer', 'support', 'html', 'tracking', 'timeline', 'social', 'store_footer'].includes(b.type)) {
      remember();
      const key = b.type === 'html' ? 'html' : 'text';
      b[key] = (b[key] || '') + ' ' + value;
      canvas();
      inspector();
      toast('Variável inserida.');
    }
    else if (!b) {
      remember();
      model.settings.subject = (model.settings.subject || '') + ' ' + value;
      canvas();
      inspector();
      toast('Variável inserida no assunto.');
    } else toast('Selecione um campo de texto ou um elemento HTML.', 'error');
  }
  function test() {
    modal = {type: 'test'};
    dialog(
      'Enviar e-mail de teste',
      '<p>Envia uma prévia com dados de exemplo ao destinatário informado.</p><form id="onidemde-test-form"><label class="onidemde-field"><span>Destinatário do teste</span><input type="email" id="onidemde-recipient" required value="'
        + esc(cfg.testRecipient)
        + '" autocomplete="email"></label></form><p class="onidemde-note">'
        + icon('info-outline')
        + ' O WordPress encaminhará o e-mail pelo método de envio configurado. O aceite não comprova a entrega.</p>',
      button('close-modal', 'Cancelar', '', 'onidemde-secondary')
        + button('send', 'Enviar teste', 'email-alt2', 'onidemde-primary')
    );
    $('#onidemde-recipient').focus();
  }
  async function send() {
    const input = $('#onidemde-recipient');
    if (!input || !input.reportValidity() || busy)
      return;
    setBusy(true);
    try {
      const r = await request('send_test', {recipient: input.value});
      setBusy(false);
      closeModal();
      toast(r.message);
    }
    catch (e) {
      toast(e.message, 'error');
    } finally {
      setBusy(false);
    }
  }
  function exportHTML() {
    if (!modal || modal.type !== 'preview')
      return;
    const u = URL.createObjectURL(new Blob([modal.html], {type: 'text/html;charset=utf-8'})),
    a = document.createElement('a');
    a.href = u;
    a.download = 'onidea-' + emailId + '-teste.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  function selectMedia(scope) {
    if (!window.wp?.media)
      return toast('Biblioteca de mídia indisponível neste ambiente.', 'error');
    const id = selected;
    const media = wp.media({title: 'Selecionar imagem', button: {text: 'Usar imagem'}, library: {type: 'image'}, multiple: false});
    media.on(
      'select',
      () => {
        const file = media.state().get('selection').first().toJSON();
        if (!url(file.url))
          return;
        if (scope === 'theme-logo') {
          themeDraft.logo = file.url;
          themeDirty = true;
          render();
          return;
        }remember();
        if (scope === 'logo')
          model.settings.logo = file.url;
        else {
          const b = model.blocks.find(x => x.id === id);
          if (b) {
            b.image = file.url;
            b.alt = file.alt || b.alt;
          }
        }canvas();
        inspector();
      }
    );
    media.open();
  }
  function placeContextTip(tip) {
    if (!tip)
      return;
    const trigger = tip.querySelector('.onidemde-context-tip-button'),
    panel = tip.querySelector('.onidemde-tip-panel');
    if (!trigger || !panel)
      return;
    const b = trigger.getBoundingClientRect(),
    p = panel.getBoundingClientRect(),
    vw = document.documentElement.clientWidth,
    vh = document.documentElement.clientHeight;
    const left = Math.max(8, Math.min(b.right - p.width, vw - p.width - 8)), below = b.bottom + 7;
    panel.style.left = left + 'px';
    panel.style.top = Math.max(8, below + p.height <= vh - 8 ? below : b.top - p.height - 7) + 'px';
  }
  root.addEventListener(
    'pointerover',
    e => {
      const tip = e.target.closest?.('.onidemde-context-tip');
      if (tip) {
        tip.classList.remove('is-dismissed');
        placeContextTip(tip);
      }
    }
  );
  function repositionContextTip() {
    const tip = $('.onidemde-context-tip');
    if (tip?.matches(':hover, :focus-within, .is-pinned')
      && !tip.classList.contains('is-dismissed'))
      placeContextTip(tip);
  }
  window.addEventListener('resize', repositionContextTip);
  window.addEventListener('scroll', repositionContextTip, true);
  root.addEventListener(
    'click',
    e => {
      const tipButton = e.target.closest?.('.onidemde-context-tip-button'), tip = $('.onidemde-context-tip');
      if (tipButton && tip) {
        const pinned = tip.classList.toggle('is-pinned');
        tip.classList.toggle('is-dismissed', !pinned);
        placeContextTip(tip);
        return;
      }
      if (tip) {
        tip.classList.remove('is-pinned');
        if (!e.target.closest?.('.onidemde-context-tip'))
          tip.classList.add('is-dismissed');
      }
      const el = e.target.closest('[data-action]');
      if (!el || busy || el.disabled)
        return;
      const {action, id, value, type, key} = el.dataset;
      if (action === 'nav') {
        active = value;
        render();
      }
      else if (action === 'device') {
        device = value;
        refreshEditor();
      }
      else if (action === 'left-tab') {
        leftTab = value;
        refreshEditor();
      }
      else if (action === 'properties') {
        properties = value;
        inspector();
      }
      else if (action === 'select')
        selection(id);
      else if (action === 'settings')
        selection(null);
      else if (action === 'add')
        add(type);
      else if (action === 'up' || action === 'down') {
        const at = model.blocks.findIndex(b => b.id === id);
        move(id, action === 'up' ? at - 1 : at + 2);
      }
      else if (action === 'duplicate') {
        if (model.blocks.length >= Number(cfg.maxBlocks))
          return toast('Limite de elementos atingido.', 'error');
        const at = model.blocks.findIndex(b => b.id === id);
        if (at < 0 || model.blocks[at].type === 'native')
          return;
        remember();
        const item = {...clone(model.blocks[at]), id: uid()};
        model.blocks.splice(at + 1, 0, item);
        selected = item.id;
        refreshEditor();
      }
      else if (action === 'delete')
        remove(id);
      else if (action === 'undo' && history.length) {
        future.push(clone(model));
        model = history.pop();
        if (!selectedBlock())
          selected = null;
        refreshEditor();
      }
      else if (action === 'redo' && future.length) {
        history.push(clone(model));
        model = future.pop();
        if (!selectedBlock())
          selected = null;
        refreshEditor();
      }
      else if (action === 'save')
        save();
      else if (action === 'health-run')
        runHealth();
      else if (action === 'health-export')
        exportHealth();
      else if (action === 'preflight')
        preflight();
      else if (action === 'publish')
        publish();
      else if (action === 'publish-batch')
        openBatch();
      else if (action === 'toggle-batch-all')
        toggleBatchAll();
      else if (action === 'confirm-batch')
        confirmBatch();
      else if (action === 'unpublish')
        unpublish(id);
      else if (action === 'set-live')
        setLive(value === '1');
      else if (action === 'edit-email') {
        if (switchEmail(id)) {
          active = 'editor';
          render();
        }
      }
      else if (action === 'apply-template')
        selectPreset(key);
      else if (action === 'set-global')
        setGlobal(key);
      else if (action === 'save-theme-identity') {
        if (root.querySelector('[data-theme][aria-invalid="true"]'))
          return toast('Revise os códigos HEX antes de salvar.', 'error');
        commitTheme(draftThemeKey, themeDraft);
      }
      else if (action === 'reset-theme-draft')
        resetThemeDraft();
      else if (action === 'remove-theme-logo') {
        themeDraft.logo = '';
        themeDirty = true;
        render();
      }
      else if (action === 'filter-library') {
        libraryFilter = value;
        updateLibrary();
      }
      else if (action === 'preview-theme')
        showThemePreview(true);
      else if (action === 'preview-template')
        showThemePreview(false, key);
      else if (action === 'inherit')
        setInheritance(true);
      else if (action === 'restore-local')
        setInheritance(false);
      else if (action === 'save-profile')
        setContext($('#onidemde-profile-choice')?.value);
      else if (action === 'preview')
        preview();
      else if (action === 'code' || action === 'edit-code')
        editCode();
      else if (action === 'apply-code')
        applyCode();
      else if (action === 'preview-visual')
        showPreview(false);
      else if (action === 'preview-source')
        showPreview(true);
      else if (action === 'gradient-mode') {
        remember();
        const obj = selectedBlock() || model.settings;
        obj[key + '_mode'] = value;
        canvas();
        inspector();
      }
      else if (action === 'align' && selectedBlock()) {
        remember();
        selectedBlock().align = value;
        canvas();
        inspector();
      }
      else if (action === 'insert-var')
        insertVariable(value);
      else if (action === 'test')
        test();
      else if (action === 'send')
        send();
      else if (action === 'close-modal')
        closeModal();
      else if (action === 'export')
        exportHTML();
      else if (action === 'media-theme-logo')
        selectMedia('theme-logo');
      else if (action === 'media-logo')
        selectMedia('logo');
      else if (action === 'media-image')
        selectMedia('image');
      else if (action === 'clear-color') {
        remember();
        (selectedBlock() || model.settings)[key] = '';
        canvas();
        inspector();
      }
      else if (action === 'copy-var') {
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(value).then(() => toast('Variável copiada.')).catch(() => toast('Copie a variável: ' + value, 'error'));
        else toast('Copie a variável: ' + value);
      }
    }
  );
  root.addEventListener(
    'input',
    e => {
      if (e.target.id === 'onidemde-library-search') {
        libraryQuery = e.target.value;
        updateLibrary();
        return;
      }
      if (e.target.dataset?.theme) {
        updateThemeField(e.target);
        return;
      }
      if (e.target.classList.contains('onidemde-variable-search')) {
        const term = e.target.value.trim().toLowerCase();
        const panel = e.target.closest('.onidemde-variable-panel');
        panel.querySelectorAll('.onidemde-variable-row').forEach(row => row.hidden = !row.dataset.search.includes(term));
        panel.querySelectorAll('.onidemde-variable-group').forEach(group => group.hidden = !group.querySelector('.onidemde-variable-row:not([hidden])'));
        return;
      }
      const input = e.target.closest('[data-field]');
      if (!input || !model || busy)
        return;
      const b = selectedBlock();
      const obj = input.dataset.scope === 'settings' ? model.settings : (b || model.settings);
      if (!input._onidemdeRemembered) {
        remember();
        input._onidemdeRemembered = true;
      }
      obj[input.dataset.field] = input.dataset.field === 'image_width'
        ? Math.round(num(input.value, 0, 720, 0))
        : input.type === 'range' ? Number(input.value) : input.value;
      if (input.dataset.field === 'image_width') {
        const group = input.closest('.onidemde-image-size'), value = obj.image_width;
        if (group) {
          group.querySelectorAll('[data-field="image_width"]').forEach(el => {
            if (el !== input)
              el.value = String(value);
          });
          const label = group.querySelector('small');
          if (label)
            label.textContent = value === 0 ? 'Automático' : value + ' px';
        }
      }
      if (input.type === 'range') {
        const o = input.closest('label')?.querySelector('output');
        if (o)
          o.textContent = input.value + ' ' + (input.dataset.unit || 'px');
      }
      if (input.type === 'color') {
        const c = input.parentElement.querySelector('code');
        if (c)
          c.textContent = input.value;
      }
      const key = input.dataset.field.replace(/_(end|angle)$/, '');
      const swatch = $('[data-gradient-swatch="' + key + '"]', root);
      if (swatch)
        swatch.style.cssText = styleBg(
          obj,
          key,
          key === 'bg'
            ? (selectedBlock()?.type === 'button' ? model.settings.accent : model.settings.surface)
            : hex(obj[key], '#ffffff')
        );
      canvas();
    }
  );
  root.addEventListener(
    'focusin',
    e => {
      const t = e.target, tip = t.closest?.('.onidemde-context-tip');
      if (tip) {
        tip.classList.remove('is-dismissed');
        placeContextTip(tip);
      }if (t.matches('textarea[data-field="text"],input[data-field="subject"],input[data-field="preheader"],input[data-field="url"]'))
        lastVariableTarget = t;
    }
  );
  root.addEventListener(
    'change',
    e => {
      if (e.target.dataset?.batchId) {
        syncBatchSelection();
        return;
      }
      if (e.target.id === 'onidemde-theme-select') {
        stageTheme(e.target.value);
        return;
      }
      if (e.target.id === 'onidemde-preview-email') {
        previewEmailId = e.target.value;
        refreshThemePreview();
        updateLibrary();
        return;
      }
      if (e.target.dataset?.theme) {
        updateThemeField(e.target);
        return;
      }
      if (e.target.id === 'onidemde-editor-height') {
        editorHeight = e.target.value;
        refreshEditor();
        return;
      }
      if (e.target.id === 'onidemde-email-select' && !switchEmail(e.target.value))
        e.target.value = emailId;
      if (e.target.matches('[data-field]')) {
        e.target._onidemdeRemembered = false;
        if (e.target.dataset.field === 'image_width' && selectedBlock())
          e.target.value = String(selectedBlock().image_width);
      }
    }
  );
  root.addEventListener(
    'submit',
    e => {
      if (e.target.id === 'onidemde-test-form') {
        e.preventDefault();
        send();
      }
    }
  );
  root.addEventListener(
    'dragstart',
    e => {
      const source = e.target.closest('[data-drag-type],[data-drag-id]');
      if (!source || busy) {
        e.preventDefault();
        return;
      }
      drag = source.dataset.dragType ? {type: source.dataset.dragType} : {id: source.dataset.dragId};
      e.dataTransfer.effectAllowed = drag.id ? 'move' : 'copy';
      e.dataTransfer.setData('text/plain', drag.id || drag.type);
      root.classList.add('onidemde-dragging');
      source.classList.add('onidemde-drag-source');
    }
  );
  function dropIndex(e) {
    const gap = e.target.closest('[data-drop-index]');
    if (gap)
      return Number(gap.dataset.dropIndex);
    const block = e.target.closest('.onidemde-block,.onidemde-layer');
    if (block) {
      const at = model.blocks.findIndex(b => b.id === (block.dataset.dragId || block.dataset.id));
      const rect = block.getBoundingClientRect();
      return at + (e.clientY > rect.top + rect.height / 2 ? 1 : 0);
    } return null;
  }
  function dragClear() {
    root.classList.remove('onidemde-dragging');
    root.querySelectorAll('.onidemde-drag-source,.onidemde-drop-target').forEach(x => x.classList.remove('onidemde-drag-source', 'onidemde-drop-target'));
    drag = null;
  }
  root.addEventListener(
    'dragover',
    e => {
      if (!drag)
        return;
      const index = dropIndex(e);
      if (index === null)
        return;
      e.preventDefault();
      e.dataTransfer.dropEffect = drag.id ? 'move' : 'copy';
      root.querySelectorAll('.onidemde-drop-target').forEach(x => x.classList.remove('onidemde-drop-target'));
      const gap = $('[data-drop-index="' + index + '"]', root);
      if (gap)
        gap.classList.add('onidemde-drop-target');
    }
  );
  root.addEventListener(
    'drop',
    e => {
      if (!drag)
        return;
      const at = dropIndex(e);
      if (at === null) {
        dragClear();
        return;
      }e.preventDefault();
      const item = drag;
      dragClear();
      if (item.id)
        move(item.id, at);
      else add(item.type, at);
    }
  );
  root.addEventListener('dragend', dragClear);
  root.addEventListener(
    'keydown',
    e => {
      if (e.key === 'Escape' && modal) {
        closeModal();
        return;
      }
      if (e.key === 'Escape') {
        const tip = $('.onidemde-context-tip');
        if (tip) {
          tip.classList.remove('is-pinned');
          tip.classList.add('is-dismissed');
        }
      }
      if (e.key === 'Enter' && e.target.classList.contains('onidemde-block')) {
        e.preventDefault();
        selection(e.target.dataset.id);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && active === 'editor' && model) {
        e.preventDefault();
        if (modal?.type === 'code')
          applyCode();
        else if (!modal)
          save();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z'
        && !e.target.matches('input,textarea,select')) {
        e.preventDefault();
        const a = $('[data-action="' + (e.shiftKey ? 'redo' : 'undo') + '"]');
        a?.click();
      }
    }
  );
  window.addEventListener(
    'beforeunload',
    e => {
      if (dirty() || themeDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    }
  );
  render();
})();

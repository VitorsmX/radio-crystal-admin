import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksText extends Struct.ComponentSchema {
  collectionName: 'components_blocks_texts';
  info: {
    displayName: 'Text';
  };
  attributes: {
    content: Schema.Attribute.RichText;
  };
}

export interface BlocksVideo extends Struct.ComponentSchema {
  collectionName: 'components_blocks_videos';
  info: {
    displayName: 'Video';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
    video: Schema.Attribute.JSON &
      Schema.Attribute.CustomField<'plugin::strapi-plugin-yt-clips.strapi-plugin-yt-clips'>;
    videoUrl: Schema.Attribute.String;
  };
}

export interface ElementsAtributosDaPessoa extends Struct.ComponentSchema {
  collectionName: 'components_elements_atributos_da_pessoas';
  info: {
    displayName: 'Atributos da Pessoa';
    icon: 'walk';
  };
  attributes: {
    AtributoPessoa: Schema.Attribute.String;
  };
}

export interface ElementsBotao extends Struct.ComponentSchema {
  collectionName: 'components_elements_botaos';
  info: {
    displayName: 'Bot\u00E3o';
    icon: 'cursor';
  };
  attributes: {
    externo: Schema.Attribute.Boolean;
    link: Schema.Attribute.String;
    texto: Schema.Attribute.String;
  };
}

export interface ElementsBotaoComLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_botao_com_links';
  info: {
    displayName: 'BotaoComLink';
    icon: 'attachment';
  };
  attributes: {
    link: Schema.Attribute.String & Schema.Attribute.Required;
    textoBotao: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 5;
      }>;
  };
}

export interface ElementsCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_cards';
  info: {
    displayName: 'Card';
  };
  attributes: {
    heading: Schema.Attribute.String;
    icon: Schema.Attribute.Enumeration<
      ['Frame', 'Download', 'Globe', 'Sparkles', 'LayoutPanelLeft', 'Palette']
    >;
    text: Schema.Attribute.Text;
  };
}

export interface ElementsCardComLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_card_com_links';
  info: {
    description: '';
    displayName: 'Card Com Link';
    icon: 'cursor';
  };
  attributes: {
    descricao: Schema.Attribute.RichText &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 10;
      }>;
    externo: Schema.Attribute.Boolean;
    Imagem: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    link: Schema.Attribute.String;
    titulo: Schema.Attribute.String;
  };
}

export interface ElementsCardDeAvatarUnico extends Struct.ComponentSchema {
  collectionName: 'components_elements_card_de_avatar_unicos';
  info: {
    description: '';
    displayName: 'Card de Avatar \u00DAnico';
    icon: 'book';
  };
  attributes: {
    atributosPessoa: Schema.Attribute.Component<
      'elements.atributos-da-pessoa',
      true
    >;
    Avatar: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    linkSociais: Schema.Attribute.Component<
      'elements.links-e-icones-redes-sociais',
      true
    > &
      Schema.Attribute.Required;
    NomePessoa: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 50;
        minLength: 5;
      }>;
    QrCodeAvatar: Schema.Attribute.Media<'images', true> &
      Schema.Attribute.Required;
  };
}

export interface ElementsCardDeSorteio extends Struct.ComponentSchema {
  collectionName: 'components_elements_card_de_sorteios';
  info: {
    displayName: 'Card de Sorteio';
    icon: 'book';
  };
  attributes: {
    Descricao: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 700;
        minLength: 10;
      }>;
    imagensSorteio: Schema.Attribute.Media<'images', true> &
      Schema.Attribute.Required;
    listaSimples: Schema.Attribute.Component<'elements.lista-simples', false>;
  };
}

export interface ElementsCardGanhador extends Struct.ComponentSchema {
  collectionName: 'components_elements_card_ganhadors';
  info: {
    displayName: 'CardGanhador';
    icon: 'emotionHappy';
  };
  attributes: {
    CidadeGanhador: Schema.Attribute.String;
    GanhadorSigiloso: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    NomeGanhador: Schema.Attribute.String;
    PremioQueGanhou: Schema.Attribute.String;
  };
}

export interface ElementsCarrossel extends Struct.ComponentSchema {
  collectionName: 'components_elements_carrossels';
  info: {
    displayName: 'Carrossel';
    icon: 'landscape';
  };
  attributes: {
    CardComLink: Schema.Attribute.Component<'elements.card-com-link', true>;
  };
}

export interface ElementsCarrosselComPrevias extends Struct.ComponentSchema {
  collectionName: 'components_elements_carrossel_com_previas';
  info: {
    description: '';
    displayName: 'Carrossel com Previas';
    icon: 'landscape';
  };
  attributes: {
    botao: Schema.Attribute.Component<'elements.botao', false> &
      Schema.Attribute.Required;
    carrosselPrevia: Schema.Attribute.Component<'elements.carrossel', false> &
      Schema.Attribute.SetMinMax<
        {
          max: 10;
          min: 1;
        },
        number
      >;
    tituloComDoisSubtitulos: Schema.Attribute.Component<
      'elements.titulo-com-dois-subtitulos',
      false
    > &
      Schema.Attribute.Required;
  };
}

export interface ElementsCartaoPerguntaResposta extends Struct.ComponentSchema {
  collectionName: 'components_elements_cartao_pergunta_respostas';
  info: {
    displayName: 'Cart\u00E3o Pergunta/ Resposta';
    icon: 'question';
  };
  attributes: {
    Pergunta: Schema.Attribute.String & Schema.Attribute.Required;
    Resposta: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 400;
        minLength: 3;
      }>;
  };
}

export interface ElementsFeature extends Struct.ComponentSchema {
  collectionName: 'components_elements_features';
  info: {
    displayName: 'Feature';
  };
  attributes: {
    description: Schema.Attribute.String;
  };
}

export interface ElementsItemDeLista extends Struct.ComponentSchema {
  collectionName: 'components_elements_item_de_listas';
  info: {
    displayName: 'Item de Lista';
    icon: 'check';
  };
  attributes: {
    textoDoItemDeLista: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 1000;
        minLength: 5;
      }>;
  };
}

export interface ElementsLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_links';
  info: {
    description: '';
    displayName: 'Link';
  };
  attributes: {
    destaquePrimario: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    externo: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    link: Schema.Attribute.String;
    texto: Schema.Attribute.String;
  };
}

export interface ElementsLinksEIconesRedesSociais
  extends Struct.ComponentSchema {
  collectionName: 'components_elements_links_e_icones_redes_sociais';
  info: {
    displayName: 'Links e Icones Redes Sociais';
    icon: 'link';
  };
  attributes: {
    linkRedeSocial: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 5;
      }>;
    NomeRedeSocial: Schema.Attribute.Enumeration<
      ['LinkedIn', 'Github', 'WhatsApp', 'Facebook', 'Instagram']
    >;
  };
}

export interface ElementsListaSimples extends Struct.ComponentSchema {
  collectionName: 'components_elements_lista_simples';
  info: {
    displayName: 'Lista Simples';
    icon: 'bulletList';
  };
  attributes: {
    itemDeLista: Schema.Attribute.Component<'elements.item-de-lista', true>;
    TituloDaLista: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 5;
      }> &
      Schema.Attribute.DefaultTo<'Regras para participar'>;
  };
}

export interface ElementsLogoWithImage extends Struct.ComponentSchema {
  collectionName: 'components_elements_logo_with_images';
  info: {
    description: '';
    displayName: 'Logo Com Imagem';
    icon: 'crown';
  };
  attributes: {
    link: Schema.Attribute.String;
    LogoImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    logoText: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsPatrocinador extends Struct.ComponentSchema {
  collectionName: 'components_elements_patrocinadors';
  info: {
    description: '';
    displayName: 'Patrocinador';
    icon: 'store';
  };
  attributes: {
    imagemMarca: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    link: Schema.Attribute.String;
    NumeroDeEstrelas: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<5>;
    texto: Schema.Attribute.String;
  };
}

export interface ElementsPriceCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_price_cards';
  info: {
    description: '';
    displayName: 'Price Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    feature: Schema.Attribute.Component<'elements.feature', true>;
    heading: Schema.Attribute.String;
    link: Schema.Attribute.Component<'elements.link', false>;
    price: Schema.Attribute.String;
    selected: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface ElementsSecoesDeLinksComTitulo extends Struct.ComponentSchema {
  collectionName: 'components_elements_secoes_de_links_com_titulos';
  info: {
    displayName: 'Se\u00E7\u00F5es de Links Com Titulo';
    icon: 'attachment';
  };
  attributes: {
    linkRedeSocial: Schema.Attribute.Component<'elements.link', true>;
    Titulo: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
  };
}

export interface ElementsTituloComDoisSubtitulos
  extends Struct.ComponentSchema {
  collectionName: 'components_elements_titulo_com_dois_subtitulos';
  info: {
    displayName: 'Titulo com Dois Subt\u00EDtulos';
    icon: 'bold';
  };
  attributes: {
    subtitulo: Schema.Attribute.String;
    subtituloSublinhado: Schema.Attribute.String;
    titulo: Schema.Attribute.String;
  };
}

export interface LayoutCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_layout_card_grids';
  info: {
    description: '';
    displayName: 'Card Grid';
  };
  attributes: {
    cardItems: Schema.Attribute.Component<'elements.card', true>;
  };
}

export interface LayoutContentWithImage extends Struct.ComponentSchema {
  collectionName: 'components_layout_content_with_images';
  info: {
    displayName: 'Content With Image';
  };
  attributes: {
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    reverse: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subHeading: Schema.Attribute.String;
    text: Schema.Attribute.Text;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    description: '';
    displayName: 'Footer';
  };
  attributes: {
    LinkRedeSocialComTitulo: Schema.Attribute.Component<
      'elements.secoes-de-links-com-titulo',
      true
    >;
    LogoRodape: Schema.Attribute.Component<'elements.logo-with-image', false>;
    text: Schema.Attribute.Text;
    TextoComLinkDireitoAutoral: Schema.Attribute.Component<
      'elements.link',
      false
    > &
      Schema.Attribute.Required;
  };
}

export interface LayoutHero extends Struct.ComponentSchema {
  collectionName: 'components_layout_heroes';
  info: {
    description: '';
    displayName: 'Hero';
  };
  attributes: {
    botaoDoBanner: Schema.Attribute.Component<'elements.link', true>;
    imagem: Schema.Attribute.Media<'images'>;
    PlayerRadio: Schema.Attribute.Component<'elements.link', false>;
    subtexto: Schema.Attribute.Text;
    textoDeTitulo: Schema.Attribute.String;
  };
}

export interface LayoutPatrocinadores extends Struct.ComponentSchema {
  collectionName: 'components_layout_patrocinadores';
  info: {
    description: '';
    displayName: 'Patrocinadores';
    icon: 'briefcase';
  };
  attributes: {
    imagemDeFundo: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    marcaComFoto: Schema.Attribute.Component<'elements.patrocinador', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 25;
          min: 1;
        },
        number
      >;
    textoDeTitulo: Schema.Attribute.String;
  };
}

export interface LayoutPerguntasERespostas extends Struct.ComponentSchema {
  collectionName: 'components_layout_perguntas_e_respostas';
  info: {
    displayName: 'Perguntas e Respostas';
    icon: 'information';
  };
  attributes: {
    CartaoPerguntaResposta: Schema.Attribute.Component<
      'elements.cartao-pergunta-resposta',
      true
    > &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    subtitulo: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 5;
      }>;
    TituloPerguntasERespostas: Schema.Attribute.String;
  };
}

export interface LayoutPriceGrid extends Struct.ComponentSchema {
  collectionName: 'components_layout_price_grids';
  info: {
    displayName: 'Price Grid';
  };
  attributes: {
    priceCard: Schema.Attribute.Component<'elements.price-card', true>;
  };
}

export interface LayoutSecaoDeAnuncios extends Struct.ComponentSchema {
  collectionName: 'components_layout_secao_de_anuncios';
  info: {
    displayName: 'Se\u00E7\u00E3o de An\u00FAncios';
    icon: 'cast';
  };
  attributes: {
    CardDeAnuncio: Schema.Attribute.Component<'elements.card-com-link', true>;
  };
}

export interface LayoutSecaoDePrevias extends Struct.ComponentSchema {
  collectionName: 'components_layout_secao_de_previas';
  info: {
    displayName: 'Se\u00E7\u00E3o de Pr\u00E9vias';
  };
  attributes: {
    CarrosselComPreviasBlog: Schema.Attribute.Component<
      'elements.carrossel-com-previas',
      false
    >;
    ImagemDeFundo: Schema.Attribute.Media<'images'>;
    ModoAutomatico: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface LayoutSecaoDeTime extends Struct.ComponentSchema {
  collectionName: 'components_layout_secao_de_times';
  info: {
    displayName: 'Se\u00E7\u00E3o de Time';
    icon: 'user';
  };
  attributes: {
    BotaoDoTimeCTA: Schema.Attribute.Component<
      'elements.botao-com-link',
      false
    > &
      Schema.Attribute.Required;
    CardDePessoa: Schema.Attribute.Component<
      'elements.card-de-avatar-unico',
      true
    > &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    subtitulo: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 5;
      }>;
    titulo: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 5;
      }>;
  };
}

export interface LayoutSectionHeading extends Struct.ComponentSchema {
  collectionName: 'components_layout_section_headings';
  info: {
    displayName: 'Section Heading';
  };
  attributes: {
    heading: Schema.Attribute.Text;
    subHeading: Schema.Attribute.String;
    text: Schema.Attribute.Text;
  };
}

export interface LayoutSorteios extends Struct.ComponentSchema {
  collectionName: 'components_layout_sorteios';
  info: {
    description: '';
    displayName: 'Sorteios';
    icon: 'rocket';
  };
  attributes: {
    BotaoComLink: Schema.Attribute.Component<'elements.botao-com-link', false>;
    DescricaoSorteio: Schema.Attribute.String;
    Icone: Schema.Attribute.Media<'images'>;
    textoDeTituloSorteio: Schema.Attribute.String;
  };
}

export interface LayoutTopNav extends Struct.ComponentSchema {
  collectionName: 'components_layout_top_navs';
  info: {
    description: '';
    displayName: 'Top Nav';
  };
  attributes: {
    cta: Schema.Attribute.Component<'elements.link', false>;
    LogoWithImage: Schema.Attribute.Component<'elements.logo-with-image', true>;
    navItems: Schema.Attribute.Component<'elements.link', true>;
  };
}

export interface SharedOpenGraph extends Struct.ComponentSchema {
  collectionName: 'components_shared_open_graphs';
  info: {
    displayName: 'openGraph';
    icon: 'project-diagram';
  };
  attributes: {
    ogDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogType: Schema.Attribute.String;
    ogUrl: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaRobots: Schema.Attribute.String;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    metaViewport: Schema.Attribute.String;
    openGraph: Schema.Attribute.Component<'shared.open-graph', false>;
    structuredData: Schema.Attribute.JSON;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'blocks.text': BlocksText;
      'blocks.video': BlocksVideo;
      'elements.atributos-da-pessoa': ElementsAtributosDaPessoa;
      'elements.botao': ElementsBotao;
      'elements.botao-com-link': ElementsBotaoComLink;
      'elements.card': ElementsCard;
      'elements.card-com-link': ElementsCardComLink;
      'elements.card-de-avatar-unico': ElementsCardDeAvatarUnico;
      'elements.card-de-sorteio': ElementsCardDeSorteio;
      'elements.card-ganhador': ElementsCardGanhador;
      'elements.carrossel': ElementsCarrossel;
      'elements.carrossel-com-previas': ElementsCarrosselComPrevias;
      'elements.cartao-pergunta-resposta': ElementsCartaoPerguntaResposta;
      'elements.feature': ElementsFeature;
      'elements.item-de-lista': ElementsItemDeLista;
      'elements.link': ElementsLink;
      'elements.links-e-icones-redes-sociais': ElementsLinksEIconesRedesSociais;
      'elements.lista-simples': ElementsListaSimples;
      'elements.logo-with-image': ElementsLogoWithImage;
      'elements.patrocinador': ElementsPatrocinador;
      'elements.price-card': ElementsPriceCard;
      'elements.secoes-de-links-com-titulo': ElementsSecoesDeLinksComTitulo;
      'elements.titulo-com-dois-subtitulos': ElementsTituloComDoisSubtitulos;
      'layout.card-grid': LayoutCardGrid;
      'layout.content-with-image': LayoutContentWithImage;
      'layout.footer': LayoutFooter;
      'layout.hero': LayoutHero;
      'layout.patrocinadores': LayoutPatrocinadores;
      'layout.perguntas-e-respostas': LayoutPerguntasERespostas;
      'layout.price-grid': LayoutPriceGrid;
      'layout.secao-de-anuncios': LayoutSecaoDeAnuncios;
      'layout.secao-de-previas': LayoutSecaoDePrevias;
      'layout.secao-de-time': LayoutSecaoDeTime;
      'layout.section-heading': LayoutSectionHeading;
      'layout.sorteios': LayoutSorteios;
      'layout.top-nav': LayoutTopNav;
      'shared.open-graph': SharedOpenGraph;
      'shared.seo': SharedSeo;
    }
  }
}

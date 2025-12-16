import type { Schema, Struct } from '@strapi/strapi';

export interface GlobalGlobalBadge extends Struct.ComponentSchema {
  collectionName: 'components_global_global_badges';
  info: {
    displayName: 'global.badge';
  };
  attributes: {
    issuer: Schema.Attribute.String;
    title: Schema.Attribute.String;
    year: Schema.Attribute.String;
  };
}

export interface GlobalGlobalCard extends Struct.ComponentSchema {
  collectionName: 'components_global_global_cards';
  info: {
    displayName: 'global.card';
  };
  attributes: {
    cta: Schema.Attribute.Component<'global.global-cta', false>;
    description: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    service: Schema.Attribute.String;
    summary: Schema.Attribute.Text;
  };
}

export interface GlobalGlobalCta extends Struct.ComponentSchema {
  collectionName: 'components_global_global_ctas';
  info: {
    displayName: 'global.cta';
  };
  attributes: {
    href: Schema.Attribute.String;
    style: Schema.Attribute.Enumeration<['primary', 'secondary', 'link']>;
  };
}

export interface GlobalGlobalGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_global_global_gallery_items';
  info: {
    displayName: 'global.galleryItem';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    tags: Schema.Attribute.Component<'global.global-tag', true>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalGlobalHero extends Struct.ComponentSchema {
  collectionName: 'components_global_global_heroes';
  info: {
    displayName: 'global.hero';
  };
  attributes: {
    background: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    eyebrow: Schema.Attribute.String;
    primaryCta: Schema.Attribute.Component<'global.global-cta', true>;
    secondaryCta: Schema.Attribute.Component<'global.global-cta', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface GlobalGlobalLink extends Struct.ComponentSchema {
  collectionName: 'components_global_global_links';
  info: {
    displayName: 'global.link';
  };
  attributes: {
    label: Schema.Attribute.String;
    newTab: Schema.Attribute.Boolean;
    url: Schema.Attribute.String;
  };
}

export interface GlobalGlobalLogoLink extends Struct.ComponentSchema {
  collectionName: 'components_global_global_logo_links';
  info: {
    displayName: 'global.logoLink';
  };
  attributes: {
    href: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
  };
}

export interface GlobalGlobalPerson extends Struct.ComponentSchema {
  collectionName: 'components_global_global_people';
  info: {
    displayName: 'global.person';
  };
  attributes: {
    bio: Schema.Attribute.Blocks;
    name: Schema.Attribute.String;
    photo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    role: Schema.Attribute.Text;
  };
}

export interface GlobalGlobalRichImage extends Struct.ComponentSchema {
  collectionName: 'components_global_global_rich_images';
  info: {
    displayName: 'global.richImage';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface GlobalGlobalRichSection extends Struct.ComponentSchema {
  collectionName: 'components_global_global_rich_sections';
  info: {
    displayName: 'global.richSection';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String;
  };
}

export interface GlobalGlobalSeo extends Struct.ComponentSchema {
  collectionName: 'components_global_global_seos';
  info: {
    displayName: 'global.seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text;
    metaImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    metaTitle: Schema.Attribute.String;
    metaUrl: Schema.Attribute.String;
    noindex: Schema.Attribute.Boolean;
  };
}

export interface GlobalGlobalStat extends Struct.ComponentSchema {
  collectionName: 'components_global_global_stats';
  info: {
    displayName: 'global.stat';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface GlobalGlobalTag extends Struct.ComponentSchema {
  collectionName: 'components_global_global_tags';
  info: {
    displayName: 'global.tag';
  };
  attributes: {
    kind: Schema.Attribute.Enumeration<
      ['Data', 'Creative', 'Technology ', 'Marketing']
    >;
    label: Schema.Attribute.Text;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    displayName: 'Footer';
  };
  attributes: {
    logo: Schema.Attribute.Component<'global.global-logo-link', false>;
    text: Schema.Attribute.Text;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_headers';
  info: {
    displayName: 'Header';
  };
  attributes: {
    logo: Schema.Attribute.Component<'global.global-logo-link', false>;
    navItems: Schema.Attribute.Component<'global.global-link', true>;
  };
}

export interface SingleCaseStudy extends Struct.ComponentSchema {
  collectionName: 'components_single_case_studies';
  info: {
    displayName: 'case.study';
  };
  attributes: {
    case_study_collection: Schema.Attribute.Relation<
      'oneToOne',
      'api::case-study-collection.case-study-collection'
    >;
    title: Schema.Attribute.String;
  };
}

export interface SingleServicesCard extends Struct.ComponentSchema {
  collectionName: 'components_single_services_cards';
  info: {
    displayName: 'services.card';
  };
  attributes: {
    details: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    service: Schema.Attribute.String;
    services_mech_collection: Schema.Attribute.Relation<
      'oneToOne',
      'api::services-collection.services-collection'
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'global.global-badge': GlobalGlobalBadge;
      'global.global-card': GlobalGlobalCard;
      'global.global-cta': GlobalGlobalCta;
      'global.global-gallery-item': GlobalGlobalGalleryItem;
      'global.global-hero': GlobalGlobalHero;
      'global.global-link': GlobalGlobalLink;
      'global.global-logo-link': GlobalGlobalLogoLink;
      'global.global-person': GlobalGlobalPerson;
      'global.global-rich-image': GlobalGlobalRichImage;
      'global.global-rich-section': GlobalGlobalRichSection;
      'global.global-seo': GlobalGlobalSeo;
      'global.global-stat': GlobalGlobalStat;
      'global.global-tag': GlobalGlobalTag;
      'layout.footer': LayoutFooter;
      'layout.header': LayoutHeader;
      'single.case-study': SingleCaseStudy;
      'single.services-card': SingleServicesCard;
    }
  }
}

export interface Product {
  id: string;
  name: { fr: string; en: string; es: string };
  material: 'synthetic' | 'remy';
  /** null : pas encore en vente, aucun prix à afficher. */
  price: number | null;
  image: string;
  description: { fr: string; en: string; es: string };
  longDescription?: string | { fr: string; en: string; es: string };
  features: string[];
  isPremium?: boolean;
  isAvailable?: boolean;
  category?: 'clips' | 'special' | 'accessoires' | 'kits' | 'keratin' | 'tape';
}

export interface QuizResult {
  productId: string;
  reason: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  slug: string;
  content: string;
  readTime?: string;
  category?: string;
  author?: string;
}

export type Lang = 'fr' | 'en' | 'es';

export interface Translation {
  _lang: string;
  home: string;
  shop: string;
  blog: string;
  about: string;
  h1_seo: string;
  hero_title: string;
  hero_subtitle: string;
  hero_desc: string;
  hero_desc_prefix: string;
  hero_desc_highlight: string;
  hero_cta: string;
  hero_types_link: string;
  hero_photo_alt: string;
  photo_ai_note: string;
  product_photo_alt: string;
  hero_demo: string;
  how_title: string;
  how_step1_t: string;
  how_step1_d: string;
  how_step2_t: string;
  how_step2_d: string;
  how_step3_t: string;
  how_step3_d: string;
  cart_title: string;
  cart_empty: string;
  cart_continue: string;
  cart_total: string;
  cart_checkout: string;
  shipping_info: string;
  trust_badge: string;
  stock_limited: string;
  best_seller: string;
  premium_edition: string;
  seo_home_title: string;
  seo_home_desc: string;
  seo_catalog_title: string;
  seo_catalog_desc: string;
  seo_blog_title: string;
  seo_blog_desc: string;
  seo_about_title: string;
  seo_about_desc: string;
  partners: string;
  tech_title: string;
  tech_desc: string;
  logistics_title: string;
  logistics_desc: string;
  production_title: string;
  production_desc: string;
  login: string;
  logout: string;
  welcome: string;
  profile: string;
  cart_coming_soon: string;
  cart_coming_soon_msg: string;
  cart_upsell_title: string;
  cart_upsell_desc: string;
  cart_upsell_cta: string;
  launch_offer_badge: string;
  application_guide: string;
  hero_btn_primary: string;
  hero_btn_secondary: string;
  hero_badge: string;
  hero_trust_1: string;
  hero_trust_2: string;
  hero_trust_3: string;
  hero_product_highlight: string;
  hero_product_price: string;
  hero_product_badge: string;
  how_step1_detail: string;
  how_step2_detail: string;
  how_step3_detail: string;
  how_cta: string;
  quiz_title: string;
  quiz_subtitle: string;
  quiz_next: string;
  quiz_back: string;
  quiz_see_result: string;
  quiz_result_title: string;
  quiz_alternative_title: string;
  quiz_result_cta: string;
  quiz_result_browse: string;
  quiz_restart: string;
  quiz_q1: string;
  quiz_q1_fine: string;
  quiz_q1_medium: string;
  quiz_q1_thick: string;
  quiz_q2: string;
  quiz_q3: string;
  quiz_q4: string;
  quiz_q5: string;
  quiz_nav: string;
  quiz_nav_badge: string;
  home_quiz_title: string;
  home_quiz_step: string;
  home_quiz_cta: string;
  home_types_title: string;
  home_types_clips_title: string;
  home_types_clips_desc: string;
  home_types_special_title: string;
  home_types_special_desc: string;
  home_types_other_title: string;
  home_types_other_desc: string;
  home_halo_title: string;
  home_halo_desc: string;
  home_halo_cta: string;
  home_halo_soon: string;
  cat_all: string;
  cat_clips: string;
  cat_special: string;
  cat_other: string;
  footer_tagline: string;
  footer_shop: string;
  footer_help: string;
  footer_contact: string;
  footer_instagram: string;
  footer_legal: string;
  footer_shipping_page: string;
  footer_copyright: string;
  promo_ship: string;
  promo_welcome: string;
  promo_code: string;
  promo_copy: string;
  promo_copied: string;
  promo_copy_fail: string;
  promo_copy_aria: string;
  nav_clips: string;
  nav_keratin: string;
  nav_tape: string;
  nav_halo: string;
  nav_ponytails: string;
  nav_quiz: string;
  nav_advice: string;
  nav_account: string;
  menu_open_aria: string;
  menu_close_aria: string;
  search_aria: string;
  cart_aria_one: string;
  cart_aria_other: string;
  pledge_title: string;
  pledge_ship_title: string;
  pledge_ship_desc: string;
  pledge_refund_title: string;
  pledge_refund_desc: string;
  pledge_service_title: string;
  pledge_service_desc: string;
  pledge_provisional: string;
  badge_synthetic: string;
  badge_remy: string;
  material_synthetic_full: string;
  material_remy_full: string;
  synthetic_no_human: string;
  filter_material_label: string;
  filter_material_all: string;
  filter_synthetic: string;
  filter_natural: string;
  filter_empty: string;
  filter_reset: string;
  coming_soon: string;
  add_short: string;
  view_details: string;
  quiz_budget_low: string;
  quiz_budget_mid: string;
  quiz_budget_high: string;
  quiz_reason_default: string;
  quiz_reason_halo: string;
  quiz_reason_kit: string;
  quiz_reason_piece: string;
  quiz_reason_roux: string;
  quiz_reason_balayage: string;
  quiz_reason_volume: string;
  quiz_reason_length: string;
}

export interface Order {
  id: string;
  orderId: string;
  email: string;
  amount: number;
  currency: string;
  status: string;
  items: Array<{ id: string; qty: number; price?: number; name?: any }>;
  exported: boolean;
  createdAt: any;
  shipping?: {
    name: string;
    address: {
      line1: string;
      city: string;
      postal_code: string;
      country: string;
    };
  };
}

export interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  pendingExports: number;
}

/**
 * Site navigation.
 *
 * Deliberately defined here rather than pulled from the Shopify admin menu.
 * The admin menu is a flat list whose labels come straight from collection
 * handles ("Door", "speacilized-fountain-collections"), which reads badly in a
 * header and cannot be grouped. Defining it here lets the information
 * architecture be correct without renaming collections in Shopify first.
 *
 * When a collection is renamed or created in the admin, update the matching
 * entry here. Entries only ever point at routes that exist — categories H&P
 * makes but which have no collection yet are tracked in SETUP.md rather than
 * linked, so the nav never produces a 404.
 */

export type NavChild = {
  label: string;
  to: string;
};

export type NavItem = {
  label: string;
  to: string;
  children?: NavChild[];
  note?: string;
};

/** Product collections that currently exist in the Shopify admin. */
export const PRODUCT_CATEGORIES: NavChild[] = [
  {label: 'Water features', to: '/collections/water-feature'},
  {label: 'Fountains', to: '/collections/speacilized-fountain-collections'},
  {label: 'Planters', to: '/collections/custom-made-planter-box'},
  {label: 'Privacy screens & fencing', to: '/collections/fencing'},
  {label: 'Doors', to: '/collections/door'},
  {label: 'Gates', to: '/collections/corten-steel-driveway-gate'},
  {label: 'Stairs & steps', to: '/collections/custom-corten-steel-garden-steps'},
  {label: 'Edging', to: '/collections/custom-made-corten-steel-flexible-lawn-edging'},
];

export const MAIN_NAV: NavItem[] = [
  {
    label: 'Products',
    to: '/collections',
    children: PRODUCT_CATEGORIES,
    note: 'Every piece is fabricated to your drawings. Sizing, finish and lead time are confirmed at quote.',
  },
  {label: 'Inspiration', to: '/inspiration'},
  {label: 'Patterns', to: '/patterns'},
  {label: 'Materials', to: '/materials'},
  {label: 'About', to: '/about'},
  {label: 'Contact', to: '/contact'},
];

export const QUOTE_URL = '/request-quote';

export const CONTACT = {
  phone: '(720) 609-9307',
  phoneHref: 'tel:+17206099307',
  salesEmail: 'sales@hnpbuilding.com',
  infoEmail: 'info@hnpbuilding.com',
  origin: 'Made in USA',
} as const;

/**
 * The only three materials that may appear anywhere in site copy.
 * Kept here so it is a single, reviewable list.
 */
export const MATERIALS = ['Corten weathering steel', 'Stainless steel', 'Aluminum'] as const;

export const FOOTER_NAV: {heading: string; links: NavChild[]}[] = [
  {
    heading: 'Products',
    links: PRODUCT_CATEGORIES,
  },
  {
    heading: 'Explore',
    links: [
      {label: 'Inspiration gallery', to: '/inspiration'},
      {label: 'Pattern library', to: '/patterns'},
      {label: 'Materials', to: '/materials'},
      {label: 'All products', to: '/collections'},
    ],
  },
  {
    heading: 'Company',
    links: [
      {label: 'About', to: '/about'},
      {label: 'Contact', to: '/contact'},
      {label: 'Request a quote', to: QUOTE_URL},
    ],
  },
];

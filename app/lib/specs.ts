/**
 * Product specifications.
 *
 * Values come from Shopify product metafields in the `specs` namespace. The
 * definitions that need creating in the admin are listed in SETUP.md.
 *
 * Nothing here invents a value. If a metafield is absent the field is simply
 * omitted — on a site where these figures are read as engineering data, a
 * plausible-looking default would be worse than no value at all.
 */

export type SpecField =
  | 'material'
  | 'alloy'
  | 'gauge'
  | 'finish'
  | 'dimensions'
  | 'openArea'
  | 'minPanel'
  | 'maxPanel'
  | 'mounting'
  | 'weight'
  | 'leadTime';

export type ProductSpecs = Partial<Record<SpecField, string>>;

export const SPEC_LABELS: Record<SpecField, string> = {
  material: 'Material',
  alloy: 'Alloy',
  gauge: 'Thickness',
  finish: 'Finish',
  dimensions: 'Dimensions',
  openArea: 'Open area',
  minPanel: 'Minimum panel',
  maxPanel: 'Maximum panel',
  mounting: 'Mounting',
  weight: 'Weight',
  leadTime: 'Lead time',
};

/** Display order in the full specification table. */
export const SPEC_ORDER: SpecField[] = [
  'material',
  'alloy',
  'gauge',
  'finish',
  'dimensions',
  'openArea',
  'minPanel',
  'maxPanel',
  'mounting',
  'weight',
  'leadTime',
];

/** Metafield keys in the `specs` namespace, in the same order. */
export const SPEC_METAFIELD_KEYS: {key: string; field: SpecField}[] = [
  {key: 'material', field: 'material'},
  {key: 'alloy', field: 'alloy'},
  {key: 'gauge', field: 'gauge'},
  {key: 'finish', field: 'finish'},
  {key: 'dimensions', field: 'dimensions'},
  {key: 'open_area', field: 'openArea'},
  {key: 'min_panel', field: 'minPanel'},
  {key: 'max_panel', field: 'maxPanel'},
  {key: 'mounting', field: 'mounting'},
  {key: 'weight', field: 'weight'},
  {key: 'lead_time', field: 'leadTime'},
];

type MetafieldLike = {key?: string | null; value?: string | null} | null;

/**
 * Maps a product's `metafields` array onto a typed specs object.
 * Blank strings are treated as absent so an empty metafield never renders.
 */
export function specsFromMetafields(
  metafields: readonly MetafieldLike[] | null | undefined,
): ProductSpecs {
  const specs: ProductSpecs = {};
  if (!metafields) return specs;

  for (const metafield of metafields) {
    if (!metafield?.key) continue;
    const match = SPEC_METAFIELD_KEYS.find((m) => m.key === metafield.key);
    if (!match) continue;
    const value = metafield.value?.trim();
    if (value) specs[match.field] = value;
  }

  return specs;
}

/** The metafield identifiers requested in Storefront API queries. */
export const SPEC_METAFIELD_IDENTIFIERS = SPEC_METAFIELD_KEYS.map(({key}) => ({
  namespace: 'specs',
  key,
}));

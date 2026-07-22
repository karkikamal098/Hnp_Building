import {Link} from 'react-router';
import type {Route} from './+types/patterns';
import {ProductCard} from '~/components/ProductCard';
import {SPEC_METAFIELD_IDENTIFIERS} from '~/lib/specs';
import {QUOTE_URL} from '~/lib/navigation';

export const meta: Route.MetaFunction = () => [
  {title: 'Pattern library — H&P Building'},
  {
    name: 'description',
    content:
      'Laser-cut screen patterns, with open area and panel sizes for each design.',
  },
];

/**
 * Patterns are modelled as products inside a collection with the handle
 * `patterns`, which means they get real URLs, images and spec metafields
 * without any new data modelling. If the collection does not exist the route
 * shows an honest empty state rather than inventing patterns.
 */
export async function loader({context}: Route.LoaderArgs) {
  try {
    const {collection} = await context.storefront.query(PATTERNS_QUERY, {
      variables: {handle: 'patterns', specKeys: SPEC_METAFIELD_IDENTIFIERS},
    });
    return {patterns: collection?.products?.nodes ?? []};
  } catch {
    return {patterns: []};
  }
}

export default function Patterns({loaderData}: Route.ComponentProps) {
  const {patterns} = loaderData;

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Pattern library</p>
          <h1 className="h1 page-head__title">Cut patterns</h1>
          <p className="lead page-head__intro">
            Every pattern can be cut in any of our three metals. Open area
            governs how much you see through and how much wind the panel takes,
            so it is worth choosing alongside the position.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          {patterns.length ? (
            <ul className="grid-cards">
              {patterns.map((pattern: any, index: number) => (
                <li key={pattern.id}>
                  <ProductCard product={pattern} index={index} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p className="body">
                No patterns have been published yet. Create a collection with
                the handle <code>patterns</code> in the Shopify admin, add one
                product per pattern, and they will appear here with their open
                area and panel sizes.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="cta dark">
        <div className="wrap">
          <div className="cta__inner">
            <div>
              <h2 className="h2 cta__heading">Cutting your own artwork?</h2>
              <p className="cta__body">
                Send vector artwork with your enquiry and we will tell you
                whether it can be cut at the size and thickness you need.
              </p>
            </div>
            <div className="cta__actions">
              <Link to={QUOTE_URL} className="btn btn--brass">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const PATTERNS_QUERY = `#graphql
  query Patterns(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $specKeys: [HasMetafieldsIdentifier!]!
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      title
      products(first: 48) {
        nodes {
          id
          title
          handle
          featuredImage {
            id
            url
            altText
            width
            height
          }
          metafields(identifiers: $specKeys) {
            key
            value
          }
        }
      }
    }
  }
` as const;

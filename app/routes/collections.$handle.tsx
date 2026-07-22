import {redirect} from 'react-router';
import {Analytics, getPaginationVariables, Pagination} from '@shopify/hydrogen';
import type {Route} from './+types/collections.$handle';
import {ProductCard} from '~/components/ProductCard';
import {SPEC_METAFIELD_IDENTIFIERS} from '~/lib/specs';

export const meta: Route.MetaFunction = ({data}) => [
  {title: `${data?.collection?.title ?? 'Products'} — H&P Building`},
  {
    name: 'description',
    content:
      data?.collection?.description ||
      'Architectural metal fabricated to order in Corten weathering steel, stainless steel and aluminum.',
  },
];

export async function loader({context, params, request}: Route.LoaderArgs) {
  const {handle} = params;
  if (!handle) throw redirect('/collections');

  const paginationVariables = getPaginationVariables(request, {pageBy: 24});
  const {collection} = await context.storefront.query(COLLECTION_QUERY, {
    variables: {
      handle,
      ...paginationVariables,
      specKeys: SPEC_METAFIELD_IDENTIFIERS,
    },
  });

  if (!collection) {
    throw new Response(`Collection ${handle} not found`, {status: 404});
  }

  return {collection};
}

export default function Collection({loaderData}: Route.ComponentProps) {
  const {collection} = loaderData;

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Category</p>
          <h1 className="h1 page-head__title">{collection.title}</h1>
          {collection.description ? (
            <p className="lead page-head__intro">{collection.description}</p>
          ) : null}
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <Pagination connection={collection.products}>
            {({nodes, isLoading, PreviousLink, NextLink}) => (
              <>
                <PreviousLink className="btn btn--ghost">
                  {isLoading ? 'Loading…' : '↑ Load previous'}
                </PreviousLink>

                {nodes.length ? (
                  <ul className="grid-cards">
                    {nodes.map((product, index) => (
                      <li key={product.id}>
                        <ProductCard product={product} index={index} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="empty">
                    <p className="body">
                      Nothing published in this category yet.
                    </p>
                  </div>
                )}

                <NextLink className="btn btn--ghost">
                  {isLoading ? 'Loading…' : 'Load more ↓'}
                </NextLink>
              </>
            )}
          </Pagination>
        </div>
      </section>

      <Analytics.CollectionView
        data={{
          collection: {id: collection.id, handle: collection.handle},
        }}
      />
    </>
  );
}

const COLLECTION_QUERY = `#graphql
  query CollectionDetails(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $first: Int
    $last: Int
    $startCursor: String
    $endCursor: String
    $specKeys: [HasMetafieldsIdentifier!]!
  ) @inContext(country: $country, language: $language) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      products(
        first: $first
        last: $last
        before: $startCursor
        after: $endCursor
      ) {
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
        pageInfo {
          hasPreviousPage
          hasNextPage
          startCursor
          endCursor
        }
      }
    }
  }
` as const;

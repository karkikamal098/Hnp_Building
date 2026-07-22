import {Link} from 'react-router';
import {Image, getPaginationVariables, Pagination} from '@shopify/hydrogen';
import type {Route} from './+types/collections._index';
import {Placeholder} from '~/components/Placeholder';

export const meta: Route.MetaFunction = () => [
  {title: 'Products — H&P Building'},
  {
    name: 'description',
    content:
      'Water features, planters, privacy screens, gates, doors, stairs and edging in Corten weathering steel, stainless steel and aluminum.',
  },
];

export async function loader({context, request}: Route.LoaderArgs) {
  const paginationVariables = getPaginationVariables(request, {pageBy: 24});
  const {collections} = await context.storefront.query(COLLECTIONS_QUERY, {
    variables: paginationVariables,
  });
  return {collections};
}

export default function CollectionsIndex({loaderData}: Route.ComponentProps) {
  const {collections} = loaderData;

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Catalogue</p>
          <h1 className="h1 page-head__title">Products</h1>
          <p className="lead page-head__intro">
            Every category below is fabricated to order. Browse for a starting
            point, then send us dimensions or drawings.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <Pagination connection={collections}>
            {({nodes, isLoading, PreviousLink, NextLink}) => (
              <>
                <PreviousLink className="btn btn--ghost">
                  {isLoading ? 'Loading…' : '↑ Load previous'}
                </PreviousLink>

                {nodes.length ? (
                  <ul className="grid-cards">
                    {nodes.map((collection, index) => (
                      <li key={collection.id}>
                        <Link
                          to={`/collections/${collection.handle}`}
                          className="card"
                        >
                          <span className="media media--tall">
                            {collection.image ? (
                              <Image
                                data={collection.image}
                                className="media__img"
                                sizes="(min-width: 1200px) 25vw, (min-width: 750px) 33vw, 50vw"
                                aspectRatio="3/4"
                                loading={index < 4 ? 'eager' : 'lazy'}
                              />
                            ) : (
                              <Placeholder
                                label={collection.title}
                                seed={collection.handle}
                              />
                            )}
                          </span>
                          <span className="card__meta">
                            <span className="card__index mono">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="card__title">
                              {collection.title}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="empty">
                    <p className="body">
                      No collections are published yet. Create them in the
                      Shopify admin and they will appear here.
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
    </>
  );
}

const COLLECTIONS_QUERY = `#graphql
  query StoreCollections(
    $country: CountryCode
    $endCursor: String
    $first: Int
    $language: LanguageCode
    $last: Int
    $startCursor: String
  ) @inContext(country: $country, language: $language) {
    collections(
      first: $first
      last: $last
      before: $startCursor
      after: $endCursor
      sortKey: TITLE
    ) {
      nodes {
        id
        title
        handle
        image {
          id
          url
          altText
          width
          height
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
` as const;

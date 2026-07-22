import {Link} from 'react-router';
import {Image} from '@shopify/hydrogen';
import type {Route} from './+types/inspiration';
import {QUOTE_URL} from '~/lib/navigation';
import {Placeholder} from '~/components/Placeholder';

export const meta: Route.MetaFunction = () => [
  {title: 'Inspiration gallery — H&P Building'},
  {
    name: 'description',
    content:
      'Completed installations in Corten weathering steel, stainless steel and aluminum.',
  },
];

/**
 * Projects are stored as articles in a Shopify blog with the handle
 * `projects`, so the team can publish new installations from the admin
 * without a deploy. If that blog does not exist yet the route renders an
 * honest empty state rather than placeholder projects.
 */
export async function loader({context}: Route.LoaderArgs) {
  try {
    const {blog} = await context.storefront.query(PROJECTS_QUERY, {
      variables: {blogHandle: 'projects'},
    });
    return {articles: blog?.articles?.nodes ?? []};
  } catch {
    return {articles: []};
  }
}

export default function Inspiration({loaderData}: Route.ComponentProps) {
  const {articles} = loaderData;

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Inspiration</p>
          <h1 className="h1 page-head__title">Built work</h1>
          <p className="lead page-head__intro">
            Installations photographed on site, with the material and finish
            each one was made in.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          {articles.length ? (
            <ul className="grid-cards">
              {articles.map((article: any, index: number) => (
                <li key={article.id}>
                  <Link
                    to={`/blogs/projects/${article.handle}`}
                    className="card"
                  >
                    <span className="media media--tall">
                      {article.image ? (
                        <Image
                          data={article.image}
                          className="media__img"
                          sizes="(min-width: 1200px) 25vw, (min-width: 750px) 33vw, 50vw"
                          aspectRatio="3/4"
                          loading={index < 4 ? 'eager' : 'lazy'}
                        />
                      ) : (
                        <Placeholder
                          label={article.title}
                          seed={article.handle}
                        />
                      )}
                    </span>
                    <span className="card__meta">
                      <span className="card__index mono">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="card__title">{article.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p className="body">
                No projects have been published yet. Create a blog with the
                handle <code>projects</code> in the Shopify admin and each
                article you publish will appear here as a project.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="cta dark">
        <div className="wrap">
          <div className="cta__inner">
            <div>
              <h2 className="h2 cta__heading">Want something like this?</h2>
              <p className="cta__body">
                Send the dimensions and we will quote it against your site.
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

const PROJECTS_QUERY = `#graphql
  query Projects(
    $blogHandle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    blog(handle: $blogHandle) {
      title
      articles(first: 24) {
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
      }
    }
  }
` as const;

import {Link} from 'react-router';
import {Analytics, Image} from '@shopify/hydrogen';
import type {Route} from './+types/products.$handle';
import {SpecTable, SpecRule} from '~/components/SpecRule';
import {specsFromMetafields, SPEC_METAFIELD_IDENTIFIERS} from '~/lib/specs';
import {QUOTE_URL} from '~/lib/navigation';

export const meta: Route.MetaFunction = ({data}) => [
  {title: `${data?.product?.title ?? 'Product'} — H&P Building`},
  {
    name: 'description',
    content:
      data?.product?.description?.slice(0, 155) ||
      'Fabricated to order in Corten weathering steel, stainless steel or aluminum.',
  },
];

export async function loader({context, params}: Route.LoaderArgs) {
  const {handle} = params;
  if (!handle) throw new Response('Not found', {status: 404});

  const {product} = await context.storefront.query(PRODUCT_QUERY, {
    variables: {handle, specKeys: SPEC_METAFIELD_IDENTIFIERS},
  });

  if (!product?.id) {
    throw new Response(`Product ${handle} not found`, {status: 404});
  }

  return {product};
}

export default function Product({loaderData}: Route.ComponentProps) {
  const {product} = loaderData;
  const specs = specsFromMetafields(product.metafields);
  const images = product.images?.nodes ?? [];

  return (
    <>
      <div className="wrap">
        <div className="pdp">
          <div className="pdp__media">
            {images.length ? (
              images.map((image, index) => (
                <span key={image.id ?? index} className="media media--wide">
                  <Image
                    data={image}
                    className="media__img"
                    sizes="(min-width: 990px) 55vw, 100vw"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </span>
              ))
            ) : (
              <span className="media media--wide" />
            )}
          </div>

          <div className="pdp__info">
            <p className="eyebrow">{product.productType || 'Architectural metal'}</p>
            <h1 className="h1 pdp__title">{product.title}</h1>

            <SpecRule specs={specs} showOrigin />

            {product.descriptionHtml ? (
              <div
                className="pdp__desc"
                // Description is authored by H&P in the Shopify admin, so the
                // HTML is first-party rather than user-submitted content.
                dangerouslySetInnerHTML={{__html: product.descriptionHtml}}
              />
            ) : null}

            <SpecTable specs={specs} />

            <div className="pdp__cta">
              {/*
                Quote-only: no price, no variant picker, no add to cart. The
                product handle is carried through so the quote form can name
                the piece the enquiry is about.
              */}
              <Link
                to={`${QUOTE_URL}?product=${encodeURIComponent(product.handle)}`}
                className="btn"
              >
                Request a quote for this piece
              </Link>
              <p className="mono pdp__note">
                Sizing, finish and lead time confirmed at quote
              </p>
            </div>
          </div>
        </div>
      </div>

      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: '0',
              vendor: product.vendor,
              variantId: product.id,
              variantTitle: product.title,
              quantity: 1,
            },
          ],
        }}
      />
    </>
  );
}

const PRODUCT_QUERY = `#graphql
  query ProductDetails(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
    $specKeys: [HasMetafieldsIdentifier!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      title
      handle
      vendor
      productType
      description
      descriptionHtml
      images(first: 8) {
        nodes {
          id
          url
          altText
          width
          height
        }
      }
      metafields(identifiers: $specKeys) {
        key
        value
      }
      seo {
        title
        description
      }
    }
  }
` as const;

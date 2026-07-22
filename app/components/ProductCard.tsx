import {Link} from 'react-router';
import {Image} from '@shopify/hydrogen';
import {SpecRule} from '~/components/SpecRule';
import {Placeholder} from '~/components/Placeholder';
import {specsFromMetafields} from '~/lib/specs';

export type ProductCardData = {
  id: string;
  title: string;
  handle: string;
  featuredImage?: {
    id?: string | null;
    url: string;
    altText?: string | null;
    width?: number | null;
    height?: number | null;
  } | null;
  metafields?: ({key?: string | null; value?: string | null} | null)[] | null;
};

/**
 * Product card.
 *
 * Carries the spec rule where a storefront would normally carry a price —
 * material, thickness and finish are what an architect or landscape
 * contractor actually needs to see at this level.
 */
export function ProductCard({
  product,
  index,
  sizes = '(min-width: 1200px) 25vw, (min-width: 750px) 33vw, 50vw',
}: {
  product: ProductCardData;
  index?: number;
  sizes?: string;
}) {
  const specs = specsFromMetafields(product.metafields);

  return (
    <Link to={`/products/${product.handle}`} className="card card--product">
      <span className="media media--tall">
        {product.featuredImage ? (
          <Image
            data={product.featuredImage}
            className="media__img"
            sizes={sizes}
            aspectRatio="3/4"
            loading="lazy"
          />
        ) : (
          <Placeholder label={product.title} seed={product.handle} />
        )}
      </span>

      <span className="card__meta">
        {typeof index === 'number' ? (
          <span className="card__index mono">
            {String(index + 1).padStart(2, '0')}
          </span>
        ) : null}
        <span className="card__title">{product.title}</span>
      </span>

      <SpecRule specs={specs} />
    </Link>
  );
}

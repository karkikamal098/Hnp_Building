import {redirect} from 'react-router';
import type {Route} from './+types/cart';
import {QUOTE_URL} from '~/lib/navigation';

/**
 * H&P is quote-only: there is no cart and no checkout.
 *
 * Shopify links and old bookmarks still point at /cart, so rather than leave
 * a dead route it redirects to the quote request page. The cart *plumbing*
 * remains in the codebase (see PageLayout) so checkout can be switched on
 * later without a re-platform.
 */
export async function loader() {
  return redirect(QUOTE_URL, 301);
}

export default function Cart() {
  return null;
}

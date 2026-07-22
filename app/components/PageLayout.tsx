import type {
  CartApiQueryFragment,
  FooterQuery,
  HeaderQuery,
} from 'storefrontapi.generated';
import {SiteHeader} from '~/components/SiteHeader';
import {SiteFooter} from '~/components/SiteFooter';

interface PageLayoutProps {
  cart: Promise<CartApiQueryFragment | null>;
  footer: Promise<FooterQuery | null>;
  header: HeaderQuery;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
  children?: React.ReactNode;
}

/**
 * H&P is a quote-driven business: pricing is issued after an engineering
 * review, so there is no cart, no checkout and no price anywhere in the UI.
 *
 * The cart props are still threaded through from the root loader and the
 * skeleton's cart components are left in the codebase untouched. Nothing
 * renders them today, but keeping that plumbing means enabling checkout later
 * is a matter of mounting existing components rather than re-platforming.
 */
export function PageLayout({children = null}: PageLayoutProps) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}

import {Link} from 'react-router';
import type {Route} from './+types/about';
import {QUOTE_URL, CONTACT, MATERIALS} from '~/lib/navigation';

export const meta: Route.MetaFunction = () => [
  {title: 'About — H&P Building'},
  {
    name: 'description',
    content:
      'H&P Building fabricates architectural metal in the USA: Corten weathering steel, stainless steel and aluminum, made to order.',
  },
];

export default function About() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h1 className="h1 page-head__title">Quality never goes out of style</h1>
          <p className="lead page-head__intro">
            H&amp;P Building fabricates architectural metal to order. Water
            features, planters, privacy screens, gates, stairs and edging, cut
            and formed in the USA.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap prose">
          <h2>How we work</h2>
          <p>
            We do not sell from a price list. Every piece is made against a
            drawing, a dimension set or a photograph of the site, and every
            quote follows an engineering review — because the fixing detail
            changes the cost of a piece more than the metal does.
          </p>
          <p>
            That is slower than adding something to a cart. It is also the
            reason the pieces fit when they arrive.
          </p>

          <h2>What we work in</h2>
          <ul>
            {MATERIALS.map((material) => (
              <li key={material}>{material}</li>
            ))}
          </ul>
          <p>
            Three metals, no substitutes. If a project needs something else, we
            will tell you rather than swap it quietly.
          </p>

          <h2>Where we are</h2>
          <p className="mono">[TBC] Add your shop address and service area</p>
          <p>
            Reach us on{' '}
            <a href={CONTACT.phoneHref} className="link">
              {CONTACT.phone}
            </a>{' '}
            or{' '}
            <a href={`mailto:${CONTACT.infoEmail}`} className="link">
              {CONTACT.infoEmail}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="cta dark">
        <div className="wrap">
          <div className="cta__inner">
            <div>
              <h2 className="h2 cta__heading">Start with a drawing</h2>
              <p className="cta__body">
                Dimensions or a sketch is enough. We will come back with a quote
                after reviewing it.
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

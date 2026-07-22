import {Link} from 'react-router';
import {Image} from '@shopify/hydrogen';
import type {Route} from './+types/_index';
import {QUOTE_URL, MATERIALS} from '~/lib/navigation';
import {Placeholder} from '~/components/Placeholder';

export const meta: Route.MetaFunction = () => [
  {title: 'H&P Building — Architectural metal fabricated in the USA'},
  {
    name: 'description',
    content:
      'Corten weathering steel, stainless steel and aluminum. Water features, planters, privacy screens, gates and edging, fabricated to your drawings.',
  },
];

export async function loader({context}: Route.LoaderArgs) {
  const {storefront} = context;
  const {collections} = await storefront.query(HOME_COLLECTIONS_QUERY);
  return {collections: collections?.nodes ?? []};
}

export default function Home({loaderData}: Route.ComponentProps) {
  const {collections} = loaderData;

  return (
    <>
      <Hero />
      <CategoryIndex collections={collections} />
      <Materials />
      <Process />
      <QuoteBand />
    </>
  );
}

function Hero() {
  return (
    <section className="hero">
      {/*
        No hero photograph is uploaded yet. Rather than a stock illustration
        this falls back to a patina field overlaid with a perforation grid —
        the same cut pattern H&P put into their screens — so the page reads as
        designed rather than unfinished. Replace with a full-bleed installation
        shot when photography exists; see SETUP.md.
      */}
      <div className="hero__placeholder" />
      <div className="hero__perf" aria-hidden="true" />
      <div className="hero__scrim" />

      <div className="hero__inner">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">Architectural metal</p>
          <h1 className="display hero__heading">
            Metal that earns
            <br />
            its surface
          </h1>
          <p className="lead hero__body">
            Corten weathers into a stable, self-protecting skin. Stainless holds
            its brightness in standing water. Aluminum carries the weight the
            fixing cannot. We cut and fabricate all three to your drawings.
          </p>
          <div className="hero__actions">
            <Link to={QUOTE_URL} className="btn btn--brass">
              Request a quote
            </Link>
            <Link to="/collections" className="btn btn--inverse">
              Browse products
            </Link>
          </div>
        </div>

        <p className="spec-rule hero__spec">
          {MATERIALS.map((material) => (
            <span key={material} className="spec-rule__item">
              {material}
            </span>
          ))}
          <span className="spec-rule__item">Made in USA</span>
        </p>
      </div>
    </section>
  );
}

type HomeCollection = {
  id: string;
  title: string;
  handle: string;
  image?: {
    id?: string | null;
    url: string;
    altText?: string | null;
    width?: number | null;
    height?: number | null;
  } | null;
};

function CategoryIndex({collections}: {collections: HomeCollection[]}) {
  return (
    <section className="section">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow">What we make</p>
            <h2 className="h2">Product categories</h2>
          </div>
          <p className="body sec-head__intro">
            Every piece is fabricated to order. Browse a category to see what we
            have built, then send us your drawings or dimensions.
          </p>
        </header>

        {collections.length ? (
          <ul className="grid-cards">
            {collections.map((collection, index) => (
              <li key={collection.id}>
                <Link to={`/collections/${collection.handle}`} className="card">
                  <span className="media media--tall">
                    {collection.image ? (
                      <Image
                        data={collection.image}
                        className="media__img"
                        sizes="(min-width: 1200px) 25vw, (min-width: 750px) 33vw, 50vw"
                        aspectRatio="3/4"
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
                    <span className="card__title">{collection.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p className="body">
              No collections are published yet. Create them in the Shopify admin
              and they will appear here automatically.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * The three materials H&P fabricates in — and the only three that may appear
 * anywhere in site copy. Alloy designations are left as [TBC] rather than
 * guessed; fill them in from your own mill certs.
 */
const MATERIAL_BLOCKS = [
  {
    title: 'Corten weathering steel',
    designation: '[TBC] Add the alloy designation you supply',
    body: 'Corten forms a tight oxide layer that seals the surface instead of eating into it. The colour deepens over the first seasons, then holds.',
    props: [
      'Develops a protective patina',
      'No coating required',
      'Rust-toned finish',
    ],
    // Swatch renders the material itself in CSS, so the section carries a
    // visual without waiting on photography.
    swatch: 'swatch--corten',
  },
  {
    title: 'Stainless steel',
    designation: '[TBC] Add the grades you supply',
    body: 'Used where the surface has to stay bright and where water is in constant contact — fountain basins, weirs and spillways.',
    props: [
      'Corrosion resistant',
      'Holds a bright finish',
      'Suited to water contact',
    ],
    swatch: 'swatch--stainless',
  },
  {
    title: 'Aluminum',
    designation: '[TBC] Add the alloys and finishes you supply',
    body: 'The lightest of the three. Specified where weight governs the fixing, or where a painted or anodised colour is required.',
    props: ['Light weight', 'Will not rust', 'Takes applied finishes'],
    swatch: 'swatch--aluminum',
  },
];

function Materials() {
  return (
    <section className="section dark">
      <div className="wrap">
        <header className="mat__head">
          <p className="eyebrow">Materials</p>
          <h2 className="h2" style={{marginBottom: 'var(--space-md)'}}>
            Three metals. No substitutes.
          </h2>
          <p className="lead">
            Choosing between them is a question of how the piece should age,
            what it has to carry, and where it sits.
          </p>
        </header>

        <ul className="mat__grid">
          {MATERIAL_BLOCKS.map((material, index) => (
            <li key={material.title}>
              <div className={`swatch ${material.swatch}`} aria-hidden="true" />
              <p className="mat__index mono">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="h3 mat__title">{material.title}</h3>
              <p className="mat__designation mono">{material.designation}</p>
              <p className="body mat__body">{material.body}</p>
              <ul className="mat__props">
                {material.props.map((prop) => (
                  <li key={prop}>{prop}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PROCESS_STEPS = [
  {
    title: 'Browse',
    body: 'Find a category and a piece close to what you need, or start from a blank sheet.',
  },
  {
    title: 'Request a quote',
    body: 'Send dimensions, drawings or a photograph of the site. There is no price list — every piece is made to order.',
  },
  {
    title: 'Engineering review',
    body: 'We check spans, fixings, thickness and finish against your site conditions before quoting.',
  },
  {
    title: 'Production',
    body: 'Cut, formed and finished in our shop.',
  },
  {
    title: 'Delivery',
    body: 'Crated and shipped, with installation guidance for your contractor.',
  },
];

function Process() {
  return (
    <section className="section">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="h2">From drawing to delivery</h2>
          </div>
          <p className="body sec-head__intro">
            We quote after an engineering review rather than from a price list,
            because the fixing detail changes the price more than the metal does.
          </p>
        </header>

        <ol className="process__list">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title} className="process__step">
              <p className="process__num mono">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="process__title">{step.title}</h3>
              <p className="process__body">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function QuoteBand() {
  return (
    <section className="cta dark">
      <div className="wrap">
        <div className="cta__inner">
          <div>
            <h2 className="h2 cta__heading">Send us your drawings</h2>
            <p className="cta__body">
              Dimensions, a sketch, or a photograph of the site is enough to
              start. We will come back with a quote after reviewing it.
            </p>
          </div>
          <div className="cta__actions">
            <Link to={QUOTE_URL} className="btn btn--brass">
              Request a quote
            </Link>
            <Link to="/contact" className="btn btn--inverse">
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const HOME_COLLECTIONS_QUERY = `#graphql
  query HomeCollections($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    collections(first: 12, sortKey: TITLE) {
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
` as const;

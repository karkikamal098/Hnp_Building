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
      <FeaturedWork collections={collections} />
      <Materials />
      <Capabilities />
      <Process />
      <WhoWeServe />
      <Faq />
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
        <div className="hero__grid">
          <div className="hero__content">
            <p className="eyebrow hero__eyebrow">Architectural metal</p>
            <h1 className="display hero__heading">
              Metal that earns
              <br />
              its surface
            </h1>
            <p className="lead hero__body">
              Corten weathers into a stable, self-protecting skin. Stainless
              holds its brightness in standing water. Aluminum carries the
              weight the fixing cannot. We cut and fabricate all three to your
              drawings.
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

          {/*
            A drawing-sheet title block anchored to the opposite corner. It
            balances the asymmetric type block and states the three facts that
            qualify an enquiry before anyone scrolls.
          */}
          {/*
            A div, not an <aside>: the skeleton's app.css styles the bare
            `aside` element for its cart drawer (position: fixed, parked at
            right: -400px), which silently threw this block off-screen.
          */}
          <div className="hero__block">
            <dl className="hero__block-list">
              <div>
                <dt className="mono">Materials</dt>
                <dd>{MATERIALS.join(' · ')}</dd>
              </div>
              <div>
                <dt className="mono">Made</dt>
                <dd>Fabricated in the USA</dd>
              </div>
              <div>
                <dt className="mono">Ordering</dt>
                <dd>Quoted to your drawings, not from a price list</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="hero__foot">
          <p className="spec-rule hero__spec">
            {MATERIALS.map((material) => (
              <span key={material} className="spec-rule__item">
                {material}
              </span>
            ))}
            <span className="spec-rule__item">Made in USA</span>
          </p>
          <p className="hero__scroll mono" aria-hidden="true">
            Scroll
          </p>
        </div>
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

/**
 * Editorial band. Leads with the first category that has a photograph so the
 * page gets one large-format image rather than only grid thumbnails; falls
 * back to a material placeholder while photography is pending.
 */
function FeaturedWork({collections}: {collections: HomeCollection[]}) {
  const featured = collections.find((c) => c.image) ?? collections[0];
  if (!featured) return null;

  return (
    <section className="feature">
      <div className="wrap">
        <div className="feature__grid">
          <div className="feature__media">
            <span className="media media--wide">
              {featured.image ? (
                <Image
                  data={featured.image}
                  className="media__img"
                  sizes="(min-width: 990px) 60vw, 100vw"
                  aspectRatio="16/10"
                  loading="lazy"
                />
              ) : (
                <Placeholder label={featured.title} seed={featured.handle} />
              )}
            </span>
          </div>

          <div className="feature__body">
            <p className="eyebrow">Built work</p>
            <h2 className="h2 feature__heading">
              Cut, formed and finished to the drawing
            </h2>
            <p className="body feature__text">
              Nothing here is stock. Panels are cut to the opening, planters are
              built to the planting depth, and water features are sized to the
              pump and the basin they sit in. The detail that takes the longest
              is almost always the fixing.
            </p>
            <Link to="/inspiration" className="btn btn--ghost">
              See the gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * What the shop can do. Deliberately describes processes rather than quoting
 * capacities — bed sizes, thicknesses and tolerances are left [TBC] rather
 * than guessed, because specifiers read them as commitments.
 */
const CAPABILITIES = [
  {
    title: 'Cutting',
    body: 'Profiles and perforation patterns cut from sheet, including custom artwork supplied as vector files.',
    spec: '[TBC] Add your maximum sheet size',
  },
  {
    title: 'Forming',
    body: 'Folding and rolling to produce boxes, bowls, returns and radiused edges.',
    spec: '[TBC] Add your brake capacity',
  },
  {
    title: 'Welding & assembly',
    body: 'Fabricated assemblies with dressed and finished seams, built as one piece where transport allows.',
    spec: '[TBC] Add your welding processes',
  },
  {
    title: 'Finishing',
    body: 'Mill, brushed and pre-weathered finishes, plus applied colour on aluminum.',
    spec: '[TBC] Add your finish options',
  },
];

function Capabilities() {
  return (
    <section className="section">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow">Fabrication</p>
            <h2 className="h2">What happens in the shop</h2>
          </div>
          <p className="body sec-head__intro">
            The same four processes cover almost everything we make, whether it
            is a single planter or a run of screens.
          </p>
        </header>

        <ul className="cap__grid">
          {CAPABILITIES.map((capability, index) => (
            <li key={capability.title} className="cap__item">
              <p className="cap__index mono">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="h3 cap__title">{capability.title}</h3>
              <p className="body cap__body">{capability.body}</p>
              <p className="spec-rule cap__spec">
                <span className="spec-rule__item">{capability.spec}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const AUDIENCES = [
  {
    title: 'Architects & designers',
    body: 'Drawings in, quoted against the detail. We will flag where a span or a thickness will not behave before it reaches site.',
  },
  {
    title: 'Landscape contractors',
    body: 'Edging, planters and screens sized to the planting plan, crated so they can be handled without lifting equipment.',
  },
  {
    title: 'Homeowners',
    body: 'A photograph of the space and rough dimensions is enough to start. We will tell you what is realistic.',
  },
];

function WhoWeServe() {
  return (
    <section className="section dark">
      <div className="wrap">
        <header className="mat__head">
          <p className="eyebrow">Who we work with</p>
          <h2 className="h2" style={{marginBottom: 'var(--space-md)'}}>
            Drawings, plans or a photograph
          </h2>
          <p className="lead">
            The process is the same whoever sends it — the level of detail we
            need back is what changes.
          </p>
        </header>

        <ul className="aud__grid">
          {AUDIENCES.map((audience, index) => (
            <li key={audience.title} className="aud__item">
              <p className="mat__index mono">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="h3 mat__title">{audience.title}</h3>
              <p className="body">{audience.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'Why are there no prices on the site?',
    a: 'Because nothing is stock. The same screen costs different amounts depending on the size, the thickness, the pattern and how it is fixed. Quoting from a price list would mean quoting the wrong number.',
  },
  {
    q: 'Will Corten stain what is underneath it?',
    a: 'During the first seasons, yes — run-off will mark porous surfaces such as concrete, paving and render. It is worth detailing the base to catch it. Once the patina stabilises the run-off largely stops.',
  },
  {
    q: 'Can you cut my own artwork or logo?',
    a: 'Usually. Send vector artwork with your enquiry and we will tell you whether it can be cut at the size and thickness you need, and whether it needs bridging to stay rigid.',
  },
  {
    q: 'Do you install?',
    a: '[TBC] Confirm whether you install, or supply only with installation guidance for the customer’s contractor.',
  },
  {
    q: 'How long does an order take?',
    a: '[TBC] Add your typical lead time from approved drawing to despatch.',
  },
  {
    q: 'Do you ship nationwide?',
    a: '[TBC] Confirm your shipping coverage and whether crating is included.',
  },
];

function Faq() {
  return (
    <section className="section">
      <div className="wrap">
        <header className="sec-head">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="h2">Before you ask for a quote</h2>
          </div>
          <p className="body sec-head__intro">
            If your question is not here, the quote form is the fastest way to
            reach someone who can answer it.
          </p>
        </header>

        <div className="faq">
          {FAQS.map((item) => (
            <details key={item.q} className="faq__item">
              <summary className="faq__q">
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__a">
                <p className="body">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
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

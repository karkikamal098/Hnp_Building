import {Link} from 'react-router';
import type {Route} from './+types/contact';
import {QUOTE_URL, CONTACT} from '~/lib/navigation';

export const meta: Route.MetaFunction = () => [
  {title: 'Contact — H&P Building'},
  {
    name: 'description',
    content:
      'Call (720) 609-9307 or email sales@hnpbuilding.com to discuss an architectural metal project.',
  },
];

export default function Contact() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1 className="h1 page-head__title">Talk to us</h1>
          <p className="lead page-head__intro">
            For anything with dimensions attached, the quote form is faster —
            it gets the drawing to the right person straight away.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="quote">
            <div>
              <h2 className="eyebrow">Direct</h2>
              <dl className="spec-table__list">
                <div className="spec-table__row">
                  <dt>Phone</dt>
                  <dd>
                    <a href={CONTACT.phoneHref} className="link">
                      {CONTACT.phone}
                    </a>
                  </dd>
                </div>
                <div className="spec-table__row">
                  <dt>Sales</dt>
                  <dd>
                    <a href={`mailto:${CONTACT.salesEmail}`} className="link">
                      {CONTACT.salesEmail}
                    </a>
                  </dd>
                </div>
                <div className="spec-table__row">
                  <dt>General</dt>
                  <dd>
                    <a href={`mailto:${CONTACT.infoEmail}`} className="link">
                      {CONTACT.infoEmail}
                    </a>
                  </dd>
                </div>
                <div className="spec-table__row">
                  <dt>Address</dt>
                  <dd className="mono">[TBC] Add your shop address</dd>
                </div>
                <div className="spec-table__row">
                  <dt>Hours</dt>
                  <dd className="mono">[TBC] Add your opening hours</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="h2" style={{marginBottom: 'var(--space-md)'}}>
                Have a drawing?
              </h2>
              <p className="body" style={{marginBottom: 'var(--space-lg)'}}>
                Send dimensions, a sketch or a photograph of the site through
                the quote form and it goes straight into the engineering
                review queue.
              </p>
              <Link to={QUOTE_URL} className="btn">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import {Link} from 'react-router';
import logo from '~/assets/hp-logo.png';
import {FOOTER_NAV, CONTACT, MATERIALS, QUOTE_URL} from '~/lib/navigation';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <img
              src={logo}
              alt="H&P Building"
              width={1024}
              height={523}
              className="site-footer__logo"
            />
            <p className="site-footer__pitch">
              Architectural metal, cut and fabricated to your drawings.
            </p>
            <p className="spec-rule site-footer__materials">
              {MATERIALS.map((material) => (
                <span key={material} className="spec-rule__item">
                  {material}
                </span>
              ))}
              <span className="spec-rule__item">{CONTACT.origin}</span>
            </p>
          </div>

          <div className="site-footer__cols">
            {FOOTER_NAV.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="site-footer__heading mono">{col.heading}</h2>
                <ul className="site-footer__list">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="site-footer__link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h2 className="site-footer__heading mono">Contact</h2>
              <ul className="site-footer__list">
                <li>
                  <a href={CONTACT.phoneHref} className="site-footer__link">
                    {CONTACT.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT.salesEmail}`}
                    className="site-footer__link"
                  >
                    {CONTACT.salesEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT.infoEmail}`}
                    className="site-footer__link"
                  >
                    {CONTACT.infoEmail}
                  </a>
                </li>
              </ul>
              <Link to={QUOTE_URL} className="btn btn--brass site-footer__cta">
                Request a quote
              </Link>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="mono">© {year} H&P Building</p>
          <p className="mono">Quality never goes out of style.</p>
        </div>
      </div>
    </footer>
  );
}

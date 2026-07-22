import {Link} from 'react-router';
import type {Route} from './+types/materials';
import {QUOTE_URL} from '~/lib/navigation';

export const meta: Route.MetaFunction = () => [
  {title: 'Materials — H&P Building'},
  {
    name: 'description',
    content:
      'Corten weathering steel, stainless steel and aluminum: how each one ages, and where each is specified.',
  },
];

export default function Materials() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Materials</p>
          <h1 className="h1 page-head__title">Three metals. No substitutes.</h1>
          <p className="lead page-head__intro">
            We fabricate in Corten weathering steel, stainless steel and
            aluminum. Choosing between them is a question of how the piece
            should age, what it has to carry, and where it sits.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap prose">
          <h2>Corten weathering steel</h2>
          <p>
            Corten is alloyed so that its own corrosion works in its favour.
            Instead of the flaking red rust that keeps eating into ordinary
            steel, it forms a tight, adherent oxide layer that seals the
            surface and slows further loss.
          </p>
          <p>
            The colour is not applied. It develops — bright orange in the first
            months, deepening through russet to a dark brown as the layer
            stabilises. That change is the point of the material, and it is
            worth telling clients to expect it.
          </p>
          <p>
            Two practical notes. Run-off during the first seasons will stain
            porous surfaces underneath, so detail the base accordingly. And
            Corten needs wet-and-dry cycling to form its patina properly; in
            permanently wet or permanently sheltered positions it behaves
            differently.
          </p>
          <p className="mono">[TBC] Add the alloy designation you supply</p>

          <h2>Stainless steel</h2>
          <p>
            Specified where the surface has to stay bright, and where water is
            in constant contact rather than cycling — fountain basins, weirs,
            spillways and anything with a continuously wetted edge.
          </p>
          <p>
            Grade matters more than most clients expect: the right choice
            depends on whether the water is treated, recirculated, or exposed
            to de-icing salt.
          </p>
          <p className="mono">[TBC] Add the grades you supply</p>

          <h2>Aluminum</h2>
          <p>
            The lightest of the three, and the one to reach for when the fixing
            governs — a screen hung off an existing structure, or a piece that
            has to be handled on site without lifting equipment.
          </p>
          <p>
            It will not rust, and it takes applied finishes well, so it is also
            the answer when a specific colour is specified rather than a metal
            finish.
          </p>
          <p className="mono">[TBC] Add the alloys and finishes you supply</p>

          <h2>What we do not work in</h2>
          <p>
            We fabricate in these three metals only. If a project calls for
            another substrate we will say so rather than substitute.
          </p>
        </div>
      </section>

      <section className="cta dark">
        <div className="wrap">
          <div className="cta__inner">
            <div>
              <h2 className="h2 cta__heading">Not sure which to specify?</h2>
              <p className="cta__body">
                Send the drawing and the site conditions. We will tell you which
                of the three suits the position, and why.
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

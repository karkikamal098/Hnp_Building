import {Form, useNavigation, useSearchParams} from 'react-router';
import type {Route} from './+types/request-quote';
import {CONTACT, MATERIALS} from '~/lib/navigation';

export const meta: Route.MetaFunction = () => [
  {title: 'Request a quote — H&P Building'},
  {
    name: 'description',
    content:
      'Send dimensions, drawings or a photograph of the site. We quote after an engineering review.',
  },
];

type FieldErrors = Record<string, string>;

export async function action({request}: Route.ActionArgs) {
  const formData = await request.formData();

  const values = {
    name: String(formData.get('name') ?? '').trim(),
    email: String(formData.get('email') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    company: String(formData.get('company') ?? '').trim(),
    product: String(formData.get('product') ?? '').trim(),
    location: String(formData.get('location') ?? '').trim(),
    details: String(formData.get('details') ?? '').trim(),
    // Honeypot: a hidden field real users never fill in.
    website: String(formData.get('website') ?? '').trim(),
  };

  if (values.website) {
    // Silently accept bot submissions so they get no signal either way.
    return {ok: true as const, errors: {} as FieldErrors};
  }

  const errors: FieldErrors = {};
  if (!values.name) errors.name = 'Enter your name';
  if (!values.email) {
    errors.email = 'Enter an email address';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!values.details) errors.details = 'Tell us what you need';

  if (Object.keys(errors).length) {
    return {ok: false as const, errors, values};
  }

  /*
   * Delivery is intentionally not wired up yet — see SETUP.md.
   *
   * The submission is logged server-side so nothing is lost during
   * development, but a real destination has to be chosen deliberately:
   * an email relay, a CRM webhook, or a Shopify draft order. Silently
   * pretending to send would be worse than an explicit gap.
   */
  console.log('[quote request]', JSON.stringify(values));

  return {ok: true as const, errors: {} as FieldErrors};
}

export default function RequestQuote({actionData}: Route.ComponentProps) {
  const [searchParams] = useSearchParams();
  const navigation = useNavigation();
  const submitting = navigation.state === 'submitting';
  const errors = actionData?.errors ?? {};
  const submitted = actionData?.ok === true;

  // A product page links here with ?product=<handle> so the enquiry arrives
  // already attached to the piece the customer was looking at.
  const productHandle = searchParams.get('product') ?? '';

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <p className="eyebrow">Request a quote</p>
          <h1 className="h1 page-head__title">Tell us what you need</h1>
          <p className="lead page-head__intro">
            There is no price list — every piece is fabricated to your drawings
            and site conditions. Send dimensions, a sketch or a photograph and
            we will come back to you.
          </p>
        </div>
      </header>

      <div className="wrap">
        <div className="quote">
          <aside className="quote__aside">
            <h2 className="eyebrow">What happens next</h2>
            <ol className="process__list" style={{gridTemplateColumns: '1fr'}}>
              {[
                ['Engineering review', 'We check spans, fixings, thickness and finish against your site.'],
                ['Quote issued', 'Priced against the reviewed drawing, not a catalogue.'],
                ['Production', 'Cut, formed and finished in our shop.'],
                ['Delivery', 'Crated and shipped with installation guidance.'],
              ].map(([title, body], index) => (
                <li key={title} className="process__step">
                  <p className="process__num mono">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="process__title">{title}</h3>
                  <p className="process__body">{body}</p>
                </li>
              ))}
            </ol>

            <p className="spec-rule" style={{marginTop: 'var(--space-lg)'}}>
              {MATERIALS.map((material) => (
                <span key={material} className="spec-rule__item">
                  {material}
                </span>
              ))}
            </p>

            <p className="body" style={{marginTop: 'var(--space-md)'}}>
              Prefer to talk?{' '}
              <a href={CONTACT.phoneHref} className="link">
                {CONTACT.phone}
              </a>{' '}
              or{' '}
              <a href={`mailto:${CONTACT.salesEmail}`} className="link">
                {CONTACT.salesEmail}
              </a>
            </p>
          </aside>

          <div>
            {submitted ? (
              <div className="quote__status" role="status">
                <p className="body" style={{color: 'var(--ink)'}}>
                  Thank you — your request has been received. We will be in
                  touch after reviewing it.
                </p>
              </div>
            ) : (
              <Form method="post" className="quote__form" noValidate>
                <div className="quote__row quote__row--2">
                  <Field
                    name="name"
                    label="Name"
                    required
                    error={errors.name}
                    defaultValue={actionData?.values?.name}
                  />
                  <Field
                    name="company"
                    label="Company (optional)"
                    defaultValue={actionData?.values?.company}
                  />
                </div>

                <div className="quote__row quote__row--2">
                  <Field
                    name="email"
                    label="Email"
                    type="email"
                    required
                    error={errors.email}
                    defaultValue={actionData?.values?.email}
                  />
                  <Field
                    name="phone"
                    label="Phone (optional)"
                    type="tel"
                    defaultValue={actionData?.values?.phone}
                  />
                </div>

                <div className="quote__row quote__row--2">
                  <Field
                    name="product"
                    label="Product or category"
                    defaultValue={actionData?.values?.product ?? productHandle}
                  />
                  <Field
                    name="location"
                    label="Project location (optional)"
                    defaultValue={actionData?.values?.location}
                  />
                </div>

                <div className="field">
                  <label htmlFor="details">
                    Dimensions, drawings and site conditions
                    <span aria-hidden="true"> *</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    className="textarea"
                    required
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'details-error' : undefined}
                    defaultValue={actionData?.values?.details}
                  />
                  {errors.details ? (
                    <p id="details-error" className="field-error">
                      {errors.details}
                    </p>
                  ) : null}
                </div>

                {/* Honeypot — hidden from users, attractive to bots. */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>

                <button type="submit" className="btn" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send request'}
                </button>
              </Form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required = false,
  error,
  defaultValue,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  error?: string;
  defaultValue?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="input"
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        defaultValue={defaultValue}
      />
      {error ? (
        <p id={`${name}-error`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './Terms.scss'

const PAGE_TITLE = 'Terms of Service | Abect Dev Tools'
const PAGE_DESCRIPTION = 'Terms of Service for Abect Dev Tools — how to use the free browser tools, acceptable use rules, and who is responsible for the output you publish.'
const PAGE_URL = 'https://devtools.abect.com/terms'
const OG_IMAGE_URL = 'https://devtools.abect.com/seo/og.jpg'

export default function Terms() {
  return (
    <main className="Terms">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={OG_IMAGE_URL} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="Abect Dev Tools" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE_URL} />
      </Helmet>

      <h1 className="Terms__title">Terms of Service</h1>
      <p className="Terms__lead">
        These Terms govern your use of Abect Dev Tools (devtools.abect.com). By using the site you
        agree to them. For how we handle data, see the{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>.
        Last updated: December 1, 2026.
      </p>

      <section className="Terms__section">
        <h2>1. Who provides this service</h2>
        <p>
          Abect Dev Tools is built and operated by <strong>Roman Popovych</strong> (Ukraine).
          Contact: <a href="mailto:support@abect.com">support@abect.com</a>.
        </p>
      </section>

      <section className="Terms__section">
        <h2>2. What the service is</h2>
        <p>
          A collection of browser tools — image converters and compressors, text and code
          converters, favicon, meta tag, Open Graph and schema generators, QR code generators. They
          run entirely in your browser. No account, no upload, no limits.
        </p>
        <p>
          <strong>The service is free.</strong> There are no paid plans, no subscriptions, and no
          trials that convert into charges. We do not request, process or store payment or card
          details. If that ever changes, these Terms will be updated first and the change announced
          on the site.
        </p>
        <p>
          Until December 1, 2026 the site also offered Lora, an AI assistant that required an
          account. It has been retired together with all account features. What happens to the data
          of those accounts is described in the{' '}
          <Link to="/privacy-policy#former-ai-assistant">Privacy Policy</Link>.
        </p>
      </section>

      <section className="Terms__section">
        <h2>3. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Break the law, or use the service to help anyone else break it</li>
          <li>Attempt to gain unauthorised access to the service or our infrastructure</li>
          <li>Probe, scan or stress-test the service except as described in our security contact policy</li>
          <li>Scrape or resell the service, or run it as the backend of another product</li>
          <li>Upload or transmit malware, or content designed to damage other people&apos;s systems</li>
          <li>
            Use the generators to produce content intended to deceive — including structured data
            that misrepresents a business, its prices, its reviews or its ratings
          </li>
        </ul>
        <p>
          If a use of the service puts it or other people at risk, we may block that access. Where
          circumstances allow, we will explain the reason first.
        </p>
      </section>

      <section className="Terms__section">
        <h2>4. Output — no guarantee of correctness</h2>
        <p>
          The tools perform the conversion or generation you ask for, but you are responsible for
          checking that the result fits your use case before shipping it.
        </p>
        <ul>
          <li>
            <strong>Verify before you publish.</strong> Run generated schema through Google&apos;s
            Rich Results Test and the Schema.org validator, and check generated markup and code
            before you deploy it.
          </li>
          <li>
            <strong>You are responsible for what you publish.</strong> Structured data that
            misdescribes a page can lead to a manual action against your site by a search engine.
            That responsibility is yours, not ours.
          </li>
          <li>
            Search engines change their requirements. Output that is valid today may not be valid
            later.
          </li>
        </ul>
      </section>

      <section className="Terms__section">
        <h2>5. Your content and ours</h2>
        <p>
          <strong>You keep ownership of what you put in and what comes out.</strong> We claim no
          rights over your files, your text, or anything the tools produce from them. Files you
          process with the tools never reach us at all.
        </p>
        <p>
          The project&apos;s source code is published at{' '}
          <a href="https://github.com/ABECT-Group/devtools.abect.com__frontend" target="_blank" rel="noopener noreferrer">
            github.com/ABECT-Group
          </a>{' '}
          and is governed by the licence stated in that repository. The Abect name, branding and
          site copy are not covered by that licence.
        </p>
      </section>

      <section className="Terms__section">
        <h2>6. Availability and changes</h2>
        <p>
          This is a free service provided as-is, with no uptime commitment and no service level
          agreement. We may add, change, limit or discontinue any feature, or the service as a
          whole, at any time.
        </p>
      </section>

      <section className="Terms__section">
        <h2>7. Disclaimer and limitation of liability</h2>
        <p>
          The service is provided "as is" and "as available", without warranties of any kind, express
          or implied, including fitness for a particular purpose and non-infringement. We do not
          warrant that the service will be uninterrupted, error-free, or that any output will be
          accurate.
        </p>
        <p>
          To the fullest extent permitted by law, we are not liable for indirect, incidental or
          consequential damages, for lost profits, lost data, or for loss of search rankings or
          traffic arising from your use of the service or from output it generated. Nothing here
          limits liability that cannot be limited by law, and if you are a consumer, your mandatory
          statutory rights are unaffected.
        </p>
      </section>

      <section className="Terms__section">
        <h2>8. Changes to these Terms</h2>
        <p>
          We may update these Terms as the product evolves. The current version always lives at
          devtools.abect.com/terms, with the revision date at the top. Continuing to use the service
          after a change means you accept the updated Terms; if you do not, stop using the service.
        </p>
      </section>

      <section className="Terms__section">
        <h2>9. Governing law and contact</h2>
        <p>
          These Terms are governed by the law of Ukraine, without prejudice to any mandatory
          consumer protection rules of the country where you live. Questions, complaints and legal
          notices: <a href="mailto:support@abect.com">support@abect.com</a>.
        </p>
        <p>
          Security issues: see{' '}
          <a href="/.well-known/security.txt">security.txt</a>.
        </p>
      </section>
    </main>
  )
}

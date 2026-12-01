import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './PrivacyPolicy.scss'

const PAGE_TITLE = 'Privacy Policy | Abect Dev Tools'
const PAGE_DESCRIPTION = 'Privacy Policy for Abect Dev Tools — the browser tools collect nothing, analytics are consent-gated, and what happens to data from the retired AI assistant.'
const PAGE_URL = 'https://devtools.abect.com/privacy-policy'
const OG_IMAGE_URL = 'https://devtools.abect.com/seo/og.jpg'

export default function PrivacyPolicy() {
  return (
    <main className="PrivacyPolicy">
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

      <h1 className="PrivacyPolicy__title">Privacy Policy</h1>
      <p className="PrivacyPolicy__lead">
        This Privacy Policy explains what data we collect when you use Abect Dev Tools
        (devtools.abect.com), why we collect it, who it is shared with, and what rights you have
        over it. See also our <Link to="/terms">Terms of Service</Link>.
        Last updated: December 1, 2026.
      </p>

      <section className="PrivacyPolicy__section">
        <h2>Who is responsible for your data</h2>
        <p>
          Abect Dev Tools is built and operated by <strong>Roman Popovych</strong> (Ukraine), who
          acts as the data controller for the purposes of the GDPR. For any privacy question,
          data request, or complaint, write to{' '}
          <a href="mailto:support@abect.com">support@abect.com</a> — this is the fastest route and
          we answer every message.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Short version</h2>
        <ul>
          <li>
            Every tool on the site — image converters, compressors, text and code converters,
            schema and meta tag generators, QR code generators — runs in your browser and collects{' '}
            <strong>nothing</strong>. Your files and text never leave your device.
          </li>
          <li>
            There are no user accounts. Nothing on the site asks for your email, a password or
            payment details.
          </li>
          <li>
            Analytics that set cookies load only after you accept them in the consent banner.
          </li>
          <li>
            Until December 1, 2026 the site offered an AI assistant, Lora, which required an
            account. It has been retired, and the data of those accounts was permanently deleted
            the same day — see{' '}
            <a href="#former-ai-assistant">Former AI assistant and user accounts</a>.
          </li>
        </ul>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Browser-based tools — no data collected</h2>
        <p>
          Image converters, image compressors, text and code converters, the schema, meta tag and
          Open Graph generators and the QR code generators run entirely in your browser. Files you
          drop in or text you paste are processed locally using the Canvas API and File API — they
          are never sent to our servers, and we never see them. No file data leaves your device.
        </p>
        <p>
          You can verify this: open DevTools → Network, use any of these tools, and observe that no
          file is transferred. These tools also keep working with the network disconnected.
        </p>
      </section>

      <section className="PrivacyPolicy__section" id="former-ai-assistant">
        <h2>Former AI assistant and user accounts</h2>
        <p>
          From June to December 2026 the site offered <strong>Lora</strong>, an AI chat assistant
          that required a free account. Lora and all account features — sign-up, sign-in, profiles
          and the token allowance — were retired on <strong>December 1, 2026</strong>. Since that
          date the site creates no accounts, sets no sign-in cookie and sends nothing you type to
          any AI provider.
        </p>
        <p>
          While it ran, the assistant&apos;s server stored, for each account: the email address, a
          bcrypt-hashed password (or, for Google sign-in, the display name, profile photo and Google
          account identifier), the verification status, the token balance and its transaction log,
          and every conversation — messages, the files Lora generated and any summary. Messages
          were sent to <strong>DeepSeek</strong> (China) to generate replies, and verification and
          password reset emails were delivered by <strong>Brevo</strong> (France, EU).
        </p>
        <p>
          On <strong>December 1, 2026</strong> the assistant&apos;s server was shut down and its
          database, configuration and application logs were <strong>permanently deleted</strong>.
          The only remaining copies are inside the nightly server backups, which are kept on the
          same server and rotated automatically after seven days: the last backup that contains it is
          deleted by <strong>December 10, 2026</strong>. No other copy is kept, and nothing can be
          restored from it after that date. Questions about it go to{' '}
          <a href="mailto:support@abect.com">support@abect.com</a>.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Technical data</h2>
        <p>
          Delivering any website requires processing connection metadata — IP address, user agent,
          requested URL, timestamp. Our hosting provider processes this to serve pages and to
          detect abuse. We do not combine it with anything else.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Analytics</h2>
        <ul>
          <li>
            <strong>Google Analytics 4</strong> and <strong>Microsoft Clarity</strong> — page views,
            clicks, scrolling, device type and general usage patterns, used to find usability
            problems. Neither one loads until you explicitly accept analytics cookies in the consent
            banner.
          </li>
          <li>
            <strong>Vercel Web Analytics</strong> — a privacy-preserving, aggregate page-view
            counter provided by our host. It sets no cookies and builds no cross-site profile, so it
            runs without a consent prompt.
          </li>
        </ul>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Cookies and local storage</h2>
        <ul>
          <li>
            <strong>Analytics cookies</strong> — Google Analytics 4 and Microsoft Clarity. Loaded
            only after you accept them in the consent banner.
          </li>
          <li>
            <strong>Local storage</strong> — your cookie choice and colour theme. This data stays
            in your browser and is never transmitted.
          </li>
        </ul>
        <p>
          The site no longer sets a sign-in cookie. If you used Lora, a <code>refreshToken</code>{' '}
          cookie for the assistant&apos;s API may remain in your browser until it expires; nothing
          reads it any more and you can clear it safely.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Who we share data with</h2>
        <ul>
          <li>
            <strong>Google</strong> (USA) — Google Analytics 4, consent-gated. See{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google&apos;s privacy policy
            </a>.
          </li>
          <li><strong>Microsoft</strong> (USA) — Clarity session analytics, consent-gated.</li>
          <li><strong>Vercel</strong> (USA) — hosts the website and provides aggregate analytics.</li>
        </ul>
        <p>
          We do not sell your data, we do not share it with advertisers, and we do not use it to
          build advertising profiles. The providers that served the former AI assistant (DeepSeek,
          Brevo and Google sign-in) receive nothing from the site any more.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>International data transfers</h2>
        <p>
          If you are in the European Economic Area or the United Kingdom, note that the analytics
          and hosting providers listed above process data in the <strong>United States</strong>.
          The tools themselves transfer nothing — they run entirely on your own device.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Why we are allowed to process this (legal basis)</h2>
        <ul>
          <li>
            <strong>Your consent</strong> — Google Analytics 4 and Microsoft Clarity. You may
            withdraw it at any time via Cookie Settings, with no effect on anything else.
          </li>
          <li>
            <strong>Legitimate interest</strong> — serving the site, aggregate page-view counts and
            abuse prevention, in order to keep a free service available and secure.
          </li>
        </ul>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>How long we keep it</h2>
        <ul>
          <li>Data of former Lora accounts — deleted on December 1, 2026; the last backup copy expires by December 10, 2026</li>
          <li>Analytics data — per Google&apos;s and Microsoft&apos;s own retention policies</li>
          <li>Local storage — until you clear it in your browser</li>
        </ul>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Your rights</h2>
        <p>
          Under the GDPR and comparable laws you have the right to access your data, to correct it,
          to erase it, to restrict or object to its processing, to receive a copy in a portable
          format, and to withdraw consent at any time.
        </p>
        <ul>
          <li>
            <strong>Former Lora accounts</strong> — the data has been deleted, so there is nothing
            left to access or export. For any question about it, email{' '}
            <a href="mailto:support@abect.com">support@abect.com</a>; we will respond within 30 days.
          </li>
          <li>
            <strong>Withdrawing analytics consent</strong> — Cookie Settings, in the sidebar footer.
          </li>
        </ul>
        <p>
          If you are in the EEA or UK and believe we have handled your data improperly, you also
          have the right to lodge a complaint with your national data protection authority.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Children</h2>
        <p>
          The tools collect no personal data and can be used by anyone. We do not knowingly collect
          data from children.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Security</h2>
        <p>
          The site is served over HTTPS only, with strict transport security and content-type
          protection headers. To report a security issue, see our{' '}
          <a href="/.well-known/security.txt">security.txt</a> or write to{' '}
          <a href="mailto:support@abect.com">support@abect.com</a>.
        </p>
      </section>

      <section className="PrivacyPolicy__section">
        <h2>Changes to this policy</h2>
        <p>
          We update this policy as the product changes. The current version always lives at
          devtools.abect.com/privacy-policy, with the revision date at the top. If a change
          materially affects how we handle your data, we will make it visible on the site rather
          than changing the text quietly.
        </p>
      </section>
    </main>
  )
}

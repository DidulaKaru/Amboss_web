import ContactAddress from './ContactAddress'
import PolicyLayout from './PolicyLayout'
import { SITE } from '../../config/site'

export default function PrivacyPolicy() {
  return (
    <PolicyLayout id="privacy-policy" title="Privacy Policy" lastUpdated={SITE.policiesLastUpdated}>
      <p>
        At <strong>Amboss Manufacturing</strong>{' '}
        (<a href="https://amboss.lk/">https://amboss.lk/</a>), we are committed to protecting your
        privacy and handling your personal information responsibly. This Privacy Policy explains how
        we collect, use, share, and safeguard your information when you visit our website or place an
        order. By using our website, you agree to the practices described in this policy.
      </p>

      <section>
        <h2>1. Information We Collect</h2>
        <p>
          Our website operates on a <strong>guest checkout</strong> model&mdash;you do not need to
          create an account to place an order. We collect the following categories of information:
        </p>
        <ul>
          <li>
            <strong>Contact &amp; Order Information:</strong> Your name, email address, phone/WhatsApp
            number, delivery address, and any project specifications, reference images, or CAD files
            you voluntarily submit when placing an order or requesting a quote.
          </li>
          <li>
            <strong>Payment Information:</strong> Online payments are processed securely through{' '}
            <strong>PayHere</strong>, our third-party payment gateway. Amboss Manufacturing does{' '}
            <strong>not</strong> collect, view, or store your full credit/debit card numbers or
            banking credentials.
          </li>
          <li>
            <strong>Automatically Collected Analytics Data:</strong> We use{' '}
            <strong>Google Analytics</strong> to understand website traffic and visitor behavior. This
            automatically collects technical information such as your IP address, browser type,
            device information, pages visited, and session duration using cookies and similar
            technologies.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. How We Use Your Information</h2>
        <p>We use the collected information strictly to:</p>
        <ul>
          <li>Process, manufacture, ship, and deliver your orders</li>
          <li>
            Communicate with you regarding quotes, custom manufacturing approvals, dispatch updates,
            and customer support
          </li>
          <li>Verify return claims and process approved refunds</li>
          <li>Analyze site performance and improve our products and services via Google Analytics</li>
          <li>
            Detect and prevent fraud, unauthorized transactions, or website abuse, and comply with
            applicable legal obligations
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Information Sharing</h2>
        <p>
          We do <strong>not</strong> sell, rent, or trade your personal information to third parties.
          We share your information only under the following circumstances:
        </p>
        <ul>
          <li>
            <strong>Payment Processors:</strong> Shared with PayHere strictly to authorize and
            complete online payments securely.
          </li>
          <li>
            <strong>Courier &amp; Logistics Partners:</strong> Limited to your name, phone number,
            and delivery address as required by local Sri Lankan couriers to deliver your order.
          </li>
          <li>
            <strong>Analytics Providers:</strong> Google Analytics processes aggregated browsing and
            usage data to help us improve website performance.
          </li>
          <li>
            <strong>Legal Requirements:</strong> Disclosed if required by Sri Lankan law, court order,
            or valid legal request from regulatory authorities.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Cookies &amp; Tracking Technologies</h2>
        <p>
          We use cookies&mdash;including Google Analytics cookies&mdash;to analyze website traffic and
          improve functionality. You can disable or clear cookies through your browser settings at any
          time, though doing so may limit certain site features. You may also opt out of Google
          Analytics tracking using the official Google Analytics Opt-out Browser Add-on.
        </p>
      </section>

      <section>
        <h2>5. Data Security &amp; Retention</h2>
        <p>
          We apply reasonable administrative and technical safeguards to protect your personal details
          and custom project files from unauthorized access, alteration, or disclosure. However, no
          method of internet transmission or electronic storage is 100% secure, and absolute security
          cannot be guaranteed. We retain order and invoicing records only as long as needed to
          fulfill your order, resolve claims, and meet Sri Lankan accounting and legal obligations.
        </p>
      </section>

      <section>
        <h2>6. Children&rsquo;s Privacy</h2>
        <p>
          Our website is safe for general browsing, but purchases may only be made by individuals aged{' '}
          <strong>18 years or older</strong>, or under the direct supervision and consent of a parent
          or legal guardian. We do not knowingly collect personal data directly from individuals under
          18 without parental or guardian consent.
        </p>
      </section>

      <section>
        <h2>7. Changes to This Policy</h2>
        <p>
          We reserve the right to update or modify this Privacy Policy at any time. Any changes will
          be posted on this page with an updated &ldquo;Last Updated&rdquo; date.
        </p>
      </section>

      <section>
        <h2>8. Contact Us</h2>
        <p>
          If you have questions, concerns, or requests regarding your personal information, please
          contact us:
        </p>
        <ContactAddress />
      </section>
    </PolicyLayout>
  )
}

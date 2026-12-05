import { Link } from 'react-router-dom'
import ContactAddress from './ContactAddress'
import PolicyLayout from './PolicyLayout'
import { SITE } from '../../config/site'

export default function TermsAndConditions() {
  return (
    <PolicyLayout id="terms-and-conditions" title="Terms and Conditions" lastUpdated={SITE.policiesLastUpdated}>
      <p>
        Welcome to <strong>Amboss Manufacturing</strong>{' '}
        (<a href="https://amboss.lk/">https://amboss.lk/</a>), a sole proprietorship operating in Sri
        Lanka. These Terms and Conditions govern your access to our website and your purchase of
        products and custom manufacturing services from us. By accessing our website or placing an
        order, you agree to comply with these terms.
      </p>

      <section>
        <h2>1. Eligibility &amp; Age Requirement</h2>
        <p>
          Our website is safe for general browsing; however, to enter into a binding purchase
          agreement under Sri Lankan law, you must be at least <strong>18 years old</strong>.
          Individuals under 18 may only place orders with the involvement, supervision, and consent
          of a parent or legal guardian.
        </p>
      </section>

      <section>
        <h2>2. Use of the Website</h2>
        <ul>
          <li>
            All orders are placed via <strong>guest checkout</strong>. You agree to provide accurate,
            current, and complete contact and delivery details during checkout or quote requests.
          </li>
          <li>
            You may not use this website for any unlawful, fraudulent, or unauthorized purpose, nor
            attempt to disrupt or compromise website security or availability.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Products, Services &amp; Pricing</h2>
        <ul>
          <li>
            <strong>Offerings:</strong> Amboss Manufacturing sells electronic components, 3D printer
            filaments, resins, and custom manufacturing services including 3D printing, laser
            engraving, silicone mold making, CAD design, casting, and small-batch manufacturing.
          </li>
          <li>
            <strong>Descriptions &amp; Manufacturing Tolerances:</strong> We make every effort to
            display accurate product descriptions, images, and technical specifications. For
            custom-manufactured goods (such as 3D-printed, laser-engraved, or cast items), minor
            variations in surface texture, color tone, and dimensional tolerance are inherent to the
            fabrication process.
          </li>
          <li>
            <strong>Pricing:</strong> Prices are quoted in Sri Lankan Rupees (LKR) unless stated
            otherwise and are subject to change without prior notice.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Orders, Custom Work &amp; Payments</h2>
        <ul>
          <li>
            Submitting an order constitutes an offer to purchase. We reserve the right to refuse or
            cancel any order due to stock unavailability, pricing errors, technical infeasibility of a
            custom file, or suspected fraudulent activity.
          </li>
          <li>
            <strong>Custom Orders:</strong> Custom manufacturing orders require a{' '}
            <strong>50% non-refundable advance payment</strong> before production begins, with the
            remaining balance due prior to dispatch unless agreed otherwise in writing. Any{' '}
            <strong>CAD or design fee</strong> charged to initiate design work is{' '}
            <strong>100% non-refundable</strong> if the order is cancelled.
          </li>
          <li>
            <strong>Payment Processing:</strong> Online payments are processed securely via{' '}
            <strong>PayHere</strong>. By submitting payment, you authorize the charge for the full
            order total, including applicable delivery fees, and confirm you are authorized to use the
            selected payment method.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Shipping &amp; Delivery</h2>
        <ul>
          <li>Delivery is available <strong>exclusively within Sri Lanka</strong>.</li>
          <li>
            Standard stock items dispatch within <strong>1&ndash;3 business days</strong>. Custom and
            made-to-order jobs dispatch within <strong>1&ndash;14 business days</strong> (or longer
            for high-volume orders, confirmed before production). Local courier delivery takes an
            estimated <strong>2&ndash;5 business days</strong> after dispatch.
          </li>
          <li>
            Risk of loss passes to the customer upon confirmed courier delivery, subject to our
            24-hour damage claim procedure.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Returns &amp; Refunds</h2>
        <p>
          All returns, cancellations, damage claims, and refunds are governed by our{' '}
          <Link to="/refund-policy">Refund, Return &amp; Shipping Policy</Link>.
        </p>
      </section>

      <section>
        <h2>7. Intellectual Property</h2>
        <ul>
          <li>
            <strong>Website Content:</strong> All text, logos, product images, and graphics on{' '}
            <a href="https://amboss.lk/">https://amboss.lk/</a> are the property of Amboss
            Manufacturing or its licensors and may not be copied, reproduced, or distributed without
            prior written consent.
          </li>
          <li>
            <strong>Customer-Submitted Files:</strong> When submitting CAD files, logos, or artwork
            for custom manufacturing, you represent that you hold the necessary rights or permissions
            to reproduce them and agree to indemnify Amboss Manufacturing against any third-party
            intellectual property claims arising from your files.
          </li>
        </ul>
      </section>

      <section>
        <h2>8. Limitation of Liability</h2>
        <ul>
          <li>
            Electronic components, resins, and custom-fabricated parts must be handled and installed
            safely by qualified users. Amboss Manufacturing is not liable for personal injury,
            equipment damage, or indirect, incidental, or consequential damages arising from improper
            handling, misuse, or modification of our products or custom parts.
          </li>
          <li>
            To the maximum extent permitted by law, our total liability for any claim relating to an
            order shall not exceed the amount actually paid by you for that order.
          </li>
        </ul>
      </section>

      <section>
        <h2>9. Governing Law</h2>
        <p>
          These Terms and Conditions are governed by and construed in accordance with the laws of the{' '}
          <strong>Democratic Socialist Republic of Sri Lanka</strong>. Any disputes shall be subject
          to the exclusive jurisdiction of the courts of Sri Lanka.
        </p>
      </section>

      <section>
        <h2>10. Amendments &amp; Contact Information</h2>
        <p>
          We reserve the right to update or modify these Terms and Conditions at any time by posting
          the revised version on this page. Continued use of the website constitutes acceptance of
          the updated terms.
        </p>
        <ContactAddress />
      </section>
    </PolicyLayout>
  )
}

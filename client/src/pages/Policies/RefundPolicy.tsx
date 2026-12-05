import ContactAddress from './ContactAddress'
import PolicyLayout from './PolicyLayout'
import { SITE } from '../../config/site'

const whatsappUrl = `https://wa.me/${SITE.phone.replace(/\D/g, '')}`

export default function RefundPolicy() {
  return (
    <PolicyLayout id="refund-policy" title="Refund, Return & Shipping Policy" lastUpdated={SITE.policiesLastUpdated}>
      <p>
        Thank you for choosing <strong>Amboss Manufacturing</strong>{' '}
        (<a href="https://amboss.lk/">https://amboss.lk/</a>). Because we supply both ready-to-ship
        technical goods and custom-manufactured parts, please review our shipping, cancellation, and
        return terms carefully before placing an order.
      </p>

      <section>
        <h2>1. Shipping &amp; Delivery</h2>
        <p>
          We currently ship <strong>exclusively within Sri Lanka</strong> via local courier partners.
        </p>
        <ul>
          <li>
            <strong>Standard Stock Items</strong> (electronic components, 3D printer filaments,
            resins): Dispatched within <strong>1&ndash;3 business days</strong> of payment
            confirmation.
          </li>
          <li>
            <strong>Custom &amp; Made-to-Order Services</strong> (3D printing, laser engraving,
            silicone mold making, casting, and small-batch manufacturing): Dispatched within{' '}
            <strong>1&ndash;14 business days</strong> depending on complexity and order volume.
            Extended lead times for large or high-volume orders will be confirmed with you prior to
            production.
          </li>
          <li>
            <strong>Courier Transit Time:</strong> Estimated <strong>2&ndash;5 business days</strong>{' '}
            from dispatch, depending on your delivery location within Sri Lanka. Delivery timelines
            are estimates and may be affected by courier or public holiday delays.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Custom Orders, Advances &amp; Design Fees</h2>
        <ul>
          <li>
            <strong>Advance Payments:</strong> Custom and made-to-order manufacturing jobs require a{' '}
            <strong>50% advance payment</strong> to initiate production. This advance is{' '}
            <strong>strictly non-refundable</strong> if the order is cancelled by the customer after
            confirmation.
          </li>
          <li>
            <strong>CAD &amp; Design Fees:</strong> Any design fee charged to create or prepare CAD
            models for manufacturing is <strong>100% non-refundable</strong> in the event of
            cancellation.
          </li>
          <li>
            Custom-made and personalized items are non-returnable and non-refundable unless the
            delivered item arrives damaged in transit, is defective, or differs materially from the
            approved order specifications.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Return Eligibility (Damaged, Defective, or Wrong Items Only)</h2>
        <p>
          We do <strong>not</strong> accept returns or exchanges for change of mind, incorrect
          customer ordering, or opened consumables (such as filament spools and resins). Returns are
          strictly limited to items that arrive:
        </p>
        <ul>
          <li>Physically damaged in transit</li>
          <li>Defective or non-functional upon arrival</li>
          <li>Incorrect (wrong item, specification, or quantity shipped)</li>
        </ul>
      </section>

      <section>
        <h2>4. Mandatory Claim Procedure (24-Hour Window)</h2>
        <p>
          To qualify for a return, replacement, or refund, you must notify us within{' '}
          <strong>24 hours of delivery</strong> via email at{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or WhatsApp at{' '}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{SITE.phoneLocal}</a>{' '}
          with the following:
        </p>
        <ol>
          <li>Your order details and contact information</li>
          <li>
            A clear, continuous <strong>unboxing video</strong> showing the unopened package being
            opened and the defect, damage, or discrepancy clearly visible
          </li>
          <li>Clear <strong>photographs</strong> of the item and outer packaging</li>
        </ol>
        <p>
          Claims submitted more than 24 hours after delivery or without unboxing video and photo proof
          cannot be approved. Approved return items must be unused and packed in their original
          packaging.
        </p>
      </section>

      <section>
        <h2>5. Return Shipping Costs</h2>
        <ul>
          <li>
            <strong>Our Error:</strong> If the return is due to a damaged, defective, or incorrect
            item sent by us, <strong>Amboss Manufacturing</strong> will cover the return courier fee.
          </li>
          <li>
            <strong>All Other Cases:</strong> If a return is authorized for any other reason, the
            customer is responsible for all return shipping costs. Original shipping fees are
            non-refundable unless the return is due to our error.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Inspection &amp; Refund Processing</h2>
        <p>
          Once we receive and inspect the returned item, we will notify you of the approval or
          rejection of your claim. Approved refunds will be processed within{' '}
          <strong>7&ndash;14 business days</strong> via your{' '}
          <strong>original payment method (PayHere card reversal) or direct bank wire transfer</strong>,
          as applicable. Additional time may be required for your bank or card issuer to reflect the
          funds in your account.
        </p>
      </section>

      <section>
        <h2>7. Contact Us</h2>
        <ContactAddress />
      </section>
    </PolicyLayout>
  )
}

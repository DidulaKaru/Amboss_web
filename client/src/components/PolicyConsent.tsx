import { forwardRef, useId } from 'react'

type PolicyConsentProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  /** Show the "you must agree" message (set after a blocked order attempt). */
  showError?: boolean
}

const linkClass = 'underline text-zinc-200 hover:text-white'

// Required acknowledgement placed directly above every order button (chargeback protection:
// the buyer explicitly accepts the non-refundable advance/design fee and 24-hour claim rules).
// Links open in a new tab so the cart or quote in progress is not lost.
const PolicyConsent = forwardRef<HTMLInputElement, PolicyConsentProps>(function PolicyConsent(
  { checked, onChange, showError = false },
  ref,
) {
  const errorId = useId()
  return (
    <div className="checkout-policy-consent space-y-1.5">
      <label className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300 cursor-pointer">
        <input
          ref={ref}
          type="checkbox"
          name="accept_policies"
          required
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={showError && !checked}
          aria-describedby={showError && !checked ? errorId : undefined}
          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-emerald-500 cursor-pointer"
        />
        <span>
          I have read and agree to Amboss Manufacturing&rsquo;s{' '}
          <a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Terms &amp; Conditions
          </a>
          ,{' '}
          <a href="/refund-policy" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Refund &amp; Shipping Policy
          </a>
          , and{' '}
          <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {showError && !checked && (
        <p id={errorId} role="alert" className="text-xs text-red-300">
          Please accept the policies above to place your order.
        </p>
      )}
    </div>
  )
})

export default PolicyConsent

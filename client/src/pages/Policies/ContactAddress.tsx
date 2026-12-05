import { SITE } from '../../config/site'

// Business details shown at the end of every policy page. Values come from SITE so they
// always match the footer (PayHere reviewers cross-check them).
export default function ContactAddress() {
  return (
    <address>
      <strong>{SITE.company}</strong> ({SITE.legalForm})<br />
      {SITE.street}, {SITE.city} {SITE.postalCode}, {SITE.country}<br />
      Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
      Phone / WhatsApp: <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>{' '}
      (<a href={`https://wa.me/${SITE.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>)
    </address>
  )
}

import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import appSource from '../src/App.tsx?raw'
import redirects from '../public/_redirects?raw'
import sitemap from '../public/sitemap.xml?raw'
import footerSource from '../src/components/footer.tsx?raw'
import cartSource from '../src/features/shop/components/Cart.tsx?raw'
import quoteFormSource from '../src/features/quote/components/QuoteForm.tsx?raw'
import consentSource from '../src/components/PolicyConsent.tsx?raw'
import { SITE } from '../src/config/site'
import RefundPolicy from '../src/pages/Policies/RefundPolicy'
import PrivacyPolicy from '../src/pages/Policies/PrivacyPolicy'
import TermsAndConditions from '../src/pages/Policies/TermsAndConditions'

const POLICIES = [
  { path: '/refund-policy', title: 'Refund & Shipping Policy | Amboss Manufacturing' },
  { path: '/privacy-policy', title: 'Privacy Policy | Amboss Manufacturing' },
  { path: '/terms-and-conditions', title: 'Terms & Conditions | Amboss Manufacturing' },
]

describe('PayHere policy pages', () => {
  it.each(POLICIES)('$path is routed with the required title, a 200 rule and a sitemap entry', ({ path, title }) => {
    expect(appSource).toContain(`<Route path="${path}"`)
    expect(appSource).toContain(`title="${title}"`)
    expect(redirects.split(/\r?\n/).map((l) => l.trim().split(/\s+/))).toContainEqual([path, '/', '200'])
    expect(sitemap).toContain(`<loc>https://amboss.lk${path}</loc>`)
  })

  it('renders RefundPolicy, PrivacyPolicy, and TermsAndConditions with shared layout and business details', () => {
    const pages = [
      {
        heading: 'Refund, Return &amp; Shipping Policy',
        html: renderToStaticMarkup(createElement(RefundPolicy)),
        expectedSnippet: '24 hours of delivery',
      },
      {
        heading: 'Privacy Policy',
        html: renderToStaticMarkup(createElement(PrivacyPolicy)),
        expectedSnippet: 'PayHere',
      },
      {
        heading: 'Terms and Conditions',
        html: renderToStaticMarkup(
          createElement(MemoryRouter, null, createElement(TermsAndConditions)),
        ),
        expectedSnippet: 'href="/refund-policy"',
      },
    ]

    for (const { heading, html, expectedSnippet } of pages) {
      expect(html).toContain(`<h1>${heading}</h1>`)
      expect(html).toContain(SITE.policiesLastUpdated)
      expect(html).toContain(SITE.company)
      expect(html).toContain(`${SITE.street}, ${SITE.city} ${SITE.postalCode}, ${SITE.country}`)
      expect(html).toContain(`mailto:${SITE.email}`)
      expect(html).toContain(`tel:${SITE.phone}`)
      expect(html).toContain(expectedSnippet)
    }
  })

  it('links all three policies from the global footer, which is rendered outside the routes', () => {
    for (const { path } of POLICIES) expect(footerSource).toContain(`href: "${path}"`)
    expect(footerSource).toContain('aria-label="Legal and Policies"')
    expect(appSource).toMatch(/<\/Routes>[\s\S]*<Footer \/>/)
  })

  it('requires the consent checkbox before ordering from the cart and the quote form', () => {
    expect(cartSource).toContain('<PolicyConsent')
    expect(cartSource).toMatch(/if \(!acceptedPolicies\)/)
    expect(quoteFormSource).toContain('<PolicyConsent')
    expect(quoteFormSource).toMatch(/variant === 'order' && !acceptedPolicies/)
    expect(consentSource).toContain('name="accept_policies"')
    for (const { path } of POLICIES) expect(consentSource).toContain(`href="${path}"`)
  })

  it('uses the registered business details', () => {
    expect(SITE.company).toBe('Amboss Manufacturing')
    expect(SITE.legalForm).toBe('Sole Proprietorship')
    expect(`${SITE.street}, ${SITE.city} ${SITE.postalCode}, ${SITE.country}`).toBe(
      '437/1 Elhenage Watta, Wakwella, Galle 80100, Sri Lanka',
    )
    expect(SITE.email).toBe('amboss.manufacturing@gmail.com')
    expect(SITE.phone).toBe('+94779902796')
    expect(SITE.phoneDisplay).toBe('+94 77 990 2796')
    expect(SITE.phoneLocal).toBe('077 990 2796')
  })
})

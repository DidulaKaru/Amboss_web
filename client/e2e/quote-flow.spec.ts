import { test, expect } from '@playwright/test'

test.describe('Instant 3D Print Quote Flow', () => {
  test('navigates to quote page and displays upload dropzone and engineering instructions', async ({
    page,
  }) => {
    await page.goto('/quote')

    // Page title and header
    await expect(page).toHaveTitle(/Quote/i)
    await expect(page.locator('h1')).toContainText(/cost of your 3D print/i)

    // Dropzone interface
    const dropzone = page.locator('input[type="file"]')
    await expect(dropzone).toBeAttached()

    // Upload an ASCII STL test part to trigger the 3D viewer and quote form
    const sampleStl = `solid cube
  facet normal 0 0 1
    outer loop
      vertex 0 0 20
      vertex 20 0 20
      vertex 20 20 20
    endloop
  endfacet
  facet normal 0 0 1
    outer loop
      vertex 0 0 20
      vertex 20 20 20
      vertex 0 20 20
    endloop
  endfacet
endsolid cube`

    await dropzone.setInputFiles({
      name: 'test_calibration_cube.stl',
      mimeType: 'application/sla',
      buffer: Buffer.from(sampleStl),
    })

    // After parsing, the specification heading should appear
    const specHeading = page.getByRole('heading', { name: 'Specification' })
    await expect(specHeading).toBeVisible({ timeout: 10000 })
    await expect(page.locator('text=Min print')).toHaveCount(0)

    // Verify materials buttons are visible
    await expect(page.locator('button:has-text("PLA+")')).toBeVisible()
    await expect(page.getByRole('button', { name: /PETG Rs 22/ })).toBeVisible()

    // Verify fulfillment options (Ruhuna faculty, Hapugala shop, Courier)
    await expect(page.locator('button:has-text("UoR Faculty")')).toBeVisible()
    await expect(page.locator('button:has-text("Hapugala Shop")')).toBeVisible()
    await expect(page.locator('button:has-text("Courier")')).toBeVisible()

    // Selected options are exposed to assistive tech via aria-pressed
    await expect(page.locator('button:has-text("UoR Faculty")')).toHaveAttribute('aria-pressed', 'true')
    await page.locator('button:has-text("Courier")').click()
    await expect(page.locator('button:has-text("Courier")')).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('button:has-text("UoR Faculty")')).toHaveAttribute('aria-pressed', 'false')

    // Quantity stepper is labelled and capped at 100
    const decrease = page.getByRole('button', { name: 'Decrease quantity' })
    const increase = page.getByRole('button', { name: 'Increase quantity' })
    await expect(decrease).toBeDisabled()
    await increase.click()
    await expect(decrease).toBeEnabled()
    await decrease.click()
    await expect(decrease).toBeDisabled()

    // Verify WhatsApp order button and policy consent gate
    const orderBtn = page.locator('button:has-text("Order via WhatsApp")')
    await expect(orderBtn).toBeVisible()

    const consentCheckbox = page.getByRole('checkbox', { name: /I have read and agree/ })
    await expect(consentCheckbox).not.toBeChecked()
    await orderBtn.click()
    const consentAlert = page.getByRole('alert').filter({ hasText: 'accept the policies' })
    await expect(consentAlert).toBeVisible()
    await consentCheckbox.check()
    await expect(consentAlert).toHaveCount(0)
  })

  test('warns about an open STL without blocking the order, and not about a closed one (BUG-03)', async ({ page }) => {
    const stl = (tris: number[][][]) =>
      Buffer.from(
        ['solid t', ...tris.map((t) => `facet normal 0 0 1\nouter loop\n${t.map((v) => `vertex ${v.join(' ')}`).join('\n')}\nendloop\nendfacet`), 'endsolid t'].join('\n')
      )
    const [a, b, c, d] = [[0, 0, 0], [20, 0, 0], [0, 20, 0], [0, 0, 20]]
    const closed = [[a, c, b], [a, b, d], [b, c, d], [a, d, c]]
    const upload = (name: string, tris: number[][][]) =>
      page.locator('input[type="file"]').setInputFiles({ name, mimeType: 'application/sla', buffer: stl(tris) })
    const warning = page.getByRole('alert').filter({ hasText: 'may not be watertight' })

    await page.goto('/quote')
    await upload('open.stl', closed.slice(1))
    await expect(warning).toBeVisible()
    await expect(page.locator('button:has-text("Order via WhatsApp")')).toBeEnabled()

    await page.getByRole('button', { name: 'Upload different file' }).click()
    await upload('closed.stl', closed)
    await expect(page.getByRole('heading', { name: 'Specification' })).toBeVisible()
    await expect(warning).toHaveCount(0)
  })
})

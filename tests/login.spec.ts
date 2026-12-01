import { test, expect } from '@playwright/test'

test('login page displays the login form', async ({ page }) => {
  await page.goto('/login')

  await expect(
    page.locator('input[type="password"]'),
  ).toBeVisible()

  await expect(
    page.locator('button[type="submit"]'),
  ).toBeVisible()
})

test('unauthenticated users are redirected to login', async ({ page }) => {
  await page.goto('/warehouse')

  await expect(page).toHaveURL(/\/login$/)

  await expect(
    page.locator('input[type="password"]'),
  ).toBeVisible()
})

test('admin can log in with valid credentials', async ({ page }) => {
  const env = (globalThis as {
    process?: { env?: Record<string, string | undefined> }
  }).process?.env
  const username = env?.EVAL_ADMIN_USERNAME
  const password = env?.EVAL_ADMIN_PASSWORD

  test.skip(!username || !password, 'Admin credentials not configured')

  await page.goto('/login')

  await page.getByLabel('Username').fill(username!)
  await page.getByLabel('Password').fill(password!)
  await page.getByRole('button', { name: 'Sign In' }).click()

  await expect(page).not.toHaveURL(/\/login$/)

  await expect.poll(() =>
    page.evaluate(() => localStorage.getItem('access_token'))
  ).toBeTruthy()
})

test('invalid credentials display an error message', async ({ page }) => {
  await page.goto('/login')

  await page.getByLabel('Username').fill('invalid_test_user')
  await page.getByLabel('Password').fill('InvalidPassword123!')
  await page.getByRole('button', { name: 'Sign In' }).click()

  await expect(
    page.getByText('Invalid username or password. Please try again.')
  ).toBeVisible()
})


test('technician cannot access user management', async ({ page }) => {
  const env = (globalThis as {
    process?: { env?: Record<string, string | undefined> }
  }).process?.env

  const username = env?.EVAL_TECHNICIAN_USERNAME
  const password = env?.EVAL_TECHNICIAN_PASSWORD

  test.skip(!username || !password, 'Technician credentials not configured')

  await page.goto('/login')
  await page.getByLabel('Username').fill(username!)
  await page.getByLabel('Password').fill(password!)
  await page.getByRole('button', { name: 'Sign In' }).click()

  await expect(page).not.toHaveURL(/\/login$/)

  await page.goto('/users')
  await expect(page).toHaveURL(/\/warehouse$/)
})

test('auditor cannot access user management', async ({ page }) => {
  const env = (globalThis as {
    process?: { env?: Record<string, string | undefined> }
  }).process?.env

  const username = env?.EVAL_AUDITOR_USERNAME
  const password = env?.EVAL_AUDITOR_PASSWORD

  test.skip(!username || !password, 'Auditor credentials not configured')

  await page.goto('/login')
  await page.getByLabel('Username').fill(username!)
  await page.getByLabel('Password').fill(password!)
  await page.getByRole('button', { name: 'Sign In' }).click()

  await expect(page).not.toHaveURL(/\/login$/)

  await page.goto('/users')
  await expect(page).toHaveURL(/\/warehouse$/)
})



test('technician can load and unload a pallet', async ({ page }) => {
  const env = (globalThis as {
    process?: { env?: Record<string, string | undefined> }
  }).process?.env

  const username = env?.EVAL_TECHNICIAN_USERNAME
  const password = env?.EVAL_TECHNICIAN_PASSWORD

  test.skip(!username || !password, 'Technician credentials not configured')

  await page.goto('/login')
  await page.getByLabel('Username').fill(username!)
  await page.getByLabel('Password').fill(password!)
  await page.getByRole('button', { name: 'Sign In' }).click()

  await expect(page).not.toHaveURL(/\/login$/)
  await page.goto('/warehouse')

  await expect(
    page.getByRole('heading', { name: 'Warehouse Operations' })
  ).toBeVisible()

  const uniqueId = Date.now()
  const palletNumber = `TEST-${uniqueId}`

  await page.getByLabel('Pallet number').fill(palletNumber)
  await page.getByLabel('Barcode').fill(`BAR-${uniqueId}`)
  await page.getByLabel('Product name').fill('Playwright Test Product')
  await page.getByLabel('Quantity').fill('5')

  const loadSelect = page.getByLabel('Destination')
  await loadSelect.selectOption({ index: 1 })

  await page.locator('.warehouse-actions form')
    .getByRole('button', { name: 'Load pallet' })
    .click()

  await expect(
    page.getByText('Pallet loaded successfully.')
  ).toBeVisible()

  await page.getByRole('button', { name: 'Unload pallet' }).first().click()

  const unloadSelect = page.getByLabel('Location containing pallet')
  const palletOption = unloadSelect.locator('option').filter({
    hasText: palletNumber,
  })

  await expect(palletOption).toHaveCount(1)

  const locationCode = await palletOption.getAttribute('value')
  expect(locationCode).toBeTruthy()

  await unloadSelect.selectOption(locationCode!)

  await page.locator('.warehouse-actions form')
    .getByRole('button', { name: 'Unload pallet' })
    .click()

  await expect(
    page.getByText('Pallet unloaded successfully.')
  ).toBeVisible()
})



test('auditor cannot see warehouse operation controls', async ({ page }) => {
  const env = (globalThis as {
    process?: { env?: Record<string, string | undefined> }
  }).process?.env

  const username = env?.EVAL_AUDITOR_USERNAME
  const password = env?.EVAL_AUDITOR_PASSWORD

  test.skip(!username || !password, 'Auditor credentials not configured')

  await page.goto('/login')
  await page.getByLabel('Username').fill(username!)
  await page.getByLabel('Password').fill(password!)
  await page.getByRole('button', { name: 'Sign In' }).click()

  await expect(page).not.toHaveURL(/\/login$/)
  await page.goto('/warehouse')

  await expect(
    page.getByRole('heading', { name: 'Warehouse Operations' })
  ).not.toBeVisible()
})

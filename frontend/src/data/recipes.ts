import type { ReproductionRecipe } from '../types/tracebit';

export const DEMO_RECIPES: ReproductionRecipe[] = [
  {
    id: 'REC-01',
    title: 'Reproduce booking submission crash on date selection',
    investigationId: 'INV-0001',
    browser: 'Chromium (Chrome 131)',
    environment: 'Production',
    steps: [
      'Navigate to /bookings/new',
      'Select date 2026-12-15 in the booking calendar',
      'Click "Book Now" without selecting an explicit time slot',
      'Observe POST /api/v1/bookings returning 500 and uncaught TypeError',
    ],
    expectedResult: 'Form displays a validation prompt or graceful API error banner.',
    actualResult: "Uncaught TypeError: Cannot read properties of undefined (reading 'slotId').",
    playwrightCode: `import { test, expect } from '@playwright/test';

// Illustrative preview generated from INV-0001
test('booking submission handles missing slot', async ({ page }) => {
  await page.goto('https://campus-portal.example.com/bookings/new');
  await page.locator('button[data-date="2026-12-15"]').click();
  await page.locator('#book-now-submit').click();
  await expect(page.getByRole('alert')).toBeVisible();
});`,
  },
  {
    id: 'REC-02',
    title: 'Reproduce room filter pagination out-of-bounds',
    investigationId: 'INV-0002',
    browser: 'Firefox 133',
    environment: 'Production',
    steps: [
      'Navigate to /rooms?page=3',
      'Select "20+ seats" in the capacity filter',
      'Observe pagination index error when filtered results have fewer than 3 pages',
    ],
    expectedResult: 'Pagination resets to page 1 when filter changes.',
    actualResult: 'Error: Invalid page index -1 requested.',
    playwrightCode: `import { test, expect } from '@playwright/test';

// Illustrative preview generated from INV-0002
test('room filter resets pagination to page 1', async ({ page }) => {
  await page.goto('https://campus-portal.example.com/rooms?page=3');
  await page.getByLabel('Capacity').selectOption('20+');
  await expect(page).toHaveURL(/page=1/);
});`,
  },
];

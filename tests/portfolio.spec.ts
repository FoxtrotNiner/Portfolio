import { expect, test } from '@playwright/test';

async function openPortfolio(page: import('@playwright/test').Page) {
  await page.goto('/');
  const languageDialog = page.getByRole('dialog');
  await expect(languageDialog).toBeVisible();
  await languageDialog.getByRole('button', { name: 'English' }).click();
}

// Smoke test: protects against a blank home page or generic browser title.
test('home page has a real title and visible main heading', async ({
  page,
}) => {
  await openPortfolio(page);

  await expect(page).toHaveTitle(
    'Ignacio José García Padilla | Web Developer in Training',
  );
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'Ignacio José García Padilla',
    }),
  ).toBeVisible();
});

// Navigation test: protects every desktop and phone-menu link from pointing to the wrong section.
test('navigation links reach their page sections', async ({
  page,
}, testInfo) => {
  await openPortfolio(page);

  const sections = [
    { name: 'Projects', id: 'projects', heading: 'Projects' },
    { name: 'Skills', id: 'skills', heading: 'Skills' },
    { name: 'Experience', id: 'experience', heading: 'Experience' },
    { name: 'Contact', id: 'contact', heading: 'Get in touch' },
  ];

  for (const section of sections) {
    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });

    if (testInfo.project.name === 'mobile') {
      const menuButton = page.getByRole('button', { name: 'Open navigation' });
      if (
        !(await navigation
          .getByRole('link', { name: section.name })
          .isVisible())
      ) {
        await menuButton.click();
      }
    }

    await navigation.getByRole('link', { name: section.name }).click();
    await expect(page).toHaveURL(new RegExp(`#${section.id}$`));
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: new RegExp(section.heading),
      }),
    ).toBeInViewport();
  }
});

// Link-integrity test: protects in-page links from pointing at missing sections.
test('all in-page links have an existing destination', async ({ page }) => {
  await openPortfolio(page);

  const links = page.getByRole('link');
  const linkCount = await links.count();
  for (let index = 0; index < linkCount; index += 1) {
    const href = await links.nth(index).getAttribute('href');
    if (href?.startsWith('#')) {
      const destinationExists = await page.evaluate(
        (id) => document.getElementById(id) !== null,
        href.slice(1),
      );
      expect(destinationExists, `Missing destination for ${href}`).toBe(true);
    }
  }
});

// Resume-file test: protects visitors from a missing link or a broken/non-PDF download.
test('resume link returns a real PDF file', async ({ page }) => {
  await openPortfolio(page);

  const resumeLink = page.getByRole('link', { name: /resume/i });
  await expect(resumeLink).toBeVisible();
  const href = await resumeLink.getAttribute('href');
  if (!href) {
    throw new Error('The resume link does not have a destination.');
  }

  const response = await page.request.get(new URL(href, page.url()).toString());
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
});

// Control test: protects the language chooser and the aurora pause button from becoming inert.
test('language and motion buttons respond to clicks', async ({ page }) => {
  await openPortfolio(page);

  await page.getByRole('button', { name: 'Pause aurora' }).click();
  await expect(
    page.getByRole('button', { name: 'Play aurora' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Play aurora' }).click();
  await expect(
    page.getByRole('button', { name: 'Pause aurora' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Change language' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Español' }).click();
  await expect(
    page.getByRole('heading', { level: 2, name: 'Proyectos' }),
  ).toBeVisible();
});

// Responsive-layout test: protects phone visitors from unwanted horizontal scrolling.
test('phone layout does not scroll sideways', async ({ page }, testInfo) => {
  test.skip(
    testInfo.project.name !== 'mobile',
    'This check targets the phone project.',
  );
  await openPortfolio(page);

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
});

// Browser-health test: protects users from runtime failures reported in the console.
test('page runs without browser console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await openPortfolio(page);
  await expect(
    page.getByRole('heading', { level: 1 }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

// Keyboard-accessibility test: protects tab navigation and Enter activation of the phone menu.
test('keyboard reaches navigation and opens the phone menu with Enter', async ({
  page,
}, testInfo) => {
  await openPortfolio(page);
  await page
    .getByRole('link', { name: 'Ignacio José García Padilla, Home' })
    .focus();

  if (testInfo.project.name === 'mobile') {
    await page.keyboard.press('Tab');
    const menuButton = page.getByRole('button', { name: 'Open navigation' });
    await expect(menuButton).toBeFocused();
    await page.keyboard.press('Enter');
    const closeMenuButton = page.getByRole('button', {
      name: 'Close navigation',
    });
    await expect(closeMenuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(
      page.getByRole('navigation', { name: 'Primary navigation' })
        .getByRole('link', { name: 'Projects' }),
    ).toBeVisible();
  } else {
    await page.keyboard.press('Tab');
    await expect(
      page.getByRole('navigation', { name: 'Primary navigation' })
        .getByRole('link', { name: 'Projects' }),
    ).toBeFocused();
  }
});

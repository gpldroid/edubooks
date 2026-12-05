import { expect, test } from '@playwright/test';

const homePath = '/edubooks/';

test('does not create horizontal overflow at target device widths', async ({ page }, testInfo) => {
  const widths = [320, 360, 390, 430, 768, 1024, 1280, 1366, 1440, 1920, 2560];

  for (const width of widths) {
    await page.setViewportSize({ width, height: width >= 1920 ? 1080 : 900 });
    await page.goto(homePath);
    await page.evaluate(() => document.fonts.ready);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth
    }));
    expect(
      dimensions.document,
      `Horizontal overflow at viewport width ${width}px: ${JSON.stringify(dimensions)}`
    ).toBeLessThanOrEqual(dimensions.viewport + 1);
    if ([390, 768, 1366, 1920, 2560].includes(width)) {
      await page.screenshot({
        path: testInfo.outputPath(`responsive-${width}.png`),
        fullPage: true,
        animations: 'disabled'
      });
    }
  }
});

test('shows the five-item mobile tab bar only on compact layouts', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(homePath);
  const tabBar = page.locator('[data-mobile-tabbar]');
  await expect(tabBar).toBeVisible();
  await expect(tabBar.locator('a')).toHaveCount(5);
  await expect(tabBar.locator('[aria-current="page"]')).toContainText('Home');
  await expect(tabBar.locator('.icon-3d')).toHaveCount(5);

  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(tabBar).toBeHidden();
});

test('mobile menu opens, closes with Escape, and exposes its state', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(homePath);
  const toggle = page.locator('.menu-toggle');
  const nav = page.locator('#primary-nav');

  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(nav).toHaveClass(/open/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(toggle).toHaveAttribute('aria-label', 'Close navigation');

  await page.keyboard.press('Escape');
  await expect(nav).not.toHaveClass(/open/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('scroll controls move to page top and bottom accessibly', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(homePath);
  const controls = page.locator('[data-scroll-controls]');
  const top = page.locator('[data-scroll-top]');
  const bottom = page.locator('[data-scroll-bottom]');

  await expect(top).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, 420));
  await expect(controls).toHaveClass(/is-visible/);
  await expect(top).toBeVisible();
  await bottom.click();
  await expect(bottom).toBeHidden();
  await top.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(10);
});

test('reduced-motion preference disables smooth page scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(homePath);
  const behavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  expect(behavior).toBe('auto');
});


test('mobile language selector is positioned above scroll controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(homePath);
  await page.evaluate(() => window.scrollTo(0, 420));
  const language = page.locator('[data-language-widget]');
  const controls = page.locator('[data-scroll-controls]');
  await expect(language).toBeVisible();
  await expect(controls).toHaveClass(/is-visible/);
  const languageBox = await language.boundingBox();
  const controlsBox = await controls.boundingBox();
  expect(languageBox).not.toBeNull();
  expect(controlsBox).not.toBeNull();
  expect(languageBox!.y + languageBox!.height).toBeLessThan(controlsBox!.y);
});

test('mobile tab routes are unique and remain inside the configured site base', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(homePath);
  const hrefs = await page.locator('[data-mobile-tabbar] a').evaluateAll((links) =>
    links.map((link) => (link as HTMLAnchorElement).getAttribute('href'))
  );
  expect(hrefs).toEqual([
    '/edubooks/',
    '/edubooks/books/#book-search',
    '/edubooks/books/',
    '/edubooks/faq/',
    '/edubooks/about/'
  ]);
  expect(new Set(hrefs).size).toBe(hrefs.length);
  expect(hrefs.every((href) => href?.startsWith('/edubooks/') && !href.startsWith('/edubooks/edubooks/'))).toBe(true);
});

test('footer social icons keep fixed touch targets and wrap without overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(homePath);
  const icons = page.locator('.social-icons .social-icon');
  await expect(icons).toHaveCount(7);
  const dimensions = await icons.first().evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return { width: rect.width, height: rect.height, display: getComputedStyle(element).display };
  });
  expect(dimensions.width).toBe(43);
  expect(dimensions.height).toBe(43);
  expect(dimensions.display).toBe('grid');
});

test('informational pages share the site typography on desktop and mobile', async ({ page }) => {
  const routes = [
    '/edubooks/faq/',
    '/edubooks/about/',
    '/edubooks/terms/',
    '/edubooks/privacy/',
    '/edubooks/contact/'
  ];

  for (const width of [320, 360, 390, 430, 768, 1024, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const metrics = await page.locator('.editorial-content').evaluate((content) => {
        const heading = content.querySelector('h2');
        const paragraph = content.querySelector('p');
        if (!heading || !paragraph) throw new Error('Editorial content is missing a heading or paragraph');
        return {
          headingFont: getComputedStyle(heading).fontFamily,
          headingWeight: getComputedStyle(heading).fontWeight,
          paragraphFont: getComputedStyle(paragraph).fontFamily,
          paragraphLineHeight: getComputedStyle(paragraph).lineHeight,
          width: content.getBoundingClientRect().width,
          viewport: document.documentElement.clientWidth,
          documentWidth: document.documentElement.scrollWidth,
          contentRight: content.getBoundingClientRect().right,
          contentLeft: content.getBoundingClientRect().left,
          headingRight: heading.getBoundingClientRect().right,
          paragraphRight: paragraph.getBoundingClientRect().right
        };
      });
      expect(metrics.headingFont).toContain('DM Sans');
      expect(metrics.headingWeight).toBe('800');
      expect(metrics.paragraphFont).toContain('DM Sans');
      expect(Number.parseFloat(metrics.paragraphLineHeight)).toBeGreaterThan(25);
      expect(metrics.width).toBeLessThanOrEqual(metrics.viewport);
      expect(metrics.documentWidth).toBeLessThanOrEqual(metrics.viewport + 1);
      expect(metrics.contentLeft).toBeGreaterThanOrEqual(-1);
      expect(metrics.contentRight).toBeLessThanOrEqual(metrics.viewport + 1);
      expect(metrics.headingRight).toBeLessThanOrEqual(metrics.viewport + 1);
      expect(metrics.paragraphRight).toBeLessThanOrEqual(metrics.viewport + 1);
    }
  }
});

test('Contact page uses the same editorial surface and typography', async ({ page }) => {
  await page.goto('/edubooks/contact/');
  const contact = page.locator('.editorial-contact-panel');
  await expect(contact).toBeVisible();
  await expect(contact.locator('h2')).toHaveCSS('font-weight', '800');
  await expect(contact.locator('p').first()).toHaveCSS('font-family', /DM Sans/);
});


test('published book reader stays on the book page and keeps the overview and contents available', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/edubooks/books/language-foundations-en/');
  await expect(page.locator('.book-summary h2')).toContainText('About this book');
  await expect(page.locator('.toc-section h2')).toContainText('Table of contents');
  const reader = page.locator('.online-pdf-reader');
  await expect(reader).toBeVisible();
  await expect(reader.locator('[data-reader-content]')).toBeHidden();
  await expect(reader.getByRole('button', { name: 'Read here' })).toBeVisible();
  await expect(reader.locator('canvas')).toBeHidden();
  await expect(reader.locator('iframe')).toHaveCount(0);
  await reader.getByRole('button', { name: 'Read here' }).click();
  await expect(reader.locator('[data-reader-content]')).toBeVisible();
  await expect(reader.locator('canvas')).toBeVisible({ timeout: 30000 });
  await expect(page).toHaveURL('/edubooks/books/language-foundations-en/');
  const download = page.getByRole('link', { name: 'Download PDF' });
  await expect(download).toHaveAttribute('href', '/edubooks/books/language-foundations-en/download/');
  await expect(page.locator('.pdf-preview-dialog')).toHaveCount(0);
});


test('book detail typography, metadata and reading actions fit narrow phone widths', async ({ page }) => {
  const route = '/edubooks/books/language-foundations-en/';
  for (const width of [320, 360, 390, 430, 768, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(route);
    const metrics = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      summary: document.querySelector('.book-summary')?.getBoundingClientRect().right ?? 0,
      toc: document.querySelector('.toc-section')?.getBoundingClientRect().right ?? 0,
      actions: document.querySelector('.reader-actions')?.getBoundingClientRect().right ?? 0
    }));
    expect(metrics.document, `Book detail overflow at ${width}px: ${JSON.stringify(metrics)}`).toBeLessThanOrEqual(metrics.viewport + 1);
    expect(metrics.summary).toBeLessThanOrEqual(metrics.viewport + 1);
    expect(metrics.toc).toBeLessThanOrEqual(metrics.viewport + 1);
    expect(metrics.actions).toBeLessThanOrEqual(metrics.viewport + 1);
    await expect(page.locator('.online-pdf-reader .reader-open')).toBeVisible();
    await expect(page.locator('.book-summary .description')).toBeVisible();
  }
});


test('mobile typography rules remain active and content stays within narrow screens', async ({ page }) => {
  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/edubooks/about/');
    const metrics = await page.evaluate(() => {
      const body = getComputedStyle(document.body);
      const content = document.querySelector<HTMLElement>('.editorial-content');
      const heading = content?.querySelector('h2');
      const paragraph = content?.querySelector('p');
      if (!content || !heading || !paragraph) throw new Error('Editorial typography targets are missing');
      return {
        bodyFontSize: body.fontSize,
        contentFontSize: getComputedStyle(content).fontSize,
        headingFontSize: getComputedStyle(heading).fontSize,
        paragraphLineHeight: getComputedStyle(paragraph).lineHeight,
        contentWidth: content.getBoundingClientRect().width,
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth
      };
    });
    expect(metrics.bodyFontSize).toBe('16px');
    expect(metrics.contentFontSize).toBe('16px');
    expect(Number.parseFloat(metrics.headingFontSize)).toBeGreaterThanOrEqual(19);
    expect(Number.parseFloat(metrics.headingFontSize)).toBeLessThanOrEqual(25);
    expect(Number.parseFloat(metrics.paragraphLineHeight)).toBeGreaterThan(27);
    expect(metrics.contentWidth).toBeLessThanOrEqual(metrics.viewportWidth);
    expect(metrics.documentWidth).toBeLessThanOrEqual(metrics.viewportWidth + 1);
  }
});

test('DM Sans stylesheet is enabled directly instead of relying on a print-media onload swap', async ({ page }) => {
  await page.goto('/edubooks/');
  const fontStylesheet = page.locator('link[rel="stylesheet"][href*="fonts.googleapis.com/css2?family=DM+Sans"]');
  await expect(fontStylesheet).toHaveCount(1);
  const attributes = await fontStylesheet.evaluate((element) => ({
    media: element.getAttribute('media'),
    onload: element.getAttribute('onload')
  }));
  expect([null, 'all']).toContain(attributes.media);
  expect(attributes.onload).toBeNull();
});

test('mobile reading text stays inside the page gutters on editorial and book pages', async ({ page }) => {
  const routes = [
    '/edubooks/about/',
    '/edubooks/terms/',
    '/edubooks/privacy/',
    '/edubooks/contact/',
    '/edubooks/faq/',
    '/edubooks/books/language-foundations-en/'
  ];

  for (const width of [320, 360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    for (const route of routes) {
      await page.goto(route);
      const metrics = await page.evaluate(() => {
        const viewport = document.documentElement.clientWidth;
        const candidates = [
          ...document.querySelectorAll<HTMLElement>(
            'body.inner-page .editorial-content, body.inner-page .faq-content, body.inner-page .book-summary, body.inner-page .toc-section, body.inner-page .related-editions'
          )
        ];
        const visible = candidates.filter((element) => element.getClientRects().length > 0);
        return {
          viewport,
          documentWidth: document.documentElement.scrollWidth,
          boxes: visible.map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              left: rect.left,
              right: rect.right,
              clientWidth: element.clientWidth,
              scrollWidth: element.scrollWidth
            };
          })
        };
      });

      expect(metrics.documentWidth, `Document overflow at ${width}px on ${route}`).toBeLessThanOrEqual(width + 1);
      for (const box of metrics.boxes) {
        expect(box.left, `Content crossed the left gutter at ${width}px on ${route}`).toBeGreaterThanOrEqual(0);
        expect(box.right, `Content crossed the right gutter at ${width}px on ${route}`).toBeLessThanOrEqual(metrics.viewport + 1);
        expect(box.scrollWidth, `Text container overflows at ${width}px on ${route}`).toBeLessThanOrEqual(box.clientWidth + 1);
      }
    }
  }
});

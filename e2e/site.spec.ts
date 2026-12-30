import { expect, test } from "@playwright/test";

test.describe("Spanish browser locale", () => {
  test.use({ locale: "es-MX" });

  test("redirects the root using Accept-Language", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });
});

test("uses English when no regional preference is available", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "Accept-Language": "en" });
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
});

test("prefers the locale cookie over Accept-Language", async ({ context, page }) => {
  await context.addCookies([
    {
      name: "NEXT_LOCALE",
      value: "ar",
      url: "http://127.0.0.1:3109",
    },
  ]);
  await page.setExtraHTTPHeaders({ "Accept-Language": "en-US" });
  await page.goto("/");
  await expect(page).toHaveURL(/\/ar$/);
});

test("keeps an explicit locale URL despite a different cookie", async ({ context, page }) => {
  await context.addCookies([
    {
      name: "NEXT_LOCALE",
      value: "fr",
      url: "http://127.0.0.1:3109",
    },
  ]);
  await page.goto("/es");
  await expect(page).toHaveURL(/\/es$/);
});

test("normalizes legacy locale prefixes with permanent redirects", async ({ page }) => {
  await page.goto("/cn/mx");
  await expect(page).toHaveURL(/\/zh-Hans\/mx$/);

  await page.goto("/es-MX/mx");
  await expect(page).toHaveURL(/\/es\/mx$/);
});

test("renders RTL document attributes for Arabic and Hebrew", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

  await page.goto("/he");
  await expect(page.locator("html")).toHaveAttribute("lang", "he");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("preserves the current route when switching language", async ({ page }) => {
  await page.goto("/es/laboratorio");
  await page.getByRole("link", { name: "Français", exact: true }).click();
  await expect(page).toHaveURL(/\/fr\/laboratorio$/);
});

test("renders legacy country routes with an explicit URL source", async ({ page }) => {
  await page.goto("/es/mx");
  await expect(page.getByText("México", { exact: true })).toBeVisible();
  await expect(page.getByText("URL antigua", { exact: true })).toBeVisible();
});

test("returns a localized 404 for invalid countries", async ({ page }) => {
  const response = await page.goto("/es/not-a-country");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeVisible();
});

test("does not invent a country without detection headers", async ({ request }) => {
  const response = await request.get("/en", {
    headers: { "Accept-Language": "en" },
  });
  expect(response.status()).toBe(200);
  expect(await response.text()).toContain("Not detected");
});

test("emits localized alternate links", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", /\/en$/);
  await expect(page.locator('link[hreflang="ar"]')).toHaveAttribute("href", /\/ar$/);
});

test("has no mobile overflow or runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/es/laboratorio");
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasOverflow).toBe(false);
  expect(errors).toEqual([]);
});

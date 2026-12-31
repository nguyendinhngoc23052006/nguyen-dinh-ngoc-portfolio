import { expect, test } from "@playwright/test";

test("home page has correct title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(
    "Jade — Full-stack Developer | Nguyen Dinh Ngoc",
  );
});

test("health endpoint returns 200", async ({ request }) => {
  const response = await request.get("/health");
  expect(response.ok()).toBeTruthy();
});

test("responses include security headers", async ({ request }) => {
  const res = await request.get("/health");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect(res.headers()["referrer-policy"]).toBe(
    "strict-origin-when-cross-origin",
  );
  expect(res.headers()["permissions-policy"]).toBeTruthy();
  const page = await request.get("/work/ops-platform");
  expect(page.headers()["content-security-policy"]).toContain(
    "script-src 'self'",
  );
});

test("old CV links in sent applications still open the CV", async ({
  request,
}) => {
  for (const old of ["/jade-cv.pdf", "/jade-cv-vi.pdf"]) {
    const res = await request.get(old);
    expect(res.status(), old).toBe(200);
    expect(res.headers()["content-type"], old).toContain("application/pdf");
  }
});

test("a wrong address says so and leads home", async ({ page }) => {
  const res = await page.goto("/work/nothing-here");
  expect(res?.status()).toBe(404);
  await page.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("/");
});

test("cv page loads and has download link", async ({ page }) => {
  await page.goto("/cv");
  await expect(page).toHaveTitle(/Jade — CV/);
  const link = page.locator('a[href="/Nguyen-Dinh-Ngoc-CV-EN.pdf"]');
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("download", /\.pdf$/);
});

// Scripts and styles the security policy refuses fail quietly: the page looks
// finished and nothing on it answers. So no page may log an error.
test("no page logs an error, and the stone starts", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (
      m.type() === "error" &&
      !/fonts\.g|frame-ancestors/.test(m.text() + m.location().url)
    )
      errors.push(m.text());
  });
  for (const path of [
    "/vi",
    "/cv",
    "/work/ops-platform",
    "/work/ai-visor",
    "/work/auto-trading-terminal",
    "/",
  ])
    await page.goto(path, { waitUntil: "load" });
  await expect(page.locator("html")).toHaveClass(/has-stone/);
  expect(errors).toEqual([]);
});

test("everything reads with motion reduced and no WebGL", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await page.goto("/");
  await expect(page.locator("#stone")).toHaveCount(0);
  for (const h of await page.locator("main h2").all()) {
    await h.scrollIntoViewIfNeeded();
    await expect(h).toBeVisible();
  }
});

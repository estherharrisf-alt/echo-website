import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = ["/", "/services", "/clearing-forwarding", "/leadership", "/projects", "/about", "/health-safety", "/building-cost-calculator", "/solar-inverter-calculator", "/contact"];

for (const path of PAGES) {
  test(`${path} loads, is accessible and fits every width`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const width of [1440, 1121, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width}px`).toBeLessThanOrEqual(0);
    }
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("homepage estimate carries through to the quote form", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("radio", { name: "Duplex" }).check();
  await page.getByRole("radio", { name: "Premium" }).check();
  await page.getByRole("link", { name: "Add extras and see the breakdown" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Building cost calculator");
  await expect(page.getByRole("radio", { name: "Duplex" })).toBeChecked();
  await page.getByLabel("Fence and gate", { exact: true }).check();
  await page.getByLabel("Fence and gate, allowance in USD").fill("1000");
  await page.getByLabel("Where will you build?").selectOption("Gbarnga (Bong)");
  await page.getByRole("link", { name: "Send this with a quote request" }).click();
  await expect(page.getByLabel("What is it about?")).toHaveValue("building");
  await expect(page.getByLabel("Project or delivery location")).toHaveValue("Gbarnga (Bong)");
  await expect(page.getByLabel("What you need")).toHaveValue(/Duplex, 3 bedrooms, premium.*\$153,570 to \$230,900.*Fence and gate \(\$1,000\)/s);
});

test("own prices change the estimate and can be restored", async ({ page }) => {
  await page.goto("/building-cost-calculator");
  await page.getByText("Use your own building price").click();
  await page.getByLabel("Lower price").fill("");
  await page.getByLabel("Lower price").fill("500");
  await page.getByLabel("Higher price").fill("900");
  await expect(page.locator(".big")).toHaveText("$71,500 – $128,700");
  await page.getByRole("button", { name: "Restore sample prices" }).click();
  await expect(page.locator(".big")).toHaveText("$56,056 – $104,104");
});

test("solar appliances can be added, edited, removed and reset", async ({ page }) => {
  await page.goto("/solar-inverter-calculator");
  await page.getByRole("button", { name: "Add appliance" }).click();
  await expect(page.locator(".ap")).toHaveCount(5);
  await expect(page.locator(".res")).toContainText("601 W");
  await page.getByRole("button", { name: "Remove Fans" }).click();
  await expect(page.locator(".res")).toContainText("406 W");
  await page.getByRole("button", { name: "Reset example" }).click();
  await expect(page.locator(".res")).toContainText("501 W");
});

test("quote form explains mistakes, keeps answers and never claims a send that did not happen", async ({ page }) => {
  await page.goto("/contact?type=civil");
  await page.getByRole("button", { name: "Send project details" }).click();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Phone or WhatsApp").fill("+231 555");
  await page.getByLabel("What you need").fill("A drain");
  await page.getByRole("button", { name: "Send project details" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "very quick" })).toBeVisible();
  await expect(page.getByLabel("Your name")).toHaveValue("Test Person");
  await expect(page.getByLabel("What is it about?")).toHaveValue("civil");
  await page.waitForTimeout(2600);
  await page.getByRole("button", { name: "Send project details" }).click();
  await expect(page.getByRole("heading", { name: "Your enquiry was not sent" })).toBeVisible();
});

test("phone menu opens, closes with Escape and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.getByRole("navigation").getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/about$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("preview is hidden from search engines and unknown pages say so", async ({ page, request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-robots-tag"]).toContain("noindex");
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect((await page.goto("/nothing-here"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("We can’t find that page");
});

test("a shipment enquiry opens the form ready for clearing", async ({ page }) => {
  await page.goto("/clearing-forwarding");
  await expect(page.getByText("Draft note: Echo to confirm")).toBeVisible();
  await page.getByRole("link", { name: "Ask about a shipment" }).click();
  await expect(page.getByLabel("What is it about?")).toHaveValue("clearing");
  await expect(page.getByLabel("What you need")).toHaveValue(/Vessel or flight/);
});

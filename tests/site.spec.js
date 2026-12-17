import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("shows the Dennis Digital brand and primary page content", async ({ page }) => {
  await expect(page).toHaveTitle(/Dennis Digital/);
  await expect(page.getByRole("link", { name: "Dennis Digital, home" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("good website");
  await expect(page.locator("#services .service-item")).toHaveCount(4);
  await expect(page.locator(".package-card")).toHaveCount(3);
  await expect(page.locator(".package-price")).toHaveText(["£395", "£795", "£1,095"]);
  await expect(page.locator(".care-price")).toHaveText(["£25/month", "£55/month"]);
  await expect(page.locator("#work .project-card")).toHaveCount(3);
  await expect(page.locator("#work .project-tag")).toHaveText(["STARTER · £395", "SMALL BUSINESS · £795", "GROWTH · £1,095"]);
  await expect(page.locator(".package-demo")).toHaveText([
    "See Starter demo · Apex Plumbing ↗",
    "See Small Business demo · Earlsfield Electricians ↗",
    "See Growth demo · Wayridge Developments ↗",
  ]);
  const projectLinks = await page.locator("#work .project-image").evaluateAll((links) =>
    links.map((link) => link.getAttribute("href"))
  );

  expect(projectLinks).toEqual([
    "https://godennisdigital.com/demo-apex-plumbing/",
    "https://godennisdigital.com/demo-earlsfield-electricians/",
    "https://godennisdigital.com/demo-wayridge-developments/#available-services",
  ]);
});

test("uses a light palette inspired by the logo", async ({ page }) => {
  const palette = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    const primaryButton = getComputedStyle(document.querySelector(".nav-cta"));

    return {
      paper: styles.getPropertyValue("--paper").trim(),
      ink: styles.getPropertyValue("--ink").trim(),
      accent: styles.getPropertyValue("--accent").trim(),
      buttonBackground: primaryButton.backgroundColor,
      buttonText: primaryButton.color,
      themeColor: document.querySelector('meta[name="theme-color"]').content
    };
  });

  expect(palette).toEqual({
    paper: "#f6f3ee",
    ink: "#0e1a2b",
    accent: "#ff7a3d",
    buttonBackground: "rgb(255, 122, 61)",
    buttonText: "rgb(14, 26, 43)",
    themeColor: "#f6f3ee"
  });
});

test("all in-page links point to an existing section", async ({ page }) => {
  const missingTargets = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links
      .map((link) => link.getAttribute("href").slice(1))
      .filter((target) => target && !document.getElementById(target))
  );

  expect(missingTargets).toEqual([]);
});

test("mobile navigation opens and closes after choosing a section", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const menuButton = page.locator(".menu-toggle");

  await expect(menuButton).toBeVisible();
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
});

test("enquiry form posts to Formspree and validates input", async ({ page }) => {
  const form = page.locator("#contact-form");
  const name = page.getByLabel("Your name");
  const email = page.getByLabel("Email address");
  const business = page.getByLabel("What kind of business do you run?");
  const message = page.getByLabel("What would you like your website to do?");

  await expect(page.getByRole("link", { name: "+44 7583 200164" })).toHaveAttribute("href", "tel:+447583200164");
  await expect(page.getByRole("link", { name: "tom@godennisdigital.com" })).toHaveAttribute("href", "mailto:tom@godennisdigital.com");
  await expect(form).toHaveAttribute("method", "post");
  await expect(form).toHaveAttribute("action", "https://formspree.io/f/mljdvzbd");

  await page.getByRole("button", { name: "Send project enquiry" }).click();
  await expect(name).toHaveJSProperty("validity.valueMissing", true);

  await name.fill("Test Customer");
  await email.fill("not-an-email");
  await business.fill("Electrician");
  await message.fill("I need a new website.");
  await page.getByRole("button", { name: "Send project enquiry" }).click();
  await expect(email).toHaveJSProperty("validity.typeMismatch", true);

  await email.fill("customer@example.test");
  await expect(email).toHaveJSProperty("validity.typeMismatch", false);
});

test("hero and portfolio photos load and have alternative text", async ({ page }) => {
  for (const image of await page.locator(".hero-visual img, .project-image img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty("complete", true);
    await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
    await expect(image).toHaveAttribute("alt", /.+/);
  }
});
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const EMAIL = "2023amathews@gmail.com";

async function readyToRide(page: Page) {
  await expect(page.locator("html")).toHaveAttribute("data-ride", "on");
  await expect(page.locator("html")).toHaveAttribute("data-ride-ready", "on");
  await page.mouse.move(900, 400);
}

async function expectDocked(page: Page, id: string) {
  await expect
    .poll(() =>
      page.evaluate(
        (landing) => Math.abs(document.querySelector(`#ride #${landing}`)!.getBoundingClientRect().top),
        id,
      ),
    )
    .toBeLessThanOrEqual(1);
}

/** Safari moves between links with Option and Tab; plain Tab stops only at buttons and fields. */
const tabKey = (browserName: string) => (browserName === "webkit" ? "Alt+Tab" : "Tab");

/** No WCAG A or AA failures that axe can find. */
async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes[0]?.target}`)).toEqual([]);
}

test.describe("the hero", () => {
  test("says who I am, what I do, and what to do next", async ({ page }) => {
    await page.goto("/");
    const shore = page.locator("#ride #shore");

    await expect(shore.getByRole("heading", { level: 1, name: "Aiden Mathews" })).toBeVisible();
    await expect(shore.getByText("Software engineer", { exact: true })).toBeVisible();
    await expect(shore.getByText("I build backend systems and AI tooling that make messy data easier to use.")).toBeVisible();
    await expect(shore.getByText(/Interned at Freddie Mac, Juume AI, and Bunchful Enterprise/)).toBeVisible();
    await expect(shore.getByRole("link", { name: "Cast off" })).toBeVisible();
    await expect(shore.getByRole("link", { name: "Read the plain version" })).toHaveAttribute("href", "/dry-land");
    await expect(shore.getByRole("link", { name: "Resume (PDF)" })).toHaveAttribute("href", "/Aiden_Mathews_resume.pdf");
  });

  test("Tab reaches Cast off before the route map", async ({ page, browserName }) => {
    const tab = tabKey(browserName);
    await page.goto("/");
    await readyToRide(page);

    const seen: string[] = [];
    for (let press = 0; press < 8; press += 1) {
      await page.keyboard.press(tab);
      seen.push(await page.evaluate(() => document.activeElement?.textContent?.trim() ?? ""));
      if (seen.at(-1) === "Cast off") break;
    }
    expect(seen.at(-1)).toBe("Cast off");
    expect(seen).not.toContain("Shore");
  });
});

test.describe("finding your place on the Ride", () => {
  test("the route bar names the stop and counts it, and says so aloud", async ({ page }) => {
    await page.goto("/");
    await readyToRide(page);
    const bar = page.locator("[data-route-bar]");
    await expect(bar.locator("[data-here-name]")).toHaveText("Shore");
    await expect(bar.locator("[data-here-count]")).toHaveText("1");

    await page.keyboard.press("ArrowDown");
    await expectDocked(page, "boatman");
    await expect(bar.locator("[data-here-name]")).toHaveText("About");
    await expect(bar.locator("[data-here-count]")).toHaveText("2");
    await expect(bar.getByRole("status")).toHaveText("About");
  });

  test("the bar stays readable when the visitor is idle", async ({ page }) => {
    await page.goto("/#harbor");
    await readyToRide(page);
    await page.waitForTimeout(4000);

    const bar = page.locator("[data-route-bar]");
    await expect(bar.locator("[data-here-name]")).toHaveText("Contact");
    expect(await bar.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(243, 237, 224)");
    expect(await bar.locator("nav").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  });

  test("every card but the last offers the next stop, and it works", async ({ page }) => {
    await page.goto("/#boatman");
    await readyToRide(page);
    await expectDocked(page, "boatman");

    await page.locator("#ride #boatman").getByRole("link", { name: "Next: Virginia Tech" }).click();
    await expectDocked(page, "source");
    await expect(page.locator("#ride #harbor").getByRole("link", { name: /^Next:/ })).toHaveCount(0);
  });

  test("Tab stops at every landing", async ({ page, browserName }) => {
    const tab = tabKey(browserName);
    await page.goto("/");
    await readyToRide(page);

    const visited = new Set<string>();
    for (let press = 0; press < 40; press += 1) {
      await page.keyboard.press(tab);
      const id = await page.evaluate(() => document.activeElement?.closest("[data-landing]")?.id ?? "");
      if (id) visited.add(id);
      if (id === "harbor") break;
    }
    expect([...visited]).toEqual(["shore", "boatman", "source", "canal", "water", "lake", "channels", "market", "harbor"]);
  });
});

test.describe("the cards", () => {
  test("a job card shows three results from the resume", async ({ page }) => {
    await page.goto("/");
    const lake = page.locator("#ride #lake");
    await expect(lake.locator("dd")).toHaveText(["40%", "30%", "50+"]);
    await expect(lake.locator("dt").first()).toHaveText("less manual triage time");
  });

  test("the Harbor shows the email address without a click", async ({ page }) => {
    await page.goto("/");
    const harbor = page.locator("#ride #harbor");
    await expect(harbor.getByRole("link", { name: EMAIL })).toHaveAttribute("href", `mailto:${EMAIL}`);
    await expect(harbor.getByRole("link", { name: "Download resume (PDF)" })).toBeVisible();
    await expect(harbor.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com\/in\/aiden-mathews/);
  });

  test("copying the email confirms, and a failed copy says so with the address", async ({ page }) => {
    await page.goto("/dry-land");
    const harbor = page.locator("#harbor");

    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: () => Promise.resolve() },
        configurable: true,
      });
    });
    await harbor.getByRole("button", { name: "Copy email" }).click();
    await expect(harbor.getByRole("status")).toHaveText("Email copied.");

    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: () => Promise.reject(new Error("denied")) },
        configurable: true,
      });
    });
    await harbor.getByRole("button", { name: "Copy email" }).click();
    await expect(harbor.getByRole("status")).toContainText("Copying failed. Select the address:");
    await expect(harbor.getByRole("status")).toContainText(EMAIL);
  });
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the first screen holds the name, the hero line, and the buttons", async ({ page }) => {
    await page.goto("/");
    const shore = page.locator("#ride #shore");
    for (const target of [
      shore.getByRole("heading", { level: 1 }),
      shore.getByText("I build backend systems and AI tooling that make messy data easier to use."),
      shore.getByRole("link", { name: "Cast off" }),
      shore.getByRole("link", { name: "Read the plain version" }),
    ]) {
      const box = (await target.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(844);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });

  test("the stops bar follows the page and jumps to any stop", async ({ page }) => {
    await page.goto("/");
    const bar = page.locator("[data-stops-bar]");
    await expect(bar.locator("[data-here-name]")).toHaveText("Shore");

    await bar.getByText("All stops").click();
    await bar.getByRole("link", { name: /Freddie Mac/ }).click();
    await expect(bar.locator("[data-here-name]")).toHaveText("Freddie Mac");
    await expect(bar.locator("[data-here-count]")).toHaveText("6");
    await expect(bar.locator("details")).not.toHaveAttribute("open", "");
    await expect(page.locator("#ride #lake").getByRole("heading", { name: "Freddie Mac" })).toBeInViewport();

    /* The bar stays on screen as the page scrolls. */
    await expect(bar).toBeInViewport();
  });

  test("every control is at least 44 px tall", async ({ page }) => {
    await page.goto("/");
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("main a, main button, main summary, header nav a")]
        .filter((el) => el.offsetParent && !el.closest("details:not([open]) ol"))
        .map((el) => ({ name: el.textContent?.trim().slice(0, 30), height: Math.round(el.getBoundingClientRect().height) }))
        .filter((el) => el.height < 44),
    );
    expect(small).toEqual([]);
  });

  test("passes axe", async ({ page }) => {
    await page.goto("/");
    await expectAccessible(page);
  });
});

test.describe("Dry Land", () => {
  test("reads as a resume, newest job first, with the figures set apart", async ({ page }) => {
    await page.goto("/dry-land");
    const main = page.locator("main");

    await expect(main.getByRole("heading", { level: 1, name: "Aiden Mathews" })).toBeVisible();
    await expect(main.getByRole("heading", { level: 2 })).toHaveText([
      "About",
      "Freddie Mac",
      "Juume AI",
      "Bunchful Enterprise",
      "Projects",
      "Virginia Tech",
      "Skills",
      "Contact",
    ]);
    await expect(main.locator("#lake li")).toHaveCount(4);
    await expect(main.locator("#lake strong")).toHaveText(["40%", "50+", "30%", "25%"]);
    await expect(main.locator("#channels")).toContainText("In progress");
    await expect(main.getByRole("link", { name: EMAIL }).first()).toHaveAttribute("href", `mailto:${EMAIL}`);
  });

  test("passes axe", async ({ page }) => {
    await page.goto("/dry-land");
    await expectAccessible(page);
  });
});

test.describe("the Ride and the 404", () => {
  test("the Ride passes axe at the Shore and at the Harbor", async ({ page }) => {
    await page.goto("/");
    await readyToRide(page);
    await expectAccessible(page);

    await page.keyboard.press("End");
    await expectDocked(page, "harbor");
    await expect.poll(() => page.locator("#ride #harbor [data-card]").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    await expectAccessible(page);
  });

  test("a wrong address offers every landing and Dry Land", async ({ page }) => {
    const response = await page.goto("/no-such-stretch");
    expect(response?.status()).toBe(404);

    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This stretch of river is not on the route.");
    await expect(page.getByRole("main").getByRole("link", { name: "Dry Land" })).toHaveAttribute("href", "/dry-land");
    await expect(page.getByRole("navigation", { name: "Route map" }).getByRole("link")).toHaveCount(9);
    await expectAccessible(page);
  });
});

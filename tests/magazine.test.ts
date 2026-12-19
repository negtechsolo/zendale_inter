// @vitest-environment node
import sharp from "sharp";
import { expect, it } from "vitest";
import { magazineLinks } from "../src/data/magazineLinks";
import issue from "../src/data/review2026.json";

it("lists all 44 pages of Zendale Review 2026 in reading order", () => {
  expect(issue.map(({ page }) => page)).toEqual(Array.from({ length: 44 }, (_, i) => i + 1));
  for (const { page, title, section, paragraphs } of issue) {
    expect(title, "Title on page " + page).toMatch(/\S/);
    expect(section, "Section on page " + page).toMatch(/\S/);
    // Adverts and letters retain the original artwork without transcribed text.
    if (section !== "Advertisement" && section !== "Appreciation letter") {
      expect(paragraphs.length, "Reading text on page " + page).toBeGreaterThan(0);
    }
    for (const text of paragraphs) expect(text).toMatch(/\S/);
  }
});

it.each(issue)("has portrait WebPs for the thumbnail, reader and zoom on page $page", async ({ page }) => {
  const file = String(page).padStart(2, "0") + ".webp";
  let previousWidth = 0;
  for (const size of ["thumbs", "pages", "zoom"]) {
    const path = "public/review/2026/" + size + "/" + file;
    const { format, width, height } = await sharp(path).metadata();
    expect(format, path).toBe("webp");
    expect(width, path).toBeGreaterThan(previousWidth);
    expect(height, path).toBeGreaterThan(width);
    previousWidth = width;
  }
});

it("attaches labelled contact links to existing pages only", () => {
  const pages = new Set(issue.map(({ page }) => String(page)));
  expect(Object.keys(magazineLinks).length).toBeGreaterThan(0);
  for (const [page, links] of Object.entries(magazineLinks)) {
    expect(pages.has(page), "Contact links on page " + page).toBe(true);
    for (const { label, href } of links) {
      expect(label).toMatch(/\S/);
      const url = new URL(href);
      expect(["https:", "mailto:", "tel:"]).toContain(url.protocol);
      if (url.protocol === "https:") expect(url.hostname).toContain(".");
      if (url.protocol === "mailto:") expect(url.pathname).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
      if (url.protocol === "tel:") expect(url.pathname).toMatch(/^\+\d{8,15}$/);
    }
  }
});

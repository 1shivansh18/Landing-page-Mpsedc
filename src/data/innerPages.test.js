import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getInnerPage,
  getInnerPageByLegacyPath,
  innerPages,
  navigationItems,
  slugifyPageTitle,
} from "./innerPages.js";

describe("inner page routes", () => {
  it("provides one unique route for every submenu item", () => {
    const menuItems = navigationItems.flatMap((group) =>
      group.children.map((title) => ({ group: group.label, title })),
    );
    const paths = innerPages.map((page) => page.path);

    assert.equal(menuItems.length, 39);
    assert.equal(innerPages.length, menuItems.length);
    assert.equal(new Set(paths).size, paths.length);

    for (const { group, title } of menuItems) {
      const groupPath = {
        "About Us": "about",
        "Allottee Corner": "allottee",
        "Employee Corner": "employee",
        "Citizen Corner": "citizen",
        "Reg/E-Tender": "tender",
        Architect: "architect",
      }[group];
      const path = `/${groupPath}/${slugifyPageTitle(title)}`;
      const page = getInnerPage(path);
      assert.equal(page?.title, title);
      assert.equal(page?.group, group);
      assert.equal(page?.legacyPath, `/pages/${slugifyPageTitle(title)}`);
    }
  });

  it("returns no page for an unknown route", () => {
    assert.equal(getInnerPage("/pages/not-a-board-page"), undefined);
  });

  it("resolves legacy URLs to the new grouped route", () => {
    const page = getInnerPageByLegacyPath("/pages/faqs");
    assert.equal(page?.path, "/citizen/faqs");
  });
});

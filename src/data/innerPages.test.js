import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getInnerPage,
  getInnerPageByLegacyPath,
  innerPages,
  navigationItems,
  slugifyPageTitle,
} from "./innerPages.js";
import { translate, translatePageData } from "../translations.js";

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

  it("translates all current inner-page display data into Hindi", () => {
    const technicalKeys = new Set([
      "email",
      "href",
      "id",
      "image",
      "images",
      "legacyPath",
      "number",
      "path",
      "phone",
      "type",
      "url",
      "year",
    ]);
    const missingTranslations = [];
    const inspect = (value, key = "", location = "page") => {
      if (typeof value === "string") {
        if (
          !technicalKeys.has(key) &&
          /[A-Za-z]/.test(value) &&
          translate(value, "hi") === value
        ) {
          missingTranslations.push(location);
        }
        return;
      }

      if (Array.isArray(value)) {
        value.forEach((item, index) => inspect(item, key, `${location}[${index}]`));
        return;
      }

      if (value && typeof value === "object") {
        Object.entries(value).forEach(([property, item]) =>
          inspect(item, property, `${location}.${property}`),
        );
      }
    };

    innerPages.forEach((page) => inspect(page, "", page.title));

    assert.deepEqual(missingTranslations, []);
  });

  it("localizes nested page data while preserving technical values", () => {
    const pageData = {
      title: "Approved Item List",
      path: "/citizen/approved-item-list",
      externalLink: {
        label: "Visit MP Online",
        href: "https://www.mponline.gov.in/",
      },
      documents: [
        {
          id: "GST-01",
          title: "GST guideline",
          category: "GST and TDS guidance",
          updated: "Last updated",
          url: "https://example.gov.in/document.pdf",
        },
      ],
      sections: [
        {
          id: "section-1",
          title: "Cement and Construction Materials",
        },
      ],
    };

    assert.deepEqual(translatePageData(pageData, "hi"), {
      title: "स्वीकृत सामग्री सूची",
      path: "/citizen/approved-item-list",
      externalLink: {
        label: "एमपी ऑनलाइन देखें",
        href: "https://www.mponline.gov.in/",
      },
      documents: [
        {
          id: "GST-01",
          title: "GST दिशानिर्देश",
          category: "GST और TDS दिशानिर्देश",
          updated: "अंतिम अपडेट",
          url: "https://example.gov.in/document.pdf",
        },
      ],
      sections: [
        {
          id: "section-1",
          title: "सीमेंट और निर्माण सामग्री",
        },
      ],
    });
    assert.deepEqual(translatePageData(pageData, "en"), pageData);
  });

  it("uses the right translation direction for shared site labels", () => {
    assert.equal(
      translate('हम मकान नहीं, "घर" बनाते हैं', "hi"),
      'हम मकान नहीं, "घर" बनाते हैं',
    );
    assert.equal(
      translate('हम मकान नहीं, "घर" बनाते हैं', "en"),
      'हम मकान नहीं, "घर" बनाते हैं',
    );
    assert.equal(translate("NEW", "hi"), "नया");
    assert.equal(translate("E-Tender", "hi"), "ई-टेंडर");
  });

  it("translates shared inner-page controls and accessibility labels", () => {
    const labels = [
      "Breadcrumb",
      "Search this list",
      "Tender notices",
      "Last updated",
      "Verified documents are not available in this build.",
      "View map",
      "Secure staff access",
      "Vision and Mission",
      "Madhya Pradesh Heritage and Tourism",
    ];

    for (const label of labels) {
      assert.notEqual(translate(label, "hi"), label, `Missing Hindi label: ${label}`);
    }
  });
});

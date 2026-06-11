import { expect, test } from "@playwright/test";
import { featureCards, getTopMatchedProduct, milestones, products } from "../../src/giftData";

test.describe("gift data", () => {
  test("defines complete recommendation cards", () => {
    expect(products).toHaveLength(3);

    for (const product of products) {
      expect(product.title).toBeTruthy();
      expect(product.summary.length).toBeGreaterThan(15);
      expect(product.tags.length).toBeGreaterThanOrEqual(3);
      expect(product.price).toMatch(/^¥\d+$/);
      expect(product.match).toMatch(/^\d+%$/);
    }
  });

  test("keeps the highest matched product first for the detail journey", () => {
    const topProduct = getTopMatchedProduct();

    expect(topProduct.title).toBe("云朵感官积木套装");
    expect(topProduct.match).toBe("98%");
  });

  test("contains enough guidance content for the finder and detail pages", () => {
    expect(featureCards.map((card) => card.title)).toEqual(["安全优先", "按阶段匹配", "少一点负担"]);
    expect(milestones).toHaveLength(4);
  });
});

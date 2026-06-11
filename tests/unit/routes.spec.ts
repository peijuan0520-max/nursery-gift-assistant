import { expect, test } from "@playwright/test";
import { defaultRoute, getRouteFromSearch, isRoute, navItems } from "../../src/routes";

test.describe("route helpers", () => {
  test("recognizes supported app routes", () => {
    expect(navItems.map((item) => item.route)).toEqual(["finder", "recommendations", "detail", "dashboard"]);
    expect(isRoute("dashboard")).toBe(true);
    expect(isRoute("unknown")).toBe(false);
  });

  test("reads valid page query values", () => {
    expect(getRouteFromSearch("?page=recommendations")).toBe("recommendations");
    expect(getRouteFromSearch("?page=detail&source=test")).toBe("detail");
  });

  test("falls back to the finder route when the query is missing or invalid", () => {
    expect(defaultRoute).toBe("finder");
    expect(getRouteFromSearch("")).toBe(defaultRoute);
    expect(getRouteFromSearch("?page=missing")).toBe(defaultRoute);
  });
});

export type Route = "finder" | "recommendations" | "detail" | "dashboard";

export const defaultRoute: Route = "finder";

export const navItems: Array<{ route: Route; label: string }> = [
  { route: "finder", label: "礼品查找器" },
  { route: "recommendations", label: "智能推荐" },
  { route: "detail", label: "礼品解析" },
  { route: "dashboard", label: "家长助手" }
];

export function isRoute(value: string | null): value is Route {
  return value === "finder" || value === "recommendations" || value === "detail" || value === "dashboard";
}

export function getRouteFromSearch(search: string): Route {
  const route = new URLSearchParams(search).get("page");
  return isRoute(route) ? route : defaultRoute;
}

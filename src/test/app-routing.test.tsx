import { rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { getRouter } from "@/router";

// Check the public route path without mounting the app in jsdom.
describe("App routing", () => {
  it("matches the portfolio route under its GitHub Pages base path", () => {
    const router = getRouter();

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(router.buildLocation({ to: "/" }).href).toBe("/el-monayer-portfolio/");
  });
});

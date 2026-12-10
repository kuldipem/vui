// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu";

describe(NavigationMenu, () => {
  afterEach(() => {
    cleanup();
  });

  it("renders NavigationMenuTrigger with Material chevron and opens NavigationMenuContent on click", () => {
    render(
      <NavigationMenu viewport={false}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Services</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/services">All services</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );

    const trigger = screen.getByRole("button", { name: /Services/iu });
    expect(trigger.querySelector("svg")).not.toBeNull();
    expect(screen.queryByRole("link", { name: "All services" })).toBeNull();

    fireEvent.click(trigger);
    expect(screen.getByRole("link", { name: "All services" })).toBeTruthy();
  });
});

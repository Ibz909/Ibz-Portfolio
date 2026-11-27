import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DockBar } from "./DockBar";
import { DockBrand } from "./DockBrand";

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  window.dispatchEvent(new Event("scroll"));
}

async function scrollAndWait(y: number) {
  await act(async () => {
    scrollTo(y);
    await new Promise((resolve) => requestAnimationFrame(resolve));
  });
}

describe("DockBar", () => {
  afterEach(() => scrollTo(0));

  it("goes compact on scroll, returns at the top, and keeps the link's name", async () => {
    const { container } = render(
      <DockBar>
        <DockBrand name="Ada Lovelace" />
      </DockBar>,
    );
    const bar = container.firstElementChild;
    const link = screen.getByRole("link", { name: /Ada Lovelace/ });
    expect(bar).toHaveAttribute("data-collapsed", "false");

    await scrollAndWait(400);
    expect(bar).toHaveAttribute("data-collapsed", "true");
    expect(screen.getByRole("link", { name: /Ada Lovelace/ })).toBe(link);

    await scrollAndWait(0);
    expect(bar).toHaveAttribute("data-collapsed", "false");
  });
});

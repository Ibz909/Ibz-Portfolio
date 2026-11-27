import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DockBrand } from "./DockBrand";

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  window.dispatchEvent(new Event("scroll"));
}

describe("DockBrand", () => {
  afterEach(() => scrollTo(0));

  it("folds the name away on scroll and keeps the link's name", async () => {
    render(<DockBrand name="Ada Lovelace" />);
    const link = screen.getByRole("link", { name: /Ada Lovelace/ });
    expect(link).toHaveAttribute("data-collapsed", "false");

    await act(async () => {
      scrollTo(400);
      await new Promise((resolve) => requestAnimationFrame(resolve));
    });
    expect(link).toHaveAttribute("data-collapsed", "true");
    expect(screen.getByRole("link", { name: /Ada Lovelace/ })).toBe(link);

    await act(async () => {
      scrollTo(0);
      await new Promise((resolve) => requestAnimationFrame(resolve));
    });
    expect(link).toHaveAttribute("data-collapsed", "false");
  });
});

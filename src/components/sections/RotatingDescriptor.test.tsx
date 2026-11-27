import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RotatingDescriptor } from "./RotatingDescriptor";

const items = ["One", "Two", "Three"];

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: reduce,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

describe("RotatingDescriptor", () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("gives screen readers the full list once", () => {
    mockReducedMotion(false);
    render(<RotatingDescriptor items={items} />);
    expect(screen.getByText("One, Two, Three")).toBeInTheDocument();
  });

  it("can be paused and resumed", async () => {
    mockReducedMotion(false);
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<RotatingDescriptor items={items} />);
    await user.click(screen.getByRole("button", { name: /pause/i }));
    expect(screen.getByRole("button", { name: /resume/i })).toBeInTheDocument();
  });

  it("does not rotate or show a pause control with reduced motion", () => {
    mockReducedMotion(true);
    render(<RotatingDescriptor items={items} />);
    act(() => vi.advanceTimersByTime(10_000));
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it } from "vitest";
import type { ProjectScreenshot } from "@/types/content";
import { Gallery } from "./Gallery";

const shot = (n: number): ProjectScreenshot => ({
  src: `/shot-${n}.jpg`,
  alt: `Alt ${n}`,
  width: 800,
  height: 500,
  caption: `Caption ${n}`,
});

beforeAll(() => {
  // jsdom doesn't implement modal dialogs. Browsers move focus to the
  // first focusable element inside, which this mimics.
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute("open", "");
    this.querySelector("button")?.focus();
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute("open");
  };
});

describe("Gallery", () => {
  it("opens a screenshot and moves between them with the arrow keys", async () => {
    const user = userEvent.setup();
    render(<Gallery title="Demo" screenshots={[shot(1), shot(2), shot(3)]} />);

    await user.click(
      screen.getByRole("button", { name: "View larger: Caption 2" }),
    );
    const dialog = screen.getByRole("dialog", { name: "Demo screenshots" });
    expect(dialog).toHaveAttribute("open");
    expect(
      screen.getByText("Screenshot 2 of 3: Caption 2"),
    ).toBeInTheDocument();

    await user.keyboard("{ArrowRight}");
    expect(
      screen.getByText("Screenshot 3 of 3: Caption 3"),
    ).toBeInTheDocument();
    await user.keyboard("{ArrowRight}");
    expect(
      screen.getByText("Screenshot 1 of 3: Caption 1"),
    ).toBeInTheDocument();
    await user.keyboard("{ArrowLeft}");
    expect(
      screen.getByText("Screenshot 3 of 3: Caption 3"),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(dialog).not.toHaveAttribute("open");
  });

  it("captions every thumbnail", () => {
    const { container } = render(
      <Gallery title="Demo" screenshots={[shot(1)]} />,
    );
    expect(container.querySelector("figcaption")).toHaveTextContent(
      "Caption 1",
    );
  });
});

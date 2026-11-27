import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OverlayProvider } from "@/providers/OverlayProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { Overlays } from "./Overlays";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

function setup() {
  vi.spyOn(console, "info").mockImplementation(() => {});
  const user = userEvent.setup();
  render(
    <ThemeProvider>
      <OverlayProvider>
        <input aria-label="Some field" />
        <Overlays />
      </OverlayProvider>
    </ThemeProvider>,
  );
  return user;
}

describe("Overlays", () => {
  beforeEach(() => push.mockReset());

  it("opens the palette with Ctrl K and navigates from it", async () => {
    const user = setup();
    await user.keyboard("{Control>}k{/Control}");
    const palette = await screen.findByRole("dialog", {
      name: "Command palette",
    });
    expect(palette).toBeInTheDocument();
    await user.keyboard("Contact");
    await user.keyboard("{Enter}");
    expect(push).toHaveBeenCalledWith("/#contact");
  });

  it("doesn't hijack the shortcut inside a text field", async () => {
    const user = setup();
    await user.click(screen.getByRole("textbox", { name: "Some field" }));
    await user.keyboard("{Control>}k{/Control}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("runs terminal commands typed from the palette's terminal action", async () => {
    const user = setup();
    await user.keyboard("{Control>}k{/Control}");
    await screen.findByRole("dialog", { name: "Command palette" });
    await user.keyboard("terminal{Enter}");
    await screen.findByRole("dialog", { name: "Terminal" });

    const input = screen.getByRole("textbox", { name: "Command" });
    await user.type(input, "whoami{Enter}");
    const log = screen.getByRole("log", { name: "Terminal output" });
    expect(log).toHaveTextContent("visitor@ibz909:~$ whoami");
    expect(log).toHaveTextContent(/portfolio of Ibrahim Murtaza/);

    await user.type(input, "{ArrowUp}");
    expect(input).toHaveValue("whoami");

    await user.clear(input);
    await user.type(input, "clear{Enter}");
    await waitFor(() => expect(log).toHaveTextContent(""));
  });
});

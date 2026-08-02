import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TopBar from "./TopBar";
import { AppProvider } from "../context/AppContext";

function renderTopBar() {
  return render(
    <AppProvider>
      <TopBar />
    </AppProvider>
  );
}

describe("TopBar", () => {
  it("shows an empty avatar placeholder when no name has been set", () => {
    renderTopBar();
    const avatar = screen.getByRole("button", { name: /set your name/i });
    expect(avatar).toBeInTheDocument();
    expect(avatar.textContent).toBe("");
  });

  it("lets the user set their own name, then shows its initial", async () => {
    const user = userEvent.setup();
    renderTopBar();

    await user.click(screen.getByRole("button", { name: /set your name/i }));
    const input = screen.getByLabelText(/your name/i);
    await user.type(input, "Ethan");
    await user.keyboard("{Enter}");

    const avatar = screen.getByRole("button", { name: /signed in as ethan/i });
    expect(avatar).toHaveTextContent("E");
  });
});

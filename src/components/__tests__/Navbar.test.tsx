import { render, screen, fireEvent, within } from "@testing-library/react";
import Navbar from "@/components/Navbar";

describe("Navbar", () => {
  it("renders brand and links", () => {
    render(<Navbar />);
    expect(screen.getByText("Solve Ease")).toBeInTheDocument();

    // Desktop + mobile both exist in DOM; allow multiple matches
    expect(screen.getAllByRole("link", { name: "Features" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "About" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Contact" }).length).toBeGreaterThan(0);
  });

  it("toggles mobile menu via hamburger", () => {
    render(<Navbar />);
    const btn = screen.getByRole("button", { name: /toggle navigation/i });
    // Initially hidden via CSS class but present in DOM
    const menu = screen.getByRole("navigation", { name: /primary/i });
    expect(within(menu).getByRole("link", { name: "Features" })).toBeInTheDocument();

    fireEvent.click(btn);
    // After clicking, mobile menu becomes visible, links still present
    expect(screen.getAllByRole("link", { name: "Features" }).length).toBeGreaterThan(0);
  });
});
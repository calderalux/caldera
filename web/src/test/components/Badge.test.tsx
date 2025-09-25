import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Badge } from "@/components/ui/badge";

describe("Badge", () => {
  it("renders with default props", () => {
    render(<Badge>Test Badge</Badge>);
    
    const badge = screen.getByText("Test Badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass("bg-primary");
  });

  it("renders with accent variant", () => {
    render(<Badge variant="accent">Accent Badge</Badge>);
    
    const badge = screen.getByText("Accent Badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass("bg-accent");
  });

  it("renders with outline variant", () => {
    render(<Badge variant="outline">Outline Badge</Badge>);
    
    const badge = screen.getByText("Outline Badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass("border-primary");
  });
});


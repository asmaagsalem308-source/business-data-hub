import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

function expectVisible(text: string) {
  expect(screen.getAllByText(text).length).toBeGreaterThan(0);
}

describe("Landing page", () => {
  it("shows the contact number and the data fields a record contains", () => {
    render(<Index />);

    // The contact number the owner gave must be visible in the page.
    expectVisible("0100 123 4567");

    ["اسم الشركة", "العنوان", "رقم الهاتف", "البريد الإلكتروني", "روابط السوشيال"].forEach(
      expectVisible,
    );
  });

  it("lists the three packages with their record counts", () => {
    render(<Index />);

    ["500 سجل", "2,000 سجل", "10,000 سجل"].forEach(expectVisible);
  });
});

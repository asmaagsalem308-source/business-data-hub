import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

function expectVisible(text: string) {
  expect(screen.getAllByText(text).length).toBeGreaterThan(0);
}

describe("Landing page", () => {
  it("shows the Telegram contact, demo email and the data fields a record contains", () => {
    render(<Index />);

    expectVisible("@DataPro_Leads");
    expectVisible("sales@datapro-eg.com");

    ["اسم الشركة", "العنوان", "رقم الهاتف", "البريد الإلكتروني", "روابط السوشيال"].forEach(
      expectVisible,
    );
  });

  it("lists the three packages with their record counts", () => {
    render(<Index />);

    ["500 سجل", "2,000 سجل", "10,000 سجل"].forEach(expectVisible);
  });
});

import { describe, expect, it } from "vitest";
import { formatPrice, listings } from "@/lib/listings";

describe("Listing helpers", () => {
  it("formats GBP prices cleanly", () => {
    expect(formatPrice(1850)).toBe("£1,850");
    expect(formatPrice(240)).toBe("£240");
  });

  it("includes 8 curated sports memorabilia products", () => {
    expect(listings).toHaveLength(8);
  });
});

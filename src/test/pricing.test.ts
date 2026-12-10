import { describe, expect, it } from "vitest";
import { calcTotals } from "@/lib/pricing";

describe("checkout totals", () => {
  it("JESIKA10 gives 10% off the subtotal", () => {
    expect(calcTotals(250000, "ambil", "jesika10").total).toBe(225000);
  });
  it("adds courier costs: instan 25.000, reguler 15.000, ambil 0", () => {
    expect(calcTotals(100000, "instan", "").total).toBe(125000);
    expect(calcTotals(100000, "reguler", "").total).toBe(115000);
    expect(calcTotals(100000, "ambil", "").total).toBe(100000);
  });
  it("unknown promo code gives no discount", () => {
    expect(calcTotals(100000, "ambil", "SALAH").discount).toBe(0);
  });
});

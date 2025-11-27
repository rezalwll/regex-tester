import { createRegExp, findMatches, normalizeFlags } from "@/lib/regex";

describe("regex helpers", () => {
  it("normalizes duplicate and unsupported flags", () => {
    expect(normalizeFlags("ggiim")).toBe("gim");
    expect(normalizeFlags("uux")).toBe("u");
  });

  it("creates RegExp with safe error handling", () => {
    const ok = createRegExp("\\d+", "gim");
    expect(ok.regex).toBeInstanceOf(RegExp);
    expect(ok.appliedFlags).toBe("gim");

    const bad = createRegExp("\\d+(", "g");
    expect(bad.regex).toBeUndefined();
    expect(bad.error).toBeDefined();
  });

  it("finds matches and returns indices and groups", () => {
    const text = "Item A-12 and B-34";
    const result = findMatches("([A-Z])-([0-9]+)", "g", text);
    expect(result.matches).toHaveLength(2);
    expect(result.matches[0]).toMatchObject({
      text: "A-12",
      start: 5,
      end: 9,
      groups: ["A", "12"],
    });
    expect(result.matches[1].groups[0]).toBe("B");
  });
});

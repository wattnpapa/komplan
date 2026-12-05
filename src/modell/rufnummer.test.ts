import { describe, expect, it } from "vitest";
import { formatiereRufnummer } from "./rufnummer";

describe("formatiereRufnummer", () => {
  it.each([
    ["+49 228 763 75 03 0", "+49 228 76375030"],
    ["+4922876375030", "+49 228 76375030"],
    ["0049 228 76375030", "+49 228 76375030"],
    ["0228/763 75 03-0", "0228 7637503-0"],
    ["022876375030", "0228 76375030"],
    ["(030) 12 34 56 78", "030 12345678"],
    ["030 1234-5678", "030 1234-5678"],
    ["0171 234 567 8", "0171 2345678"],
    ["+43 1 234 56 78", "+43 1 2345678"],
    ["  089 1234567 ", "089 1234567"],
  ])("%s → %s", (ein, aus) => {
    expect(formatiereRufnummer(ein)).toBe(aus);
  });

  it.each(["", "112", "19222", "0999 123-0", "NSt 21", "über Leitstelle", "030 12345678 ext. 12"])("lässt %j unverändert", (ein) => {
    expect(formatiereRufnummer(ein)).toBe(ein);
  });

  it("ist stabil bei wiederholtem Aufruf", () => {
    const einmal = formatiereRufnummer("0228/763 75 03-0");
    expect(formatiereRufnummer(einmal)).toBe(einmal);
  });
});

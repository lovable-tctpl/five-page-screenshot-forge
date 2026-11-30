import { describe, expect, it } from "vitest";
import { contactHref, resolveTheme, site } from "@/lib/site";
describe("Theme preferences", () => {
  it("defaults to light without a dark browser preference", () =>
    expect(resolveTheme(null, false)).toBe("light"));
  it("follows a dark browser preference on the first visit", () =>
    expect(resolveTheme(null, true)).toBe("dark"));
  it("honors explicit light preference over system dark", () =>
    expect(resolveTheme("light", true)).toBe("light"));
  it("honors explicit dark preference over system light", () =>
    expect(resolveTheme("dark", false)).toBe("dark"));
});
describe("Static contact", () => {
  it("does not fabricate an email address", () => expect(site.contactEmail).toBe(""));
  it("never composes a send link without a destination", () =>
    expect(
      contactHref("", "A Reader", "reader@example.org", "An idea", "A thoughtful message"),
    ).toBeNull());
  it("encodes a mailto message with the configured destination", () => {
    const href = contactHref(
      "editor@example.org",
      "A Reader",
      "reader@example.org",
      "AI & society",
      "A thoughtful message",
    );
    expect(href).toBe(
      "mailto:editor@example.org?subject=AI%20%26%20society&body=A%20thoughtful%20message%0A%0AFrom%3A%20A%20Reader%0AEmail%3A%20reader%40example.org",
    );
  });
});

import { describe, expect, it } from "vitest";
import { contactHref, resolveTheme, site } from "@/lib/site";
import { shouldTrackHost } from "@/lib/analytics";
describe("Official social destinations", () => {
  it("uses the supplied LinkedIn company page", () =>
    expect(site.linkedinUrl).toBe("https://www.linkedin.com/company/ideafluence"));
  it("uses the supplied YouTube channel", () =>
    expect(site.youtubeUrl).toBe("https://www.youtube.com/@Ideafluence"));
  it("uses the supplied Instagram profile", () =>
    expect(site.instagramUrl).toBe("https://www.instagram.com/ideafluence2027/"));
});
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
  it("sends enquiries to the supplied contact destination", () =>
    expect(site.contactEmail).toBe("ideafluence@trilokcloud.in"));
  it("composes a mailto to the supplied contact destination", () =>
    expect(
      contactHref(
        site.contactEmail,
        "A Reader",
        "reader@example.org",
        "An idea",
        "A thoughtful message",
      ),
    ).toBe(
      "mailto:ideafluence@trilokcloud.in?subject=An%20idea&body=A%20thoughtful%20message%0A%0AFrom%3A%20A%20Reader%0AEmail%3A%20reader%40example.org",
    ));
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


describe("visitor tracking", () => {
  it("counts visits on the public website", () => {
    expect(shouldTrackHost("ideafluence.in")).toBe(true);
    expect(shouldTrackHost("www.ideafluence.in")).toBe(true);
  });
  it("never counts local runs or editing previews", () => {
    expect(shouldTrackHost("localhost")).toBe(false);
    expect(shouldTrackHost("127.0.0.1")).toBe(false);
    expect(shouldTrackHost("id-preview--5ec886d2.lovable.app")).toBe(false);
  });
  it("has a Google Analytics measurement ID for independent builds", () => {
    expect(site.analyticsMeasurementId).toMatch(/^G-[A-Z0-9]+$/);
  });
});

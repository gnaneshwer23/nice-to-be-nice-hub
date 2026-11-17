import { describe, expect, it } from "vitest";
import { newsletterSchema } from "@/lib/newsletter";
import { newsPosts } from "@/data/news";

describe("Newsletter signup", () => {
  it("requires a valid email address", () => {
    expect(newsletterSchema.safeParse({ email: "not-an-email", consent: true }).success).toBe(false);
  });

  it("requires explicit consent to supporter emails", () => {
    expect(newsletterSchema.safeParse({ email: "supporter@example.org", consent: false }).success).toBe(false);
  });

  it("normalises a valid supporter email and accepts consent", () => {
    const result = newsletterSchema.parse({ email: "  SUPPORTER@EXAMPLE.ORG  ", consent: true });
    expect(result).toEqual({ email: "supporter@example.org", consent: true });
  });
});

describe("News stories", () => {
  it("gives every project story a unique address", () => {
    const slugs = newsPosts.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("provides substantial content for every project story", () => {
    for (const post of newsPosts) {
      expect(post.sections.length).toBeGreaterThanOrEqual(2);
      expect(post.facts.length).toBeGreaterThanOrEqual(3);
    }
  });
});

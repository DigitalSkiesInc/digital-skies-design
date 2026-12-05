import { describe, it, expect } from "vitest";
import { contactSubmissionSchema, contactTopics } from "@/components/sections/Contact";

describe("contact request validation", () => {
  const validRequest = {
    name: "Sam Example",
    email: "sam@example.test",
    company: "",
    message: "We need a mobile app for our customers.",
  };

  it("accepts every project topic offered in the form", () => {
    for (const topic of contactTopics) {
      expect(contactSubmissionSchema.safeParse({ ...validRequest, topic }).success).toBe(true);
    }
  });

  it("does not accept a request without a project topic", () => {
    expect(contactSubmissionSchema.safeParse(validRequest).success).toBe(false);
  });

  it("rejects topic values outside the offered choices", () => {
    expect(contactSubmissionSchema.safeParse({ ...validRequest, topic: "Other" }).success).toBe(false);
  });
});

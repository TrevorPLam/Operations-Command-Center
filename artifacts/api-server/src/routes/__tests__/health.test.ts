import { describe, it, expect } from "vitest";
import healthRouter from "../health";

describe("Health Router", () => {
  it("should have health check route", () => {
    expect(healthRouter).toBeDefined();
  });
});

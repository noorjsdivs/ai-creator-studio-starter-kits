import { describe, expect, it } from "vitest";
import { isPrivateAddress, safeNextPath, webhookUrlProblem } from "@/lib/safe-url";

describe("safeNextPath", () => {
  it("keeps same-origin paths", () => {
    expect(safeNextPath("/dashboard")).toBe("/dashboard");
    expect(safeNextPath("/projects/abc?tab=script")).toBe("/projects/abc?tab=script");
  });

  it("rejects anything that leaves the site", () => {
    expect(safeNextPath("https://evil.example")).toBeNull();
    expect(safeNextPath("//evil.example")).toBeNull();
    expect(safeNextPath("/\\evil.example")).toBeNull();
    expect(safeNextPath("javascript:alert(1)")).toBeNull();
    expect(safeNextPath("/\tjavascript")).toBeNull();
    expect(safeNextPath("")).toBeNull();
    expect(safeNextPath(null)).toBeNull();
  });
});

describe("isPrivateAddress", () => {
  it("flags loopback, private, link-local, and metadata addresses", () => {
    for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "fd00::1", "fe80::1", "::ffff:127.0.0.1", "[::1]"]) {
      expect(isPrivateAddress(ip), ip).toBe(true);
    }
  });

  it("allows public addresses", () => {
    for (const ip of ["8.8.8.8", "172.32.0.1", "1.1.1.1", "2606:4700:4700::1111"]) {
      expect(isPrivateAddress(ip), ip).toBe(false);
    }
  });
});

describe("webhookUrlProblem", () => {
  it("accepts a public https URL", () => {
    expect(webhookUrlProblem("https://hooks.example.com/studio")).toBeNull();
  });

  it("blocks internal targets in production mode", () => {
    expect(webhookUrlProblem("http://hooks.example.com")).toMatch(/https/);
    expect(webhookUrlProblem("https://localhost:3000/hook")).toMatch(/public/);
    expect(webhookUrlProblem("https://169.254.169.254/latest/meta-data")).toMatch(/public/);
    expect(webhookUrlProblem("https://10.0.0.5/hook")).toMatch(/public/);
    expect(webhookUrlProblem("https://db.internal/hook")).toMatch(/public/);
    expect(webhookUrlProblem("https://user:pass@hooks.example.com")).toMatch(/password/);
    expect(webhookUrlProblem("file:///etc/passwd")).toMatch(/https/);
    expect(webhookUrlProblem("not a url")).toMatch(/full URL/);
  });

  it("allows a local receiver while developing", () => {
    expect(webhookUrlProblem("http://localhost:4000/hook", { allowLocal: true })).toBeNull();
    expect(webhookUrlProblem("ftp://localhost/hook", { allowLocal: true })).toMatch(/https/);
  });
});

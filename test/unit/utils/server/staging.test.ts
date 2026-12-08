import { readStagingInfo } from "@src/utils/server/staging";
import { afterEach, describe, expect, it, vi } from "vitest";

const vectorTitle = "VmVyZ2Vtw6VsOiA8Yj7DpsO4w6U8L2I-ICYgInRlc3Qi";
const prUrl =
  "https://github.com/navikt/tms-utbetalingsoversikt-frontend/pull/310";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("readStagingInfo", () => {
  it("returns null without STAGING_SLOT", () => {
    expect(readStagingInfo({})).toBeNull();
    expect(
      readStagingInfo({ STAGING_SLOT: "false", STAGING_PR: "310" }),
    ).toBeNull();
  });

  it("returns the PR on test", () => {
    expect(
      readStagingInfo({
        STAGING_SLOT: "true",
        STAGING_PR: "310",
        STAGING_TITLE: vectorTitle,
        STAGING_PR_URL: prUrl,
        STAGING_BUILT_AT: "2026-12-08T10:00:00Z",
      }),
    ).toEqual({
      kind: "pr",
      number: "310",
      title: 'Vergemål: <b>æøå</b> & "test"',
      prUrl,
      builtAt: "2026-12-08T10:00:00Z",
    });
  });

  it("returns idle when STAGING_PR is empty", () => {
    expect(
      readStagingInfo({
        STAGING_SLOT: "true",
        STAGING_PR: "",
        STAGING_BUILT_AT: "2026-12-08T10:00:00Z",
      }),
    ).toEqual({ kind: "idle", builtAt: "2026-12-08T10:00:00Z" });
  });

  it("returns idle when STAGING_PR is missing", () => {
    expect(readStagingInfo({ STAGING_SLOT: "true" })).toEqual({
      kind: "idle",
      builtAt: "",
    });
  });

  it("shows (ukjent tittel) for a title that does not decode", () => {
    const base = {
      STAGING_SLOT: "true",
      STAGING_PR: "310",
      STAGING_PR_URL: prUrl,
      STAGING_BUILT_AT: "2026-12-08T10:00:00Z",
    };

    for (const title of ["", "VmVyZ2U=", "Vm Vy Z2U", "A", "VmVyZ", "_w"]) {
      expect(readStagingInfo({ ...base, STAGING_TITLE: title })).toMatchObject({
        title: "(ukjent tittel)",
      });
    }
    expect(readStagingInfo(base)).toMatchObject({ title: "(ukjent tittel)" });
  });

  it("reads process.env by default", () => {
    vi.stubEnv("STAGING_SLOT", "true");
    vi.stubEnv("STAGING_PR", "");
    vi.stubEnv("STAGING_BUILT_AT", "2026-12-08T10:00:00Z");

    expect(readStagingInfo()).toEqual({
      kind: "idle",
      builtAt: "2026-12-08T10:00:00Z",
    });
  });
});

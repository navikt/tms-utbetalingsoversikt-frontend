import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

declare const jsdom: { reconfigure: (settings: { url: string }) => void };

let defaultUrl: string;

beforeAll(() => {
  defaultUrl = window.location.href;
});

afterEach(() => {
  jsdom.reconfigure({ url: defaultUrl });
});

const loadAt = async (url: string) => {
  jsdom.reconfigure({ url });
  vi.resetModules();
  return import("@src/utils/client/urls");
};

const stagingUrl =
  "https://min-side-staging.ansatt.dev.nav.no/utbetalingsoversikt";

describe("urls on staging", () => {
  it("uses the page's own host on the shared staging host", async () => {
    const urls = await loadAt(stagingUrl);
    const host = "https://min-side-staging.ansatt.dev.nav.no";

    expect(urls.getEnvironment()).toBe("staging");
    expect(urls.utbetalingerAPIUrl("?fom=20260101&tom=20260131")).toBe(
      `${host}/tms-utbetalingsoversikt-api/utbetalinger/alle?fom=20260101&tom=20260131`,
    );
    expect(urls.enkelUtbetalingAPIUrl("123")).toBe(
      `${host}/tms-utbetalingsoversikt-api/utbetalinger/123`,
    );
    expect(urls.baseUrl).toBe(`${host}/utbetalingsoversikt`);
    expect(urls.identNavnUrl).toBe(`${host}/utbetalingsoversikt/api/navn`);
    expect(urls.authAndRedirectUrl()).toBe(
      `${host}/tms-utbetalingsoversikt-api/login?redirect_uri=${host}/utbetalingsoversikt`,
    );
  });

  it("sends telemetry and other links to dev from staging", async () => {
    const urls = await loadAt(stagingUrl);

    expect(urls.telemetryUrl).toBe(
      "https://telemetry.ekstern.dev.nav.no/collect",
    );
    expect(urls.minSideUrl).toBe("https://www.ansatt.dev.nav.no/minside");
    expect(urls.satserUrl).toBe("https://www.ansatt.dev.nav.no/satser");
    expect(urls.utbetalingsdatoerUrl).toBe(
      "https://www.ansatt.dev.nav.no/utbetalingsdatoer",
    );
    expect(urls.endreKontonummerUrl).toBe(
      "https://www.intern.dev.nav.no/kontonummer",
    );
    expect(urls.endreSkattekortUrl).toBe(
      "https://www.ansatt.dev.nav.no/skattetrekk",
    );
    expect(urls.sosialhjelpUrl).toBe(
      "https://www.intern.dev.nav.no/sosialhjelp/innsyn/utbetaling",
    );
    expect(urls.årsoppgaverUrl).toBe(
      "https://intern.dev.nav.no/dokumentarkiv/tema/STO",
    );
    expect(urls.omUtbetalinger).toBe(
      "https://www.intern.dev.nav.no/utbetalinger",
    );
    expect(urls.legacyUrl).toBe(
      "https://www.intern.dev.nav.no/utbetalingsoversikt-gammel",
    );
    expect(urls.frivilligSkattetrekkUrl).toBe(
      "https://www.ansatt.dev.nav.no/utbetalinger/frivillig-skattetrekk/",
    );
  });

  it("treats an app specific ansatt host as staging", async () => {
    const host =
      "https://tms-utbetalingsoversikt-frontend-staging.ansatt.dev.nav.no";
    const urls = await loadAt(`${host}/utbetalingsoversikt`);

    expect(urls.getEnvironment()).toBe("staging");
    expect(urls.baseUrl).toBe(`${host}/utbetalingsoversikt`);
  });
});

describe("urls ignore hosts named in the query string", () => {
  it.each([
    [
      "https://www.intern.dev.nav.no/utbetalingsoversikt?x=https://www.nav.no/a",
      "development",
    ],
    [
      "http://localhost:4321/utbetalingsoversikt?retur=www.ansatt.dev.nav.no",
      "local",
    ],
    [
      "https://www.ansatt.dev.nav.no/utbetalingsoversikt?x=tjenester.nav.no",
      "ansatt",
    ],
    ["https://www.nav.no.evil.example/utbetalingsoversikt", "local"],
    ["https://tjenester.nav.no.evil.example/utbetalingsoversikt", "local"],
    ["https://www.intern.nav.no.evil.example/utbetalingsoversikt", "local"],
    [
      "http://localhost:4321/utbetalingsoversikt?x=www.intern.dev.nav.no",
      "local",
    ],
    ["http://localhost:4321/utbetalingsoversikt?x=www.intern.nav.no", "local"],
  ])("%s is %s", async (url, environment) => {
    const urls = await loadAt(url);

    expect(urls.getEnvironment()).toBe(environment);
  });
});

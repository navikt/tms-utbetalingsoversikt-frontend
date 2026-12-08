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

const production = {
  environment: "production",
  api: "https://person.nav.no/tms-utbetalingsoversikt-api/utbetalinger/alle",
  baseUrl: "https://www.nav.no/utbetalingsoversikt",
  identNavnUrl: "https://www.nav.no/utbetalingsoversikt/api/navn",
  telemetryUrl: "https://telemetry.nav.no/collect",
};

const rows = [
  { url: "https://www.nav.no/utbetalingsoversikt", ...production },
  { url: "https://tjenester.nav.no/utbetalingsoversikt", ...production },
  { url: "https://www.intern.nav.no/utbetalingsoversikt", ...production },
  {
    url: "https://www.intern.dev.nav.no/utbetalingsoversikt",
    environment: "development",
    api: "https://www.intern.dev.nav.no/tms-utbetalingsoversikt-api/utbetalinger/alle",
    baseUrl: "https://www.intern.dev.nav.no/utbetalingsoversikt",
    identNavnUrl: "https://www.intern.dev.nav.no/utbetalingsoversikt/api/navn",
    telemetryUrl: "https://telemetry.ekstern.dev.nav.no/collect",
  },
  {
    url: "https://www.ansatt.dev.nav.no/utbetalingsoversikt",
    environment: "ansatt",
    api: "https://www.ansatt.dev.nav.no/tms-utbetalingsoversikt-api/utbetalinger/alle",
    baseUrl: "https://www.ansatt.dev.nav.no/utbetalingsoversikt",
    identNavnUrl: "https://www.intern.dev.nav.no/utbetalingsoversikt/api/navn",
    telemetryUrl: "https://telemetry.ekstern.dev.nav.no/collect",
  },
  {
    url: "http://localhost:4321/utbetalingsoversikt",
    environment: "local",
    api: "http://localhost:4321/api/utbetalinger/alle",
    baseUrl: "http://localhost:4321/utbetalingsoversikt/",
    identNavnUrl: "http://localhost:4321/api/navn",
    telemetryUrl: "http://localhost:4321/collect",
  },
];

describe("urls outside staging", () => {
  it.each(rows)("keeps $url as it is", async (row) => {
    const urls = await loadAt(row.url);

    expect(urls.getEnvironment()).toBe(row.environment);
    expect(urls.utbetalingerAPIUrl("")).toBe(row.api);
    expect(urls.baseUrl).toBe(row.baseUrl);
    expect(urls.identNavnUrl).toBe(row.identNavnUrl);
    expect(urls.telemetryUrl).toBe(row.telemetryUrl);
  });

  it.each([
    "https://example.com/utbetalingsoversikt",
    "https://notansatt.dev.nav.no/utbetalingsoversikt",
    "https://x.ansatt.dev.nav.no.evil.example/utbetalingsoversikt",
  ])("treats %s as local", async (url) => {
    const urls = await loadAt(url);

    expect(urls.getEnvironment()).toBe("local");
  });

  it("is production when another host is named in the query", async () => {
    const urls = await loadAt(
      "https://www.nav.no/utbetalingsoversikt?x=www.intern.dev.nav.no",
    );

    expect(urls.getEnvironment()).toBe("production");
  });

  it("redirects to the page itself on localhost", async () => {
    const urls = await loadAt("http://localhost:4321/utbetalingsoversikt");

    expect(urls.authAndRedirectUrl()).toBe(
      "http://localhost:4321/utbetalingsoversikt/",
    );
  });

  it("logs in through the api and redirects back in production", async () => {
    const urls = await loadAt("https://www.nav.no/utbetalingsoversikt");

    expect(urls.authAndRedirectUrl()).toBe(
      "https://person.nav.no/tms-utbetalingsoversikt-api/login?redirect_uri=https://www.nav.no/utbetalingsoversikt",
    );
  });
});

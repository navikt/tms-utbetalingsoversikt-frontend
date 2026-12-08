const hostname = window.location.hostname;

export const getEnvironment = () => {
  if (
    hostname === "www.nav.no" ||
    hostname === "www.intern.nav.no" ||
    hostname === "tjenester.nav.no"
  ) {
    return "production";
  }

  if (hostname === "www.ansatt.dev.nav.no") {
    return "ansatt";
  }

  if (hostname === "www.intern.dev.nav.no") {
    return "development";
  }

  if (hostname.endsWith(".ansatt.dev.nav.no")) {
    return "staging";
  }

  return "local";
};

const BASE_URL = {
  local: "http://localhost:4321/utbetalingsoversikt/",
  ansatt: "https://www.ansatt.dev.nav.no/utbetalingsoversikt",
  development: "https://www.intern.dev.nav.no/utbetalingsoversikt",
  production: "https://www.nav.no/utbetalingsoversikt",
  staging: `${window.location.origin}/utbetalingsoversikt`,
};

const TELEMETRY_URL = {
  local: "http://localhost:4321/collect",
  development: "https://telemetry.ekstern.dev.nav.no/collect",
  ansatt: "https://telemetry.ekstern.dev.nav.no/collect",
  production: "https://telemetry.nav.no/collect",
  staging: "https://telemetry.ekstern.dev.nav.no/collect",
};

const MIN_SIDE_URL = {
  local: "http://localhost:4321/minside",
  ansatt: "https://www.ansatt.dev.nav.no/minside",
  development: "https://www.intern.dev.nav.no/minside",
  production: "https://www.nav.no/minside",
  staging: "https://www.ansatt.dev.nav.no/minside",
};

const UTBETALINGSOVERSIKT_API_URL = {
  local: "http://localhost:4321/api",
  ansatt: "https://www.ansatt.dev.nav.no/tms-utbetalingsoversikt-api",
  development: "https://www.intern.dev.nav.no/tms-utbetalingsoversikt-api",
  production: "https://person.nav.no/tms-utbetalingsoversikt-api",
  staging: `${window.location.origin}/tms-utbetalingsoversikt-api`,
};

const SATSERURL = {
  local: "http://localhost:4321/satser",
  ansatt: "https://www.ansatt.dev.nav.no/satser",
  development: "https://www.intern.dev.nav.no/satser",
  production: "https://www.nav.no/satser",
  staging: "https://www.ansatt.dev.nav.no/satser",
};

const UTBETALINGSDATOER_URL = {
  local: "http://localhost:4321/utbetalingsdatoer",
  ansatt: "https://www.ansatt.dev.nav.no/utbetalingsdatoer",
  development: "https://www.intern.dev.nav.no/utbetalingsdatoer",
  production: "https://www.nav.no/utbetalingsdatoer",
  staging: "https://www.ansatt.dev.nav.no/utbetalingsdatoer",
};

const ENDRE_KONTONUMMER_URL = {
  local: "http://localhost:4321/kontonummer",
  ansatt: "https://www.intern.dev.nav.no/kontonummer",
  development: "https://www.intern.dev.nav.no/kontonummer",
  production: "https://www.nav.no/kontonummer",
  staging: "https://www.intern.dev.nav.no/kontonummer",
};

const ENDRE_SKATTEKORT_URL = {
  local: "http://localhost:4321/skattekort",
  ansatt: "https://www.ansatt.dev.nav.no/skattetrekk",
  development: "https://www.intern.dev.nav.no/skattetrekk",
  production: "https://www.nav.no/skattetrekk",
  staging: "https://www.ansatt.dev.nav.no/skattetrekk",
};

const SOSIALHJELP_URL = {
  local: "https://www.nav.no/sosialhjelp/innsyn/utbetaling",
  ansatt: "https://www.intern.dev.nav.no/sosialhjelp/innsyn/utbetaling",
  development: "https://www.intern.dev.nav.no/sosialhjelp/innsyn/utbetaling",
  production: "https://www.nav.no/sosialhjelp/innsyn/utbetaling",
  staging: "https://www.intern.dev.nav.no/sosialhjelp/innsyn/utbetaling",
};

const ÅRSOPPGAVER_URL = {
  local: "https://www.nav.no/dokumentarkiv/tema/STO",
  ansatt: "https://intern.dev.nav.no/dokumentarkiv/tema/STO",
  development: "https://intern.dev.nav.no/dokumentarkiv/tema/STO",
  production: "https://www.nav.no/dokumentarkiv/tema/STO",
  staging: "https://intern.dev.nav.no/dokumentarkiv/tema/STO",
};

const OM_UTBETALINGER_URL = {
  local: "http://localhost:4321/om-utbetalinger",
  ansatt: "https://www.intern.dev.nav.no/utbetalinger",
  development: "https://www.intern.dev.nav.no/utbetalinger",
  production: "https://www.nav.no/utbetalinger",
  staging: "https://www.intern.dev.nav.no/utbetalinger",
};

const LEGACY_URL = {
  local: "http://localhost:4321/utbetalingsoversikt",
  ansatt: "https://www.intern.dev.nav.no/utbetalingsoversikt-gammel",
  development: "https://www.intern.dev.nav.no/utbetalingsoversikt-gammel",
  production: "https://www.nav.no/utbetalingsoversikt-gammel",
  staging: "https://www.intern.dev.nav.no/utbetalingsoversikt-gammel",
};

const IDENT_NAVN_URL = {
  local: "http://localhost:4321/api/navn",
  ansatt: "https://www.intern.dev.nav.no/utbetalingsoversikt/api/navn",
  development: "https://www.intern.dev.nav.no/utbetalingsoversikt/api/navn",
  production: "https://www.nav.no/utbetalingsoversikt/api/navn",
  staging: `${window.location.origin}/utbetalingsoversikt/api/navn`,
};

const FRIVILLIG_SKATTETREKK_URL = {
  local: "http://localhost:4321/utbetalinger/frivillig-skattetrekk",
  ansatt: "https://www.ansatt.dev.nav.no/utbetalinger/frivillig-skattetrekk/",
  development:
    "https://www.intern.dev.nav.no/utbetalinger/frivillig-skattetrekk/",
  production: "https://www.nav.no/utbetalinger/frivillig-skattetrekk/",
  staging: "https://www.ansatt.dev.nav.no/utbetalinger/frivillig-skattetrekk/",
};

export const utbetalingerAPIUrl = (period: string) =>
  `${UTBETALINGSOVERSIKT_API_URL[getEnvironment()]}/utbetalinger/alle${period}`;

export const enkelUtbetalingAPIUrl = (id: string) =>
  `${UTBETALINGSOVERSIKT_API_URL[getEnvironment()]}/utbetalinger/${id}`;

export const baseUrl = `${BASE_URL[getEnvironment()]}`;
export const loginUrl = `${UTBETALINGSOVERSIKT_API_URL[getEnvironment()]}/login`;
export const authenticationUrl = `${loginUrl}/status`;
export const satserUrl = SATSERURL[getEnvironment()];
export const utbetalingsdatoerUrl = UTBETALINGSDATOER_URL[getEnvironment()];
export const endreKontonummerUrl = ENDRE_KONTONUMMER_URL[getEnvironment()];
export const endreSkattekortUrl = ENDRE_SKATTEKORT_URL[getEnvironment()];
export const sosialhjelpUrl = SOSIALHJELP_URL[getEnvironment()];
export const årsoppgaverUrl = ÅRSOPPGAVER_URL[getEnvironment()];
export const minSideUrl = MIN_SIDE_URL[getEnvironment()];
export const omUtbetalinger = OM_UTBETALINGER_URL[getEnvironment()];
export const legacyUrl = LEGACY_URL[getEnvironment()];
export const identNavnUrl = IDENT_NAVN_URL[getEnvironment()];
export const telemetryUrl = TELEMETRY_URL[getEnvironment()];
export const frivilligSkattetrekkUrl =
  FRIVILLIG_SKATTETREKK_URL[getEnvironment()];

export const authAndRedirectUrl = () => {
  return getEnvironment() === "local"
    ? baseUrl
    : `${loginUrl}?redirect_uri=${baseUrl}`;
};

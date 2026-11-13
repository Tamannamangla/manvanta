// Private enquiry server (web-manvanta-enquiry-api). It adds the confidential supplier to the
// owner's email; the website itself never holds supplier names.
const PREVIEW_URL = "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-enquiry-api.rork.live";
const PUBLISHED_URL = "https://manvanta-enquiry-api.rork.app";

// Read in the browser only: build-time rendering has no `location`, so it gets the published address.
// On a local machine only, localStorage "mv-api" can point at a locally running server (for testing).
const local =
  typeof location !== "undefined" && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    ? (() => {
        try {
          return localStorage.getItem("mv-api") || "";
        } catch {
          return "";
        }
      })()
    : "";

export const BACKEND_URL =
  local || (typeof location !== "undefined" && location.hostname.endsWith(".rork.live") ? PREVIEW_URL : PUBLISHED_URL);

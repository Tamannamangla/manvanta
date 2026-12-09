// Private enquiry & admin server (web-manvanta-enquiry-api). It adds the confidential supplier to
// the owner's email; the website itself never holds supplier names.
const DEFAULT_API_URL = "https://api.manvantaessentials.com";
const CONFIGURED_API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.trim().replace(/\/+$/, "") || "";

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

export const BACKEND_URL = local || CONFIGURED_API_URL || DEFAULT_API_URL;

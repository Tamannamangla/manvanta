// Private enquiry server (web-manvanta-enquiry-api). It adds the confidential supplier to the
// owner's email; the website itself never holds supplier names.
const PREVIEW_URL = "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-enquiry-api.rork.live";
const PUBLISHED_URL = "https://manvanta-enquiry-api.rork.app";

// Read in the browser only: build-time rendering has no `location`, so it gets the published address.
export const BACKEND_URL =
  typeof location !== "undefined" && location.hostname.endsWith(".rork.live") ? PREVIEW_URL : PUBLISHED_URL;

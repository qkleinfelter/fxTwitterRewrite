// Shared by the content script and the popup.
const DEFAULT_DOMAIN = "fixupx.com";

async function getDomain() {
  const { domain } = await browser.storage.local.get({
    domain: DEFAULT_DOMAIN,
  });
  return domain;
}

function saveDomain(domain) {
  return browser.storage.local.set({ domain });
}

// Accepts "fixvx.com" or a pasted URL such as "https://fixvx.com/", and returns
// just the domain, or null if the input isn't a usable domain.
function parseDomain(input) {
  const trimmed = input.trim();
  const url = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const { host, hostname } = new URL(url);
    return /^([a-z0-9-]+\.)+[a-z0-9-]+$/.test(hostname) ? host : null;
  } catch {
    return null;
  }
}

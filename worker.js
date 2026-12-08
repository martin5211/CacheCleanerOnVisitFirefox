// Firefox suspends background event pages when idle, so state must not be
// cached across events: read the domain list from storage on each visit.
async function getDomains() {
  const data = await browser.storage.sync.get({ domains: [] });
  return data.domains || [];
}

browser.webNavigation.onCompleted.addListener(async (details) => {
  if (details.frameId !== 0) return;

  let url;
  try {
    url = new URL(details.url);
    if (!url.protocol.startsWith('http')) return;
  } catch {
    return;
  }

  const domains = await getDomains();
  const hostname = url.hostname;
  const matched = domains.find(d => hostname === d || hostname.endsWith('.' + d));
  if (!matched) return;

  console.log(`[CacheCleanerOnVisit] Match found. Tracked domains: ${domains.length}`);
  clearDomain(matched, hostname);
});

async function clearDomain(domain, visitedHostname) {
  try {
    const cookies = await browser.cookies.getAll({ domain });
    console.log(`[CacheCleanerOnVisit] Cookies found: ${cookies.length}`);

    // Collect every host whose data should be cleared (no protocol).
    const hosts = new Set();
    let cookiesRemoved = 0;
    for (const cookie of cookies) {
      const host = cookie.domain.replace(/^\./, '');
      hosts.add(host);
      const cookieUrl = `http${cookie.secure ? 's' : ''}://${host}${cookie.path}`;
      await browser.cookies.remove({ url: cookieUrl, name: cookie.name });
      cookiesRemoved++;
    }

    // Also cover the visited host, the base domain and www.
    hosts.add(visitedHostname);
    hosts.add(domain);
    hosts.add(`www.${domain}`);

    // Firefox's browsingData API has no per-origin option (it would be
    // ignored and clear ALL sites' data), so scope removal by hostname.
    await browser.browsingData.remove(
      { hostnames: [...hosts] },
      { localStorage: true }
    );
    console.log(`[CacheCleanerOnVisit] Done — cookies removed: ${cookiesRemoved}, hosts cleared: ${hosts.size} ✓`);
  } catch (err) {
    console.error(`[CacheCleanerOnVisit] Failed — ${err.message}`);
  }
}
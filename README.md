# Cache Cleaner On Visit

A Firefox extension that clears cached content on websites like cookies and localStorage for specific domains after each visit. You configure a list of domains in Manage Extensions, three-dot button, then selecting Options, and every time you visit a page on one of them, the extension wipes its data so your next visit starts clean.

Subdomains are included automatically — adding `example.com` covers `www.example.com`, `api.example.com`, and so on.

The domain list syncs across devices through your Firefox account.

![Screenshot](screenshot.png)

## Install in Firefox

For local testing, open `about:addons` → ⚙ → "Load Temporary Add-on…" and pick `manifest.json`. Note that temporary add-ons are removed when Firefox restarts. For a permanent install the extension must be signed on [addons.mozilla.org](https://addons.mozilla.org).

## Usage

Right-click the extension icon and select "Options" to manage your domain list. Add a domain, and it takes effect on the next visit. That's it.

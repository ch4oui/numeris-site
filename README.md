# Numeris legal and support site

Static GitHub Pages site for Numeris privacy, terms, and support links.

GitHub Pages logs and stores visitor IP addresses for security purposes. The privacy page links GitHub's privacy statement.

The support address is assembled in `support-contact.js` after a visitor activates the reveal button. This reduces exposure to basic address-pattern scrapers. It does not prevent determined crawlers from decoding the script or prevent spam sent to the published address.

## Source facts

- `../README.md` lines 5–7 describe the app shell and state that production data services, accounts, analytics collection, purchases, and notifications remain disconnected.
- `../useStoredPreference.ts` reads and writes preferences through AsyncStorage.
- `../userSettings.ts` defines locally stored preferences and the profile-name storage key.

The release build and bundled SDK behavior should remain aligned with the statements in `privacy.html`.

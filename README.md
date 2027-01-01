This repository contains the public Numeris information site, including its product landing page, practice guides, help, privacy, terms, and support pages.

The landing page, Guides, and Help pages are eligible for search indexing. Privacy, Terms, and Support remain directly accessible and use page-level `noindex` rules. `sitemap.xml` lists only the pages intended for indexing.

The site uses the GitHub Pages project path `ch4oui.github.io/numeris-site`. A `robots.txt` file in this repository would not control that subpath because crawlers require `robots.txt` at the host root. The GitHub Pages user-site repository owns that root, so this project does not add an ineffective file.

App Store copy drafts live in the separate Numeris app repository in `APP_STORE_RELEASE.md`. The site does not embed analytics, advertising, or third-party APIs.

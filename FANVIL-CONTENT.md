# Fanvil content integration

The main MarketPro experience now uses Fanvil product content and the existing template's styling, assets, Bootstrap layout, rounded cards and brand colors. The existing Fanvil India logo is retained.

## Pages

- `/`: Fanvil storefront and product discovery.
- `/shop`: Searchable product catalog with categories and alphabetical sorting. Search and category links accept `q` and `category` URL parameters.
- `/products/[slug]`: Individual product pages with local images, galleries, descriptions, related models, official resources and enquiry links.
- `/solutions` and `/solutions/[slug]`: Industry and platform solutions imported from Fanvil.
- `/about`: Fanvil company introduction.
- `/support`: Official download, help, knowledge base and security links.
- `/contact?product=...`: Prepare and download an enquiry. No message is sent and no personal data is stored by the site. Connect a sales destination/backend before enabling online submission.
- `/product-details`: Redirects the old template entry point to a real product.

## Content

Source: https://fanvil.com/. Import is authorized by the project owner. Product records and their source links are stored in `src/data/fanvil.json`. Downloaded assets are in `public/assets/fanvil/`. Pricing, stock levels, reviews and reseller status are not invented. Prices use a request-a-quote label.

Refresh with `node scripts/import-fanvil.mjs`, then `node scripts/normalize-fanvil.mjs`. The importer needs network access. It imports public category listings, product descriptions and images, and solution content; excluded end-of-life products and separately hosted LINKVIL content are not included. Firmware and full technical specifications link to official Fanvil resources. Review import failure output when refreshing.

The original template's other demo routes remain available in source but are not part of the new navigation. Changes are local to this project; no hosted deployment was performed.

## Verify

Run `npm run build`. Preview with `npm run dev` or `npm start` after building.

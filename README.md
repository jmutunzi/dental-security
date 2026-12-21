
# Dental Security

Live site: https://dental-security.vercel.app

## Description

Dental Security helps small dental offices keep track of their products and security risks. It uses CISA data to show known vulnerabilities. The goal is to make cybersecurity information easier to access.

## Target Browsers

Chrome, Safari, Firefox, Edge, and mobile browsers. Compatibility has not been fully tested.

## Developer Manual

[Developer Manual](docs/developer-manual.md)

---

## Developer Manual

### Setup

1. Install Node.js (version 18 or newer) and Git.
2. Download the project: `git clone https://github.com/jmutunzi/dental-security` then `cd dental-security`.
3. Run `npm install`.
4. Create a `.env` file in the main folder with `SUPABASE_URL` and `SUPABASE_KEY` (the anon or publishable key from Supabase, Project Settings, API Keys).
5. In Supabase, the app uses one table called `products` with these columns: `id` (auto number), `created_at` (timestamp) and `product_name` (text, required).

### Run

Run `npm start` (or `node index.js`) and open localhost:3000.

The app is deployed on Vercel from the GitHub repo. Vercel needs `SUPABASE_URL` and `SUPABASE_KEY` added under Settings, Environment Variables. Every push to the main branch deploys again.

### API Endpoints

- GET /products - View products. Returns every saved product from the Supabase `products` table as a list, for example `[{"id": 1, "created_at": "...", "product_name": "Microsoft Windows"}]`.
- POST /products - Add products. Send JSON like `{"productName": "Adobe Acrobat"}`. Saves it to Supabase and returns the new row. Returns a 500 error message if it cannot save.
- GET /vulnerabilities - Get CISA data. Gets the CISA Known Exploited Vulnerabilities feed and returns its list of vulnerabilities (each has `cveID`, `vendorProject`, `product`, `dateAdded`, `shortDescription` and `knownRansomwareCampaignUse`). Returns a 500 error message if CISA cannot be reached.

### Testing

There are no automated tests. I tested by hand:

- Opened each page (Home, Dashboard, About, Help) and checked the links.
- Added products on the Dashboard and checked that the list, stat boxes, chart and table updated.
- Tested each API endpoint in the browser and with `curl`, for example `curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"productName":"Microsoft Windows"}'`.

### Known Bugs

- Product matching is based on names, not software versions. A product has to be typed close to how CISA writes it (for example "Microsoft Windows" or "Adobe Acrobat") to match.
- There is no way to delete a product yet.
- There are no user accounts, so everyone who uses the site shares one product list.

### Future Improvements

Add user accounts, product removal, and security notifications.


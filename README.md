# KathalVana – Fresh Kathal landing page

Mobile-first landing page for KathalVana (fresh-cut jackfruit delivery, Pune). Built with **React 18, Vite, Tailwind CSS, lucide-react and Vercel Functions**. Order requests are saved to Google Sheets only; no order emails or payments are sent or collected by the site.

## 1. Local setup
```bash
npm install
npm run dev              # Vite UI at http://localhost:5173
npm run build            # production build in dist/
npm run preview          # preview the static build
```

The `/api/orders` function runs on Vercel. To test order submissions locally, link the project with the Vercel CLI, add the environment variables below to Vercel, pull them into the local project, then run `npx vercel dev` instead of `npm run dev`.

## 2. Edit content
Everything editable is in `src/config/siteConfig.js`: copy, navigation, products, prices, pack sizes and policy text. The API independently validates product and pack size and calculates the submitted price. Replace photos in `public/images/` keeping the same filenames.

## 3. Connect Google Sheets
1. Use your Google spreadsheet and make sure its tab is named **Orders**. Set row 1 columns A–L to: `Sr. No.`, `Order Date`, `Order ID`, `Submitted At`, `Customer Name`, `Phone`, `Product`, `Pack Size`, `Price`, `Delivery Address`, `Notes`, `Status`.
2. To auto-number orders, put `=ARRAYFORMULA(IF(C2:C="","",ROW(C2:C)-1))` in cell A2. The API writes order data starting in column B and leaves the serial-number column to this formula.
3. In Google Cloud Console, create/select a project, enable the **Google Sheets API**, and create a service account. Create a JSON key for that account and keep it private.
4. Share the spreadsheet with the service account's email address, granting **Editor** access. Do not make the sheet public.
5. Copy the spreadsheet ID from its URL (the text between `/d/` and `/edit`).
6. In Vercel project **Settings → Environment Variables**, set these for Production (and Preview/Development if needed):
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL` — the service account email from the JSON key.
   - `GOOGLE_PRIVATE_KEY` — the `private_key` value from the JSON key. Keep it secret; do not prefix it with `VITE_` or commit it.
   - `GOOGLE_SHEET_ID` — the spreadsheet ID.
7. Redeploy after setting or changing environment variables. Submit a test order and verify that it appears under the headers. Each saved row starts with status **New**; update that cell as you prepare and dispatch the order.

The API writes an order ID, timestamp, customer details, product, server-calculated price and initial status to the sheet. The site shows success only after Google Sheets confirms the row was appended. No Google credentials are sent to the browser.

## 4. Deploy to Vercel and connect a domain
Import the Git repository into Vercel. Use the defaults for Vite, or set build command `npm run build` and output directory `dist`. The `api/orders.js` file is deployed as a Vercel Function. Configure the three Google environment variables above and redeploy.

After buying a domain, add it under Vercel **Settings → Domains**, then apply the DNS records Vercel displays at your domain registrar. Vercel will verify the domain and provision HTTPS. Once connected, place a test order on the custom domain.

After deployment, update `og:image` in `index.html` to the full URL of your hero image so link previews work.

## 5. Notes
- The sheet contains customer contact and address details. Keep access restricted and remove old order data when no longer needed.
- The order endpoint is public because customers need to submit orders. Add a rate limit or CAPTCHA if spam becomes an issue.
- Policy texts are drafts, not legal advice – have them reviewed before launch.
- The Instagram link is a labelled placeholder (`#`); set the real URL in `siteConfig.footer`.

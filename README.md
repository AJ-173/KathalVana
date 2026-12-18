# KathalVana – Fresh Kathal landing page

Mobile-first landing page for KathalVana (fresh-cut jackfruit delivery, Pune). Built with **React 18, Vite, Tailwind CSS, lucide-react, Vercel Functions and MongoDB Atlas**. Order requests are saved to MongoDB only; no order emails or payments are sent or collected by the site.

## 1. Local setup
```bash
npm install
npm run dev              # Vite UI at http://localhost:5173
npm run build            # production build in dist/
npm run preview          # preview the static build
```

The `/api/orders` function runs on Vercel. To test order submissions locally, create a MongoDB Atlas cluster, configure the environment variables below in Vercel, pull them into the local project using the Vercel CLI, then run `npx vercel dev` instead of `npm run dev`.

## 2. Edit content
Everything editable is in `src/config/siteConfig.js`: copy, navigation, products, prices, pack sizes and policy text. The API independently validates product and pack size and calculates the submitted price. Replace photos in `public/images/` keeping the same filenames.

## 3. Set up MongoDB Atlas
1. Create a MongoDB Atlas account and a cluster. Create a database user with a strong password; use only the permissions needed to read and write the app's database.
2. In Atlas **Network Access**, allow connections from your deployment. For initial setup, `0.0.0.0/0` allows connections from anywhere; use it only with a strong database password and database-user permissions limited to this app. If your Atlas plan supports private networking or stable egress allowlists, prefer those for production.
3. In Atlas, choose **Connect → Drivers**, select Node.js, and copy the connection string. Replace `<db_username>` and `<db_password>` with your database user's credentials. URL-encode special characters in the password. Set the database name in the URI path or via `MONGODB_DB_NAME`.
4. In Vercel project **Settings → Environment Variables**, add:
   - `MONGODB_URI` — the complete Atlas connection string. This is a secret; do not prefix it with `VITE_` or commit it.
   - `MONGODB_DB_NAME` — for example, `kathalvana`.
5. Apply these variables to **Production** and any Preview/Development environments you use, then redeploy. For local API testing, pull the variables with the Vercel CLI and run `npx vercel dev`.
6. Submit a test order and inspect the `orders` collection in Atlas. Each document includes all order fields: `srNo`, `orderDate`, `orderId`, `submittedAt`, `customerName`, `phone`, `product`, `packSize`, numeric `price`, `deliveryAddress`, `notes`, and `status` (initially `New`). The `counters` collection allocates unique increasing serial numbers; a rare failed save may leave a gap.

The API shows success only after MongoDB confirms the order was saved. Database credentials are used only by the Vercel server function and are never sent to the browser. No order email is sent.

## 4. Deploy to Vercel and connect a domain
Import the Git repository into Vercel. Use the defaults for Vite, or set build command `npm run build` and output directory `dist`. The `api/orders.js` file is deployed as a Vercel Function. Configure `MONGODB_URI` and `MONGODB_DB_NAME` as server-side environment variables and redeploy.

After buying a domain, add it under Vercel **Settings → Domains**, then apply the DNS records Vercel displays at your domain registrar. Vercel will verify the domain and provision HTTPS. Once connected, place a test order on the custom domain.

After deployment, update `og:image` in `index.html` to the full URL of your hero image so link previews work.

## 5. Notes
- The database contains customer contact and address details. Restrict Atlas database-user permissions and remove old order data when no longer needed.
- The order endpoint is public because customers need to submit orders. Add a rate limit or CAPTCHA if spam becomes an issue.
- Policy texts are drafts, not legal advice – have them reviewed before launch.
- The Instagram link is a labelled placeholder (`#`); set the real URL in `siteConfig.footer`.

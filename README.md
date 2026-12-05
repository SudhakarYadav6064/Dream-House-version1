# Dream House — Review 1

Repository: https://github.com/SudhakarYadav6064/Dream-House-version1

This is the first-review version of Dream House. People can sign up, sign in, list a home, and search listings. It does not include the later scam-protection work: no document check, duplicate-photo check, risk score, scam chat, visit code, or escrow.

The final review is the other repository: [SudhakarYadav6064/Dream-House](https://github.com/SudhakarYadav6064/Dream-House).

Founder and admin: Sudhakar Yadav, 6281606400. Founded in 2026.

## Run the site

```bash
npm install
npm run frontend:install
npm run frontend:build
npm run local
```

Open http://localhost:4000.

`npm run local` starts a temporary database and loads demo listings. Nothing is saved after the process stops. To use your own MongoDB instead, copy `.env.example` to `.env`, set `MONGO_URI`, and run `npm start`.

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Seller | meera.reddy@dreamhouse.demo | Seller@1234 |
| Seller | ravi.kumar@dreamhouse.demo | Seller@1234 |
| Buyer | anita.sharma@dreamhouse.demo | Buyer@1234 |

Sign in as the seller, then use Sell to add or remove a listing. Sign in as the buyer, then use Buy to search by city, type, and budget.

The built site is committed in `frontend/build`, so hosting only has to install the server. After changing anything in `frontend/src`, run `npm run frontend:build` and commit the new `frontend/build` folder.

Mail is accepted by the site even when no mailbox is configured. Set `MAIL_USER` and `MAIL_PASS` in `.env` when a real mailbox should send the login and signup notes.

## What changed from the original listing site

The pages and the `/SellerRoute`, `/BuyerRoute`, and `/Mail` routes are the original listing site. These parts were changed so this review can be shown on its own:

- The site name is Dream House, and the only founder shown is Sudhakar Yadav.
- The pages call this server. They no longer call the old hosted address.
- The database address and mailbox password come from `.env`. They are not written in the source.
- A missing photo, a database error, or a missing email now returns an error instead of leaving the page waiting.
- `npm run local` loads sample homes so the Buy page is not empty.

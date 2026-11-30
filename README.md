# TradeWithMe Global — Supabase authentication

Static Cloudflare Pages site with Supabase Auth integration. The original `index.html` homepage and visual design are retained.

## Pages added

- `register.html` — email/password registration and full-name metadata
- `login.html` — email/password login
- `forgot-password.html` — password recovery email
- `reset-password.html` — set a new password from the recovery email
- `dashboard.html` — session-protected member profile page
- `assets/js/supabase-client.js` — public Supabase URL and publishable key

## Supabase configuration

The browser client uses the Supabase project URL and publishable key in `assets/js/supabase-client.js`. A publishable key is designed for frontend use. Never put a Supabase secret key or `service_role` key in browser code.

In Supabase Dashboard → Authentication → URL Configuration:

- Site URL: `https://www.traderwithmeglobal.com`
- Redirect URL: `https://www.traderwithmeglobal.com/**`

If the apex domain (without `www`) is also served directly, add `https://traderwithmeglobal.com/**` as an additional redirect URL. Keep the canonical Site URL aligned with the domain Cloudflare redirects visitors to.

The project database must have the `public.profiles` table, RLS policies, and `on_auth_user_created` trigger. The SQL setup provided during this project creates them.

In Supabase Dashboard → Authentication → Providers → Email:
- Ensure Email provider is enabled.
- For production, keep email confirmation enabled and configure SMTP/custom email delivery before launch if required by your expected registration volume and deliverability needs.
- Review the confirmation email template. Its confirmation link should use Supabase's `{{ .ConfirmationURL }}` variable; the app supplies `/dashboard.html` as the redirect destination.

Password recovery sends users to `/reset-password.html`.

## Deploy to Cloudflare Pages

This is a plain static HTML site. No build command is required.

1. Extract the ZIP.
2. Upload/push the contents of the `Traderwithmeglobal-cd-tradewithme-global` folder to the connected GitHub repository (the files in that folder should be the repository root).
3. Let Cloudflare Pages deploy the new commit.
4. Verify that these URLs load over HTTPS:
   - `/`
   - `/register.html`
   - `/login.html`
   - `/forgot-password.html`
   - `/reset-password.html`
   - `/dashboard.html`

Build command: leave blank.
Build output directory: `/` (or `.` depending on the Cloudflare Pages UI for your project).

## Production test checklist

1. Register with an email address you control and a password of at least 8 characters.
2. Confirm the email using the link received.
3. Log in and verify the dashboard displays your profile.
4. Open `/dashboard.html` in a private/incognito window; it should redirect to login.
5. Log out and verify dashboard access is removed.
6. Test password recovery and choose a new password.
7. Test on both the `www` and apex domain only if both are configured.

## Security notes

- Passwords are handled by Supabase Auth; this website does not store plaintext passwords.
- The dashboard is protected by checking the Supabase Auth session on page load. The profile table is separately protected by PostgreSQL Row Level Security.
- The frontend publishable key is not a secret. Database permissions and RLS are the security boundary.
- Never expose database passwords, secret API keys, or `service_role` keys in website files.
- This dashboard currently shows member identity/profile information only. It does not implement trading, deposits, withdrawals, wallet balances, investment returns, or financial transactions.

# Enable OpenDoors accounts

The site now uses Supabase Auth for email and password accounts. The account form is ready, but it will not create real accounts until it is connected to a Supabase project.

1. Create a Supabase project and open its **Connect** or **API Keys** settings.
2. In `auth-config.js`, replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_PUBLISHABLE_KEY` with the project URL and public publishable key. Do not put a secret or service-role key in this website.
3. In Supabase Authentication settings, add the site address to the allowed redirect URLs. For a local preview served at `http://127.0.0.1:4174`, add `http://127.0.0.1:4174/**`.
4. Serve the site over HTTP instead of opening the HTML file directly. From this folder, run `py -m http.server 4174`, then visit `http://127.0.0.1:4174/index(2).html`.
5. Open **Log in**, choose **Create an account**, and register with an email address you can access. If email confirmation is enabled, follow the confirmation link before signing in.

## Email delivery limits

Supabase's built-in email sender is intended for testing: it only sends to authorized project-team addresses and is limited to 2 emails per hour. To let visitors register with their own addresses, configure a custom SMTP provider under **Authentication → SMTP Settings** in the Supabase dashboard. Then review **Authentication → Rate Limits** if signup requests are still being throttled. Do not put SMTP credentials or a Supabase service-role key in this website.

The publishable key is intended for browser use. Never share passwords, secret keys, or service-role keys in chat or add them to `auth-config.js`.

## Account settings

After sign-in, the header shows the account avatar. Open it to update the nickname and avatar color, request an email change, change the password, or sign out. The nickname and avatar color are stored as editable Supabase user metadata; the email and password remain managed by Supabase Auth. Email changes require confirmation.

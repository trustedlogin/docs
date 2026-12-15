---
sidebar_label: Install the Connector
sidebar_position: 2
---

# Install the Connector and connect your team

The Connector is a WordPress plugin you install on **your** site — not your customers' sites. It's the bridge between TrustedLogin and the WordPress installations your support team works from. This guide walks through both halves of the setup: copying your API keys from TrustedLogin, then pasting them into the Connector plugin on your own site.

## 1. Open your team settings on TrustedLogin

Sign in at [app.trustedlogin.com](https://app.trustedlogin.com) and click **Settings** in the sidebar. Every value the Connector needs is on this one page. [Team settings](team-settings.md) explains the rest of it.

![The Settings page on TrustedLogin, with the Team identity and API credentials sections.](/img/guides/install-connector/01-open-team-settings.png)

## 2. Fill in your team identity

Three fields live in the **Team identity** card:

- **Name** — what your customers see when they grant you access. Pick something they'll recognize (usually your product's name).
- **REST API endpoint** — the URL of the WordPress site where the Connector plugin runs, with `/wp-json/` on the end. So if the Connector lives at `https://support.example.com`, enter `https://support.example.com/wp-json/`.
- **Support URL** — where customers land if they need help after a grant expires. A good choice is your product's help desk or contact page.

![The Team identity card with Name, REST API endpoint, and Support URL fields filled in.](/img/guides/install-connector/02-team-identity.png)

## 3. Copy your API credentials

Scroll down to the **API credentials** card. You need three values to paste into the Connector. Each has a **Copy** button next to it. Leave this tab open — you'll need them in a moment.

![The API credentials card with three numbered callouts on the Team ID, API Key, and Private Key rows.](/img/guides/install-connector/03-api-credentials.png)

1. **Team ID** — a short number that identifies your team.
2. **API Key** — a string of letters and numbers. It's a public identifier, so it's safe to share.
3. **Private Key** — another string of letters and numbers. **Treat this like a password** — anyone with it can connect a site on your team's behalf until you rotate it.

## 4. Open TrustedLogin in your WordPress admin

Install the Connector plugin on the WordPress site your support team works from: search for **TrustedLogin Connector** under **Plugins → Add New**, or [download it from WordPress.org](https://wordpress.org/plugins/trustedlogin-connector/) and upload the zip via **Plugins → Add New → Upload**. Activate it once installed.

After activation, **TrustedLogin** appears in your WordPress sidebar. On a fresh install it opens the **Create your first team** onboarding screen — one form covers everything you'll paste from TrustedLogin.

![The Connector's onboarding screen in WordPress admin, headed Create your first team.](/img/guides/install-connector/04-onboarding.png)

## 5. Paste your Account ID, Public Key, and Private Key

The onboarding form asks for the three values you just copied. A link below the form — **Where can I find this info?** — takes you back to the right TrustedLogin page if you've lost the tab.

![The Connector onboarding form with three numbered callouts on Account ID, Public Key, and Private Key, showing the values pasted in.](/img/guides/install-connector/05-paste-credentials.png)

1. **Account ID** — paste the **Team ID** from TrustedLogin here.
2. **Public Key** — paste the **API Key** from TrustedLogin here.
3. **Private Key** — paste the **Private Key** as-is.

## 6. Pick the support roles that can use TrustedLogin

The **What Roles Provide Support?** picker controls which WordPress users on this site can click the Log-in button to reach a customer. **Administrators** is a sensible default for a small support team; larger teams often create a dedicated **Support** role and limit access to that.

The **Help Desk** dropdown is optional — pick **Help Scout**, **FreeScout**, or leave it as the default if you don't use a help desk. You can change it later; it's not required to finish onboarding.

![The What Roles Provide Support picker on the onboarding form.](/img/guides/install-connector/06-support-roles.png)

## 7. Click Continue to confirm the connection

Click **Continue**. The Connector contacts TrustedLogin with your keys; if everything matches, the next page lists your team with a **Connected** status.

If you don't see your team listed as connected, the most common cause is a typo or extra whitespace in one of the pasted keys. The second most common is the REST API endpoint on the TrustedLogin side missing the trailing `/wp-json/`. Double-check both before digging further.

![The cursor on the Continue button, ready to confirm the connection.](/img/guides/install-connector/07-click-continue.png)

## 8. You're done — head back to your dashboard

Once your team shows as connected, you're done with setup. Your customers can now grant you secure access, and those grants will show up on your dashboard here.

You still need to add TrustedLogin to the plugin or theme your customers install on their own sites — that's the piece that puts the **Grant Support Access** button in front of them. See [the Client SDK guide](../Client/01-intro.md) for how to wire it in.

## What if the connection fails?

Three things to check, in order:

1. **The REST API endpoint** on your TrustedLogin Settings page must include `/wp-json/` at the end. This is the single most common cause.
2. **The keys have no leading or trailing whitespace.** A browser-copied Private Key sometimes picks up an invisible character; paste into a plain text editor first if you're unsure.
3. **The Connector site is reachable from the internet.** TrustedLogin's network needs to hit the REST API endpoint to complete the handshake — a dev install behind a VPN or firewall won't connect. [The Connector troubleshooting guide](../Connector/troubleshooting.md) walks through the less-common failures.

---
sidebar_label: Log in to a customer site
sidebar_position: 3
description: Log in to a customer's WordPress site from the TrustedLogin Dashboard after they grant support access, and revoke that access when you're done.
---

# Log in to a customer site

When a customer grants your team support access, you can log in to their site from the TrustedLogin Dashboard. You don't need a password, and the customer doesn't need to be online.

## Before you start

- [Install the Connector and connect your team](install-connector.md). You log in to customer sites through it.
- On the WordPress site where you run the Connector, log in as a user whose role can provide support.

## 1. Open Sites

Click **Sites** in the sidebar. The list shows each customer site your team has access to, when it connected, and when the access expires. Use the search box to find a site by its address.

Sites are removed from the list when access ends. If you don't see the one you need, ask the customer to grant access again.

![The Sites page, listing three customer sites with Log in, Copy access key, and Revoke access on each row.](/img/guides/log-in-to-site/01-sites.png)

## 2. Click Log in

Click **Log in** next to the site. The customer's WordPress dashboard opens in a new tab, and you're logged in as a temporary support user.

The dashboard is in the language you use on the WordPress site where you run the Connector, if the customer's site has that language. This needs Connector 2.2.0 or later on your site, and WordPress 4.7 or later and TrustedLogin Client 1.12.0 or later on the customer's site.

![The WordPress dashboard of a customer whose site is in English. The menu and the rest of the dashboard are in German, the support agent's language.](/img/guides/log-in-to-site/03-dashboard-in-agents-language.png)

If you see a dash instead of **Log in**, your team has no REST API endpoint. An owner or admin can add it in [Team settings](team-settings.md#team-identity).

## 3. Revoke access when you're done

Access expires on its own. To end it sooner, click **Revoke access** and confirm.

After you revoke access:

- Nobody on your team can start a new login.
- Anyone who is already logged in stays logged in.
- The support user stays on the customer's site until the access expires or a site administrator revokes it there.

The customer can grant access again at any time.

![The confirmation box for revoking access to a site, with Cancel and Revoke access buttons.](/img/guides/log-in-to-site/02-revoke-access.png)

## Log in with an access key

You can also log in from your own WordPress site:

1. On the **Sites** page, click **Copy access key** next to the site.
2. On your WordPress site, open the **Access Key Log-In** page of the Connector plugin.
3. Paste the key and log in.

Keep the key private.

## If the login doesn't work

See the [Connector troubleshooting guide](../Connector/troubleshooting.md) for common causes.

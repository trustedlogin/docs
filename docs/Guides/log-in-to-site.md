---
sidebar_label: Log in to a customer site
sidebar_position: 3
description: Log in to a customer's WordPress site from the TrustedLogin app after they grant support access, and revoke that access when you're done.
---

# Log in to a customer site

When a customer grants your team support access, their site appears in the TrustedLogin app. You can log in to it without a password, and the customer doesn't need to be online.

## Before you start

- [Connect the Connector plugin to your team](install-connector.md). Logins go through it.
- On the WordPress site where the Connector runs, log in as a user whose role is allowed to provide support.

## 1. Open Sites

Click **Sites** in the sidebar. Each row is a customer's site that has granted your team access. It shows when the site connected and when access expires. Use the search box to find a site by its address.

A site leaves the list when its access ends. If you don't see the one you need, ask the customer to grant access again.

![The Sites page, listing three customer sites with Log in, Copy access key, and Revoke access on each row.](/img/guides/log-in-to-site/01-sites.png)

## 2. Click Log in

Click **Log in** next to the site. The customer's WordPress dashboard opens in a new tab, and you're logged in as a temporary support user.

If you see a dash instead of **Log in**, your team has no REST API endpoint. An owner or admin can add it in [Team settings](team-settings.md#team-identity).

## 3. Revoke access when you're done

Access expires on its own, so you don't have to do this. To end it sooner, click **Revoke access** and confirm.

Nobody on your team can start a new login after that. Anyone already logged in to the site stays logged in, and the support user stays on the site until the access expires or a site administrator revokes it there. The customer can grant access again at any time.

![The confirmation box for revoking access to a site, with Cancel and Revoke access buttons.](/img/guides/log-in-to-site/02-revoke-access.png)

## Use an access key instead

**Copy access key** shows the site's access key. Paste it into the **Access Key Log-In** page of the Connector plugin, on your own WordPress site, to log in from there. Keep the key private.

## If the login doesn't work

[The Connector troubleshooting guide](../Connector/troubleshooting.md) covers the common causes.

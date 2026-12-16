---
title: Requesting a Secret
sidebar_position: 6.5
---

# Requesting a Secret from a Customer

Sometimes you need a password, a website login, or server access from a customer. Instead of asking them to paste it into a ticket, send them a request link. They type the secret on a page on your site, their browser encrypts it, and your team reveals it from the Secrets page.

To send a secret *to* a customer instead, see [Sharing Secrets Securely](./secrets.md). Both kinds of secret are kept out of your help desk for the same reasons: see [Why Use This Instead of Pasting in a Ticket](./secrets.md#why-use-this-instead-of-pasting-in-a-ticket).

A request link also:

- Accepts **one reply**. After that, it stops working.
- Doesn't need the customer to log in or have an account on your site.
- Records every reveal, link copy, cancel and delete in the Secrets history.

:::warning Before you start

- Your site must use HTTPS. On an `http://` address, the customer's browser can't encrypt the reply, so they can't send it.
- Replies can't be opened if `AUTH_KEY` in `wp-config.php` changes. See [Keep AUTH_KEY the Same](#auth-key).

:::

## How to Request a Secret

1. Go to **TrustedLogin > Secrets** in your WordPress admin.
2. Click **Request a secret**.
3. Under **What do you need?**, choose one:
   - **Password or key**: one box for a password, API key, code, or file contents.
   - **Website login**: web address, username and password.
   - **Server login**: connection type (SFTP, SSH or FTP), host, port, username, and a password or private key.
4. Optionally, write a **Message to them**. The customer sees it on the page. It is not encrypted, so don't put a password in it.
5. Choose how long the link works: from 1 hour to 30 days. The default is 7 days.
6. Optionally, add a **Memo**, such as the customer's email address or the ticket number. Only your team sees it. It helps you find the request later.
7. Click **Create request link**.
8. Click **Copy link**, and paste the link into your reply to the customer. Send it only to that customer: anyone with the link can reply.

To see the page the customer will get before you create the link, click **Show preview**, then **Open the page they'll see**. Nothing can be sent from the preview.

## What the Customer Sees

When the customer opens the link, they see a page with your site's name, such as *"Acme needs server access"*, your message, and the boxes for what you asked for.

They fill in the boxes and click the send button. The page shows **Sent**. Nothing they typed is saved on their device.

If the link no longer works, the page shows them why. See [The customer can't use the link](#the-customer-cant-use-the-link).

## Reading the Reply

You get an email titled *"[Your site name] Your requested secret arrived"*. The email does not contain the secret.

To read the reply:

1. Go to **TrustedLogin > Secrets**.
2. Find the request in the history. Its [status](#request-statuses) shows when the customer sent the reply.
3. Click **Reveal**. Passwords stay hidden until you click **Show**.
4. Click **Copy** next to any value you need. When your browser allows it, a copied password is cleared from your clipboard after 60 seconds.

You can reveal a reply as many times as you need. Replies are not deleted automatically. When you no longer need one, click **Delete reply** in the reveal window, or **Delete** in the history. After that, no one on your team can read it. The history of the request stays for 90 days.

To ask the same customer for something else, click **Ask again** in the history. It opens a new request with the same type, message and memo.

## Who Can Read Replies

Two permissions control this. Set them per role on the [**Permissions**](./permissions.md) page.

| Permission | What it allows |
|------------|----------------|
| **Create secrets** | Send secrets and request them. Read replies to your own requests only. |
| **Manage secrets** | Read every reply to every request, and view and revoke sent secrets. Sending and requesting also need **Create secrets**. |

## Canceling a Request

If you no longer need the secret, click **Cancel request** in the history. The link stops working right away, and anything the customer already sent is deleted.

## Request Statuses

The history shows where each request stands:

- **Not opened yet**: the customer hasn't opened the link.
- **Opened**: the customer opened the link but hasn't sent anything.
- **Sent back**: the customer sent a reply.
- **Revealed**: someone on your team read the reply.
- **Nothing was sent**: the link expired before the customer replied.
- **Canceled**: someone on your team canceled the request.
- **Reply deleted**: someone on your team deleted the reply.

## Keep AUTH_KEY the Same {#auth-key}

Replies are encrypted with your site's TrustedLogin encryption keys, the same ones your team uses to log in to customer sites. Those keys are locked with `AUTH_KEY` from your site's `wp-config.php` file.

:::warning

If `AUTH_KEY` changes, TrustedLogin can't unlock its keys. Your team can't log in to customer sites, create requests, or read replies until you fix it.

:::

Some security plugins change `AUTH_KEY` on a schedule. When this happens, the site admin gets an email titled *"TrustedLogin: support access is blocked — reset encryption to recover"*. To fix it, do one of these:

- **Put the old `AUTH_KEY` back.** Everything works again, including the replies you already received.
- **Reset the keys.** If you don't have the old `AUTH_KEY`, go to **TrustedLogin > Settings** and click **Reset Keys**. Logins and requests work again, but you can't read the replies you already received, and customers who already granted access need to grant it again.

To turn the email off, use the [`notify-admin-on-tamper` filter](./hooks.md#notify-admin-on-tamper).

**Reset Keys** also makes replies unreadable when nothing is wrong. Save any replies you still need before you click it.

If `AUTH_KEY` is missing, is still the sample text that comes with WordPress, or is the same as another key in `wp-config.php`, TrustedLogin uses a key that WordPress keeps in the database instead. A copy of the database could then be enough to read the replies. Set a long, random `AUTH_KEY` before you connect your team. If your team is already connected, click **Reset Keys** after you change it.

### Using a Separate Key

To keep TrustedLogin working when `AUTH_KEY` changes, add a separate key to `wp-config.php`:

```php
define( 'TRUSTEDLOGIN_KEY_WRAP_KEY', 'your-key-here' );
```

The value must be 32 random bytes, base64-encoded. Generate one by running this in your terminal:

```bash
php -r "echo base64_encode(random_bytes(32));"
```

:::warning

Add it before you connect your team. If you add it later, TrustedLogin can't unlock its current keys until you click **Reset Keys**, and you can't read the replies you received before that.

:::

## Privacy and Cleanup

- The customer's IP address is stored with the reply so you can see where it came from. It is removed 90 days after the reply, or right away when you delete the reply.
- Too many wrong links from one IP address are blocked for a few minutes.
- If your site is behind Cloudflare, another CDN, or a proxy, set up [trusted proxies](./running-behind-a-proxy.md). Without that, every customer's IP address looks like the proxy's, and one customer's wrong links can block others.
- Deleting TrustedLogin Connector from the Plugins page, or using **Reset All**, removes all requests, replies and keys.

## FAQ

### The customer can't use the link

The page shows the customer why. The most common reasons:

- **"This link doesn't work"** or **"This link is incomplete"**: the customer opened only part of the link. Some email programs cut off the part after `#`. Ask them to copy the whole link.
- **"This link was already used"**: someone already sent a reply with it. Check the history to see when.
- **"This link has expired"** or **"This request was canceled"**: create a new request.

If the link opens your home page or a "Page not found" error, follow [the same checks as for Secrets links](./secrets.md#why-does-the-link-open-my-home-page-or-a-page-not-found-error). The permalink setting doesn't matter for request links (see below).

### Does my site have to use pretty permalinks?

No. With pretty permalinks, request links look like `https://example.com/trustedlogin/request/<token>#<key>`. On sites set to **Plain** permalinks, they use `?tl_secret_request=<token>` instead.

### How long can a reply be?

Each box holds up to 10,000 characters.

---
title: Requesting a Secret
sidebar_position: 6.5
---

# Requesting a Secret from a Customer

Sometimes you need a password, a website login, or server access from a customer. Instead of asking them to paste it into a ticket, send them a request link. They type the secret on a page on your site, their browser encrypts it, and your team reveals it from the Secrets page.

To send a secret *to* a customer instead, see [Sharing Secrets Securely](./secrets.md).

## Why Use a Request Link

When a customer pastes a password into a support ticket, it stays in your help desk, your email, and every backup of them. A request link keeps it out of all of those:

- The customer's browser encrypts the secret before it is sent. Your site stores only the encrypted copy.
- The link accepts **one reply**. After that, it stops working.
- The link has a hard **expiration**, from 1 hour to 30 days. After that, nothing can be sent with it.
- The customer doesn't need to log in or have an account on your site.
- Every reveal, link copy, cancel and delete is recorded in the Secrets history.

## How to Request a Secret

1. Go to **TrustedLogin > Secrets** in your WordPress admin.
2. Click **Request a secret**.
3. Under **What do you need?**, choose one:
   - **Password or key**: one box for a password, API key, code, or file contents.
   - **Website login**: web address, username and password.
   - **Server login**: connection type (SFTP, SSH or FTP), host, port, username, and a password or private key.
4. Optionally, write a **Message to them**. The customer sees it on the page. It is not encrypted, so don't put a password in it.
5. Choose how long the link works for. The default is 7 days.
6. Optionally, add a **Memo**, such as the customer's email address or the ticket number. Only your team sees it. It helps you find the request later.
7. Click **Create request link**.
8. Click **Copy link**, and paste the link into your reply to the customer.

To see the page the customer will get before you create the link, click **Show preview**, then **Open the page they'll see**. Nothing can be sent from the preview.

Send the link only to the person you asked: anyone with the link can reply once.

## What the Customer Sees

When the customer opens the link, they see a page with your site's name, such as *"Acme needs server access"*, your message, and the boxes for what you asked for.

They fill in the boxes and click the send button. Their browser encrypts what they typed, sends it, and shows **Sent**. Nothing they typed is saved on their device.

If they open the link after it was used, after it expired, or after you canceled it, the page explains why it no longer works and asks them to get a new link.

The customer's browser needs a secure (HTTPS) connection to encrypt the reply. If your site's address starts with `http://`, the customer can't send the reply.

## When the Reply Arrives

You get an email titled *"[Your site name] Your requested secret arrived"*. The email does not contain the secret.

To read the reply:

1. Go to **TrustedLogin > Secrets**.
2. Find the request in the history. Its status shows when the customer sent the reply.
3. Click **Reveal**. Passwords stay hidden until you click **Show**.
4. Click **Copy** next to any value you need. When your browser allows it, a copied password is cleared from your clipboard after 60 seconds.

You can reveal a reply as many times as you need. Replies are not deleted automatically. When you no longer need one, click **Delete reply** in the reveal window, or **Delete** in the history. After that, no one on your team can read it. The history of the request stays for 90 days.

## Who Can Read Replies

Two permissions control this. Set them per role in **TrustedLogin > Permissions**.

| Permission | What it allows |
|------------|----------------|
| **Create secrets** | Send secrets and request them. Read replies to your own requests only. |
| **Manage secrets** | Read every reply to every request, and view and revoke sent secrets. Sending and requesting also need **Create secrets**. |

## Canceling a Request

If you no longer need the secret, click **Cancel request** in the history. The link stops working right away, and anything the customer already sent is deleted. A customer who opens the link sees that the request was canceled.

## Request Statuses

The history shows where each request stands:

- **Not opened yet**: the customer hasn't opened the link.
- **Opened**: the customer opened the link but hasn't sent anything.
- **Sent back**: the customer sent a reply.
- **Revealed**: someone on your team read the reply.
- **Nothing was sent**: the link expired before the customer replied.
- **Canceled**: someone on your team canceled the request.
- **Reply deleted**: someone on your team deleted the reply.

## Keep AUTH_KEY the Same

Replies are encrypted with a key that only your site can open. That key is protected with `AUTH_KEY` from your site's `wp-config.php` file.

**If `AUTH_KEY` changes, replies you already received can't be opened.** Some security plugins change `AUTH_KEY` on a schedule. When this happens, TrustedLogin makes a new key, and new requests work as normal. The site admin gets an email with the number of stored replies that can't be opened. Putting the old `AUTH_KEY` back makes them readable again.

If `AUTH_KEY` is missing or shorter than 32 characters, the Secrets page shows a warning. In that case, the key is protected by a value stored in the database, so anyone with a copy of the database could read the replies. To fix it, set a long, random `AUTH_KEY`. Replies you already received will then need to be asked for again.

### Using a Separate Key

To keep replies readable even when `AUTH_KEY` changes, add a separate key to `wp-config.php`:

```php
define( 'TRUSTEDLOGIN_KEY_WRAP_KEY', 'your-key-here' );
```

The value must be 32 random bytes, base64-encoded. Generate one by running this in your terminal:

```bash
php -r "echo base64_encode(random_bytes(32));"
```

Add it before you receive replies you want to keep. Replies received before you add it can't be opened after.

To stop the email about replies that can't be opened, use this filter:

```php
add_filter( 'trustedlogin/connector/secret-requests/notify-on-key-change', '__return_false' );
```

## Privacy and Cleanup

- The customer's IP address is stored with the reply so you can see where it came from. It is removed 90 days after the reply, or right away when you delete the reply or cancel the request.
- Too many wrong links from one network are blocked for a few minutes.
- Deleting TrustedLogin Connector from the Plugins page, or using **Reset All**, removes all requests, replies and keys.

## FAQ

### The customer can't use the link

The page shows the customer why. The most common reasons:

- **"This link doesn't work"** or **"This link is incomplete"**: the customer opened only part of the link. Some email programs cut off the part after `#`. Ask them to copy the whole link.
- **"This link was already used"**: someone already sent a reply with it. Check the history to see when.
- **"This link has expired"** or **"This request was canceled"**: create a new request.

If the link opens your home page or a "Page not found" error, see [Why does the link open my home page](./secrets.md#why-does-the-link-open-my-home-page-or-a-page-not-found-error). The same fixes apply to request links.

### Does my site have to use pretty permalinks?

No. With pretty permalinks, request links look like `https://example.com/trustedlogin/request/<token>#<key>`. On sites set to **Plain** permalinks, they use `?tl_secret_request=<token>` instead.

### Can the customer send the secret twice?

No. Each link takes one reply. To get something else, click **Ask again** in the history, or create a new request.

### Is the secret in the email I get?

No. The email only tells you a reply arrived. You read the reply on the Secrets page.

### How long can a reply be?

Each box holds up to 10,000 characters.

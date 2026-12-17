# Login-feedback flow

When a support agent logs in to a customer's site, the Client SDK on that site either logs them in or refuses the login. This page shows what the agent sees in each case, and what to do next.

---

## 1. The customer grants access {#1-agent-grants-access}

The customer opens the **Grant Support Access** screen on their own site and clicks the button to grant access. [Using TrustedLogin](/Client/usage) lists the ways to send them there.

![The Grant Support Access screen for Pro Block Builder, with the Grant Pro Block Builder Access button.](/img/client/login-feedback/01-grant-support-access.png)

Your team gets an access key. An agent uses it on the **Access Key Log-In** page of your Connector site, or clicks a login link in your help desk. The rest of this page follows the agent to the customer's site.

---

## 2. Success — lands in wp-admin with a banner

When the login succeeds, the agent lands in wp-admin with a success banner above the dashboard. The agent can dismiss it.

![The WordPress dashboard with a green banner that says you are logged in as a Pro Block Builder support user, and when access expires.](/img/client/login-feedback/03-success-banner.png)

**Banner copy:** "You are logged in as a *\<vendor name\>* support user. Access expires in 7 days."

Only the support user sees the banner.

---

## 3. Already-logged-in edge case

An agent may already be signed in to the customer's site when they use an access key. For example, they tested something as an administrator, then clicked the login link. TrustedLogin does **not** switch them to the support user. They stay signed in as they were, and a notice explains what happened.

![The WordPress dashboard with a blue notice that says the support login was skipped because you were already signed in as Maya Flores.](/img/client/login-feedback/04-already-logged-in.png)

**Notice copy:** "You were already signed in as *\<display name\>*, so the support login was skipped. You can grant or revoke access as usual."

---

## 4. The customer's site refuses the login {#4-security-check-failure}

When the site can't complete the login, the agent sees this message:

![A page on the customer's site that says Support login could not complete, and to return to your support tool to try again.](/img/client/login-feedback/05-support-login-could-not-complete.png)

**Message copy:** "Support login could not complete. Return to your support tool to try again."

The usual causes are:

- **The site didn't get an answer from TrustedLogin.** The site asks TrustedLogin to confirm each login.
- **The site is in [lockdown mode](/Client/security#lockdown-mode).** It refuses support logins for 20 minutes.
- **The support user is no longer on the site.** The customer needs to grant access again.
- **Access has expired, and the agent can't be sent back to your site.** See [§6](#6-the-go-back-link).

If [logging](/Client/configuration#logging) is on, the Client writes the reason to the log on the customer's site.

---

## 5. Login failed (access expired) {#5-login-failed-access-expired}

When access has expired, the customer's site sends the agent back to your site. The **Login Activity** page of the Connector then shows why the login failed and what to do next.

![The Login Activity page with a message that the login to example.com failed. It says to ask the customer to grant access again, then log in with the new access key.](/img/connector/login-activity/failed-login.png)

This needs Client 1.12.0 or later on the customer's site, and version 2.1.0 or later of the [Connector plugin](/Connector/intro) on yours. [The customer's site refuses the login](/Connector/troubleshooting#login-failed) explains the message and who can see it.

---

## 6. Where the agent is sent back {#6-the-go-back-link}

### Default behavior

The Client compares the host of the page the agent came from with the hosts of these URLs:

- the `vendor/website` URL in your Client configuration,
- the `vendor/support_url` URL in your Client configuration,
- the customer's own site (`home_url()`).

The agent is sent to the first URL that matches, with `?tl_attempt=` added. The Connector on that site uses it to find the failed login.

### 6a. Add more sites {#6a-multi-surface-vendors--extending-the-allowlist}

If your Connector runs on another site, such as a help portal, add its URL with the `login_feedback/allowed_referer_urls` filter:

```php
add_filter(
    'trustedlogin/pro-block-builder/login_feedback/allowed_referer_urls',
    function ( $urls, $config ) {
        $urls[] = 'https://portal.example.com/support';
        return $urls;
    },
    10,
    2
);
```

Agents who come from `portal.example.com` are then sent back to `https://portal.example.com/support`.

Full reference: [`trustedlogin/{namespace}/login_feedback/allowed_referer_urls`](./hooks.md#trustedloginnamespaceloginfeedbackallowedrefererurls).

### When the agent isn't sent back {#6c-no-origin-at-all}

The agent sees the message in [§4](#4-security-check-failure) instead when:

- the page they came from isn't on one of these hosts,
- the browser didn't say which page they came from, or
- the customer's site couldn't report the failed login to TrustedLogin.

### Why host-match, not URL-match

Browsers often send only the host of the page the agent came from, without the rest of the address. So the Client compares hosts only, and sends the agent to the URL in your settings. Hosts must match exactly: `www.example.com` and `example.com` are different hosts here.

---

## What the agent sees, by scenario

| Scenario | What the agent sees |
|---|---|
| Login succeeds | wp-admin with a green success banner |
| Agent is already signed in | wp-admin with a notice that the support login was skipped |
| Access has expired | Your **Login Activity** page, with the reason and the next step |
| Access has expired, but the agent can't be sent back | "Support login could not complete" on the customer's site |
| The site refuses the login for any other reason in [§4](#4-security-check-failure) | "Support login could not complete" on the customer's site |
| The customer revoked all access before the login | The site's normal page, with no message. Ask the customer to grant access again. |

---

## Customizing for integrators

The Client SDK has one public hook for this flow. Its full signature and an example are in the [Client hooks reference](./hooks.md).

- [`trustedlogin/{namespace}/login_feedback/allowed_referer_urls`](./hooks.md#trustedloginnamespaceloginfeedbackallowedrefererurls): add sites the agent can be sent back to.

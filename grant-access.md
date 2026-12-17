---
title: Grant Access Button
description: >-
  Add a Grant Access button to any support form, so customers can give your team
  TrustedLogin access to their WordPress site in one click.
---

# Grant Access Button

`@trustedlogin/grant-access` adds a **Grant Access** button to any support form. Your customer types their WordPress site address and clicks the button. A popup opens on their own site, they approve access there, and your form gets the access key. Your support team can then log in to the customer's site without asking for a password.

The button is an optional addition to the [Client SDK](/Client/intro). The SDK goes in your plugin or theme, on the customer's site. The button goes on your own site, wherever customers ask for help.

![A support form with an email field, a message box, and a site URL field with a Grant Access button](/img/connector/grant-access/support-form.png)

A complete page with this form is in the package repository: [`examples/support-form.html`](https://github.com/trustedlogin/grant-access/blob/main/examples/support-form.html).

It is a plain JavaScript [custom element](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements), `<trustedlogin-grant>`, with no framework and no jQuery. It works in plain HTML, Svelte, React, Vue and any other framework that renders HTML.

If you built your support form with Gravity Forms, use the [TrustedLogin field for Gravity Forms](/Connector/gravity-forms) instead.

## What you need {#what-you-need}

- The customer's site runs a plugin or theme that includes the [TrustedLogin Client SDK](/Client/intro), version 1.11.0 or later.
- Your TrustedLogin **namespace**: the `vendor/namespace` value in your [Client SDK configuration](/Client/configuration).
- **For Revoke Access to be confirmed**, the host of the page with your form must be on the Client SDK's list of allowed hosts. See [Revoke and the allowed hosts](#revoke-and-the-allowed-hosts). Grant Access works from any host with no other change, except on [sites that hide the login page](#hidden-login-page).

## Install {#install}

With npm:

```sh
npm install @trustedlogin/grant-access
```

```js
// Registers <trustedlogin-grant>.
import '@trustedlogin/grant-access';
```

Or with a `<script>` tag, for pages without a build step:

```html
<script src="https://cdn.jsdelivr.net/npm/@trustedlogin/grant-access@1.0.4/dist/trustedlogin-grant.min.js" integrity="sha384-iITKUoS/onmMLNQ8DUT8LjZOvOh5WE3xmY2HYC1ST27vO1i/kV5DZUSTNydV/EHs" crossorigin="anonymous" defer></script>
```

The script registers the element and sets `window.TrustedLoginGrant` to everything the package exports.

The `integrity` attribute makes the browser refuse the file if the CDN ever serves anything other than the published file. Change the version and the hash together: the [package README](https://github.com/trustedlogin/grant-access#install) shows the tag for the latest version. You can also copy `dist/trustedlogin-grant.min.js` from the npm package to your own server and load it from there.

The source is on GitHub at [trustedlogin/grant-access](https://github.com/trustedlogin/grant-access), under the MIT license. Each version on npm is published from that repository with [provenance](https://docs.npmjs.com/generating-provenance-statements), which links it to the commit it was built from.

## Use it in plain HTML {#plain-html}

Put the element inside your form. It adds a hidden input, so the form submits the value like any other field.

```html
<form method="post" action="/support">
  <label>Email <input type="email" name="email" required></label>
  <label>How can we help? <textarea name="message" required></textarea></label>

  <!-- Submits "https://customer.example 🔗 <access key>" as "trustedlogin". -->
  <trustedlogin-grant namespace="your-namespace" name="trustedlogin" vendor="Acme Support"></trustedlogin-grant>

  <button type="submit">Send</button>
</form>

<script>
  document.querySelector( 'trustedlogin-grant' ).addEventListener( 'granted', ( event ) => {
    console.log( 'Access granted for', event.detail.siteUrl );
  } );
</script>
```

Your server reads `trustedlogin` like any other field; [The stored value](#stored-value) shows how to split it.

## What it looks like {#what-it-looks-like}

![The element in four states: ready with an address typed, waiting for approval, granted with a Revoke Access button, and popup blocked with a link and a box to paste the key](/img/connector/grant-access/states.png)

| State | `state` attribute | What happens |
|---|---|---|
| Ready | `idle` | Grant Access turns on once the box holds something that looks like a site address. |
| Waiting for approval | `granting` | The popup is open on the customer's site. The box and the button wait for the reply. |
| Granted | `granted` | The box is read-only, the status names your team and the site, and the button becomes Revoke Access. Fires `granted`, then `change`. |
| Popup blocked | `idle` | A link opens the grant page in a new tab, and a box takes the key by hand. Fires `grant-error` with `code: 'popup-blocked'`. |

Style a state with the attribute, for example `trustedlogin-grant[state="granted"]::part(status) { font-weight: 600; }`. The pictures use the [TrustedLogin theme](#themes).

## Use it in Svelte {#svelte}

Svelte passes attributes and events to custom elements as they are.

```svelte
<script>
  import '@trustedlogin/grant-access';

  let siteUrl = $state( '' );
</script>

<form method="post" action="/support">
  <!-- Svelte 5. Svelte 4: declare `let siteUrl = '';` instead of `$state`, and use on:granted={...}, on:revoked={...} and on:grant-error={...}. -->
  <trustedlogin-grant
    namespace="your-namespace"
    name="trustedlogin"
    vendor="Acme Support"
    ongranted={( event ) => ( siteUrl = event.detail.siteUrl )}
    onrevoked={() => ( siteUrl = '' )}
    ongrant-error={( event ) => console.warn( event.detail.code )}
  ></trustedlogin-grant>

  {#if siteUrl}
    <p>Thanks. Our team can now log in to {siteUrl}.</p>
  {/if}

  <button type="submit">Send</button>
</form>
```

## Use it in React {#react}

**React 19** passes props to custom elements and attaches `on…` props as event listeners:

```jsx
import '@trustedlogin/grant-access';

export function SupportForm() {
  return (
    <form method="post" action="/support">
      <trustedlogin-grant
        namespace="your-namespace"
        name="trustedlogin"
        ongranted={ ( event ) => console.log( 'Access granted to', event.detail.siteUrl ) }
      />
      <button type="submit">Send</button>
    </form>
  );
}
```

**React 18** sets attributes but does not attach listeners for custom events, so use a `ref`. React 18 writes `disabled={false}` as `disabled="false"`; the element reads `"false"` as off.

```jsx
import { useEffect, useRef, useState } from 'react';
import '@trustedlogin/grant-access';

// send() is your own function that posts the form data to your help desk.
export function SupportForm( { send } ) {
  const ref = useRef( null );
  const [ value, setValue ] = useState( '' );

  useEffect( () => {
    const el = ref.current;
    const onChange = ( event ) => setValue( event.detail.value );

    el.addEventListener( 'change', onChange );

    return () => el.removeEventListener( 'change', onChange );
  }, [] );

  return (
    <form onSubmit={ ( e ) => { e.preventDefault(); send( { trustedlogin: value } ); } }>
      <trustedlogin-grant ref={ ref } namespace="your-namespace" name="trustedlogin" />
      <button type="submit">Send</button>
    </form>
  );
}
```

If you send the form with `fetch` instead of a normal post, read the value from the `granted` or `change` event, from `element.value`, or with `new FormData( form )`.

## Attributes {#attributes}

| Attribute | Default | What it does |
|---|---|---|
| `namespace` | (required) | Your TrustedLogin namespace. |
| `name` | `trustedlogin` | Name of the hidden input the form submits. |
| `value` | | A stored value to show when the element first loads, for example after a failed form validation. A value with a key shows the granted state. |
| `vendor` | `Support` | Your company name, used in "Acme Support has access to …". |
| `form` | | ID of a form the hidden input belongs to, when the element is outside it. |
| `disabled` | | Turns off the inputs and buttons. `disabled="false"` counts as off. |
| `revoke-timeout` | `15000` | Milliseconds to wait for the customer's site to confirm a revoke. |
| `debug` | | Logs dropped messages, the WordPress folder lookup (what it found, or why it failed, and where the popup moved) and which address the next try uses to the console. It never logs the access key. `debug="false"` counts as off. |
| `text-*` | English | Any label. See [Labels and translation](#labels-and-translation). |
| `state` | | Set by the element: `idle`, `granting`, `granted` or `revoking`. Use it in CSS. |

## Properties and methods {#properties-and-methods}

| Name | What it is |
|---|---|
| `value` | The stored value (get), or restore one without firing events (set). |
| `siteUrl` | The site URL of the current grant. Read only. |
| `grantKey` | The access key, or an empty string. Read only. (Not `accessKey`: that is the browser's keyboard shortcut property on every element.) |
| `state` | `idle`, `granting`, `granted` or `revoking`. Read only. |
| `strings` | An object of label overrides. Wins over `text-*` attributes. |
| `disabled`, `debug` | Booleans. Setting one sets or removes the attribute. |
| `name`, `namespace`, `vendor` | Strings. Setting one sets the attribute; `null` removes it. |
| `reset()` | Clears the URL, key and messages, and stops a grant or revoke in progress (closes its popup and ignores later replies). It does not revoke access on the customer's site. |
| `text( key )` | The label the element shows for a key. |

A framework may set `value`, `strings` or the properties above before the element's script has loaded. The element reads them when it starts.

## Events {#events}

All events are `CustomEvent`s that bubble and cross shadow DOM boundaries (`composed`).

| Event | `event.detail` | When |
|---|---|---|
| `granted` | `{ siteUrl, key, value, source }` | The customer granted access. `source` is `'popup'`, or `'manual'` when they pasted the key. |
| `revoked` | `{ siteUrl, value, confirmed }` | The key was removed. `value` is now the site URL alone. `confirmed` is `false` when the customer's site never confirmed the revoke (see `revoke-timeout`). |
| `change` | `{ value }` | The stored value changed (after `granted` or `revoked`). |
| `grant-error` | `{ code, message, … }` | Something needs the customer's attention. The element also shows `message`. |

Error codes:

| `code` | Meaning |
|---|---|
| `invalid-url` | The site URL is not an `http://` or `https://` address (a bare host name gets `https://` added first), or it contains the link symbol U+1F517. |
| `popup-blocked` | The browser blocked the popup. The element shows a link that opens the page in a new tab (`detail.url`). On a grant, it also shows a box to paste the key. On a revoke, it shows only the link, and the message asks the customer to revoke in the new tab. |
| `popup-closed` | The popup closed before the customer's site replied. On a grant, the element shows the box to paste the key. On a revoke, it shows no box, and the message asks the customer to click Revoke Access again. When a grant window closes after the site said the grant started, there is no `popup-closed` error, but the box to paste the key still shows, because the grant may have finished. |
| `reply-ambiguous` | A tab replied, and more than one blocked attempt on this page could have opened it: two fields for two WordPress installs on the same domain (`example.com/one` and `example.com/two`), including a field that has stopped waiting or left the page while its tab may still be open, or one field that offered links at two addresses (its address changed after its link was clicked, or a second click while popups were blocked offered the site root). A reply does not say which link opened it, so the field does not take it. On a grant, the element shows the box to paste the key. On a revoke, the revoke times out and the key is cleared. |
| `grant-failed` | The customer's site reported an error. `message` is its text and `clientCode` its code. |
| `key-missing` | The customer's site reported a grant without a key. |
| `manual-key-missing` | The customer pressed "Use this key" with the box empty. |
| `revoke-failed` | The customer's site reported a revoke error. |
| `revoke-timeout` | The customer's site did not confirm the revoke in time. The element removes the key anyway, fires `revoked` with `confirmed: false`, and tells the customer to check the Users screen on their site. |

## The stored value {#stored-value}

The form receives one string with the site URL and the access key:

```text
<site URL> 🔗 <access key>
```

- The separator is a space, the link symbol U+1F517 (`\u{1F517}`), and a space.
- The site URL is what the customer typed, trimmed, with `https://` added when they typed a bare host name such as `customer.example`. A subfolder or a pasted `/wp-admin/` path stays as typed. The key is the access key from the Client SDK.
- Before any grant, the value is empty. After a revoke, the value is the site URL alone, with no separator.

Example: `https://customer.example 🔗 1f0e…9c2a`

:::important

Any form that sends access keys to the TrustedLogin Connector must use this format. The Connector splits the value on the first U+1F517 and trims both halves.

:::

To do the same in JavaScript:

```js
import { parseValue, formatValue } from '@trustedlogin/grant-access';

parseValue( 'https://customer.example 🔗 abc123' );
// { siteUrl: 'https://customer.example', accessKey: 'abc123' }

formatValue( 'https://customer.example', 'abc123' );
// 'https://customer.example 🔗 abc123'
```

In PHP:

```php
list( $site_url, $access_key ) = array_map( 'trim', explode( "\u{1F517}", $value, 2 ) + array( '', '' ) );
```

## Revoke and the allowed hosts {#revoke-and-the-allowed-hosts}

Grant and revoke reach your page in different ways.

- **Grant**: the Client SDK posts `granted` straight to the `origin` in the popup's URL. This works from any host.
- **Revoke**: the Client SDK removes the support user, then reloads the popup with `?revoked=1`. Before it posts `revoked`, it checks the host of the `origin` against a list of allowed hosts. If the host is not on the list, it drops `origin`, and no `revoked` message reaches your page.

The allowed hosts are the hosts of these Client SDK settings, plus the customer's own site:

- `vendor/website`
- `vendor/support_url`

To allow another host, the plugin or theme that includes the Client SDK adds its URL with this filter. Replace `{ns}` with your namespace:

```php
add_filter( 'trustedlogin/{ns}/login_feedback/allowed_referer_urls', function ( $urls ) {
    $urls[] = 'https://help.example.com';
    return $urls;
} );
```

The Client SDK compares hosts only, then posts `revoked` to the origin of the URL on the list. So the allowed URL must have the same scheme and port as the page with your form: `https://help.example.com` does not reach a form on `http://help.example.com:8080`.

When your form's host is not allowed, the element waits `revoke-timeout` milliseconds, then removes the key and asks the customer to check their site (the `revoke-timeout` error). The support user was most likely removed, but the element cannot confirm it.

## WordPress in a subfolder {#subfolder-installs}

The popup opens `wp-login.php` under the address the customer typed. A site at `https://example.com/blog` gets `https://example.com/blog/wp-login.php`. Before it adds `wp-login.php`, the element cleans up the address:

- It drops the query, the `#` part and any trailing slash.
- It cuts a pasted WordPress path and everything after it: `/wp-admin…`, `/wp-login.php…`, `/wp-json…`, `/index.php…`, `/xmlrpc.php…` and `/wp-signup.php…`. So `https://example.com/blog/wp-admin/options.php` opens `https://example.com/blog/wp-login.php`.

The stored value keeps the address as the customer typed it.

### WordPress in its own folder {#own-folder}

Some sites keep the WordPress files in their own folder: the site is at `https://example.com`, but WordPress is at `https://example.com/wp`. Bedrock and similar setups work this way. On these sites, `https://example.com/wp-login.php` with the Grant Access query shows a "Page not found" page.

To handle this, the element opens the popup at the address the customer typed and, at the same time, asks the site's REST API where WordPress is installed (`/?rest_route=/`, which works with any permalink setting). When the answer is a different folder on the same site, the element moves the popup there before the customer does anything in it. The request sends no cookies and gives up after 3 seconds.

:::note

This does not work when the site blocks its REST API for visitors who are not logged in, as some security plugins do. The popup then shows the site's "Page not found" page. When the customer closes it, the element asks them to open their WordPress dashboard and paste its address from the browser's address bar. The element cuts a dashboard address (anything from `/wp-admin` on) back to the WordPress folder, so `https://example.com/wp/wp-admin/index.php` opens `https://example.com/wp/wp-login.php`.

This cut needs `/wp-admin` in the address. On a site where a security plugin renamed the admin folder, the pasted address keeps the renamed path and the grant window shows "Page not found" again. The customer then needs to type the address of the folder WordPress is in, such as `https://example.com/wp`.

:::

### Sites that hide the login page {#hidden-login-page}

Some security plugins move the login page to another address: WPS Hide Login, and All In One WP Security when its "Rename login page" setting is on. On these sites, `wp-login.php` shows "Page not found".

The popup shows the Grant Support Access screen when all of these are true:

- The plugin or theme on the customer's site includes Client SDK 1.12.0 or later.
- The customer is already logged in to their site in the same browser, as someone who can add users, such as an administrator.
- Your form is on the website set as `vendor/website` in the Client SDK. `www.` makes no difference, but another subdomain or port counts as a different site.

Otherwise the popup shows "Page not found", whatever address the customer types. Ask the customer to log in to their site, then click **Grant Access** again.

They can also grant access in their WordPress dashboard, at `https://example.com/wp-admin/admin.php?page=grant-{ns}-access` (replace `{ns}` with your namespace). When they close the popup, the element shows a box where they can paste the access key.

## How replies are checked {#how-replies-are-checked}

The element opens `<site address>/wp-login.php?action=trustedlogin&ns=<namespace>&origin=<your page's origin>`, and adds `&revoking=true` for a revoke. The Client SDK on the customer's site posts its replies only to the origin in `origin`.

The element accepts a reply only when:

- its origin (scheme, host and port) matches the origin of the site URL the customer entered (the path does not matter here, because a reply only includes its origin), and
- it came from the popup this element opened. When the popup was blocked and the customer used the fallback link, the first window that replies is adopted, unless another element on the page already claimed it. A reply includes its origin but leaves out the WordPress folder, so when another blocked attempt on the page, for a different folder on the same domain, could have opened that window, no element takes the reply. The element reports `reply-ambiguous` and, on a grant, shows the box to paste the key.

Each element on a page opens its own popup and accepts only its own replies.

## Labels and translation {#labels-and-translation}

Every label has an English default. Override any of them with a `text-*` attribute, or with the `strings` property:

```html
<trustedlogin-grant namespace="acme" text-grant-access="Dar acceso" text-site-url-label="URL de su sitio"></trustedlogin-grant>
```

```js
document.querySelector( 'trustedlogin-grant' ).strings = {
  grantAccess: 'Dar acceso',
  siteUrlLabel: 'URL de su sitio',
};
```

The attribute for a key is `text-` plus the key in lowercase with dashes: `popupClosedEarly` is `text-popup-closed-early`. The keys are `siteUrlLabel`, `placeholder`, `grantAccess`, `granting`, `revokeAccess`, `revoking`, `hasAccessToSite`, `vendorName`, `accessRevoked`, `invalidUrl`, `popupBlocked`, `openManually`, `popupBlockedRevoke`, `openManuallyRevoke`, `popupClosedEarly`, `keyMissing`, `grantFailed`, `revokeFailed`, `revokeTimeout`, `manualKeyLabel`, `manualKeyHint`, `manualKeySubmit` and `manualKeyMissing`. The package README lists each default.

## Styling {#styling}

The element draws its controls in shadow DOM, so your page's CSS does not change them by accident. Change them on purpose with CSS custom properties and `::part()`, or start from a theme.

### Themes {#themes}

The package includes themes built from the properties and parts below. Each one is a single CSS file. Copy it into your stylesheet and change what you like.

- **TrustedLogin** looks like the Grant Access field the TrustedLogin Connector adds to Gravity Forms: the same lock, sizes, spacing and colors. It keeps that field's light input border (1.5:1 against white, below the 3:1 WCAG 2.2 AA asks for). Set `--tl-grant-border: #8c8f94` to meet it.
- **Minimal** and **Dark** meet WCAG 2.2 AA contrast for every color pair.

| [TrustedLogin](https://github.com/trustedlogin/grant-access/blob/main/examples/themes/trustedlogin.css) | [Minimal](https://github.com/trustedlogin/grant-access/blob/main/examples/themes/minimal.css) | [Dark](https://github.com/trustedlogin/grant-access/blob/main/examples/themes/dark.css) |
|---|---|---|
| ![TrustedLogin theme: the TrustedLogin lock beside the site URL field and a navy Grant Access button; once granted, a green ring and check around the lock](/img/connector/grant-access/theme-trustedlogin.png) | ![Minimal theme: square corners, ink-colored button, no fills](/img/connector/grant-access/theme-minimal.png) | ![Dark theme: slate fields, a sky blue button](/img/connector/grant-access/theme-dark.png) |

To build your own:

```css
trustedlogin-grant {
  --tl-grant-button-bg: #0b5cff;
  --tl-grant-button-text: #fff;
  --tl-grant-radius: 8px;
}

trustedlogin-grant::part(button) { text-transform: uppercase; }
trustedlogin-grant[state="granted"]::part(status) { font-weight: 600; }
```

Parts: `container`, `label`, `row`, `input`, `button`, `status`, `error`, `fallback`, `fallback-link`, `manual`, `manual-label`, `manual-hint`, `manual-input`, `manual-button`. The package README lists every custom property.

The element works on pages whose Content Security Policy blocks inline `<style>` elements.

## Browser support {#browser-support}

The element works in Chrome 80, Edge 80, Firefox 78, Safari 14.1, and every later version.

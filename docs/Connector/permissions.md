---
title: Permissions
sidebar_position: 2
description: Choose which WordPress roles can log in to customer sites, see login activity, and send or manage secrets with the TrustedLogin Connector.
---

# Permissions

The **Permissions** page controls what each WordPress role on your support site can do in the TrustedLogin Connector. Administrators always have every permission. On a new install, all other roles start with none.

The page requires version 2.0 or later of the Connector plugin.

## Change a role's permissions {#change-permissions}

You need to be an administrator to change permissions.

1. Log in to the WordPress site where you run the Connector.
2. In the WordPress sidebar, click **TrustedLogin**, then click **Permissions**.
3. Find the row for the role.
4. Click **Granted** or **Denied** under the permission you want to change. The change is saved right away.

![The Permissions page, with a row for each role and a Granted or Denied switch for each permission. The Support Agent role can sign in to client sites.](/img/connector/permissions/permissions.png)

The number under a role's name shows how many users have that role. Click it to see who they are.

### Confirm a grant {#confirm-grant}

If a role can't edit other people's posts, WordPress treats it as a role with little access. Author, Contributor, Subscriber, and most custom support roles work this way. When you give one of these roles any permission except **Create secrets**, a **Confirm grant** box opens.

Type the role's short name, which the box shows you, then click **Grant**.

![The Confirm grant box, which asks you to type support_agent before you can click Grant.](/img/connector/permissions/confirm-grant.png)

## What each permission allows {#what-each-permission-allows}

| Permission | What people with the role can do |
| --- | --- |
| **Sign in to client sites** | Log in to customer sites from the **Access Key Log-In** page. The role also needs to be [picked for your team](#log-in-to-customer-sites). |
| **View login activity** | Open the **Login Activity** page and see support logins for the teams their role supports. In version 2.1.0 and later, the page also shows [why a login failed](./troubleshooting.md#login-failed). |
| **Create secrets** | Send [one-time secrets](./secrets.md). They can't see a secret again after they create it. |
| **Manage secrets** | See the list of secrets and its history, and revoke secrets. To send secrets too, the role also needs **Create secrets**. |

People only see the TrustedLogin pages they have permission to use. If a role has no permissions, **TrustedLogin** doesn't appear in the WordPress sidebar.

Only administrators can open the **Settings**, **Teams**, and **Permissions** pages. You can't give another role access to them.

## Let a role log in to customer sites {#log-in-to-customer-sites}

A role needs two settings before its users can log in to customer sites:

1. **Pick the role for your team.** Click **TrustedLogin**, then **Teams**. Click **Edit** next to your team and add the role under **What Roles Provide Support?**
2. **Grant the permission.** If the role doesn't have it, the form says so, for example "Editor can't sign in to client sites yet." Click **Allow Editor to sign in**.

   ![The team form with Editor picked. A message says Editor can't sign in to client sites yet, above an Allow Editor to sign in button.](/img/connector/permissions/allow-role.png)

3. Click **Update Team**.

You can also grant the permission on the **Permissions** page: in the role's row, click **Granted** under **Sign in to client sites**. The team form has no button for this in version 2.0.4 and earlier, so use the **Permissions** page there.

Picking a role for your team doesn't grant the permission, so do both. Administrators have the permission already, but the **Administrator** role still needs to be picked for the team. New teams start with it picked.

When you update the Connector from version 1 to version 2, the roles you already picked for your teams get **Sign in to client sites** automatically. Roles you pick after the update don't.

## Fix a login error {#fix-a-login-error}

**"You do not have permission to complete access-key login. Contact an administrator."**

The person's role is picked for the team but doesn't have the permission. Grant **Sign in to client sites** to the role on the **Permissions** page.

**"You do not have a role that is allowed to provide support for this team."**

The person's role isn't picked for the team. Add the role under **What Roles Provide Support?** in the team's settings.

## Permission names for developers {#for-developers}

Each permission is a WordPress capability that the Connector adds to the role:

| Permission | Capability |
| --- | --- |
| **Sign in to client sites** | `trustedlogin_access_key_login` |
| **View login activity** | `trustedlogin_view_activity` |
| **Create secrets** | `trustedlogin_create_secret` |
| **Manage secrets** | `trustedlogin_manage_secrets` |

To run code when a permission changes, use the [`trustedlogin/connector/capabilities/changed`](./hooks.md#capabilities-changed) action.

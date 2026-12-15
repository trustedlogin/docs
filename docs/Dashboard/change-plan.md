---
sidebar_label: Change or cancel your plan
sidebar_position: 8
description: See what each TrustedLogin plan includes, then upgrade, switch to annual billing, downgrade, or cancel.
---

# Change or cancel your plan

You can switch plans or cancel on the **Billing** page in the TrustedLogin Dashboard. Only team **owners** and **admins** can see it.

## What each plan includes

| Plan | Customer sites per month | Support logins per month | Price |
| --- | --- | --- | --- |
| **Free** | 1 | 5 | $0 |
| **Support** | 25 | 150 | $49 per month or $490 per year |
| **Growth** | 100 | 500 | $99 per month or $990 per year |
| **Scale** | 500 | 2,000 | $249 per month or $2,490 per year |
| **Enterprise** | Custom | Custom | From $499 per month |

- **A site counts once per month**, however many times its owner grants you access.
- **A login counts each time** someone on your team starts a support session.

[Slack notifications](slack-notifications.md) and owning more than one team need Growth, Scale, or Enterprise. The [pricing page](https://www.trustedlogin.com/pricing/) compares everything else.

## What happens when you reach a limit

On these plans, you're never charged extra for going over. TrustedLogin pauses what you've run out of until you upgrade or your billing month resets:

- **At the login limit**, your team can't log in to customer sites. Customers can still grant access, and those grants are waiting for you when logins resume.
- **At the site limit**, new customer sites can't connect. Sites that already connected this month keep working.

Owners and admins get an email at 80% of each limit and another at 100%. If your team uses [Slack notifications](slack-notifications.md), the same messages go to your channel.

The card at the top of the **Billing** page shows how much you've used this month.

## Upgrade or switch plans

1. Click **Billing** in the sidebar.
2. Under **Choose your plan**, pick **Monthly** or **Annual**. With annual billing, you pay for 10 months and get 12.
3. Click the button on the plan you want, such as **Upgrade to Growth**.

If this is your first paid plan, Stripe's checkout page opens so you can enter your card. If you already pay for a plan, the switch happens right away. Your next invoice includes the price difference for the rest of your billing period.

For Enterprise, click **Request Enterprise access** and [tell us about your team](request-enterprise-access.md).

## Start a free trial

Your first paid plan starts with a 14-day trial. You enter your card at checkout, and nothing is charged until the trial ends.

The 14 days start when your Connector plugin connects to TrustedLogin. If you pick a plan before you [install the Connector](install-connector.md), the trial waits for you. If it's already connected, the trial starts right away.

We email the team owner seven days before the trial ends and again the day before. To avoid being charged, switch to Free before the trial ends.

## Cancel your plan

To cancel, switch to the Free plan:

1. Click **Billing** in the sidebar.
2. On the **Free** plan, click **Switch to Free**.
3. Tell us why you're leaving, if you'd like to. Both questions are optional.
4. Click **Switch to Free** again to confirm.

You keep your current plan until the end of the billing period you've paid for, or until your trial ends. Your team then moves to the Free plan, and your card isn't charged again.

### Change your mind

Until your plan ends, the **Billing** page shows the end date and a **Reactivate** button. Click it to keep your plan.

## Update your card or find an invoice

Click **Billing portal** on the **Billing** page. Stripe's billing page opens, where you can change your card and download invoices. The button turns on after your first paid plan.

## If you're on an older plan

Some plans are no longer sold. If you're on one, the **Billing** page shows a **Grandfathered** label next to your plan's name, and you keep your price and limits.

- **Solo, Team, and Agency**: logins over your limit are paid for with [credits](buy-credits.md).
- **Free**, if you joined before the current plans: you keep 3 sites and 10 logins per month.

You can't go back to an older plan after you leave it, so compare the limits before you switch.

If you have credits when you change or cancel your plan, they pay for extra logins until the plan ends. The plans we sell now don't use credits, so [ask us for a refund](buy-credits.md#refunds) of what you paid for and didn't use.

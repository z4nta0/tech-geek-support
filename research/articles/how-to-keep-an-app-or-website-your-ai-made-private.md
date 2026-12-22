---
title: How to Keep an App or Website Your AI Made Private
slug: how-to-keep-an-app-or-website-your-ai-made-private
topic: Understanding Tech
summary: Your AI made an app or website that holds private information? Here is how to put it online with a sign-in page in front.
reading_minutes: 8
researched: 2026-12-20
---

You asked an AI for a budget tracker, a family address book, or a chore chart for the kids. It gave you some files and said it was done. Now what?

This guide is for people who made something **for themselves or their family**, not for developers. It covers the cheap, easy ways to use it on a computer, phone, or tablet while keeping it private. Putting an app in the official app stores is a longer process, and you don't need it for something only you will use. If you'd like other people to find your app, [How to Put an App Your AI Made in the App Stores](/articles/how-to-put-an-app-your-ai-made-in-the-app-stores) explains what it takes.

> **Nothing private in your app?** If it's a simple tool, such as a calculator, a converter, or a game, you don't need a lock. [The Easy Way to Use an App or Website Your AI Made](/articles/the-easy-way-to-use-an-app-or-website-your-ai-made) shows simpler ways to put it online, and how to turn it into a real app for your computer or phone.

**The short version:** for most people, the best choice is a website. Put it online, lock it so only you can open it, and add it to your home screen. It works on every device, and it can be free.

## First, find out what you have

Look at the files the AI gave you:

- **A file ending in `.html`**, often named `index.html`, maybe with a few others beside it. This is a finished website, and the easiest kind to use.
- **A folder with many files, including one called `package.json`.** This is usually the app's source code, like a recipe rather than the meal. It has to be **built** (turned into finished files) before you can use it.
- **A file ending in `.exe` or `.msi`** (Windows), **`.dmg` or `.app`** (Mac), or **`.apk`** (Android). This is a finished app for that one kind of device.
- **No files, just a link.** Some tools, such as Lovable and Replit, can put your app online for you. Skip to "Keep it private," because you still need to check who can open it.

Not sure? Ask the AI that made it:

`I'm not a developer. Is this ready to use, or does it need to be built first? If it needs building, please build it, or give me the exact steps for my computer. Does it need a server or a database, or only files?`

> **Tip:** An AI you chat with in a browser often gives you only the source code. AI tools that run on your computer, such as Claude Code, Codex, or Cursor, can usually do the building for you.

## Try it on your computer

If you have an `.html` file, double-click it. It opens in your browser, even without the internet, unless the app needs to go online for something. If that's all you need, you're done. Keep the files together in one folder, and bookmark the page.

If the page is blank, it probably needs to be built or put online first. Tell the AI exactly what you see.

## Put it online

Once it's online, you can open it from any device. One of the simplest free ways is **Cloudflare Drop**, part of a service called Cloudflare.

> **Tip:** Cloudflare can be confusing. It's made for developers and the people who run large networks, so it's full of pages, tabs, and settings you'll never need, and they move around from time to time. If something here doesn't work, or you can't find what I describe, ask the AI tool you like best for help. Tell it what you're trying to do, and give it a screenshot of what you see. Just make sure the screenshot doesn't show any passwords, codes, or card numbers.

Cloudflare Drop takes a finished website as a folder or a ZIP file:

1. Go to `cloudflare.com/drop` in your browser.
2. Drag your website's folder onto the page. The folder should have `index.html` in it. If your project was built, use the finished folder, often called `dist`, `build`, or `out`, rather than the whole project.
3. Accept the terms, and wait for the message that your site is ready.
4. Click **Claim**, and sign in or create a free account. If you don't finish claiming it within an hour, the site is deleted.
5. **New to Cloudflare?** Open the email it sends you, and click the link to verify your address before you go on. Until you do, the next step keeps failing.
6. A few screens later, you'll see a second **Claim** button. This is the one that attaches the site to your account, so don't stop before you've clicked it.

**Netlify Drop** (`app.netlify.com/drop`) works much the same way and is also free to start. But its password protection needs a paid plan, about $20 a month, so Cloudflare is the better fit for something private.

Both are for websites made only of files. If the AI says yours needs a server or a database, ask it whether a simpler version would do the job.

### Keep it private

Until you lock it, **anyone who has the address can open your site**. A long, odd address isn't a lock. In 2026, security researchers found more than 5,000 AI-made apps online with almost no protection, and many showed people's private information.

On Cloudflare, you can put a sign-in page in front of everything you upload with a feature called **Access**, which is free for small groups:

1. In your Cloudflare dashboard, click **Workers & Pages** in the menu on the left.
2. On the right side of the page, find **Cloudflare Access**, and turn on its switch.
3. If Cloudflare asks you to set up **Zero Trust**, the service that runs the lock, pick a team name, which can be anything, and the **Free** plan. It asks for a payment card, but you won't be charged.
4. Under **Scope**, choose **All traffic**, so the whole site is covered.
5. Click **Add policy**, and choose **Cloudflare account**, which allows only people on your own account.
6. Under **Session duration**, pick how long you stay signed in. The longest choice is **7 days**.
7. Click **Apply Access**.

### Open your site and test the lock

1. On the **Workers & Pages** page, click your site's name.
2. On the **Overview** tab, click the blue **Visit** button in the upper right. If you don't see it, refresh the page. Your site opens in a new tab.
3. Click the address at the top of that tab, and copy it. This is your site's address, so save it somewhere.
4. Open a private window, which forgets that you're signed in. In Chrome or Edge, press **Ctrl + Shift + N**. In Firefox, press **Ctrl + Shift + P**. On a Mac, use **Command** in place of **Ctrl**, and Safari uses the same keys as Chrome.
5. Paste the address into the private window, and press **Enter**.

You should see a sign-in page, not your app. Sign in with your Cloudflare account to get in. **If your app appears right away, it isn't locked**, so go back and check that the **Cloudflare Access** switch is on and set to **All traffic**.

If you used a tool that puts the app online for you, look in its sharing or publishing settings for a choice such as "private" or "only me," and test it the same way.

> **Tip:** Don't rely on a password screen the AI built into the page itself. On a simple website, anyone with a little know-how can get around it. The lock has to come from the service that hosts your site.

### Letting family in too

Right now, only you can get past the sign-in page. Cloudflare can let other people in too, for example by emailing a one-time code to the addresses you choose. It's possible, but setting it up is fairly technical, with several settings in different places that all have to fit together, so I haven't walked through it here.

If you want to try it, ask the AI tool you like best to walk you through it one step at a time, and give it a screenshot whenever you're not sure what you're looking at:

`My website is on Cloudflare Workers, locked with Cloudflare Access so only my Cloudflare account can open it. I'm not a developer. Please walk me through letting a few family members in with their email addresses, one step at a time.`

### Know where your information is saved

Many small AI-made apps save what you enter **in the browser you're using**, not online. That's good for privacy, but it means:

- What you type on your phone won't show up on your computer.
- Clearing your browser's data can erase everything.

Ask the AI: `Where does this app save my information, and can you add buttons to export and import a backup?`

## Add it to your device like an app

Once your site is online, you can give it its own icon and window. It costs nothing, and there are no security warnings to click through. The exact words can vary a little with your version.

- **iPhone and iPad**: open the site in **Safari**, tap the **Share** button, tap **Add to Home Screen**, leave **Open as Web App** on if you see it, and tap **Add**.
- **Android**: open the site in **Chrome**, tap the three dots, and tap **Add to Home screen** or **Install app**.
- **Windows**: in **Edge**, click the three dots, then **Apps**, then **Install this site as an app**. In **Chrome**, click the three dots, then **Cast, save, and share**, then **Install page as app**.
- **Mac**: in **Safari**, click **File**, then **Add to Dock**. Chrome works the same way as on Windows.

For most homemade apps, this is all you'll ever need.

## Or keep it on your own device

A real app that stays on your computer or phone never goes online at all, which is private in its own way. Packaging one is the same whether your app holds private information or not, so [The Easy Way to Use an App or Website Your AI Made](/articles/the-easy-way-to-use-an-app-or-website-your-ai-made) covers it for Windows, Mac, and Android, and explains why iPhone and iPad have no cheap, easy way.

## Stay safe

- **Only click past security warnings for an app you made yourself.** If someone sends you an app file, treat it like any other surprise. [How to Check If an Email Attachment Is Safe](/articles/how-to-check-if-an-email-attachment-is-safe) shows how to check one.
- **Keep very private things out of it**: passwords, Social Security numbers, card numbers, and medical records. A homemade app hasn't been tested the way a bank's has.
- **Look out for secret keys.** If your app uses an AI service, maps, or another online account, it may hold an **API key**, which works like a password that can run up charges on your account. Ask the AI: `Are there any API keys or passwords in these files that visitors could see?` If there are, don't put it online until that's fixed.
- **Keep a copy** of the files the AI gave you. You'll need them to make changes later.
- **Sharing it with other people?** If strangers will use it, or it will hold anyone else's information, have someone with experience look it over first.

## If you have more questions

Stuck with a folder of files and no idea what's next? Tell me which AI tool you used, the names of the files it gave you, and which device you want to use it on. Please leave out any passwords or keys. Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

---

## Research notes (not published)

- **Why this topic**: Requested by the owner on 2026-12-20: many people now make apps and websites with AI for their own use and don't know what to do with the files. Covers going online (locked), Windows, Mac, iPhone, iPad, and Android by the cheap, easy routes. The owner may write about the official app stores separately.
- **Disclosure**: This draft was written with Claude, made by Anthropic, which makes Claude Code, one of the tools named as an example.
- **Sources** (2026-12-20). Read in full by a helper agent:
  - [Cloudflare, protect a Worker with Access](https://developers.cloudflare.com/workers/configuration/cloudflare-access/): the Access tab steps, the "Cloudflare account" choice, and the Zero Trust requirement.
  - [Classmethod, Cloudflare Drop](https://dev.classmethod.jp/en/articles/deploy-static-site-with-cloudflare-drop/) and [Cloudflare Drop explained](https://javaid.dev/cloudflare-drop-explained/): the steps, the one-hour limit, and a claimed site becoming a Workers & Pages project.
  - [netli.fyi, Netlify Drop passwords](https://netli.fyi/blog/password-protect-netlify-drop-site): password protection on Pro ($20 a month) and up, as of July 2026.
  - [Android Developers Blog](https://android-developers.googleblog.com/2026/03/android-developer-verification.html) and [9to5Google](https://9to5google.com/2026/08/18/google-gradually-rolling-out-androids-advanced-sideloading-ahead-of-developer-verification/): the one-day wait; enforcement from September 30, 2026 in Brazil, Indonesia, Singapore, and Thailand, and worldwide in 2027. Also free accounts for hobbyists, for up to 20 devices, left out as more than most readers need.
- **Sources read only as search summaries**:
  - [Cloudflare Access](https://www.cloudflare.com/en-au/products/cloudflare-access): free for teams under 50.
  - [Axios](https://axios.com/2026/05/07/loveable-replit-vibe-coding-privacy) and [eWeek](https://www.eweek.com/news/ai-vibe-coding-apps-data-leaks/): the RedAccess finding of more than 5,000 AI-made apps with almost no protection, about 40% showing sensitive data.
  - [Apple, compare memberships](https://developer.apple.com/support/compare-memberships/) and [developer forums](https://developer.apple.com/forums/thread/761325): free installs through Xcode expire after 7 days.
  - [Apple, open apps safely](https://support.apple.com/en-au/102445): Open Anyway. [MDN, installing web apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_Installable): Chrome, Edge, and Safari can install any website. [MacRumors, iOS 26 Safari](https://www.macrumors.com/guide/ios-26-safari-features/): Open as Web App.
  - [Microsoft, Smart App Control](https://support.microsoft.com/windows/smart-app-control-faq-285ea03d-fa88-4d56-882e-6698afdb7003): no way to allow a single app.
- **Judgment calls**: the website route is recommended first because it's the only one that works on every device, including iPhones. Cloudflare Drop is recommended over Netlify Drop because the lock is free.
- **Two ways to lock a Cloudflare site** (checked at the owner's review, 2026-12-20): Google's AI suggested uploading to Cloudflare Pages and making an Access application for the `pages.dev` address. Cloudflare's docs say [new static sites should use Workers](https://developers.cloudflare.com/pages/get-started/direct-upload/), where Drop puts them, and that on Pages each upload also gets [its own public address](https://developers.cloudflare.com/pages/configuration/preview-deployments/) that a lock on the main one doesn't cover. The Worker's Access tab with "All traffic" covers every address, so the article keeps that route. From the same answer, confirmed in the docs: the [card is required but not charged](https://developers.cloudflare.com/cloudflare-one/setup/) on the free plan, and [One-time PIN](https://developers.cloudflare.com/cloudflare-one/identity/one-time-pin/) emails a code to allowed addresses (it's no longer on by default).
- **Tried by the owner** (2026-12-20): claiming a dropped site takes two Claim buttons, the second attaching it to an account, and attaching keeps failing for a new account until its email address is verified. On a new Cloudflare account with a dropped site, there was no Access tab under Workers & Pages. The Security tab led into Zero Trust setup and choosing a plan. Cloudflare's docs name only an Access tab, and say to finish Zero Trust setup and then return to the Worker. The owner's screenshots confirm the wording of the dialog. On the site's own Security tab, clicking Apply Access did nothing, with no console error. The site's Security tab showed "No public URL", so a missing workers.dev address is the first suspect, but no Cloudflare page says one is needed. A [community thread](https://community.cloudflare.com/t/cannot-protect-worker-with-access-control/961931) reports the same symptom (seen only as a search summary). The account-wide Cloudflare Access switch on the Workers & Pages page opened the same dialog, and there Apply Access worked, so the article uses the switch. The site then had a Visit button on its Overview tab. It appeared only after refreshing the page, with no address to turn on by hand. The private window showed the sign-in page, and signing in with the Cloudflare account opened the site. It also worked from a phone's home screen. The tip about Cloudflare being confusing, and asking an AI tool with screenshots, was added at the owner's request.
- **Left out at the owner's request** (2026-12-20): letting family in with an emailed code. It means turning on One-time PIN, making a separate policy of allowed addresses, and attaching it to the lock, and the owner, who tried it, found it too much for normal users.
- **Unchecked, worth trying on real devices**: Capacitor as the Android tool (general knowledge); the Chrome and Edge menu wording; the SmartScreen and Android install wording; Electron's file size; and every Mac step. The $99 Apple price is from general knowledge.
- **Revised** (2026-12-21, at the owner's request): retitled from "How to Use an App or Website Your AI Made for You" to "How to Keep an App or Website Your AI Made Private", with a new summary, now that "The Easy Way to Use an App or Website Your AI Made" covers apps with nothing private in them. Each article opens with a note linking to the other. The Windows, Mac, Android, iPhone, and iPad app section moved to the new article, since packaging an app is the same either way, and a short section here points to it. Its address also changed, from `/articles/how-to-use-an-app-or-website-your-ai-made` to match the new title, with no redirect: the owner judged one day live too little to matter. A tip now says letting family in is possible but technical, and suggests asking an AI tool to walk through it, at the owner's request.
- **Will date quickly**: Android's rules, Netlify's and Cloudflare's plans, and every menu name.
- **Media suggestions**: a folder of AI-made files with `index.html` and `package.json` pointed out; Cloudflare Drop's page; an iPhone's Add to Home Screen sheet.

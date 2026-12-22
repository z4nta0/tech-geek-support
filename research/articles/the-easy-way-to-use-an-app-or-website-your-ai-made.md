---
title: The Easy Way to Use an App or Website Your AI Made
slug: the-easy-way-to-use-an-app-or-website-your-ai-made
topic: Understanding Tech
summary: Your AI made a handy app or website with nothing private in it? Here are the easy, free ways to put it online and use it.
reading_minutes: 12
researched: 2026-12-21
---

You asked an AI for a tip calculator, a packing list, a unit converter, or a simple game for the grandkids. It gave you some files and said it was done. Now what?

This guide is for people who made something **for themselves or their family**, not for developers. It covers the cheap, easy ways to use it on a computer, phone, or tablet. Putting an app in the official app stores is a longer process, and you don't need it for something only you will use. If you'd like other people to find your app, [How to Put an App Your AI Made in the App Stores](/articles/how-to-put-an-app-your-ai-made-in-the-app-stores) explains what it takes.

> **Does your app hold private information?** This guide puts your app online where anyone with the address can open it. If it holds anything personal, such as your budget, health notes, or family details, read [How to Keep an App or Website Your AI Made Private](/articles/how-to-keep-an-app-or-website-your-ai-made-private) instead. It shows how to put a sign-in page in front of it.

## Is it okay for anyone to see?

An app is fine to put online without a lock when:

- **It's a tool, not a record.** A calculator, a converter, a timer, a checklist maker, or a game.
- **Nothing private is written into the files.** No names, addresses, phone numbers, account numbers, passwords, or keys.
- **What you type stays on your device.** Many small AI-made apps save what you enter **in the browser you're using**, not online. Each person who opens the site gets their own empty copy, and nobody can see what you've saved.

Not sure? Ask the AI that made it:

`I want to put this online where anyone could open it. Is there anything private in these files, such as names, passwords, or API keys? Where does it save what I type: in my browser, or somewhere online?`

## First, find out what you have

Look at the files the AI gave you:

- **A file ending in `.html`**, often named `index.html`, maybe with a few others beside it, such as `.css` and `.js` files. This is a finished website, and the easiest kind to use.
- **A folder with many files, including one called `package.json`.** This is usually the app's source code, like a recipe rather than the meal. It has to be **built** (turned into finished files) before you can use it.
- **A file ending in `.exe` or `.msi`** (Windows), **`.dmg` or `.app`** (Mac), or **`.apk`** (Android). This is a finished app for that one kind of device. Skip to "Or make it a real app."
- **No files, just a link.** Some tools, such as Lovable and Replit, can put your app online for you, so you may already be done.

Not sure? Ask the AI that made it:

`I'm not a developer. Is this ready to use, or does it need to be built first? If it needs building, please build it, or give me the exact steps for my computer. Does it need a server or a database, or only files?`

> **Tip:** An AI you chat with in a browser often gives you only the source code. AI tools that run on your computer, such as Claude Code, Codex, or Cursor, can usually do the building for you.

## The easiest way: just open it

If you have an `.html` file, double-click it. It opens in your browser, even without the internet, unless the app needs to go online for something. If you only need it on this one computer, you're done. Keep the files together in one folder, and bookmark the page.

If the page is blank, it probably needs to be built or put online first. Tell the AI exactly what you see.

## Put it online

Once it's online, you can open it from any device, and share the address with family. All of these are free for a small homemade site. Each one gives your site an address of its own, and you can buy a nicer one later if you want.

Every service here takes a **finished website**: a folder with `index.html` inside. If your project was built, use the finished folder, often called `dist`, `build`, or `out`, rather than the whole project. They're all for websites made only of files. If the AI says yours needs a server or a database, ask it whether a simpler version would do the job.

### Netlify Drop: the quickest start

1. Go to `app.netlify.com/drop` in your browser.
2. Drag your website's folder onto the page.
3. Wait a few seconds. Your site's address, ending in `netlify.app`, appears on the page.
4. Sign up for a free account to **claim** the site. Until you do, the site has a temporary password, and it won't stay online.

**To change your site later**, ask the AI for the updated files. Then sign in to Netlify, open your site, and drag the new folder onto the drop area under **Production deploys**.

Netlify's free plan has a monthly allowance. Each update uses part of it, enough for about 20 updates a month, and so does each visit. A site only you and your family use won't come close. If it ever runs out, the site pauses until the next month, and you're never charged.

### Cloudflare Drop: more room to grow

Cloudflare Drop works much the same way, with a free plan that's more generous with visitors. It's the one I use in [How to Keep an App or Website Your AI Made Private](/articles/how-to-keep-an-app-or-website-your-ai-made-private), so it's a good choice if you might want a lock later. Cloudflare is made for developers, though, so it's more confusing to find your way around.

1. Go to `cloudflare.com/drop` in your browser.
2. Drag your website's folder onto the page.
3. Accept the terms, and wait for the message that your site is ready.
4. Click **Claim**, and sign in or create a free account. If you don't finish claiming it within an hour, the site is deleted.
5. **New to Cloudflare?** Open the email it sends you, and click the link to verify your address before you go on.
6. A few screens later, click the second **Claim** button. This is the one that attaches the site to your account.
7. To find your site, click **Workers & Pages** in the menu on the left, then your site's name, then the blue **Visit** button in the upper right. If you don't see it, refresh the page.

### GitHub Pages: free, but everything is public

GitHub is where developers keep their code, and **GitHub Pages** turns a set of files there into a website. It's free, and it has no monthly allowance to keep an eye on. The catch is that on the free plan, **your files are public too**, so anyone can read and copy your app's code. For a homemade tool, that's usually fine.

1. Create a free account at `github.com`.
2. Click the **+** in the upper right, then **New repository**. A repository is a folder that GitHub keeps for you.
3. Give it a short name with no spaces, such as `tip-calculator`. Choose **Public**, and click **Create repository**.
4. Click **uploading an existing file**. Open your website's folder, select everything inside it, and drag it onto the page. Upload the files themselves rather than the folder, so `index.html` isn't tucked inside another folder.
5. Click **Commit changes**, which saves the files.
6. Click **Settings** at the top, then **Pages** in the menu on the left.
7. Under **Source**, choose **Deploy from a branch**. Under **Branch**, choose **main**, leave the folder as **/ (root)**, and click **Save**.
8. Wait a few minutes, then refresh the page. Your site's address appears at the top, with a **Visit site** button. It looks like `yourname.github.io/tip-calculator`.

**To change your site later**, open the repository, click **Add file**, then **Upload files**, and drag in the new files. Files with the same names are replaced. The site updates on its own within a few minutes.

### Netlify and GitHub together: for apps you keep changing

If you'll keep asking the AI for changes, this saves the most work. Your files live on GitHub, and **every change you save there updates your site on its own**. Netlify can also do the building for you, so this works even for source code with a `package.json` file.

1. Put your files on GitHub, following steps 1 to 5 above. Your repository can be **Private** here, so your code stays hidden.
2. Sign in to Netlify, and click **Add new project**, then **Import a Git repository**.
3. Choose **GitHub**, and allow Netlify to see your repositories.
4. Pick your repository. Netlify usually works out the build settings by itself, so leave them as they are.
5. Click **Publish**, and wait for your site's address to appear.

Each change you save on GitHub uses part of Netlify's monthly allowance, the same as a drop does.

> **Tip:** An AI tool that runs on your computer, such as Claude Code, can do the GitHub part for you. Ask it: `Please save this project to my GitHub account, so Netlify updates my site whenever you make a change.`

### And many more

**Vercel**, **Render**, and **Cloudflare Pages** offer free plans that work much like these, and many AI tools can publish to one of them for you. Any of them is fine. If one of their pages confuses you, ask the AI tool you like best for help, and give it a screenshot of what you see. Just make sure the screenshot doesn't show any passwords, codes, or card numbers.

### Which one should you pick?

- **Want it online in a minute?** Netlify Drop.
- **Might want a lock later, or expect lots of visitors?** Cloudflare Drop.
- **Don't mind your code being public?** GitHub Pages.
- **Changing it often?** Netlify and GitHub together.

## Add it to your device like an app

Once your site is online, you can give it its own icon and window. It costs nothing, and there are no security warnings to click through. The exact words can vary a little with your version.

- **iPhone and iPad**: open the site in **Safari**, tap the **Share** button, tap **Add to Home Screen**, leave **Open as Web App** on if you see it, and tap **Add**.
- **Android**: open the site in **Chrome**, tap the three dots, and tap **Add to Home screen** or **Install app**.
- **Windows**: in **Edge**, click the three dots, then **Apps**, then **Install this site as an app**. In **Chrome**, click the three dots, then **Cast, save, and share**, then **Install page as app**.
- **Mac**: in **Safari**, click **File**, then **Add to Dock**. Chrome works the same way as on Windows.

For most homemade apps, this is all you'll ever need.

## Or make it a real app

You might want a real app if it has to work without the internet, or needs to use files on your computer. A real app stays on your own device, so nothing goes online at all. Here's what to expect on each device.

### Windows

Ask your AI to package it with **Electron**, a free tool that wraps a website in its own Windows program:

`Package this as a portable Windows app with Electron, so I get one .exe file I can double-click.`

The file will be large, often over 100 MB, because it carries its own browser inside.

If you copy it to another computer or download it, Windows may say **Windows protected your PC**. That's because the app isn't signed by a known company. If it's your own app, click **More info**, then **Run anyway**.

Some newer PCs also have **Smart App Control**, which can block homemade apps and has no "run anyway" button. I don't recommend turning it off for this. Instead, use your app as a website and add it to your device, as described above in "Add it to your device like an app." It will look and work much like any other app.

### Mac

Electron works here too. Ask your AI:

`Package this as a Mac app with Electron, so I get one app I can double-click. Build it on this Mac if you can, or give me the exact steps to do it.`

An app built on your own Mac usually opens without a fuss.

If your Mac blocks it:

1. Try to open the app once, and close the warning.
2. Open the **Apple** menu, then **System Settings**, then **Privacy & Security**.
3. Scroll down to **Security**, and click **Open Anyway**.

### Android

Android lets you install an app from a file, which is called **sideloading**. Ask your AI to package it with **Capacitor**, a free tool that does for phones what Electron does for computers:

`Package this as an Android app with Capacitor, and give me one signed .apk file I can install on my own phone.`

Then:

1. Move the `.apk` file to your phone with a USB cable or a service such as Google Drive.
2. Tap the file to open it.
3. If Android says it can't install apps from this source, tap **Settings**, and turn on **Allow from this source**.
4. Go back, and tap **Install**.
5. Turn **Allow from this source** off again when you're done.

> **Tip:** Google is tightening these rules. In a few countries, apps from developers Google hasn't verified already take extra steps, including a one-day wait the first time, and Google plans to bring this to the rest of the world in 2027. Using your app as a website and adding it to your device, as described above, isn't affected and will still work.

### iPhone and iPad

**There's no cheap, easy way to put your own app file on an iPhone or iPad.** The choices are:

- **Free, but a chore**: with a Mac and Apple's free **Xcode** program, you can install your app on your own device. It stops working after 7 days, and you have to install it again.
- **Paid**: the Apple Developer Program costs $99 a year. It's meant for people who make apps for others, as [How to Put an App Your AI Made in the App Stores](/articles/how-to-put-an-app-your-ai-made-in-the-app-stores) explains.

Instead, use your app as a website and add it to your device, as described above in "Add it to your device like an app." It will look and work much like any other app.

## Stay safe

- **Check before you share.** Once it's online, anyone who has the address can open it, and a long, odd address isn't a lock. If it ever starts holding private information, move it behind a sign-in page, as [How to Keep an App or Website Your AI Made Private](/articles/how-to-keep-an-app-or-website-your-ai-made-private) shows.
- **Look out for secret keys.** If your app uses an AI service, maps, or another online account, it may hold an **API key**, which works like a password that can run up charges on your account. Ask the AI: `Are there any API keys or passwords in these files that visitors could see?` If there are, don't put it online until that's fixed.
- **Only click past security warnings for an app you made yourself.** If someone sends you an app file, treat it like any other surprise. [How to Check If an Email Attachment Is Safe](/articles/how-to-check-if-an-email-attachment-is-safe) shows how to check one.
- **Keep a copy** of the files the AI gave you. You'll need them to make changes later.
- **Back up what you save.** If your app saves things in your browser, clearing your browser's data can erase them. Ask the AI: `Can you add buttons to export and import a backup?`

## If you have more questions

Not sure which way fits your app? Tell me which AI tool you used, the names of the files it gave you, and which device you want to use it on. Please leave out any passwords or keys. Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

---

## Research notes (not published)

- **Why this topic**: Requested by the owner on 2026-12-21, as the companion to "How to Keep an App or Website Your AI Made Private" (published 2026-12-20 under another title). That article is almost all about putting an app online behind a sign-in page, but many AI-made apps are simple tools with nothing private in them, which can go online the easy way. The owner asked for plain files, GitHub Pages, Netlify, and Netlify with GitHub, and for each article to open with a note linking to the other. The official app stores are planned as a separate article.
- **Disclosure**: This draft was written with Claude, made by Anthropic, which makes Claude Code, one of the tools named as an example.
- **Moved from the private article**: "First, find out what you have", trying it on your computer, "Add it to your device like an app" (kept in both, since both readers need it), and the whole "Or make it a real app" section with its Windows, Mac, Android, iPhone, and iPad parts. Their sources are in that article's notes.
- **Sources** (2026-12-21). Read in full by a helper agent:
  - [Netlify Drop quickstart](https://docs.netlify.com/start/get-started-with-drop/) (updated December 10, 2026) and [Netlify Drop refresh](https://www.netlify.com/changelog/2026-07-27-netlify-drop-refresh/): no account needed, an unclaimed site has a temporary password until it's claimed, updates by dragging a folder under Production deploys, folders under about 50 MB.
  - [Netlify credit-based plans](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/): the Free plan's 300 credits a month with a hard limit and no charges, 15 credits per production deploy (about 20 a month, my arithmetic), and 20 credits per GB of bandwidth.
  - [Netlify, deploy from a repository](https://docs.netlify.com/start/quickstarts/deploy-from-repository/) and [Git workflows](https://docs.netlify.com/build/git-workflows/overview/): Add new project, Import a Git repository, Publish, build settings detected on their own, new projects possibly private by default, and automatic deploys on every push.
  - [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart), [adding a file](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository), [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), and [About GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages): New repository, Settings, Pages, Deploy from a branch, up to 10 minutes to publish, the `username.github.io/repository` address, browser uploads of up to 100 files and 25 MB each, sites up to 1 GB, a soft 100 GB a month, and not for passwords or card numbers.
- **Sources read only as search summaries**:
  - [GitHub, publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site): Pages is available for public repositories on GitHub Free, and for private ones only on paid plans. The branch and folder choices.
  - [Netlify pricing update](https://www.netlify.com/changelog/netlify-pricing-update-introducing-credit-based-plans/): projects pause until the next billing cycle at the limit.
- **Judgment calls**: Netlify Drop comes first because it needs no account to start and has the fewest steps. Cloudflare Drop is offered for room to grow and an easy path to a lock later. GitHub Pages is described as public code, and Netlify with GitHub as the way to keep code private and have it built. Vercel, Render, and Cloudflare Pages are named but not explained. The page makes no claim about renaming a site's address, which the docs read didn't cover.
- **Unchecked, worth trying**: the GitHub upload page's "uploading an existing file" link and "Commit changes" button (the docs read named "Propose changes", which may apply only to some repositories); the "main" and "/ (root)" choices and the Save button on the Pages settings (from general knowledge); the Visit site button; Netlify's Import a Git repository and Publish wording; and how long an unclaimed Netlify Drop site lasts, which the docs don't say. The private article's unchecked items carry over for the moved sections.
- **Will date quickly**: Netlify's credits, every service's free plan, and every menu name.
- **Media suggestions**: Netlify Drop's page with a folder dropped on it; GitHub's Pages settings with Deploy from a branch chosen; an iPhone's Add to Home Screen sheet.

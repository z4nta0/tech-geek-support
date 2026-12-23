---
published: 2026-12-22
summary: Want other people to find the app your AI made in the App Store, Google Play, or the Microsoft Store? Here is what it takes.
title: How to Put an App Your AI Made in the App Stores
topics: ai, iphone, android, windows
---

Your AI made an app that works well, and now you'd like other people to find it, the same way they find any other app: by searching the App Store, Google Play, or the Microsoft Store.

That's possible, even if you're not a developer. But it's a real project, with fees, forms, rules, and waiting. This guide explains what each store asks for, so you can decide if it's worth it before you spend any money.

> **Only for you and your family?** You don't need an app store for that. [The Easy Way to Use an App or Website Your AI Made](/articles/the-easy-way-to-use-an-app-or-website-your-ai-made) puts it online for free, and you can add it to any phone or computer like an app. If it holds anything private, read [How to Keep an App or Website Your AI Made Private](/articles/how-to-keep-an-app-or-website-your-ai-made-private) instead.

## Is it worth it?

An app store is a good fit when strangers will use your app, and you're ready to look after it. Before you start, know that:

- **It costs money.** Apple charges $99 a year, Google charges $25 once, and Microsoft is free for individuals.
- **It takes time.** Count on a few weeks for your first app, mostly waiting for checks and reviews.
- **Your name goes public.** On Apple's store, your legal name is shown as the seller, unless you sign up as a business. Each store also shows a contact email.
- **The work doesn't end.** The stores change their rules every year, and an app that isn't updated can be hidden or removed. People will also leave reviews and send you questions.
- **Not every app gets in.** Apple in particular turns down apps that don't do much, or that are only a website in a wrapper.

## Get your app ready first

Every store asks for the same kinds of things, so it's worth gathering them once:

- **An app that works well on its own.** Test it on a real phone or computer, with and without the internet.
- **A name, an icon, and a short description.** Search the store first, so your name isn't already taken.
- **Screenshots** of your app in use. Each store lists the sizes it wants.
- **A privacy policy.** This is a web page that says what your app collects and what it does with it, even if the answer is "nothing." Both Apple and Google ask for a link to one.
- **An email address for support**, one you don't mind strangers seeing.

The AI that made your app can help with most of this. Ask it:

`I want to publish this app in the app stores. I'm not a developer. What needs to change for the App Store, Google Play, and the Microsoft Store? Please write a simple privacy policy that says exactly what this app collects, and list the screenshots I'll need.`

> **Tip:** A privacy policy has to be true. If your app sends anything online, such as what people type to an AI service, the policy must say so. Ask the AI to check the app's code rather than guess.

## Google Play: $25 once

Google Play is the main store on Android phones and tablets.

1. Sign in at `play.google.com/console` with a Google account, and choose a **personal** account.
2. Pay the $25 fee, and enter your legal name and address. Google checks your identity with a government ID, which can take a few days.
3. Install the **Play Console** app on an Android phone, and sign in. Google asks you to prove you have one.
4. Ask your AI to build your app as an **Android App Bundle** (a file ending in `.aab`), and upload it.
5. Fill in the store listing, the **Data safety** form (what your app collects), and the content questions that set its age rating.
6. Run a **closed test**: invite at least 12 people to install and use your app, and keep all of them in the test for 14 days in a row.
7. Apply for **production access**. Once Google approves it, send your app for review.

The closed test catches most people by surprise. Ask friends and family who have Android phones, and invite a few extra, since the 14 days start over if too many drop out.

> **Tip:** If your app is a website that's already online, a free tool called **PWABuilder** (`pwabuilder.com`) can turn it into a Google Play app. Your AI can walk you through it.

## Apple App Store: $99 a year

Apple's store covers iPhone, iPad, and Mac, all under one membership.

1. Turn on **two-factor authentication** for your Apple Account, if it isn't on already.
2. Join the **Apple Developer Program** at `developer.apple.com/programs`, using your real legal name, and pay $99. Your membership has to be renewed every year, or your app leaves the store.
3. Build your app. This usually needs a **Mac** with Apple's free **Xcode** program. Some kinds of projects can be built online by a service such as **Expo** instead, so ask your AI whether yours can.
4. In **App Store Connect** (`appstoreconnect.apple.com`), create your app's page, and fill in its description, screenshots, privacy details, and age rating questions.
5. Try it with **TestFlight**, Apple's test app, on your own iPhone or iPad.
6. Send it for review. Apple usually answers within a few days.

**If Apple turns it down**, it sends a message explaining which rule your app broke. The most common one for homemade apps is **Guideline 4.2, Minimum Functionality**: the app has to do more than a website already does. Show the message to your AI, and ask what to change. You can also reply to Apple in App Store Connect to ask questions.

## Microsoft Store: free for individuals

The Microsoft Store is built into every Windows PC, and it's the easiest of the three to join.

1. Go to `developer.microsoft.com/store/register`, click **Get started for free**, and choose **Individual developer**.
2. Sign in with a personal Microsoft account, and verify your identity with a government ID and a selfie.
3. In **Partner Center**, reserve your app's name.
4. Package your app for the store. If it's a website that's already online, **PWABuilder** can do this. Otherwise, ask your AI to package it as an **MSIX** file.
5. Upload it, fill in the listing, and send it for review.

An app from the Microsoft Store installs without the "Windows protected your PC" warnings a homemade file gets.

## After it's published

- **Updates** go through review again, though it's usually quicker the second time.
- **Read your reviews and email.** Thank people, fix what you can, and reply kindly to the rest.
- **Watch for messages from the stores.** Google, in particular, asks every app to update for newer versions of Android each year, and warns you before it hides one that hasn't.
- **Charging for your app is optional.** If you do, the stores keep a share of each sale, usually 15% for small developers, and you'll need to fill in tax and bank forms.

## Stay safe

- **Never put secret keys in your app.** Anything inside an app file can be dug out by anyone who downloads it. If your app uses an AI service or another paid account, ask your AI: `Is there an API key or password inside this app? How do I keep it on a server instead?`
- **Beware of fake store messages.** Scammers send emails that look like they're from Apple or Google, warning that your app will be removed unless you sign in. Go to App Store Connect or the Play Console yourself rather than clicking a link. [How to Check If a Link or Website Is Safe](/articles/how-to-check-if-a-link-or-website-is-safe) shows how to check.
- **Be wary of "guaranteed approval" and paid tester offers.** Google's rules expect real testers, and an account that breaks the rules can be closed for good.
- **Never share your developer account password**, even with someone offering to help you publish. Use the stores' own ways to add a helper, if you need one.
- **Collecting personal information is a big step.** If your app asks for names, emails, or anything private, privacy laws may apply to you. Keep your first app simple.

## If you have more questions

Not sure if your app is ready for a store, or stuck on a step? Tell me which store you're trying, what your app does, and what you see on the screen. Please leave out any passwords or keys. Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

---
published: 2026-12-16
summary: Not sure an email attachment is safe to open? Here is how to check it with tools on your computer and with free tools online.
title: How to Check If an Email Attachment Is Safe
topics: scams-safety, email-accounts
---

An email arrives with an invoice, a shipping label, a voicemail, or a document someone "shared" with you. It might be exactly what it says. Or it might be a trap: a file that tries to steal your password or install something harmful the moment you open it.

The good news is that **an attachment can't hurt you until you open it**. Looking at the email is safe. Saving the file without opening it is safe. That gives you time to check it first, and this guide shows you how, using tools already on your computer and a free one online.

## First, check the email itself

Before you think about the file, look at the message it came in. Is it from someone you know, and were you expecting it? Does it rush you, or threaten you, or promise you something? Those are the same warning signs every scam uses, and [How to Spot a Scam Email or Text](/articles/how-to-spot-a-scam-email-or-text) walks through them.

Even a message from a friend or coworker deserves a second look if the attachment is a surprise. Their account may have been hacked. If you're not sure, contact them a different way, such as a phone call or a new text, and ask if they really sent it. Don't reply to the email to ask, since you might be writing back to the scammer.

## Files that deserve extra caution

The kind of file matters. The part of a file's name after the last dot, called its **extension**, tells you what kind it is. These kinds are the ones scammers use most:

- **Web pages**: `.html` or `.htm`. These open in your browser and often show a fake sign-in page that looks like Microsoft, Google, or your bank. Real companies almost never send a web page as an attachment.
- **Zipped folders**: `.zip`, `.rar`, or `.7z`. These can hide other files inside. Be especially wary of one that's locked with a password given in the email, since the password stops scanners from looking inside.
- **Disk images**: `.iso` or `.img`. Ordinary people almost never email these.
- **Programs and shortcuts**: `.exe`, `.msi`, `.bat`, `.cmd`, `.js`, `.vbs`, `.scr`, or `.lnk`. These run something the moment you open them. Unless you were expecting a program from someone you trust, don't open them at all.
- **Office documents that ask for permission**: a Word or Excel file that shows a yellow bar asking you to **Enable Content** or **Enable Editing** "to see the document." That's the trick. Real documents show their content without it.

PDFs and photos are usually safer, but a PDF can still hold a link to a fake website, often a big button saying "View document" or "Download invoice."

### Show the real file type

Windows and Macs often hide extensions, so a file named `Invoice.pdf.exe` shows up as just `Invoice.pdf`, looking like a harmless PDF when it's really a program. Turning extensions on shows the full name:

- **On Windows 11**: open **File Explorer**, click **View** at the top, then **Show**, and click **File name extensions** so it has a check mark.
- **On a Mac**: open **Finder**, click **Finder** in the menu bar, then **Settings**, then **Advanced**, and check **Show all filename extensions**.

A name with two extensions, such as `.pdf.exe` or `.docx.html`, is a strong sign of a trap.

## Your email service already scans attachments

Gmail, Outlook.com, Yahoo Mail, and iCloud Mail all check attachments for known threats before you see them. If one of them shows a warning, such as a message that an attachment looks dangerous or can't be downloaded, **believe it** and don't look for a way around it.

A file that passes those checks isn't guaranteed to be safe, though. Scanners only catch threats they recognize, and new ones appear every day.

> **Tip:** On a computer, Gmail and Outlook.com can often show a preview of a PDF, photo, or Office document right in the browser when you click it, without downloading it. Previewing is safer than downloading and opening, but don't click any links or buttons inside the preview.

## Scan it on your computer

To scan a file, you first need to save it without opening it. In your email, click the download arrow next to the attachment, or right-click it and choose **Download** or **Save**. It usually lands in your **Downloads** folder. Don't double-click it.

### On Windows

Windows comes with **Microsoft Defender**, a built-in virus scanner.

1. Open **File Explorer** and go to your **Downloads** folder.
2. Hold down the **Shift** key and right-click the file. This opens the full right-click menu, which Windows 11 otherwise tucks away.
3. Click **Scan with Microsoft Defender**.
4. Wait for the result. "No current threats" means Defender didn't find anything it recognizes. If it finds something, choose **Remove** or **Quarantine**, then delete the email.

> **Tip:** Windows 11's newest right-click menu hides its older entries by default. If you'd rather not hold Shift, right-click any file and look under **App extensions**, where **Scan with Microsoft Defender** may be waiting. To bring back the **Show more options** entry for good, right-click any file, click **Customize menu** at the bottom, and turn **Show more options** on.

If you still don't see the scan option, open **Start**, then **Settings**, then **Privacy & security**, then **Windows Security**, then **Virus & threat protection**. Click **Scan options**, choose **Custom scan**, click **Scan now**, and pick your **Downloads** folder.

### On a Mac

Macs have built-in protection called **XProtect**, which checks apps automatically when they're first opened, but there's no button to scan a single file with it. To scan a file yourself, you can use a free scanner such as **Malwarebytes**, downloaded from its official website, and run a scan after saving the file.

The simpler option on a Mac is often the online check below.

## Check it online with VirusTotal

**VirusTotal**, run by Google, checks a file against about 70 different virus scanners at once, for free, without installing anything.

1. Save the attachment without opening it, as above.
2. In your browser, type `virustotal.com` into the address bar yourself.
3. On the **File** tab, click **Choose file** and pick the attachment from your **Downloads** folder.
4. Wait a minute while it's checked. You may be asked to confirm the upload first.
5. Read the result at the top of the page.

**How to read the result:**

- **A red number, such as "5/70 security vendors flagged this file as malicious"**: treat it as dangerous. Delete the file and the email. A couple of scanners flagging it is enough reason not to open it.
- **"No security vendors flagged this file"**: good news, but not a guarantee. A brand new threat may not be recognized by anyone yet. Combine this with what you know about the email: an unexpected file from a stranger is still not worth opening.

> **Tip:** Got a suspicious link instead of a file? VirusTotal's **URL** tab checks web addresses the same way. Copy the link (right-click it and choose **Copy link**) without clicking it, then paste it there. [How to Check If a Link or Website Is Safe](/articles/how-to-check-if-a-link-or-website-is-safe) covers more ways to check one.

### Don't upload anything private

**Files you upload to VirusTotal are shared with security companies and researchers**, so they can study new threats. That's fine for a mystery invoice from a stranger, but never upload a file that holds your own private information, such as a tax form, a bank statement, a medical record, or a signed contract. If a private document's safety is in question, ask the person who sent it instead.

## On a phone or tablet

iPhones, iPads, and Android phones keep apps walled off from each other, so an attachment is far less likely to install anything harmful on them. The bigger risk on a phone is a file that opens a fake sign-in page or a fake "View document" button asking for your password. The same rule applies: if a file asks you to sign in, close it and go to that service's app or website yourself.

> **Tip:** On Android, don't install an app (an `.apk` file) that came as an attachment. Get apps only from the **Google Play Store**.

## If you already opened it

It's okay. Act calmly:

1. **Close the file**, and don't click anything inside it or type anything into it.
2. **If it asked for a password and you typed one in**, change that password right away, from the real website or app, and anywhere else you used the same one. Turn on two-step verification if you can.
3. **If it was a program, or a document where you clicked Enable Content**, disconnect from the internet (turn off Wi-Fi or unplug the cable), then run a full scan: in **Windows Security**, under **Virus & threat protection**, click **Scan options**, choose **Full scan**, and click **Scan now**. On a Mac, run a scan with a scanner such as Malwarebytes.
4. **Change important passwords from a different device**, such as your phone, starting with your email and your bank.
5. **Watch your accounts** for the next few weeks, and report the email as phishing in your email app.

> **Tip:** If something on your screen is now telling you to call a number for help, that's a scam too. See [What to Do About a Fake Virus Warning Pop-Up](/articles/what-to-do-about-a-fake-virus-warning-pop-up).

## If you have more questions

Got an attachment you're not sure about? Describe it to me (who sent it, the file's name, and what the email said), but please don't send me the file itself or anything private. Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

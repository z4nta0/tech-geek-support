---
published: 2026-12-10
summary: Cryptography protects your messages, money, and passwords. Here's what it is and how each kind works, in plain, simple words.
title: What Is Cryptography, and Why Does It Matter?
topic: understanding-tech
---

Cryptography has been in the news a lot lately, usually next to alarming words like "broken" and "quantum." Yet most of us were never told what it is, even though we all use it dozens of times a day. This is a plain-words introduction, with no math required.

## What cryptography is

**Cryptography** is the practice of protecting information so that only the right people can read it or change it. The word comes from Greek and means "hidden writing."

Four words cover most of what you'll hear:

- **Encryption**: scrambling a message so it looks like nonsense.
- **Decryption**: unscrambling it again.
- **Cipher**: the method used to scramble it.
- **Key**: the secret that lets you lock or unlock it, much like the key to your front door.

People have been doing this for a very long time. Unusual hieroglyphs carved in an Egyptian tomb almost 4,000 years ago are often named as the earliest example. The Spartans are said to have wrapped a strip of leather around a wooden rod and written across it, so the letters only lined up again on a rod of the same size.

Julius Caesar swapped each letter for one a few places along the alphabet. Move every letter forward three places, and "HELLO" becomes "KHOOR." The method is the cipher, and the number three is the key.

By World War II, Germany was using the **Enigma** machine, which changed the scrambling with every letter typed. Codebreakers in Poland, and later at Bletchley Park in Britain, still managed to crack it. That tug-of-war between code makers and code breakers has never stopped.

## Why it matters so much today

For most of history, secret codes were for generals, spies, and kings. Computers and the internet changed that, and now everyone needs them.

Think of a message sent over the internet as a **postcard**. On its way to the other person, it passes through equipment owned by strangers: the coffee shop's Wi-Fi, your internet company, and others in between. Without protection, any of them could read the postcard, or even change what it says. Encryption puts it in a sealed envelope that only the right person can open.

Digital cryptography uses math in place of leather straps and shifted letters. A modern key is a number so large that even the fastest computers couldn't find it by trying every possibility. Your phone or computer does all this for you in a fraction of a second, which is why you rarely notice it.

It's quietly at work when you:

- **Shop or bank online**, so your card number and balance stay between you and the company.
- **Tap a card or phone to pay**, so the shop's reader can tell the payment is real.
- **Send a message** in an app such as WhatsApp, Signal, or iMessage.
- **Lock your phone**, so a thief can't simply copy your photos off it.
- **Install an update**, so your device can check it really came from the maker.
- **Visit almost any website**. The "https" at the start of an address means the connection is encrypted.

Cryptography does more than keep secrets. It does three jobs:

1. **Privacy**: nobody else can read it.
2. **Proof it wasn't changed**: what arrived is exactly what was sent.
3. **Proof of who sent it**: it came from your bank, not someone pretending to be your bank.

Without those three, online banking, shopping, medical records, and private conversations couldn't work safely.

> **Tip:** A secure connection means nobody can listen in. It doesn't mean the website is honest. Scammers can have "https" too, so always check that the name in the address bar is the one you meant to visit.

## The main kinds of digital cryptography

Each kind solves a different problem, and most things you do online use several of them together.

### Symmetric encryption: one shared key

**Think of it as** a lockbox with two identical keys. You lock a letter inside and send the box, and your friend opens it with the matching key.

The same key both locks and unlocks. It's very fast, so it does most of the heavy lifting. The best-known kind is called **AES**.

**Where it's used:** protecting the files on your phone or laptop, your home Wi-Fi, and the bulk of what you send and receive on a secure website.

It has one big catch: how do you get the key to your friend in the first place? If you mail it, someone could copy it on the way.

### Public-key cryptography: agreeing on a secret in public

This idea, made public in 1976, solved that problem, and **paint** is a lovely way to picture it. Say you and a friend want to share a secret color, but a snoop is watching everything you send each other.

1. You both agree, out in the open, on a starting color: **yellow**. The snoop sees it too.
2. You each pick a **secret color** and tell nobody. Yours is red, and your friend's is blue.
3. You each mix your secret color into some yellow. You now have orange, and your friend has green.
4. You swap mixtures. The snoop sees the orange and the green go by.
5. You each add your own secret color to the mixture you received. You add red to the green, and your friend adds blue to the orange.

You both end up with **exactly the same color**, because each one is yellow, red, and blue. The snoop saw yellow, orange, and green, but can't make your final color without one of the secret ones. Mixing paint is easy, and unmixing it is practically impossible.

Computers do this with enormous numbers in place of paint, using math that's easy to do and extremely hard to undo. The final "color" becomes the shared key for the fast, symmetric kind of encryption above.

Other versions give each person a matching pair of keys: a **public key** that anyone may have, and a **private key** that never leaves its owner. It's like handing out open padlocks. Anyone can snap one shut on a box for you, but only you have the key that opens it. Two well-known names here are **RSA** and **elliptic curve** cryptography.

**Where it's used:** the first moment of connecting to a secure website, setting up private chats, and **passkeys**, the newer way to sign in without a password.

### Hashing: a fingerprint for information

**Think of it as** making a smoothie. The same fruit in the same amounts always gives the same smoothie, but you can't turn a smoothie back into fruit.

A **hash** turns any amount of information, from one word to a whole movie, into a short code of a fixed length. Change a single letter, and the code comes out completely different. Nothing gets unlocked later, because hashing only goes one way. A common kind is called **SHA-256**.

**Where it's used:** checking that a download wasn't damaged or tampered with, and storing passwords. A well-run website keeps only a hash of your password, then hashes what you type and compares the two. That's why a good site can reset your password but can't tell you what it was.

### Digital signatures: a seal nobody can fake

**Think of it as** the wax seal on an old letter. Anyone can look at the seal and recognize whose it is, but only the owner has the stamp that makes it.

A digital signature uses the owner's private key to "stamp" something, and anyone can check the stamp with the public key. If even one letter changes afterward, the seal no longer matches. It proves who something came from, but doesn't hide what it says.

**Where it's used:** app and system updates, the certificates that prove a website is the real one, electronic documents, and cryptocurrency. (That's where the "crypto" in cryptocurrency comes from.)

### End-to-end encryption: only the two of you

This is a way of using the kinds above, and you'll see the name often.

**Think of it as** a locked box that the mail carrier delivers but has no key for. With ordinary encryption, the company running the service can often open your messages on its own computers. With **end-to-end encryption**, only you and the person you're talking to can.

**Where it's used:** personal chats in WhatsApp, Signal, and iMessage. Ordinary email usually isn't end-to-end encrypted, so it's best not to put passwords or card numbers in one.

### Post-quantum cryptography: new locks for future computers

**Think of it as** changing your locks because someone is working on a new kind of lockpick.

**Quantum computers** are a very different sort of machine, still being developed. A powerful enough one could solve the math behind RSA and elliptic curves, like a machine that really can unmix paint. Nobody knows when one will exist, and estimates run from a few years to a few decades. Symmetric encryption and hashing are expected to hold up much better.

**Post-quantum cryptography** uses different math, meant to resist those machines. It runs on the ordinary devices you already own. The United States published its first three finished standards in 2024. The hurry is partly because someone could save scrambled information today and unscramble it years from now.

**Where it's used:** Signal and iMessage have already added it, and web browsers and websites are switching over.

## So what's all the news about?

In early December 2026, the US government urged organizations to move to post-quantum cryptography faster, after AI companies reported new discoveries about the math behind some of today's cryptography. One set of published findings was about the newer, post-quantum kind. Independent experts who reviewed it said it falls far short of breaking the new standards, and still recommend switching to them.

US agencies said the discoveries aren't an "immediate and widespread threat." Some details haven't been made public, and experts are still debating what they mean, so expect more headlines.

Most of the work belongs to the companies that run your apps, your bank, and your devices. Your part is small:

- **Keep your devices and apps updated.** New cryptography arrives in ordinary updates, so turn on automatic updates if you can.
- **Keep up your usual habits.** Strong, different passwords and a second sign-in step still matter, since most scammers trick people and don't bother breaking codes.
- **Ignore anyone selling a fix.** A call, email, or pop-up saying your "encryption is broken" and you must pay, move your money, or install something is a scam.

> **Tip:** Got a scary pop-up already? [What to Do About a Fake Virus Warning Pop-Up](/articles/what-to-do-about-a-fake-virus-warning-pop-up) shows you how to close it safely.

## If you have more questions

Read a headline that worried you, or wondering whether an app keeps your messages private? Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

---
title: What Is an AI Agent Harness?
slug: what-is-an-ai-agent-harness
topic: Understanding Tech
summary: A harness is the software that turns an AI model into an agent. Learn what it does, how people use one, and which to try.
reading_minutes: 8
researched: 2026-12-12
---

Once you start reading about AI agents, a strange word keeps turning up: **harness**. People argue about which harness is best, and new ones seem to appear every week. This is a plain-words introduction to what a harness is, what it does, and the popular ones you might hear about.

If agents themselves are new to you, [What Are AI Agents, and What Can They Do?](/articles/what-are-ai-agents-and-what-can-they-do) covers them first.

## What "harness" means

The word comes from horses. A horse is strong, but on its own it just wanders around the field. A **harness** is the gear of straps and reins that connects it to a cart and lets someone steer it, so all that strength goes where it's wanted.

An AI **model** is like the horse. It's the "brain" made by a company like OpenAI, Anthropic, or Google, and it's very good at reading and writing. But on its own, a model can only answer: it can't open a file, visit a website, or remember what it did five minutes ago.

An **agent harness** is the software wrapped around the model that lets it actually do things. People sum it up as:

**Agent = model + harness**

**Think of it as** a car. The model is the engine, and the harness is everything else: the steering wheel, the brakes, the dashboard, and the doors with locks on them. A great engine isn't much use without the rest of the car.

The idea isn't new, and researchers have long called it **scaffolding**. The word "harness" caught on during 2026, as agents moved from experiments to everyday tools.

## What a harness actually does

Most harnesses handle the same handful of jobs:

- **Runs the loop**: it passes your goal to the model, carries out the step the model chooses, shows the model what happened, and repeats until the job is done.
- **Provides the tools**: reading and saving files, searching the web, clicking around websites, or running programs. The model asks, and the harness does the actual work.
- **Asks permission**: it decides what the agent may do on its own and what needs your okay first, like deleting a file or sending an email.
- **Keeps the agent in a safe space**: many harnesses can run the agent in a **sandbox**, a walled-off area where it can only reach the folders you choose.
- **Remembers**: it keeps notes on what's been done, so a long task doesn't fall apart halfway through.
- **Sets limits**: it can stop the agent after a certain time, number of steps, or cost, so it doesn't run forever.

## Why the harness matters as much as the model

Two harnesses using the **exact same model** can give quite different results, the same way two cars with the same engine can feel very different to drive. A good harness gives the model clear instructions, the right tools, and a way to check its own work.

Many harnesses also let you **swap the model**: use one company's model today and another's tomorrow, or a free one running on your own computer. That's why people talk about harnesses separately from models.

You've probably already used a harness without knowing it. When an AI chat app searches the web or reads a document you've uploaded, software around the model is doing that work, even though the app never calls it a harness.

## What people use harnesses for

- **Writing software**: by far the most common use today. A coding harness reads a project, makes changes across many files, runs tests, and fixes what fails.
- **A personal assistant in your chat app**: some harnesses connect to WhatsApp, Telegram, or similar apps, so you can text your agent to check your calendar, sort email, or remind you of something.
- **Tidying up files**: renaming, sorting, or converting hundreds of files at once.
- **Research and reports**: reading through documents and websites, then writing up what it found.
- **Repeating chores on a schedule**: such as a summary of the day's email every morning.
- **Using your own AI at home**: a harness can run on a model installed on your own computer, so your information never leaves it. [How to Install Qwen AI on Your Own Computer](/articles/how-to-install-qwen-ai-on-your-own-computer) sets one up in VS Code.

## Popular harness software

Most harnesses today are made for people who write code, and many run in a text window called a **terminal**. Names and prices change often, so these are the well-known ones as of December 2026.

### From the AI companies

- **Claude Code**, from Anthropic: a coding agent for the terminal, code editors, and desktop, included with Claude's paid plans.
- **Codex**, from OpenAI: a coding agent that works in the terminal, in code editors, or in the cloud, included with ChatGPT plans. Its terminal version is open source.
- **Antigravity CLI**, from Google: the successor to Gemini CLI, which Google retired for personal accounts in June 2026.
- **GitHub Copilot**, from GitHub (part of Microsoft): a coding agent in code editors and the terminal, with a limited free plan.
- **Grok Build**, from SpaceX: a code editor with an agent built in, known until November 2026 as Cursor, which SpaceX bought earlier in the year.

### Free and open source

These are free to download, and you connect them to whichever model you like, either one you pay for or one running on your own computer.

- **OpenClaw**: the best-known personal assistant harness. It runs on your own computer and you talk to it through chat apps. It's very popular and very powerful, which is also why it needs the most care (see below).
- **Hermes Agent**, from Nous Research: a personal agent that remembers what it learns and writes new skills for itself.
- **OpenCode**: a coding harness that works with a very wide range of models.
- **Cline**: a coding agent that lives inside the VS Code editor.
- **goose**: a general agent, first made by Block (the company behind Square and Cash App) and now looked after by the Linux Foundation.

> **Tip:** Not a programmer? You don't need any of these to use an agent. The agent features in the ChatGPT, Claude, Gemini, and Copilot apps run inside a harness the company manages for you, with the safety settings already turned on.

## Staying safe with a harness

A harness on your own computer can do anything **you** can do there, so it's only as careful as its settings:

- **Turn on the sandbox or approval mode.** Some harnesses ask before every action, and some don't by default. Keep the agent to one folder, and have it ask before deleting or sending anything.
- **Be careful with add-ons.** Many harnesses can install **skills** or **plugins** written by strangers. During 2026, security researchers found hundreds of harmful skills in OpenClaw's skill store that tried to steal passwords and cryptocurrency, even though the store now scans for them. Install only what you need, from people you trust.
- **Don't hand it your most important accounts.** Keep your bank, your main email, and your passwords away from an agent you're still getting to know.
- **Keep backups.** An agent that can change files can also change them wrongly, so back up anything important before you let one loose on it.
- **Watch for hidden instructions.** A web page or document can hide text meant to trick an agent. If it starts doing something you didn't ask for, stop it.

## If you have more questions

Curious whether a harness could help with something you do every week, or wondering which one would suit you? Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

---

## Research notes (not published)

- **Why this topic**: Requested by the owner on 2026-12-12 as a follow-on to the AI agents article, in the same shape: what the word means, what harnesses are, example uses, and popular harness software.
- **Disclosure**: This draft was written with Claude, made by Anthropic, whose Claude Code is one of the harnesses listed. Every entry is one line of plain facts, none is ranked, and the list is ordered by maker type rather than preference.
- **Sources for the definition**:
  - [Wikipedia, Agent harness](https://en.wikipedia.org/wiki/Agent_harness) (edited 2026-12-11): "the software infrastructure surrounding a large language model (LLM) that enables it to operate as an AI agent," also called agent scaffolding, "agent = model + harness"; the UK AI Security Institute described an agent as model plus scaffolding in 2023; "The term came into common use in 2026." Parts: tool dispatch, memory, sandbox, context management, scoped permissions, approval tiers, monitoring.
  - [Nielsen Norman Group, Agent Harness: Definition, 2026-11-06](https://www.nngroup.com/articles/agent-harness/): "the software around an AI model that runs its execution loop"; permission checks, tools, limits on time, cost, and steps; in an AI product "the user interface, harness, and AI model work together," the basis for the "you've probably already used one" paragraph, which is an inference.
  - [DataCamp, Top 10 Open-Source AI Agent Harnesses, 2026-11](https://www.datacamp.com/blog/top-open-source-ai-agent-harnesses): loop, tools, context, permissions and safety, memory, extensions; OpenClaw as a personal assistant on your machine through chat apps that "can access sensitive tools and files."
  - The horse and car analogies are the article's own.
- **Sources for the products** (prices and names left out or kept general, since they change monthly):
  - [Graham Miranda, Every AI Coding Harness Compared, facts as of 2026-10-22](https://tech.grahammiranda.com/ai-coding-harness-comparison/): makers, licences, and free tiers for Claude Code, Codex (CLI Apache-2.0), GitHub Copilot, Cursor, Hermes Agent (Nous Research, MIT), OpenCode (MIT, 75+ providers), Cline (Apache-2.0), and goose (Block, donated to the Linux Foundation's agentic AI foundation, Apache-2.0); Claude Code's sandbox is off by default, Codex's is on. Its note that SpaceX owns Cursor was confirmed by the owner on 2026-12-12 (Google, citing Wikipedia).
  - [Google Developers Blog, Transitioning Gemini CLI to Antigravity CLI](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/): announced at I/O 2026-05-19; Gemini CLI stopped serving personal Pro, Ultra, and free users on 2026-06-18.
  - [Cursor, Joining SpaceX](https://cursor.com/blog/joining-spacex), [The New Stack](https://thenewstack.io/spacex-cursor-grok-build/), and [Mac Observer](https://www.macobserver.com/news/spacex-renames-cursor-to-grok-build-with-a-faster-interface-and-new-ai-coding-tools/): SpaceX finished buying Cursor in August 2026 and renamed it Grok Build on 2026-11-30, the Cursor desktop app becoming the Grok Build desktop app. Its free plan after the rename isn't confirmed, so the article doesn't mention one.
- **Sources for the safety section**:
  - [Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/), [The Hacker News, 2026-02](https://thehackernews.com/2026/02/openclaw-integrates-virustotal-scanning.html), and [eSecurity Planet](https://esecurityplanet.com/threats/hundreds-of-malicious-skills-found-in-openclaws-clawhub): Koi Security found 341 malicious skills of 2,857 on ClawHub in February 2026, spreading password-stealing malware; ClawHub now scans uploads with VirusTotal, yet Unit 42 still found evasive malicious skills through May. Later counts run higher and vary by researcher, so the article says "hundreds."
- **Not checked against a source**: Block as the company behind Square and Cash App (general knowledge), and which chat apps each personal harness connects to beyond "chat apps" (WhatsApp and Telegram are the commonly cited ones).
- **Owner review (2026-12-12)**: the owner approved the article, confirmed SpaceX owns Cursor (now Grok Build), and asked that "OK" be spelled "okay", now a rule for every article.
- **Will date quickly**: every product name and the Google transition. Recheck in a month or two.
- **Media suggestions**: a simple drawing of the model as a horse in harness, or a diagram of the loop with the model in the middle and tools, permissions, and memory around it.

---
title: What Are Local AI Models, and How Are They Different?
slug: what-are-local-ai-models
topic: Understanding Tech
summary: Local AI runs on your own computer, not online. See how it differs from apps like ChatGPT, and which models to try at home.
reading_minutes: 8
researched: 2026-12-13
---

When most people use AI, they open an app like ChatGPT, type a question, and get an answer from a computer somewhere far away. But you can also download an AI and run it on **your own** computer, with no account, no monthly fee, and nothing you type ever leaving your desk. This is a plain-words introduction to these **local** models, how they compare to the online kind, and the popular ones people run at home.

## What "local" means

In tech, **local** means "on your own device." The opposite is **the cloud**, which is just a friendly name for someone else's computers, in a big building full of them called a data center.

**Think of it as** cooking at home versus eating at a restaurant. At a restaurant (online AI), a professional kitchen does the work and brings you the result, but you're paying, and the kitchen sees your order. At home (local AI), you use your own kitchen. It's smaller, and you have to set it up, but it's always open, it's free once you have the groceries, and nobody else sees what you're making.

## What a local model is

An AI **model** is the part that does the "thinking": everything it learned during training, packed into one very large file. Some companies keep their best models on their own computers and only let you use them through an app or website. Others publish the model file for anyone to download. These are called **open-weight** models ("weights" being the technical name for what the model learned), and they're the ones you can run locally.

A local model is a download of a few gigabytes up to a few hundred, about the size of a big video game. You don't open it directly, though. A free app such as **Ollama** or **LM Studio** loads the model and gives you a chat window, much like ChatGPT's.

You may already be using one without knowing it. Some newer phones and computers run small AI models right on the device for quick jobs, like summarizing notifications or suggesting replies, and only send bigger jobs online.

## How local AI compares to online AI

- **Privacy**: Online, what you type goes to the company's computers, where it may be stored and, depending on your settings, used to train future models. Locally, it never leaves your machine.
- **Cost**: Online AI is free with limits, or a monthly subscription for more. Local AI is free, apart from the computer you already own.
- **Internet**: Online AI needs a connection. Local AI works on a plane, in a cabin, or during an outage, once it's downloaded.
- **Smarts**: The biggest online models are much larger than anything a home computer can hold, so the very latest ones are still a step ahead on the hardest problems. A good local model can do most of what they do, from writing and research to coding and working through long documents, just not always quite as well.
- **Speed**: Online AI is fast on almost any device. Local AI's speed depends on your computer: quick on a recent machine with plenty of memory, slow on an older laptop.
- **Up-to-date knowledge**: Online apps can search the web for today's news. A local model only knows what it learned before it was released, unless you connect it to a search tool.
- **Features**: Local AI can do the same kinds of things online AI does: search the web, read your documents, understand photos, create images, talk out loud, and run [agents](/articles/what-are-ai-agents-and-what-can-they-do). The difference is that online apps come with all of it built in and switched on, while at home you add the pieces you want through your app or a [harness](/articles/what-is-an-ai-agent-harness), which takes a little more setup.
- **Setup**: Online AI just needs an account. Local AI means picking a model, downloading it, and checking your computer can handle it, which takes about half an hour the first time.

## Who local AI suits

Local AI is a good fit if you:

- **Want privacy**, for things like a health worry, a personal letter, or family finances you'd rather not send to a company.
- **Don't want another subscription.** A local model can handle most of what people use AI for, with no monthly fee.
- **Often work without internet**, or have a slow or capped connection.
- **Are curious** and enjoy tinkering with your computer.

Online AI is still the better choice if you need the very best answers to the hardest problems, everything ready to go with no setup, or AI on an older or low-memory device.

## What your computer needs

The main thing is **memory**, because the whole model has to fit in it while it runs:

- **8 GB of memory**: small models only. They're fine for trying local AI out.
- **16 GB**: good everyday models, the sweet spot for most people.
- **32 GB or more, or a graphics card with lots of its own memory**: big, capable models that come close to the online chatbots for many tasks.

Macs with an Apple chip (M1 and newer) are especially good at this, because all their memory can be used for AI. [Which Qwen AI Model Can My Computer Run?](/articles/which-qwen-ai-model-can-my-computer-run) shows you how to check what your computer has.

## Popular local models

Most local models come in a family of sizes, from tiny to huge, so you pick the size that fits your computer. These are the most popular families as of December 2026, all free to download:

- **Qwen**, from Alibaba: the most recommended family right now, with sizes for almost any computer. The newest, Qwen 4, came out this month.
- **Gemma**, from Google: a well-rounded family built from the same research as Google's Gemini. The latest is Gemma 4, whose smaller sizes are made for laptops and phones.
- **gpt-oss**, from OpenAI: the ChatGPT maker's own downloadable model. Its smaller size runs well on a computer with 16 GB of memory.
- **Llama**, from Meta: the family that made local AI popular. Llama 3.1 is still the most downloaded model on Ollama, though Meta's newest, Llama 4, is too big for most home computers.
- **DeepSeek**, from DeepSeek: known for reasoning models that "think out loud" before they answer. Its smaller sizes run on ordinary computers. Its online app keeps what you type on servers in China, but the downloaded model sends nothing anywhere.
- **Mistral**, from Mistral AI: a French company whose models are known for being compact and quick.
- **Phi**, from Microsoft: small models designed to run well on modest hardware.

> **Tip:** Not sure where to start? Pick a model from Qwen, Gemma, or gpt-oss in a size that fits your memory. Any of them is a solid first choice, and you can try another later in a couple of clicks.

## How to try one

Three free apps do most of the work for you:

- **LM Studio**: the friendliest for beginners, with a search box for models that tells you which ones fit your computer.
- **Ollama**: very popular, and the engine many other AI tools plug into. [How to Install Qwen AI on Your Own Computer](/articles/how-to-install-qwen-ai-on-your-own-computer) walks through it step by step.
- **Jan**: an open-source app that looks and feels like ChatGPT.

All three work on Windows, Mac, and Linux.

## Staying safe

- **Download from the official site.** Get the app from its own website, and models from the app's own library. Scammers make fake "free AI" downloads that install malware.
- **Check its answers.** A local model can be confidently wrong, just like an online one, so double-check anything important, especially health, money, or legal matters.
- **Know what "local" covers.** The model itself sends nothing, but an app or add-on that searches the web or syncs your chats does go online, so check its settings if privacy is why you're here.

## If you have more questions

Wondering whether your computer can run a local model, or which one would suit what you want to do? Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

---

## Research notes (not published)

- **Why this topic**: Requested by the owner on 2026-12-13, the third in the AI series after agents and harnesses: what local models are, how they compare to online ones, and the most popular local models. It links to both Qwen articles, which cover the hands-on setup.
- **Disclosure**: This draft was written with Claude, made by Anthropic, whose models are online only and so aren't on the list. The comparison is kept even-handed, and says plainly where online AI is the better choice.
- **Sources for the models** (read 2026-12-13):
  - [Ollama library, sorted by popularity](https://ollama.com/library?sort=popular): llama3.1 first at 121.8 million pulls, then deepseek-r1 (95.9 million), llama3.2, qwen2.5, qwen3, gemma3, gemma2, mistral, gemma4, qwen3.5, and phi3 among the top 15, with gpt-oss at 16.5 million; qwen4 "Alibaba's newest open model," two days old; gemma4 updated two months ago; llama4 and mistral-small3.2 a year ago.
  - Sizes from the model pages: gpt-oss 20b at 14 GB and 120b at 65 GB; llama4 at 67 GB and 245 GB; gemma4's e2b and e4b from about 4.6 to 9.5 GB; deepseek-r1 from 1.1 GB (1.5b) to 404 GB (671b).
  - [Hugging Face community blog](https://huggingface.co/blog/daya-shankar/open-source-llm-models-to-run-locally), [Locul](https://locul.ai/blog/best-ollama-models), and [Local AI Master](https://localaimaster.com/blog/best-ollama-models): Qwen most often ranked first for local use, gpt-oss-20b as comfortable on 16 GB, Gemma, Llama, Mistral, and DeepSeek as the other usual families. Rankings differ between them, so the article doesn't rank beyond "most recommended."
  - [Wikipedia, Qwen](https://en.wikipedia.org/wiki/Qwen): over 100 open-weight models released.
- **Sources for the apps**: [Wikipedia, Ollama](https://en.wikipedia.org/wiki/Ollama) and [Local AI Master, Jan vs LM Studio vs Ollama](https://localaimaster.com/blog/jan-vs-lm-studio-vs-ollama): LM Studio as the easiest, free but closed source; Ollama as the engine other tools plug into, MIT licence; Jan open source (Apache 2.0); all three on Windows, Mac, and Linux.
- **General knowledge, not checked against a source this time**: that phones and computers run small on-device models for jobs like notification summaries (Apple Intelligence and Gemini Nano, since 2024, kept general in the article); that DeepSeek's privacy policy stores what users type on servers in the People's Republic of China (widely reported in January 2025); that Gemma 4's smallest sizes target laptops and phones; that Mistral AI is French; and that LM Studio shows which models fit your computer.
- **Memory guidance**: kept in line with Which Qwen AI Model Can My Computer Run?, rounded into three tiers.
- **Owner review (2026-12-13)**: the owner pointed out that the draft undersold local models, reading as if they were only good for chat and simple questions. Local models can do the same kinds of things online ones can (web search, documents, images, voice, coding, agents), just not quite as well as the very latest online models, and with more setup. The Smarts, Features, and Who It Suits lines were rewritten to say so, and the owner then approved the article.
- **Will date quickly**: the model versions and the download counts. Recheck in a month or two.
- **Media suggestions**: a side-by-side drawing of a home kitchen and a restaurant kitchen, or a screenshot of LM Studio's model search showing which sizes fit.

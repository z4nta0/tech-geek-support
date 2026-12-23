---
published: 2026-12-09
summary: Qwen comes in sizes from tiny to huge. Check your memory and graphics card in two minutes, then pick the one your PC can run.
title: Which Qwen AI Model Can My Computer Run?
topics: ai, windows, mac, linux
---

**Qwen** (say it "kwen," rhyming with "when") is a family of AI chatbots made by Alibaba that you can download and run on your own computer, for free, with no account and no internet connection once it's set up. Everything you type stays on your machine.

The catch is that AI models are big, and they come in many sizes. A bigger model is usually smarter, but it needs more memory, and one that's too big for your computer will crawl or refuse to start. This article helps you find the right size before you download anything. When you're ready, [How to Install Qwen AI on Your Own Computer](/articles/how-to-install-qwen-ai-on-your-own-computer) walks you through the setup.

## How model sizes work

Each model has a size measured in **billions of parameters**, written like **4b** or **27b**. You can think of parameters as the model's "brain cells": more of them generally means better answers, and a bigger download.

What matters for your computer is the **download size**, because the whole model has to fit in memory while it runs. There are two kinds of memory that count:

- **Graphics memory (VRAM)**: the memory on a separate graphics card, such as an NVIDIA GeForce or AMD Radeon card. A model that fits here runs fast.
- **Regular memory (RAM)**: your computer's main memory. A model that only fits here still works, but it runs on the main processor and answers much more slowly.

Macs with an Apple chip (M1, M2, M3, and newer) are a happy exception: they share one pool of memory between everything, called **unified memory**, so all of it can act like graphics memory.

> **Tip:** A simple rule: pick a model whose download size is a few gigabytes smaller than your graphics memory (or, on an Apple chip Mac, well under your total memory). The model needs a little extra room to think, and so does the rest of your computer.

## Find out what your computer has

### On Windows

1. Right-click the **Start** button and choose **System**. Next to **Installed RAM**, you'll see your regular memory, such as "16.0 GB".
2. Press **Ctrl**, **Shift**, and **Esc** together to open **Task Manager**, then choose **Performance**.
3. Choose **GPU** in the list. If you have a separate graphics card, its name appears at the top right, and **Dedicated GPU memory** shows its graphics memory. If you only see "Intel" or "AMD Radeon Graphics" with little or no dedicated memory, your graphics are built into the processor, so plan on using your regular memory.

### On a Mac

1. Click the **Apple menu** in the top-left corner and choose **About This Mac**.
2. Look at **Chip** and **Memory**. A chip starting with "Apple M" is an Apple chip, and the memory number is your unified memory.
3. If it says **Processor** with "Intel" instead, your Mac can still run small models, but only on the main processor, so stick to the smallest sizes.

### On Linux

Open the **Terminal** and type `free -h` and press **Enter**. The number under **total** on the **Mem** line is your regular memory. If you have an NVIDIA card and its driver installed, `nvidia-smi` shows the card's name and its memory.

## Which model to pick

These are the Qwen models available through **Ollama**, the free app the install article uses, with their download sizes as listed in December 2026. Find the line that matches your computer:

- **8 GB of memory, no graphics card**: **qwen3.5:2b** (about 3 GB). It's small and fairly basic, but it's a fine way to try local AI. On very old or slow computers, **qwen3.5:0.8b** (about 1.3 GB) is even lighter.
- **16 GB of memory, or a graphics card with 6 to 8 GB**: **qwen3.5:4b** (about 4 GB), a good everyday choice for questions, writing help, and summaries.
- **A graphics card with 10 to 12 GB, or an Apple chip Mac with 16 GB**: **qwen3.5:9b** (about 7 GB). This is a noticeably smarter model, and the one Ollama picks if you don't choose a size.
- **A graphics card with 24 GB, or an Apple chip Mac with 32 GB**: **qwen3.6:27b** or **qwen3.8:27b** (about 18 to 19 GB). These are big, capable models, close to what the online chatbots offer for many tasks.
- **A graphics card with 32 GB, or an Apple chip Mac with 48 GB**: **qwen3.6:35b** (about 23 GB), a step up from the 27b models for computers with memory to spare.
- **An Apple chip Mac with 64 GB or more, or a high-end workstation**: **qwen4** (about 37 GB), the newest Qwen you can run at home, released in December 2026.

If you're in between two lines, start with the smaller model. You can always download a bigger one later, and an answer that arrives quickly is more useful than a slightly better one that takes minutes.

> **Tip:** Want to use Qwen inside a coding app such as VS Code? Those tools send the model much longer instructions, which takes extra memory. Go one line smaller than the list above suggests.

## How to tell if it's a good fit

Once a model is installed and you've asked it something, you can check how it's running:

1. Open a terminal (on Windows, **PowerShell**; on a Mac or Linux, **Terminal**).
2. Type `ollama ps` and press **Enter**.
3. Look at the **PROCESSOR** column. **100% GPU** means the model fits in graphics memory and runs at full speed. **100% CPU** means it's running on the main processor, which works but is slower. A split such as "48%/52% CPU/GPU" means it didn't quite fit, and a smaller model will likely feel faster.

If your computer slows to a crawl, answers take minutes, or other apps start freezing, the model is too big. Remove it (type `ollama rm` followed by the model's name, such as `ollama rm qwen3.5:9b`) and try the next size down.

## If you have more questions

Not sure what your graphics card is, or which model to choose? Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

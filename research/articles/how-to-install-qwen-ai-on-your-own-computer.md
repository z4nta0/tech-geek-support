---
title: How to Install Qwen AI on Your Own Computer
slug: how-to-install-qwen-ai-on-your-own-computer
topic: Understanding Tech
summary: Run the Qwen AI chatbot on your own computer, free and private, on Windows, Mac, Linux, or WSL, and use it in VS Code too.
reading_minutes: 10
researched: 2026-12-09
---

Most AI chatbots run on a company's computers, so everything you type travels over the internet to them. **Qwen** is different: it's a free AI model from Alibaba that you can download and run on your own computer. Once it's set up, it works without an internet connection, needs no account, and what you type never leaves your machine.

We'll use **Ollama**, a free app that downloads AI models and runs them for you. It works the same way on Windows, Mac, and Linux, so the steps below look alike. Pick your computer's section and skip the rest.

## Before you start

- **Choose a size.** Qwen comes in sizes from tiny to huge, and the right one depends on your computer's memory and graphics card. Check [Which Qwen AI Model Can My Computer Run?](/articles/which-qwen-ai-model-can-my-computer-run) first. The steps below use `qwen3.5:4b`, a good middle size; swap in the one that article suggests.
- **Make room.** You'll need about 5 GB of free space for Ollama itself, plus the model's download size.
- **Download only from ollama.com.** Copycat sites offering "free AI downloads" are a common way to spread viruses. If you're not sure you have the right address, search Google for **Ollama** and choose the result for ollama.com, skipping any marked **Sponsored**, since anyone can pay for those. Ollama is always free.

## On Windows

You'll need Windows 10 (version 22H2 or newer) or Windows 11. If you have an NVIDIA graphics card, update its driver from **nvidia.com/drivers** first, so Ollama can use it.

1. Go to **ollama.com/download** and choose **Windows**. The page shows a command to copy, but you don't need it: click the **Download manually** link just below it to download **OllamaSetup.exe**, the usual way to install a program.
2. Open the file and follow the steps. It doesn't need an administrator password.
3. When it's done, Ollama starts in the background. You'll see its llama icon near the clock.
4. Right-click the **Start** button and choose **Terminal** (or search for **PowerShell**).
5. Type `ollama run qwen3.5:4b` and press **Enter**. The first time, it downloads the model, which can take a while.
6. When you see a prompt saying **Send a message**, type a question and press **Enter**. That's it: you're chatting with an AI running on your own computer.

To stop chatting, type `/bye` and press **Enter**. Next time, the same `ollama run` command starts right away, since the model is already downloaded.

## On a Mac

You'll need macOS 14 Sonoma or newer. Macs with an Apple chip (M1 or newer) run Qwen well; older Intel Macs can run only the smallest sizes, slowly.

1. Go to **ollama.com/download** and choose **macOS**. The page shows a command to copy, but you don't need it: click the **Download manually** link just below it to download the app, the usual way to install one.
2. Open the download and drag **Ollama** into your **Applications** folder.
3. Open **Ollama** from Applications. If it asks to install its command line tool, say yes.
4. Open the **Terminal** app (it's in Applications, in the **Utilities** folder).
5. Type `ollama run qwen3.5:4b` and press **Enter**. The model downloads the first time.
6. Type a question at the **Send a message** prompt and press **Enter**.

To stop, type `/bye` and press **Enter**.

## On Linux

Ollama installs with one command on most Linux versions, including Ubuntu, Linux Mint, and Fedora.

1. If you have an NVIDIA graphics card, install its driver first, using your system's driver tool (in Ubuntu and Linux Mint, it's called **Driver Manager** or **Additional Drivers**).
2. Open the **Terminal**.
3. Type `curl -fsSL https://ollama.com/install.sh | sh` and press **Enter**. It will ask for your password, since it installs Ollama for every user on the computer.
4. When it finishes, type `ollama -v` and press **Enter**. If you see a version number, Ollama is installed.
5. Type `ollama run qwen3.5:4b` and press **Enter**, then chat at the **Send a message** prompt.

> **Tip:** Only paste a command like the one in step 3 when it comes from a site you trust. It downloads a program and runs it straight away, which is exactly what you want from ollama.com, and exactly what you don't want from anywhere else.

## On Windows with WSL

**WSL** (Windows Subsystem for Linux) lets you run Linux inside Windows. Most people should just use the Windows steps above. WSL is worth it if you already work in Linux tools on your Windows computer and want Qwen there too.

> **Tip:** Install Ollama either in Windows or in WSL, not both. Each one tries to use the same connection point, and they'll get in each other's way.

### Set up WSL

If you already use WSL, skip to the next part.

1. Right-click the **Start** button and choose **Terminal (Admin)**.
2. Type `wsl --install` and press **Enter**. This installs WSL and **Ubuntu**, a popular version of Linux.
3. Restart your computer when it asks.
4. Open **Ubuntu** from the Start menu, then create a Linux user name and password when it asks. (This password is separate from your Windows one. Write it down.)

### Let WSL use your graphics card

If you have an NVIDIA card, install or update its driver **in Windows**, from **nvidia.com/drivers**. That one driver also serves WSL. Don't install an NVIDIA driver inside Ubuntu, because it can break the connection to your card.

### Install Ollama inside Ubuntu

1. Open **Ubuntu** from the Start menu.
2. Type `curl -fsSL https://ollama.com/install.sh | sh` and press **Enter**, then your Linux password when it asks.
3. Type `ollama run qwen3.5:4b` and press **Enter**, then chat as usual.

If you see a message that Ollama couldn't connect or isn't running, open a second Ubuntu window, type `ollama serve`, and leave that window open while you use Qwen in the first one.

## Use Qwen in VS Code

**VS Code** is a free code editor from Microsoft, and its chat panel can use your own Qwen instead of an online AI. Ollama makes an official extension for it.

1. Make sure VS Code is up to date: choose **Help**, then **Check for Updates** (on a Mac, **Code**, then **Check for Updates**). The extension needs version 1.127 or newer.
2. Choose the **Extensions** button on the left side (it looks like four squares), search for **Ollama**, and install the one made by **Ollama**.
3. Open the **Chat** panel.
4. Click the model name at the bottom of the chat box, and choose your Qwen model from the **Ollama** section.

Now your questions go to the Qwen running on your computer. Your files and questions stay on your machine.

A few things worth knowing:

- **Give it more room to think.** Coding help sends the model a lot of text at once. Ollama's own advice is to open the Ollama app's **Settings**, set the context length to at least **64k**, then reload VS Code (press **Ctrl**, **Shift**, and **P**, or **Cmd**, **Shift**, and **P** on a Mac, type **Reload Window**, and press **Enter**). A longer context uses more memory, so a smaller model may suit you better here.
- **It doesn't see your model?** Make sure Ollama is running, then press **Ctrl**, **Shift**, and **P**, type **Ollama: Refresh Models**, and press **Enter**.
- **Some VS Code features still go online.** Chat uses your Qwen, but other built-in features, such as automatic code suggestions as you type, use online services that may ask you to sign in to GitHub.

### If you set up Qwen in WSL

VS Code can open your Linux folders directly, so you work in Ubuntu with the editor running in Windows.

1. Install VS Code **in Windows** (not inside Ubuntu) from **code.visualstudio.com**. During setup, keep **Add to PATH** checked.
2. In VS Code, install the **WSL** extension made by **Microsoft**.
3. Open **Ubuntu**, go to your project folder, then type `code .` (with the dot) and press **Enter**. VS Code opens that folder, and its corner shows **WSL: Ubuntu**.
4. Follow the four steps above to install the Ollama extension and choose your model. If the Extensions list shows Ollama faded out, with a button offering to install it in WSL, click that button.

The extension looks for Ollama at your computer's own address, and WSL passes that along to Ubuntu, so it finds the Qwen you installed there. If it doesn't, press **Ctrl**, **Shift**, and **P**, type **Ollama: Diagnose Models**, and press **Enter** to see what it tried.

## Handy commands

Type these in the same terminal you used to install:

- `ollama list` shows the models you've downloaded and their sizes.
- `ollama ps` shows what's running, and whether it's using your graphics card (**GPU**) or the main processor (**CPU**).
- `ollama rm qwen3.5:4b` deletes a model you no longer want, to free up space.

## Is it private?

Models you download and run this way stay on your computer: your questions aren't sent anywhere. Ollama also offers "cloud" models, whose names end in **cloud** and which ask you to sign in. Those run on Ollama's computers, like any online chatbot, so stick to the regular names if privacy is why you're here.

Like any AI, Qwen can be confidently wrong. Check anything important, as you would with an online chatbot. [What Is AI, and Should I Use It?](/articles/what-is-ai-and-should-i-use-it) has more on using AI safely.

## If you have more questions

Stuck on a step, or seeing an error you don't understand? Ask me at TechGeek.support. It's free, and I'll reply within 24 hours.

---

## Research notes (not published)

- **Why this topic**: Requested by the owner on 2026-12-09. Running a private AI at home is a growing "how does this work?" question, and Qwen is among the most pulled families on Ollama (see the companion article's notes). The owner decided the same day that local AI setup is in scope for the site, WSL and VS Code steps included, though they lean technical. No forum or search-volume evidence was gathered.
- **Formatting**: the owner chose code style for typed commands on 2026-12-09 over bold, since it shows exactly what to type. The site's Markdown reader gained inline code for it (`utils/markdown.ts`), drawn as a white mono chip that keeps a touching comma or bracket on its line.
- **Sources for the steps**:
  - [Ollama for Windows](https://docs.ollama.com/windows): "Windows 10 22H2 or newer, Home or Pro"; NVIDIA 551.61 or newer drivers; OllamaSetup.exe installs without Administrator rights; at least 4 GB for the program; served at http://localhost:11434.
  - [Ollama for macOS](https://docs.ollama.com/macos): "MacOS Sonoma (v14) or newer"; Apple M series uses CPU and GPU, x86 CPU only; drag Ollama to Applications; on first start it may offer to link the command line tool into /usr/local/bin.
  - [Ollama for Linux](https://docs.ollama.com/linux): `curl -fsSL https://ollama.com/install.sh | sh`; `ollama -v` to check; NVIDIA needs its driver, checked with nvidia-smi; AMD needs ROCm v7.
  - [Ollama download page](https://ollama.com/download): Windows also offers `irm https://ollama.com/install.ps1 | iex` in PowerShell (left out in favor of the installer, which is friendlier).
  - [Ollama quickstart](https://docs.ollama.com/quickstart): `ollama run`, `/bye` to exit, and `ollama serve` on Linux "if it is not already running".
  - [Ollama FAQ](https://docs.ollama.com/faq): ollama ps and its PROCESSOR column; binds 127.0.0.1:11434 by default; models stored in ~/.ollama/models (Mac), /usr/share/ollama/.ollama/models (Linux), C:\Users\%username%\.ollama\models (Windows); `OLLAMA_NO_CLOUD=1` turns cloud models off; a WSL2 networking slowdown on Windows 10 fixed by turning off Large Send Offload on the vEthernet (WSL) adapter (left out as too deep).
  - [Microsoft: Install WSL](https://learn.microsoft.com/en-us/windows/wsl/install): Windows 10 version 2004 (build 19041) or newer, or Windows 11; `wsl --install` in an administrator PowerShell installs Ubuntu by default; restart afterward.
  - [NVIDIA: CUDA on WSL](https://docs.nvidia.com/cuda/wsl-user-guide/index.html): install the Windows driver; "This is the only driver you need to install. Do not install any Linux display driver in WSL."
  - [Microsoft: WSL networking](https://learn.microsoft.com/en-us/windows/wsl/networking): in the default NAT mode, a server in the distro can be reached from Windows at localhost, which is why the Ollama extension's 127.0.0.1:11434 reaches an Ollama inside WSL.
  - [VS Code: Developing in WSL](https://code.visualstudio.com/docs/remote/wsl): install VS Code on Windows, not in WSL, with "Add to PATH"; the WSL extension (ms-vscode-remote.remote-wsl); `code .` from the WSL terminal; most extensions run inside WSL, and a local extension that must run remotely shows dimmed under "Local - Installed" with an Install button.
  - [Ollama: VS Code integration](https://docs.ollama.com/integrations/vscode) and [Marketplace: Ollama](https://marketplace.visualstudio.com/items?itemName=Ollama.ollama): VS Code 1.127 or newer; install the extension, open Chat, choose a model from the Ollama section of the model picker; discovers models at http://127.0.0.1:11434; set the context length to at least 64k in Ollama's Settings and reload; "Ollama: Refresh Models" and "Ollama: Diagnose Models"; local models need no sign-in; cloud models need `ollama signin`.
  - [VS Code: model providers](https://code.visualstudio.com/docs/agent-customization/model-providers): the built-in Ollama provider is deprecated in favor of Ollama's extension; local models "work without GitHub sign-in or a Copilot plan"; inline suggestions and embedding features still need GitHub sign-in; models used by agents must support tool calling (the Qwen 3.5 and newer pages list tools). The page says the Local harness that allows this "is deprecated and will be removed in February 2027", so this section needs rechecking by then.
  - Continue (the older open-source route) was left out: its repository says it "is no longer actively maintained and is read-only", with a final 2.0.0 release.
- **Owner review (2026-12-09)**: the owner reviewed and vetted the article, its steps included, except the Mac steps, which wait until the owner has a Mac. The owner also confirmed that ollama.com/download shows a command first, with a "Download manually" link just below it for Windows and macOS.
- **Version notes**: **Not verified on a real machine or an official page**: the "Send a message" prompt text; the llama icon near the clock; Windows 11's "Terminal" and "Terminal (Admin)" entries on the Start button's right-click menu (Windows 10 shows "Windows PowerShell (Admin)" instead); VS Code's Help > Check for Updates path, the Extensions icon description, the "Chat" panel name, and "WSL: Ubuntu" in the corner; the Linux driver tools' names; whether the Linux install script starts Ollama as a service inside WSL (it does where systemd is on, the default for new Ubuntu installs, hence the `ollama serve` fallback); whether the Ollama extension runs on the Windows side or inside WSL (either way 127.0.0.1:11434 should reach WSL's Ollama under NAT, but mirrored networking or a firewall could change that). A test run through every section on real machines is strongly recommended before publishing.
- **Media suggestions**: Screenshot of the Windows terminal mid-download and then chatting; the VS Code model picker showing the Ollama section; VS Code's corner reading WSL: Ubuntu.

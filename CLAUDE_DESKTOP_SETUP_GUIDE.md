# 🧠 End-to-End Guide: Claude Desktop → GitHub Pages → Future AI Agent

**What you'll achieve by the end of this guide:**
- Claude Desktop set up with MCP tools (file system + GitHub)
- Your `meal_prep_plan.html` live on GitHub Pages
- A publishable blog article in the repo
- A foundation ready for future AI agent automation

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Install Claude Desktop](#2-install-claude-desktop)
3. [Set Up MCP: Filesystem Server](#3-set-up-mcp-filesystem-server)
4. [Set Up MCP: GitHub Server](#4-set-up-mcp-github-server)
5. [Verify MCP is Working](#5-verify-mcp-is-working)
6. [Create GitHub Repository](#6-create-github-repository)
7. [Upload Files with Claude Desktop](#7-upload-files-with-claude-desktop)
8. [Enable GitHub Pages Hosting](#8-enable-github-pages-hosting)
9. [Add the Blog Article](#9-add-the-blog-article)
10. [Test the Live Site](#10-test-the-live-site)
11. [Future: Self-Agent Integration](#11-future-self-agent-integration)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. Prerequisites

Before starting, make sure you have these installed:

| Tool | Purpose | Download |
|------|---------|----------|
| Claude Desktop | Your AI interface | [claude.ai/download](https://claude.ai/download) |
| Node.js (LTS) | Runs MCP servers | [nodejs.org](https://nodejs.org) |
| Git | Version control | [git-scm.com](https://git-scm.com) |
| A GitHub account | Hosts your site | [github.com](https://github.com) |
| Docker Desktop | Required for GitHub MCP | [docker.com](https://docker.com/products/docker-desktop) |

**Verify Node.js is installed:**
```bash
node --version   # Should show v18+ or higher
npx --version    # Should show a version number
```

**Verify Git is installed:**
```bash
git --version    # Should show git version 2.x
```

---

## 2. Install Claude Desktop

1. Go to [claude.ai/download](https://claude.ai/download)
2. Download for **macOS** or **Windows**
3. Install and log in with your Anthropic account (Pro or free)
4. Open Claude Desktop and verify it launches

> **macOS tip:** Drag Claude to your Applications folder. Launch it from there, not from Downloads.

---

## 3. Set Up MCP: Filesystem Server

This lets Claude Desktop read and write files on your computer.

### Step 3.1 — Find the config file

**macOS:**
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**Windows:**
```
%APPDATA%\Claude\claude_desktop_config.json
```

**Shortcut in Claude Desktop:**
Go to `Claude menu → Settings → Developer → Edit Config`

### Step 3.2 — Edit the config

Open the file in any text editor (VS Code, Notepad, TextEdit) and replace contents with:

**macOS:**
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/YOUR_USERNAME/Desktop",
        "/Users/YOUR_USERNAME/Documents",
        "/Users/YOUR_USERNAME/Downloads"
      ]
    }
  }
}
```

**Windows:**
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:\\Users\\YOUR_USERNAME\\Desktop",
        "C:\\Users\\YOUR_USERNAME\\Documents",
        "C:\\Users\\YOUR_USERNAME\\Downloads"
      ]
    }
  }
}
```

> Replace `YOUR_USERNAME` with your actual computer username.

### Step 3.3 — Restart Claude Desktop

Fully quit and relaunch. Look for the **🔨 hammer icon** in the bottom-right of the chat input box. Click it — you should see tools like `read_file`, `write_file`, `list_directory`.

---

## 4. Set Up MCP: GitHub Server

This lets Claude Desktop create repos, push files, and manage GitHub — all from chat.

### Step 4.1 — Create a GitHub Personal Access Token (PAT)

1. Go to [github.com/settings/tokens](https://github.com/settings/tokens)
2. Click **"Generate new token" → "Generate new token (classic)"**
3. Name it: `Claude Desktop MCP`
4. Set expiration: **90 days** (or longer)
5. Check these scopes:
   - ✅ `repo` (full control of private repos)
   - ✅ `workflow`
   - ✅ `read:org`
6. Click **Generate token**
7. **Copy the token immediately** — you won't see it again

### Step 4.2 — Make sure Docker Desktop is running

The GitHub MCP server requires Docker. Open Docker Desktop and wait until it shows **"Docker is running"** in the system tray.

### Step 4.3 — Update your claude_desktop_config.json

Add the GitHub server alongside the filesystem server:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/YOUR_USERNAME/Desktop",
        "/Users/YOUR_USERNAME/Documents",
        "/Users/YOUR_USERNAME/Downloads"
      ]
    },
    "github": {
      "command": "docker",
      "args": [
        "run",
        "-i",
        "--rm",
        "-e",
        "GITHUB_PERSONAL_ACCESS_TOKEN",
        "ghcr.io/github/github-mcp-server"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "YOUR_PAT_TOKEN_HERE"
      }
    }
  }
}
```

> Replace `YOUR_PAT_TOKEN_HERE` with the token you just copied.

### Step 4.4 — Restart Claude Desktop again

Fully quit and reopen. The hammer icon should now show both filesystem and GitHub tools.

---

## 5. Verify MCP is Working

Open a new Claude Desktop chat and type these test prompts:

**Test filesystem:**
```
List all files on my Desktop
```

**Test GitHub:**
```
List my GitHub repositories
```

If both return real results, your MCP setup is complete. ✅

---

## 6. Create GitHub Repository

In Claude Desktop, type:

```
Create a new public GitHub repository called "meal-prep-plan" with description 
"Halal, pre-diabetes friendly weekly meal prep plan with Walmart shopping links. 
Built with Claude."
```

Claude will use the GitHub MCP to create it. When done, it'll give you the repo URL like:
```
https://github.com/Zaheer2801/meal-prep-plan
```

---

## 7. Upload Files with Claude Desktop

### Step 7.1 — Save the meal plan HTML to your computer

Make sure `meal_prep_plan.html` is saved to your Desktop or Documents folder.

### Step 7.2 — Ask Claude to upload it

```
Read the file meal_prep_plan.html from my Desktop and push it to the 
meal-prep-plan GitHub repository as index.html in the main branch.
```

Claude will:
1. Read the HTML file from your local machine (using filesystem MCP)
2. Push it to GitHub (using GitHub MCP)
3. Confirm when done

### Step 7.3 — Also push a README

```
Create and push a README.md to the meal-prep-plan repo with this content:

# Meal Prep Plan
A complete 7-day halal, pre-diabetes friendly meal prep plan with:
- Weekly meal schedule with fixed eating times
- Sunday batch cooking guide (~90 min)
- Full Walmart shopping list with direct links
- Recommended carry-out containers

Built with Claude AI. View the live plan at: https://Zaheer2801.github.io/meal-prep-plan
```

---

## 8. Enable GitHub Pages Hosting

GitHub Pages converts your repo into a live website for free.

### Option A — Via Claude Desktop (fastest)

```
Enable GitHub Pages on the meal-prep-plan repository, set the source to 
the main branch, root folder.
```

### Option B — Manual (if GitHub MCP doesn't support this yet)

1. Go to your repo on github.com
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**

GitHub will show a green banner:
```
✅ Your site is published at https://Zaheer2801.github.io/meal-prep-plan
```

It takes 1–2 minutes to go live.

---

## 9. Add the Blog Article

Push the article (in the next file: `ARTICLE_MEAL_PREP_AI.md`) to the repo:

```
Push the file ARTICLE_MEAL_PREP_AI.md from my Desktop to the meal-prep-plan 
repository as ARTICLE.md
```

The article will live at:
```
https://github.com/Zaheer2801/meal-prep-plan/blob/main/ARTICLE.md
```

---

## 10. Test the Live Site

Visit your live URL:
```
https://Zaheer2801.github.io/meal-prep-plan
```

Test checklist:
- [ ] All 4 tabs work (Schedule, Prep Day, Walmart Shopping, Bowls)
- [ ] Walmart links open in a new tab
- [ ] Page looks good on mobile
- [ ] README renders correctly on the GitHub repo page

---

## 11. Future: Self-Agent Integration

This repo and Claude Desktop setup is a foundation for full AI agent automation. Here's the roadmap for your future self:

### Phase 1 — What you have now ✅
- Claude Desktop with filesystem + GitHub MCP
- Static HTML hosted on GitHub Pages
- Manual prompting to update files

### Phase 2 — Add a weekly auto-update agent
Use Claude with a scheduled trigger to regenerate or update the meal plan:

**Tools to add to your MCP config:**
```json
"brave-search": {
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-brave-search"],
  "env": { "BRAVE_API_KEY": "YOUR_KEY" }
}
```

**Prompt template to save as a Claude Project instruction:**
```
Every Sunday at 8am, check if the meal plan needs updating:
1. Read the current index.html from the meal-prep-plan repo
2. Check Walmart for price changes on the top 5 ingredients
3. If prices changed by more than 10%, update the shopping section
4. Push the updated file to GitHub
5. Post a summary of changes
```

### Phase 3 — Add a shopping list agent
Connect the Walmart API or web scraper to auto-generate a fresh cart:

```json
"desktop-commander": {
  "command": "npx",
  "args": ["@wonderwhy-er/desktop-commander@latest", "setup"]
}
```

This gives Claude terminal access to run scripts, open browsers, and interact with web pages — enabling it to check live Walmart prices.

### Phase 4 — Add a nutrition tracking agent
Connect to a health tracking API (Cronometer, MyFitnessPal) via MCP:

```
When I complete a meal, log it to Cronometer automatically. 
At the end of each day, compare my actual intake to the meal plan targets.
If I'm under on protein, suggest a quick snack from the approved list.
```

### Phase 5 — Multi-agent workflow
Orchestrate multiple Claude sessions using Claude Code:

```bash
# Install Claude Code
npm install -g @anthropic-ai/claude-code

# Run a meal plan update workflow
claude --mcp-config ./mcp-config.json "Update the meal plan for next week"
```

**Recommended MCPs to add over time:**

| MCP | Purpose | When to add |
|-----|---------|-------------|
| `filesystem` | Read/write local files | ✅ Done |
| `github` | Manage repos and push changes | ✅ Done |
| `desktop-commander` | Terminal + browser control | Phase 2 |
| `brave-search` | Live web search for prices | Phase 2 |
| `google-calendar` | Schedule meal prep reminders | Phase 3 |
| `notion` or `obsidian` | Log health notes and journaling | Phase 3 |
| `n8n` | Automate multi-step workflows | Phase 4 |

---

## 12. Troubleshooting

### Hammer icon not showing up
- Fully quit Claude Desktop (not just close window) — on Mac: `Cmd+Q`
- Check your JSON syntax — a missing comma breaks everything
- Paths must be **absolute** (no `~` shortcut in the JSON on some systems)

### GitHub MCP not connecting
- Make sure Docker Desktop is **running** before launching Claude
- Pull the Docker image manually: `docker pull ghcr.io/github/github-mcp-server`
- Check your PAT has `repo` scope enabled

### npx not found (macOS)
Symlink Node to a path Claude can find:
```bash
ln -s /opt/homebrew/bin/npx /usr/local/bin/npx
ln -s /opt/homebrew/bin/node /usr/local/bin/node
```

### GitHub Pages not loading
- Wait 2–3 minutes after enabling
- Make sure the file is named **`index.html`** exactly (lowercase)
- Confirm the branch is `main` not `master`

### Viewing logs
**macOS:**
```bash
cat ~/Library/Logs/Claude/mcp-server-*.log
```
**Windows:**
```
%APPDATA%\Claude\logs\
```

---

## Final Config Reference

Here is your complete `claude_desktop_config.json` with all servers:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/YOUR_USERNAME/Desktop",
        "/Users/YOUR_USERNAME/Documents",
        "/Users/YOUR_USERNAME/Downloads"
      ]
    },
    "github": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "GITHUB_PERSONAL_ACCESS_TOKEN",
        "ghcr.io/github/github-mcp-server"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "YOUR_PAT_TOKEN_HERE"
      }
    }
  }
}
```

---

*Built with Claude Sonnet 4.6 · May 2026 · github.com/Zaheer2801/meal-prep-plan*

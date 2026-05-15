# I Built a Complete Halal Meal Prep Plan with Claude AI — Then Hosted It for Free

*How an AI conversation turned into a live website, a Walmart shopping list, and a blueprint for autonomous meal planning*

---

I've been managing pre-diabetes for a while now. The hardest part isn't knowing what to eat — it's the time. I work six days a week, I eat halal, and I don't have hours to spend researching meal plans, calculating macros, or figuring out which containers to carry my lunch in.

So I decided to hand the whole thing to Claude.

What started as a simple "validate this diet plan" message turned into a 7-day meal prep system, a full Walmart shopping list with clickable links, container recommendations, step-by-step Sunday batch cooking instructions — and now a live website hosted on GitHub Pages.

Here's exactly how I did it, what Claude built, and how you can do the same.

---

## The Starting Point: A Diet Plan That Needed Work

I already had a rough meal plan from a previous conversation. It was targeting 1,600–1,800 kcal per day, 90–110g protein, with a South Indian food base — halal throughout, no pork, no beef.

Claude validated it and found real issues: the daily macro math didn't always add up, one snack was significantly below the calorie target, sodium wasn't addressed anywhere, and the cottage cheese recommendation had a halal compliance question (some brands use non-microbial rennet).

Useful. But I wanted more than a critique.

---

## What I Asked For

I gave Claude a few hard constraints:

- I only have **one day off per week** — all cooking happens on Sunday
- Every weekday meal needs to be **reheat-only, 3–5 minutes**
- Ingredients must be available **at Walmart**
- I wanted containers I could actually **carry to work**
- Include **boiled eggs and omelettes** — fast, cheap, high protein
- I'd recently tried a **Peruvian chicken bowl** and wanted similar flavors

Claude asked me three questions before building anything:
1. What time do you wake up and go to sleep?
2. How much weekday cooking time do you have?
3. How spicy do you like your food?

That's it. Three questions. Then it built a complete system.

---

## What Claude Built

### The Weekly Schedule

Every meal is timed: 7:15 AM breakfast, 12:30 PM lunch, 3:30 PM snack, 7:15 PM dinner. Sunday is the cook day, finished with a lemon herb salmon dinner. Weekdays are pure reheat — pull the container, microwave 3 minutes, go.

The rotation keeps things interesting without making Sunday unbearable:
- **Monday/Wednesday**: Turmeric chicken rice bowl
- **Monday/Thursday**: Peruvian chicken bowl with homemade aji verde sauce
- **Tuesday/Thursday**: Thai coconut chicken
- **Tuesday/Thursday**: Moroccan lentil and chickpea stew
- **Breakfasts**: Rotating between hard-boiled eggs, muffin-tin omelette cups, and overnight oats jars — all prepped Sunday

No day feels like a repeat because the sauces, spices, and sides rotate.

### The Sunday Prep Guide

8 tasks, ~90 minutes total. The key insight: most tasks run simultaneously.

Start the rice cooker, put eggs on to boil, and slide chicken into the oven — all within the first 5 minutes. While those run hands-off for 20–40 minutes, you blend the Peruvian aji verde sauce (5 minutes), make the Moroccan stew (30 minutes, one pot), bake the muffin-tin omelette cups (15 minutes), and portion overnight oats into jars (5 minutes).

Active cooking time is around 20–25 minutes. The rest is waiting.

By the end of Sunday, you have:
- 7 lunch containers ready
- 5 dinner containers ready
- 7 snack cups portioned
- 3 overnight oats jars in the fridge
- 8–10 hard-boiled eggs ready to peel

### The Walmart Shopping List

Every ingredient has a direct Walmart link. Claude used **Crescent Foods** for halal chicken — a halal-certified brand that's actually stocked at Walmart stores, not just online. Frozen salmon instead of fresh (same nutrition, better for the weekly budget). Steam-in-bag frozen broccoli with zero prep required.

Estimated weekly total: $70–80.

### Container Recommendations

Four picks for different needs:
- **GPED 24-piece set** — multiple sizes, covers the full week of fridge storage
- **Retrocular 3-compartment** — for carry-out days, keeps rice/protein/sauce separated so nothing goes soggy
- **Mainstays 10-piece** — single compartment, great value for dinners
- **50-pack 40oz round bowls** — disposable option for weeks when you don't want to deal with washing

---

## The Tech Stack: How It Became a Live Website

After Claude built the plan in our conversation, I asked it to create the whole thing as a downloadable HTML file.

The result is a single self-contained HTML page with four navigable tabs, a sticky nav bar, Walmart links styled as buttons, and a clean green-and-white design. No frameworks. No dependencies. Opens in any browser, works offline.

Then I took it further.

### Setting Up Claude Desktop with MCP Tools

Claude Desktop can be connected to external tools through **MCP (Model Context Protocol)** — think of it as giving Claude actual superpowers on your computer. I set up two:

**Filesystem MCP** — lets Claude read and write files on my local machine. Configuration goes in `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/yourname/Desktop",
        "/Users/yourname/Documents"
      ]
    }
  }
}
```

**GitHub MCP** — lets Claude create repositories, push files, and manage code directly from the chat window. Requires Docker Desktop running and a GitHub Personal Access Token.

Once both were configured, I restarted Claude Desktop and saw the 🔨 hammer icon appear in the chat input. That's the signal that MCP is live.

### Pushing to GitHub and Going Live

With MCP connected, I typed a single prompt:

> *"Read meal_prep_plan.html from my Desktop and push it to a new public GitHub repository called meal-prep-plan as index.html."*

Claude created the repo, read the local file, and pushed it — all in one conversation turn.

Then I enabled GitHub Pages (Settings → Pages → main branch → root) and within two minutes had a live URL:

```
https://Zaheer2801.github.io/meal-prep-plan
```

Free hosting. No server. No deployment pipeline. Just a conversation.

---

## What This Points To: The Agent Future

The setup I built is also a foundation for something more interesting.

Right now it's manual — I prompt Claude, it acts. But the same MCP infrastructure supports scheduled, autonomous workflows. Here's what comes next:

**Phase 2 — Weekly auto-update agent**: Add a web search MCP and Claude can check Walmart prices each Sunday, compare them to the plan, and push an updated version if ingredient costs shift significantly.

**Phase 3 — Shopping list agent**: Add the Desktop Commander MCP (terminal + browser control) and Claude can generate a fresh, pre-filled Walmart cart link based on what you've already used up from last week.

**Phase 4 — Nutrition tracking agent**: Connect to a health tracking API. Log meals automatically, compare against daily targets, and get a push notification if you're falling behind on protein.

**Phase 5 — Full multi-agent workflow**: Use Claude Code to orchestrate multiple sessions — one agent checks prices, another updates the HTML, another pushes to GitHub, another sends a weekly summary.

The infrastructure is the same. You just add MCP servers and better prompts.

---

## What I Learned

A few things worth knowing if you try this yourself:

**Constraints produce better results than open questions.** Telling Claude "I have one day off, six-day workweek, halal only, Walmart only, reheat in under 5 minutes" gave it enough rails to build something actually usable. Vague prompts produce vague plans.

**Ask it to do the math out loud.** Claude's original validation caught macro inconsistencies because I asked it to check the numbers explicitly. If you just ask for a meal plan without auditing, errors slip through.

**The HTML file format is underrated.** A single HTML file is readable on any device, shareable via a link, hostable for free, and doesn't require an account or app to view. For a personal tool like this, it's the right format.

**MCP is the real unlock.** Claude in a browser is useful. Claude with filesystem and GitHub access is a different tool entirely — it can take real action, not just generate text.

---

## Get the Full Plan

The complete meal prep plan — including the weekly schedule, Sunday prep guide, all Walmart links, and container recommendations — is live at:

**[Zaheer2801.github.io/meal-prep-plan](https://Zaheer2801.github.io/meal-prep-plan)**

The full source, setup guide, and this article are in the GitHub repo:

**[github.com/Zaheer2801/meal-prep-plan](https://github.com/Zaheer2801/meal-prep-plan)**

If you want to build your own version — different dietary requirements, different budget, different cuisine — the conversation approach works. Start with your constraints, let Claude ask its three questions, and give it something real to work with.

---

*Built in May 2026 using Claude Sonnet 4.6 via claude.ai. Setup guide written for Claude Desktop with MCP on macOS and Windows.*

---

**Tags:** `meal prep` `claude ai` `halal` `pre-diabetes` `github pages` `mcp` `ai tools` `health` `productivity`

**Cover image suggestion:** A flat-lay photo of prepped meal containers on a kitchen counter, or a screenshot of the live GitHub Pages site.

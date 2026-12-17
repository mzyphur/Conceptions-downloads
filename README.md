<p align="center">
  <img alt="Conceptions, powered by instats.ai" src="docs/images/banner.png" width="100%">
</p>

<h3 align="center">A platform for discovering, funding, measuring, and contributing to research</h3>

Conceptions is built on live data from funders and open research aggregators, with agentic AI that searches, connects and summarizes the evidence for you. Ask a question, start from a researcher, or paste your proposal. The agent plans the search, links grants to the people and publications behind them, and turns what it finds into briefings where every claim leads back to its source.

Core search works without AI. Personal noncommercial use and qualifying university use are free. For optional AI planning, summaries, Intelligence and Chat, use a personal or institutional API key or connect a supported local command-line tool (Claude Code, Codex CLI, Antigravity CLI, Grok Build or Mistral Vibe) using your own sign-in on your Mac.

**[Download for Mac](#install)** · Apple silicon (M1 or later), macOS 14 or later

The search for “river restoration” found 336 grants across 305 projects.

<p align="center">
  <img alt="Grants results for river restoration, with funder filters and award amounts" src="docs/images/screenshot-grants.png" width="100%">
</p>

Analytics counts 110 of those grants. The other 226 remain in Grants because their research purpose could not be verified.

<p align="center">
  <img alt="Analytics overview of the river restoration grants by funder and start year" src="docs/images/screenshot-analytics.png" width="100%">
</p>

With 20 grants selected, Metrics shows 100 publications on the topic and 17 additional publications linked to those grants.

<p align="center">
  <img alt="Citation metrics for publications from a river restoration search" src="docs/images/screenshot-metrics.png" width="100%">
</p>

## Start with a question

1. No account is needed to search. **Grants** and **Keyword** are selected on first launch. Enter “river restoration” and choose **Search**, or choose a card under **Try an example question**. Results arrive as sources answer. **Cancel** keeps completed pages and marks the search stopped early. Open a grant by its title and choose **Official record ↗** when available. Press Escape in Conceptions to return to the list.
2. To compare and save grants without a model, skip to step 5. For Chat or Intelligence, open **AI** and choose a model using an API key or a supported command-line tool you’ve signed in to. Open **Chat**, or type in **Intelligence → Your question** and choose **Ask**. Try “Show only grants from 2023” or “Select these grants.” The filters and checkboxes change in the window. **Undo** returns to the previous state.
3. Ask “Start a new search for fluid flow grants.” Before replacing unsaved work, choose **Save first** to keep the old search settings in **Account → My searches**, **Go ahead**, or **Keep this search**. Reopen completed conversations from **Saved chats**.
4. Select the records you want to read and choose **Ask Intelligence**. Ask what methods they used, or compare their dates or reported amounts. Open a numbered citation for its record and supporting passage. Statements that fail checking are removed.
5. To compare records side by side, tick two to five of one kind and choose **Compare**. To find opportunities, open **Find funding**, set **Applying as**, and choose **Search funders**. A connected assistant can also run comparisons and find calls in this window.
6. Use **Save** for a search or list, **Save selected** for checked records, and **Download** under an Intelligence answer for a briefing with citations.

Chat and Intelligence show progress and elapsed time while you wait. **Stop** keeps earlier replies and completed checked work, marked partial. Check records across tabs and searches to ask about them together. With nothing checked, Chat uses the active view. Choose **Show more** to include additional rows, or ask for a count across all matching results. [Read the user guide](docs/USER-GUIDE.md) for selection, comparisons and recovery.

Grant searches keep collecting matches from each source automatically. You can sort while results arrive. The order can change as new grants appear. Open **Details** to check coverage. If a source gives no total, the number left is unknown. For a smaller sample, enter a number under **Sources and APIs → [Records per source](docs/USER-GUIDE.md#choose-award-sources-and-search-limits)**. Clear it to return to **All**.

For another search, open **Searching for** and choose **Grants**, **Publications** or another type. Enter a topic, a researcher or an award number.

To work from Claude Desktop, open Conceptions from Applications and choose **Account → Connect Claude**, then **Install** in Claude on the first connection. [Connect an assistant](docs/USER-GUIDE.md#connect-your-assistant).

Choose **Searching for → Creative outputs** or open **Creative outputs** in **Outputs**. Import a school or department register to compare exhibitions, performances and other works with repository records. Open a count to check the works and source fields behind it. [Compare creative outputs](docs/USER-GUIDE.md#compare-creative-outputs).

## Connect sources when you need them

Open **Sources and APIs → Your keys (optional)** to add your own keys. You can search OpenAlex and OpenAIRE without personal keys. If a publication comparison needs another page of OpenAlex records, add a free OpenAlex key and rerun it. A USPTO key enables US patent searches. A CORE key adds CORE publications. A Semantic Scholar key gives you your own request allowance. [Manage source keys](docs/USER-GUIDE.md#add-your-own-source-keys).

Under **AI services**, add a key for OpenAI, Anthropic, Google Gemini, xAI, Mistral or Instats. Choose **Test connection** to try a short example. Saved keys stay in your system credential store. [Choose a connection](docs/USER-GUIDE.md#connect-an-ai-service) in **AI** before you send a question.

Choose **Classifications** beside a result or selection count to group records by research field or UN Sustainable Development Goal. Open a count to check the records behind it. Source labels and published mappings work without a download. For suggestions from grant and publication text, download the optional model in **Account → Settings → Local intelligence**. [Local intelligence](docs/USER-GUIDE.md#local-intelligence).

## Install

[User guide](docs/USER-GUIDE.md) · [Release notes](CHANGELOG.md) · [Data and privacy](SECURITY.md) · [Classification methods and model credits](docs/sources/field-classifications.md)

[Contact Instats](https://instats.ai) for written permission before business use or paid consulting.

**Mac** (Apple silicon, M1 or later, macOS 14 or later; Intel Macs are not supported). Review the [free use terms](LICENSE) before downloading. Download [Conceptions.dmg](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions.dmg), open the disk image and drag Conceptions to Applications. Open Conceptions from Applications. Conceptions is signed and notarized. If macOS asks whether to open an app downloaded from the Internet, choose **Open**. Conceptions opens in its own window, with standard Mac menus and full screen. Press any key to skip the opening. Choose **Tour → Tour of Conceptions** for a short tour of the highlights. Open **Help → Conceptions Help** for the guide offline.

Latest version: Conceptions 2.4.8, released 17 December 2026. [Release notes](https://github.com/mzyphur/Conceptions-downloads/releases/tag/v2.4.8)

## What we stand for

- **Independent research.** Anyone can use Conceptions for personal, noncommercial research without a university affiliation.
- **Connected evidence across the research lifecycle.** Follow the relationships between funding, publications, data, patents, trials and later use.
- **Discovery beyond prestige.** Surface relevant, overlooked work through its content and contribution, with preprints and openly reviewed research fully discoverable.
- **Evidence for informed judgment.** Bring together methods, reviews, data, code, replications and corrections, and explain what each can establish.
- **Recognition of diverse contributions.** Make software, datasets, methods, teamwork and community benefit visible alongside publications.
- **Transparency and agency.** Show sources, methods, coverage gaps and uncertainty, and let people inspect, correct and reuse the evidence about them.

## Join us

Research intelligence shouldn't depend on what an institution can afford. Tell us which funders to add, where a record needs correcting or what question you would like Conceptions to answer. Write to [info@instats.org](mailto:info@instats.org).

## License

Conceptions is free for personal, noncommercial use and for qualifying university teaching, academic research, grant development, research management and internal administration. Universities may deploy the app to staff, students and appointed researchers. Industry sponsorship is compatible with free university use when the university retains academic control and the right to publish, subject to the [Conceptions Personal and University License](LICENSE).

Business use, including internal evaluation, and paid consulting require prior written permission from Instats Holdings Pty Ltd. Government agencies and other organizations outside the university permission also need written permission. Optional services may cost extra.

See [NOTICE](NOTICE) for trademarks and source terms, and [third-party notices](THIRD-PARTY-NOTICES.md) for the software, data, fonts and optional model.

[Review the free use terms](LICENSE) before downloading.

**Download:** [Conceptions.dmg for Mac](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions.dmg)

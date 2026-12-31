<p align="center">
  <img alt="Conceptions, powered by instats.ai" src="../images/banner.png" width="100%">
</p>

# Your first hour with Conceptions

This guide takes you from installing Conceptions on Mac or Windows to running your first live grant search, mapping where the funding goes, asking a checked question with an AI service, saving a report, and finding offline Help when you get stuck. Core search, maps, comparisons, and exports work without an AI account.


## Install and open Conceptions

Review the [free use terms](../../LICENSE) before installing. Conceptions is free for personal, noncommercial use and for the noncommercial work of universities, nonprofits, charities, and governments.

1. **On Mac** (Apple silicon, M1 or later, macOS 14 or later; Intel Macs are not supported): [download Conceptions.dmg](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions.dmg), open the disk image, and drag **Conceptions** to **Applications**. Open **Conceptions** from **Applications**; if macOS asks whether to open an app downloaded from the Internet, choose **Open**.
2. **On Windows** (Windows 10 or 11, 64-bit x64): [download Conceptions-Setup.exe](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions-Setup.exe) and run it. The installer installs for your account only and requires no administrator rights. Stay online during setup so it can download WebView2 if needed. Open **Conceptions** from the **Start menu**. The installed app is checked on Windows Server 2022, not yet on a Windows 11 PC.
3. Click or press any key to skip the opening screen.

**What should be on screen:** The Conceptions window with the navy top bar (**Conceptions · Powered by instats.ai**), the search box with **Keyword** and **Grants** selected, **Try an example question** cards, and **See an example**. Choose any of the six **Try an example question** cards, such as **Networks** to see who Yale works with on back pain, **Compare** to compare economics departments across UK universities on publications, citations, and grant funding, or **Workflow** to write a report on UCLA's environment for influenza research and make it repeatable for any topic.

**If it is not:** Reopen the app. If a message mentions port 8765, close the program using that port and try again; if the problem continues, restart your computer. Without an internet connection, choose **See an example** to explore bundled results offline. [Install the app and run your first search](../USER-GUIDE.md#install-the-app-and-run-your-first-search)

## Run your first search

No account is needed to search.

1. Leave **Grants** and **Keyword** selected so the search runs without AI.
2. Type "mangrove" in the search box and press Enter or choose **Search**.
3. Open any grant by its title to read its investigators, organization, dates, and funding amount.
4. Click a source tag beside any field to see where that value came from, or choose **Official record ↗** to verify the award on the funder's website. Press `Escape` to return to the list.

**What should be on screen:** Grants arriving as each live source answers, with **Filters** on the left (**Funder**, **Start year**, **Organization**, **Amount reported**, and **Currency**), and **Select all**, **Sort**, **Show abstracts**, **Save**, and **Details** along the top of the list.

**If it is not:** If a search runs long or one source stalls, choose **Cancel** to keep every grant already read. Choose **Continue** if offered or **Search again** if nothing arrived. Open **Details** to see which sources finished. **Try again** under **What is missing or kept apart** retries incomplete sources and can repeat the whole search if no grants were kept. If no grants match, clear a filter or search again with fewer words. [Narrow and read awards](../USER-GUIDE.md#narrow-and-read-awards) · [Continue with partial results](../USER-GUIDE.md#continue-with-partial-results)

![Grants search results for mangrove, showing filters, award IDs, abstracts, and reported amounts](../images/screenshot-grants.png)

The picture shows grants from the European Commission. If you filtered by funder, choose **×** beside the funder’s name to include all funders on the map.

## See your results on a map

1. Choose the **Visualize** tab in the tab bar. **Where funding goes** opens automatically for your grant search.
2. Click any place circle on the map (or any row under **Places by grants held** on the right) to inspect the organizations and awards at that place.
3. Try switching between **Globe** and **Flat**, or between **Map**, **Chart**, and **Table**.
4. Return to **Grants** (or click **‹** left of the tabs) to confirm your search list and any ticked grants stayed exactly as you left them.

**What should be on screen:** A world map showing where the retrieved grants are held, the ranked list of places beside it, and the **Grant start year** slider along the bottom.

**If it is not:** If the map reports that some awards could not be placed, open **Details** to see which grants lacked an organization or place match. If you clicked away from a view and want it back with its filters intact, choose **‹** left of the tabs (`Command+[` on Mac, `Alt+Left` on Windows). [Where does the funding go](../USER-GUIDE.md#where-does-the-funding-go)

![Visualize view showing on a globe where the same mangrove grants are held, with Places by grants held](../images/screenshot-maps.png)

## Ask your first question to an AI service

Connecting an AI service is optional. Searching, filtering, mapping, comparing, and exporting all work without one. Open **AI** in the top bar to connect in whichever way suits you:

- **Instats AI:** Choose **Instats 7.3 min**, **Instats 7.3 mid**, or **Instats 7.3 high** (API calls use the OpenAI standard). If no key is saved yet, choose **Manage keys on instats.ai**, paste your Instats API key, and choose **Save**.
- **Another provider API key:** In **Sources and APIs → Your keys (optional) → AI services**, choose **Add key** beside OpenAI, Anthropic, Google Gemini, xAI, or Mistral. Paste the key, choose **Save**, then **Test connection** to verify access without sending research data. In **AI**, select the provider and choose **Connection → API key** if offered.
- **Local command-line tool:** If you already use Claude Code, Codex CLI, Grok Build, Mistral Vibe, or Antigravity CLI, select it in **AI**.

Saved keys stay in your system credential store (macOS Keychain or Windows Credential Manager).

Then try your first question:

1. Open **Chat** and ask about the grants on screen, such as "Show only grants from 2023" or "Which funders appear most often here?".
2. To ask about specific awards, tick two or three grants in **Grants**, choose **Ask Intelligence**, type your question, and choose **Ask**.
3. Click a numbered citation in the answer to inspect the exact source record and supporting passage.

**What should be on screen:** Live progress while the model works, followed by a checked answer with clickable numbered citations. When Chat narrows or selects grants in the window, the filter chips or checkboxes update and **Undo** lets you reverse the change.

**If it is not:** If your API key is refused, choose **Replace key** in the message (or update it in **Sources and APIs → Your keys (optional) → AI services**); the question you typed stays in the box. If a command-line tool is not signed in, choose **Sign in to** in **AI** (or run `agy login` in a terminal for Antigravity CLI). If an answer is taking too long, choose **Stop** to keep earlier replies and completed checked work. Any drafted statement that fails verification against the records is removed rather than shown unchecked. [Connect an AI service](../USER-GUIDE.md#connect-an-ai-service) · [Use your Instats API key](../USER-GUIDE.md#use-your-instats-api-key)

## Save your first report or spreadsheet

1. On **Visualize → Places → Where funding goes**, select **Map**, then choose **Save → Report…**.
2. Enter a report title. Add a short note or open another view to add it too. Under **Kind of file**, choose **Word** or **Web page**. In the desktop app, you can also choose **PDF**. Choose **Desktop**, **Documents**, or **Downloads** under **Folder** if shown, then choose **Save**.
3. To export the grants for a spreadsheet instead, tick two or three grants in **Grants** and choose **Save selected → CSV for grants** (or **JSON with sources**), or choose **Save → CSV for spreadsheets** for the whole list.
4. Reopen the saved file and check that the award IDs, counts, and source links match what you saw on screen.

**What should be on screen:** In a browser, **Save** downloads the file. In the desktop app, look for **Open** and **Show in Finder** on Mac or **Show in File Explorer** on Windows. Check **Details** for the path. Reports saved with **Save → Report…** also appear under **Account → Saved results**.

**If it is not:** If the chosen folder fails, the app tries the other two. If all three fail, choose **Try again** or use **Save As…** for Word or a web page. Canceling the **Save As…** dialog leaves no file and keeps what you ticked. Every report recounts its grants and papers itself and refuses a picture whose numbers no longer match. [Make a report on this](../USER-GUIDE.md#make-a-report-on-this) · [Saved files](../USER-GUIDE.md#saved-files)

## Run a workflow

Open **Workflows** to run a saved multi-step task with one form and produce a checked report to save as a Word file (`.docx`), a web page (`.html`), or a PDF in the desktop app.

1. Choose **Run** on **Research environment**, enter the university, topic, and years, then choose **Continue**. Select funders and choose **Run**. If prompted, select **Choose an AI assistant** or **Go on without the text**. When asked, select two to five universities and choose **Continue**.
2. Watch each step finish, use the links under figures, such as **Show 30 grants**, to inspect the underlying grants or papers, and save the report.
3. To turn your own finished **Chat** or **Intelligence** steps into a repeatable workflow, choose **Make this a workflow** under the answer, check what stays fixed and what is asked each time, and choose **Save**.

**What should be on screen:** A completed report built from fresh public records, with sources and coverage notes included. If a source could not be read, the run is marked **Read in part**.

**If it is not:** Choose **Stop workflow** on the progress line to keep what was already read. [Workflows](../USER-GUIDE.md#workflows) · [Repeatable workflows for your office](FOR-UNIVERSITIES.md#repeatable-workflows-for-your-office)

## Connect sources when you need them

You can search OpenAlex, OpenAIRE, and the Australian health award lists (NHMRC and MRFF) without personal keys. Open **Sources and APIs → Your keys (optional)** when you want higher allowances or additional sources:

- **OpenAlex:** Add a free key to raise the daily allowance or read another page of records in a publication comparison, then rerun it.
- **Patents and government reports:** Add a USPTO key for US patents, European Patent Office credentials for worldwide patent families, and a GovInfo key for US government reports.
- **More funders and publications:** Add a SweCRIS token for Swedish research funders, a KAKEN application ID for Japan's KAKENHI grants, a CORE key for CORE publications, or a Semantic Scholar key for your own request allowance.

Choose **Classifications** above the results or beside the selection count to group records by research field or UN Sustainable Development Goal, and open any count to inspect the records behind it. Source labels and published mappings work without a download. For suggestions from grant and publication text, download the optional on-device model in **Account → Settings → Local intelligence**. [Add your own source keys](../USER-GUIDE.md#add-your-own-source-keys) · [Group records by goal or field](../USER-GUIDE.md#group-records-by-goal-or-field) · [Local intelligence](../USER-GUIDE.md#local-intelligence)

## Find Help and move around

1. Press `F1` or choose **Help → Conceptions Help** (or **Details → How this works** on any view) to open the guide at the section for what is on screen. Help works offline and leaves your search results and ticked records untouched.
2. Type a few words in Help to search another topic, choose **All sections** to browse, or press `Escape` to return focus to the control you were using.
3. Choose **Tour → Tour of Conceptions** (or **Tour this tab**) anytime for short steps on your current results or an example.
4. If something goes wrong, choose **Report a bug** at the foot of **Chat** or under **Account → Report a bug**. Your email app opens a draft with technical details and room to say what happened. It never includes your search words, pasted abstracts, keys, or messages. [Report a bug](../USER-GUIDE.md#report-a-bug)

**What should be on screen:** The offline Help panel opened to the matching section, with working search and section navigation. Saved searches (**Account → My searches**), saved results (**Account → Saved results**), and your chosen text size remain when you quit and reopen Conceptions.

**If it is not:** When Help is unsure which section fits your words, it lists **Closest sections** above **All sections**. Pick one, browse them all, or try another phrase. You can also ask Chat or Intelligence any how-to question (such as "How do I see who funds a university?") to read the guide's steps and open the view directly.

| Task | Mac | Windows |
|---|---|---|
| Open Help | **Help → Conceptions Help** (`F1`) | **Help → Conceptions Help** (`F1`) |
| Open Settings | **Conceptions → Settings…** (`Command+,`) | **File → Settings…** (`Ctrl+,`) |
| Go back or forward | **‹** / **›** or `Command+[` / `Command+]` | **‹** / **›** or `Alt+Left` / `Alt+Right` |
| Change text size | `Command+=` (or `+`) / `Command+-` / `Command+0` | `Ctrl+=` (or `+`) / `Ctrl+-` / `Ctrl+0` |
| Full screen | **View → Enter Full Screen** | **View → Enter Full Screen** (`F11` on the keyboard) |
| Quit Conceptions | **Conceptions → Quit Conceptions** (closing the window keeps it running) | Close the window or **File → Exit** |

Ready for more? Browse [What you can do with Conceptions](WHAT-YOU-CAN-DO.md) by role, or read [Where the data comes from and how answers are checked](DATA-AND-CHECKS.md).

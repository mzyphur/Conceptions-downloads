# Conceptions by instats.ai user guide

## Install the app and run your first search

Review the [license terms](https://github.com/mzyphur/Conceptions-downloads/blob/v3.0.0/LICENSE) before installing. This release is free for personal, noncommercial use and for the noncommercial work of universities, nonprofits, charities, and governments. Business use, including internal evaluation, and paid consulting require prior written permission from Instats Holdings Pty Ltd. Optional services may cost extra. See **Account → About Conceptions** for the license terms.

Find a grant on your topic and check the award at its source.

1. Install the app for your computer:
   - **Mac** (Apple silicon, macOS 14 or later): [download Conceptions.dmg](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions.dmg), open the disk image, and drag **Conceptions** to **Applications**.
   - **Windows** (Windows 10 or 11, 64-bit x64): [download Conceptions-Setup.exe](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions-Setup.exe) and run it. It installs for your account only and needs no administrator rights or separate Python installation. Stay online during setup so it can download WebView2 if needed. The installed app is checked on Windows Server 2022, not yet on a Windows 11 PC.
2. Open **Conceptions** from **Applications** on a Mac or the **Start menu** on Windows. Click or press any key to skip the opening.
3. Choose **Grants**, use **Keyword** for a search without AI, type “river restoration”, and choose **Search**. Results appear as each source answers.
4. Open a grant by its title. Every value names its source. Open a source tag to see what the source reported and when, or choose **Official record ↗** to read the award on the source's website.

If Conceptions cannot start, reopen it. If the message mentions port 8765, close the program using that port first. If the problem continues, restart your computer and try again.

Live searches need an internet connection. To explore without one, choose **See an example** on the start screen. If the app opens on recorded sources, every tab shows **Recorded sources** with the capture date, and saved searches and reports keep that date. **Help → Conceptions Help** opens this guide at the part about the view on screen, and works offline. Type a few words to find another part, or choose **All sections**. In the desktop app, web links open in your browser and leave Help and your work in place.

After exploring the example, choose **New search** to search your topic with the sources, filters, and record limit you had before.

## Choose your next task

- [Search](#search) for a topic or award number, [choose sources](#choose-award-sources-and-search-limits), or [add keys](#add-your-own-source-keys).
- [Read and compare grants](#grants), [compare funders](#funders-and-funding-reports), [map your results](#visualize), or [chart awards](#analytics).
- [Find funding](#find-funding), [decide whether to apply](#decide-whether-to-pursue-a-call), or [save deadlines](#keep-deadlines-and-investigate-the-funder).
- [Find papers and other outputs](#outputs), [compare creative outputs](#compare-creative-outputs), or [group records by goal or field](#group-records-by-goal-or-field).
- [Find researchers](#researchers-and-institutions), [compare departments](#compare-departments), or [compare institutions](#compare-institutions-on-publications).
- [Explore Metrics](#metrics), [check the method](#method), or [look up a calculation](#how-figures-are-calculated).
- [Connect an AI service](#connect-an-ai-service), [ask in Chat or Intelligence](#intelligence-and-chat), [ask about a very large set](#how-much-ai-reads-at-once), [dictate a question](#speak-into-a-text-box), or [connect an assistant](#assistant-connection).
- [Run a workflow](#run-a-workflow) or [make a finished request into one](#make-a-finished-request-into-a-workflow).
- [Report on researchers](#researcher-reports), [save a comparison](#save-an-institution-comparison-brief), or [report on selected records](#reports-on-selected-grants-and-papers).
- [Save and share work](#save-and-share-your-work), [check for new results](#check-for-new-results), or [reopen a conversation](#keep-reopen-and-rename-conversations).
- [Take a tour](#tour-and-navigation), [use the Mac or Windows window](#mac-and-windows), or [manage local data](#privacy-and-recovery).

## Search

Choose what to search for, then type a question or keywords and press Enter.

### Search by topic, question, or identifier

1. **Grants** is selected when you first open Conceptions. Press Enter or choose **Search** for a keyword search without AI. Choose one or more types below the box: **Grants** for awarded funding, or **Publications**, **Datasets**, **Software**, **Patents**, **Clinical trials**, and **Policy documents** for outputs. Change types under **Searching for** after a search.
2. Enter a topic or paste an abstract. To limit grants to an institution, set **Institutions** under **Sources and APIs**.
3. Open **Grants** for awards or **Outputs** for the other types. Entering a name counts grants that list the name as an investigator and grants that match the words in their text. For NHMRC and MRFF, try a first and last name with or without a title. **Relevance** puts listed investigators first. When both kinds are in the results, **Show investigator matches** narrows the results already read. **Details** gives the two counts under **How people match**. A listed name describes the award’s source. For a search of the investigator fields alone, enter **investigator: First Last**.

A count says how many records match, and a match can be a passing mention. **Show abstracts** highlights matching words where a source gives an abstract, and **Why this result** on an open grant says more. Charts, reports, and replies call these figures results of the search.

For grants and publications, use double quotes for a phrase such as **"ovarian cancer"**. Combine alternatives with **OR** and require another term with **AND**. For example, **(asthma OR COPD) AND children** looks for either condition in children. **NOT** applies to the next word, quoted phrase, or group in parentheses. Use **stroke NOT "heart failure"** to leave out that phrase.

**(asthma OR COPD) NOT smoking** applies the exclusion to both alternatives. Two **NOT** operators on one term make it required again. Operators also work in **HIV OR AIDS**. A title or sentence in capitals is read as text. Results show how the search was read.

If a phrase, group, or operator is unfinished, a line under the box explains what is missing. Edit your text or choose the suggested search. A pasted passage or a question in plain words can contain stray punctuation. In a grant text filter, choose **Use** to apply the suggestion to the current list. Chat, Intelligence, and connected assistants can tell you what to correct in your request. Chat and Intelligence correct unfinished searches and filters they write themselves.

**Efectos de las redes sociales en la democracia** requires **redes**, **sociales**, and **democracia**. Quote phrases to keep connectors.

**Work on ancient philosophy** requires **ancient philosophy**. Both words count in **social work**. The letter stays with the name in **vitamin a deficiency** and **hepatitis a**. In **towards a circular economy**, the article drops out.

A long search keeps its operator grouping, and repeating an **OR** alternative changes nothing.

Ordinary words such as **STROKE** match in any case. In **adult STEM cells** and **ART history**, both the ordinary word and the initials count. **Why this result** quotes the form found. **STEM education** keeps the initials. Quote **"STEM"** to require capitals. A search for **AIDS** uses the abbreviation. Use **Include “aids”** below the search box to search the ordinary word too. Known abbreviations and their full names can match each other. If the source writes the whole title or passage in capitals, **Why this result** flags that evidence. Search **C++** or **C#** as written. The sign must occur in the source text.

NSF, NIH, and Europe PMC search both regular word forms in a topic search. **Reef** also finds **reefs**. Quoted phrases, names in person lookups, recognized institution, funder, and place names, identifiers, and abbreviations keep their original form. Sources get exclusions as typed. In grant text, unquoted included and excluded words match plurals, spellings, and related endings. **Adaptive** finds **adaptation** and **cognitive** finds **cognition**. **Additive** finds **additives** and skips **addition**. Quotes require the words in order as written. **Method** shows the query the source received. Its count, the number of matches still to read, and later pages all refer to that query.

Conceptions leaves out records that lack a required phrase. Records with too little text to check it or only some of the required words can appear as partial matches outside the counts. A search for **influenza** excludes grants that only mention the bacterium Haemophilus influenzae.

For a question such as “How many grants funded stroke research from 2020 to 2024?”, **Keyword** searches the words and labels the resulting keyword matches. Use **Choose a search plan** to pick an AI plan, or **Ask in Chat** to send the question there. **Ask in Chat** also appears when no grant matches all of three or more words. To set year limits yourself, enter the years in **Sources and APIs**. To search again without them, remove their chip above the grants.

For a pasted passage, choose **Plan a grant from an abstract** beside the search box or from the keyword results for two or more sentences. The plan opens with the passage ready for you to edit. The results are grants similar to the passage, not a full count. **Details** names the phrases searched. **Require all these words** searches for grants with every one of these phrases, and a new query you have begun stays in the box.

NIH, NSF, UKRI, and CORDIS are first asked for grants that hold the main words together, then for each part. Grants appear while the sources are still being read and stay in that order if you press **Cancel**. A part that alone matches thousands of grants, such as "machine learning", is read only together with your other words. **Details** names that part and how many grants it matches. To read them all, search for that part alone.

When sources list the same verified award, **Grants** shows one row with links to both records. Missing amounts, names, or dates can come from the other source, with its name beside the field. If two sources give different figures for the same measure, the funder's own figure comes first. Open the award and look under **Award details** for the other figure.

ARC, Crossref, the Austrian Science Fund, NHMRC, and MRFF can return partial matches. **Grants** leaves them out of its count. **Partial matches** shows how many there are in parentheses. Choose it to include them in the list, filter counts, and downloads, even when the confirmed count is zero. **Hide partial matches** reverses this. Your ticks stay available. When you ask Chat, Intelligence, or a connected assistant for the next page, the count still separates confirmed grants from partial matches. If you checked two yearly records of one NIH grant and a partial match, each page counts one confirmed grant (two records) and one partial record. A count by year says how many of the grants found it counted and why partial matches were left out. A ranking gives a partial match no place, even one you have ticked, and names it under the ranks. A workflow step and its report keep that explanation when you reopen the run.

### Try an example question

Under **Try an example question**, each card shows a short question; point to it to read the full one. **Find funding** plans a grant. Choose **Networks** to map Yale’s research partners or **Funding flows** to see who funds the University of Melbourne, on which topics, and through which grant schemes. For **Workflow**, check the years, choose **Continue**, and review the funders before you run the report on UCLA’s environment for influenza research. Choose **Compare** to open **Compare units** for economics in the United Kingdom. Choose **Find departments**, check the names and years, then compare publications, citations, and grant funding. Choose **Outcomes** to search the University of Pennsylvania’s mRNA grants and see which papers, trials, and patents the sources link to them. Open **Earlier searches** to revisit searches from this session. Choose **New search** beside **Tour**, or the Conceptions logo, to start again.

### Look up an exact award and its papers

Choose **Grants**, select the registers you want to check, and enter the award number or code by itself. Include the register before the number to check just that issuer, for example `nhmrc:2043417` or `MRFF EPCD000005`. Put several numbers on one line separated by spaces, commas, or semicolons, or paste one per line. **Details** gives the outcome for each entry in each register checked. When two registers use the same number for different awards, both can appear.

Enter an award number with a topic, such as `NIH grant R01MD019124 and related stroke research`. The app looks up the award and searches the remaining words. In relevance order, verified identifier matches come first. The search shows the remaining words and gives an outcome for each identifier, including any that a selected source could not check. The same reading applies when you run a saved search again or ask an assistant to start the search. For publications, you can use a DOI, PMID, or PMCID with a topic in the same way.

You can name an ARC scheme with an award number, such as `ARC DP for DP200100219`, to look it up without AI. A bare number in a sentence stays part of the text search. If a number or code could also be a year, a quantity, or another kind of identifier, **Grants** checks the selected registers that accept its format first. If they all answer and none has it, the search continues with those words. The same applies to a list made up entirely of possible award numbers. A register that did not answer leaves the lookup open. **Publications** searches those words whether or not **Grants** finds an award, and publications linked to found grants are listed separately. Put a number in double quotes to search it directly as text. Use a colon after the register's name, such as `mrff:EPCD000005`, to request only an award lookup. **Filter by text** keeps a verified award match and checks the words when a possible number does not match the award.

Select **Grants** and **Publications**, keep **Keyword**, and check **Linked publications** in **Sources and APIs**. Enter the award number, such as `NSF 2142761`, and choose **Search**. Open the award in **Grants** and read **Linked outputs** for papers tied to it. This opens on a grant already listed, including while that search is still finishing. Each paper is listed once, with a line for every source that links it to the award: **Crossref funding entry**, **NIH RePORTER project publication**, **NSF award record**, **OpenAlex award link**, or **Europe PMC grant list**. In **Outputs**, **Details** says how many awards each source read and how many were not read. If a lookup stops or a source fails, the papers already read stay marked as incomplete and **Look up again** there reads only what is left. To look beyond the papers already listed, open the award in **Grants** and choose **More → Find other linked outputs**. For other papers on the topic, search with words from the title. When NSF lists papers without a usable DOI, the award says how many. They are not counted or matched by title.

In **Grants**, expand an NIH award to see its other records. A grant counts once across years and supplements. A contract counts once across modifications and task orders. Open its details to see the full contract number. When the number is missing, each record counts separately. **Not linked by NIH at contract level** means NIH's publication lookup cannot distinguish this contract from others with the same shortened number.

Ask **Chat**, **Intelligence**, or a connected assistant to open an award's **Linked outputs** or export them with sources. The export is the same CSV as the window's, with a short report. Each row names its source, how it is linked to the award, and when the source was checked. A source that was stopped, failed, or needs a key is marked **not read**, and **Check again** reads only that source. When **Linked publications** was unchecked, the window and the CSV say that the lookup was not requested. When two funders use the same award number, name the funder. **NIH project series** marks links to the whole project rather than one **Specific NIH award year**.

Close a grant's **Linked outputs** to return keyboard focus to **More** on that grant.

For an OpenAIRE award, select **OpenAIRE** and enter the award code or use `openaire:FUNDER:AWARD_ID`. For a Canadian disclosure, select **Canadian federal grant disclosures** and paste the reference. If agencies share a reference, qualify it as `canada:AGENCY:REFERENCE`.

### Choose award sources and search limits

When no grant matches the whole search, or no publication or other output is found, and a word looks mistyped, **Did you mean** offers the likely spelling. Press it to search again. Chat, Intelligence, and connected assistants name it too. Your words are never changed for you. To find the spelling, the words unfamiliar to the app are looked up in OpenAlex titles.

**Exact words** in the search plan menu, left of the box, finds each word only as typed. It puts quotation marks around your words. Switch it off to get back what you typed. A funder you name still limits the search.

Open **Sources and APIs** in the top bar. Under **Award sources**, check individual sources, choose **All sources**, or use **Only direct funders** to leave out collections from multiple funders. **OpenAIRE funder** narrows that collection to one funder. **Crossref grant records** finds research awards that fifteen funders register with Crossref, among them FRQ, FCT, ANR, the US Department of Energy, the American Heart Association, DFF, WWTF, and the Moore Foundation. Some of these funders also pay for things other than research. Their awards are listed but not counted in **Funders** when the record does not show a research purpose. Wellcome awards come through **Europe PMC Grant Finder**. **SweCRIS (Swedish research funders)** searches Swedish research projects once you add your own SweCRIS token in **Sources and APIs → Your keys (optional)**. **KAKEN (JSPS KAKENHI)** lists Grants-in-Aid projects once you add a KAKEN application ID under **Your keys**; amounts are in yen and each project opens its public KAKEN page.

The grant list, counts, charts, reports, and exports use the start date, then the funding commencement year, then the NHMRC announcement year. When a list includes grants with only an announcement year, the filter says **Start or announcement year** and the CSV gives the basis beside the year. A comparison counts these grants by announcement year. If any were announced in the year before the cutoff, it shows how many. Their funding may have begun in the next period. A year filter leaves grants with no year outside the range. In **Who is funded**, ask “How has that changed since 2020?” to compare grants before and since that year in the picture. The current year is unfinished and a partial read cannot establish a trend.

Set **Start year** with four digits in **From** or **To**, and use **Exclude terms** to omit unwanted topics. **Results per source** is blank (**All**) by default and reads every matching award each source returns. Type a number to cap each source or clear it to read all matching awards. **Details** shows how the cap applies. **Keyword + AI** can return up to twice the cap. Choose **Done** and run the search. These settings apply to grants.

Choose **Reset sources and filters** to select every available award and linked publication source, clear years, institutions, excluded terms, ARC filters, and the OpenAIRE funder, and clear **Results per source** back to **All**. Your query, record types, search plan, and API keys stay unchanged. Choose **Done**, then **Search**. Chat, Intelligence, and connected assistants can show you where to reset the settings. You press the button yourself.

For ARC grants, type a full name or a common short form such as “Melbourne”, “UQ”, or “USyd” under **Institutions**. Separate names with commas. **Sources and APIs → Details** explains when institution suggestions apply. A name that matches one institution runs at once and the box shows the full name. If several share it, such as “Sydney”, the window searches the other institutions and asks which one you meant. In Chat, Intelligence, and connected assistants, answer that question to run the search. A former name opens only when typed in full. When you search ARC with other sources, an abbreviation used in several countries, such as “UC”, is asked about first. The suggestions use the local ARC list of administering institutions. If the list is unavailable, use the exact name ARC lists. For another funder, use a registered name of the institution, with or without “The”. If several institutions share a name, add the country in brackets, as in “Universidad del Valle (Colombia)”. A grant that does not say which one it means is shown as not confirmed and is not counted. Capitalization doesn’t matter. Check the spelling before interpreting an empty result.

**NHMRC and MRFF.** The first search downloads their grant lists to your computer. **Cancel** ends the read. Later searches use the held lists and check for changes at most once a week. Open **Details → Sources** to see when the lists were read and whether the last update failed. NHMRC covers application rounds from 2013. For 2014 the first funded year comes from the annual budget columns. When a start year is missing, the year filter and charts use the announcement year. The record gives the announcement date. NHMRC grant extensions are folded once into the original grant’s current amount and start period, while Award details keeps the announced amount and extension figure separate. MRFF lists the grants in its register.

Search by topic, enter a name as `investigator: First Last`, or enter an application or grant ID, such as `nhmrc:1234567` or `mrff:MRF1234567`. A GrantConnect GA number identifies a notice. Use the application or grant ID from that notice to find the award.

### Read every ARC grant for institutions and years

Choose ARC alone under **Award sources**. Set **Institutions** and both ends of **Start year**. Enter “ARC” or “Australian Research Council” and choose **Search**. Check **Details** for the date of the ARC list. The ARC row under **Sources** says how much was read and why a reading ended early. A transferred award counts once for its current administrator, including in comparisons, maps, and reports. Check the award and ask **Chat** or **Intelligence** which institution administered it at announcement and which one administers it now.

To update the list, open **Analytics → Details** and choose **Refresh ARC grants**. Use **Check ARC refresh** to see when the new list is available.

Each grant shows ARC’s own project title. Under **Award details**, **Title** says whether it comes from ARC’s list of grant titles or from the opening of ARC’s summary. A grant marked **Label from ARC fields** has no title yet. Its label names the scheme and field of research, and the open grant says whether ARC gives no title or the app hasn’t read it. Titles that arrive after a search take their place in the list, and your ticks stay. If you stop a search, **Details** counts the titles not read. CSV and RIS files say where each ARC title comes from. When you sort by **Title A–Z**, those grants come last.

### Search ARC by field of research or scheme

With ARC alone selected, enter two- or four-digit primary field codes in **ARC field of research**, or names such as “Discovery Projects” in **ARC schemes**. Separate entries with commas. **Sources and APIs → Details** gives the format and limit for each ARC field. Set **Start year** and search. You can leave the topic blank. Use “Future Fellowships” or “ARC Future Fellowships” to choose that scheme. With a year range, **Details** lists any year whose grants could not all be read. The active codes and schemes appear above the grants. A 2020 division also searches the 2008 division with the same name, so 38 Economics includes 14 Economics. Other 2008 codes qualify only when all their fields map entirely within the selected 2020 division or group. **Details** lists the extra codes. Each grant keeps its original code.

For ARC grants, the [local model](#local-intelligence) needs the project title to suggest a classification. A grant that shows a label in place of its title stays unscored, and the app continues with the others.

### Use AI to broaden a search

Use **Keyword** for your words, **Keyword + AI** to add terms the AI writes, or **AI only** to search the AI's terms. For example, a search for bushfires could also find work on wildfires. **AI only** includes the original topic if the terms omit it. When a source cannot be asked for the full original topic, the search says so. Source totals refer to the terms sent to that source.

1. Open **AI**, choose a **Model** and, if offered, a **Thinking level**. Follow the setup or sign-in instructions for your service. Open **Model availability** to read about using AI for planning, summaries, Intelligence, and Chat. **Instats 7.3** is first in the list and [asks for your Instats API key](#use-your-instats-api-key) if none is saved.
2. Choose the search plan beside the query. To have the service order and summarize the results, check **Also use AI to rank results and write a summary**. The AI summary counts the grant records it read, including when it read only part of the results. The search count shows distinct grants.
3. In **Sources and APIs**, choose **Review search terms before searching** to edit AI terms. Enter a **Research topic**, choose a **Planning method**, and select **Preview plan**. Edit or deselect phrases, then choose **Search with these terms**. The preview starts with the record types already chosen, and the award search keeps your sources, years, institutions, and excluded terms. Award searches started this way appear in **Method → Grants** with the phrases sent, source queries, and counts.

If you change the search plan type in one window and turn ranking on or off in another, Conceptions keeps both choices. **Keyword (no AI)** turns ranking off.

If your search needs AI and an assistant is unavailable, choose **Choose an AI assistant**, then press **Search** again. When opening a saved search, go back to its button in **My searches** and press it again. If an AI step fails after grants arrive, the grants stay on screen. Read the reason and choose **Try again**. To search using your own words, choose **Keyword (no AI)**.

If you change the search plan and reload the window before searching again, the search box keeps your choice for the next search. The existing results reopen with the plan that produced them.

### Add your own source keys

Open **Sources and APIs → Your keys (optional)**. Choose **Add key** beside the service, follow its link to get a key, paste it, and choose **Save**. Choose **Test key** where offered.

| Source | When to use your own access |
| --- | --- |
| **OpenAlex** | To raise the daily allowance and read more pages of publications or profiles. |
| **Semantic Scholar** | To use your own request allowance. |
| **CORE** | To include CORE in publication searches. |
| **USPTO** | To search US patents. |
| **GovInfo** | To include US government reports in Outputs. |
| **OpenAIRE** | To raise request limits, use a refresh token. Choose **Renew token** when it expires. |
| **SweCRIS** | To include research projects from Swedish research funders. Ask the Swedish Research Council for a free token. |
| **KAKEN** | To include Japan's KAKENHI grants with your own application ID. |
| **European Patent Office** | To include worldwide patent families alongside US patents with your own consumer key and secret. |

Use **Replace key** to change a key or **Remove** and **Remove key** to delete it.

### Keep the list of organizations current

ROR, the Research Organization Registry, says where the institutions on your maps are. **Sources and APIs → Organizations on maps** names the list in use and when it was last checked. The app takes in a newer list by itself, at most once a week while you use it. **Update now** asks at once. Nothing is asked while a recording is open.

Maps already open keep the list they were made with. New maps use the newer list. Their **Details** name the organizations on the map that were renamed, moved, closed, merged, or split since the earlier list.

### Connect an AI service

In **Sources and APIs → Your keys (optional) → AI services**, add and save a key from OpenAI, Anthropic, Google Gemini, xAI, Mistral, or Instats. Choose **Test connection** to send a short example without your research data. Saving a key does not run the test.

If you press a control that needs AI when no AI assistant is ready, a small window states what needs AI and offers **Choose an AI assistant** and **Close** (and **Go on without the text** where a workflow or report can run without written text). Closing it leaves what you typed and ticked in place.

With no connection ready, the **Model** menu shows **No model available** above the provider groups.

In **AI**, check the connection and model before sending. **Automatic** prefers the signed-in command-line tool for your service and otherwise uses your saved key; choose **CLI** or **API key** to use only that one. Conceptions remembers your choice for each service, and Instats AI uses its own key. Chat uses the same model and thinking level for every step of a request. A failed request keeps your connection. If the service rejects a key, replace it in **Sources and APIs**; if a balance or spending limit is exhausted, check the provider account. For a temporary rate limit, **Test connection** shows how long to wait when the service says.

A saved Anthropic key offers Opus 5.6 and Sonnet 5.6. Switching between Opus 5.6 and Sonnet 5.6 continues the same chat. Opus 5.6 needs data retention turned on for your Anthropic account. Sonnet 5.6 does not. An answer cut at the model's output limit says so and says to ask for a shorter answer or fewer records.

Conceptions uses Claude Code, Codex CLI, Grok Build, Mistral Vibe, and the Antigravity CLI in any version and however you installed them, as long as the tool starts from your terminal. If a tool is missing, **AI** says so and links to its install page. If another person's account on your computer could replace a tool, Conceptions does not run it and **AI** asks you to install it again from your own account. If Claude Code, Codex CLI, Grok Build, or Mistral Vibe isn't signed in, choose **Sign in to** and the service name. A Terminal window opens on a Mac and a command window on Windows. Finish there or in the browser it opens. Conceptions checks again automatically. For the Antigravity CLI, run `agy login` in a terminal. An answer that a tool wrote with web search is not used.

Saved keys stay in your Mac's Keychain or in Windows Credential Manager on this computer.

When you use a command-line tool, its local instructions may accompany your question. Conceptions asks the tool to answer from the selected records without searching the web. Some tool settings differ for these requests.

### Use ChatGPT through Codex CLI

Open **AI** and choose a model under **ChatGPT**. If prompted, install Codex CLI and sign in. When you reopen an older chat, check **AI** to see which model will answer your next question.

If **Account** lists an older OpenAI API key, it is separate from **AI services**. Removing it leaves your new key and Codex sign-in unchanged.

### Use your Instats API key

Instats 7.3 is proprietary Instats AI technology. API calls use the OpenAI standard. It works in AI searches, Chat, Intelligence, summaries, reports, and grant plans.

1. Open **AI** and choose **Instats 7.3 min**, **Instats 7.3 mid**, or **Instats 7.3 high** under **Instats AI**. The last word is the thinking level.
2. If no key is saved, the window asks for one. **Manage keys on instats.ai** opens the page where you can get it. Paste the key and choose **Save**.
3. The model you chose is then selected, and a question you had typed is still there. **Cancel** keeps the model you were using.

You can also add, test, replace, or remove the key beside **Instats AI** in **Sources and APIs → Your keys (optional)**. If the service refuses the key, choose **Replace key** in the message.

Choose **Account → Instats AI usage & billing** to open your usage page on instats.ai.

### Continue with partial results

If you ask Chat or Intelligence to find funding calls and list their closing dates, it lists the dates it could check and names missing sources. If you ask for the top funders of a partial grant search, it can describe the grants it found and explain the gaps in the ranking.
The answer also tells you when Chat or Intelligence could not confirm it answered every part of your request.

To stop a search and keep what you have, choose **Cancel**: the pages already read stay. Open **Details → Sources** to see what each source returned:

- **Complete** means everything the source reported was read and no page or warning indicates missing records. If the source gives no total, the app needs confirmation that it reached the last page. **Complete to the read limit** means a limit affected how many grants the app read or showed. Clear or raise a cap in **Results per source**. If a source reached its own limit or quota, narrow the search or add a key where offered.
- With one decimal place, a positive share below a tenth of a percent appears as **<0.1%**. A share below the whole that would round to 100% appears as **>99.9%**. The figures in the exported table keep their values.
- When a source fails, open **Details**. It names the sources that did not answer and lists the status of each. Choose **Try again** under **What is missing or kept apart**. If some sources answered, only the failed ones are asked again, and your grants, checks, and filters stay. A recovered award that matches an earlier one stays one grant. If the retry stops, try again from **Sources**.
- After a stop or lost connection, **Continue**, where it is offered, reads the sources that had not finished. **Search again** starts over. **Analytics**, **Visualize**, **Metrics**, **Funders**, and **Researchers** offer **Search again** when nothing had arrived for them.
- When a search of ARC alone, without a topic, was not read in full, **Try again** reads only the missing years or pages. If too much time has passed to continue, choose **Search again**.
- If a source could not read some of its records, **Details** says so, with the number when the source gives one. The same sentence stays in JSON downloads, reports, saved searches, and assistant answers.
- After a search by words, **Details** counts the grants without an abstract or summary, whose title and keywords alone were checked, and those with a text their source cut off. **Leave them out** shows the other grants. **Outputs** has the same choice in its **Details** for the publications loaded. Sources do not say whether the texts they give are complete.
- While more publications can be read, the count says **so far**. After a stop or a gap the count covers what was read, often with a plus as in **25+**, and **Details** says what was not read. A source’s own total, such as **OpenAlex reports 211**, stands in **Details** and is not added to other sources’ totals.

When a stopped grant search checked no people, the **Researchers** tab leaves its count blank instead of showing 0.

**0 grants** means that none matched in what was read. **UKRI did not answer** means that UKRI has no count. **2 grants** counts matches from the sources that supplied usable records. **Details** in each view says which source was not read or not read to the end, and holds **Try again**. A source that provided records can be **not read to the end** even when none match the search. Figures, files, and reports name those sources with the count. A report’s source line under a figure or table names any source not read or read in part, and **Data and method** says once what happened. A CSV from a search with no established count has a coverage note.

## Grants

Use **Grants** to find awards and check how they match your search. The default counts and downloads leave out partial matches. Use the button beside the **Grants** count to see them. **Researchers** lists the people on those grants separately.

Choose **Partial matches** to see grants the search terms do not confirm. The number in parentheses is the current count.

In **Relevance**, the kind of match, whether it was ranked by AI, and its relevance score come before where the terms appear. When those are the same, a match in the source title or keywords comes first, followed by a match in a sentence stating an aim, then by matches in two different sentences. Remaining ties use newer stated dates and then record identifiers. If you scroll down while the sources are responding, the list keeps your place. The sort you choose stays active as more grants arrive. **Save this search** keeps that sort for the next run.

While a search is running, a collection such as OpenAIRE reports its progress before adding grants that may also come from another selected source. Once those sources can be compared, each verified award has one row. Open **Sources** on the award to see the other record.

### Narrow and read awards

1. Open **Filters** to narrow the list by funder, organization, or year. The number beside a choice counts the grants left by your other filters. Choose **Clear all** to remove the filters. The chips above the grants show the limits of the search itself. Remove one to search again without it. A start year that the search and the list’s filter both hold has one chip, unless the filter leaves out more grants, such as one with no start year.
2. Use **Sort** to change the order. While sources are still loading the order is marked provisional, then it updates across all retrieved grants.
3. Choose **Show abstracts** to scan projects. Expand a project with earlier years to see its annual records.
4. Use **Filter by text** to narrow the grants already listed. To filter by a named funder, type part of its name and choose the suggestion. The box clears and stays open so you can type again. Remove the funder chip to clear that filter. Try **ARC grants on sleep starting in 2020 excluding children** or **ARC Discovery Projects on sleep**. Clear the text to restore the list. Words such as “grants about” and “new” are skipped when other words state the topic. Each topic word can appear anywhere in the grant’s own text. Ordinary capitals and related word endings work as they do in Search.
5. In **Filter by text**, put words in quotes to require the same word forms together in one field. Use uppercase **AND**, **OR**, **NOT**, and parentheses to group alternatives and exclusions, as in `(coastal OR marine) NOT aquaculture` or `HIV OR AIDS`. A title or sentence typed in capitals is read as text. For example, `freshwater microplastics` finds “micro-plastics in freshwater rivers”. Use `C++ OR Rust` to find either language.
6. Plain words can also match whole words of one investigator’s name. You can include Dr. or Professor before a first and last name. In Search or **Filter by text**, start a plain grant topic with a supported register name such as NHMRC or MRFF to limit it to that register. For example, `NHMRC kidney disease grants` keeps NHMRC grants on kidney disease. You can also type `ARC funding for education` or `sleep grants from NHMRC`. The funder limits the list. Only the topic needs to appear in the grant. Use the full name Australian Research Council before a plain topic, since `ARC welding` searches for both words. In `EU funding policy`, EU is part of the topic. Type `EU funding for farming` to search EU projects on farming. For initials such as VR that also name a technique, put the funder after the topic, as in `education grants from VR`. For ERC requests, the message above the results explains that CORDIS can include other EU funding.
7. Type part of an institution or funder name to see filters for names in the results. A name the source writes can bring up the institution under its common name. Choosing a suggestion clears the text and applies that filter. A register and award number, such as `nhmrc:2043417`, identifies that award in the results. A goal or field label, such as `Mapped FORD 1.3` or `Inferred UN SDG 14`, finds the grants that carry it. Grants with no text to check are counted separately. Use **Clear all** to restore the list without rerunning the search. Enter award numbers with a topic to keep both the named awards and grants matching the words in this list. The filter shows its reading and keeps the list's order.
8. Open a title for investigators, funding, and dates. When the source names a lead investigator, the grant lists that person first with the role. If Europe PMC lists the same ORCID iD for different investigators on one grant, both names stay listed without that iD. For NSF grants, the awardee holds the grant. The work may take place elsewhere. Choose **Show all investigators** or **Show all organizations** to open a long list. **Why this result** explains the match. For keyword searches, Conceptions checks the title with the abstract. It also checks texts the funder supplies, such as NIH’s public health relevance statement, UKRI’s planned impact statement, or ARC’s outcome summary and national interest statement. Words in different fields of the same record can satisfy the same topic. When several source fields supply the words together, **Why this result** quotes each word beside its field. A keyword match shows where the words occur, and a grant with only some of your words says which ones it has. Read the passages to judge how closely the project fits your topic. Check the text yourself if the source returned an award marked **Not confirmed by the search terms**.
9. Open **Sources** to compare records of the same award. For the original field, open its source tag and choose **Raw source data**. It stays open while linked papers arrive.
10. Choose **More**, then **Summarize**. If the grant is still a preview, the summary waits for the source to finish. Stopping the search cancels a waiting summary. The summary appears above the award facts and links to supporting passages. Use **Find similar grants** to look for related work.

A very large search may keep evidence for only some grants for follow-up questions. **Details** says how many; narrow the search and run it again.

In **Details → Sources**, an incomplete source row says how much was read when the source provides a count. A read limit is named when it was reached.

Networks, saved reports, grant plans, and assistant replies carry the note about what the source could read.

Funding amounts shown with a dollar sign identify the currency, for example US$586,660 or A$425,000. Spreadsheet downloads give the amount and its currency in separate fields.

For NHMRC and MRFF, check the source notes to see how many matching grants start after the last search year. For NHMRC records with only an announcement year, Conceptions uses that year and labels it as an announcement. To include later starts, change the last year and run the search again.

Grant reports carry the dated NHMRC or MRFF list notice into **Data and method**, including a failed update when the app used the available list. **Newest grants** and tables by year say how many matching awards start after the requested period. The workflow answer gives the same exclusion counts, with the holding university named when the table covers its grants.

### Check exclusions and other results

Open **Details → Excluded awards** and choose **Show excluded awards** or **Show it** for a single award. **Confirmed exclusions** lists awards outside research funding. **Purpose not verified** lists those without enough evidence to decide. Open **Research funding basis** on a record to check the program.

### Keep the records you want to use

Check rows or choose **Select** in an open record. **Select all** checks the results shown. Your selection follows you across tabs and searches, even when filters hide a result. With no search on screen, the bar says that it is **from earlier searches**. After a new search, the selection bar also says how many of the checked records are from earlier searches.

When you ask about checked grants, several years of one project count as one grant. A filter hides that grant only if it hides every year you checked. Only partial matches you checked appear in that answer.

If you check a grant while its source is still loading, Chat or Intelligence may ask you to wait. Your question stays in the box. Send it again when the grants are ready.

Open the selected count and choose **Remove** beside a record to leave the others checked. **Clear** on the selection bar clears the selection across all tabs. Choose **Undo** to restore the selection. **Undo** sits at the bottom of **Grants** when another selection still has actions above the list.

Choose **Ask Intelligence** for a question or **Actions** for analysis or sharing. To save grants and papers together, choose **Save selected → JSON with sources**. Grant CSV files use the organization names and current ARC administrators shown in **Analytics**. For grants, **Save → CSV for spreadsheets**, or **CSV for grants** under **Save selected**, has one row per record, with the amount ARC announced in its own columns, and **CSV with every amount** has a row per reported amount. Saved CSV files begin with a mark so Excel on Windows reads accented names. For a report on the checked grants and publications, choose **Save selected → Save report**, check the counts, and choose **Open**. You do not have to wait for the search: a grant you checked while it is still reading is in the report. A report takes what is checked when you choose it. A grant counts as missing an amount only if none of its selected records gives one. **Stop** ends it, and **Details** names a record left out. To add records to a report you’re building, check only grants or only publications, then choose **Save selected → Report…**.

### Compare selected records and result sets

You can also ask Chat, Intelligence, or a connected assistant to open or tick records in the current results: grants, publications, datasets, software, patents, trials, policy documents, and calls, by name or by record ID. Opening another grant, paper, or person replaces the one already open, in the window as well. A long list is read in full before anything is ticked. If you press **Stop** or a part fails, **Details** says how many records were read.

Ask **Chat** or **Intelligence** “Compare all the projects in this search.” To compare just two grants, give their award numbers. When a report table lists only some grants, its caption and the reply tell you how many and how they were chosen.

To compare two groups from one search, [ask for a report in your own words](#ask-for-a-report-in-your-own-words).

If grants and papers are checked together, **Compare** is hidden. Open the selected count and remove the records of one kind. Choose **Compare** to see your ticked records or result sets side by side. Each figure opens the records behind it. For papers, **Compare** also shows each primary topic, any topic they share, and whether one cites the other. **Not recorded** means the paper was saved without a topic.

- Tick two to five results of one kind. **Compare** lines up their fields under the name of the kind, such as **Grants**. **Together** shows what they share. Matching investigator names alone don't establish identity. For papers, **Together** matches authors by OpenAlex ID. **Not checked for every author** means the comparison may have missed a shared author. Choose **Open record** to read a column's source.
- For **Sets**, tick six or more records of one kind from two to five searches. Each column shows the selected records by year. Grant sets also show organizations, schemes, and primary fields.

## Funders and funding reports

**Funders and schemes** groups NHMRC's older **NHMRC Project Grants** and **Project Grants** workbook labels under **Project Grants**. Likewise, **NHMRC Postgraduate Scholarships** and **Postgraduate Scholarships** share one **Postgraduate Scholarships** row. The individual records keep their source wording.

Use **Funders** after a grant search to see who funded the work and how much they awarded. Each funder has one row, whatever capitals or spacing its sources use. Budget names that UKRI Gateway to Research gives in place of a funder, such as FLF, ISCF, or Covid, count under UK Research and Innovation. Each grant shows both names, as in **UK Research and Innovation (FLF)**. When two funders share a name, each row shows its registry number or says it has none. When you limit the table to checked grants or one funder, Chat, Intelligence, and connected assistants count that set. To count all matching grants again, return to **Grants** and ask for a new count. Your search filters and checks stay in place.

Under **Who else funds these researchers**, open **Matching awards** to tell investigators with the same name apart. Keyboard focus stays with the investigator row you are using as other profiles load.

**Funders** leaves out partial matches from award counts, amounts, and CSV. Choose **Partial matches** beside the count to inspect them in **Grants**. **People named on grants** uses the Researchers count within each funder's grants; see [How figures are calculated](#how-figures-are-calculated).

To compare grant counts and funding by university, see [Report grant counts and funding by university](#report-grant-counts-and-funding-by-university).

### Ask for a report in your own words

In **Chat**, **Intelligence**, or a connected assistant, say who will read the report, how long it should be, and what to include. For example, “Write one page for my dean on what these grants study, with a chart of starts by year and a table of the largest awards. Save a Word file in Documents.”

If the records support a shorter report than you asked for, the reply says so.

Ask for all the results, just the records you ticked, or the grants or papers you name. After opening records in **Chat** or **Intelligence**, try “Put these in a report.” You don’t need to check them first. “Make a table of these grants, one row for each grant” keeps just the grants you opened. A table or chart can cover just the projects the text names. Try “Which of these study health, and a table of them.”

If you’ve filtered **Grants**, ask for a report on “these grants” to use the filtered list. For a table, ask for “all grants in the filtered list.” To report on specific grants, give their award numbers. The report can include grants hidden by the filter. To include every result, even those hidden by a filter, ask for “the whole search.” For example, “Take all grants in this search and put them in a table” includes the grants you haven’t opened or ticked, too. If the search has 24 grants and your filters leave 10, ask for “all 24 grants” or “all 10 grants” to choose the set for the table. Try “Find a grant held by the University of Manchester in all my results. Save a report that lists that grant as a web page in Downloads.” The list keeps its filters.

For a grant table, try “List the grants by award ID with their amounts and save the report in Downloads.” The award IDs come from the funders’ records and appear in the web page, Word file, and PDF. For a briefing on who received how much, ask for a table of investigators, institutions, and award amounts. You can also ask for grant titles only or say which columns to keep or leave out. Try “Omit investigator names.” To specify both, say “Omit investigator names but don’t omit amounts.”

In **Chat**, ask “Which three awards have the highest funding? Who led each one, and what were the start and end dates?” Then ask for a report with those details. If a record lists a fellow without naming a project lead, the answer and report say so.

Ask **Chat** or **Intelligence** “Who coordinates each of the five largest grants? Put it in a Word file.” Grant lists name the holder or coordinator when the source identifies one. An institution named twice, as awardee and place of work, is listed once. Roles appear beside names, and the heading explains any missing roles. For a large consortium, the source gives the number of other organizations, even if two share a display name. Open the grant to see the full list.

To compare two groups in one search, name both and say where to save the report. You can start from **Grants** without opening a comparison first. Try “Compare the grants held by Southern Cross University and The University of Queensland in these results. Give the number of grants and current funding in AUD for each. Save a web page in Downloads.” The assistant can read the grants in either group and those they share without opening the lists. If you close the comparison or start another search, ask for the comparison again in the results you want.

Name the pictures you want, such as a diagram from funder to institution to researcher, a topic map, and a world map, and ask to save them in Word. You can ask for two diagrams with different columns. The caption gives their order. For a map and network without written analysis, say “figures only.” If the reply also shows counts from a separate map, **Places view** labels those counts and **Report** labels the file confirmation. Check the figure caption for the count in the report. For a written summary of the grants you opened, say “Write a short narrative report about these grants, with no tables.” For the tables without a written summary, say “tables only.”

A collaboration network can show the current results without a starting institution. If the results have no pairs of organizations, the report shows pairs of people where the records name them. If you ask for organizations only, or if neither has pairs, the report and reply say there are none. You can include **Activity and funding** without opening it first. For **What came of it**, read the links for these grants first. If links are missing or there are too few records for a picture, the reply says why and the report keeps the rest.

The text describes the research questions, who leads the projects, and what came of them where the records say so. Many grant texts state aims, so check outcomes in the project’s publications and linked outputs. The AI service you chose draws on titles and available summaries, checks each sentence against those records, and corrects or leaves out unsupported sentences. For grant amounts, the check accepts the published value or its rounding to the units you use. For example, £369,575.98 rounds to £369,576 or £0.37 million. Descriptions of charts and tables must match the grouping, years, and columns shown. If the text says a grant table is ordered by amount, the report checks the order of the amounts in that table.

For a large search the text rests on a selection, such as the largest, newest, and closest grants. **Data and method** says how many records the text draws on and, for grants, how many include summaries when known. If the report covers part of a search, the sources after “of” refer to the full count. When you compare universities by name and ask for a chart for each funder, country, or year, **Data and method** counts each selected grant once across the charts. It names sources that did not answer and says when a read was incomplete. A source that finished or reached its stated read limit without a match supports a zero for what was read.

### Report grant counts and funding by university

Ask “How many grants does each university currently hold, and what is their total current funding in AUD?” When the source gives each institution’s role, **Chat** and **Intelligence** distinguish the current holder from partners and the holder at announcement. An ARC grant counts toward its current administrator, even if the project has closed or moved between universities. For closed projects, current funding is the total ARC allocated over the life of the project. Ask for active grants only if you want to exclude closed projects.

The report checks each university’s grant count and funding separately. Each total covers the grants in the report. For a long list of universities, the text points to the full table. Ask for a chart for each year or each funder. When **Chat** or **Intelligence** reads the universities separately, the report combines their grants and counts a shared grant once. **Data and method** names the universities and shows how many grants the report covers. Chat, Intelligence, and connected assistants count several yearly records of one project as one grant, including when you open a funder on a researcher’s profile.

In the report text, a grant counts once for each institution taking part, including a named collaborator. A grant counts as held only for its current holder. When a sentence counts distinct institutions, funders, or investigators, specify which awards it covers. Two awards held by the same institution count as one institution.

For a Word file, ask “How many grants does each university hold, and how much money? Put the table in a Word file on my Desktop.” When you ask for each university, the table includes every holder, even if it takes more pages than requested. If the report clearly runs longer than you asked, the reply gives an approximate page count. Check the file for the exact length. The full amount counts toward the current holder, even when a grant names partners. This does not tell you how much each partner received. A table by participating institution counts the grant under each institution and includes amounts only for grants naming one institution as holder. A dash means no amount could be assigned.

You can also group grants by funder, country, scheme, field, or start year. Ask for a chart for each year to see the grants by start year. A grant with several funders counts under each, but its amount stays out of each funder’s total. For the amount of one award, name it and cite its record. A grant with several amounts counts once toward the number of grants with funding figures.

Each total uses one currency and one funding definition. For example, ARC funding at announcement stays separate from current funding. To check a funding threshold, ask “Did the largest grant have more than A$1,200,000 in current funding?” Use “at least” to include an award of exactly that amount. The table keeps yearly payments and project totals separate. A yearly payment counts in the year it was made. To compare payments, ask for each fiscal year separately. A project total can include several years. The report also checks claims that a cited record leaves out a detail, such as the investigator or the amount. “Annual amounts, FY 2026” means each grant contributes one amount for fiscal year 2026. “Yearly amounts added” means the sum of several years for one grant. Ask for the universities with the most grants to rank them by grant count and see the funding beside each count. If you want to compare only certain universities, name them. Chat and reports check rankings against the groups being compared, including those outside the displayed rows. A tie counts as a shared place. You can also ask for alphabetical order. By default, the largest amounts come first when they share a currency and funding measure. Otherwise the table sorts by grant count and says why.

### Save or correct a report

Close the report panel and ask for a new report on your current results. The earlier report stays in **Saved results**. To save another copy, ask for one or choose **Save**. After editing a saved report, “save it again” puts a new copy in the folder you last used for that report. In **Chat** or **Intelligence**, “Replace the saved copy” updates the last file you saved for the open report. To replace the copy in another folder, name that folder. A connected assistant must specify the folder for every replacement.

To save the same report in several files, name each format and folder. Try “Save a Word report to Desktop and a web page to Documents.” The reply lists the saved files together. If a copy fails, the others stay in their folders. Ask again for just the missing copy. Use **Show in Finder** on a Mac or **Show in File Explorer** on Windows to find it.

Give the title in your request, for example, “Name the report Soil survey 2.” The report keeps your title even if the app leaves out text it cannot verify.

The report opens beside your results. Drawing a picture for the report keeps the page you were using and adds no step to **Back** or **Forward**. In the panel, web page, PDF, and Word file, every cited record links to its official page.

If a second file or a change fails, the reply tells you what’s unfinished. The saved copy stays in place. Ask again for just the missing file or change.

If you ask for a change after saving, only the open report changes. Ask to save it again to include the change in a file. Try another length, another reader, Spanish, or a chart taken out. Ask to make it shorter and the text comes back about a third shorter, in English or Spanish. A figure stays with the sentence that says which records it comes from. A figure taller than one page keeps its later pages. The rest of the text adjusts to fit, and words you typed yourself stay. Use **Undo** to take back a change.

You can ask to put institutions first in the diagram or show who works together at department level. Captions translate. Replace the picture to change its labels. When you remove a figure or table, references to it go with it. If a comparison draws on two charts and you remove one, the text keeps the comparison without pointing to the other chart for both sets of figures. When you replace a figure or table, the assistant checks the paragraph that names it against the replacement and keeps unrelated sentences and their record links.

The app numbers charts, maps, and networks as figures in order and numbers tables separately. Each has a short title above, a numbered description below, and a **Note.** with the source and read date. The text names the map, network, chart, or table in words. The first sentence that draws on it points to it with `(Figure 1)` or `(Table 1)`, right after the title if quoted word for word. Moving or removing a block or undoing a change renumbers everything in the panel, web page, PDF, and Word file. Word uses SEQ and REF fields.

Choose **Stop** while the report is being written to keep the draft with the sentences already checked, without saving a file. If the file was already saved, the reply tells you where. If a new report has no text, tables, or figures, nothing is saved. If you ask to edit and save a report in one step and the edit would empty it, the report stays as it was.

Chat and Intelligence can correct a failed step and continue with the same records. If a required read fails, retry that read before saving. Chat and Intelligence can correct a comparison they open while answering you. If they need to replace a comparison you already had open or changed, choose **Replace comparison** or **Keep comparison**. If the table is useful on its own, add “Save the table even if the map fails.” The reply says if the map was left out.

If the app can’t read the report text, it asks the model to try again. If a part has no verified text, the reply names it and you can ask for it again. If you asked for text and none could be verified, the report stays open without saving a file. Chat and Intelligence can try writing the text once more with the same grants. If the report still has no verified text, ask again and name the folder.

### Make a report on this

Choose **Save → Report…** on a map, chart, or list, on **Metrics**, or on **Find funding**. In **Where funding goes**, choose **Map** first. Give the report a title. From **Where funding goes**, **Who is funded**, **Funders and schemes**, or **What came of it**, a new report can start with what it is, what it shows, and how to use it. You can change or remove each part. Choose **Heading** or **Text** to add a heading or a paragraph. You can start typing the next paragraph while the heading saves. Open another view to add it. If a view can’t be added, the reason stays in sight until you do something else in the report or close it. Choose **Word** or **Web page** under **Kind of file**. In the desktop app you can also choose or ask for **PDF** and use **Stop** during its save. Pick **Desktop**, **Documents**, or **Downloads**, then choose **Save**. **Replace the copy saved before** updates the last file of that format in the folder. **Save** and **Save As…** show **Saving…** until ready, then name the file and folder with **Open** and **Show in Finder** or **Show in File Explorer**. A failed or unconfirmed save gives the reason and offers **Try again**. Reopen the report from **Account → Saved results**. If another window changed it, choose **Open newer report** before saving.

If an open report is interrupted, see [Reload a desktop window](#reload-a-desktop-window).

If a figure is too tall to print with readable labels, the report repeats its title with “(continued)” above the remaining rows.

In a report, a map names its area, with the key and credits below. Grants and papers with a country but no city count toward country totals and have no circle on the map. The report may list only the countries with the largest totals. A note gives the number shown when a picture covers fewer records than its caption counts. Credit links open the source's page. A workflow's report names the funders it did not search once, under **Data and method**. Where a figure adds the fiscal years of a grant, the note says **yearly amounts added**. A web page carries its typeface, so it looks alike on every computer.

In a funding program breakdown, a grant that names several programs counts under each one. The report explains this in the selected language.

While a grant search is still reading, **Save → Report…** in **Compare searches** or **Overview** uses the grants received so far. The report names the source progress at the time. The search keeps reading, and you can add a new picture or table after more grants arrive.

Before you add a view:

- In **Who is funded**, choose **Chart** or **Table** and the columns. For a chart of all eligible grants on a topic, the report counts grants with an unverified research purpose separately from partial matches.
- **Who works together**: choose organizations, departments, or people, then **Map** or **Table**. In **Map**, the report includes the links shown. In **Table**, **Report…** takes the strongest 15 pairs. If there are more, choose **All pairs in report…** to include them all. The caption tells you whether the links shown come from grants, papers, or both. In a partner table, look below each name for its location when available.
- **Funding amounts**: the report takes the rows on screen. In **How the money is shared**, **Group by** sets what the caption counts. Use the **Save** menu of the pie or circle.
- **Research organizations**: choose **Report…**. For a comparison of publications, choose **Chart in report…** or **Comparison in report…**. When few years have complete figures, **Only complete years in report…** leaves out the others.
- **What came of it**: choose **Save → Report…** in Visualize or **Export → Report…** in the separate grant window. The **Outcome coverage** column identifies which grants each row counts.
- In **Grants**, sort the list. **Save → Report…** keeps that order, including grants with the same start date and projects with several years of funding. Translating a reopened report keeps the list in its saved order.

**Data and method** names sources the search did not finish reading, even when a topic filter leaves none of their grants in the report. If you filter by source, the note covers only the sources you chose. This also applies when you ask for a report in **Chat** or **Intelligence**.

A tall chart continues on the next page when its names would otherwise be too small to read. For a plain list, choose **Table** before adding the view. When **Overview** spans several figures, each caption counts the distinct grants in that figure. A grant can appear under more than one organization.

In **Overview**, the yearly chart leaves out grants with no start or announcement year. A note gives the number left out. Those grants can still count under funders and organizations. **Overview** and **Timeline** also report matching grants that start after the search period when the source gives that count.

Each picture lists what it counts and what it leaves out. The report counts the records itself, so it refuses a picture whose numbers do not match them.

A caption counts groups such as schemes separately from the grants behind them. A grant in several schemes counts once in the grant total. For a funding chart, the caption counts the grants whose amounts appear in the chart. **Compare searches** captions give the distinct grants counted and list any partial matches shown separately.

### Compare funders in a set of grants

1. Check the grant count above the table. To limit the table to your checks, tick **Only the selected grant** or the option showing your selected count.
2. Select an **Awards** count to open the grants counted in that row. Point to a shortened amount for the full figure. Open its numbered definition in **Details** before comparing totals.
3. Choose **Group by parent** to combine related funders. **Awards** counts each grant once per parent. **Records** counts its yearly entries separately. Parents and the funders under them show their amounts in the original currencies. The app asks the Crossref funder registry about one funder at a time, and each reply can take a minute. It says how many funders are checked and draws the groups as they arrive. **Stop** keeps them and says how many records are still to check, and **Try again** asks only for the rest.
4. Choose **Save → CSV for spreadsheets** for the figures and contributing awards, or **Find open calls** to see current opportunities. From a completed grant search, this matches calls to the funders of all grants in the filtered table.

### Prepare a funder brief or comparison

Select a funder's name. Edit **Title**. Under **Years**, enter the range and choose **Apply years**. Check **Scope**. Choose **Compare with…** to add other funders from the same search. The list shows only funders you haven’t added yet. Open a figure in the preview to see how it was calculated and which records contributed. **Details** lists each source with the awards it returned and how many count, such as **7 returned, 6 counted**, and the reason for each one left out.

In Chat, Intelligence, or a connected assistant you can ask for the brief with the peers you want, for example “Prepare a brief on the Wellcome Trust; add the Gates Foundation and take out the NIH.” The brief opens with that peer list and is saved only when you ask. **Undo** restores the brief and peer list from before the change. A name that matches several funders returns the choices. A funder whose source was not read to the end is reported as not read or as a lower bound, never as zero.

Under **Save**, choose **HTML** or **Markdown** to read, **CSV tables (.zip)** for spreadsheets, or **Report bundle (.json)** to reuse the evidence. The save window suggests the name that **File checksums (.json)** lists for the file, and you can change it. When a brief’s saved files change, asking to reopen it reports the change. Asking to save again writes a new copy. For an A4 PDF, choose **Save as PDF…**, then a name and folder. Afterward choose **Open** or **Show in Finder**, which is **Show in File Explorer** in the Windows app. **Stop** cancels a long PDF, and **Save HTML** keeps the same report if a PDF can't be made. To reopen the brief, choose **Open saved report…** and select the **Report bundle (.json)** or a ZIP containing its `report.json`. Choose **Rerender saved inputs** to recreate the report. Extract **CSV tables (.zip)** to read the tables in a spreadsheet.

If **Linked publications** was off for the search, the report leaves linked papers out and says so. Choose **Read linked papers** to look them up and update the report. If you stop it, the page says how many awards were not read, and **Read linked papers** goes on.

Saved NHMRC and MRFF funder reports keep the list dates, any refresh notice, and the count of matching grants that start after the requested years. You can verify and reopen the bundle offline.

If a funder report does not fit in memory, choose a shorter range under **Years** or select fewer grants and try again. Save the report bundle to keep a copy after the session ends.

### Researcher reports

After a grant search, open **Researchers**. Check people and choose **Save report without AI**. Open **report.html** in the saved folder to see awards by year and funding by person and funder. A shared award counts once in the overall total and once for each selected researcher it lists. The yearly records and supplements of one project count as one grant, so the counts and amounts are those of the row you checked. A name whose source gives no person ID, as on ARC grants, is reported as the grants that list the name at that organization. A person who cannot be reported is named at the top, with the reason. A total made of several yearly amounts is named **Yearly amounts added**.

For a checked summary, choose a service under **AI**, then **Save report with AI summary**. This sends award titles, abstracts, names, and chart figures to the model named on the button. Under **What they study**, follow the links to the grants supporting each statement. When a connected assistant requests a researcher report, **Allow** sends the material to the named service for that report. **Not now** keeps the awards and charts without drafting a summary. **Stop** cancels the request. If you also checked papers or grants, specify “Report on the selected researchers” in **Chat** or **Intelligence**.

For Canadian grants, a stopped search keeps the agencies already read, even if they returned zero grants. Details names the agencies still unread.

### Institution chart reports

Use the [institution comparison](#save-an-institution-comparison-brief) to chart papers, awards, and funding together. Check the institutions, years, and topic in the title. **What changed** shows how each measure changed over the period. Open a figure to inspect its records. Select a paper to see its authors and abstract when OpenAlex supplies them. Close the comparison to release its records, or minimize it to return to it later. In the saved report, **Notes on coverage** follows the results and explains which records and years were included. Keep any CSV files with `report.html` and `report.json`.

If a publication total says **Unknown**, check **Notes on coverage**. The report distinguishes an unfinished search from papers whose author affiliations could not be confirmed. It shows how many papers it counted for each institution and year. A goal can have observed matches while its total and share remain unknown.

To reopen a comparison, go to **Funders → Open saved report… → Choose files**. Select `report.json` together with `records.csv` and `changes.csv` if present in the same folder. If **Behind the change** shows IDs instead of titles, reopen the report with the original `changes.csv`. It lists each record’s contribution to the change. Use **Load records.csv…** to add missing classification details for papers.

Choose a scheme under **Classification**. Under **Measure**, choose **Absolute counts** or **Share of output**. Set **Trend for** to the goal or field you want to follow over time. Select a figure to inspect its records. **Classification CSV** and **Classification JSON** keep the displayed breakdown. See [Group records by goal or field](#group-records-by-goal-or-field).

### Trace funding and find precedents

In **Funders**, choose **Trace their funding** to look up investigators on the matching grants. If a profile opens, check the person and choose **Not them?** for other candidates. Otherwise, check the candidates and choose **This is the person**. Use **Open profile** beside a confirmed investigator. Follow the award links under **Other funders in these profiles** to see the supporting work.

For applied research, check relevant grants and choose **Actions → Find applied funders**. Enter **Topic phrases**, one per line, and choose **Find applied funders**. Open a precedent to check its program and **Research funding basis**. Choose **Search calls** to look for opportunities.

For a separate reading of the evidence, go to **Funders → Applied vs basic** and choose **Assess applied vs basic with AI**. **Cancel assessment** stops it.

## Find funding

When a call looks for people at your institution, the lookup uses its full topic. Each suggested past award in a decision brief lists its available evidence links.

Use **Find funding** to match open calls to a project or applicant and plan the submission.

### Plan a grant from an abstract

1. In **Find funding**, choose **Plan a grant from an abstract**.
2. Paste your **Abstract** and add a **Title** if you have one. Without an abstract, enter a topic, such as “workplace stress”. The first line shows how Conceptions read your topic. Choose it to edit the topic or add your abstract. **Sources, method and limits** explains how an abstract can improve the match.
3. Under **Plan with**, choose **AI-assisted** to suggest search phrases, judge how closely each grant matches, and write the approach, or choose **Word search (no AI)** to build the plan without an AI service. If no AI assistant is ready when you start an AI-assisted plan, Conceptions asks you to choose one under **AI**.
4. Choose **Plan this grant**. A finished plan begins with the closest grants, the open calls, and the first steps. Titles open records and headings open full lists. AI judges the likeliest grants while sources read. Each part names unfinished sources. The number of grants, people, and funders appears once the grants are known. The approach is written last. Meanwhile, you can save, export, or ask about the plan. Copies say it is unfinished. Enter a **Result name** and choose **Save** to keep it in **Saved plans**. **Save report** makes one Word file, web page, or, in the desktop app, PDF. In Word and PDF, **Full lists** start on a new page. A PDF goes to the Desktop and a folder with data files to **Downloads**. The others and **Export JSON** ask where to save. Closing the plan stops a save. Or ask Chat: “Save this grant plan as Word”.

A topic needs two research terms and an abstract three. With fewer, no search starts and the window asks for more detail. A plan keeps that choice. Chat, Intelligence, and a connected assistant run the same plan. The plan is AI-assisted when a model is ready, unless you ask for one without AI. Chat and Intelligence answer from the finished plan. A connected assistant can answer before it ends.

The plan holds:

- Funded grants found across the 13 direct award registers. NHMRC and MRFF use the app's held award lists. KAKEN needs an application ID in **Sources and APIs**. **Sources, method and limits** lists every register that answered, also one without a match, and the day it was read. If it cannot be read, the plan's details give the reason and **Continue** can retry it. Awards that partners hold for one project share a row, and each still counts. For the people and funding figures, the plan uses only the grants the AI judged close. If none is close, it uses the related ones. A word search uses grants whose source text matches the abstract's wording. The second search checks phrases from similar grants against the abstract's topic. **Sources, method and limits** counts the statements left out of the approach because the records did not bear them out.
- Papers found with the plan's phrases or linked to those grants, closest first. **Sources, method and limits** says for how many grants the linked papers were read, how many have no funder and award number that Crossref can match, and what a broad phrase left unread and why. The paper count includes works without a stated type. Expand its line there to see the works set aside by type, such as datasets and software. The saved plan keeps those works, and reports and assistant replies give the same breakdown.
- Matching funding calls, closest first, with open and forecast calls counted apart. With AI assistance, the order changes once the AI has judged them, and those not close move under **Other calls**.
- An approach for your project alone: what the nearest work did and what you do differently, who paid for it, whom to look at as a partner, and what to do first. For a topic, it names what you have to decide. Each sentence was checked against the records it links, also lengths, amounts, and dates in words.

The number of grants listed appears once every grant source is read and the judging has ended. Until then the plan says how many grants were judged. It stops at 50 close grants, or after 210 in a row that are not close, and the details say how many were not compared. **Judge more** goes on without searching again once the grant sources have finished, even if some calls or paper links are still unread. **Continue** retries unfinished sources, or writes the approach again without searching when the AI service could not finish it. The approach says how many records it used when they do not all fit in one request.

**Stop** keeps the pages already read until you close Conceptions. Choose **Save** before quitting to keep the plan. If you stop or a source reaches its daily limit, unfinished searches are marked partial. Choose **Continue** to resume just those searches. Crossref keeps the papers already found and checks unfinished groups of awards again, including after you reopen the saved plan. Stop also cancels award details still waiting to be requested. Grants, funders, and schemes you removed stay out. A source that cannot be read is named, and its number is unknown rather than zero. The plan calls its sections on grants, people, papers, and funders complete only when every source was read. Choose **Try again** when nothing could be read.

Narrowing to a scheme or rewriting the approach runs in the background with progress and **Stop**, and keeps the current plan until the new approach is ready. If you stop it or the AI service fails, **Sources, method and limits** says the approach was not rewritten. An earlier approach stays without the points about grants you left out.

**Check in Researchers** and **Ask Intelligence about these results** put the plan away and take you to that page. **Check in Researchers** looks the person up there and leaves the choice to you. When one result alone has the ORCID iD your plan holds, it says **From your grant plan**. **Ask Intelligence about these results** adds the records with any chosen model. If the records cannot open, the plan stays in view and the message appears beside the button. **Back to the plan**, or your back button, brings the plan back as you left it. The line above **Your question** names the grant plan and its record count. Your existing checks stay where they were. Choose **Use current selection**, tick or untick a record, or start a new search to return to the checked records. If you leave a grant out while the plan question is open, the next question uses the revised plan. In Chat or with a connected assistant, name the grant plan to read it. If the model cannot read all the plan records in one pass, the answer gives the read and unread counts. Counts can use all the held records. Choose **Stop** to end the question. **Continue** in the plan resumes unfinished source reads and keeps the records already found.

### Start with an applicant and a project idea

The **Applying as** control shows the active applicant or group, including short names in a narrow window. Open it to read a longer group name in full.

1. Open **Applying as**. Enter your country of work, organization type, and career details, or choose **Fill from ORCID** and check the details. If ORCID does not answer, choose **Fill from ORCID** again to retry. If the details already there are not tied to that ORCID iD, **Fill from ORCID** clears them first. Choose **Cancel** to keep them. Details you type belong to the ORCID iD you save with them. If you then enter another iD, clear the details or restore the earlier iD before saving. Choose **Stop** to end a lookup and keep editing. Closing the form or switching to a new group also stops the lookup. Add research fields and any schemes under **Administers grants from**. Choose **Save**.
2. For a team, choose **New group…**. Set **Citizenship country** separately from the country of work. Leave it at **Not set** if citizenship is unknown. The app will flag a citizenship requirement for you to check. Enter head counts by career stage or add named people. Use **Add from Researchers**, choose a person, and select **Add to group**. Under **Edit groups…**, choose **Save to file**. The file can include members' names and the group's citizenship and permanent residence details. On another computer, choose **Open a group file**. Each window keeps its own **Applying as** choice. If storage is full and your group appears in the list, keep the window open. Free some space and save any group. If another window changed the same field or removed the group, you’ll see a notice. Check **Edit groups…** before applying.
3. Under **Find calls for**, choose **Your search** for the current topic or **Your research fields** for the applicant's fields. Choose **Search funders**. **Relevance** lists the closest matches first. Choose **Stop** to keep what has arrived.

**Which calls match.** The main list requires all the subject words of one wording. For example, “lonely” counts for “loneliness” and “adolescence” for “adolescents”. Choose **Show partial topic matches** to see the other calls, including those whose full text could not be checked. If no full match passes your filters, the closest calls appear below the count. The main list, tab, Calendar, and assistant count full matches. To export a partial match, check the call and choose **Save selected**. Restricted competitions stay under **Show partial topic matches**. On Grants.gov and EU Funding and Tenders, a topic of several words is searched twice: first for calls that mention every word, then as you typed it. A topic with quotation marks, **OR**, or **NOT** is searched once, as you typed it. For an open topic search, Grants.gov checks at least 40 postings when available. Details shows how many were read and how many could not be checked.

**With the local model.** **Nearest in subject** orders calls with different wording by similarity when the local model is installed. Check their purpose before applying. With the local model installed, **Relevance** compares titles and purposes with your topic. A call marked “Close in subject” may use different words. Open the official call to check its scope. Otherwise it uses the words they share.

**Eligibility.** Your country of work helps check eligibility. Choose **Funder in** separately. If you correct your ORCID iD in **Account → Profile**, Find funding holds details saved for the earlier iD out of searches and eligibility checks. Open **Applying as → Edit you** to see the earlier iD. Choose **Use these details for me**, review them, and save, or choose **Clear details** and enter new ones.

**With an assistant.** Ask Chat, Intelligence, or a connected assistant which calls fit. The assistant can supply related words to choose which titles to read first. When you choose a funding search suggested by the window, it uses the search shown. Saved searches and workflows keep your topic without these words. These words never count as a topic match. Repeat the question for the calls already found while the search continues. It reads up to 15 calls and explains which suit the project. During a long Grants.gov search it can answer from the most promising postings while the window keeps reading.

Ask for the same calls again and Conceptions lists the ones you already have, with the time they were found. If you stopped before any calls or postings arrived and before any source finished, asking again starts a fresh search. Choose **Search again** to ask every source afresh, or ask Chat, Intelligence, or a connected assistant to refresh these calls. To retry unfinished sources, open **Details** if calls are listed. Choose **Try again** beside **Coverage is partial**. **Try again** under **How figures are made** starts a fresh search.

Calls appear as sources answer. Check calls or choose **Select** on a call to ask about them together. If the search is still running, leave the calls checked. **Ask Intelligence** appears when their records are ready. **Select all** also checks the closest calls when they are the only calls shown. **Clear calls** on the selection bar removes only calls. **Stop** keeps the calls that have arrived. To start from a researcher's work instead, open their profile and choose **Find funding**. The matches use topics from their publications.

### Filter the calls and read their dates

Set **Applying as** to check eligibility in the country where you work. **Funder in** narrows the organizations offering the calls. Leave it at **Anywhere** to include foreign and international funders. In the default order, a call whose quoted location rules fit comes first, then calls from funders in the applicant's country, then the others. Open **Details** to see sources the app could only link to, even when no call matched.

Choose **List** to browse or **Calendar** for dated stages. These two, **Select all**, **Sort**, and **Save** appear once you have calls. In a small window beside Chat, choose **Filters** to see the filters. Narrow the results with **Funder in**, **Status**, and **Eligibility**. Under **More filters**, use **Closing within**, **Closing after**, or **Closing by** to set your window. Choose **Closing soonest** under **Sort** to plan the next submission. After a finished **Anywhere** search, choosing a place in **Funder in** filters the calls already read and contacts only the sources that did not finish. If a place has no calls, **Funders to check directly** links to its funders.

Open a call for deadlines and eligibility. Check **Official call ↗** for the stage and time zone. When a Grants.gov notice names a zone that differs from the standard or daylight time in effect on that date, Conceptions shows the published wording and names the standard or daylight time in effect. For forecasts, distinguish an estimated posting date from a submission deadline. **Details → Call counts** shows how many calls your filters left out. Check **Details** for calls excluded as training, conference, or business funding and for EU calls that matched only on shared program text. An unread listing leaves a gap in the search, even if other calls were checked. When your filters hide every call, the list names the filter and **Show them** widens it, using the calls already read.

Check calls and choose **Save selected** to export them. The menu stays usable while the search refreshes details about the same selection.

When the funder gives a minimum and maximum award, the call shows the range. The CSV lists the budget for the whole call in separate columns. An award per project can still be unknown.

### Check eligibility against the published wording

Select an applicant and open the eligibility marker. **Likely eligible** means the applicant meets the rules the app read. **Not eligible** identifies a conflict with a stated rule. **Check this** names what is still to settle, such as a detail to add in **Applying as**. It also covers a territory such as Puerto Rico when the call names only the United States. If the call also states a condition the app could not read, the most restrictive one is quoted beside the marker and any others are under **Details**. They do not change the marker, so read them before you apply. If the marker says **Open to check**, follow **Official call ↗**.

With an AI model connected, the app asks it once about the rules of the calls a search lists. Changing a filter, a view, or the calendar sends nothing. **Stop** ends the reading, and **Details** then says how many rules were not read. Choose **Read them** there to go on.

Choose **Edit who is applying** to supply missing details, then **Save** to recheck. For group members, an explicit career stage takes priority over the PhD year. Use **Show them** to review calls hidden by a stated rule.

If you edit your details in two windows, each save applies the fields you changed in that window. To remove a value, clear its field and save.

### Decide whether to pursue a call

Choose **Should we pursue this?** or ask **Chat** for a brief.

1. Choose team members from **Applying as** or use **Add from Researchers** and **Add to brief**. Only identified people contribute work. You can also proceed without a team.
2. Choose **Build brief**. Check the criteria, earlier awards, and team evidence against the linked records. **Funder fit** counts the awards found on your topic across the funder’s schemes. **Relevant past awards** lists only those that name a specific scheme matching the call. If the counts differ, the brief explains why. When a funder lists more awards than the app looked at closely, the brief gives both numbers for each search. Conditions the call’s summary states about who may apply are quoted with their source, also when the listing has no formal list of eligibility rules. If the call’s page has not been read yet, the brief says so under the call’s title, and **Export** keeps that line. You can build the brief without AI. Review open questions before deciding. The brief names any source that did not answer for the team. Choose **Continue** to read what is missing while keeping the work already read.
3. Choose **Pursue**, **Not now**, or **Revisit on** with a date, then **Save decision**. **Replace saved brief** replaces the previous decision for this call.
4. Reopen **Decision brief** on the call. The brief stays open if an assistant opens the same call again. Choose **Export** to keep the decision, evidence, and starting materials together.

The app reads a call you saved earlier again at its source before **Build brief** is available. If the source no longer lists the call, the panel says so. If the source did not answer or was read only in part, choose **Check call again**.

Stopping during evidence collection gives you a **Partial** brief. If you stop during assembly, choose **Build again** to retry.

In **Intelligence**, select one call and any relevant grants and identified people. Choose **Should we pursue this call?**, then **Open decision brief** under the answer.

For a track record for the call, open the call and ask **Chat**, **Intelligence**, or a connected assistant, for example “Pull together my track record for this call, 2020 to 2026.” Give each person's role and any career interruptions in months. The brief adds **Track record for this call**. It shows **Window cited from the call** with the call's sentence, or **Window entered by you**. Under each identified person it lists their awards and works on the topic within those years, newest first, each with its source. It names a grant source that was read in part or not read. A career interruption starts that person's window earlier. If the call gives conflicting periods or a date partway through a year, check the quoted passage. When you need to supply the period, enter **First year** and **Last year** and choose **Apply years**. The brief updates from the records already read. **Save decision** and **Export** keep the track record.

If no award source for a person could be read, the track record gives **Awards not read** and names those sources. Works already read stay in the brief.

### Keep deadlines and investigate the funder

Choose **Save** on a call. Return to it under **Calendar → Show → Saved calls**. The calendar updates when you add a checked call to **Saved results**. **Funder in** and the other filters also apply to saved calls and their exports. When a saved call has no closing date, choose **Show in list** below the calendar to see all your saved calls. Choose **Search again** on a saved call to refresh its details.

Reloading **Find funding** or returning with **Back** or **Forward** keeps the filters and funder or grant matches. Editing filters keeps the topic of the results on screen until you choose **Search funders** for a new topic. Clear an unfinished date with Backspace or Delete. If the grant match expires, the window asks you to run the grant search again.

Use **Save** for the list or **Save selected** in the selection bar for checked calls. Use the same bar to ask about them or clear the calls and keep checked grants. Choose **Calendar file (.ics)** for dated stages only, **CSV for spreadsheets** for a planning sheet, or **Briefing for a newsletter** to circulate opportunities. A call that a funder’s own search found, whose summary does not name your topic, says so, and says when its page has not been read yet. The briefing keeps that line for the calls you tick. **Save** includes the list’s filters in spreadsheet rows and calendar events. **Save selected** includes them only when **Find funding** is open and every checked call belongs to the current list. The files and report also give the number of calls shown and any source gaps when available. A newsletter from **Saved calls** holds them all. From a search, a call whose text does not name your topic is left out of the briefing unless you tick it: **Save** says how many are left out, and opening that line lists them with a box to add each one, even while partial matches are closed.

The Western Australian health list is read once while the app is open. **Try again**, or searching again from a saved call, reads it again.

To brief a group, choose it under **Applying as** and set **More filters → Closing by** to the last date you want. A call with no stated closing date stays in the list and appears under its own heading in the briefing. Chat, Intelligence, and a connected assistant can choose a saved group by its name, set **Closing by**, and save the same briefing and calendar file to Downloads, Documents, or Desktop when you ask. They cannot send email, schedule messages, or notify anyone. In the window, **Status** starts at **Open & upcoming** and **Closing within** at **12 months**, and **Closing within** still applies with **Closing by**. Chat, Intelligence, and a connected assistant list open calls closing at any time unless you ask for upcoming calls too. To get the same list both ways, set **Closing within** to **Any time** and match **Status**.

Ask for open calls for a kind **Applying as** can hold when no group is saved: give your topic, the kind of applicant, and the country. Chat, Intelligence, or a connected assistant searches for that kind. The reply lists the calls with their closing dates and says what the eligibility check leaves open. To ask when one call closes, name the call and ask for its closing date. To check who may apply, open the call, select an applicant, and open the eligibility marker. If the marker says **Open to check**, follow **Official call ↗** and read the funder’s own rules. A missing group is reported only when you named that group.

Under **Funders of work like yours**, choose **Find funders** to see past awards and medians by funder and program. Groups with more related grants appear first. **Funders to check directly** links to other funder pages. For a finished application, **Review a submission-ready application ↗** opens the [Instats application review service](https://instats.ai/grants). Check the service terms before sharing your application. Ask **Chat**, **Intelligence**, or a connected assistant where to review a finished application to get the same link. Nothing from your window is sent with it.

## Outputs

Open **Details** in Outputs to see how many CORDIS articles were left unread. Use **Search CORDIS for more articles** to open that same search at the source.

Use **Outputs** to find research products and trace their links to funding and other work.

A **+** after an Outputs or Metrics count, as in **25+**, means the records read support that number and more may be missing.

For **Patents**, save a USPTO key, European Patent Office credentials, or both in **Sources and APIs → Your keys (optional)**. European Patent Office searches group publications worldwide by patent family, showing title, applicants, member publications (country, number, and kind), earliest priority date, and any abstract. A US patent returned by both services appears once under USPTO with any other family members listed. If one patent service fails, the other's results stay available with **Try again**. Open **Details** to see which patent services answered, any unread matches past the Office's 2,000-result limit per query (a reported 10,000 total is stated as at least 10,000), any unavailable records or untitled families not shown, and what remains of the free weekly allowance.

Ask **Chat**, **Intelligence**, or a connected assistant “Which applicant holds the most of these patents?” or for counts by year or office. The count covers the patents in the list. Ask for “the newest three policy documents” to get them with their dates and links. The newest are those last updated or, without that date, issued.

### Find and refine research outputs

1. Choose the types you want in **Searching for**, such as **Datasets** or **Software**, run the search, and open **Outputs**. Choose an output type to see its results. **Sort by** orders them by relevance, by title, or, where they have dates, **Newest first**. Results without a date come last. Datasets and software come from DataCite and OpenAIRE. A record both hold is listed once and marked **Also in OpenAIRE**. OpenAIRE reads further pages automatically, up to its hourly allowance. **Results per source** does not limit this search. If the next page is unavailable, **Details** shows how many records remain unread. Opening a Zenodo or Dryad record whose DataCite entry lacks a funder or paper link checks that repository once and marks any link it adds. **Details** says what was not read, and **Check again** retries.
2. For **Publications**, try **asthma OR COPD** to find papers on either condition, or **"back pain" NOT surgery** to search for a phrase and leave out a term. Keep **OR** and **NOT** outside the quotes. Papers whose available text does not confirm the search terms appear under **Partial matches**. Open a paper there to see which source found it and what text was available. Open **Refine results** to narrow by year, type, venue, or access.
3. Under **More search options**, choose **Add field** for **Author**, **Affiliation**, or **Subject**. For a subject, enter an OpenAlex field or subfield. Choose **Apply options**. If a publication filter is rejected, correct it in its field without retyping the search. An abbreviation that matches one institution is used at once. When several share it, check the country and OpenAlex ID before choosing one. **Cancel** keeps the previous results.
4. Choose **Sort by** to order publications by relevance, citations, or date. When all sources confirm the list is complete, changing the order uses the records already loaded. An incomplete list or a missing relevance order may require another source request. Use **Show abstracts** to scan papers before [saving the list](#saved-files).
5. To find your words anywhere in a paper's text, set **Search in** above the list to **Full text**. OpenAlex and Europe PMC search the title, abstract, keywords, and full text. With plain search words, all your words must appear. Other sources are left out, as **Details** shows. When a source finds a paper through text it does not return, the paper stays under **Partial matches**. Summaries and answers use the available title and abstract. Saved searches, shared links, and **Check for new results** keep full text, and **Publications CSV** marks it. Set **Search in** back to **Titles and abstracts** to look up a DOI, PMID, PMCID, NCT number, or data accession. Enter an NCT number or accession alone, such as `NCT03548142` or `accession:GSE12345`, to list papers Europe PMC records as mentioning it, without **Refine results** counts. You can also ask an assistant which papers mention that number.
6. When you change **Search in**, your year, institution, country, and subject filters stay in place. If another option cannot carry over, the app names it and keeps your list unchanged. Clear that option to switch. If a section search finds nothing, use **Search in** to switch back to **Titles and abstracts**.
7. While **Show more** loads the next page, choose **Stop** to keep the publications already listed and your checkmarks. Choose **Show more** again to continue. If the next page cannot be read, the publications already listed stay and the list names what could not be read.

When you join many values with **OR**, Conceptions can split the search into several OpenAlex requests. A paper that matches more than one request appears once. If the results overlap, you may see a range for the total until the last page arrives. If a source stops early, check the coverage before comparing totals.

If you choose **CORDIS related articles** in **Sources and APIs**, look below the publication list for background articles about EU projects. They have no confirmed link to the grants. **Show abstracts** also controls their excerpts. When you page through OpenAlex results, the publication total and **Publications CSV** exclude those articles. If you searched by award number or the OpenAlex search is unavailable, both include them. You can select the articles separately.

**Outputs** can show **Partial matches** even when no paper matches every word. The top strip, **Select all**, **Chat**, **Intelligence**, saved searches, CSV exports, and reports label them. Counts exclude them, even when you check a saved search for new papers. An unfinished search shows how many papers loaded and how many match in the text Conceptions could check. **Details** gives each source’s total. Match notes flag missing abstracts. When you ask to read a list or selection, its count covers all loaded pages and stays the same throughout the reply. Check the loaded count under **Save**.

**Details** names the sources that answered and explains unfinished publication searches. Publication searches use OpenAlex, Semantic Scholar, Europe PMC, PubMed, OpenAIRE, and arXiv, plus CORE with a key. A paper found by several sources appears once. As later pages arrive, each record keeps every source that returned it. Open **More actions** (⋯) for each source's citation count. Follow **Possible version** to compare a preprint with a journal article.

A publication shows the highest citation count any of its sources reports and names that source. Assistant answers about the list, **Compare**, and **Most cited** use the same count. **Where used** and **Metrics** use OpenAlex's.

When a publication source keeps refusing, Conceptions waits longer between retries, then leaves it for the rest of the search. You keep earlier papers and the other sources can finish. Choose **Stop** during a wait to keep what has arrived. A source that finishes as you stop keeps its complete status. Open **Details** to see which source limited the search. For Semantic Scholar or CORE, choose **Add a free key in Sources and APIs**. Start a fresh search or choose **Try again** to ask the source again.

If no papers have arrived and the total is unknown, the app leaves the count blank.

When an output source stops early after reporting its total, **Details** shows how many records were read and how many were not read; when a source reports no total for the types searched, it shows the retained count and that the remaining count is unknown.

### Read the evidence for a link

On a dataset, trial, or policy document, choose **More actions → Show evidence** to check the source and match.

- **Datasets:** look for other versions, and open a linked award number to see the grant.
- **Trials** come from ClinicalTrials.gov and the ISRCTN registry. Open a registration for the study type and the role of linked papers. Check trials and ask Chat or Intelligence about them for each registry link and whether its results section is empty. A registration alone doesn't show an effect.
- **Policy documents** include clinical guidelines from Europe PMC, UK government publications from GOV.UK, and, with a GovInfo key, US Government Accountability Office reports, congressional reports, and committee prints. A source that was not searched says so and why, whether it had no key, the service refused the key, or the lookup is one it does not run. GOV.UK results show their type, department, and last update; partial matches are listed below the full ones. The app keeps a GovInfo report's title, not its text, so assistants cannot say what it concludes. A publication on a topic doesn't show that a policy was adopted.

On a paper with a verified PubMed identifier, choose **More actions → Linked outputs (trials, data, guidelines)**. From **Linked outputs** on a grant or paper, **Ask about these** adds the linked records to your selection and opens **Intelligence**.

### Find a paper by DOI and follow references

Select **Publications**, enter a DOI, DOI link, or title, and choose **Search**. For a paper indexed by OpenAlex, choose **More actions → Follow citations**. If a sort is still finishing, the menu stays open for the same paper when it remains in the list. Open a title in **References**, **Cited by**, or **Related works**. Use the citation trail to return to an earlier paper. The paper shows each author's institutions beside their name, as OpenAlex records them. **Cited by (Europe PMC)** lists the citing papers Europe PMC reports. Its count is shown beside OpenAlex's and never added to it. A paper with a PubMed ID or PMCID that OpenAlex cannot find still opens through Europe PMC.

If a source returns a different DOI, Conceptions sets that record aside and names the source in **Details**. You can still open an exact match returned by another source.

When sources list different authors, the search result names the source of the list you see and gives each source’s count. Open the paper to check the list in its details. If it differs from the search result, the note explains which list you are reading. The CSV, RIS, and BibTeX exports from the results keep the note from the search.

Under **Citations by year**, choose **Show data table** to read the reported values. A missing year has no reported value.

### Check the official version, free copies, and notices

In **More actions**, open the access information. Under **Publication access**, follow **Official version** for the publisher's record or look under **Free versions** for copies and licenses. If a source could not be read, choose **Check again** to retry it. Copies from sources that already answered stay available. For a list of linked papers, use **Save → Download publications CSV** or **Download publications JSON** where offered to include access information.

On a paper, choose **More actions → Publication notices** to check its DOI for corrections, retractions, expressions of concern, and reinstatements. Follow a notice to the source for the current status. A record that is itself a notice for another paper names that paper and links to it. In the paper’s details, **Evidence and lifecycle** shows links to data, registrations, reviews, and other versions.

**Evidence and lifecycle** names every source that states a link and says whether the paper's record or the linked record states it. A registration that lists the paper shows whether the registry lists it as a results or a background reference. The check has no time limit. Choose **Stop** to keep what has loaded. When a source was read in part, the panel says how much was read, and **Check again** reads only the rest. Without a DOI, the panel still uses the PubMed ID to check ClinicalTrials.gov and Europe PMC. It names the sources that need a DOI.

**Mentioned in the text** lists the trial registrations and data accessions that Europe PMC found in the article text, with the section each appears in and who supplied it. A mention is not a registration link. A trial number that ClinicalTrials.gov does not hold is marked **not found in the registry**. **Linked resources** lists the outside pages Europe PMC links to the paper, with each provider's name.

To check many papers at once, tick them and choose **Actions → Check for corrections and retractions**. The window counts the papers with a retraction, expression of concern, correction, or reinstatement. Open a count to see each notice with its date, source, and link. A record that is itself a notice stands under **Notice for another work** and counts as corrected or retracted only if it has its own notice. **Stop** keeps what has been checked, and **Retry** reads only the papers still unchecked. If you stop while the papers are still being looked up, Crossref is not asked until you choose **Retry**. A paper with no DOI is listed as not checked. Use **CSV**, **JSON**, or **Save report** to keep the result, and **Open saved check…** to read a saved report again. Chat, Intelligence, and a connected assistant can run the same check and read the same result.

To check the papers linked to grants, tick the grants and choose the same action. The window reads the papers the search has linked to those grants and says which link source gave them and when it was read. Run the search with **Publications** and **Linked publications** chosen so that it looks the papers up. If the lookup stops after finding some papers, the check keeps those papers and marks the grant as partly read. Choose **Retry** to read the rest. **No linked papers found** means the lookup finished. If a lookup could not start, the window gives the reason. To check one researcher's works, open their profile by ORCID iD, or choose the person from the candidates, then use **Check for corrections and retractions** on the profile. A name ticked in a grant list is not an identified person: it is listed as identity not confirmed and none of that person's works is read.

To check many papers against an open access policy, tick them and choose **Actions → Check open access**. Enter the policy: the versions that count and, if the policy needs them, the licenses, where the copy may be held, and the date it had to be free by. Or choose a preset. **Details** then shows the sentences it was taken from, their page, and the day it was read. Choose **Check** to read the papers. The window counts the papers under **Meets policy**, **Does not meet**, and **Not checked**. Open a count to see each paper with the copy that decided it, its version, license, host, source, and the day that source was read. A paper is listed as not checked when a source did not answer, when sources disagree, or when the sources leave out something the policy tests. Change the policy and choose **Apply policy** to regroup the same copies without reading the sources again. **Stop** keeps what has been checked, and **Retry** reads only the papers still unchecked. Use **CSV**, **JSON**, or **Report** to keep the result, and **Open saved check…** to read a saved report again. Chat, Intelligence, and a connected assistant can run the same check and read the same result.

### See where papers have been used

Tick publications and choose **Actions → Where used**, or choose **Where used** under **Publications** in a person's profile. The window lists the links the sources record: citing works, **Cited by (Europe PMC)**, trials that reference the paper, trial registrations, datasets, software, citing guidelines, and text mentions. When several papers link to one trial, the heading gives both numbers, such as **22 · 23 links**.

- Each kind says how many works were checked, which lack the identifier it needs, and when its source was checked. A kind not read in full shows no total; a finished empty kind shows 0. Policy documents and patents show **Not covered for papers**.
- Only trial results references and guideline citations are marked **Evidence of use**. **Where used** does not establish that clinical practice or policy changed.
- The CSV puts each paper's citation count under `citation_count`.

Ask **Chat**, **Intelligence**, or a connected assistant where checked papers, or a confirmed person's papers, have been used in clinical guidelines, trials, patents, or policy. It opens **Where used** directly on the checked papers without starting a new search, waits for the lookup to finish, and keeps what was not found apart from what was not read or is not covered. You can narrow to one kind or to **Evidence of use** without reading the sources again.

When you ask for trials, the answer gives their names and how they cite the papers. If a trial cites two papers, it counts as one trial and two links. If the answer lists only some names, open **Trials** in **Where used** and choose **Show more** for the rest.

**Stop** keeps the rows on screen. If **Show more** was reading the next page, choose **Show more** to read it again. Each window follows its own read in **Where used** and **What came of it**, even when two windows show the same records. You can choose a different Outcomes topic group in each window. If a read loses its window and any attached assistant, the app marks the partial result **Interrupted**. Reopen the same set and choose **Continue** if the interrupted read is still held in that window. A saved copy shows the interruption as it stood when you saved it. To read more, open the original papers or grants again.

**Continue** reads only the rest, including a page of trials that was not read, and **Check again** rereads only the works a source could not answer. **Ask about these** adds the linked trial registrations to your selection and opens Intelligence. **Undo** restores the window to what it showed before the assistant opened or replaced **Where used**.

Choose **Export**, or ask to export the whole-set result, to write `uses.csv`, `uses.json`, and `report.md` and keep a saved snapshot. A preview does not add a saved revision. In the desktop app, every file is read back before it is called saved; in a browser, the status reports that the download was requested. Choose **Saved**, or ask to reopen the saved result, to open a saved snapshot with no source requests.

### What came of this grant

Follow the papers linked to a grant and the guidelines, trials, patents, datasets, software, and study registrations linked to them.

1. Open a grant and choose **What came of it**, or tick grants and choose **Actions → What came of these grants**. If you also ticked papers, they stay selected. Chat, Intelligence, and connected assistants trace only the grants you ticked. For every grant on view, open **Visualize → What came of it**. There the result is part of the page, with the groups above it and the menu beside it, and it stays until you search again. From a grant or from ticked grants it opens in a window.
2. One grant opens on its timeline in **Chart**, showing each paper, guideline, trial, and other record at its own date. Several grants open on **Table**, under **By grant**: one row for each grant with its papers, guidelines, trials, background trials, patents, and data (datasets, software, and study registrations). A column says **Not read** where nothing was asked, and a grant with nothing found says so.
3. Choose any count, mark, or row to open the records behind it with its link and date read. The line under each title says what a source records. It is not a quotation. Trials that report a paper or name a grant are counted apart from background trials. Background means the trial's record cites the paper without giving it as the trial's own result. Move **Up to** or switch a funder off to narrow every count, list, and picture together.
4. The page distinguishes sources that could not be read from those read in part. A lookup says **Still reading** while it runs and **Not read** if it ends before that source is read. A count that one of them could add to says **at least** a number, or **Not read** where nothing was found. It is 0 only when everything that could add to it was read. Guidelines are found through papers, so they are not read while papers are not. The pictures, the CSV, and the replies of Chat, Intelligence, and connected assistants say the same.
5. Choose **Save** to keep a copy you can reopen later from **Saved copies** without contacting any source. In **Visualize**, choose **Save → Save copy on this computer**. If you opened a copy from a live result, choose **Back to live result** to go back to those grants. In **Visualize**, choose the button that names them, such as **Return to these 57 grants** or, for ticked grants, **Return to these 2 selected grants**. An interrupted saved copy keeps its **Interrupted** label. To read sources again, open the grants themselves. Choose **Export** (**Save** in **Visualize**) for **Picture (PNG)**, **Picture (SVG)**, **All links (CSV)**, or **All links (JSON)**. A picture shows the flow from the grants, or one grant’s timeline. When filtered by funder or year, the same menu also offers **Links on view (CSV)** and **Links on view (JSON)**. A saved picture names its grants with their organization and funder. For more than 10 grants it gives their number, funders, and search. The CSV begins with one line for each grant. When a paper couldn’t be checked for guideline citations, **at least** marks the guidelines found for its grants and for the whole file. **Links on view** gives the grants in the file and their figures. **All links** also keeps the topic groups when the search was for a topic.

**Topic groups.** When the search was for a topic, three buttons sit above the result. **About** the topic holds the grants found that name it in the title or in the funder's own program, and those are read first. **Center, core and training grants** are counted apart, each under the funder's name for that activity, because a center or a training grant can list papers on any subject. **Mention** holds the other grants. Each button shows its number, including zero. Choosing one reads that group. A grant is never dropped: the other groups stay one click away, and nothing already read is read again. Chat, Intelligence, and a connected assistant use the same three groups. A search that uses OR stays one set, because it names more than one topic. Plurals, stems, and British and American spellings count, and a quoted phrase has to appear in that order. A short form is also read as the long form when these grants write that form directly before the short form in brackets. Details says so.

**Table and charts.** The buttons above the grant names count the grants with something found and with nothing found, and those not read in full or not looked up. Choose one to keep those rows. Choose a column heading to put the grants with the most of that kind first. **Everything** reads every grant, paper, and outcome as a row, in date order. Switch to **Chart**, beside **Close** or at the right of the page in **Visualize**, for **All grants**, a picture from grants to papers to the guidelines, trials, and others linked to them, where each grant shows its university, number, and short title, or its number where space is short, and for **One grant**, which steps through individual timelines. When a set of grants has no linked records to draw, **All grants** opens with the summary and counts. In a wide window you can keep using **Chat** beside the result. Beside a result window in a narrower one, choose **Close** to return to your answer.

**Stopped and interrupted reads.** **Stop** keeps the counts and unread sources in the window, Chat, Intelligence, and connected assistants. A read interrupted by a lost window is marked **Interrupted** and keeps what has been read. If an assistant disconnects while the window is still open, the window continues the read. If another window is reading the same result, the read continues there. **Continue** reads the rest and **Try again** retries a source that failed. A source that keeps failing is left for **Try again** while the others finish. For a large set, Chat, Intelligence, and connected assistants can answer once the app has checked for papers, patents, and trials linked directly to the grants. The reply says what is still being read. You can choose **Stop** in the grant window while it updates.

**Datasets and patents.** Choose **Read datasets and software too** to add Crossref and DataCite deposits linked to each paper. For an NIH grant, patents come from NIH's own list of issued patents reported through iEdison when you have not saved a USPTO key, downloaded automatically on first use and refreshed weekly. The list names the grant and does not say the organization in the search holds the patent. The page names the date of that list and says it is incomplete. A USPTO key, saved in **Sources and APIs**, adds patents NIH has not listed, and it is how patents of other funders are searched. With a key saved, that USPTO search is what is used.

Ask **Chat**, **Intelligence**, or a connected assistant with the grants checked, or ask for the filtered results:
- "What came of these grants?"
- "Which of these grants have nothing found?"
- "Which trials report a paper from this grant, and which only list one as background?"
- "Read datasets and software too for these grants."

### Check prior work and trace topic trends

Check the grants and papers you selected. Choose **Actions → Scope prior work**, enter both years, and type one phrase per line under **Literal phrases**. Choose **Check selected evidence**. Open the matching records or choose **Save evidence JSON** for a copy.

For indexed publications, choose **Actions → Topic trends**, set the publication years, and choose **Show topic trends**. You'll see topic counts by year. Open **Details** to see which works were included. Use **Analyze selection** to group the papers by year, type, or topic. Check how many selected works OpenAlex returned. If some could not be read, the coverage details list them separately from works OpenAlex could not identify. Your selection stays checked so you can try again.

Reports, tables, and exports say how many records were not classified.

### Group records by goal or field

Group grants, publications, datasets, and software, including papers in **Metrics**. Datasets and software group by the field their source names. Trials, patents, policy documents, and calls are listed as having no field label. Other checked records stay selected and do not count toward the percentages. For creative works, use [Creative outputs](#compare-creative-outputs).

Choose **Classifications** in the row of controls above the results for **Current results**. While results are ticked, it is beside the selected count instead and opens **Selected results**. Switching **Scope** doesn't change your checks. The results in **Current results** depend on where you open the panel.

- **Grants** includes every loaded grant that matches your filters, including grants on later pages and earlier years in collapsed projects. Expanding the list leaves the counts unchanged.
- **Outputs → Publications** includes the pages you’ve loaded. Load more publications to include them.
- **Metrics** uses the papers in the current view and respects the active classification filter.

If you open the panel during a search, counts can change as the model finishes. Labels are read first for the grants that the open tab counts, with its filters and choices. Reading labels for grants off screen can pause while **Chat** or **Intelligence** answers a question. It resumes when the answer finishes and gives priority to any grants you bring back on screen. Stopping the search also stops reading labels, and **Continue** in the panel reads the rest. If the records change or you already have a chart or a record open, close and reopen **Classifications** to see the latest labels.

Under **Group by**, choose **Goals and objectives** or **Research fields**. For goals, use **Goal classification** to choose UN Sustainable Development Goals or an available edition of the ARC socio-economic objectives. If the edition is unknown, the objective stays out of both editions. **Read details for N grants** reads each ARC project once. Open the count of records not grouped to check the reason for each omission.

NHMRC and MRFF fields of research come from the award lists. Open **Award details** to see the funder’s words. A grant can appear in several fields and counts once overall. Choose the original edition to see its stated code. A partial correspondence stays out of the other edition’s totals unless all paths lead to the same division. Unrecognized wording stays visible without a code.

For fields, choose OECD FORD or ANZSRC FoR (2020 or 2008) under **Field classification**. ANZSRC FoR opens at **Divisions**. To see more detail, choose **Four-digit groups** or **Published codes** under **FoR level**. A division alone cannot identify a four-digit group. For OECD FORD, set **FORD level** to **Broad fields** to plot trends or **Published codes** to see individual FORD codes, including subfields where available. Choose **Plot by year and export** for a chart over time, then **CSV**, **JSON with evidence**, or **Save report**.

The window, Chat, Intelligence, and connected assistants start a new grouping at ANZSRC FoR divisions or OECD FORD broad fields. If every classified record falls in a single coarse group and a finer level in that scheme divides them, the page and assistant step to that dividing level in one turn and note the single coarse group; you can still switch back to broad fields or divisions from the level menu. Coverage details name the unavailable source (such as OpenAlex unavailable) or state that the record has no field or goal at its source rather than a generic unavailable label. Saving a preview keeps the level shown. Changing the scheme or edition starts at its default level unless you choose another one. If you ask for an unavailable level, the app lists the choices for that scheme. Ask to group by research field without naming a scheme and the app uses the field scheme open in Classifications, or OECD FORD 2015 when none is open. The result names that scheme. The question stays when health could be FORD 3 or UN SDG 3.

The chart above the table shows the largest groups. Choose a bar to open the same records as its count. Open a count, choose a record title, then expand a label under **Record classifications** to see its evidence. You can also find these labels in a grant's details or under **More actions** on a paper.

**Source** means the provider supplied the label. **Mapped** means a published correspondence links it to the original classification. Possible mappings stay outside the counts.

**Inferred** means the optional [local model](#local-intelligence) suggested the label from the record's title and abstract. First read the counts with suggestions off. Then choose **Include inferred goals** or **Include inferred fields** and open a count. Look under **Added by inference** for records that joined the group. Your selection stays the same.

If fewer than one in ten grants have a field from their source, **Include inferred fields** starts ticked. Your choice lasts for that search. The local model reads grants in batches after the search ends. It rests between batches for grants outside your view. Open **Classifications** to read the grants in that scope without the rests. The line above the groups counts the grants read and the grants waiting. Choose **Stop** to pause the reading and **Continue** to take it up again. It also pauses while you look at another search. A report you save counts the grants still waiting.

Read **Precision** as the fraction of suggestions that matched a reference label in the evaluation. **Recall** tells you how many of the reference labels the model found. Under **Inferred classifications**, each measured label lists its true positives, false positives, and false negatives, with a 95% interval for precision and recall. Check the denominators and the source of the reference labels. These figures describe past results across a sample. They can't tell you whether this particular record belongs in the group.

Goal shares use all results read for goals, including those with no goal. Field shares use results classified in the chosen field scheme and level. A result can belong to several groups. Check how many had no label or couldn’t be read before comparing shares. In **Chat**, **Intelligence**, or a connected assistant, try “Group my checked grants by Sustainable Development Goal” or “Group my current results by research field.” After closing **Classifications**, you can ask a connected assistant to show what is behind a count. If you change the selection, group the results again.

If you ask to group a researcher’s works and several people match, choose a name, check the evidence in **Researchers**, and choose **This is the person**. No works are read before you confirm.

### Compare creative outputs

Choose **Creative outputs** under **Searching for** or in **Outputs** to compare a school or department's list of creative works with those in a repository. Classifications use source labels and published mappings only. A title match alone doesn't confirm a work.

1. Choose **Import a list of works**. Select **Institution** and enter a **List name** you can reuse. Under **List of works**, supply a workbook with Works, Contributions, Events, Evidence, and optional Schools sheets or CSV files with those names. In XLSX files, use values without formulas and store IDs and `field_codes` as text. Enter dates as `YYYY`, `YYYY-MM`, or `YYYY-MM-DD`.
2. Choose **Preview import**. Correct errors in the files, review the changes, and choose **Accept import**. Omitting a row on a later import leaves it in the accepted list. After reloading, choose **Open saved list** to reopen it.
3. Choose a **Repository** and select **Find works in the repository**. Check **Works found**. If a read stops, the works already read stay and the page says what is unread or unknown. Items whose details were not read show **Rights not read**. Use **Retry** to resume.
4. Open **Classifications**. **Candidate records** counts repository records apart from confirmed works, and is marked partial after an incomplete read. Under **Scope**, choose **Current results** or **Selected results**. Set **Chart by** to **School**, for example, and choose a **Year basis**. Choose **Event start** for performances. The other choices are **Issued**, **Created**, and **First online**. Deposit dates are unavailable. Use **Filter works** and **Apply filters**. **School** takes a school's name or ID. If the text matches more than one school, use the exact term in the message, such as `id:MUS`. Open a count for source fields, then choose **Back to counts**.
5. Where offered, choose **Draft research statement** and check the references. **Save report** saves the chart and evidence to your Desktop. If the desktop app can't write to the Desktop, check the Conceptions reports folder. Open the HTML copy to read it, or choose **Open saved report** and select the JSON copy.

To keep a source link, select the creative record and choose **Save selected → Add to Saved results**. In **Account → Saved results**, open its title and choose **Official record** if the source supplied a link.

Ask **Chat**, **Intelligence**, or a connected assistant to open your saved list, find works in a repository, chart them, draft the statement, or save the report. If several lists are saved, give the list name or choose **Open saved list** in the window. Name a repository or choose one in the window before asking for a repository read. The read offers the same progress, **Stop**, and **Retry**. Only you can accept an import.

| Sheet | Required columns | Optional columns |
| --- | --- | --- |
| **Works** | `work_id`, `title`, `kind` (`work`, `documentation`, `collection`, or `unknown`) | `version_id`, `parent_version_id`, `version_label`, `research_status`, `output_type`, `ntro_category`, `subtype`, `created`, `issued`, `version_issued`, `field_scheme`, `field_edition`, `field_codes`, `repository`, `repository_id`, `doi`, `version_doi`, `publisher_doi`, `handle`, `source_url`, `rights` |
| **Contributions** | `contribution_id`, `target_kind` (`work`, `version`, or `event`), `target_id`, and `person_id`, `person_name`, or `orcid` | `role`, `institution_id`, `school_id` and `school_name` (together), `at_date`, `joint` (`yes` or `no`), `counting_rule` |
| **Events** | `event_id`, `work_id`, `kind` (`performance`, `exhibition`, `screening`, or `other`), `level` (`run` or `occurrence`) | `version_id`, `run_id`, `name`, `start`, `end`, `location`, `venue_id`, `venue_name`, `city`, `country_code`, `performance_count`, `evidence_url` |
| **Evidence** | `evidence_id`, `target_kind` (`work`, `version`, `event`, or `contribution`), `target_id`, `kind`, `source` | `source_url`, `date`, `rights`, `rights_scope`, `citation`, `independence` (`yes` or `no`), `value`, `unit`, `scope`, `outcome` |
| **Schools** (optional) | `work_id`, `school_id`, `school_name` (one row per work and school, without naming a person) | `source_url` |

For a work with versions, include one **Works** row with `version_id` blank. Repeat the same `work_id` and work details on each version row and give each version a unique `version_id`.

To include a research statement, add one **Evidence** row for the work with `kind` set to `research_statement`, `target_kind` to `work`, `target_id` and `scope` to the `work_id`, `source` and `citation` filled in, `rights` set to `CC0` or `CC0 1.0`, `rights_scope` to `metadata`, and the public statement in `outcome`. Clear `outcome` on that row and reimport to withdraw it. For a `commission` row on a work, record the decision (such as `accepted` or `declined`) in `outcome`; a `citation` alone leaves the decision unknown.

### Compare places to publish or deposit work

Choose **Publishing routes for this journal** in a paper's **More actions** menu. For several journals, check papers and choose **Actions → Compare publishing routes**. You can also start from a journal in **Metrics → Journals**.

Use **Search routes** to find a journal or repository by name or ISSN. For an exact match, enter the ISSN or OpenAlex source identifier and choose **Add ID**. Tick **Include citation context** if needed and choose **Compare selected routes** for up to five venues. Check access, deposit conditions, and charges against the linked evidence. Listed charges can differ from amounts paid. Choose **Save JSON** for a copy. When an assistant lists only part of the comparison, ask for the remaining routes.

When DOAJ reports a self-archiving policy, the comparison links to the DOAJ record. Check the journal for which versions you can deposit and whether an embargo applies.

Ask **Chat**, **Intelligence**, or a connected assistant to compare up to five journals or repositories by ISSN or OpenAlex source identifier. **Publishing routes** opens with those routes and runs the same comparison. The reply gives each condition with its source and the date each source was checked. Choose **Close** to stop. **Undo** on the activity line restores the routes and comparison shown before.

### Assessment evidence

Open **Account → Assessment evidence**.

Prepare a CSV or XLSX census with a **Name** column. In XLSX, put everyone on the first sheet.

For the rules, use a JSON object or a CSV or XLSX table with **Rule** and **Value** columns. Include `institution` (OpenAlex ID), `census_date`, `period_from`, `period_to` (dates as `YYYY-MM-DD`), `byline`, and at least one `eligible_output_type`. Use one table row per type. Set `byline` to `any`, `institution`, or `institution_for_categories`. For the last option, add a `byline_category` for each category that must name the institution.

1. Choose a staff census and a rules file from this computer and choose **Preview files**. Review the preview, choose **Accept and continue**, then **Start read**.
2. Read the eligible outputs grouped by ANZSRC FoR 2020 four-digit field, with code bases, exclusions, and unresolved people. For evidence of use, mark the outputs and choose **Evidence of use**. Space marks or unmarks the focused output and keeps focus on it. Division-level inference is off until you turn it on. **Show more** lists the rest of a long group.
3. For an unresolved person, check each candidate's OpenAlex link, works, and affiliations before choosing **This is the person**. A record that mixes several people is not offered.
4. Export CSV or JSON, or save a report. **Open saved report** opens the ZIP, or `report.json` from a saved report folder, without contacting any source. CSV and JSON exports cannot be reopened.

**Stop** keeps what was read, and **Retry unread** reads only what is missing after a failure. A reopened report offers no identity choices: choose **New import** to settle an unresolved person. **Chat**, **Intelligence**, and connected assistants read the same result, but only you can choose files, accept a preview, or settle an identity.

With a saved report open beside Chat, ask which people are unresolved or which outputs were excluded. For exclusions it reports the total, the count under each rule, and who is unresolved, and leaves the rows in the report: **Show the exclusions** under the answer opens them all. Ask for the exclusions of one person or under one rule, or for further rows, to have them listed in the answer. An output can have a separate exclusion for each person.

### Write a contribution narrative

Choose **More actions → Contribution narrative** on a publication, dataset, or software record. Describe your part in the work and label each supporting link with what it documents. **Add evidence link** adds another. Open your own profile in **Researchers** by ORCID iD first, and **Save draft** keeps the narrative with that profile on this computer. Without an identified profile it stays in this tab. Reopen the record to edit it, choose **Download Markdown** for a copy, or **Clear draft** to remove it. When you ask Chat or Intelligence to read your contribution statements, the selected model also receives the supporting links you saved with them.

For an output the indexes miss, choose **Link an unindexed output** on your profile. Enter the title and an HTTP or HTTPS link. Describe your role under **Your contribution**, then choose **Save draft**. It is marked as linked by you and is never counted with indexed works. Chat, Intelligence, and connected assistants can open the **Contribution narrative** editor for a record (empty or with your saved text, saving nothing until you choose **Save draft**), read your narratives, and propose changes. **Undo** restores the text shown before.

### Make a promotion case

On your own identified profile in **Researchers**, choose **Promotion case**.

1. Use **Clear selection** beside the output count to start with none, then tick the outputs to include. Add a statement with its own evidence link for work no source lists, such as a creative work or a report. It stays marked as your statement. A contribution statement can go in without a link and then shows **No evidence given**.
2. Choose the sections to add: a saved peer comparison, **Where used**, the career details from **Applying as**, or a record check. Run **Where used** from the case, then close its window to add the held evidence for your selected outputs. Until you do, the case says **Not checked** for evidence of use.
3. Choose **Preview**. Each item shows whether it comes from a source record or is your statement.
4. Choose **Save case** to keep a dated copy on this computer, or **Export case** for a web page, a text document, a spreadsheet of the items, and the data file. A peer comparison comes as an appendix.

You can also ask Chat, Intelligence, or a connected assistant to preview or export the case. When **Promotion case** is open, asking for a case from your selected outputs uses the outputs ticked there, includes your saved peer comparison automatically when there is one, and asks which one to use when you have saved several. Every way of opening it shows the same case. The case holds only items recorded for the person it is about. An item that cannot be tied to that person is listed as **Left out** in the exported reports and under **Partial case** in the preview. If a saved peer comparison can no longer be read, the case names it and is marked partial.

## Researchers and institutions

Use **Researchers** to identify people working on a topic and compare their work or their institutions.

### Find people by topic

Under **Ask who works on a topic at an institution**, enter a question such as “Who works on bushfires?” Choose **Review question**. Check **Topic** and enter the university under **Institution (optional)**, or leave it blank to search across institutions. Choose **Search for people**. To ask about your own university, such as “Who at my university works on bushfires?”, enter it under **Which institution is yours?** and choose **Save institution**. Change it later under **Your institution**.

**People named in these results** lists grant investigators and publication authors separately. Open a linked award or paper to check the evidence.

Choose **Cancel** during a topic search to end the grant and publication reads and keep the results already found. For a search started by an assistant, choose **Stop**.

- An affiliation on a paper applies to that work at that time. The app checks the full registered name, including a campus after a comma. A registered town can identify the campus even when the country is missing. A town shared by several campuses may leave the match open. A postal abbreviation between a town and its country is read as part of the address. A grant may name several organizations without linking each person to one.
- Refining the topic in Chat or a connected assistant keeps the country and institution filters; choose **All countries** or **All institutions** to widen. A question asked in Intelligence starts without them.
- Papers under one shared name without an ORCID iD are listed byline by byline, and investigators who share a name at different organizations are listed separately. You choose which one you mean.
- Availability and media training are not in the records.

A note after the lists gives three open questions to ask each person about supervision. Public records cannot say who has capacity, is willing, or is eligible to supervise, and assistants and saved researcher reports say the same. A recent grant or paper shows work in the area, not an opening.

A researcher profile checks supported award references from the publications it has read. If you choose **Stop** after the person has been identified, you can use the partial profile, including the awards already returned. Choose **Add to compare** before opening the next person. If a profile expires, remove it from **Compare**, open it again, and add it back. An award acknowledged in a paper does not establish that its author was an investigator.

In **Record check**, **Works counted** counts a preprint with its matching article once, under the article. Supplements, datasets, and other records that are not papers stay in the list with the reason they were left out. The number the index lists under the author record counts index entries. The combined comparison also includes works found only in ORCID. Answers distinguish these counts.

A profile also looks up grants by the person's name, and by the other names their public ORCID record and their own papers give, such as a shortened first name they sign. A longer or different first name is taken from their papers only when their record holds it, or papers from two publishers print it with their iD. An initial with a family name is not searched for. An ARC, NHMRC, or MRFF grant counts when the funder lists their ORCID iD, or one of their names with an administering organization their papers give. A different listed iD rules the grant out, and a name alone is a possible match that is not counted. So is a name that only OpenAlex holds for them, and a first name on their record that is unlike their own and on none of their papers. A coauthor or another person at that organization who publishes under one of their names also keeps such a grant a possible match. The NHMRC lists for 2013 to 2024 name the first chief investigator only, without ORCID iDs. From 2025 they name the team, many with iDs. The MRFF list names the team without iDs.


With the profile open, ask **Chat** how many grants list the researcher and which papers acknowledge them. When the paper names a listed award and the funder matches, the answer cites the paper and the award separately. The award counts once. Check the source links if the names or award numbers look similar.

Check people under **People in these grants** to ask how many grants list them, how much funding the grants received, who funded them, or where the funding went. Every row can be ticked, whichever source it came from, so **Select all** takes the whole list. A row without a person ID stands for the grants that name that row, never for one identified person. You can ask as soon as you tick a row. The app waits for the check and links the answer to the grants that name that row. A grant shared by two checked rows counts once. If you also check grants directly, grant views use those grants and say which researchers remain checked. When Chat or a connected assistant lists only some of the people, it says how many there are in all.

Choose **Organization** or **Years** to sort **People in these grants**. Choose the heading again to reverse the order. Ties stay in researcher name order, and rows without a value stay at the end.

**Save → CSV for spreadsheets** above the table writes every row of the list, under the filters on screen. To save only the rows you ticked, choose **Save selected → CSV for spreadsheets**, or **CSV for researchers** when other records are ticked too. Each row of the file is one row of the table: name, organization and what it is to the grant, country, person ID and ORCID iD where the source states them, number of grants, funders, years, and the grant record IDs, which match the grants CSV. Excel on Windows opens it with accented names intact. You can also ask Chat, Intelligence, or a connected assistant to save the researchers, or the ticked researchers, as a spreadsheet.

You can save or share a list with the grants’ titles, award numbers, and official links. If a name could refer to different people, the answer says so. Comparisons and publication notice checks leave that row out and continue with the other checked people. A researcher report gives the grants that list the name and says that they may cover more than one person.

### Identify a person and read their profile

After a grant search, choose a name under **People in these grants**. The table counts identified people and unconfirmed name rows separately. A row with an ORCID iD or source person ID contains the grants that list that identifier. This includes ORCID iDs deposited with Crossref. If a Crossref grant lists two different iDs for the same name, the app leaves that name unconfirmed on that grant. Other grants appear under the listed name and award organization with **Identity not confirmed**. Open the row for each grant’s number and official record. The same distinction appears in **Who is funded**, reports, and CSV files. Listings on grants not confirmed by the search terms open under **Partial matches** above the table and do not count toward the topic totals.

- A row for an unresolved name opens its grant listings and shows possible profiles. Choose **This is the person** beside the matching author. Awards linked by a verified iD count as soon as they are read, and the count updates when the check of other people with the same name finishes.
- The line under each organization says whether it administers the grant, is named on it, or, when the source says so, is the investigator's own institution.
- To check the person's works for publication notices, use **Check for corrections and retractions** on their profile. A tick is not enough when the search lists that name under more than one source person ID: the check says to open the profile and reads no works.
- **Analytics**, **Who is funded**, and assistants tell people apart the same way. Analytics leaves out a grant whose research purpose is unverified, and **Details** in Researchers names the people who are only on those grants. **Metrics → Researchers** also counts publication authors. Its **Details** says so, and how many grant listings it left out because the source did not confirm the name.

When an answer counts the researchers named in grants, it gives confirmed people and unconfirmed name rows separately.

To look up someone else, choose **Find a researcher**. When no one is listed, the form is already open. Enter a name and, if known, an institution. Try `j lee` and `monash`, choose **Find researcher**. If several institutions answer to the name, choose the one you mean, such as **Monash University · AU**. A single match by full name and institution can open directly. Choose **Not them?** to see other candidates. Under **Possible matches**, check the affiliation years, name variants, and topics. An indexed work count describes OpenAlex coverage. A suggested ORCID iD still needs checking. Choose **This is the person** on the matching card. If unsure, choose **None of these**, refine the name, or **Search all institutions**. If several bylines share an ORCID iD, check the title and year of each paper. Choose **Open profile** to open the shared profile. The app checks the author position in publisher records. A title on the public ORCID record alone does not establish authorship. In a checked OpenAlex profile, **Export checked publications** downloads a CSV of the publications in the selected years.

If two bylines with different ORCID iDs match the same grant by name and institution, look under **Possible matches, not counted**. The profile leaves ambiguous awards out of the count and keeps awards verified by ORCID iD.

The profile checks each publication against its author list. A paper signed with another person’s name is not counted. If no paper on an author record is certainly the person’s, the profile says what the papers show, and you can search for the person again. For an OpenAlex author without an iD, confirm an institution first. It must appear beside that author on the work. Expand **Attributed by OpenAlex, left out** for exclusions. Unread records are counted separately. After opening a match, use **Choose someone else** or **Not them?** to return to the list without another search.

Matches appear as each source answers while the status line names any sources still being read, and you can choose **This is the person** right away without waiting for slower sources. **Stop** keeps the matches already received. In **Chat**, **Intelligence**, or a connected assistant, ask “Show the next matches” to see more of the names already found. On a broad search, **Load next 100** requests another page from OpenAlex. This holds when you stop a lookup that Chat or Intelligence started. When a source fails, check which other sources answered and try **Find researcher** again. If the allowance is low, narrow your search or retry after it resets.

Set **Start year** and **End year**, then choose **Update years**. Check the listed grants, awards acknowledged in publications, and possible matches. The profile can credit a grant when it lists the author’s ORCID iD or the author’s own papers corroborate the name at the administering organization and the same-name check clears. Open **Possible matches, not counted** to see the evidence for other listings.

- Under **Grant fields and collaborators**, choose a year, field, or name to see the grants. Open a title for the grant view, or choose **Analyze this grant** or **Analyze these N grants** to analyze the group.
- Under **Research interests**, add any new interests and choose **Find grants funded for this work**.
- Open **How your record compares** and review any draft saved for this researcher. Enter **Project text** or leave it blank to search by **Topic** under **Track record**. If you specify years, enter both **First year** and **Last year**. Add your role and any career interruptions in whole months. Choose **Compare my record** to compare the profile with investigators on related grants. Check the years shown beside your cited works before exporting. The track record uses the profile’s listed grants and counts a preprint and paper once when OpenAlex lists both DOIs on the same work. Open **Details** for awards left out and sources that did not answer. If the OpenAlex version check stops early or fails, the track record and its saved copy say so.

### Match a proposal to people in retrieved grants

Run a grant search close to your project. In **Researchers → Match a proposal to researchers**, paste your abstract under **Your research proposal**. Under **Match by**, choose **Shared phrases (no AI)** for local matching or **AI-assisted** to send your proposal for assessment. Choose **Find researchers**.

Filters on the **Grants** tab narrow the grants compared, and a line above the matches says how many grants they left out. Open a match to see wording from your proposal beside the exact grant quote. Related word forms can match, such as “neural network” and “neural networks.” Check people to ask about their listed grants or [prepare a report](#researcher-reports). **Select all** covers people with a reliable identity, including those identified by an ORCID iD on a Crossref, SweCRIS, or Europe PMC grant. **Select N unverified names** above that list adds the others.

You can also paste a proposal in **Chat** or **Intelligence**, or give it to a connected assistant, to match it to people on the current grant search. The match uses shared phrases and appears in **Researchers**, where you check people. If **Your research proposal** holds a different unsent draft, it stays in place: match it or clear the box, then ask again.

### Explore profiles and compare institutions

Choose **OpenAlex profile** on a researcher or open an author on a paper. Choose **Load recent publications** for the papers or **Load author analysis** for coauthors, topics, and citations. **Calculate citation context** compares eligible works with others of the same subfield, year, and type.

Follow an institution under **Affiliations over time** or **OpenAlex affiliations**. Set **From year** and **To year**, then choose **Load institution analysis**. Choose **Add to compare** on researcher or institution profiles, then **Compare**.

### Compare researchers and their shared work

When OpenAlex cannot check an author ID, **Together** shows **Not read** for shared papers, topics, and coauthors.

Choose **Save → Table (CSV)** for the figures by researcher and **Save → Works and grants (CSV)** for the works and awards behind them. Use the ORCID or OpenAlex ID to tell people with the same name apart.

Open **Researchers**, choose two or more people with **Add to compare**, then choose **Compare**. Set years covered by their profiles and choose **Run comparison**. Comparisons count **Papers** by default, setting aside non-paper OpenAlex records (such as corrections, retraction notices, datasets, software, and peer reviews) and counting a preprint once under its published article when the two share an author; **Details** lists what was set aside or merged. Switch to **All works** at the top of the comparison to include every OpenAlex work type. **Together** lists researcher pairs in order from the most coauthored papers (or works) down, keeping ties together and folding zero-overlap pairs below, and marks a ranking as partial whenever any researcher’s records were not all read. The top sentence names one example pair when several tie, with **All N tied pairs** one click away. Empty grant breakdown rows (**By year**, **By funder**, **Grant fields**) stay hidden until awards are read, as noted in **Details**. A researcher or source that could not be found or read appears as **Not found** or **Not read**, and incomplete reads with no awards, citations, or coauthors confirmed show **Not all read**. When every paper was read but OpenAlex gives none of them a citation count, citations show **Unknown** with the number of papers without one. Select a figure to see the supporting records. Choose **Close list** to return to the figure or **Change** to adjust the comparison. **Export pack** saves an HTML report, Markdown, figures CSV, and a JSON file with the supporting records and any local corrections to the publication figures.

### Compare with peers

Choose **Compare with peers** on a researcher's profile or in **Compare**. A researcher comparison starts with its first person. To name a peer, enter their ORCID iD or type their name and choose the person.

To find peers instead, choose **Find peers at my career stage**. Choose a field, then add the institutions or countries to search by name. If a name matches more than one, choose the one you mean. You can also paste a code. Conceptions uses the PhD year on your public ORCID record. If it cannot find one, enter the year or name your peers. Leave the year range blank to include peers who earned their PhD up to two years before or after you. **Details** explains how this window works.

Set the years of work to compare, the field rule, and the measures. For a combined score, enter weights or choose **Equal weights**. There are no default weights. Choose **Run comparison**.

The table shows, for each measure, the person's value, n, how many peers have a higher value, and the percentile. Select a figure to open its records. With no peers to compare with, the table shows the person's own value and no rank, percentile, or combined score. The summary names where the authors were found. Check how many peers were included, why others were left out, and which records could not be read. **Remove** needs your reason. Grant sources read the peers side by side. The comparison names any source that did not answer. A public ORCID record can supply more names to check. If ORCID did not answer, **Continue** can finish those checks. **Stop** keeps what was read, and **Continue** reads only the rest. **Save** keeps a dated comparison that reopens without reading a source. Choose **Export pack** to download or save the report, CSV files, and the data behind the figures.

When a peer's citation measure is partial, the answer gives the number of eligible papers that could be used. If you have saved corrections on this computer, switch between **Source records** and **With your corrections**. Open a figure to check which works count. A work marked **Mine (claim)** is your claim. Check which corrections applied and which were left out. The export includes both sets of figures. To undo a correction, withdraw it in the record check and recalculate the comparison.

To compare several people for a job, a prize, or a panel, choose **Compare candidates**. Add ORCID iDs, or find each person by name. The pool field and places find peers at each candidate’s career stage. **Field rule** controls which works count for everyone. With **All fields**, the comparison counts qualifying works across fields. After **Stop**, use **Open held candidate comparison** to return to the result from another comparison, then choose **Continue**. A PhD year on a public ORCID record fills in by itself. If it is missing, choose **Enter the year** in that person's column. Changing one person's year recalculates only that person. **Read where used** adds the trials, datasets, guidelines, and other places their work appears. **Show local corrections** is off until you turn it on, and then names whose corrections they are. **Export pack** adds `candidates.csv`.

You can also ask Chat, Intelligence, or a connected assistant to compare you with named peers or find peers at your career stage. Give the years and either the ORCID iDs or the field and places to search. The reply identifies the person, the peer group, and the years before giving the figures. Each figure gives n and how many peers have a higher value, and each source carries the date it was checked. A peer you remove needs your reason. Asking again for the same comparison shows the one already read without reading the sources again. **Export pack** saves report.html, report.md, peers.csv, figures.csv, and comparison.json, and says saved only after reading every file back. Reopening a pack checks its figures against its own records without reading a source.

### Compare institutions on publications

Choose **Save → Table (CSV)** for the selected measures and **Save → Works (CSV)** for works already read, with one row for each institution it counts under.

Add two or more institutions. Type a name under **Institution name** in **Compare** and choose **Add institution**, or use **Add to compare** on an institution’s profile. If several institutions answer to the name, choose the one you mean. A university that could not be found or read keeps its place as **Not found** or **Not read** beside the others’ figures. Choose **Grouping** before **Run comparison**. To switch groups afterward, choose **Change** and run the comparison again.

Use a full name, a registered short or former name, or the institution’s ROR ID. For example, **Federation University Australia** and **University of Ballarat** open **Federation University**, and the list keeps the name it was found by: **Federation University · found as University of Ballarat**. A comparison run by Chat, Intelligence, or a connected assistant shows the same at the head of its column. A shared short name such as **UniSC** shows the institutions and their countries so you can choose. When several universities share a name, the country of the others you compare can decide: **Kingston University** beside UK universities opens **Kingston University London**. To choose the country yourself, write **Kingston University, UK**. Use the same names in Chat, Intelligence, connected assistants, workflows, and publication affiliation filters. Compare several subject fields together. When OpenAlex's filter is too small for the expanded set, compare fewer subjects at a time or see the complete set in **Outputs → Publications**. When a choice list leaves out other matches, narrow the name or add a country and try again.

- Choose **Sustainable Development Goals** to compare publication counts and shares by year. Select a goal under **Goal** for its annual charts. Open a count to see the papers. To restrict the papers to health research, choose **Medical and health sciences (FORD 3)** under **Research field**.
- Choose **Publication overview** to compare publications by year, type, and primary field alongside citation and collaboration figures. **Together** shows the works that name both institutions, of every type, and the top fields they share. A paper listing a university and its hospital counts toward the university’s direct total. A paper listing only the hospital does not. To see the broader total, check **Include registered units** before running the comparison. Under **Units**, compare **Direct works**, **Combined works**, and **Additional works** to see what affiliated institutes add.
- In **Publication overview**, choose **Show inferred units** to check departmental affiliations. The dated list covers the Department of Economics at Monash University for 2024. Set both years to 2024. Other dates or institutions show **No unit list for these years**. Open a count and a paper to check the byline.
- Choose **Fields over time** to compare primary subfields across chosen periods; see [Fields over time](#fields-over-time).

In **Publication overview**, the progress line shows how many works have been read for the institution it names. Choose **Stop** to keep completed figures.

If OpenAlex stops after the first page, [add your own key](#add-your-own-source-keys) or choose **Change** and narrow the years. Before using annual figures, open **Details** for the reason and the number of publications read and unread at each institution. Ask Chat, Intelligence, or a connected assistant for the yearly figures and continue through the pages when they need more than one reply.

To step away from a comparison, choose **Minimize**, then **Restore comparison** to bring it back. After **Close**, choose **Open comparison** under the Chat or Intelligence reply that ran it. Both reopen the same figures, years, and records without searching again. To check what a publication comparison covers, ask Chat or Intelligence which years and institutions it uses.

### Compare ARC application outcomes

Add two or more Australian universities to **Compare**. Choose publication years and set **Grouping** to **Publication overview**. Choose **Run comparison**, then **ARC application outcomes**. The button appears when all the institutions are Australian.

**ARC application outcomes** uses institution-wide publication counts for the selected years. After a topic or subject comparison, Conceptions may need to retrieve those counts from OpenAlex. Asking for ARC application outcomes directly through Chat, Intelligence, or a connected assistant reads only OpenAlex grouped yearly counts instead of downloading individual papers, and offers **Full publication overview** if you also want types, fields, and citation measures. Those grouped counts say that shared publications, fields, and authors were not read, and they are never shown as zero. **Compare on ARC funding** reads only ARC grants. It reuses a completed ARC grant comparison from today when it is the same question, and not one from an earlier day. A held comparison is not reused when OpenAlex no longer confirms an institution id.

When you choose **Compare on ARC funding** from a publication comparison, the funding view keeps those publication figures for reports on the same institutions, topic, and years. Closing a new publication read while it is loading leaves those figures available.

For each scheme and round, follow the link to the ARC table for that funding commencement year. Full application rows show applications considered and approved, the published success rate, and funding in AUD. Expression-of-interest rows show applications considered and shortlisted, with the published shortlisting rate. Shortlisting does not mean the project received funding.

Applications per 1,000 publications divide applications considered by the institution's OpenAlex publication count for the same year, multiplied by 1,000. The ratio needs a complete annual count and a nonzero denominator. It describes application volume relative to indexed output, not application success. A topic or subject filter does not apply to these institution-wide tables.

Open the view's **Details** for totals checks, unavailable reports, and unresolved institutions. A table whose institution rows disagree with its printed totals contributes no numbers. Missing figures are unavailable, never zero. When ARC's organization list cannot be read, rows carrying an institution's full registered name still match; short or former names stay unavailable until ARC's list can be read, and any ambiguous name stays open with the reason. If a report page cannot be read, **Details** links to it and the other reports keep their figures. Try again later. To correct the years or institutions, choose **Change**, then **Run comparison** and **ARC application outcomes** again.

Choose **Save → Save comparison report** to save the displayed application outcomes with their source pages, checks, and unavailable-report reasons, alongside the publication figures. Chat, Intelligence, and connected assistants can run the same action. For example: “Show ARC Discovery Projects application outcomes for Monash University and The University of Melbourne for 2024 and 2025.” Other funders are not supported by this action yet.

### Fields over time

Open **Account → Compare**, add two or more institutions, set **Grouping** to **Fields over time**, enter the periods, and choose **Run comparison**. The form starts with two period rows; **Add period** adds another.

If OpenAlex rejects a request, **Details** names the institution and the periods it could not read. Figures already read stay in the table. Check the institution and periods before changing the comparison.

The table lists OpenAlex primary subfields with works, share, growth, and author records for each institution and period. Select a column header to sort; empty cells sort last. Select an underlined figure to see the records behind it: works for a count, works and the total searched for a share, works from both periods for growth, and grants for an ARC award count or amount. Author records become a link once the works behind them have been read. A plain **0** means the field was not found in the records searched, and **Details** says how many were searched. A dash under **Paper growth** means there were no earlier works. **not read** means unknown, not zero. If some records behind a figure were not read, **Retry** keeps what was read and continues. Author records count authorships on the works read and are not a measure of concentration.

For Australian institutions, ARC funding appears by primary field of research at announcement for the same periods. If ARC cannot resolve a name to one organization, or funding is stopped or fails, those amounts stay unknown and the window shows **Partial comparison** with **Retry**.

Choose **Change** to return to the form with the comparison's exact periods. Changing one period reads only the missing cells. **Stop** keeps completed institutions and names what was not read. Choose **CSV** to request `fields-over-time.csv` (the status shows **download requested** in a browser). Choose **Save** to save the comparison; the status shows **Saved.** after the file is read back. Reopen it from **Account → Compare** under **Saved comparisons**. Reopening reads no source, and **Chat**, **Intelligence**, and a connected assistant see the same comparison.

Ask **Chat**, **Intelligence**, or a connected assistant for the same table and to open a cell's records. **Undo** restores the previous comparison, or closes the dialog if none was open.

### Save an institution comparison brief

To compare ARC funding and publications without AI, clear ARC field and scheme filters and leave out OpenAlex subjects.

1. In **Sources and APIs**, choose ARC alone and enter two Australian universities under **Institutions**, separated by a comma. Set both ends of **Start year**. Choose **Done**.
2. Search **Grants** for a topic such as “behavioral economics.” Open **Analytics → Research organizations → Table → By year**. Choose a year count to read its grants, then **Back to table**.
3. Choose **Compare publications for these criteria**. If you started with an Australian publication comparison, choose **Compare on ARC funding** instead. If you grouped by goal, first choose **Change**, switch **Grouping** to **Publication overview**, and run the comparison again.
4. Check that the institutions, topic words, and years match. Choose **Save → Save comparison report** for [charts and supporting records](#institution-chart-reports).

A shared paper or grant counts once in the headline and once under each institution it belongs to. Check gaps and hatched years for incomplete coverage. ARC shares use all matching awards as the denominator. Calculating a success rate requires application counts.

For a single page, choose **Save → One-page comparison brief** on the open comparison. It shows three to five checked sentences, up to two charts, key people at the first institution, and one coverage line, with the supporting tables on the pages after it. Key people are identified people with the most works on the topic at that institution in those years. The first five are listed, with ties kept, and the full list follows the first page. Author records that could not be matched to a verified person are counted in the coverage line and never named. **Save brief** saves it; ARC funding is included when the matching ARC comparison is open. You can also ask Chat, Intelligence, or a connected assistant for the brief, in English or Spanish, and ask them to reopen one you saved.

The publications figure uses OpenAlex's annual totals when available. **Details** shows how many works you can open and why any were not read. If the comparison has no topic, the brief says key people were not read.

### Compare departments

Open **Analytics → Compare → Compare units**. The window lists only departments from your own saved comparisons and staff lists, with no built-in institutions. When nothing is saved yet, enter departments directly, find departments by field and country, or choose **Define a unit** to attach an official staff list.

To find departments by field, enter a field, country, department words, and years, then choose **Find departments**. If several official fields fit, choose the one you mean. The proposal uses universities verified in the registry among the first 200 OpenAlex institution groups. Its counts cover the field at each university. Review the proposed names before choosing **Run comparison**. You can also start with the universities you selected in **Strengths by field**. Each keeps its name even when its records are unread.

To compare departments by name, enter one `University | Department` per line. Open **Details** for the entry format, including how to use a university name, ROR, or OpenAlex ID. Add a third section for a UKRI organization ID and a fourth for a parent school. Leave the third section empty if you only have the parent. Chat, Intelligence, or a connected assistant can propose a set or edit the open one. **Change departments** lets you make corrections, and **Back** restores the previous comparison. A measure you add later is read before the comparison is complete. A repeated department appears once, with a note beside each repeated entry.

**Department funding and papers** counts papers with an author address naming the unit at that university. The app reads the university's OpenAlex papers for the selected subject and years, including full author lists when needed. A school can be the named unit for a subject. When different authors name a department and a same-subject school together in the same year, a request by subject counts the department for that year. Ordinary parent variations count together. When distinct groups of authors and papers from the same years place a department under different parents of the same level, the row asks you to choose a parent before showing figures. A paper shared by two departments counts once for each. Papers are placed by the address printed on them, so a small difference between departments is not a ranking. Open **Details** to load other names found, papers excluded, and records the app could not place.

When an AI assistant is available, **Run comparison** can ask it once for other names of the departments you entered. The address must name the department at that university in the applicable years. In **Details**, **Also read as** lists the additional names searched and any dates you supplied or loaded from a saved file. Choose **Remove** beside a name to run the comparison without it. The remaining names carry over to saved comparisons, reports, and workflows. With no proposals, **Details** says no other names were searched.

UKRI awards count by lead department, also when you ask for funding alone. Research grants, training and studentships, and other awards have separate counts and GBP amounts. The comparison identifies awards without a listed amount and says what UKRI lists instead when it cannot confirm a department.

Open a figure to list what it counts. Complete department comparisons rank on the first requested measure. Partial reads list rows alphabetically and say what remains unread. **Stop** keeps the records already read, and **Continue** picks up unfinished requests. **Details** says how many papers have partial author lists from OpenAlex. Choose **Save → Table (CSV)** for the figures and coverage states or **Save → Results (CSV)** for the supporting IDs. Choose **Report** for the dated table, charts, and evidence. The report uses the window’s language, and you can ask an assistant for it in Spanish. Its findings rank only complete reads on the first requested measure. To refresh the figures, run the comparison again and make a new report.

Make a workflow from the comparison before adding a grant list or another view to the report. A comparison workflow cannot repeat those additions.

When you repeat a report as a workflow, the comparison uses the dated names held for that institution and department. If you choose a different institution or department, the workflow uses the new name and scope.

### Compare university units

For a staff-list comparison, open **Compare units** from **Compare** or **Account → Compare studies**. For a new unit, choose **Define a unit**, enter **University**, **Unit name**, and **Field**, then choose **Save unit**. A university typed there by another registered name, such as a former name, keeps that name on the unit's row.

Open **Staff list** beside the unit. Enter a **Staff page address** and choose **Read page**, use **Paste → Read pasted list**, or choose **Import** for a CSV or XLSX file. Review the people and categories, then choose **Use this list**. Pick your units, years, and **Count by** method. **Current members, whole record** is chosen first, because it reads your staff lists. To compare departments by the addresses on their papers and add UKRI funding, see [Compare departments](#compare-departments).

- **Current members, whole record** includes work current members published anywhere in that period.
- **Published from the unit** uses affiliations on the papers, including work by former members.

For Australian staff lists, choose **Current members, whole record** and select the ARC, NHMRC, or MRFF checks you need. These AUD columns count awards naming verified investigators among the people read. One award counts once per unit. An ARC read that stops leaves only that column incomplete while papers and local NHMRC and MRFF reads continue.

Choose **Run comparison**. Open **People** to check who was found and **Evidence text** for the membership evidence. Check coverage in **Details** before treating the list as a complete roster. Open **Publications** or **Citations** to inspect the work behind a figure. A unit comparison leaves out a person when a paper lists an ORCID iD that conflicts with the author record. If you choose **Stop** during a comparison, **Compare units**, Chat, Intelligence, and connected assistants keep the units and figures read so far, mark them partial with what was not read, and let you run the comparison again to continue.

A staff page under **Staff list** is read only from a public website. Its next pages and numbered pages are read too. If a page of the list isn't read, the list says how many were and that it is incomplete, so paste or import the whole list. You can read the pages of several units at once, and each has its own **Stop**. What you have typed or ticked under **Staff list** or **Define a unit** stays when you close **Compare units** and open it again.

Every name in the name position is read as a listed person, including several on one line. Other words on the row, such as a role or a campus, describe that person. A line the app can't read is shown under **Rows not read**, and you can still use the list. Under a Name heading, a row the app can't read still counts as a person on the list, and an ORCID iD on that row is used to find them.

An ORCID iD identifies a person only when the author record behind it has their name. If the record names someone else on the list, the iD is taken as theirs. If it names nobody on the list, the app asks about that one person and shows the record. When an iD is invalid, has no record, or belongs to a record with a different middle name, the person is looked for by name and the result says so.

For a unit with a staff list, **Listed people** shows how many were read unaided and how many you confirmed, then who was read, offered, not found, refused, or unread. Open a group to see how each person was identified.

- A person is read when one author record at the university has their name and its papers fit the unit: one paper names the unit, or more of its papers are in the unit's field than in any other and none names another school, department, or center. When another field leads, the row names both. Two records with the same name must be told apart by their papers.
- Someone still not settled is looked up on their own page on the university's site. If the record is still unclear, choose **This is the person** and run the comparison again. Nobody offered is counted until you choose.
- A person whose papers could not all be read, for example after **Stop**, is unread and is not a question for you. Running again the same day continues from what was read. **Staff list** reads people's pages afresh.
- A refused record names the two names or ORCID iDs that disagree and the paper or author record behind each. Run an older saved comparison again to see them.
- The result says “The school” or “The department” only after a complete run reads at least 80 percent of the listed people.

Enter a **Comparison name** and choose **Save comparison**. Reopen it under **Saved comparisons**. **Run again** checks OpenAlex for changes, adds a result, and keeps earlier ones under **Revision**. Choose **Export revision** for a copy.

After **Run again**, choose **Changes since** and the date of an earlier run. Changes are listed by unit: method, coverage, identity correction, roster, removed at source, revised, newly indexed, and new activity. Only new activity is new work; the others are differences in what was read or how.

- Choose a count to list its records, filter by category or unit, and choose **CSV** for every changed record with its evidence in both runs, plus a row for each unit not read.
- **Trend** and **One-page report** view or save a summary with each unit's earlier total, later total, and reasons. When the two runs used different rules, only totals are shown.
- A paper missing from the later run counts as removed only when OpenAlex confirms it. The view says how many could not be checked, and opening **Changes since** again checks them.
- A unit not read in one run shows **Not read** and is left out of the totals. A unit read in full with no works shows 0.

You can also ask Chat, Intelligence, or a connected assistant “What changed in Economics since March?” You can use the date shown in a saved unit report. Dates use your local time. Ask what changed in a saved comparison, search, call, report, or researcher comparison by what it is about. When one saved item fits, that one is used. For a unit comparison its last revision is the baseline and a new revision runs, and the reply names both dates. When several fit, their names are offered.

If the request runs the unit comparison again and opens **Changes since**, the window confirms that a new revision was saved and says if it is partial.

### Capability on a theme

Tick at least two records and choose **Compare**, or open **Compare** from a researcher's or institution's profile. Then choose **Capability on a theme**. Enter the theme, add institutions, and choose the years. If a name matches several institutions, select the one you mean before choosing **Run**. Open a count to see the people and records behind it, then choose a name for that person's records and how they were identified. Conceptions checks NIH, ARC, NHMRC, and MRFF grants. It also checks NSF grants for people whose papers give a US address. **Stop** keeps completed work.

When a person's grant count ends in `+`, open **Details** to see whose funding was read in part. **Details** comes into view while the person's records stay open.

Grant sources read the chosen people side by side. If a source does not answer, the others keep reading. The results name the source and show which counts are unknown. Choose **Continue** to retry unfinished checks. If memory runs low, the partial result stays available and **Run again** starts a fresh read.

Choose **Consortium** to compare several themes across partners. Use **Add theme** for each theme and **Add institution** for each partner. Open a cell to inspect its evidence. An empty cell tells you how many records were searched. Check **Details** for unread records before comparing partners. When a researcher publishes under several names, the grant checks stay with that researcher. An incomplete check does not establish that the person has no grants.

Company evidence covers publications, patents, and awards. For a company not in the institution list, use **Add company** with the name as on its patents. Those patents stay separate. To see funded examples, choose a precedent funder and enter the scheme. Neither a patent nor a past award demonstrates a commitment to the proposed bid.

Name the result and choose **Save** to reopen it later without repeating the search. Unsaved results are kept in memory and disappear when Conceptions closes. Use **Capability report**, **Export CSV**, or **Export JSON** to share the evidence and coverage. In the saved HTML report, choose a linked count to see the records behind it. Select an ID to find that record in the file. These links work offline.

### Compare studies at two institutions

Under **Account**, open **Compare studies**. Enter the institutions and a topic of up to 500 characters. Choose **Papers** for affiliated studies or **Method used → Randomized design** for studies that report using that design. Choose **Compare studies**. When several institutions fit a name, each choice gives its country.

Choose **Show passages** to read the highlighted abstract sentences. Only reported use counts, so a protocol or reference to an earlier trial is insufficient. Use **Previous** and **Next** to move between them. **Details** says how many source records remain unread and what kinds of records each institution’s paper count leaves out. A partial comparison shows how many papers it read and leaves the full total unavailable. Choose **Save brief** for a copy. After a study comparison, ask **Chat** or **Intelligence** “Compare these studies.”

### Compare institutions against a mission

Check relevant publications in **Outputs** and choose **Actions → Compare institutions against a mission**. Include at least one OpenAlex publication. Enter an **Institution name** (or an OpenAlex institution ID) and choose **Find institution** for each institution you need.

To compare your institution with named peers across their OpenAlex publications, choose **Subject** beside your institution. The others are its peers. Expand **Selected evidence** and remove the entries until it says **None selected**. Conceptions then searches OpenAlex for each institution’s publications in the chosen years that have one of your phrases in the title or abstract. Each row shows how many there are and how many publications the institution has in those years. Its shares use only its own publications. Leave the entries in place to compare only those records.

Enter both years and the **Mission**. Add **Literal phrases (optional)**, one per line. If you leave them blank, the app looks for the entire mission as one phrase. Short phrases find more. A mission over 500 characters needs phrases when no records are selected. Choose **Compare institutions**. **Details** shows which records contributed. The result says how many records were searched. Choose **Save report** to keep a copy. **Open saved report** opens its `report.json` with the same figures and without searching again. **Save evidence JSON** is for use in other tools. A report made from recorded sources keeps its capture date when reopened.

**Together** lists works by two or more of the institutions together. Works that connect two of them only through a person with a post at both are listed apart, and so are works on which one counts under its parent organization. Each institution's row shows the share of its works with industry or international coauthors, and works with unknown affiliations are counted apart. If the institutions of some works could not be read, the works still count and the result says how many there are. **Stop** keeps what was read and says how much was not. Ask **Chat**, **Intelligence**, or a connected assistant to compare institutions against a mission and specify whether to use the selected records or the institutions’ publications for the years you name. Coauthorship, a patent, or a shared name does not show a partnership commitment.

When Chat compares institutions against a mission, the results come first. Scroll up to change the comparison.

### Find reviewers and check conflicts

Use **Actions → Suggest reviewers** for checked publications or grants. A publication's **More actions → Suggest reviewers** starts with that paper checked. You can also start from a researcher profile. To add papers, use **Search publications**, **Filter publications**, and **Select all shown**. Searching an ORCID iD there does not change the records checked on the page. If you use grants as candidate evidence, check grants from only one search in **Reviewer suggestions**. Enter one distinct topic phrase per line, with 1 to 8 words and up to 160 characters each. Choose **Suggest reviewers**.

What you add in the window stays when you close it and open it again, as long as the checked records are the same. If you check or uncheck records on the page, those additions stay and the window says that the chosen records have changed, so you can run **Suggest reviewers** again. A new search starts a new check. **Back** returns to the previous one.

Under **Optional conflict check**, choose people and enter **From year** and **Through year**. The check includes candidate records. To add evidence, choose **Additional conflict evidence** under **Use publications for** or **Use grants for**, then check the records. Choose **Suggest reviewers** again. If sources give two publication years for the same DOI, either can fall inside the selected range. The conflict link shows both years. Open **Details** for unresolved author names and source coverage.

In Chat or Intelligence, give the applicant’s full name or their identifier in the conversation. You can leave out a middle name or an accent. You can also choose them under **Optional conflict check** or check their identified row in **Researchers**. If more than one person matches the name, choose the right person from the list with their organizations. Without a named or chosen person, you still get the reviewer suggestions and the reply asks who to check. The reviewer window and assistant reply identify whose conflicts were checked, explain whose conflicts could not be checked, and name the applicants listed separately from the suggested reviewers.

**Conflict indicators found** shows a co-authored paper, a shared award, or the same person’s identifier in the selected records.

Reviewer suggestions use ORCID iDs on publications and NIH or UKRI person IDs on awards. If an identifier is missing, check **Select evidence**. Open **Details** for coverage and limitations. ARC awards give no usable person IDs. **Conflict coverage unknown** leaves the check unresolved. Use **Save** to reopen the selected records, topics, years, and answers in **Account → Saved results**.

<a id="maps"></a>

## Visualize

**Visualize** shows where research happens and how it connects, while **Analytics** gives you counts, rankings, and lists.

Choose a group above the picture, then a view below it. The world map opens first. When you return, you see the view you used last.

Under **About**, choose **Topic**, **University or department**, **Person**, or **Funder**, enter a name or phrase, and choose **Show**. A topic matches words in the title or abstract. For **Person**, and for **University or department** outside **Who works together**, Conceptions matches only records that identify your choice by ID. When several match, choose one or select **Cancel** to stay where you were. Choose **These results** to return to the view and filters you had before.

Under **What next**, choose **Open calls through Funders** (when **About** is on **These results**), **Who works together**, or **Report…** when available. The line stays hidden when it has nothing to offer.

- **Places**. **Where funding goes** shows the places that hold the grants, as **Map**, or as countries in **Chart** and **Table**. Ask for either in Chat, Intelligence, or a connected assistant, also for the grants you ticked. **Show all results** goes back to every grant. For papers the entry is **Where research is done**, and shows the places their authors work in.
- **Networks**. **Who works together** shows the people, departments, and organizations that share grants or papers. When no organization pairs appear, the view opens on **People** if there are pairs. Choose **Organizations** to see the empty level and the number of pairs in **People**. **Partners to consider** plots organizations active on a topic beside work already shared with your home organization and shows **Who could introduce you** (with **Who could introduce us** to check introductions in **Who works together**).
- **Funding flows**. **Who is funded** breaks grants down by funder, organization, topic, person, scheme, or year. **Funders and schemes** shows award sizes and durations by scheme. **Funders by topic** counts the grants of each funder that use each keyword. When the chart is wider than the window, the frame ends at a whole column, says how many keywords or search terms fit, and offers **Scroll left** and **Scroll right**.
- **Topics**. The **Topics** view groups grants or publications by subject and finds the ones nearest to your idea. **Strengths by field** compares one university's share of papers by field against peers across two equal complete periods. **Keywords** shows the key terms of your results and how they co-occur.
- **Outcomes**. **What came of it** follows grants to their papers, guidelines, trials, and patents. For a topic, it starts with grants that name the topic in the title or in the funder's program and counts center, core, and training grants separately. For a researcher confirmed by ORCID iD, choose the matched grants in this search or all confirmed grants across registers. **Return to these grants** (or **These results** under **About**) restores your search, ticks, and years. For a confirmed institution, **Outcomes** follows its matched grants in this search.

In **Visualize** and **Analytics**, the switch between **Map**, **Chart**, and **Table** stands at the top right of every view that has more than one of them, left of **Filters** and **Details**. Choose a display to change the picture in place. On Windows, the switch stays in place when the new display needs a different amount of scrolling. **Save** and **How the money is shared** stand to its left. **Save** keeps that place in every display, including the maps in **Where funding goes** and **Who works together**. **Classifications** stands at the right of the view tabs in **Visualize**, and directly left of **Save** in **Analytics**. With records ticked, it stands beside the selected count.

Ask “Which maps can I use?” in Chat, Intelligence, or a connected assistant to see the choices for your results without leaving the current tab. “Show me the maps” opens **Visualize**. “Open What came of it in Visualize” lets you choose between the checked grants and all grants on view before a lookup starts.

From any tab, ask to open a view on the filtered results or your checked records. Ask for **Keywords** to see terms, their counts, and pairs. Ask for **Topics** to see what the records are about and how they group together. The view stays open while the app counts or reads for the rest of the same request. If the app can carry out only part of a request, it does that part and says in one sentence what it cannot do. For example, it draws the pie in the currency of the grants when you also ask for euros.

If you checked both grants and papers, ask for the group you want. For example, “Show my checked papers in Topics.” Without a preference, **Topics** and **Keywords** show the larger group, or grants if the counts match. **Who works together** can show both groups with separate counts. Your other records stay checked.

You can ask about what is on screen without naming it. Choose a place, partner, theme, or link on a map, or open one grant or publication, and ask “Which grants are these?”, “Who hasn't this place worked with here?”, or “Who leads this grant?”. To ask about something else, name it or say “the ones I ticked”. This also works after you go to **Intelligence**.

Grant filters, funder chips, and checked records are shared with **Analytics**. The **Grant start year** slider narrows the map without changing the years in **Analytics**. When a search found grants and papers, choose **Grants** or **Papers** above the map. If neither grants nor papers have a place on the world map, **Visualize** opens **Topics** instead. In **Networks**, the view you chose stays open when you change the subject or read more papers. Before any search, choose **Start a search**, or **See an example** to draw a few saved grants. When a finished search leaves nothing to map, Visualize names sources that did not answer. Choose **Try again** to retry those sources.

On the world map, use the slider **Grant start year** to follow grants by their first recorded start year, or **Publication year** to follow papers. **Only** shows one year, **Through** includes earlier years, and **From** includes later ones. Choose **Play** to step through the years, **Pause** to inspect a year, or **All years** to bring back undated records too.

### Where does the funding go

See on a map where the money goes: the places and countries that hold the grants in your search.

Ask for a world map to show the full world even when all the records are local. In **Where funding goes** or **Where research is done**, choose **Flat**, then **Whole world**, before adding the map by hand. Maps without a requested frame can fit the places shown.

On a short window, the map can shrink to leave room for the search controls and any recorded-source notice. Scroll below the map for more details when space is limited.

1. Open **Visualize**. **Where funding goes** opens with a **Globe** view. Switch to **Flat** to see the whole world at once, drag or use **+**, **−**, and **Whole world** to move, and use **Turn** to rotate or pause the globe.
2. Each circle is a place where organizations hold grants. A larger circle means more distinct grants held there. The largest places are named beside their circles. Zoom in to name more. Choose a source chip (such as **CORDIS**, **NSF**, **UKRI**, **NIH**, or **ARC**) or open **Filters** to narrow the map. The map counts the places again when you switch a source off.
3. Choose a circle or a row in **Places by grants held** to list the holding organizations and grants. Each grant names the organization that holds it and its lead investigator. Open **Details**, then **with only a country** under **Not in circles**, for the grants whose holder has a country and no city. **Details** explains how these grants are counted and where organization names come from. An organization without a certain registry match stands under the name its source gives. A national funder's grant that gives no country is matched abroad only by a full name that says where it is and that no other organization has, such as University of Cambridge. Grants that name an organization there only as a partner are under **partner only** in **Details**. Open a grant to read its details, then go back to return to the same place.
4. Select a country on the map or open the **countries** toggle above the list to focus on one country, then choose **All countries** to return. In a country, choose **All … grants, held there or not** for one list and one file, or **partner only** in **Details** for grants held elsewhere. Whole-grant totals are not added up as money reaching the country. Where a source states each organization’s own share, such as CORDIS, the sum of those shares is shown. Choose **Chart** for country bars or **Table** for the figures. Both use the same locations as **Map** and keep **Funded organization (awardee, lead or coordinator)** separate from **Partner organizations**. The country pie names how many grants have no known holder country.
5. Choose **Save** for **Picture (PNG)**, **Picture (SVG)**, or **Table (CSV)** of the map on view. A saved globe says how many grants and places are on the other side. Choose **Copy caption** for the same words as text. On a narrow map, including beside **Chat**, open **Save → Copy caption**. All exports include the ROR, GeoNames, and Natural Earth credits. With a keyboard, **Skip to the list** goes past the funder and map buttons.

The headline shows how many distinct grants are held at mapped places out of the total. **Details** counts the others under **Not in circles** (**with no place**, **partner only**, or **with only a country**), where each opens its list, and gives each reason under **Not on the map**. A grant listed once a year counts once. **Details** also names sources that have not finished, were stopped, or hit a record limit.

Ask **Chat**, **Intelligence**, or a connected assistant:
- "Where are the grants I checked held?"
- "Show only French grants on the map as a flat map."
- "Which grants are held in London?"

*Method:* A CORDIS organization's listed ROR name takes precedence over a website. Legal forms and place qualifiers can differ when the rest of the name agrees. A company website also needs its listed name or a verified equivalent. Separate legal entities keep their CORDIS names and IDs. A resolvable grant town takes precedence over the registered city.

### Partners to consider

Open **Visualize → Networks → Partners to consider**. Enter your home organization or a person, or choose a subject under **About**. Leave **Topic** blank to use these results, or enter a topic to run a whole-topic OpenAlex reading (and optionally grants alongside your search). Set years to narrow the reading. If several organizations or people share a name, choose one by place or ID. Choose **Change** to adjust the subject, or **Cancel** to keep the current view.

For a topic reading, OpenAlex groups matching papers across all cursors by organization ID (excluding datasets, software, corrections, peer reviews, and other non-paper records), then reads the home organization's own topic papers in full to verify shared papers by distinct authors on each side (a single author with dual affiliation does not count as shared; papers with more than 100 authors stand apart). Totals order once grouping finishes; **Shared papers** says **Not read** until home verification completes. If the home organization has more than 10,000 papers on the topic, totals stay ordered and **Narrow years** lets you narrow the range. Other publication sources that cannot group whole topics (such as PubMed and Europe PMC) are excluded from grouped paper totals. If OpenAlex refuses or is stopped before grouping finishes, no partial ranking is shown and **Try again** retries.

The opening sentence starts with the group it ranks, such as organizations with no shared work found, and names the most active one in the current view (updating when filters narrow the organizations shown) and states when reading is incomplete or when papers with more than 100 authors are counted separately. **Details** shows the OpenAlex filter, organization totals, home papers verified, grants read or set aside, registry sources, limits (including OpenAlex's 100-author truncation on large-team papers), and unfinished sources. It counts additional links outside the OpenAlex groups, including those **Who works together** finds in affiliation text. Paper counts are **Not grouped** for organizations found only in grants. Topic grant totals exclude awards whose research purpose is unconfirmed. If you stop while the home papers are being read, you can still save the topic totals with the number of home papers read and the shared-paper check marked incomplete.

Choose **Grants** or **Papers** in **Chart**. Read activity across and shared work up. **Save → Report…** uses the same choice for the chart and the counts beside it. Where dots with the same counts overlap in the report, a number beside them tells you how many organizations they represent. On large topic readings, the chart plots organizations above a data-derived paper floor and states (both below the chart and in the saved report figure note) how many organizations are plotted out of the total and how many smaller organizations remain in the table, with a button to open all of them in **Table**. Select a point or a name in the table; hover or focus a cut name to read it in full. A numbered point groups overlapping organizations and opens the full list at that point so you can pick any of them. **Map** places organizations with known locations. **Table** shows both kinds of work. Select a heading to sort.

Open **Filters** for **Country** (including **Country not stated** for unresolved organizations), **Where**, **Region**, **Organization type**, and (once shared work is read) **Work together**. Countries and places come from OpenAlex and the local ROR place list; **Details** states how many organizations were resolved and which registries supplied organization types. Same-name organizations show their country or ID. An organization without a certain registry match stays under its source name.

Open a partner to load the OpenAlex papers behind its count on demand using the identical filter, and inspect its shared work, grants, and people. Choose **Who could introduce us** or **Check for shared papers** beside the partner when they are there, or **Who works together** beside the partner or an identified person. **Back** returns with your filters and checked records intact. Under **Who could introduce you**, open a mutual partner to inspect each side's records. **No shared work found in the records read** applies only to the stated query and years. Check **Details** for unfinished sources and papers with more than 100 authors. Ask **Chat**, **Intelligence**, or a connected assistant about an open **Partners to consider** view (even without a search open), or ask in words for a report on possible partners for an organization and topic.

When asking for the next page of partners in Chat, Intelligence, or a connected assistant, you can request English or Spanish and keep your current topic and filters.

### Who works together

Choose **These results** to keep the records on screen. Repeating the search topic keeps them too. A new topic narrows the network. The network and reply show how many records remain out of the original total. Clear the topic or choose **These results** to restore the list.

1. Open **Visualize → Networks → Who works together**. Under **About**, choose **These results**, **Topic**, **Person**, or **University or department**. Enter a name or ID (a person's name, OpenAlex author ID, ORCID iD, or a university ROR) and choose **Show**. Give a department with its university, and an optional topic in **Any topic**. Use **Network topic** to narrow a named start, and choose among matching names when offered. With no search open, **Show** starts one. With a search open, it uses those results and offers to read the start's own papers when needed.
2. Under **Level**, choose **Organizations**, **Departments**, or **People** from any start. For example, start with a department to list people. Choose grants, papers, or both. The heading says which, and **Map**, **Chart**, and **Table** agree. Use **Filters** to narrow grants. Chips show each limit. **Clear all** restores the list. With **Universities only** on, **Details** counts other partners left out. **Exactly two organizations** keeps records naming just two. Partners without locations stay listed. Country or town distinguishes namesakes.
3. The map draws each organization once, in the town ROR lists, or the first of several, and departments and people at their town. It sets partners from that subject's own town around it. With a subject chosen under **About**, it draws every partner with a place. Without one it draws the first 200 pairs, more as you choose **Show more links**, and **Details** says so. Select **Grants** or **Papers** to sort all links, beyond the first page too, and again to reverse. Select a row or line to see its grants and papers. Line widths reflect how many are shared. Use **Globe**, **Flat**, zoom, or **Fit partners** to change the view. **Save** exports an image or a table.
   Press **Enter** on a row to read its records and **Escape** to return to it. A paper shows its title, date, type, and a link to its source. If the source gives no title, it reads **Title not given** beside its ID.
4. For **People**, **Map** opens on **Network**. It says how many people it draws when the picture shows a subset. **World** groups people by their recorded towns and says how many are in **Network** where a town includes additional people. Grants alone give no person location. A selected person and their linked grants and papers stay open when you switch pictures. Select a town to see its links. Choose **Show all** to clear a person or town selection, then **Table** and **Show more links** to see every link in the results. The table export includes every link. **Start here** makes the selected person the start.
5. Choose **Break down by** for topic, ANZSRC FoR by edition, OECD FORD, SDG, funder, year, or country. Its groups stand above the partners, with totals with and without a group. Choose a group to see its partners, and **Show all groups** to go back.
6. If the results hold no papers of the subject you chose under **About**, choose **Read the papers of** it. The app reads them all beside your search, redrawing as they arrive. Its publication years apply. **Stop** keeps the papers read, and **Read the rest** goes on from there. **Back to my results** returns to the search.
7. **Details** says when links tie for the most grants or papers. It lists relationships stated by ROR apart from collaborations. Choose a partner link to compare the last three complete years with the three before. Papers with more than 100 authors are listed separately. A report counts only the records behind its links. It and the saved files say how many were left out, and why. For papers, each source has its own read and unread counts because totals can overlap. The report names sources that did not answer. Datasets and corrections are not counted as papers. Choose **Include large teams** to add their links.

**Stop** restores the last picture and settings. Choose **Try again** in the notice to repeat the request. **Papers not read** names a failed paper source. Retry it while keeping the grants.

A paper needs different authors on each side. Yearly records of one project count as one grant. Open a pair to see the records behind the count. An organization the registry does not list stands under the organization its address names. A footnote number and a place on the line are left off; a number in the name and both parts of a legal name stay. Generic words, and a shared bare name with no country or town, are not partners. **Details** counts them with addresses that name no organization. A hospital missing its ’s is that hospital in the stated country and town. A center is part of the university only when the registry or the address says so. An address naming no organization the app can read can leave a link out. **Details** counts and opens those papers. A zero count or an absent link describes the records read. ARC lists one administrator at a time. A transfer is not a partnership. The empty map and **Details** count transfers and say whether papers were read when known. In a report table, a dash means that no record of that kind was read; in the window, that column is left out. **Details** groups what was read, who could not be joined, and what is missing. A saved search or a link asks the same question again.

A person is one source person ID or one ORCID iD. An author and an investigator are joined only by an ORCID iD. **Name only** marks a name without an ID. It stays on its own record and is never joined to a similar name. A grant can link co-investigators by their NIH or UKRI IDs or their ORCID iDs. A count of 0 means the grants read show no link for that pair. Two people share a grant when one of its records names both. The heads of separate parts of one NIH program, each named alone, are not linked.

Ask **Chat**, **Intelligence**, or a connected assistant, “Which organizations share behavioral economics papers with Monash University?” Open a link for its records or ask, “Show me the papers where you could not read a department.”

Ask “Who funds these collaborations? Break them down by funder.” The reply lists funders first, with their link and grant counts. Ask for more, or open a link to check its records.

### Find our partners

To list partners, use [Who works together](#who-works-together). After any grant or paper search, open **Visualize → Networks → Partners to consider**, choose a start, and select a partner, then choose **Who could introduce us** or **Check for shared papers** beside that partner when they are there, or **Who works together** beside the partner or an identified person. You can also open **Who works together** from the profile of an institution, an author, or a researcher. It draws the partners of that start. To start from another, choose **An institution** or **A researcher**, enter a name, and choose **Show partners**. An organization whose only ID comes from CORDIS can start a map from its name on the grants. If the name fits several entries, choose the one you mean or cancel to keep the previous map. Choose a partner to see the grants and papers you share. People with a post at both organizations, and grants that moved from one to the other, are listed apart and do not count as partnerships. **All results** takes you back.

Choose **Who could introduce us** to see organizations linked to you through a partner. Open a suggestion to check the records on each side. For example, Aalborg and a university in Odense may each have worked with a university in Trondheim. The two sets of grants show how you might approach the team in Odense.

Changing the years or funders rebuilds the partner list from all the search records. A direct partner in one year can be a possible introduction in another.

**Check for shared papers** asks OpenAlex about the two institutions. It counts each paper naming both institutions once and leaves datasets and other outputs out of the total. A paper by one author with posts at both institutions is counted separately. The CSV counts the shared papers listed and gives their IDs. Ask “What did the paper check find?” to read the earlier answer without another lookup. If the check stops or a source fails, use **Try again**. A result with no shared paper applies to the records and years checked.

Ask “Who works with our university in Denmark?” or “Which projects connect us through this partner?” You can ask the same questions in Chat, Intelligence, or a connected assistant.

In **Who works together**, the map and list name department, organization, and country. Addresses are read for departments, schools, faculties, institutes, centers, laboratories, and clinics, using the institutions the source assigns. The department is the partner when a division sits inside it. Departments after a university at the start of the address belong there. An institute beside a university is part of it only when ROR lists it as one. A unit that could belong to either of two institutions stays unnamed. A clear title with no matched institution stays in the paper evidence, with the organization as written. In **Details**, **Department read on 39 of 50 papers** opens the papers where none was read, with each title, year, link, and address. *Dept. of Economics* and *Department of Economics* are one row, as are *Monash Business School* and *Business School* at Monash. Two different names stay two rows. **Department not read** means none was identified, and the count includes only what was read. Most misses are addresses in another language or that name several organizations. Starting from a department, **Details** counts the papers left out. Grants name organizations, not departments.

### See who is funded

To follow who holds the grants, open **Visualize → Who is funded**. Before a search, choose a subject under **About** and select **Show**. With results open, **Start from** lists the columns. For a university enter its full name or ROR ID and choose the right place if several match. Before a search, **Cancel** closes those choices and puts focus back on the name you typed. Each source is read by its own entries for that university, and **Details** names any source that cannot be. An Australian university, medical research institute, or hospital also includes the NHMRC and MRFF grants it administers. The lists kept on this computer are read whole, and **Details** says when. A grant that names the institution only as a partner waits on **Add grants as partner only**. Amounts stay in the kind each list states. A university outside Australia is not read from these lists. **Stop** keeps what was read, says how many of how many that is, and offers **Read the rest**. After another search the picture holds the university’s grants in that search. **All grants of** the university reads the rest. A saved search or copied link reads the university again. You can also choose **Break down its funding** on its page or ask “Who funds Monash University, on which topics, and who holds the grants?” in Chat, Intelligence, or a connected assistant.

For a percentage, say whether you mean all grants or the filtered list. If the wording changes the total, the answer needs a second reading. One page shows only part of a longer list.

Under **About**, **Funder** shows that funder’s own grants alone, among those a search for its name finds. The start years and **Results per source** you have set hold for each start. A joint grant is in, and **Details** names the others that paid for it. If the name needs confirmation, choose a funder from the list in **About**. The choice uses the grants the search already found. NIH and UKRI include their institutes and councils. **Topic** shows the words you typed first. Choose official fields when you want them.

You can ask from the start screen. For a funding breakdown, name the institution, funder, topic, or person. For a list of awards, ask to search for grants on the topic. In **Find funding**, if every source fails, the number of unavailable sources appears beside **Try again**.

Ask “Who funds the University of Melbourne, on which topics and through which grant schemes?” Chat, Intelligence, or a connected assistant opens that university with funders, topics, and schemes, and says what was not read. “What does the ARC fund at Monash?” opens the ARC, and “Who gets NHMRC money for stroke?” opens the NHMRC. The same question can start from a funder, a topic, or a person when the view has that start.

Taller bars and wider bands mean more grants. Point at a name to light its paths. The last row opens the full column. Labels update after you move the pointer away. CORDIS grants appear under each organization they name because they give no people.

The picture counts grants the university holds and grants listing an investigator there. **Add 3 grants as partner only** names the count and adds those naming it only as a partner. **Leave out 3 grants as partner only** takes them out. The picture also counts the university’s business R&D and other non-research awards, which the other views leave out. **Show papers** counts papers separately by author affiliation and reads them all, or the last five years first when there are more than 2,000. The picture grows as papers arrive. **Stop** keeps the papers read, and **Read more** goes on. **Show grants** returns to the awards.

Choose a row to narrow the other columns. Drag a heading, use its menu, or press Alt or Ctrl with a left or right arrow to move it. Try **Funders**, **Schemes**, **Years**. Use **Add a column** for a fourth, or **Show instead** in a heading’s menu to replace it. Use the arrow keys to move through the choices and Enter, Space, or a click to confirm.

Each grant counts once overall and once under each matching row. **Years** uses the start year a record states. **Topics** uses the words you typed, fields or goals from Classifications, or the main themes once **Topics** has found them. Field and theme shares use records with a known field or theme. Under ANZSRC FoR 2020, grants whose 2008 field spans several 2020 divisions stay on their own row outside 2020 division shares. Goal shares use all records read for goals. Choose a person for the awards that list their identifier. A hollow mark is a name whose identity is not confirmed. Choose it to see the awards that list that name and award organization. Amounts belong to grants. **Details**, captions, exports, and answers carry the same breakdown and say which grants were left out. To repeat a picture narrowed under **About**, see [Make a finished request into a workflow](#make-a-finished-request-into-a-workflow).

For a university’s papers, check how many have no topic and how many appear under several topics. In the **Topics** column, choose **SDGs** under **Topic scheme**. Open **No goal stated** for records checked without a goal and **Not read** for records whose goals could not be checked. The chart, table, answer, report, and CSV show the same counts.

In **Table**, choose the rows and **Split by** another column. **Save** gives **Table (CSV)**. For each investigator, the table, report, and CSV show the earliest and latest grant start years. If the start date is missing, the figures use the funding commencement year. Only NHMRC grants without either use the announcement year. In **Chart** it also gives **Picture (PNG)** and **Picture (SVG)**. The search itself is saved in **Grants**.


### Funders and schemes

To see which funder and scheme pays for work like yours, how much they usually give, how long awards run, and whether calls are open, open **Visualize → Funders and schemes** (under **Funding flows**).

When asking about the grants already on screen, add a different topic only if you want to narrow the awards. The summary gives the number of grant records kept and the number available before the topic.

With grant results already open, the view summarizes those grants immediately. Use **About** in Visualize to narrow or switch to a confirmed university, person, topic, or funder without losing your search or checked selection, and choose **These results** to return at once. **Funder** accepts known full names and abbreviations, such as National Science Foundation and NSF. Use **Filters** to narrow by year or source. If a name matches several people, organizations, or funders, Conceptions lists them for you to choose rather than guessing. If you stop a topic search started here, choose **Try again** to read the same topic. A view you stopped stays stopped until then, and a summary drawn before stays on screen. If the summary cannot be made, check the reason above the view.

When every source finishes reading, each funder stands as a group ordered by most grants first, with one row per scheme beneath it (most grants first, with grants without a scheme under **Scheme not stated**). A grant naming several funding programs counts under each, and schemes that share a source code appear together. Without a code, names match apart from capitals and spaces. Open an award to see its programs and source evidence. When a search stops early or a source does not finish, rows are ordered alphabetically with no ranking or leader claim. Choosing a funder name or grant count opens the funder’s whole set of grants; choosing a scheme name, grant count, or chart row opens that scheme’s grants with their dates, its durations, and the kinds of organizations that hold those awards (from the installed ROR list).

Scheme totals in the view and report count only named schemes. The line below the chart says when it includes grants without a stated scheme. **Details** counts the funders with grants under **Scheme not stated** and the named schemes missing an amount in the chosen currency and kind.

Amounts stay separate by currency and kind of amount (for example, current funding apart from announced funding, and annual figures apart from project totals) and are never added or converted. The chart beside the table plots one currency and kind at a time: schemes with five or more stated amounts show the middle half (25th to 75th percentile) as a band with the median marked; schemes with fewer than five stated amounts show the individual amounts instead of a median band. Unread or unstated figures appear as **Not stated** or **Not read**, never as zero. A joint grant belongs to every funder it names, and the summary sentence states how many joint grants are included. The chart note explains when the same grant appears under several schemes, several funders, or both. The total counts each grant once.

Choose **Open calls from this funder** to search by funder and topic in **Find funding**. When you select a scheme, Find funding checks the program named in each call or the round name in the ARC calendar. It keeps calls with no stated scheme and tells you which sources could not be checked. **Scheme not stated** searches without a scheme filter. Go back to see the selected grants. Past awards cannot tell you whether a call is open or you are eligible.

Use **Save** to download the chart as PNG or SVG, export the table as CSV, or add the figure to a Word, web page, or (in the desktop app) PDF report. The CSV starts with the search, its sources, the filters, the award start years, and anything a source left unread, and says when a grant stands in several rows. Select a scheme to include just its grants. To repeat a report you requested from a grant search, choose **Make this a workflow**. The picture keeps the scheme and currency and uses the grants from the new search. A workflow cannot yet repeat a **Funders and schemes** picture narrowed to a confirmed person or institution in **About**. Choose **These results** before asking for the report to use the whole search. You can ask the same questions in Chat, Intelligence, or a connected assistant. For example, ask “Which funders and schemes pay for mangrove research, and what is the typical award size?”

### Where research is done

See where the papers in your search were written: where their authors work.

1. Search for publications and open **Visualize**. **Where research is done** opens on the same map. If the search also found grants, choose **Papers** above the map. Each side keeps its own place, years, and sources.
2. Each circle is a place where authors work. A larger circle means more distinct papers. A paper with authors in three places counts once in each of them and once in the headline. A preprint and its article count as one paper. Datasets, corrections, and peer reviews are not counted as papers, and **Details** says how many were set aside.
3. Choose a circle or a row in **Places by papers** to list the organizations and the papers behind each. Open a paper to read its record. Closing it returns you to the same place.
4. Choose a source, such as **OpenAlex** or **Europe PMC**, to take its papers off the map or put them back. Years are publication years.
5. **Who works together** joins places that share papers. A line needs two authors, so one author with two affiliations is not a collaboration.

The map counts the papers loaded in the window and says how many more the search found. Choose **Read the rest** beside the count to add the remaining pages. The map keeps your place, years, and sources. **Stop** keeps the papers already read. Choose **Read the rest** again to continue. **Details** and saved files say when a source did not finish. An organization stands in the town that the affiliation on the paper names, so a laboratory of a national body appears where it works. When the affiliation names no town, the organization stands in its registered city. OpenAlex names the institutions of most papers. For the others, the map reads the organizations out of the affiliation text. It never guesses from a similar name, and initials alone place nothing. Papers with no place are counted apart, with the reasons under **Details**.

### Where does my idea sit

Compare a draft abstract or a sentence against the grants or papers in your results. The picture places texts relative to the average for this set. Closeness labels use fixed points on the model’s scale.

1. Open **Visualize → Topics**. The picture is drawn from titles and abstracts right away. To find the records nearest to your idea, the on-device model has to read them. If it is not installed, choose **Download** (about 1.2 GB). **Stop** keeps the picture and everything read so far, and **Read the rest** finishes later.
2. Paste an abstract or describe your idea in **Where does your idea sit?** (or choose **Use the open grant plan** when a grant plan is open), then choose **Find the nearest**. You can write your idea while records are still arriving. It is placed when they have arrived and been read. If grant labels are still being read, your idea goes next after the current batch. Label reading then continues.
3. The idea appears as a pin on **Map**, and **Nearest** lists the closest records on view first with shared wording, the main words of your text they do not mention, and a closeness label (`very close`, `close`, `related`, or `not close`). Change the text and choose **Compare with the first** to place **Idea A** and **Idea B** side by side and see which records enter or leave the list. Choose **Keep only this one** to drop the other pin, or **Clear** to start over.
4. Filtering grants updates the nearest list and counts without moving the dots or theme labels. Switching between **Grants** and **Publications** clears the pins. Choose **Find the nearest** again to place your idea.
5. Choose **Compare the nearest 3**, or tick records and choose **Compare the N ticked here**, to see them side by side without changing your other ticks. Choose **Select these N** to tick the listed records without losing earlier checks, then open **Compare** or **Intelligence**. Choose **Save** for **Picture (PNG)**, **Picture (SVG)**, or the list of grants or papers as **CSV**.

**Nearest** compares your idea with the titles and abstracts themselves, not with their places in the picture, so the list stays valid even when there are too few records for a picture. When a pin has no related record on view, it says `not close` rather than placing a pin away from the set. **Details** lists any records that could not be read and why.

Ask **Chat**, **Intelligence**, or a connected assistant:
- "Place these papers in a topic landscape."
- "Which three grants are nearest to the idea I just placed?"
- "Where does this abstract sit, and what are the three nearest grants?" Paste the abstract in your message; the AI service you chose receives it. **Topics** opens with the pin and **Nearest** list.
- "Compare this revised idea with the first one."

*Method:* Readings run on your computer with the on-device model. **Topics** can reuse text already read for goals and fields while the app saves new grant labels. Text longer than 2,000 characters is shortened. Nearest records are ranked after subtracting the set average, and closeness labels use fixed points on the model's scale.

When several awards belong to one project, the nearest list gives the project one place and lists the other awards beside it. Ask for the ten nearest projects in Chat, Intelligence, or a connected assistant to get the same order. Each award still counts in the grant totals.

### What are the themes

Group a search into themes, spot small specialized clusters, and compare themes across years, funders, institutions, and countries.

1. Open **Visualize → Topics**. With at least 24 different texts, **Map** shows each record as a dot colored by its main theme, with labels taken from the records' own words. **Details** says whether the picture is based on titles and abstracts or on the on-device model. Once the model has read the records, its picture replaces the first one. If you have already started using the first, choose **Show model picture** when you are ready.
2. Use **−** and **+** beside the theme count to ask for fewer broader themes or more finer themes. Choose a theme on the picture or in **What these grants are about** (or **What these papers are about**) to list its records. Open **small themes** to see tight clusters of 2 to 12 records. The line above them says how many grants or publications they hold. Open **Outside the themes** for records not close enough to one theme.
3. Switch to **Table**, then choose **Year**, **Funder**, **Institution**, or **Country**. Use **Show** to switch between **Grants** or **Publications** and amounts for one currency and meaning at a time. **Details** says what the sums hold and leave out. Choose **Show these N** there to list the grants left out. Select any cell to open the exact records behind it.
4. Choose **Save** for **Picture (PNG)**, **Picture (SVG)**, **Table (CSV)** of the current counts, **Small themes (CSV)**, or the full list of records as **CSV**.

The first term in a theme name favors a subject that at least half the group mentions more often than other records do. Phrases and words in titles get extra weight. Topics skips grant administration terms, identifiers, function words, and repeated forms of the same word. A name can have fewer than three terms. If none remains, the theme has a number. Web addresses never name a theme, and short forms such as MRI keep their capitals.

The starting number of themes follows how widely the records spread over different subjects. **−** and **+** divide the same records again, and the dots stay where they are. **Details** lists records in other languages that need the model before they can be compared.

In **Table → Year**, compare the last three complete calendar years with the three before them. Choose either count to open its records. A theme can have more grants and still have a smaller share of the total. If a period has no dated records, the change in share is unavailable. The current year and later years are marked not complete and stay outside this comparison.

Themes are listed with the most records on view first, here and in assistant replies. A record can belong to more than one theme and is counted once under its main theme in the picture total. An institution or funder row counts every record that names it, and a country row counts the holder places used in **Where funding goes**, so rows can add up to more than the total. Institutions use one matched organization name, and the saved list of grants states whether its year is a start, commencement, or announcement year. Small themes can overlap larger ones, and grants with different currencies or meanings are never added.

Ask **Chat**, **Intelligence**, or a connected assistant:
- "What are the main themes in these grants?"
- "Which themes grew as a share of this portfolio? Show the grants in the earlier period."
- "Show the themes by year, then open the records for 2023 in the largest theme."
- "Show fewer themes and list the small themes."

*Method:* Records are compared by the words in their titles and abstracts, and by the model's readings once they are made. Themes are groups of records that sit near one another in that comparison. Axes and distances between far themes have no meaning; **Details** reports the share of each record's ten nearest neighbors kept near it.

### Which words belong in my search

Choose keywords for your search: see the key terms of your results, which of them co-occur, and the records behind each.

With fewer than 24 different texts, **Topics** lists the records and **Keywords** shows a table. Choose a term to see which records use it. Expand the pairs beside a term to open records using both terms. **Details** explains when a picture is available. In the **Keywords** picture, a term whose name would cover another dot is named when you zoom in. The terms and themes come from titles and abstracts, so they appear without the on-device model. **Details** and the downloads count what the model read apart from them, because only the nearest list needs it.

1. Open **Visualize → Keywords**. The map is drawn from titles and abstracts when there are at least 24 different texts.
2. Lines join terms that co-occur in the same records more often than chance. Switch **Color terms by** between **Theme** and **Average year** to see which terms cluster by topic and which appear earlier or later.
3. Choose a term on the map or under **Keywords in these grants** (or **papers**) to highlight its connections and list every record on view that uses it. Choose **Show all** to reset the zoom.
4. Under **Co-occurs with**, choose a second term to see just the records that use both. Choose the first term above the list to go back.
5. Choose **Save** for **Picture (PNG)**, **Picture (SVG)**, **Keywords (CSV)**, **Keyword pairs (CSV)**, or the list of records as **CSV**.

On the map, a term, one word or two neighboring words, must appear in at least two records on view. Singular and plural are counted together. British and American spellings are counted together too. The form most grants use is shown, counting each grant even when several share one point. Abbreviations written mainly in capitals count separately, so **AIDS** counts only grants that write **AIDS**. A hyphenated word also counts for each of its parts, so **soil-water** mentions water. A word that mostly appears inside one longer term is listed as that term. **Show 40 more** reaches every term with its **Co-occurs with** links, and **Keywords (CSV)** saves them all. Everyday words, common summary words, and halves of fixed phrases such as “per cent” are left out so the subject’s own terms stand out. Filters narrow both the map and the records behind every term.

Ask **Chat**, **Intelligence**, or a connected assistant:
- "Which words appear together most often in these grants?"
- "Which records use both of these linked terms?"
- "Color the keywords by average year."
- "List the records that use the word 'nanoplastics'."

*Method:* Single words and neighboring pairs used by at least two records on view are counted and linked when they co-occur more often than chance.

### Strengths by field

To compare a university’s relative mix of fields against peers, open **Visualize → Topics → Strengths by field**. **About** stays in the view bar as in the other Visualize views (showing the university without **These results**), and the form below lets you enter the **Home university**, add peers with **Add peer** (names or ROR IDs), choose an even number of complete years, and select **Compare fields**. After a comparison loads, **About** and the table’s column heads name the universities, and **Change** opens the form again to edit them and the years.

Open a paper count to see the works behind that mark. You can ask about the mark while it is reading. The answer gives the institution, field, and years, how many papers have been read, and links to the papers the app has found. You can also ask about the visible **Topics** picture while the on-device model continues reading it.

Each mark shows the field’s share of all papers counted for that university (bars scale to the largest share in the table) and its paper count. **Share change (pp)** and **Difference (pp)** are in percentage points; fields with fewer than 20 recent papers appear last. Select **Read citation measures and people** to read confirmed OpenAlex author IDs, field-weighted citation impact, and top-10% shares on demand, with **Stop reading** and **Continue reading measures** keeping partial progress. Open any share mark to inspect the earlier period, subfields, papers, confirmed author IDs (separate from authorships and entries without an ID), and citation benchmarks.

When local NHMRC and MRFF lists are installed for Australian universities, separate **NHMRC grants by field** and **MRFF grants by field** tables lead with an **All NHMRC grants** or **All MRFF grants** total row (counting every in-period grant once, including grants without a stated field), followed by administering-institution **Grants** and **Amount (AUD)** by normalized ANZSRC field (never merged with OpenAlex or ARC). Open any funding count or amount to list its grants and open a grant’s details (including both announced and current amounts with extension notes on NHMRC extensions). A grant naming several fields stands in each with its whole amount so field rows do not add up to the all-grant total, grants with unparsed wording stay under their published text, and an empty registry (`0` grants read) stays distinct from an unread registry. **Details** explains coverage, extensions, unclassified counts, multi-field totals, and period date bases (project start year vs award announcement year). **Full table in Compare institutions** and **Edit in Compare** keep the ordered group, pending choices, years, country, scope, and measures intact, reusing held results without re-reading unchanged groups. **Save → Report…** adds the comparison to a report.

With the comparison open, ask Chat, Intelligence, or a connected assistant “What does this comparison show?” Open a paper mark and ask “Which papers are these?” to use that university, field, and period. Your search and ticks stay where they were.

In a saved report, **Data and method** gives the date the Australian health lists were read, the date of the MRFF list when available, and whether the last update could be completed.

Use **Stop** to keep finished periods. If OpenAlex's daily allowance runs out, finished periods stay, institution names come from the local registry rather than raw ROR addresses, empty table headers are hidden, and the notice offers **Add your own free OpenAlex key in Sources and APIs** alongside **Try again** to continue with the missing periods.

### Who funds which topic

Open **Visualize → Funders by topic**. Each cell counts the grants of one funder that use a keyword. Singular and plural forms, and British and American spellings, count as one keyword here and in **Keywords**, labeled in the form most grants use. Choose a cell to open just those grants in **Grants**. The colors run from the smallest to the largest count on screen, so a color can stand for other counts after you filter. The key gives the range of each. A project may have several yearly records. **Group by parent** combines related funders, with **Stop** as in **Funders**; a saved picture then counts records left unchecked. Under **Save**, choose **Picture (PNG)**, **Picture (SVG)**, or **Table (CSV)**.

A word can have one total here and another in **Keywords**. This view checks every yearly record of a project. **Keywords** also indexes parts of hyphenated words and reads every year only for NIH.

Ask “Who funds a topic?” or “Who funds each of my search terms?” to open the grid. Ask for a funder and a topic to open the grants behind a cell. “What does the grid leave out?” lists hidden funders and terms with no matches. If several funders share a name, choose the exact label shown on the grid.

### What did these grants lead to

With grant results open, choose **Visualize → Outcomes → What came of it**. To narrow the grants first, choose **Topic** or **University or department** under **About**, enter the topic or name, and choose **Show**. If several institutions match, choose the one you mean or choose **Cancel**. For a topic, choose the button for the grants shown. For an institution, choose **What came of [name]’s grants in this search**. The grant must list the institution as the holder or as an investigator’s affiliation. If the institution appears only as a partner, **Outcomes** shows just the number of partner grants active in the chosen years. A work site alone does not count as a partnership. **Funding flows → Who is funded** shows the grants that name it. If no matching grant was active in the years shown, choose **Change years** and then **Read these years**. Choose **These results** to return to the previous scope.

For the whole view or checked grants, choose the button for all grants shown or for the selected grants. Open **Details** to see what was not read. A zero means all sources that could add to that count were read. An answer in Chat names each lookup that is **Still reading** and keeps its figures while the view reads on. **Not read** names a lookup that ended without reading. Choose **Continue** after stopping or **Try again** if a source failed. See [What came of this grant](#what-came-of-this-grant) for how to read the result.

For all map, landscape, and grant-outcome requests, use grants or papers separately (and grants only for **What came of this grant**). If a selection is empty, select records or ask for the filtered results. Ask for the next page to continue the same list. In **Topics**, changing the filter or either idea can change the order, and **Continue** can bring a newly read record to the top. When the list changes, the assistant says so and starts again at the first result. If the records expire, reopen the search and choose them again.

A paper shared by two grants counts once, and yearly records of one project count as one grant. Papers that no guideline or trial was found to name are counted apart from papers not fully looked up. **Details** lists each source read, what was not looked up, and any kind no source can link.

*Method:* Links appear only when a public source states them, saying what the source records (`lists`, `cites`, `names`, or `reports`) and date read.

### Follow a researcher’s grants

To **Follow a researcher’s grants**, open **Researchers**, enter an ORCID iD, and choose **Open profile**, then **What came of it**; or confirm the person by ORCID iD under **Visualize → About** and choose **All confirmed grants of [Name]** in **Outcomes**, **Funding flows**, or **Networks**. Widening stays in the group you are viewing, and the five top groups in **Visualize** switch between **Networks**, **Funding flows**, and **Outcomes** for that person with no second navigation row. The heading leads with the finding and years (for example, how many papers link to the researcher’s confirmed grants), while the subject line states the real grant-ID overlap (annual rows collapsed once) with **Change years** and **Return to these grants**. An unread grant register or excluded name-only grant appears in **Details**; when a register did not finish, paths and pairs stay in neutral name order with no leader claimed. When every register is read and none match, the view states that no confirmed grants were found.

- **Funding flows** and **Networks** open with paths and co-investigator pairs expanded so you see the researcher’s role on each grant at once. Amounts belong to the awards. A grant can qualify through a checked name and affiliation yet lack the identifier that **Networks** needs. **Details** holds the ORCID iD, read dates, recorded-source notice, grant register coverage, excluded name-only grants, confirmed roles, and confirmed paper authorship.
- In **What came of it**, select a number to read the linked records. A column shows `0` only when every contributing record was looked up; otherwise it says **not looked up** or **Not read**, and **Read datasets and software too** stands in the toolbar above the view. A link alone establishes no personal contribution.
- **Stop** keeps what was read. Use **Continue** for an interrupted link lookup or **Try again** for a stopped grant lookup. Close the window to return to the profile.
- In **Visualize**, the header uses **Save** (holding **Report…**, **Track record for a call**, **Promotion case** when the profile confirms the bylines, exports, and **Saved copies**), **Chart** and **Table**, **Filters** and **Details**, with **Report…**, **Track record for a call**, and **Promotion case** also in **What next**. In the profile’s outcomes window, use **Use this in a report**, **Use this in Track record for a call**, or **Use linked papers in Promotion case** when the profile confirms the bylines.
- A saved grant outcome copy opens in its own window while you have a researcher’s or institution’s outcomes in **Visualize**. Close the copy and choose **Back** to see those outcomes again.

In Chat, Intelligence, or a connected assistant, ask who shares the researcher’s grants, where the funding goes, or which papers the grants produced. Give the ORCID iD and the years you want.

## Analytics

**Analytics** charts the research grants left after your filters. The charts exclude business funding, other nonresearch funding, and grants whose research purpose could not be verified. Grants from EU framework programs such as Horizon Europe count whatever their type, except the SME instrument and EIC Accelerator, which fund businesses. A grant with several yearly records counts once, for the organization that holds it and the partners it lists. **Details** in **Analytics** and **Funders** says how many found grants are not counted; choose **Show these grants** there to list them.

While a grant search is still reading, the charts show the grants found so far. A line above the chart says while sources are still being read or that you stopped, and **Details** names each unfinished source. Choose **Continue** when offered to read the rest, or **Search again** to start a fresh search.

An organization that the Research Organization Registry identifies has one row under its registry name, the same in **Analytics**, **Visualize**, and answers, with the country when the registry has that name in two countries, as in National Research Council (Italy). Others keep the name their source writes, and **Filter by text** finds a grant by either. An ARC comparison counts each award for its current administrator and can count fewer awards than the **Grants** list; the reply says why. In **Research organizations → Table**, **N more announced here have since moved** lists the awards that have moved. Organizations left without a grant after such moves stand below the table with the same link.

### Chart a set of awards

With any **Analytics** view open, ask Chat, Intelligence, or a connected assistant “What does this chart show?” or “Which of these is the largest, and how much?”. You don't need to tick anything. The answer uses the figures drawn in the chart, table, or open list, with your filters and years, and says when the view draws only some of the groups. Ask about “the whole search” to go beyond the view. Asking does not change your filters, sorting, or ticks.

During a search, **Answer now** reads the results drawn so far. If you leave the view before it is read, or the view is waiting to redraw, reopen the named view and ask once it has updated.

In **Analytics**, open **Research organizations**, choose **By year** and **Table**, then ask Chat, Intelligence, or a connected assistant to put the table you selected in Analytics into a report. The report keeps the displayed rows and year columns. The same request works for a chart. If the view has closed or its search is no longer held, reopen the view and ask again.

Open **Overview** after a grant search. Switch between **Chart** and **Table** in **Overview** or select a number or panel to open its view. Choose a bar, row, or **Show grants** to see **Grants behind**. Use **Back to chart** or **Back to table** to return to that bar or row. If you open a grant in **Grants**, choose **Back** to return. Each figure under **Median funding** names its currency and the funder or funders whose amounts it covers, and **Details** names a currency without a median there and says when medians of zero are left out. The reported zeros remain in **Funding amounts**. While organization names are being looked up, **Details** says **Names still being matched**. When they could not be looked up, it says **Distinct names as written**. When grants lack a start year or are co-funded, **Details** and saved reports state what **Grants by start year** and **Top funders** leave out or group separately.

| View | What to look for |
| --- | --- |
| **Timeline** | Choose a start year to list its grants. Awards without a year are left out. |
| **Activity and funding** | Choose **Read publications** to compare OpenAlex publication counts with grants from your search by field, country, or year. For the selected years, the table counts only grants with a verified research purpose. To see awards from before or after the range or with no stated year, open **Details** and choose a link under **Awards left out**. A year not yet read shows a dash and **not read**. Awards cover only the funders searched, which are listed below the table. **Save** and **JSON** appear once at least one year has been read. The field view groups unplaced records under **Not placed in a field** and keeps the reasons apart for both publications and awards: no field stated by the source, a field with no match in FORD 2015, or not returned or unread. A paper or award can count in several fields but counts once in **All**. Figures name the years they cover. If you edit the years or options, a notice identifies the period shown. Restoring the original settings removes the notice. The saved file stays unchanged. Choose **Open saved result…** to read a saved report without running a search. |
| **Investigators** | See the organization named most often on each investigator’s grants. Choose **By funding** to sort the chart or **Table** to see the reported amounts. |
| **Themes in Topics** | Opens **Visualize → Topics**, which groups the same grants by theme. Choose **Table** there for the numbers of each theme. |
| **Compare searches** | After two live grant searches, compare the unfiltered results of each search read in this session. A search that found no grants stays in the comparison. A refused search is left out. Select a count to see shared or unique grants. If you leave partial matches out of the grant count, a search that found only partial matches shows 0 grants confirmed by the search terms in the chart, table, and report, with the partial-match count shown separately. To bring a saved search in, choose **Compare** beside it in **Account → My searches**. While only one live search is open, you can also choose a saved one here. |

Year edits in **Activity and funding** stay in the form when the page redraws. To change the period on a saved result, first open the grant search you want to use. After editing the years, choose **Read publications** on a reopened result or **Read again** on a live result. While grant labels are still being read, the table counts them as they arrive. It waits while you point at it, select its text, or edit its choices.

After retrying unread years, choose **Save report** to save the table and its grant records. You can visit **Outputs** in the same search before opening **Activity and funding**. If you change the grant search, read the table for the new results before saving.

Ask Chat to compare publication activity and awards by field to open **Activity and funding**. The answer gives the share of awards placed in a field in the years shown and lists why any awards or publications were not placed (no field stated, no match in FORD 2015, or not returned or unread). A field with few recorded awards is hard to interpret when few awards state a field. The source line describes the years read for the comparison.

When you compare what funders funded and ask to see publications per award, Chat gives the totals by funder and opens the award list in **What came of these grants**. Amounts with different definitions are shown separately.

Under **Top funders**, review the grants you checked in this search. **Group funder evidence** uses those grants. If none are checked, it uses the grants in your current **Analytics** filters. Choose **Ask about these funders** to question the groups. Conceptions reads large groups in batches. Open **Details** to see how many awards it read from each group, including after you choose **Stop**. **Compare** is not offered for funder groups. To compare their awards, clear the groups and check the grants instead.

### How the money is shared

In **Analytics → Fields of research**, choose **Amount** to see funding by field. The chart starts with an amount reported for grants in the field edition you chose. You can switch to another currency and kind of funding, such as current ARC funding or funding at announcement. Each grant contributes once. A grant with more than one counted field (primary field for ARC, stated fields for NHMRC and MRFF) goes into **Several fields**. **Details** counts the grants outside the total, including those without a field or an amount; choose a count there to list them. For a partial search, **Details** also names the sources that were read in part. **Save** gives a picture, CSV, or HTML report of the pie or the bars.

In **Chart**, choose **Pie** to see how groups divide a total. If they overlap, **Details** explains why only bars are available. A pie of fields of research shows one edition of the codes, FoR 2008 or FoR 2020, the one with the most grants first. A menu beside it chooses the edition, and **Details** says how many grants carry only the other. Use **Save** for the displayed pie in Fields of research, Schemes, or Research organizations. Files and reports use the same shares and filters. Use the arrow keys to move between slices and Enter to list the grants.

Choose **How the money is shared**. The button is on **Where funding goes** in **Visualize** (the view names it there), on **Who is funded**, and on **Analytics → Funding amounts**. Choose a funding figure and the largest 1, 5, 10, 20, or 50 percent by number. The number selected is rounded to the nearest whole number, with halves rounded up and at least one selected. Investigator rows are ranked by grant count. The caption gives confirmed people and unconfirmed name rows separately when both kinds of evidence occur. **Details** lists the grants left out, and says how many organizations hold an amount of 0, how many grants name no one, which sources name no people, and which were read only in part. **Save** gives a picture, CSV table, or HTML report. If there is no funding to divide for the chosen figure, there is no percentage to save.

### Read amounts and periods separately

Choose **Funding amounts** to compare reported amounts by currency and funding basis. Dots show amounts, the band shows the middle half, and the line marks the median. **Table** gives the fiscal year beside each amount when the source states one. Check **Award amount coverage** before comparing groups.

If a source gives an announcement or reporting year and no project dates, the [grant plan](#plan-a-grant-from-an-abstract) labels that year. A grant with no stated year stays in the plan. Only project dates or a funding commencement year can supply a project duration.

### Compare funding by organization, field, and scheme

Open **Research organizations → Table**. **Funding** is the organization’s own money: the share a source states for it, else the whole amount of a grant it leads. The words beside the figure say which. **How the money is shared** uses the same figures. **Full amount of its grants** adds up every grant the organization is on, so one grant can stand in several rows. Both separate currencies and definitions, including ARC amounts **at announcement** and **current**. Choose **By year** and open a count for its grants. An award can appear under more than one organization.

Use **Fields of research** for primary codes by edition or **Schemes** for funding programs. Switch between **Total** and **By year**. Annual records for one NIH project can contribute to several years.

### Check linked publications separately from awards

Open **Overview → Details** to check publication links separately from grant counts. In **Outputs**, check **Linked to these grants**. If the lookup stopped early, choose **Look up again**. Open an award's **Linked outputs** for the individual papers.

## Metrics

Use **Metrics** to compare publications and the people, institutions, and funders associated with them.

### Compare research metrics

Open **Metrics** after a grant or publication search or from a researcher's records. To measure just a few papers, check them in **Outputs** first. Grants and researchers can stay checked. Ask for the metrics of your checked papers to measure just those publications. A paper checked in both **Outputs** and **Metrics** counts once. Choose a table at the top.

Metrics includes all eligible records in the current scope. When you ask an assistant to calculate Metrics for checked papers, the calculation includes every eligible paper you checked. Every table opens with the figures that need no comparison. **FWCI** and **Percentile** compare a paper with others of its field, year, and type, so Metrics reads those values from OpenAlex only when you can see one of their columns, sort by it, use it in **Your indicator**, save the CSV, or ask about it. Until then the columns show “…”. The progress line shows the publications and references read so far. Choose **Stop** to keep partial results.

| Table | What to compare |
| --- | --- |
| **Publications** | Citations, access, collaboration, and linked grants for each paper. |
| **Researchers** | Works in this set alongside profile totals, citations, and funding. |
| **Institutions** | Output, collaboration, access, citations, and funding. |
| **Countries** | Publications by affiliation and awards by country. |
| **Funders** | Awards, comparable amounts, and links to papers. A dash can mean links are still unchecked. If **Linked publications** says **Not read**, **Save → Report…** includes the grants by funder and explains the gap below the table. |
| **Journals** | Output, citedness, and access. Open a name to compare publishing routes. |

**Stop** keeps completed results marked partial. If it ends the search for publications, the page lists the ones it read and says how many were not. Choose **Calculate for … publications read** for a table of those, or **Try again** to read the rest. **Save → Report…** includes the number of matching publications left unread when the source gives a total. Leaving **Metrics** stops a calculation you started in that tab and its publication search. When an assistant is calculating Metrics, you can browse Publications while it finishes. Choose a different Metrics table to take over the calculation. Choose **Try again** to recalculate. If OpenAlex does not answer, **Details** says for how many publications and holds **Try again**. With no figure to show, the page says so itself. If the search for your words fails while the publications linked to the grants are still being read, the page says both and **Stop** stays with the reading. With recorded sources that hold no citation figures, it says that and there is nothing to try again.

**Not read** (in the heading or cell) or **Partly read** under **Publications**, and a dash under **Citations**, mean they were not read. Hover over such a cell for the reason. When the heading says **Not read**, **Details** gives it. **0** appears only after a finished lookup found none, and a **+**, as in **12+**, marks a count from a partial read. **Details** gives the publications counted out of all of them, such as **24 of 25 publications counted**, says how many OpenAlex could not match, and lists the figures that cover only part of the records. After a search for words that was not read to the end, it also says how many publications were loaded and that the rest was not read. A view without a number beside its name has not been counted.

If OpenAlex's daily allowance runs out, all six tables keep the papers already read. Open **Details** to see which measures are incomplete and when OpenAlex answers again. A free OpenAlex key lifts the limit right away: choose **Add a free OpenAlex key** there, then **Try again**. When the allowance ends while the publications are still being searched, the ones already read stay listed with their year and citation count, no table is calculated, and Metrics says how many were not read. **Try again** goes on from where the search stopped. **Chat** and a connected assistant are told the same reason and counts.

### Working with the Metrics table

If you open **Chat** while Metrics is loading, you can leave it open. Once the publications are available, ask about the table or check specific papers to narrow the question.

Select a column heading to sort. When the table is too wide, **Scroll left** and **Scroll right** show more whole columns. Open a row to inspect a paper, a profile, or a linked grant. A country with grants opens in **Visualize**, a funder in **Funders**, and a journal in publishing routes. In **Publications**, choose **Charts** for trends across three or more publication years. Every year stands on the axis, and a year stays blank when its publications may not all have been read. **Back to table** restores the table. With the keyboard, **Charts** moves focus to **Trend** and **Back to table** returns it to **Charts**. Focus stays there as figures arrive. **Save → Metrics CSV** keeps the current order and totals. The researcher, institution, and journal tables include every group established from this selection.

To narrow the table, choose **Classification**, then **Goal or field**. **Include inferred** counts matching suggestions already available in Metrics. It doesn't run the local model. To check suggestions from a search, open **Classifications** above the results. **Classification report** charts the filtered papers. With nothing checked, **Chat** also answers about the filtered papers. **Clear filter** restores the full group and keeps your method settings.

### Reports on selected grants and papers

A saved report that contains a partial grant match keeps that label when it reopens.

Keep scrolling the results or switch tabs while a report draws a picture. **Back** and **Forward** still follow the pages you opened. Choose **Stop** in the conversation to stop drawing and stay where you are.

Check **Selected** and the highlighted row first. **Ask about these** adds the papers behind that row to your selection. If no row is highlighted, it adds the papers behind the table summary. Ask **Intelligence** for a report with charts. **Citation details by publication** shows the figures for each paper. Check the coverage notes for missing titles or abstracts. A paper without an abstract can still contribute to a chart.

Open a report’s record link to check the award or paper it refers to. When titles or award numbers are shared, links in the report follow the record named in that sentence.

For grants, check the awards and ask “Show a report on these grants.” To include both kinds, ask for a report on the selected grants and papers and remove any researchers first. The charts group grants by funder and start year, and papers and their citations by publication year. Where the selected grants state different kinds of amount, the report gives each total in words instead of drawing a chart.

After **Ask about these**, choose **Classifications** beside the selected count to group the checked grants and papers by goal or field.

For a breakdown across searches, ask “Make a report of my selected records by Sustainable Development Goal.” Open a count to check its records. Choose **Minimize** and ask “Show shares instead.” Check the updated preview before asking “Save this report.” If the evidence has changed, reopen the preview before saving.

### Check who and what is counted

Open **Details → Cohort** to see which papers came from the search terms, award links, or both. An award number uses linked papers only. The last row counts distinct works even when a paper appears in several rows. Under **Funders** it covers the papers linked to these grants. When some papers come only from an award, **Details** says how many were found for your search words and how many the grants added.

**Details** shows how many papers have citation counts and how many contribute to **Mean FWCI**. A paper can have a citation count without enough reference data to calculate its FWCI, and its row then shows a dash. Point to the dash, or open **Figures read in part** under **Details**, to see why, such as **too recent** or **no research field**. The column is left out when no paper has an FWCI. Sorting by **FWCI**, **Percentile**, or **Mean FWCI** waits for the reference figures. If the source cannot provide them, the table keeps its earlier order and **Details** gives the reason. **Details** also gives the dates of the comparison values. They stay on this computer for seven days, so a similar search needs few new requests. A measured zero counts toward the mean. Missing values do not. If no papers could be read because publication links were incomplete, the table and CSV leave citation totals unavailable. Partial author lists can leave people, institutions, or countries out of the figures. When you ask for publication metrics, **Chat** and **Intelligence** tell you how many papers contributed to the mean and how many lacked a reference group. You can still see their citation counts when the source supplies them.

### Choose a method and show the working

Open **Details → Method**. Choose **Lifetime** under **Citation window** for the full span. Set **Document types** or leave them unchecked to include all eligible types. Choose **Apply method**. Review **Settings used**. Open a title under **Publication calculations** to inspect its citations, percentile, and reference group. **Comparison groups** shows the figures for each group.

### Build and save your own indicator

Choose **Your indicator**. Name it, choose measures, and enter weights totaling 100%, or choose **Normalize weights**. While **Save and apply** is gray, a line beside it says what is missing. **Save and apply** adds a column. Check **Details → Your indicator → Scores by row** for inputs and missing values. **Save indicator CSV** or **Save indicator JSON** keeps the scores and settings.

To hide the column, select **Choose an indicator** under **Saved indicators**. To restore it, select its name and choose **Save and apply**. Each window keeps its own choice for each table. If a change is available only for this session, keep the window open. After you free some space, save an indicator to keep your changes. If another window changed the same field or removed the indicator, check **Saved indicators** for the version that was kept.

## Intelligence and Chat

Use **Chat** or **Intelligence** to ask about your results. When a grant filter leaves the list empty, Chat can still use publications from that search. Its heading names the publications and gives their count. Tick results to ask about just those. A connected assistant can ask checked questions about the same results.

When an assistant describes a grant search, it counts the rows on the **Grants** page, the total matching the current filters, and the examples in its reply separately. If the page changes while the assistant reads it, the reply can give the checked total without a page count. Choose **Show 40 more** at the end of the list in **Grants** to see more of the matching awards. If an incomplete search has only partial matches, the reply gives the number of partial matches and says that none of those awards was confirmed.

For a large result, **Next** in the window can offer more actions than the assistant's reply has room to list. For example, open the grants naming an investigator directly from a result grouped by name.

If two universities tie for the largest rise in publications, choose the university whose papers you want to read. You can ask to leave the report unchanged.

In **Details**, the number of matches tells you how many records fit the list. A line such as “Read 2 grants” tells you how many the assistant read on that page.

When a passage is unavailable, Chat and Intelligence keep the checked parts of the answer, and **Details** says that the excerpt was left out.

You can ask about the results on screen without ticking records. Beside a tab with no records of its own, Chat names and uses the current search. After a comparison, grant plan, report, or workflow made in Chat, your next question can be about that result, whichever tab is open, or about the records on screen. The chat goes on when Chat itself searches and when you open another tab. It starts again when you change the search, filters, or ticked records, or choose **New chat**. In **Compare searches**, tick the grants you want Chat to read. When a list is loaded in part (such as the first page of publications or grants), the line above the starter questions shows both counts, such as `25 of 1,127+ publications`; a complete list shows one number. If you ask about specific checked records and they are missing or unreadable, the app tells you what to check or reopen.

When there is room, result windows leave Chat and the Intelligence question box in reach. You can use the results while Chat opens a conversation. The control you are using keeps focus when Chat is ready. The assistant activity line sits below the window heading, where the title and buttons stay in view as you scroll. When a report preview opens, press Escape or choose **Close** to return to the conversation. In a short, narrow window, Chat fills the window to keep the message box and **Send** in sight. Choose **Close chat** to return to the search and tabs.

You can also ask how the app works, such as “How do I see who funds a topic?” The answer comes from this guide and can open the view.

If something goes wrong, choose **Report a bug** at the foot of **Chat** or in the **Account** menu to [report a bug](#report-a-bug).

For a count across the whole search, ask **Chat**, **Intelligence**, or a connected assistant to count all matching results. For example, “Count all matching grants by funder.” A count can include later pages even when the list shows only the first few rows. While an assistant reads a long count a page at a time, **Analytics** and **Funders** keep every group on screen.

### Ask Conceptions to search, narrow, select, or save

You can ask before a search has finished, including asking for open funding calls or a report. The question waits for every funder’s own register (and, for funding calls, at least the first matching or closest calls or the end of the read) and says **Answering when the search has finished**. To have the answer sooner from what has arrived so far, choose **Answer now**, or choose **Stop** to end at once. A question that waits reads the records that were ticked when you sent it. Once every funder’s own register has finished, a grant answer or report can start while OpenAIRE, Europe PMC Grant Finder, or Crossref grant records are still being read, and a funding-call answer can start once Grants.gov has read its most promising postings. If no call read so far names the whole topic, the reply says so, gives the closest calls, and says how many postings are still to be read. Replies never report an outcome as none while sources are still being read, and name at most three missing or unread sources (with the rest in **Details**). The reply and report name any unfinished collections and any sources that failed. If the grant total changes after the early read, the Grants tab shows both totals. When you choose **Answer now** earlier, the reply says how many grants had been found and how many sources had finished, or how many of the papers it read, for example **Read 50 of 60 papers.** The saved chat keeps that line. A question in **Chat** and one in **Intelligence** each wait on their own, so **Answer now** on one leaves the other waiting for the whole search. Your next question in the same conversation reads all that has arrived since. If you start another search, or leave this one with **Back**, while the question waits, it returns to the message box.

Ask how many grants are left after a filter to see the count on screen and how many of your checked grants the filter hides. Questions about those grants still use the checks. Clearing filters keeps your checks. A new search has its own count. To read checks from an earlier search, ask about those checked grants.

Choose a service under **AI**. In **Chat**, type a request and choose **Send**. In **Intelligence**, enter it under **Your question** and choose **Ask**. You can start a search with nothing selected.

Try “Find papers on river restoration, select the three most cited and show their metrics.” Watch the search, checkboxes, and table change. If asked to identify an institution or resolve a tie, answer in the same conversation.

When you ask for a comparison and a table together, the table part is complete once the requested table opens. The comparison still needs a checked answer. The reply names gaps from the open view, including any sources still being read at the time.

Ask about results without changing the list. To change it, ask to show only the grants you want. An answer about a filtered list names the filter. Ask about “all grants” of the search to count without it. If you ask about a map, it stays open while the app counts. Choose a linked figure in the answer to see its table. From the results list or **Analytics**, a count opens its table.

Choose a citation beside a named record to open that record. This also works for grants and papers named when you place an idea in **Topics**. If the search is no longer held, run it again to reopen its records.

For an existing grant search, try “Show only grants from the last three years,” then “Select these grants” or “Save this search as River restoration.” Ask to remove the year filter to see the other results again. Asking for more results leaves your filters as they are. When you ask about one record, the assistant receives its whole abstract, whichever publication source the search used. A long abstract arrives in parts, and the reply says so.

To tick awards by start year while keeping the list on screen, ask “Tick all the awards in view that started in 2021.” The reply confirms how many were matched and checked. If any part of the selection is still outstanding, the reply lists it under **Unfinished actions**.

You can paste award numbers, DOIs, or PMIDs in **Chat** or **Intelligence** and ask which are among your ticked or retrieved records. The reply lists the matches, the numbers that are not in these results, and the records your list leaves out. A number that is not found may still exist elsewhere. If some records could not be checked, the reply says how many and leaves a number that was not found unsettled.

Ask “Which three grants are biggest, who leads them and what years do they run?” You can also ask for the third smallest, the newest, the oldest, or the longest. The answer compares the grants you checked or the full filtered list. You can open a grant from its citation even before you choose **Show more**. Tied grants share a place. Amounts are ranked separately by currency and kind, including project totals, yearly amounts added, and maximum EU contributions. A zero amount does not count as the smallest award. Open the evidence and limitations to see how many grants lacked an amount.

Intelligence shows the full ranking. If a connected assistant receives only the first part, it can read the remaining places without asking the question again.

If a tie is too long to list, the answer says how many grants share the place and how many it left unnamed. Filter the results and ask again to see a shorter list.

Ask “Who has the most grants?” to count grants by investigator. Yearly records of one NIH project count once. A repeated name alone does not identify a person.

### Ask in Spanish or English

With a model, type in English or Spanish. In the desktop app you can also dictate in either language. Try “¿Cuántas subvenciones hay?” and follow up with “Which has the largest project total?” Say “Responde en español” to keep replies in Spanish. The window controls stay in English. Spanish reports write headings, summaries, captions, notes, and column labels in Spanish across every report type; source titles, names, and quotations keep their original wording.

### Ask for a comparison

In one request, compare two universities’ ARC grants and papers and save a report with charts. Name both universities, the topic, the years, and the funding basis. For example, “Compare Melbourne and Monash on behavioral economics over the last five complete years. Show papers, ARC grants and funding at announcement by year. Save a report with charts.”

For a comparison already set up in the window, close the dialog and refer to what you chose. Try “Compare these two departments” or “Which papers do these researchers share?” Open a figure for the supporting records. A connected assistant can also use these comparisons. After comparing records, you can ask where a figure comes from or what the records share; the reply reads the comparison already made. Authors are matched by OpenAlex author ID.

### Keep a search before replacing it

When asked to replace a search, choose **Keep this search** to stay with your work or **Go ahead** to replace it without saving. On the start screen, **Earlier searches** lists searches from this session. Quitting clears the list. When offered, **Save first** keeps the settings in **My searches** before starting the new search. If saving fails, choose **Try saving again** or **Keep this search**. The question stays until you answer it, even if a connected assistant goes on reading. It ends if you change the search yourself, or after five minutes.

If you ask for the search already on screen, it runs again at once. You are asked first only if that would clear your filters, your changes to the search, or AI summaries of the listed grants. Ticked records stay.

### Ask what a map or a count shows

You can ask for a count on a new topic from an empty window. The assistant searches for the records and then counts them in the same turn. Give the topic and any sources or years you want to use. Use **Stop** to interrupt the search or the count.

With grants or papers open, ask **Chat** or **Intelligence** what a view shows. For example, “Which universities share these grants, and where are they?”, “Which topics are growing?”, “Which funder pays for what?”, or “What came of these grants?” Conceptions opens the map, count, or comparison and replies in sentences.

Before you see the reply, the app compares each figure, date, and record number with the results, and the AI service you chose reads every sentence once more against them. A sentence the results contradict is left out, and **Details** says so. If no sentence is left, the app answers in one sentence from its own result. You can go on with "the other one" or "how many of those": the reply keeps the records and the text, such as the abstracts, of the answer before. Choose a figure in the reply to open the view it was read from, with the filters and years it had then. If that search is no longer open, the reply says so and offers to run it again. Open **Details** to see what each step found. A link in a reply opens only an address that the records hold. Bold words, lists, and links are drawn as such, including in a saved chat and in copied text.

Ask **Chat** or **Intelligence** which grant is the largest, the smallest, the newest, or the first to end. The app compares all the grants on view. Amounts are compared only within one currency and one kind of amount, so with several currencies ask for one, for example “the largest in euro”. A tie is named as a tie, and where some grants have no amount or date, the answer names the largest stated award and **Details** counts the others. **Chat** can also say which grant runs the longest.

When a view cannot answer, the reply says why. Records that name only the organization holding each grant, for example, cannot show who works together.

When some sources do not answer during a search, Chat and Intelligence still answer your question from the returned records rather than stopping at a status line or retrying failed sources on their own. Open **Details** at the top of the pane: **Notes on the answers** says, under each question, that the answer covers only what was read where a source was not read whole, such as **This covers only the grants read.** It also says how many of how many sources did not answer and which, what was read only in part, and how many grants that matched only part of the topic were left out of a count or **Who is funded**. Choose **Try again** on the results to read only the missing sources. When no source answers, the reply says so itself and offers **Try again**. Saved chats keep these notes, and a copied Intelligence answer carries its notes under **Details**. A request that only opens a page or runs a search still ends without a written summary. Finished Visualize pictures carry the same source coverage from their underlying search and keep sources that did not answer, sources read in part, and sources not read separate by putting the start’s national register first when known, omitting sources you switched off, and listing the rest in **Details**.

In **Who is funded**, the opening reply shows up to ten rows per column and tells you how many it shows. If the reply needs another page, ask for the next rows. Grants with no scheme stated are counted separately. A topic percentage uses the grants with a known topic.

When Chat or Intelligence answers a funding-call search from checked fields, it lists one line per checked call, including calls with no closing date given. If some pages are still unread, the reply says how many calls remain. A link to an official notice appears only when the app can tell which call it belongs to. If you stop a search, each source keeps its own result. A source can take as long as it needs while data arrives. A temporary refusal can recover while other sources continue, including while a grant plan is reading calls. If it stops sending data and the read ends, any records already returned are marked as read in part.

### Select the evidence you want to ask about

Check records and choose **Ask Intelligence**. Review **Selected** and remove anything outside your question. With an empty selection, **Add top 10 grants** uses the current filters and sort order.

When you start a new **Chat**, checked records take priority. With none checked, a question about what’s shown uses the active tab. Choose **Show more** or expand earlier years to include rows that are still hidden. In **Analytics**, open a chart group to ask about the grants it lists. The chart totals still cover all matching records. The chart stays in view while Chat reads it. For funding calls, check the calls you want to discuss. For **Themes** or **Compare searches**, select the grants first.

On **Researchers**, with nothing checked, Chat reads the grants of the people shown. Choose **Show more** or **Show all** to include more people. Ask how many grants the search found to count all grants matching your filters.

The line under **Chat** names the search and how many records are open, for example “mangrove restoration · 9 grants”. Chat offers a few questions that can be answered from the grants or publications on screen. It does not offer a question about grants when the screen shows publications, or the other way around. A table or chart keeps its own description, such as the funder table and the grants behind it. After you send a question, **Details** says how many records Chat read, counted, or compared, in **Evidence and limitations** under the answer or in **Notes on the answers** at the top of Chat. Clearing filters keeps your checks. Ask for the whole search to include the other records.

Conceptions checks available memory when it opens. Searches share that space for the records they keep as evidence. If a question needs the full results and some live records are unavailable, wait for the search to finish and ask again.

Check records across tabs to ask about them together. A paper and its metrics appear together under **Publications with metrics**. Chat, Intelligence, and a connected assistant read every checked record, in parts that fit the model, so a large selection can take several model calls. How much fits in one call depends on the AI service and model you choose. In a long conversation, Conceptions leaves out the oldest exchanges only when the next question would not fit otherwise, and a saved chat shows how many earlier exchanges were carried over. If a single grant field is too long for the chosen model, Conceptions says so and suggests a model with more room or opening the grant to read that field. To narrow the question, remove records from the selection before asking.

### Read a checked answer and ask a follow-up

Ask “Which checked grants mention water in their abstracts?” Then ask “How many of those name a university?” The follow-up uses the last answer. Name a different set or field to change what the app reads. You can also ask who is named on several of the grants, what two universities have in common, which share one field has, how many grants are held in a country, or for the number, total, median, smallest, and largest award at once. The app counts these from the records and gives the full list. When comparing grants, name the currency and say whether you mean project totals or yearly amounts. If the app cannot verify a disputed ranking, it leaves it out. If a Chat or Intelligence answer ranks names or groups by their number of grants or papers and reaches a tie, the app checks that the answer names everyone with that number or says that more share it. Open a figure in the answer to see its records.

One name can appear in several rows under different organizations. Counts distinguish confirmed people from unconfirmed name rows. Open the rows to check the grants and any identifiers before treating the listings as one person. When an assistant counts grants by person, a name at several organizations is ranked by all the grants under it, and its rows stay separate.

For a researcher topic search at an institution, the window and assistants check the topic in the grant text and the institution in the award's organization fields. The reply lists matching investigators separately from publication authors.

When one grant names an investigator and explicitly gives their institution, the checked listing and its report keep that attribution. The row still says when the person's identity is unconfirmed.

Check several grants or papers and give **Chat** or **Intelligence** a criterion. For example, ask “Which study has the strongest evidence of independent replication across sites? Cite the evidence.” Open the citations to check what each study actually reports. A proposal to replicate a finding does not show that the replication happened.

A large comparison can take several passes. Each pass uses the same criterion. If the evidence cannot separate the leading studies, the answer can report a tie. If a pass fails, try again with the records still checked. You can also ask to leave out the previous choice for one answer without changing the checks.

Check an NSF grant and ask **Chat** or **Intelligence**, “Who leads this project and when does the award end?” Open the citation to check the names and dates. To see the original roles, open the grant, then open the source tag beside **Investigators**, and choose **Raw source data**. Check the principal investigator role before attributing leadership.

Ask a specific question, such as “Which of these projects used field trials?” Or choose a suggestion in **Intelligence**.

- **Similar projects** uses your saved proposal or asks for **Your proposed research**.
- **Funder counts** counts the selected records by funder without a model.
- **Briefing** prepares an answer for a grant application.

Open a numbered citation to check its source. Conceptions checks references in the reply against the available records and results and leaves the AI service’s citation codes out of the text. An answer can repeat a sentence from the record word for word. Quotations, comparisons, and bracketed terms appear only when a cited record has them. Use **Checked against the results** in **Intelligence** or **Checked claims** in **Chat** for supporting passages. Open **Notes** for gaps in coverage. If the records don't answer your question, try asking about one result or a narrower point. The reply says what was read. When it can, it also names the kind of record that was missing and where to find it. Ask a follow-up in the same box, such as “Which record supports the second finding?”

An **Intelligence** answer about unticked results numbers its sources in citation order. The same numbers stay in **Saved chats** and in copied or downloaded answers. **Copy** includes the **Sources** list. Use **Intelligence**'s **Download** to keep a briefing with citations. Choose **Briefing as Markdown** or **Briefing as JSON**. Keep eligibility evidence separately with the [call decision](#decide-whether-to-pursue-a-call).

For a creative report, choose a supported year such as the year the work was created or published. If you asked to use a deposit date, you can correct the request and continue saving the report.

In Chat and Intelligence, papers and records named in an answer link to their source or DOI page, multi-sentence bullets stay together inside one bullet across the page, web reports, and Word, and if verification withholds a statement it stays out of the answer, with later sentences of the same point or paragraph that cannot be read without it (and any heading left with no points), while **Details** records each withheld statement and why. A paragraph or point that opens by pointing to a withheld statement stays out too. A correction never costs you a statement that passed.

### How much AI reads at once

Conceptions works out counts, totals, maps, charts, and tables itself, over every research grant and paper in your results. The text that AI writes draws on what fits in one reading: about 128,000 tokens for most models, or the full summaries of about 30 to 100 grants. To have AI read more of a large set, [narrow the list](#narrow-and-read-awards) by year, funder, or topic, and ask about one part at a time.

If you ask for a report on 50,000 grants, the figures cover all the research grants among them, and the text draws on the ones AI has read: the largest, the newest, the closest to your search, and, as far as they fit, one from each program or field. **Data and method** at the end of the report says how many were read, and a table’s caption names any groups left out.

One reading of that size is roughly 90,000 words, which your question, the earlier messages, the records, and the answer share. Conceptions sends up to about 225,000 tokens to models that take more. Chat and Intelligence read as much of a list, comparison, grant plan, or open report as the model can take at once. A search can finish before AI has read every record. For a longer list, ask it to continue from the first unread record.

One message can hold up to 20,000 characters, and some symbols count twice. A longer message stays in the box, so you can shorten it and send it again.

You can also:

- Tick the grants or papers that matter most and ask about those.
- Ask for counts by year, funder, university, country, or program, which take in every grant.
- Ask for a separate report on each part, such as one for each funder.

### Keep, reopen, and rename conversations

After a reload or restart, open **Saved chats** in either pane and choose a title. The answer, its citations, and its original checks and coverage reopen without asking the model again. Finished steps keep **Details**, links, notices, and the model name. A report preview stays in the conversation history even when no file was saved. If the original search has closed, use the shortcut to run it again. Reopening saved steps from a search or comparison leaves your current results and selection in place. Check them before asking a follow-up. In **Intelligence**, if you see **Saved chat results**, ask about those results or choose **Use current selection**.

If **Intelligence** asks you to start over, choose **New conversation**. Your checked records stay selected. Earlier questions stay in **Saved chats** and do not guide the next answer.

To switch to or from an API key, choose **New chat**. When you switch between command-line services and continue a chat, the new service may receive recent messages and relevant records. Choose **New chat** to leave earlier messages out. In **Saved chats**, choose **Rename**, edit the title, and choose **Save**, or choose **Delete → Delete permanently** to remove a conversation.

When you start a workflow and make a choice in **Chat**, both replies show how that run ended, including any parts it could not read. You can reopen the replies in **Saved chats** and the report under **Earlier runs**.

### Wait, stop, and try again

When Chat or Intelligence returns some results after other sources fail, open **Details** to see which sources failed. Counts from sources that could not be read stay unknown.

A slow search or answer can keep running while its sources or assistant are responding. Use **Stop** to end the active request. The app reports where a source stopped responding. A command-line assistant can think in silence for up to fifteen minutes between substantive updates.

Ask to group records and summarize their findings to read the answer under the verified research fields, grant funders, or grant years. Publications without an assigned field have their own heading. A statement that is not about one group stays in the answer. Follow a record link from the finding it supports.

If a request has several parts, check **Unfinished** for anything the assistant could not answer and why.

Watch the progress beside the question. Choose **Stop** to end the request and keep earlier replies and completed checked parts. Stop and closing a chat also end the AI tool and anything it started, on Windows as on a Mac. In **Chat**, choose **Retry**, or edit the restored message and choose **Send**. In **Intelligence**, use **Try again** with the original question, selection, model, and effort. If you stopped while the app was reading papers or preparing a selection report, **Try again** can restart it once the stop is confirmed. If a report was already saved, this recovers the saved report. After editing the question or changing models, choose **Ask** to start a new request. A new request can save a second copy.

If the original records have expired, you can still send a question. If it needs those records, Conceptions says so. When available, **Refresh and ask** repeats the search with the same sources and filters, using **Keyword** for grants. If asked about replacing current results, choose **Go ahead** or **Keep these results**. If all checked records return, Conceptions asks your question again automatically. If only some return, review the missing records and choose **Ask about the rest** to continue. For an expired profile, reopen it in **Researchers**.

### Saved files

In the Mac or Windows app, **Save → Save comparison report** for an institution comparison, or **Save report without AI** or **Save report with AI summary** for checked researchers, lets you choose a name and location. In **Chat** or **Intelligence**, ask to save the report to Desktop, Documents, or Downloads. If you leave out the folder, a new Word, web page, or PDF report goes to Desktop and a report made of several files to Downloads. A report you save again goes to the folder it was last saved in.

After a new search finishes, you can ask for a report in the open **Chat**. **Starting a new chat on these results** means the request is being handled with the new results.

For a Word, web page, or PDF report, the app tries your chosen folder first, then the remaining folders in order (Desktop, Documents, and Downloads). For other reports it can use its own reports folder. Check the location shown in the reply. **Chat** and **Intelligence** omit the file path from the save confirmation sent to the AI service. A connected assistant can receive the full path when it saves a selection or comparison report. During the same session, choose **Open** to read the HTML report or **Show in Finder** to locate the files. In the Windows app the button is **Show in File Explorer**. A window that says it saved a report, such as the one for checked grants, has the same two buttons beside the words.

Keep the report folder together so its Markdown copy can display the charts. Open the HTML copy in a browser to print or make a PDF. A table wider than the page scrolls sideways inside its own box. A line above the table says to scroll sideways when a column is cut off. Printing keeps every column.

A table under a figure has a title and number. The description gives a single group and count when the table would only repeat them. Counts in the text that cites a table use the rows in that table. A map can include grants with only a country in the table. Its note explains which of those grants have no circle.

| What to keep | How to save it |
| --- | --- |
| Filtered grants | Open **Save** to keep this search, copy a link to share it, or download the list as CSV, RIS, or JSON with sources. |
| Loaded publications | In **Outputs → Save**, choose **Publications CSV**, **RIS for reference managers**, or **BibTeX**. **Save all outputs (CSV)** includes other types. |
| Selected papers | Choose **Save selected → RIS, BibTeX or CSV for publications**, set **Format**, and choose **Prepare file**. Check the coverage and download the file. |
| The people on your grants | Open **Researchers** and choose **Save → CSV for spreadsheets**. For ticked rows, choose **Save selected → CSV for spreadsheets**, or **CSV for researchers** when other records are ticked too. |
| Checked records from several searches | Choose **Save selected → JSON with sources**. When grants from one search are ticked together with other records, **JSON for grants** saves the grants alone. |
| A report on checked grants and publications | Choose **Save selected → Save report**. Choose **Open**. Under **Selected results**, each grant has the amounts its source states, each under its own name, and grants with an unverified research purpose are marked **Excluded from grant figures**. |

**Publications CSV** includes author names. **Save all outputs (CSV)** includes identifiers, every source that returned each record, and a method metadata column.

For selected publications, the **Export summary** row at the end of the CSV gives the selected and resolved counts. If OpenAlex needed several requests, each paper links to the request that returned it. In RIS and BibTeX files, the first record lists any unresolved IDs. If memory ran short, the note tells you how many IDs at the end of the list were left out for that reason.

## Workflows

A workflow repeats steps such as a search, a count, and a map for another person, university, or topic. Open **Workflows** and choose **Run** on a card. **Research environment**, **Funding options for a topic**, **Strengths beside other universities**, **Partners on a topic**, and **Track record for a call**, described below, come with the app. Research environment shows a university’s work on a topic beside others, for a grant application. Ask Chat, Intelligence, or a connected assistant to run one by name or list its questions. Say “make this a workflow” for a draft to review and save.

When a workflow asks which grant sources to search, its initial choices follow the university's country. Choose any supported grant source from the list or name it in your request. For example, “Run Research environment for UNSW Sydney on stroke using NSF and NIH.”

**Research environment** asks for a university, a topic, and the years. It searches the grant sources you choose and proposes universities to compare with. The report opens with **What this is**, **What it shows**, and **How to use it**. Then come a chart of the grants the university and the others hold, the university's newest grants, the investigator entries on the most grants, a map and a table of the partners it publishes with on the topic, **For you to add**, **Limitations**, and **Data and method**. With an AI service the paragraph gives the university’s grant count and rank, how long the grants run, and its paper count and most frequent partners when the records support those figures. The paper count includes papers left off the map. Each sentence is checked against the results. Amounts of different kinds are listed side by side and are not added up. If the university holds no grants in the results, the report leaves out its grant and investigator tables. If the papers cannot be read, the report says so and leaves out the map and the partners. The table of people counts investigator entries, because one person can stand in more than one row when the records do not confirm who it is. The note under the partner map gives the number drawn in the report and the total found. Read **Data and method** for separate counts of papers outside your topic and papers with no abstract to check.

To say who the application is for, fill in **Researcher**. The report then has a section on that person: the university's grants on the topic that name them, the papers on it that are theirs, and who in the table of people shares these with them. A paper is theirs when it carries their ORCID iD, or the OpenAlex ID of the person you chose. A grant is theirs by the rule their own profile uses: the funder lists their ORCID iD, or their name with an administering organization those papers give. The section says how many grants are matched each way. A matching name alone is reported but not counted, and name and university are not used where the papers show someone else whose name could be read as theirs. Before a grant is counted by name and university, OpenAlex is also searched for another person of that name there, as on their profile. If one is found, or the search cannot be read, the grant is not counted and the section says so.

In **Research environment**, investigator entries come from grants the university holds. When holding institutions on some grants could not be matched and may belong to the chosen university, the report says how many grants are not settled instead of showing 0. For example, a grant listed under UCL can count as unsettled for University College London. A grant that names York St John University does not count as unsettled for the University of York.

**Funding options for a topic** asks for a topic, a university, and optional award years. The university’s country sets the initial grant sources. You can choose from all supported grant sources. The workflow compares funders, schemes, and award sizes in **Funders and schemes**, lets you choose one scheme from this run to list its grants, and then checks open funding calls on the topic in the university’s country. A source can finish its search without knowing how many calls exist. If a source stopped early, the step says it read only part of the list. An unread grant source stays named in the result. If the earlier grant search is no longer held, run it again or clear the selection. Open calls stay separate from past awards and are not ranked or tied to a historical scheme. Choose one open call to include its notice in the report. The report opens with what it covers, how many grants it found, and how to use it. If the run found open calls, it gives their number too. Then open the list behind a figure or save the report as Word, a web page, or (in the desktop app) a PDF.

**Strengths beside other universities** compares the share of each university’s papers in each field. Choose your university and add the others. In Chat, Intelligence, or a connected assistant, you can name just one university to compare with. If a name matches more than one university, choose the one you mean. Enter an even number of completed years, or leave the years blank for the last six complete years. In each half of the period, read the paper count beside the university’s total. A share can rise even if the number of papers falls. Missing figures say **Not read**. The opening explains how to read the table and compares recent shares only when every university has a figure. It names the largest field only if one field leads. It uses OpenAlex grouped counts. Open the same figures under **Earlier runs**, or choose **Run again** and submit the form for fresh counts. To inspect individual papers, open **Visualize → Topics → Strengths by field**.

**Research environment** uses the universities and grant sources you chose for a separate comparison across all topics in the last six complete years. A grant source you left unticked is noted as not chosen rather than not read, and does not mark the run **Read in part**; a chosen source that fails still does. Its dates and totals can differ from the topic search above it.

**Partners on a topic** compares publication activity and shared papers. Choose **Run** on its card. Choose a **Home university**, enter a **Research topic**, and set **Publication years** if you want to limit the period. **Publication years** starts blank in a new form. The run reads OpenAlex papers across the topic. You can start with an empty window. When the read finishes and finds no other organizations, the report states that finding and how many papers were read.

The report starts with **What this is**, **What it shows**, and **How to use it**. In the chart, read across for each organization’s papers on the topic and up for papers it shares with your university. A short table follows for each group the report finds: up to 12 organizations that already publish with your university, and up to 12 with the most papers and none shared. If more than 12 share papers, an appendix lists the others. In **Partners to consider**, choose **Save → Table (CSV)** for every organization compared. Read the figure note to see how many organizations are plotted. If you choose **Stop** in **Partners to consider** after the topic totals finish, the report can keep those totals and says that shared papers were not all read. If the topic is too broad to verify, narrow the years and run again. For the papers behind an organization’s activity total and for possible introductions, open [Partners to consider](#partners-to-consider).

### Run a workflow

If workflows share a name, the assistant asks which one to run and identifies saved copies.

If a step asks you to choose a funder, scheme, or call, the list comes from this run. Check the name and the details beside it before you choose **Continue**. If the next step opens the grants in the group you chose, its report lists just those grants. A grant that appears on two pages of the same group is listed once. When a step picks grants from an earlier topic search, it leaves out partial matches. A step that names one grant can use that grant directly. If the app finds no options, it skips steps that require a choice and explains why. If only part of the list was read, the app tells you and leaves the choice to you. **Stop** keeps the results already read. Running again gives you a fresh choice from the results available then. Save a briefing or calendar separately in **Find funding**.

1. Choose **Run** on the card and fill in the form. Fields marked **optional** can stay empty.
2. For a university, enter its full, former, or short registered name, such as UNSW or FedUni, and leave the field. When the name identifies one university, the form shows the university it found. Choose **Stop** during the lookup or **Change** after the name is set. If the name fits more than one, choose the right institution by its town and country. The app looks in its own list first and asks OpenAlex only for a name it does not find there. If a workflow file names an institution or a person but its ID belongs to another, the form asks which you mean before it runs.
3. For a person, enter a name and choose **Find**, then the person you mean. For investigators with the same name, check the organization before the registry ID. Both appear again after you choose. The ID determines whose records the workflow reads. An ORCID iD finds one person directly.
4. Choose **Run**. If the button says **Continue**, the app proposes something first, such as the universities to compare with, and gives its reason. Change the choice if you like, then start. If the workflow was changed in another window, the form shows its new steps, keeps what still fits of what you entered, and waits for you to start.

A search, count, or map with results shows its main figures in one line. Open **Details** for the full note. A run opens the views it reads, so a line under the tabs shows its progress on every tab.

Use **Back**, **Forward**, other tabs, Help, or Chat while a workflow runs. If a step needs its results on screen, choose **Answer**, then **Go back to the workflow’s results**. A chat that started the workflow stays open when the workflow opens its own results, and your next message there reads them. Reopening the window while Conceptions is still running reconnects to the run. Choose **Stop workflow** to end the run and keep completed steps. **Cancel search** in the search bar ends only the search a step is reading. When the window still holds the workflow’s results, open the stopped run and choose **Continue run**. Starting your own search stops the run and the run gives that reason.

A step that changes ticks says so in the form, for example **Replaces your ticks**. After such a run the line offers to bring back the ticks you had. When you start a workflow from **Chat**, **Intelligence**, or a connected assistant, you can name funders, universities to compare with, papers, or other step choices in your own words (for example, “searching NSF and NIH”). Conceptions shows what it kept for each step. If a name fits none or several, the step shows the names to check and ticks the ones it could match. You can still ask for the app’s proposed options. The final reply names any choices the run ended without using. When a step says **Waiting for you**, choose an option and press **Continue**, or tell Chat, Intelligence, or a connected assistant to use the proposed options or name another university; your own choice in the window always wins. If the assistant sends your answer to the wrong step, it can check which step is waiting and try your answer again. If you are on another tab, choose **Answer** on the progress line to return to the question. When the run finishes, **Open** on that line takes you to the result.

**Try again** repeats the failed step and those that depend on it. Without the earlier results, it can rerun the workflow with the same form values. If the workflow has changed, its form opens for you to review before running it. The workflow can replace results it opened itself. If you filter those results, tick records, or edit the search, it asks before replacing your work. Choose **Keep this search** to stop the replacement. Open **Details** to see where to find your earlier search. If you type a new query while the old results are reopening, your text stays in the search box.

Open **Details** for source reading dates and the counts behind each search. Dates use your computer’s local calendar day. **Not in this result** names the sources a step could only read in part. The comparison findings stay with their figures and in the step details.

The result is a report. If a table is too large for the assistant to read in full, **Data and method** says how many rows the paragraph draws on. Choose the link under a figure, such as **Show 30 grants**, to list the grants or papers it counts. A year between awards can show zero starts and no funding. There are no records to open for that year. A payment on an earlier award still links to its grant. Choose **Save as Word** to keep a copy, or **Open** to change the report first. The **⋯** menu also saves it as a web page or, in the desktop app, as a PDF. Each save names the saved file with **Open** and **Show in Finder** (or **Show in File Explorer** on Windows), or gives the reason with **Try again** if it could not be saved. The steps fold to one line above the report, noting steps read in part when a source did not finish. If a chosen source could not be read, the step and **Not in this result** name the step and source and the run is marked **Read in part**. A source you left unticked by choice is noted as not chosen and does not make the run partial. When you started the run from **Chat**, that reply updates when the run finishes, ends in part, or stops, including when you open it from **Saved chats**. If the run is gone from **Earlier runs**, the saved reply says it is no longer available.

To repeat the work, open the form and choose **Use again** beside the run you want under **Earlier runs**. Change what is different. Each run reads the sources again and is kept with its date. Later runs never change it.

Open a report under **Earlier runs** to see the same figures. Choose **Use again** to change the topic, university, or years and read fresh records. **Save as Word** uses the office’s Word template when that run followed the office’s sections and template.

### Put together a track record for a call

**Track record for a call** puts one researcher’s public record into a report: a few pages to send with an application, then every paper and grant as an appendix. In Word and PDF, the appendix starts on a new page. It names the researcher throughout, so that someone in a research office can prepare it for them. Choose **Run** on its card, or open the person in **Researchers** and choose **Track record for a call**. You can also ask Chat, Intelligence, or a connected assistant to run it. If the supplied name and researcher identifier name different people, the run asks you to choose the researcher again before it reads any papers or grants.

1. Choose the **Researcher** by ORCID iD, or by name with **Find**. An ORCID iD starts a run directly without also typing a name, and matches grants by the iD as well as by name and organization. When you search by name, matching people appear as each source answers while the field says which sources are still being read and offers **Stop**. People found later join the end of the list without moving earlier choices or changing a person you already picked, and **Stop** keeps everyone already found.
2. Leave **Years** empty for the last five complete years and this one, or enter your own. The **Funding call** is printed in the report. Words about your subject only mark the titles that have them, and nothing is left out.
3. Enter **PhD awarded**, **Positions, with their years**, and **Interruptions to research** to have them printed. They are printed as written and do not move the years. They stay on this computer: no AI service or assistant is given them.
4. Choose **Continue**. Grants count when the register lists the researcher’s ORCID iD or the researcher’s own papers corroborate their name at the administering organization and the same-name check clears. Other listings appear with their grant numbers and **not confirmed** under **Check before sending**.
5. Tick up to 10 papers to put first, or none. Citations are compared only for the papers you tick, once two full years have passed.

The report names no funder’s rules and does not claim to meet them. Add impact, leadership, supervision, and prizes yourself.

Records that are not papers by their type, such as datasets and corrections, are set aside. A preprint with a published article is not counted again, and the article’s line names it. Records with one DOI count once. One line under the papers says how many records were read and what became of them.

Read **Check before sending**: it lists works on the ORCID record that the index lacks, records left out because another ORCID iD is on the byline, and grants with the name alone. **What was not read** names each source that did not answer and those that were not searched. UK Research and Innovation and CORDIS are not searched by a person’s name. The workflow itself cannot be changed, so make a copy to change it.

### Make a workflow from an open report

1. Run a keyword search for grants. Use **Save → Report…** to add a grant list, a chart or table of research organizations, and a funding map. Arrange the parts in the order you want. If you filtered the grant list by year or text, the workflow asks for those values each time. It can repeat the filter only if it selects exactly the grants in the report.
2. Choose **Make this a workflow** in the report while the search is still available. Check the steps and the details under **Left out of this workflow** if it appears. Your own words stay in the original report. An organization table can repeat the counts without all the columns of the first table.
3. Choose **Cancel** to return to the report or **Save** to keep the workflow. In **Workflows**, choose **Run** and fill in the blanks. Choose where to save a new copy separately.

To repeat a grant search without making a report first, leave the finished results open with no view filters. In a fresh **Chat**, ask “Make this a workflow so I can repeat the current mangrove grant search. Call it Mangrove watch.” Choose **Run** under **Workflows** and supply a topic. The search uses the same sources and search settings.

In a fresh **Chat** with the report open, you can also ask “Make this a workflow and call it Mangrove map.” If you closed the report, reopen it under **Account → Saved results** and ask again. To review the steps before saving, ask to see a draft first.

If a source did not answer, ended early, or was stopped, the draft lists the unfinished sources under the search step’s **Details**. A run asks the original sources again. If the app cannot repeat a selection, add a view from the full set of grants found in one search, or filter by organization or start year. The app checks that the filter selects the same grants as the report before it offers the step.

A report with **Partners to consider** on a topic needs no search. Add the view for your home university and topic, or ask Chat or Intelligence for the report, then choose **Make this a workflow**. Each run asks for the university and the topic and reads the papers again. The years and filters stay as they were. Without filters, the new report has the same parts as **Partners on a topic**. With a filter, it shows the table before the chart. Text in a requested report is left out unless a search or ticked records supply it.

The workflow repeats the chart of papers, and the table when no grants were read. From either one, the new report shows both a table and a chart of papers, even if the first report had only the chart, or its table counted grants and was left out. The workflow leaves out the map and figures that count grants, because those grants come from the sources chosen in the window. If grants were read, it also leaves out a chart filtered by **Work together**. It also leaves out a view with **Country** or **Where** set to **Country not stated**. The draft gives the reason for each part. If a run cannot check the shared work that a saved **Work together** filter needs, the report says why and gives no filtered count. If the topic reading has expired after 30 minutes, open the topic and add the view again.

### Make a finished request into a workflow

Ask **Chat** or **Intelligence** for something and refine it. This works whether the assistant ran the search or you started from a search you ran by hand in **Grants**, **Outputs**, or **Find funding**. When you start from a search you ran by hand, its words, sources, years, and record kinds become the first step of the workflow with the topic as a blank; filters or ticks set by hand still explain why they cannot be repeated. To reuse the finished work, choose **Make this a workflow** under the answer or ask for a workflow in the same conversation. You can ask for a count and save it in one message, for example, “Count these grants by start year and save that as a workflow called Annual grants.” Each run repeats the search and counts the new results. In **Chat**, you can ask while a grant is open. Review the steps in the draft and choose **Save** to keep it. If you ask to save it as a workflow, it is kept under **Workflows** at once and the answer names it. If a step still needs you to choose a record, the draft opens first. Once it is saved, the button under that answer reads **Open the workflow**.

A workflow from **Find funding** keeps the closing window, eligibility, type, amount, and sort. Renaming the group used for **Applying as** keeps the workflow linked to that group. If the applicant is unavailable, the run’s page offers **Change steps**, as **⋯** on the workflow’s card does; choose it, then **Change** beside **Applying as**, pick the applicant, and save before running again. With no applicant left, choose **New group…** there; the step takes the group you save. The draft names search settings it cannot repeat under **Not taken over**.

For example, ask “Search ARC grants for mangrove, keep RMIT University’s grants and make a report with a chart by year, a table by funder and a funding map.” You can ask for changes, such as “Remove the chart.” Wait for the answer to finish, close the report, and choose **Make this a workflow** under the last answer. If you started in **Intelligence**, return to that tab to find the answer.

On the next run, enter another university. The report uses the new records and keeps the order of the parts in the last answer. Pictures keep their own settings. When **Who works together** uses grants and papers, a filter on the grants leaves the papers in the comparison. The app writes and checks fresh paragraphs. Section headings that could name the first case become general headings. Choose **Save** in the new report to keep a copy in a folder. Running the workflow leaves the original file alone. If you filtered the list or ticked records by hand, ask Chat or Intelligence to repeat that choice before making the report. The draft lists any parts it could not repeat under **Not taken over**. Check these before you save. If none of the report can be repeated, ask for the search, filter, and report together.

To repeat a **Visualize** picture for someone else, choose **Person** or **University or department** under **About**. Enter the name, choose **Show**, and confirm the match. Ask Chat or Intelligence for a report with the picture. You can repeat **Where funding goes** or **Where research is done**, **Who works together**, **Who is funded**, **Topics**, **Keywords**, and **What came of it**.

1. Close the report and choose **Make this a workflow** under the finished answer. Check **Not taken over**. When **About** narrows the results to that person or institution, the workflow leaves out tables, charts, record lists, and pictures from **Funders by topic** and **Funders and schemes**. To use the whole search, choose **These results** under **About** and ask for the report again.
2. Name the workflow and choose **Save**. In **Workflows**, choose **Run** on its card. Fill in the topic if asked. Each run asks who the picture is about.
3. Enter the new name and choose **Find**. For a researcher you can also enter an ORCID iD, an OpenAlex author ID, an NIH investigator ID, or a UKRI person ID. For people with the same name, check the affiliation and ID. For institutions, check the town and country. Choose **Change** to correct a choice.
4. Choose **Run**. The picture uses only records in this run that identify your choice. If none do, the run explains why it left out the picture. Choose **Run again** and correct the choice or broaden the search.

Check three things before you choose **Save**. Nothing is run while you do.

- **A question at the top** asks which records to use next time. For example, if you ticked two grants, choose **Newest 2** to take the two most recent grants from each new search. The choices depend on what the records say. If a step cannot be repeated, the draft explains why it was left out.
- **Asked each time** lists what the form will ask. Choose **Keep the same each time** to fix a value.
- **Steps** show what stays the same. The app runs fixed steps in order without asking Chat to choose the next one. Choose **Change** to edit a value or **Ask each time** to make it a question.

Ask for the filter in the conversation so the workflow can repeat it. For example, choose a university in **Who is funded** and ask for its newest grant. When you enter another university, the workflow ranks only that university’s grants. The same rule applies to a funder, field, year, or other choice in the table and to filters on the grant list. If the workflow cannot repeat a choice, the draft tells you which step it left out and why.

If a source failed or you stopped the search early, you can still read the records found so far. Finish the search before asking for the newest or largest.

If you leave before saving, the draft waits above the cards until you close the app. Choose **Go on** or **Discard**.

**Ask for a plan, a workflow, and a report together.** In Chat, Intelligence, or a connected assistant, ask in your own words, such as “Plan a grant on loneliness in adolescents, save it as a workflow and give me a report”. You can ask for either afterward. The report has the plan's grants, people, papers, calls, and approach, and the answer names where it was saved. The workflow is kept under **Workflows** and asks for a topic each time. A run reads the sources again and makes a new report. If a source could not be read or the approach was not written, the run ends as partly done and says what is missing.

### Change, copy, or share a workflow

Open the **⋯** menu on a card and choose **Make a copy** to get an editable copy of a workflow that comes with the app. On a saved workflow you can also choose **Change steps**, **Rename**, or **Delete**. **Change steps → Details** explains which runs your edits affect. When you remove a step, the app names the steps that need it. **Undo** takes back a change, and also a deletion until you leave the cards.

Choose **Save as a file** to give a workflow to a colleague, who chooses **Open a file**. The line above the cards confirms where the file was saved (with **Show in Finder** or **Show in File Explorer** on desktop), or gives the reason with **Try again** if saving failed. The file holds the steps and the values that stay the same. It holds no results and nothing you typed in a form. For a comparison, use the names of the units. If the app refuses the file, remove any staff list, unit definition, or unused search condition and open it again.

To run **Research environment** with a Spanish report, choose **Save as a file** and set `result.language` to `"es"` in that copy. Choose **Open a file** and run the copy. Its headings, captions, and source notes appear in Spanish. Source names, titles, and wording you wrote stay as they are.

### Set rules for your office

**Office rules** on the Workflows tab holds what your office wants the same everywhere. Open **Details** to see how the rules apply. Set them once and choose **Save rules**:

- **Universities to compare with**
- **Years**
- **Length of the written paragraph, in words**
- **Sections every report must have**, one title on each line
- **Word template**, a .docx file. A Word report uses the template’s styles and keeps the text and pictures in its headers and footers. It leaves out the template’s body text.

**Save rules** updates only the fields you change. You can return with Back or Forward and save a new edit while an earlier save finishes. To remove a rule, empty its field and choose **Save rules**. If you changed the rules in another window, open **Office rules** again first. **Details** explains how to apply the rules to a workflow.

On an editable workflow card, open **⋯ → Change steps**. Choose **Use office rule** beside a year, a length, or a list of universities, and tick **Use the office’s sections and Word template** for the report. When that is ticked, a choice of universities to compare with also starts with yours, and you can still change it. **Change** or **Ask each time** takes a value back from the rules.

The form shows what comes **From your office rules**. If a workflow needs a rule your office has not set, the form asks for it for that run. Opening a workflow file never changes your rules.

The next run follows a changed rule. Earlier results stay as they were, and **Details** on a result names the rules it used. A section your office requires and a report lacks appears as a heading, marked as still to be written. Numbered headings, macros, and links to other places in a template are not taken over. If a file cannot be used as a template, the page says why and saves nothing.

## Save and share your work

Save a search to run it again, or keep individual records for a reading list.

A saved search keeps its settings, so running it reads the sources again. A saved report, grant plan, or comparison keeps its content and takes little room on your computer. Search results and comparisons you did not save are gone after you quit Conceptions. If the app ended unexpectedly, they are cleared when it next starts.

If the window’s storage fills up, you can keep working with your selection. The notice tells you how many records the window can restore after a reload. If you see **Earlier selection** after a reload, the latest selection did not fit. Open the selection bar to check which records were restored. Update the checks or choose **Clear** to start again. Restored publications keep their partial-match labels. If the window restores records with fields missing, refresh the selection before saving or exporting.

In a PDF, table headings repeat on later pages and rows stay whole. In Word, captions and notes stay with the table. Wide columns have room. A table with more columns than the page holds continues in parts, each with the row names. Numbered references open their table. A short **Data and method** section stays with the preceding content when it fits. A chart on its own in a printed brief can use the full page width. Text can fill the page before a tall figure. Reports you arrange by hand keep your order.

In grant reports, field charts and tables name the classification they use. Grants that give their field in another classification count separately from those that state no field.

In saved briefs and department changes, captions appear below figures and tables. Dates are written in words. In **Strengths by field**, the grant figures have their own table. **Data and method** explains the publication shares.

In a finished workflow, open **More ways to save → Save as PDF** to save to the Desktop. The result names the saved file and offers to open it or show it in Finder or File Explorer. If the Desktop cannot be written, it explains where it saved the file instead or why the save failed. When a long report name needs shortening, a year range at the end stays with the saved file.

### Keep searches you will run again

Choose **Save → Save this search** in **Grants**, **Funders**, **Outputs**, or **Metrics** and give the search a name. In **Account → My searches**, you can also star a **Recent** entry to move it to **Saved**.

Choose **Compare** beside a saved grant search in **Account → My searches** to open it next to the search on screen under **Analytics → Compare searches**. The search you had stays in the comparison. If it is still running, it stops and keeps what it has read. Comparing does not change the saved search’s last check. You can also ask Chat, Intelligence, or a connected assistant to compare a saved search by name. The reply uses the same shared and unique counts as **Compare searches** after the earlier results reopen.

Choose a saved grant or output search in **Account → My searches** to run it again. A grant search keeps the text filter saved with it and uses it as the results arrive. While it runs, you can read the last check date and count, or choose **Stop**. A search from someone else's link asks before it runs. Open a saved funding call search from **My searches** to see its calls if they are still open, or its settings in **Find funding**. Choose **Search funders** to run it again.

To reopen an earlier question in **My searches** while **Intelligence** is working, choose **Close**, wait for the answer or choose **Stop**, then select the earlier question again.

A saved search shows the number of grants, with yearly records of one grant counted once. A recent search can reopen results still in the window. **Show earlier searches** reveals more of the history stored on this computer. Use **Rename** to distinguish similar searches. **Clear history** leaves starred entries in place.

### Check for new results

Under **Account → My searches**, choose **Check for new results** on a starred grant, output, or funding call search. If **Replace current search?** appears, choose **Cancel** to keep your current work.

Saving a search with results can set the baseline for comparison. Without a baseline, the first successful check sets one. If you see **First check recorded**, check again later to see new grants.

The count shows first appearances. Choose **Change table** to see which records are new, newly indexed, revised, or missing. Filter by category and choose **CSV** or **One-page summary** to save the changes. After a check that read only part of a publication source, **My searches** shows that source with **(partial)**. A partial check cannot tell you whether a missing record was removed. If the earlier check read only part of a source, records first seen now are listed under coverage as **cannot tell**, not as new. **Updated** marks changed records, including those whose abstract was added, changed, or is no longer given, and **Returned** marks those back after an absence. Choose **Filters → Show only new grants** for awards or **Show only new** for calls and outputs. In publications, **Show all results** brings earlier matches back.

Choose **Stop** to interrupt a check. If you stop before anything arrives, the saved baseline stays in place. A partial check can update the baseline with the records found. For grants, the check shows counts by source. If a source gives no total, the number left to read is unknown. If no sources respond, the previous baseline stays in place. For a failed or incomplete check, choose **Try again** on the saved check when offered. If a publication search has expired, choose **Search again**. If you edited the query, return to **My searches** to check the saved version.

If a setting is unavailable, **Run with available settings** starts a separate search and leaves the saved check intact.

In conversation, “What changed in my saved search River restoration?” compares results and updates the last check. With a connected assistant, the change counts and **Undo** stay above the results when the check finishes. “Refresh my saved search River restoration” shows current results without moving that comparison point.

### Save records and share the evidence

Choose **More → Save** on a record or **Save selected → Add to Saved results** for a group. If some records could not be read, the rest are saved and the list names what was left out. Open **Account → Saved results** to revisit a record or its source. Choose **Save as CSV** or **Save as JSON** to keep identifiers and source links. Use **Share list** to share the saved records together. Saved publications also offer RIS and BibTeX. Ticked **Creative outputs** save and share in the same way.

Choose **More → Share** on a record, **Actions → Share** on a selection, or **Share** on a search in **My searches**. Check the text before sharing an abstract. When available, **Copy link** shares the settings of a search in **My searches**. If you open a search link in a browser, it reaches the running desktop app. Review the search and choose **Run search**. If the browser asks you to quit and reopen Conceptions, reopen the app and try the link again. Use **Copy as text** for a long selection or **Email** to open a draft.

On an open grant, **More → Share → Email** puts only that grant in the draft. Your other selections stay ticked. When you return to Conceptions, press **Enter** on **Share** to open the menu again. If you press `/` to start a search while the draft opens, **Enter** runs your search.

## Assistant connection

Connect your desktop assistant to search, select records, and prepare comparisons in the Conceptions window.

### Connect your assistant

1. Open Conceptions from **Applications** on a Mac or the **Start menu** on Windows. For Claude Desktop, choose **Account → Connect Claude** and read the result there. You can also choose **Account → Compare studies → Connect assistant**. On first use, install the extension when it opens in your desktop assistant. If you closed the prompt before installing, reopen **Account → Connect Claude**, choose **Reinstall the Claude extension**, then choose **Install** in Claude Desktop. On Windows, if Claude does not open the file, open Claude’s **Settings**, choose **Manage** next to **Extensions**, then **Advanced settings** and **Install Extension**. Choose **Conceptions.mcpb** from the folder Conceptions opens. If the folder didn’t open, paste `%LOCALAPPDATA%\ai.instats.conceptions\Connect\Conceptions.mcpb` into **File name** and choose **Open**.
2. For an assistant that needs manual setup, open **Details** in **Compare studies** and look under **Manual setup**. Choose **Save assistant configuration** and add the saved configuration in that assistant. The file includes the path to the installed app.
3. Ask the assistant to search for grants on a topic. Work appears below the search bar with **Stop** and **Undo**. Connect again after quitting.

Use **Turn off connection** in **Connect Claude** or at the foot of **Compare studies** to end access. In **Compare studies**, you can leave **Details** expanded and Chat open. Reconnect if you move or update Conceptions.

### Ask your assistant to work in this window

Ask it to compare Melbourne and Monash on ARC grants by year, then open a year count to read its grants. Or ask it to find funding calls. **Next** offers questions about the result.

Ask it to open a grant or paper to read the whole record. A long record arrives in parts, and the assistant can ask for the next one. A long search goes on in the window while the assistant waits. If the assistant stops early, ask it to collect the result. It can also select grants it read in the list, in a chart group, or in a comparison made from the current search.

For a checked answer, select grants or papers of one kind. Ask your assistant about them. Review the first question and the records in **Intelligence**. Choose **Not now** to decline without changing your checks. **Allow** sends the question and evidence to the service selected under **AI**. It also allows later checked questions and their evidence until you disconnect. If the assistant selects different records, they replace your checks. Any unsent text in **Intelligence** stays in the box and is left out of the request. For mixed records or papers with metrics, ask directly in **Chat** or **Intelligence**.

If a connected assistant can’t filter grants by two universities together, ask it to look up each university separately by its full name and combine the grants in one report.

### Stop or undo assistant work

A request about results waits until the search has finished. If you go back to another page meanwhile, the search goes on and is shown again for the answer. Choose **Answer now** on the activity line to let your assistant read what has been found so far. **Details** says how much that was.

Choose **Stop** on the activity line to stop the task while staying connected. Choose **Undo** before another change to restore the previous search, filters, order, and selection. Saved searches and reports stay saved.

## Method

Use **Method** to document what was searched and which records support a result.

### Check how a result was produced

Open **Method** and choose a **Section**. Choose **Grants** for terms and source outcomes, **Metrics** for calculations and coverage, or **Chat** for the question and records cited. If a section has no results yet, run the task in its tab first.

For an open grant plan, **Grants** shows the date each source was checked in your computer’s time zone.

Choose **Copy method summary** for text you can paste into a report or **Save method record (JSON)** for a separate file. If a source returns grants and then fails before it finishes, Method shows **Partly complete**. After a successful **Try again**, the source row gives the new status, count, and any warnings from that read. The JSON keeps the state reported by the source.

For NSF, NIH, and Europe PMC, the terms are the query that was sent. An unquoted word is shown in both its singular and plural when that source matches the letters exactly.

## Tour and navigation

If you leave a tab while it opens, **Forward** can return to it while it is still loading. The tab occupies one place in the window’s history, including when **Visualize** chooses the first view.

If a search has dropped out of the window’s history, **Back** and **Forward** pass over it to the next page they can restore. They keep your **Method** section and can reopen held comparisons and funding searches. In wide Funders and Researchers tables, you return to the columns you reached. Returning to **Saved results** shows the latest list.

Use **Tour** to learn the controls with an example or your own results. You can keep Chat open while you take it.

The arrows **‹** and **›** left of the tabs go back and forward through what you looked at, with its filters and place on the page, as do **View → Back** and **Forward**, Command [ and ] on a Mac, and Alt+Left and Alt+Right on Windows. Choosing a tab opens it at its top, and **‹** returns you to the place you left. In **Who is funded**, those Windows shortcuts move the column when its heading has focus.

Earlier grant searches reopen with their filters, sort order, and checked records. Conceptions keeps up to 1 GB of results for all open windows together. The window keeps up to 12 earlier views. An older grant search can still reopen from the server. When its result has been released, or a search also needs other results the window has released, Conceptions searches again with the same settings and shows a notice. You can still go forward when it finishes. Reloading the page while a search is still reading runs it again with the same settings. A refined list of publications returns with the pages you had opened.

**Back** closes the window you opened last, then shows the page as you left it. Text you typed and did not send returns with its page. An assistant's work, a report being prepared, and **Undo** go on while you look around. A pending choice stays with the request. If you move while a report is being prepared, choose **Open report** in the reply to see it with the table and settings you asked for. A search you left with **Back** also goes on until you start a new one. Then it stops and keeps the grants it has. Choose **Continue** there to read only the sources it had not finished. The arrows reach back 48 steps and the last 12 searches before the open one. Steps older than that are left out.

The views a run shows by itself are not steps of yours. After a run, one **Back** returns to where you chose **Run**, and **Forward** brings the result again. A tab you open while it runs is your own step and stays. If you go **Back** past a run that is still working, it asks before it takes its results back.

### Learn a tab or present your results

Choose **Tour → Tour of Conceptions** for the highlights or pick a tab tour. The opening tour has eleven stops. With grants on screen, it draws the world map, the funding flows, the network, and the yearly chart from them. The other stops, and any view your results cannot draw yet, show a picture of the app with a line that starts with “Example”. At the last stop, choose **Open the example report** to read a whole report made by the app. It opens without a search or a connection. **Close** or Escape returns to the tour. The same report opens in **Workflows** with **See an example report**. The tour does not start a long reading or ask an AI by itself. When it ends, your own view returns. Before your first search, choose **Run the example search** for a live search or **Type my own**. To stop the live search, choose **End tour**, then **Cancel**. Reopen the tour to use the results already received. Move with **Next** and **Back**. If you hold Enter on **Next**, release it and press again to choose the next action. Press Escape to leave. In the **Researchers** tour, choose **Try the example proposal** to see matching in action.

Choose **Account → Present with larger text** to enlarge the text for a shared screen.

## Privacy and recovery

In the Account menu, hover over a shortened Instats AI email address to read it in full.

Use **Account** to manage the information Conceptions keeps on this computer.

### Know what the app sends

When you open the Mac or Windows app, it checks GitHub for a newer version. This check sends no search terms or records.

A saved API key goes only to its service. **Test connection** sends a short example. For OpenAI and xAI, the app asks the service to store responses so it can continue the conversation.

**Keyword (no AI)** sends search terms to the sources you chose. When nothing found matches the whole search, words the app doesn’t know go to OpenAlex with the search’s other main words, to find a likely spelling. AI search planning sends the query to your chosen service. In **Plan a grant from an abstract**, **AI-assisted** sends your abstract and details of the grants, people, papers, and calls it finds to your AI service. **Word search (no AI)** builds the plan without an AI service. Both send search phrases to funders and publication sources. **Chat** and **Intelligence** can send the question, recent conversation, search terms, and relevant evidence, including identifiers from checked groups you leave out of a report.

A researcher report can send award titles, abstracts, names, and chart figures for a summary. **Find funding** sends topics to call sources. With an AI model connected, a search for an applicant also sends quoted rules of the calls with the kind of applicant, host country, type of organization, whether a university is public or private, and a person’s career stage. **Run comparison** can send the departments and universities you entered with their country, any parent unit, and the years, to find other names of those departments. Conceptions checks citizenship and permanent residence locally and leaves those details out of the AI request.

### Manage local information and reconnect

Open **Account → Profile** to save a name, institution, and ORCID iD for empty fields in **Researchers** and **Find funding**. Under **Settings → Publication sources**, check source links and credits. **Why Conceptions?** explains the project.

Open **Account → About Conceptions** to check the installed version. If an update is available, the **Download** button shows the new version number. Choose it to download the installer for your computer, then quit Conceptions. On a Mac, open `Conceptions.dmg` and drag Conceptions into **Applications** to replace the earlier copy. On Windows, run `Conceptions-Setup.exe`.

Before choosing **Settings → Clear searches, saved results and settings**, export anything you need. This removes your searches, saved results, saved reports, preferences, profiles, and groups from this computer. Files you exported remain. It also clears the current window’s search, checked records, and Intelligence draft. Delete conversations in **Saved chats** and manage keys separately in **Sources and APIs**.

If **Server offline** appears, choose **Try again** once the connection returns. If the app couldn't finish loading, choose **Reload**. If a message says Conceptions could not finish a request on this computer, something it needs there, such as a file or folder, could not be read or saved. Try again.

If the file of a saved workflow, run, report, grant plan, or comparison is damaged or missing, its row says **Could not be read**. The others open and run as usual. Choose **Remove**, then **Remove for good**, to take it off the list. Removing a saved comparison removes its earlier revisions too.

### Reload a desktop window

If the desktop page stops, Conceptions reloads once. If it stops again soon, choose **Reload**. The grants, publication pages, and other outputs still held by the running app reopen without asking the sources again, even if the page lost its **Back** entry. A finished Outputs list returns to the selected type and sort order. Conceptions reads any unfinished publication or output search again, and **Cancel** stops it. **Analytics** and **Visualize** open at the view and display you were on, with the subject under **About**. A view that needs a source opens with its button. The open report, Chat conversation, and draft can return too. Edit the draft while Chat says **Reading the conversation…** and the edits stay. A later visit drops the draft. Use **Saved chats** for earlier conversations.

**Back** starts a new search when the earlier results are no longer held. So does a reload while a search is still reading. A search still reading when the app closed is offered at the next start: choose **Run search**, or **Not now**. If you close a window while its workflow is running, the app ends the run after a few minutes.

### Report a bug

When you run into a bug, problem, or error, choose **Report a bug** at the foot of **Chat** or under **Account → Report a bug**. Your email app opens a draft message addressed to the Conceptions team with room at the top to describe the problem and, if it helps, add what you searched for. Below that, Conceptions includes only technical details: app and system versions, the open tab and view, source and AI status, recent error codes, and recent steps. It never includes your search words, pasted abstracts, API keys, tokens, Chat messages, notes, plans, account name, or local file paths.

Conceptions sends nothing on its own; you review and send the message in your email app. If you use webmail or have no email app set up, choose **Copy the report** or **Save the full report** from the notice in the window. **Save the full report** keeps every detail, including steps that did not fit in the email link, in a plain text file (`Conceptions bug report DATE.txt`). The desktop app saves it to Desktop, Documents, or Downloads and shows the location, or asks where to save it. In a browser, the file downloads. Closing the notice clears the report from memory. To report a security problem privately instead, follow the steps in [Privacy and security](../SECURITY.md).

### Local intelligence

Open **Account → Settings → Local intelligence** to check available classifications. Source labels and field mappings work without a download.

Choose **Download** to install the optional model (about 1.2 GB). Use **Retry download** after an interruption. Once it says **Installed**, run a fresh grant or publication search. The model scores eligible records automatically on your device, using at most half of your processor cores. You can leave **AI** unset. Earlier search results stay unchanged.

The labels the model has worked out stay on your computer for next time, so the same text is not read again. **Classification cache** shows how much room they take, and **Clear** removes them.

The model can suggest UN Sustainable Development Goals, broad OECD FORD fields, and ANZSRC FoR divisions on eligible records. Select the FoR edition you need. Each edition has its own scoring rules. The evaluation of FoR 2008 suggestions for publications used labels mapped from FoR 2020.

For grants, the FORD evaluation used CORDIS subject labels and mapped ARC fields and UKRI subject areas to FORD. It also used NSF directorates and NIH funding as proxies for research fields. These proxies can miss fields in a grant that spans several disciplines. For publications, the evaluation used OpenAlex subfields mapped to broad FORD fields.

The model needs a title and an English abstract, and it checks the language of that text itself. A record that carries a non-English language tag is skipped and keeps its source labels and mappings. Labels the model suggests stay marked as inferred. You can still ask about any record in English or Spanish.

In a publication search, the model can suggest labels only for papers with a DOI that OpenAlex confirms it does not index. A missing DOI, a failed lookup, or a low score can leave a paper without a suggestion.

To [check suggestions](#group-records-by-goal-or-field), open **Classifications** above the results or beside the selection count. Choose a scheme and compare counts with and without inferred labels. In **Grants → Details**, look for **Inferred goals and fields**. The [validation table](https://github.com/mzyphur/Conceptions-downloads/blob/v3.0.0/docs/sources/field-classifications.md#reference-samples-for-the-local-model) combines labels across each sample. For a single label, open its count in **Classifications** and check the evidence.

Back in **Local intelligence**, **Remove** deletes the download. Under **Classification cache**, **Clear** frees space while keeping the installation.

## Mac and Windows

**Open** and **Save** wait for the desktop app to check its local server. If the check takes a while, a message appears and the operation continues when the server is confirmed.

The start page scrolls after the opening animation. Press a key to skip the animation.

### Use the Mac window and menus

Use the Mac menus to change the view or leave work open for later.

Choose **View → Enter Full Screen**, **Zoom In** (Command with + or =), **Zoom Out**, or **Actual Size**. Conceptions keeps the text size you choose for the next time you open it. **Conceptions → Settings…** opens the same settings as **Account → Settings**.

**Window → Close Window** keeps the app running. Click its Dock icon to return. **Conceptions → Quit Conceptions** ends the session. Saved searches, results, and your profile stay in the app across quits and updates, separately from an ordinary browser.

### Use the Windows window and menus

The menu bar sits at the top of the Conceptions window.

Choose **View → Enter Full Screen** (F11), **Zoom In** (Ctrl with + or =), **Zoom Out** (Ctrl+-), or **Actual Size** (Ctrl+0). The text size you choose is kept for the next time you open Conceptions. **File → Settings…** (Ctrl+,) opens the same settings as **Account → Settings**. **Help → Conceptions Help** (F1) opens this guide at the part about the view on screen, and **Help → About Conceptions** shows the version.

If the page stops and Conceptions rebuilds its window, the menu bar and your text size come back with it. If the page stops again and offers **Reload**, choose it to return to your work.

Closing the window ends the session, as does **File → Exit**. Opening Conceptions again while it is running brings its window to the front. The window reopens at the size and place you left it, on a screen that is connected.

Web links open in your default browser. To remove the app, open **Settings → Apps** in Windows and uninstall **Conceptions**. Your saved work stays on the computer unless you tick **Delete the application data** in the uninstaller.

### Speak into a text box

Open **Account → Settings**. Under **Dictation language**, choose the language you'll speak, such as Spanish. If offered, choose **Download** to install speech files.

Choose the microphone (**Start dictation**) in a search, proposal, **Chat**, or **Intelligence** box and, on a Mac, allow microphone and speech recognition access when asked. Choose **Stop dictation** and correct the draft before submitting. If access is blocked, use **Open System Settings** (on Windows, **Open Settings**) when offered or continue typing.

On Windows, dictation offers English and Spanish. The first time, choose **Download** to fetch the speech files (about 141 MB, once for both languages). The download keeps going while data arrives. **Stop** cancels it and you can start it again later. On both systems your voice is recognized on your computer and is never sent anywhere. Windows has one microphone switch for all desktop apps: **Settings → Privacy & security → Microphone → Let desktop apps access your microphone**. Dictation ends by itself a few seconds after you stop speaking.

If the speech files can't be downloaded, on a Mac or Windows, try again later or type your question. **Details** in the message shows what the computer reported.

## How figures are calculated

**Counts and coverage**

- The count shows distinct retrieved grants after filters.
- Source totals refer to the term the source received and come before the list filters. Some sources limit retrieval.
- The selection includes checked grants hidden by filters and results from other tabs or searches.
- A link is shown when a source states it. A paper counts once, however many of the grants list it. Yearly records of one project count as one grant.

**Grants, funders, and calls**

- NIH records from different years can belong to one project.
- Total award adds comparable amounts reported for the grants.
- Total funding adds comparable amounts reported for the grants.
- Grants counts distinct research awards from this search.
- Grants in a country counts research awards held there: those with a stated lead or awardee organization there, or funded by one country's national funders when no lead or awardee organization is stated. Partner countries get no share of an award or its funding. An award with neither is counted under Country not stated, so every award is counted once.
  A project whose records name more than one lead country is counted under Country not stated.
- Median award is the middle amount in a group with at least two comparable amounts.
- Each listed ORCID iD or source person ID counts as one person. Names without an identifier are listed separately, grouped by name and award organization.
- Grant names the research awards linked to the publication.
- Linked publications counts distinct works linked to the funder's grants.
- Publications per grant averages linked works across grants with checked publication links.
- Days left uses each deadline's stated offset or time zone, waiting until the day ends everywhere when no zone is stated.

**Publications and citations**

In **Metrics**, **Top 10%**, **Open access %**, **International %**, and **Industry %** each count only papers with a known value for that measure. Check **Details → Figures read in part** when available.

- For each work, divide indexed lifetime citations by the mean lifetime citations in its OpenAlex primary subfield, publication year, and work type.
- The local calculation requires two complete calendar years after publication.
- OpenAlex’s own FWCI uses the publication year and the next three years.
- Mean FWCI averages the available field-weighted citation ratios.
- Publications counts distinct works in the cohort.
- Citations counts citations to publications in the cohort.
- Citations per publication averages the available citation counts.
- Top 10% is the share of publications with a top 10% citation flag for their field, year, and type.
- Top 10% flags a publication among the top 10% cited in its field, year, and type.
- Top 1% flags a publication among the top 1% cited in its field, year, and type.
- Percentile is the percentage of works in the same field, year, and type with fewer citations, counting half of the ties.
- Open access % is the share of publications available to read without a subscription.
- Open access gives the reported access status of the publication.
- International % is the share of publications with authors affiliated in two or more countries.
- International collaboration means the publication has authors affiliated in two or more countries.
- Industry % is the share of publications with two or more affiliated institutions including a company.
- An h-index of h means the profile has h publications with at least h citations each.
- Total works counts all publications in the researcher's indexed profile.
- Year is when the work was published.
- Journal names the publication venue.
- Country is the location reported for the institution or publication affiliation.
- Two-year mean citedness averages last year's citations to works the journal published in the preceding two years.
- Subfield quartile places the journal in one of four groups by two-year mean citedness within its subfield.

**Maps and topics**

- Where funding goes: a circle’s area shows how many distinct grants an organization in that place holds. Partners are listed apart.
- Where research is done: a circle’s area shows how many distinct papers have an author who works in that place. A paper with authors in several places counts once in each and once in the total.
- Who works together: a circle’s area shows how many distinct grants a place shares with others, and a line’s width how many two places share. With Organizations listed, they show only the grants of the pairs in the list. A grant its source lists once a year counts once.
- Titles and abstracts place similar work together. The optional model compares their meaning on this computer.

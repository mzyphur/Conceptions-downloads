<p align="center">
  <img alt="Conceptions, powered by instats.ai" src="../images/banner.png" width="100%">
</p>

# Conceptions for a university or research office

Conceptions runs locally on each staff member's Mac or Windows computer, connects directly to public research registers, and keeps local registers, saved work, and API keys under that person's own account. Qualifying universities can deploy and use it free for teaching, academic research, grant development, research management, and internal administration.

## What a research office can do with Conceptions

- **Map institutional funding and strengths:** Open **Visualize → Funding flows → Who is funded** to break down any university's grants across funders, topics, schemes, people, and years without running a search first, **Funders and schemes** to compare typical award sizes and durations, **Partners to consider** to find active collaborators, and **Strengths by field** to compare relative field shares beside peers.
- **Support grant development:** Sort open calls with quoted eligibility rules and past scheme awards (**Find funding**), match draft proposals to researchers across retrieved grants (**Researchers**), and build partner-by-theme tables of who can do what for large or consortium bids (**Account → Compare → Capability on a theme → Consortium**).
- **Compare and prepare briefings:** Compare any set of departments, universities, or researchers on publications, citations, and grant funding where the sources hold it (**Analytics → Compare**), run department comparisons from paper addresses or from staff lists with explicit coverage (**Compare units**), track what changed between saved revisions, prepare checked **One-page brief** handouts before meetings, and build Word, web-page, or desktop **PDF** reports from views that offer **Save → Report…** or by asking for specific maps, funding diagrams, and collaboration pictures in words.
- **Support assessment, integrity, and creative schools:** Reconcile school creative output registers locally (**Creative outputs**), check open-access compliance and retractions across funded papers (**Actions → Check open access**, **Actions → Check for corrections and retractions**), check reviewer conflicts, and assemble ANZSRC FoR assessment packs (**Account → Assessment evidence**).

See [What you can do with Conceptions](WHAT-YOU-CAN-DO.md#research-office) for step-by-step workflows by role.

## Installing for staff without administrator rights

Both desktop installers bundle their own Python runtime, so staff do not need Python or developer tools installed.

| Platform | Install and local storage |
|---|---|
| **Windows** | Windows 10 or 11 (64-bit x64). [Download Conceptions-Setup.exe](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions-Setup.exe) and run it; it installs per user with **no administrator rights**. App data stays in `%LOCALAPPDATA%\ai.instats.conceptions\` (outside the roaming profile). Uninstall from **Settings → Apps**; saved work stays unless **Delete the application data** is ticked. The installed app is checked on Windows Server 2022, not yet on a Windows 11 PC. |
| **Mac** | Apple silicon (M1 or later, macOS 14 or later; Intel Macs are not supported). [Download Conceptions.dmg](https://github.com/mzyphur/Conceptions-downloads/releases/latest/download/Conceptions.dmg) (signed and notarized), open it, and drag **Conceptions** to **Applications** (or to `~/Applications` if `/Applications` is locked). App data stays in `~/Library/Application Support/Conceptions/` (launcher logs and fallback reports in `~/Library/Application Support/ai.instats.conceptions/`). |

Under the [Conceptions Noncommercial License](../../LICENSE), a qualifying university may deploy unmodified copies internally to its staff, students, and appointed researchers, including on managed devices, provided notices remain intact and users receive the license terms.

## What stays on the computer and what leaves it

Conceptions' local server listens only on `127.0.0.1` and never exposes a network port to other machines.

| What stays on the computer | What leaves the computer |
|---|---|
| **Keys and tokens:** Saved only in macOS login Keychain or Windows Credential Manager (never in app files, logs, exports, or saved searches; refused if system credential storage is unavailable). | **Public source queries:** Search words, filters, and identifiers go over HTTPS to the public grant, publication, output, and call sources you select. When nothing found matches the whole search, words the app doesn't know go to OpenAlex with the search's other main words, to find a likely spelling. Each optional source key goes only to its own service. |
| **Saved research work:** Saved searches, saved results, profiles, applicant groups, saved chats, interactive reports, saved unit comparisons, and accepted school creative registers stay in local app storage until deleted. | **Optional AI requests:** Only when an AI service is connected, directly over HTTPS to your chosen provider. A question or AI task sends your words, selected public records, and relevant conversation. Two tasks also ask the AI without a question from you: a **Find funding** search for an applicant sends quoted rules of the calls with the kind of applicant, host country, type of organization, whether a university is public or private, and a person's career stage, and **Run comparison** can send the departments and universities you entered with their country, any parent unit, and the years, to find other names of those departments. A command-line tool may also send its own local instructions; see [Connect an AI service](../USER-GUIDE.md#connect-an-ai-service). |
| **Sensitive local inputs:** Applicant citizenship and permanent residence are checked locally in **Find funding** and excluded from optional AI eligibility checks. Creative registers are never uploaded. | **Automatic checks:** At launch, one GitHub HEAD request checks the latest version (no search terms, records, or keys). When used, ARC project titles are normally checked daily. NHMRC and MRFF workbooks, NIH’s iEdison patent list (without a saved USPTO key), and the ROR place list are normally checked weekly. It can resume an ARC check or retry a missing NHMRC or MRFF list sooner. These checks send no search terms, records, or keys. |
| **Optional on-device models and voice:** The optional local classification model (about 1.2 GB, SHA-256 verified) and Mac/Windows dictation run entirely on the device. Dictation audio is held in memory only and never saved or sent. | **Connection tests:** **Test connection** sends one short synthetic exchange to the chosen AI provider with no access to searches, reports, or other keys. |

For full technical details on key storage, assistant pairing, and local files, read [Privacy and security](../../SECURITY.md).

## Using AI with an institutional key

Core search, maps, comparisons, metrics, and exports work without an AI account, so an office can deploy Conceptions immediately without waiting for AI provisioning.

1. **Add an institutional or personal API key:** In **Sources and APIs → Your keys (optional) → AI services**, choose **Add key** beside **Instats AI** (**Instats 7.3 min**, **mid**, or **high**), OpenAI, Anthropic, Google Gemini, xAI, or Mistral. Paste the key, choose **Save**, then **Test connection** to verify access without sending research data. In **AI**, select the provider and choose **Connection → API key** if offered.
2. **Or use a signed-in command-line tool:** Staff whose university already provides access through Claude Code, Codex CLI, Grok Build, Mistral Vibe, or Antigravity CLI can select it in **AI**. Conceptions asks command-line tools to answer without file edits or web search.
3. **Check retention terms before sending drafts:** Each provider's institutional retention and billing terms apply. For OpenAI and xAI, Conceptions requests response storage so follow-up turns continue under that account's data controls. Advise staff to review the selected provider in **AI** and their ticked records before sending unpublished abstracts or confidential drafts.
4. **Same verification on every provider:** With any provider, the app works out numbers and lists from the records. It checks each factual statement against the records before showing it and removes claims the check finds unsupported. [Where the data comes from and how answers are checked](DATA-AND-CHECKS.md#how-an-ai-answer-is-checked-before-you-see-it)

## Free use terms in plain words

This summary is a plain-language guide; the [Conceptions Noncommercial License](../../LICENSE) governs use.

- **Free for qualifying universities:** A university recognized by its relevant education authority (public or private) may install, deploy internally, and run unmodified copies free for teaching, academic research, grant development, research management, and internal administration across its staff, students, and appointed researchers.
- **Free for governments, nonprofits, and charities:** A government or government agency at any level, including a public research funder, and a nonprofit organization or charity recognized under the law that applies to it may use and deploy unmodified copies free for their own noncommercial work. Contractors, for-profit subsidiaries, and government-owned businesses do not qualify by affiliation alone.
- **Industry-sponsored research:** University-led research with industry sponsorship remains eligible as long as the university retains academic control and the right to publish (subject to ordinary confidentiality and patent review). The commercial sponsor receives no right to use the software.
- **Free for individuals:** Anyone may use Conceptions free for personal, noncommercial study and independent research.
- **When prior written permission is needed:** Business use (including internal commercial evaluation), paid consulting or client services (even when performed through a university), and use by separately incorporated affiliates, spinouts, or other organizations that do not qualify require prior written permission from Instats Holdings Pty Ltd. Other organizations may request institutional permission without any presumption that a fee will apply.
- **Your work stays yours:** Instats claims no ownership of your inputs, registers, or reports. Optional AI or API services and public source records remain subject to their own terms.

Questions about institutional deployment or permission can be sent to [conceptions@instats.org](mailto:conceptions@instats.org).

## Repeatable workflows for your office

Open the **Workflows** tab to run a saved multi-step task with one form and produce a checked Word, web-page, or desktop **PDF** report. Five [workflows](../USER-GUIDE.md#workflows) come with the app:

- **Research environment** gathers grants, outputs, partners, and gaps for a university and topic beside comparison universities.
- **Funding options for a topic** compares funders and schemes and lists open calls separately.
- **Strengths beside other universities** compares universities’ publication shares by field in two periods and names the fields where your share is higher.
- **Partners on a topic** shows which organizations already publish with your university on a topic, and which active ones do not yet.
- **Track record for a call** assembles one researcher’s papers, grants, local career details, checks before sending, and a full appendix.

You can also make your own, share them, and set rules for the office:

- **Turn finished work into a workflow:** After a finished request in **Chat** or **Intelligence**, choose **Make this a workflow** under the answer. Review the steps, choose which values stay fixed and which are asked each time, and choose **Save** without running anything.
- **Set office rules once:** Open **Workflows → Office rules** to set shared years, comparison universities, paragraph word length, required section headings, and a `.docx` Word template. Updated rules apply to future runs of workflows that use them. Earlier saved reports stay as they were.
- **Share across staff:** Open the **⋯** menu on a workflow card and choose **Save as a file** to hand a plain JSON workflow file to colleagues, who choose **Open a file**.
- **Safe local format:** A workflow file holds only Conceptions' own steps, form blanks, and fixed settings. It holds no program code, API keys, search results, entered form values, or paths on your computer. Opening a workflow file runs nothing until the researcher fills in the form and chooses **Run** on fresh public records, and never changes the recipient's **Office rules**.
- **Local storage:** Saved workflows and up to 100 recent runs per workflow stay locally in the Conceptions app data folder (`saved-results/workflows/` and `saved-results/workflow-runs/`) with no API keys. [Repeat a piece of work](WHAT-YOU-CAN-DO.md#repeat-a-piece-of-work) · [Workflows](../USER-GUIDE.md#workflows)

Ready to try the app? Follow [Your first hour](FIRST-HOUR.md) or browse [What you can do with Conceptions](WHAT-YOU-CAN-DO.md).

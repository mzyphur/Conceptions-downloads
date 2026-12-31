# Privacy and security

## Search and saved information

Conceptions runs on your computer. When you search, the services you choose receive your query and the filters needed to find records. When a search has no full match, Conceptions may send unfamiliar words and other main search words to OpenAlex (`api.openalex.org`) for spelling suggestions. It skips this check for text it recognizes as prose or an abstract. The app saves search settings, results you choose to keep, your profile, and funding groups locally in browser or app storage.

While it is open, Conceptions answers only its own windows and an assistant you connect: at each start it makes a new random secret, and other programs and web pages that lack it are refused.

Saved chats can include questions, replies, citation checks, source records, and model names. Interactive reports built with **Save → Report…** keep their text, counts, record IDs, and pictures locally, without source records or API keys. **Save as PDF** prints report HTML in a hidden desktop web view with scripts and network access disabled. Saved chats, kept reports, saved comparisons, and creative registers stay on your computer (`~/Library/Application Support/Conceptions/` on macOS; `%LOCALAPPDATA%\ai.instats.conceptions\` on Windows) until you delete them. Desktop launcher and server logs (`launcher.log`, `instats-*.log`) and fallback saved reports stay in `~/Library/Application Support/ai.instats.conceptions/` on macOS and `%LOCALAPPDATA%\ai.instats.conceptions\` on Windows, with no API keys or tokens. Check exported reports and briefings before sharing them.

## Addresses Conceptions contacts

Conceptions uses HTTPS for requests to other computers. A saved key goes only to its own service. The app also talks to its own server on `127.0.0.1`.

| Task | Hosts |
| --- | --- |
| Grants and award details | `api.reporter.nih.gov`, `api.nsf.gov`, `api.usaspending.gov`, `gtr.ukri.org`, `dataportal.arc.gov.au`, `www.arc.gov.au`, `www.nhmrc.gov.au`, `www.health.gov.au`, `search.open.canada.ca`, `cordis.europa.eu`, `nwopen-api.nwo.nl`, `openapi.fwf.ac.at`, `nihr.opendatasoft.com`, `data.anr.fr`, `kaken.nii.ac.jp`, `swecris-api.vr.se`, `api.openaire.eu`, `api.crossref.org`, `api.openalex.org`, and `www.ebi.ac.uk` |
| Publications, other outputs, venues, people, and organizations | `api.openalex.org`, `api.crossref.org`, `api.datacite.org`, `www.ebi.ac.uk`, `eutils.ncbi.nlm.nih.gov`, `api.reporter.nih.gov`, `api.openaire.eu`, `api.semanticscholar.org`, `api.core.ac.uk`, `export.arxiv.org`, `zenodo.org`, `datadryad.org`, `api.figshare.com`, `unsworks.unsw.edu.au`, `api.uspto.gov`, `ops.epo.org`, `clinicaltrials.gov`, `www.isrctn.com`, `api.govinfo.gov`, `www.gov.uk`, `api.unpaywall.org`, `doaj.org`, `pub.orcid.org`, and `api.ror.org` |
| Funding calls | `api.grants.gov`, `api.tech.ec.europa.eu`, `www.ukri.org`, `www.grants.gov.au`, `www.arc.gov.au`, `www.nhmrc.gov.au`, `wellcome.org`, `royalsociety.org`, `nserc-crsng.canada.ca`, `sshrc-crsh.canada.ca`, `cihr-irsc.gc.ca`, `albertainnovates.ca`, `www.healthresearchbc.ca`, `frq.gouv.qc.ca`, `fhrifund.health.wa.gov.au`, `www.dfg.de`, `www.forskningsradet.no`, `www.aka.fi`, `www.nwo.nl`, `www.nordforsk.org`, `novonordiskfonden.dk`, `www.simonsfoundation.org`, `www.templeton.org`, and `www.volkswagenstiftung.de` |
| Source sign-in | `services.openaire.eu` for OpenAIRE and `ops.epo.org` for the European Patent Office |
| AI services and Instats account | `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `api.x.ai`, `api.mistral.ai`, and `instats.ai`. With optional Instats sign-in, AI and account requests also use `api.instats.ai`. |
| Updates, reference lists, and optional model downloads | `github.com`, GitHub release asset hosts (`release-assets.githubusercontent.com` and `objects.githubusercontent.com`), `zenodo.org`, `dataportal.arc.gov.au`, `www.nhmrc.gov.au`, `www.health.gov.au`, and `reporter.nih.gov` (within `nih.gov`, including `public.era.nih.gov`). macOS downloads optional speech files from Apple. |

Conceptions can also read public staff pages you choose and approved funding-call pages linked by official listings. Zenodo archive and Windows speech downloads may follow HTTPS redirects to the host serving the file. The Instats account window can open other `instats.ai` subdomains. Browsers, signed-in command-line tools, and connected assistants make their own connections.

## Keys and sign-in

Conceptions saves search-source keys, OpenAIRE refresh tokens, and AI service keys entered under **Sources and APIs → Your keys (optional)** in your Mac’s login Keychain or, on Windows, your account’s Credential Manager (this computer only, up to 2,560 bytes). If system credential storage is unavailable, the app does not save them elsewhere. Each key goes only to its service. Conceptions checks the address of every request it sends to another computer and sends it over HTTPS only.

You can use an OpenAI, Anthropic, Google Gemini, xAI, Mistral, or Instats key. API calls to Instats AI use the OpenAI standard and go directly to `instats.ai`. Saving a key makes no test request. **Test connection** sends a short example to that service without your research records. Removing a key cannot recall requests already sent. For OpenAI and xAI, the app asks the service to store responses to support follow-ups. This includes connection checks. Each service’s retention terms apply.

## Chat and Intelligence

When you ask a question, the provider you select receives the question and the evidence needed to answer it. Review your selection before sending sensitive material.

Two tasks also ask your connected AI service without a question from you. A **Find funding** search for an applicant sends quoted rules of the calls with the kind of applicant, host country, type of organization, whether a university is public or private, and a person’s career stage. Citizenship and permanent residence stay on your computer. **Run comparison** can send the departments and universities you entered with their country, any parent unit, and the years, to find other names of those departments.

- Conceptions runs your signed-in command-line tool on your computer and asks it to answer without editing files or running commands. The tool may send instructions from local files to its provider along with your question. Automations (hooks) enabled for that request may also process it. Conceptions doesn’t store the tool’s password.
- A multi-step request in Chat or Intelligence can search and select records in the window. To interpret the request, the chosen model can receive the current query, recent tool results, and the count and up to 25 record IDs for each checked group. This context can include groups outside a requested report. The app asks before saving a report or search you didn’t request when you chose **Send**. For a Word, web page, or PDF report, the desktop app tries the folder you named first, then the others among Desktop, Documents, and Downloads, and tells you where it saved the file. Conceptions treats text from public records as quoted material, but it can still influence which search the assistant tries next. The reply lists each step.
- In the Mac and Windows apps, Chat and Intelligence can show the verified report path locally. The save confirmation sent to the model omits the path. A connected assistant that saves a selection or comparison report can receive the full path. For a **Creative outputs** report it receives only a status message.

## Planning a grant

When you plan a grant, public sources receive search terms drawn from your proposal. With AI assistance, the selected service receives your abstract and any title you enter to suggest search phrases. It can receive the abstract again with batches of grant records to assess relevance and with the evidence used to suggest an approach.

## Connecting another assistant

Connecting a client gives it access to public records in the paired window. It can run searches, change selections, open records, and request reports. Keep the configuration private. Check the model and question shown in Intelligence before allowing checked answers. Approval applies to that pairing. Choose **Not now** to decline.

When a connected assistant requests a researcher report, Conceptions asks separately about the summary. **Allow** sends the selected researchers’ award titles, abstracts, names, and chart figures to the named AI service for that report only. **Not now** keeps the awards and charts without sending that material for a summary. **Stop** cancels the request.

To disconnect, choose **Account → Connect Claude → Turn off connection** or **Account → Compare studies → Turn off connection**. Quitting Conceptions or pairing a different window also ends the connection. A new launch requires a new pairing.

## Dictation

Mac dictation uses Apple's on-device Speech framework. Conceptions checks local recognition support and requires on-device recognition, with no network recognition fallback. Audio is held transiently in memory, never saved or logged by Conceptions, and never sent to an AI model. Only the resulting draft text can be submitted through the normal search or Send action. The app requests microphone access at first use. On some macOS versions it also asks for Speech Recognition access. Denial leaves typing usable. Capture stops on editing, submission, closing or hiding the app, sleep, audio interruption, or quit.

On macOS 26 or later, choosing **Download** asks macOS to fetch speech files for the selected language from Apple. Listing languages and checking availability never start a download. macOS manages the files and may share or retry a request. Stop cancels the app’s request. Only installed files are used for recognition. Downloading does not activate the microphone.

Windows dictation recognizes speech on the computer with the open-source whisper.cpp engine and OpenAI's Whisper `base` model, with no network recognition. Choosing **Download** fetches the model once over HTTPS from GitHub's Conceptions release page, following HTTPS download redirects. The app checks its size and SHA-256 hash against the values built into the app before keeping it in `%LOCALAPPDATA%\ai.instats.conceptions\speech-models`, and removes a file that fails the check. Listing languages and checking availability never start a download, and downloading does not turn the microphone on. Audio comes from the default microphone, is held in memory only, and is never saved, logged, or sent to an AI model or any network service. Windows has no per-app microphone permission for desktop apps: the switch **Let desktop apps access your microphone** in Windows Settings controls access. Capture stops on editing, submission, closing or hiding the app, a change of audio device, or quit, and a few seconds after speech ends.

## Checking for updates

At launch, the installed Mac or Windows app asks GitHub once for the latest release. It sends a HEAD request without search terms, records, or API keys. The check does not download or install an update. The [latest release](https://github.com/mzyphur/Conceptions-downloads/releases/latest) provides Conceptions.dmg for Mac and Conceptions-Setup.exe for Windows.

## Local reference lists and caches

- **Australian health award lists (NHMRC and MRFF):** The first search for NHMRC or MRFF checks both lists. Checks normally recur on the first search after a week, but a missing list can prompt an earlier retry. Conceptions downloads the official workbooks over direct HTTPS from `www.nhmrc.gov.au` and `www.health.gov.au` without sending search terms, records, or keys, and keeps the public index locally (`health-awards/` in the app data folder).
- **Place list and weekly ROR updates:** **Visualize** uses bundled organization and map outline data locally without calling any map tile server or external geocoder. In an installed app while in use, at most once a week (or on **Update now**), Conceptions checks Zenodo's ROR release series without sending search terms, records, or keys. When the list changes, it downloads the archive, checks its size and checksum, and keeps the updated list in `~/.cache/conceptions/places/` on macOS or `%LOCALAPPDATA%\ai.instats.conceptions\places\` on Windows.

### ARC project titles and selection outcomes

Conceptions refreshes the public ARC grant and title lists from `dataportal.arc.gov.au`. During searches it can send individual grant IDs to retrieve missing titles. ARC application outcomes use public reports from `www.arc.gov.au`. The title list (`titles.sqlite3`) and outcome reports stay in the ARC cache.

### NIH iEdison patent list

When **What came of it** checks NIH grants without a saved USPTO key, Conceptions can download the public iEdison patent list from `reporter.nih.gov`. Downloads stay within `nih.gov`, send no search terms, records, or keys, and recur at most weekly. The list stays in `nih-patents/` in the app data folder.

## Where files are kept

| Data | macOS | Windows |
| --- | --- | --- |
| API keys and tokens | Login Keychain | Credential Manager (this computer only, up to 2,560 bytes) |
| Saved chats | `~/Library/Application Support/Conceptions/chat-history/` | `%LOCALAPPDATA%\ai.instats.conceptions\chat-history\` |
| Kept reports and saved results (`reports`, `uses`, `grant-impact`, `abstract-plans`, `promotion-cases`, `peer-comparisons`, and `office-rules`) | `~/Library/Application Support/Conceptions/saved-results/` | `%LOCALAPPDATA%\ai.instats.conceptions\saved-results\` |
| Saved workflows and their runs | `~/Library/Application Support/Conceptions/saved-results/workflows/` and `saved-results/workflow-runs/` | `%LOCALAPPDATA%\ai.instats.conceptions\saved-results\workflows\` and `saved-results\workflow-runs\` |
| Exported report fallback folder (when the chosen folder cannot be written) | `~/Library/Application Support/ai.instats.conceptions/reports/` | `%LOCALAPPDATA%\ai.instats.conceptions\reports\` |
| Saved unit comparisons, capability results, call decision briefs, record checks, creative registers, field periods, and assistant pairing | `~/Library/Application Support/Conceptions/` (`unit-comparisons-v1.json`, `capability-sets-v1.json`, `call-briefs-v1.json`, and their `.d/` folders, `record-statements-v1.json`, `creative-registers-v1.json`, `field-periods/`, and `assistant-connection.json`) | `%LOCALAPPDATA%\ai.instats.conceptions\` (same file and folder names) |
| Australian health award lists (NHMRC and MRFF) | `~/Library/Application Support/Conceptions/health-awards/` | `%LOCALAPPDATA%\ai.instats.conceptions\health-awards\` |
| NIH iEdison patent list | `~/Library/Application Support/Conceptions/nih-patents/` | `%LOCALAPPDATA%\ai.instats.conceptions\nih-patents\` |
| Optional local classification model | `~/Library/Application Support/Conceptions/classification-models/` | `%LOCALAPPDATA%\ai.instats.conceptions\classification-models\` |
| Place list updates (ROR) | `~/.cache/conceptions/places/` (or `$XDG_CACHE_HOME/conceptions/places/`) | `%LOCALAPPDATA%\ai.instats.conceptions\places\` |
| ARC grant and title lists and ARC selection outcome reports | `~/.cache/conceptions/arc/` (and `arc/outcomes/`) | `%LOCALAPPDATA%\ai.instats.conceptions\arc\` (and `arc\outcomes\`) |
| Classification and embeddings cache | `~/.cache/conceptions/classification/` | `%LOCALAPPDATA%\ai.instats.conceptions\classification\` |
| Citation baselines cache (Metrics) | `~/Library/Caches/ai.instats.conceptions/metrics/` | `%LOCALAPPDATA%\ai.instats.conceptions\metrics\` |
| Speech recognition model | Managed by macOS | `%LOCALAPPDATA%\ai.instats.conceptions\speech-models\` |
| Desktop launcher and server logs (`launcher.log`, `instats-*.log`), window bounds, text size, last report folder, and temporary PDF files | `~/Library/Application Support/ai.instats.conceptions/` | `%LOCALAPPDATA%\ai.instats.conceptions\` |
| My searches, Saved results, Profile, funding applicants and groups, preferences, and window recovery | Browser or app web-view local storage | Browser or app web-view local storage |

On macOS, the ARC, place-list, and classification caches use `$XDG_CACHE_HOME/conceptions/` if configured. The development launcher keeps its own log in the app data folder.

The app tracks active sessions in `running/` under its app data folder. Command-line requests can use temporary files in the system’s temporary folder. The Claude extension is in `Connect/` under the app data folder on both platforms. Exports go to the folder you choose or your browser’s downloads folder. Word, web page, and PDF reports go to Desktop, Documents, or Downloads. Other prepared desktop exports can use the desktop reports folder above.

## Optional local classification model

The model is downloaded only after someone chooses **Download** in Local intelligence. The app manifest pins the HTTPS release on the Conceptions downloads page, the asset names, exact sizes, and SHA-256 digests for the encoder graph, weights, tokenizer, and classification heads. Requests follow HTTPS redirects to GitHub's release asset hosts. They send no search text, record data, account credentials, or provider keys.

Conceptions checks the files before moving them into use and checks them again before opening the model. Incomplete downloads stay in a staging directory. Model files live under `classification-models/` in the app data folder, and the model runs on the device. Cached vectors and classifications stay on the device (`~/.cache/conceptions/classification/` on macOS; `%LOCALAPPDATA%\ai.instats.conceptions\classification\` on Windows). **Remove** deletes the model files, including staged files. **Clear** deletes the classification cache. Only you can use these controls in the app. A connected assistant cannot download or remove the model or clear its cache.

## Creative register files

Choose files only from a trusted school register. Preview and acceptance happen on your computer. The accepted register, including original rows, stays in the app data folder. Protect it and any reports you save as you would the source files. Conceptions searches repositories using the institution you select. Conceptions does not upload the register or open linked attachments. When you reopen a saved **Creative outputs** report, Conceptions checks for changes to the saved data on your computer. This check cannot verify who created the report.

## Workflows

A workflow file holds only the app’s own steps, form blanks, and fixed settings. It holds no program code, API keys, search results, form entries, or paths on your computer. Opening a workflow file runs nothing until you choose **Run**. Saved workflows and up to 100 recent runs of each stay in your Conceptions app data folder (`saved-results/workflows/` and `saved-results/workflow-runs/`), with no API keys.

## Report a vulnerability

Please report security problems privately by email to [conceptions@instats.org](mailto:conceptions@instats.org), with "Security" in the subject line, not in a public issue. Include what you found, how to reproduce it, and which version you used. We'll acknowledge your report and keep you updated while we fix it.

## Supported versions

Security fixes go into the latest release.

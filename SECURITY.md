# Privacy and security

## Search and saved information

Conceptions runs on your Mac. When you search, the services you choose receive your query and the filters needed to find records. The app saves search settings, results you choose to keep, your profile and funding groups locally.

Saved chats can include questions, replies, citation checks, source records and model names. They stay on your Mac until you delete them. Check exported reports and briefings before sharing them.

## Keys and sign-in

Conceptions saves search-source keys, OpenAIRE refresh tokens and AI service keys entered under **Sources and APIs → Your keys (optional)** in your Mac’s login Keychain. If Keychain is unavailable, the app does not save them elsewhere. Each key goes only to its service.

You can use an OpenAI, Anthropic, Google Gemini, xAI, Mistral or Instats key. Saving a key makes no test request. **Test connection** sends a short example to that service without your research records. Removing a key cannot recall requests already sent. For OpenAI and xAI, the app asks the service to store responses to support follow-ups. This includes connection checks. Each service’s retention terms apply.

## Chat and Intelligence

When you ask a question, the provider you select receives the question and the evidence needed to answer it. Review your selection before sending sensitive material.

- For command-line providers, Conceptions runs your signed-in command-line tool on your Mac. The tool sends requests to its model provider. Conceptions doesn't store the tool's password. Conceptions does not add an operating-system sandbox around that tool, and it still asks the tool to answer without editing files or running commands. Each call runs in a private folder with only Conceptions' own instructions, so your personal instruction files are not sent. Personal tool settings, including hooks, can still apply.
- A multi-step request in Chat or Intelligence can search and select records in the window. To interpret the request, the chosen model can receive the current query, recent tool results, and the count and up to 25 record IDs for each checked group. This context can include groups outside a requested report. The app asks before saving a report or search or choosing a destination that you did not request at **Send**. Conceptions treats text from public records as quoted material, but it can still influence which search the assistant tries next. The reply lists each step.
- On Mac, Chat and Intelligence can show the verified report path locally. The save confirmation sent to the model omits the path. A connected assistant that saves a selection or comparison report can receive the full path. For a **Creative outputs** report it receives only a status message.

## Connecting another assistant

Connecting a client gives it access to public records in the paired window. It can run searches, change selections, open records and request reports. Keep the configuration private. Check the model and question shown in Intelligence before allowing checked answers. Approval applies to that pairing. Choose **Not now** to decline.

When a connected assistant requests a researcher report, Conceptions asks separately about the summary. **Allow** sends the selected researchers’ award titles, abstracts, names and chart figures to the named AI service for that report only. **Not now** keeps the awards and charts without sending that material for a summary. **Stop** cancels the request.

To disconnect, choose **Account → Compare studies → Turn off connection**. Quitting Conceptions or pairing a different window also ends the connection. A new launch requires a new pairing.

## Dictation

Mac dictation uses Apple's on-device Speech framework. Conceptions checks local recognition support and requires on-device recognition, with no network recognition fallback. Audio is held transiently in memory, never saved or logged by Conceptions, and never passed to the Python server or an AI model. Only the resulting draft text can be submitted through the normal search or Send action. The app requests microphone access at first use. The legacy recognizer also requests Speech Recognition access. Denial leaves typing usable. Capture stops on editing, submission, closing or hiding the app, sleep, audio interruption or quit.

On macOS 26 or later, choosing **Download** asks macOS to fetch speech files for the selected language from Apple. Listing languages and checking availability never start a download. macOS manages the files and may share or retry a request. Stop cancels the app’s request. Only installed files are used for recognition. Downloading does not activate the microphone.

## Checking for updates

At launch, the installed Mac app asks GitHub once for the latest release. It sends a HEAD request without search terms, records or API keys. The check does not download or install an update.

## Optional local classification model

The model is downloaded only after someone chooses **Download** in Local intelligence. The app manifest pins the HTTPS release on the Conceptions downloads page, the asset names, exact sizes and SHA-256 digests for the encoder graph, weights, tokenizer and classification heads. Requests follow HTTPS redirects to GitHub's release asset hosts. They send no search text, record data, account credentials or provider keys.

Conceptions checks the files before moving them into use and checks them again before opening the model. Incomplete downloads stay in a staging directory. The model runs on the device. Cached vectors and classifications stay on the device. **Remove** deletes the model files, including staged files. **Clear** deletes the classification cache. Only you can use these controls in the app. A connected assistant cannot download or remove the model or clear its cache.

## Creative register files

Choose files only from a trusted school register. Preview and acceptance run on the local server. The accepted register, including original rows, stays in the app data folder. Protect it and any reports you save as you would the source files. Conceptions searches repositories using the institution you select. They do not upload the register or open linked attachments. When you reopen a saved **Creative outputs** report, Conceptions checks for changes to the saved data on your Mac. This check cannot verify who created the report.

## Report a vulnerability

Please report security problems privately by email to [info@instats.org](mailto:info@instats.org), with "Security" in the subject line, not in a public issue. Include what you found, how to reproduce it and which version you used. We'll acknowledge your report and keep you updated while we fix it.

## Supported versions

Security fixes go into the latest release.

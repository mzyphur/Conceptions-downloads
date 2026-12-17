# Conceptions 2.4.7 release notes

Grant searches now keep collecting matches automatically. You can sort the results as they arrive and see how much each source returned. Metrics includes every eligible record you loaded. Chat and Intelligence can use your API keys for five more services.

### Search coverage and sorting

- **Summarize** waits for the evidence behind a grant preview. Stopping the search cancels summaries still waiting for that evidence.
- Long **OR** filters in publication searches can span multiple OpenAlex requests. Each paper appears once. When results can overlap, the total appears as a range until the last page arrives.
- Leave **Records per source** blank to collect all matching awards each source can return. Enter a number for a smaller sample. Clear it to return to **All**.
- Sort the grants already received while the search continues. Their order can change as later pages arrive. **Details** shows how many matches remain unread for each source or says the number is unknown.
- Saved search links preserve all institutions, exclusions and publication filters.
- Europe PMC Grant Finder and SSHRC and NFRF funding calls accept a larger results page or catalogue on computers with more memory, and say when a later page could not be read.
- arXiv, Semantic Scholar and USAspending read a page again in smaller pieces when a reply is too large, and say when a preprint or award could not be read.
- A publication search limited to an institution also reads later pages.
- Linked works for a grant include later Crossref works that name the award. A reply that is too large is read in smaller pieces, and works already found stay if memory cannot hold more.
- Grant labels start while later sources are still loading. Stop keeps the labels already scored and marks the grants not yet scored.
- Publication, output and funding call searches continue to the end of the available records unless you set a limit. Researcher profiles and matching use the records returned by the source.
- AI ranking reads every result of a search, so a relevant record can rise from far down the list. If the model stops or its time runs short, the records it did not read say so and stay ranked by term match.
- Grant searches use each phrase you approve in a discovery plan.
- Publication filters show the largest groups first and let you open later pages. If you stop or OpenAlex cannot return every group, the counts are marked partial and show how many groups were read. Some searches need a free OpenAlex key to continue.
- Institution counts include each institution’s country. Checks for free copies read all pages available from Europe PMC.
- Searches for publications, datasets, software, clinical trials, patents and policy documents read through each source’s result window. **Details** reports unread matches when a source supplies a total. Evidence links, free text and publication DOIs are checked in batches. Linked records include later DataCite pages.
- Grant searches read beyond the first page for Canada, USAspending, NIHR, Crossref Grants, Europe PMC Grant Finder, GrantConnect, OpenAIRE, NSF, UKRI, CORDIS, NWO and FWF.
- Checked answers include every statement that passed the evidence checks.
- Checking a saved grant search reports how much each funder returned, and the remaining count only where that funder states its total.
- Sorting publications that have all loaded reorders them in place without searching again.
- Large NIH and NSF searches keep later grants available to Funders, Intelligence, Chat and a connected assistant.
- When evidence is incomplete, open **Details** in **Grants** to see how many records are available for follow-up questions and how many are unavailable.
- Choose **Stop** during a large grant search to keep the grants already found. The window stays connected and marks the search as stopped early.

### Chat, Intelligence and connected assistants

- If the evidence for a checked grant is still loading, Chat and Intelligence keep your question for you to send again.
- If OpenAlex returns only some of the groups needed for a combined publication count, a connected assistant explains why it cannot give an exact count.
- An overview of a whole grant search covers every retained award. With nothing checked, a question about the active view uses the displayed rows.
- A connected assistant can filter publications by more countries, subjects or institutions and compare more institutions on ARC grants.
- A connected assistant can compare more records or more groups from one count side by side. It can select longer lists of records and reports how many could not be kept in memory.
- Chat, Intelligence and connected assistants read large selections in batches. If a selection exceeds available memory, Conceptions tells you.
- For questions about Funders, Analytics, People or Metrics, Chat starts with the closest matches and continues through the eligible records in scope.
- Grant searches in Chat, Intelligence and connected assistants use the same default. They report how many records were read and flag partial results after a stop, source error or quota limit.
- When earlier grant results stopped at a retrieval limit, an assistant search reads the source again instead of reusing them.
- Use your own API key for OpenAI, Anthropic, Google Gemini, xAI or Mistral. Choose a connection in **AI** and check it before sending. Connection checks distinguish exhausted credit from temporary rate limits and show when to try again if the service provides a wait time.
- The setup instructions and tour explain how to connect with a key or a local command-line tool.
- Chat and Intelligence apply the same permission checks to every tool whether you use an API key or a local connection.
- Unsupported Gemini model settings are described in plain terms.
- Selecting a supported Claude model clears the previous model’s availability notice in Chat.
- Chat leaves out collapsed project years and rows behind **Show more** when nothing is checked. During a Metrics preview it draws evidence from the publications displayed.
- With nothing checked in Analytics, open a chart group to let Chat draw evidence from grants on the displayed page. Chart totals still cover the full filtered set.
- Questions about large funder groups can span several model requests. Open **Details** to see how many awards Conceptions read from each group.
- Ask for the next groups in a count or classification by goal or field. Counts still reflect the complete grouping.
- Choose whether a connected assistant can use your selected AI service to draft a researcher summary.
- When a connected assistant asks Intelligence a question, any text you have typed but not sent stays in the box and out of the request.
- You can ask another question immediately after choosing **Stop**. It waits for the previous question to close.
- Connected assistants keep their next-step suggestions when a large comparison sends its yearly figures separately, instead of the request failing.
- When a comparison of many institutions is shortened to fit an assistant reply, it still says how to read the remaining publications.
- After showing all datasets from a restored search, Chat and Intelligence keep the datasets already checked and name their IDs.
- Chat and Intelligence find selected grants quickly when many searches are open.
- Intelligence answers no longer show buttons that did nothing, and suggested-expert matches no longer offer a grant link they could never open.

### Researchers and affiliations

- When two researchers with different ORCID iDs match the same grant by name and institution, their profiles list the grant as a possible match. An award verified by ORCID iD still counts.
- A researcher profile keeps every author, affiliation, funding acknowledgement and title term from the records it read. An ORCID profile keeps the public record when there is room, and says when that record is too large to read.
- Find Experts lists every researcher on the selected awards, including a long consortium roster, and every phrase and supporting quote from the proposal. AI assistance reads every eligible award and says when it stops before the end.
- A publication card can show every author of a paper. In **Outputs**, or in a researcher's publication details, choose **Show all authors** to open the whole byline with each author's iD and profile button, and **Show fewer authors** to fold it again.
- An institution profile lists every primary topic in the works it read. Choosing an institution by name lists every matching institution OpenAlex returned, and an institution comparison lists every work type and primary field.
- Researcher profiles list the indexed works available and all the publication topics retained. You can open later grants and works from the profile.
- **Researchers** lets you confirm an institution, compare OpenAlex author records and return to the choices after checking publications. The profile separates excluded works from unread records.
- Each byline match shows the publication title and year. Matches with the same ORCID iD share an **Open profile** option.
- Researcher profiles and comparisons leave out papers whose author list does not confirm the person, and shared papers count only when both people are verified authors.
- Team grants keep each institution and unconfirmed name tied to its own record.
- Selecting researchers checks all retained grants in those rows, including grants beyond the first 1,200.
- An award checked on a researcher's profile can be asked about in Intelligence and Chat, and stays one check when a later grant search lists it.
- Topic follow-ups from **Researchers** in Chat and connected assistants keep the country and institution filters on screen.
- **Researchers** stays responsive with long grant and publication lists.

### Metrics, Analytics and comparisons

- Metrics keeps loaded papers when a topic lookup returns no additional results. **Stop** ends an active calculation and a pending topic retry together.
- **Chat** becomes available as the Metrics table loads. Canceling a new publication comparison keeps the previous comparison available in Analytics.
- Investigator map **Details** list only the limits that applied to that calculation.
- **Analyze selection**, **Topic trends** and **Save selected works** use the full selection of OpenAlex publications and identify any works they could not read.
- **Investigator links** includes all eligible awards that fit in memory. Open **Search coverage and counts** to see which awards were left out and why.
- In **Investigator links**, use **Show more** or **Show all** to see everyone who matches a name.
- **Compare → Sets** includes selections larger than 2,000 records. Each column keeps the records selected from that search.
- **Investigator links** shows the limits that apply to the analysis and map.
- Analytics includes later investigators, institutions and funding entries on each grant. Choose **Last** in **Themes** or **Investigator links** to jump to the final page and open a row to see its grants.
- A comparison of grants or works lists every organisation, scheme and field in those records.
- Metrics measures every eligible record loaded, including those beyond the first 500. Publication years and citation counts appear while the other figures are being calculated.
- When you open a topic, Metrics reads publications in pages of 100 and reports incomplete coverage if you stop or reach a source limit. Citation counts for authors also cover later pages.
- Ask for Metrics on checked papers without unchecking grants or researchers. A paper selected in two places counts once.
- Chat, Intelligence and connected assistants can calculate Metrics for more than 500 checked publications.
- Assistant replies explain direct publication affiliations. **Metrics → Details** shows separate coverage for citation counts and mean field-weighted citation impact. The table and CSV distinguish missing citation totals from measured zeros.
- Stop in Metrics ends every lookup running for the view, and a report from an earlier search is no longer shown after a new one.
- **Themes** and **Investigator links** include grants beyond the first 1,000 filtered results. **Compare searches** includes all live grant searches retained in this session.
- Counts requested from **Funders** use the grants shown in the table, including when you group by parent.
- Funders by topic can show every funder and term. Every excluded award stays in the list, and saved evidence keeps every field, passage and grouped award that fits in memory.
- If the first lookup behind a comparison figure returns no records, **Retry** checks the source again. Closing the records returns focus to the figure.
- Analytics opens faster, and long lists and the records behind a chart value open a page at a time.
- Metrics opens faster on large searches and stays responsive when you sort the table while results arrive.

### Reports and saved work

- Saved searches and checked records take less space. If tab storage fills up, the app shows how much of your selection it can restore.
- Publication exports list unresolved IDs once. The CSV puts coverage totals in the last row, and RIS and BibTeX include the list in the first record.
- When citation metrics cannot read one linked work, the report still reads the later works. Stop still stops the report. If the citation source refuses the lookup, the report says how many works were left out.
- Reports can verify searches containing several thousand records.
- Selection reports list every selected record. If a study could not be summarized, the report names it and explains why.
- If a report will not fit in available memory, Conceptions tells you.
- You can save and reopen larger funder reports. Earlier reports stay available until they expire or are replaced.
- Reports list every checked grant and identify those left out of grant counts and funding totals because their research purpose is unverified.
- **Try again** in Intelligence can restart a report stopped during preparation or recover a saved report after a lost reply without creating another copy.
- Saving a report on researchers checked from the current grant search works after Publications was opened, and keeps only the awards still showing.
- Large selections of classified grants and papers now save and open their reports. Large comparison reports, researcher reports and checks of long saved searches do the same.
- Saved reports store repeated evidence once and stay reproducible, search updates send only changed fields, and ARC searches answered from the local list count every matching grant in Analytics and reports.
- Saved chats, comparisons and call decisions take less disk space and open without reading every saved file.
- Saved chats, decision briefs, comparisons and Metrics baselines refuse a link to another file on every platform, and saved comparison names cannot collide by letter case.
- Reports and charts say “1 matching record read” instead of “1 matching records read”.

### Funding, proposals and creative outputs

- A Grants.gov search keeps later opportunities when more were requested. A reply that is too large is read again in smaller pieces, and a search that stops says how many were left out.
- Reviewer suggestions and applied-funding checks send the whole selection in one request, including every topic phrase, and show every supporting record and conflict indicator.
- **Find funding** no longer stops at a fixed number of opportunities per funder, and searches every phrase it derives from a pasted proposal or takes from profile topics.
- **How your record compares** uses every related grant for the investigators list, the model's reading and the saved briefing. A long set of related grants is read in several requests and shown as one reading.
- A mission check and a comparison of institutions against a mission use every record and institution you selected. If memory runs out, the check stops and says how many records were not checked.
- Assessing whether a funder's grants are applied or basic reads every research grant shown for that funder. You can stop the assessment while it runs.
- **Find open calls** in Funders matches calls across the filtered grants even when there are more than 100 grants or 50 funders.
- In **Find funding → Details**, a source that reaches its rate limit after returning some calls shows “Partly complete” and the number of calls retained.
- Find funding pages each funder's listing to its end, including UKRI, Wellcome, Royal Society, NSERC, CIHR, DFG, the EU and Québec.
- Your selected model reads quoted eligibility rules in batches when needed. **Details** shows the number of rules read.
- Grouping funders preserves identifiers from later entries in a grant’s funding list.
- A funding call decision brief can cover a larger team and takes less time to prepare when there are many past awards.
- In the Mac app, **Creative outputs → Import school records** takes all four CSV sheets in one file chooser. A chooser that asks for one file still takes one.
- Large creative output registers import faster. Changing a chart axis or opening its records also takes less time.

### Performance and memory

- When more memory is available, Conceptions can read larger source responses for publications, linked outputs and funding calls.
- Searches share memory for evidence according to the RAM available when Conceptions opens. Large searches can keep more records and their classifications for follow-up questions.
- Analytics and Metrics can process longer lists of record identifiers when memory is available.
- Tabs you are not looking at no longer redraw as results arrive, and Chat and Intelligence stay responsive during long answers.
- In Outputs and Publications, **Select all** updates the list in one pass. Details and access lookups load when you open a record.
- Long **Find funding** call lists, each group in the selection review, and **Possible matches**, **Also returned by funders** and **Excluded awards** show a page at a time. **Show more** brings the next page, and the totals, checks and exports stay complete.
- When Conceptions is handling many requests at once, **Stop** and other actions show its busy message instead of a lost connection.
- Slow ARC outcome summaries, ORCID applicant lookups, linked evidence checks and citation lookups wait for the source until they finish or you choose **Stop**, and shortened lists in reports, People, reviewer suggestions, proposal matches and CORDIS articles say how many items were left out.
- The local ARC grant list refreshes with far less writing to disk, so other requests wait less while it refreshes. Quitting still keeps the pages received, and ARC searches that name several institutions return the same grants and counts sooner.
- UKRI and USAspending grant requests follow each source’s allowed pace. Institution searches look up registered child organizations together.
- NHMRC and MRFF award pages and patent topic searches are read with less work, and funding calls keep one consistent rules version.
- With the optional local model installed, classifying grants and papers finishes faster and keeps the model ready for your next search.
- Conceptions groups OpenAlex requests for reports, comparisons, DOI matching and publication access exports. **Stop** cancels a unit comparison even while it waits for OpenAlex. Researcher comparisons still list confirmed awards when publication records are unavailable.
- Department comparisons finish sooner by looking up each shared author once.
- Grouping funders by parent and comparing institutions reuse organizations and funders already read, so repeat steps no longer wait on the same lookups.
- Analytics themes finish sooner on large searches by skipping grant pairs that cannot reach the similarity threshold. The themes found are unchanged.
- Proposal matching against large grant lists and citation ranges in large reports take less time to calculate.
- Large funder reports take less time to create and reopen.
- Study and institution comparisons finish their calculations sooner after the records arrive.

### Installation, privacy and licensing

- If a saved example cannot open, the message identifies it as a saved example.
- **About Conceptions** links to the [Personal and University License](https://github.com/mzyphur/Conceptions-downloads/blob/v2.4.7/LICENSE). [Third-party licenses](https://github.com/mzyphur/Conceptions-downloads/blob/v2.4.7/THIRD-PARTY-NOTICES.md) are listed separately. The terms of use are unchanged.
- The download page links to the Mac installation instructions, first search steps, user guide, release notes and privacy page.
- The privacy page lists the search keys, AI service keys and OpenAIRE tokens stored in Keychain. Guide links open the version for that release.
- The guide lists the columns for importing creative works and the dates covered by inferred departments.

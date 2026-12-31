<p align="center">
  <img alt="Conceptions, powered by instats.ai" src="../images/banner.png" width="100%">
</p>

# Where the data comes from and how answers are checked

Conceptions reads live public funder registers, publication indexes, and funding-call listings directly from your computer rather than relying on a closed database. **Details** beside your results says what was read and what was left out, and the app checks each factual statement in an AI answer against the records before showing it.

## Grant sources by country

Conceptions registers 17 award sources: 13 direct award sources and 4 multi-funder aggregators. Searches query **All sources** by default, or **Only direct funders** when selected in **Sources and APIs**.

| Source (country) | What it holds, years, and key | What it does not give |
|---|---|---|
| **NIH RePORTER** (United States) | NIH intramural and extramural projects, investigators, costs where supplied, linked papers. From 1985 (linked papers from 1980). **Key:** No. | 15,000-record search window per query; some participating agencies omit costs. |
| **NSF Award Search** (United States) | NSF awards, investigators, abstracts, obligations, NSF-listed paper DOIs. Catalog documents from 2007. **Key:** No. | 3,000-result ceiling per query; paper entries without usable DOIs are not matched by title. |
| **USAspending** (United States) | Selected US federal research assistance (DOE Office of Science, NASA ROSES, ONR, Army, Air Force, DARPA, NEH, NOAA, EPA STAR, IES). Active and historical awards. **Key:** No. | Excludes NIH and NSF; no verified investigator names. |
| **UKRI Gateway to Research** (United Kingdom) | Awards, outcomes, organizations, and people across UKRI councils. From January 2006 (gaps in older projects). **Key:** No. | 10,000-record search window; Innovate UK business competitions are excluded from research totals. |
| **NIHR awards** (United Kingdom) | Funded health and care research and contracted organizations. Active awards since April 2011. **Key:** No. | No investigator names; topic searches omit career development awards (exact award numbers find them); excludes business R&D. |
| **Australian Research Council** (Australia) | NCGP grants, project titles from ARC's RGS list (cached locally and checked daily, or the start of the grant summary until RGS has it), investigators, organizations, schemes, current and announcement AUD funding, summaries. From 2001 (raw data from 2002). **Key:** No. | Where neither RGS nor the summary settles a title, Conceptions shows a fallback labeled "Label from ARC fields"; NCGP omits currency; application success rates come from separate published outcome tables. |
| **NHMRC** (Australia) | Health and medical research application rounds (AUD totals, text, institutions, investigator roles). 2013 to 2026 workbooks, cached locally and checked weekly. Up to 2024 they name the first chief investigator only; from 2025 the team, many with ORCID iDs. **Key:** No. | Read by administering institution for Australian universities, medical research institutes, and hospitals in **Who is funded** (partner-only grants stay apart until added); universities outside Australia are not read from these lists. |
| **MRFF** (Australia) | Medical Research Future Fund grant recipients register (AUD totals, institutions, text, investigator names without ORCID iDs). Published register, cached locally and checked weekly. **Key:** No. | Read by administering institution for Australian universities, medical research institutes, and hospitals in **Who is funded** (partner-only grants stay apart until added); universities outside Australia are not read from this list. |
| **Federal grant disclosures: CIHR, NSERC, SSHRC** (Canada) | Disclosed federal grant agreements, recipients, CAD values, and portal references. Disclosed federal records. **Key:** No. | Reporting thresholds, delayed disclosures, and exclusions apply; recipient records do not establish investigator roles; contributions excluded; not searchable by organization in **Who is funded**. |
| **CORDIS** (European Union) | EU framework-program projects (FP7 2007 to 2013, Horizon 2020 2014 to 2020, Horizon Europe 2021 to 2027) and EU contribution in EUR. From 2007. **Key:** No. | EU contribution can differ from total project cost; non-research projects need research-purpose evidence. |
| **Dutch Research Council (NWO)** (Netherlands) | NWOpen project dossiers, investigators, organizations, dates, EUR contribution. Public funded projects since 2016. **Key:** No. | Subject to NWO exclusions; scheme reporting year is kept separate from award and project start dates. |
| **Austrian Science Fund (FWF)** (Austria) | Research Radar projects with project code or grant DOI. Since 1995. **Key:** No. | Workshops and digital publications excluded; reported amount can lack a currency; not searchable by organization in **Who is funded**. |
| **SweCRIS** (Sweden) | Verified research grants from Swedish funders (Swedish Research Council, Formas, Forte, Vinnova, and others). Since 2008. **Key:** Yes (free token). | Skipped without a saved token; excludes company and business programs; not searchable by organization in **Who is funded**. |
| **KAKEN / JSPS KAKENHI** (Japan) | KAKENHI projects, categories, institutions, people, years, and JPY total cost. KAKENHI archive. **Key:** Yes (app ID). | Skipped without an application ID; 200,000-record start ceiling; names alone do not establish identity; not searchable by organization in **Who is funded**. |
| **OpenAIRE** (Europe, multi-country) | Verified research streams for DFG, SNSF, RCN, VR, Formas, FCT, DFF, SFI / Research Ireland, HRZZ, Czech Science Foundation, Latvian Council of Science, and ANR (verified against ANR's register). Years vary by funder. **Key:** Optional (60/hr without; 7,200/hr with token). | 10,000-result window; funders whose OpenAIRE records lack verified research streams (such as Research Council of Finland, Forte, and Novo Nordisk Foundation) are excluded rather than guessed. |
| **Europe PMC Grant Finder** (Europe / UK) | Wellcome, ERC, and NIHR awards in the GRIST index. Years vary by funder. **Key:** No. | Direct NIHR records take precedence when both exist; not searchable by organization in **Who is funded**. |
| **Crossref Grants** (International) | Research awards registered by 15 funders (including JST, HFSP, FRQ, FCT, ANR, US DOE user facilities, AHA, ACS, CZI, Moore Foundation, Templeton World Charity Foundation, WWTF, DFF, McDonnell, ALS Association). Years vary by depositor. **Key:** No. | 10,000-result window; awards from mixed-purpose funders require a verified research scheme or are kept out of research totals. |

## Publications, outputs, profiles, and maps

Conceptions uses separate public sources for publications, downstream research outputs, researcher profiles, and map places.

| Source (scope) | What it holds and key | What it does not give |
|---|---|---|
| **OpenAlex** (Global) | Publications, authors, venues, institutions, topics, citations, and open-access status. **Key:** Optional (free key raises daily allowance). | Author IDs alone never prove who a person is; 10,000-result basic window (split by date in **Who is funded**). |
| **Europe PMC** (Global, life sciences) | Articles, preprints, guidelines, citations, linked resources, and full-text, methods, or funding search. **Key:** No. | Full-text searches return titles, abstracts, and metadata only, never article body text. |
| **PubMed** (Global, biomedical) | Biomedical abstracts, MeSH terms, PMIDs, and PMCIDs. **Key:** No. | No full-text search; drops NCBI stopwords when other words remain. |
| **Semantic Scholar** (Global) | Papers, abstracts, identifier cross-references, and citations. **Key:** Optional. | Relevance search does not guarantee all-words matching; its totals stay in **Details**. |
| **arXiv** (Global) | Preprints, authors, abstracts, and linked DOIs where deposited. **Key:** No. | No citation counts; 30,000-result start ceiling. |
| **CORE** (Global) | Open-access repository papers and download links. **Key:** Yes (CORE key). | Skipped without a saved key; 10,000-result window. |
| **ORCID public record** (Global) | Public employment, education, fundings, and works on a confirmed ORCID iD. **Key:** No. | Self-reported by the researcher; ORCID funding entries are never counted as funder-verified grants. |
| **ClinicalTrials.gov and ISRCTN** (US and international) | Interventional and observational trial registrations and linked grant or PubMed references. **Key:** No. | ISRCTN returns at most 50 records per search (exact unread count shown in **Details**). |
| **DataCite, Zenodo, and Dryad** (Global) | Datasets and software with depositor-reported funding and related paper DOIs; Zenodo and Dryad add missing links on demand. **Key:** No. | DataCite caps numbered paging at 10,000 records. |
| **USPTO and European Patent Office** (US and worldwide) | Issued US patents (USPTO) and worldwide DOCDB patent families (EPO); in **What came of it**, NIH grants also read NIH's own iEdison issued-patent list (cached locally, refreshed weekly) when no USPTO key is saved. **Key:** Yes for **Outputs → Patents** (USPTO key; EPO key and secret). | Patent searches in **Outputs** are skipped without keys; USPTO searches titles, abstracts, and government-interest statements (not full specifications); EPO caps queries at 2,000 results; NIH's iEdison list is incomplete and names the grant rather than claiming the searched organization holds the patent. |
| **GOV.UK and GovInfo** (UK and US) | UK government policy papers, guidance, and reports; US GAO reports, congressional reports, and committee prints. **Key:** No (GOV.UK) / Yes (GovInfo key). | GOV.UK excludes statutory guidance; GovInfo keeps metadata only (no full text) and excludes hearings and CRS reports. |
| **ROR, GeoNames, and Natural Earth** (Bundled locally) | Organization IDs, city coordinates, and country outlines for **Visualize**. **Key:** No. | Drawn locally with no map-tile calls; ROR list updates at most once weekly from Zenodo (or on **Update now**). |

**Open funding calls:** **Find funding** queries official call listings directly, including Grants.gov (US, covering federal agencies including NIH and NSF), EU Funding & Tenders (EU), UKRI Funding Finder, Wellcome, and Royal Society (UK), ARC, NHMRC calendar (including listed MRFF rounds), and WA FHRI (Australia), SSHRC, NFRF, NSERC, CIHR upcoming notices, FRQ, Alberta Innovates, and Michael Smith Health Research BC (Canada), DFG (Germany), Research Council of Norway (Norway), NWO (Netherlands), Research Council of Finland, NordForsk, Simons Foundation, John Templeton Foundation, Novo Nordisk Foundation, and VolkswagenStiftung. Listings that block automated reads or stay link-only (GrantConnect, NIH Guide, NSF opportunities, NIHR, British Academy, Leverhulme Trust, SNSF, Gates Foundation, Sloan, and Templeton World Charity Foundation) are shown as direct links to check yourself.

## How grants, people, and organizations are counted

- **Grants:** Counts show distinct research awards after filters. Multi-year annual records of one NIH project count as one grant across a portfolio, and joint awards appear under each named funder while counting once overall. Amounts are summed or compared only within one currency, one funding basis (such as annual versus project total), and one definition (such as ARC current funding versus announcement funding). Business R&D, conferences, travel, and awards without verified research purpose are kept out of research totals and listed under **Details → Excluded awards**. The picture of one university in **Who is funded** does count its business R&D and other non-research awards.
- **People:** A name on a grant or publication never proves identity. Conceptions checks an ORCID iD or other source evidence before it gives a person credit. Choosing a candidate alone does not establish credit. Grants that list only a name stand apart as **Identity not confirmed**, and answers count those names separately from identified people. People are ranked by their number of grants, unless you choose **By funding** in **Analytics → Investigators**. That order adds up the reported amounts of the grants that name them.
- **Organizations:** Institutions are matched to ROR records. A transferred ARC grant counts once for its current administrator, while keeping where the announcement administrator came from. In **Visualize → Places → Where funding goes**, each grant is placed at its lead or awardee organization; partner countries receive no share of an award or its money. In **Where research is done**, a paper with authors in several places counts once in each place and once in the overall total. A department comparison by paper address counts a paper for each department an author's address names at that university. UKRI funding counts by the lead department on the award, and Australian funding by awards naming verified investigators; a register that was not read is never shown as zero. In a **Compare units** staff-list comparison, a result is called "the department" only when at least 80% of the official staff list is confirmed and no record of another person is counted; otherwise it reports "N of M people."
- **Citations and metrics:** Field-weighted citation impact (FWCI) divides a paper's lifetime OpenAlex citations by the mean lifetime citations in its primary subfield, publication year, and work type, requiring two complete calendar years after publication. Citation totals from OpenAlex, Europe PMC, and Crossref are kept separate and never added together. [How figures are calculated](../USER-GUIDE.md#how-figures-are-calculated)

## What partial, "Not read", and "Not checked" mean

- **Partial (or Complete to the read limit):** Reading stopped before the source finished because you chose **Cancel** or **Stop**, a source reached its own API window or daily quota, a cap was set in **Results per source**, or a page failed. Validated records already received stay on screen, and **Details** states how many matching records were not read (or says that the remaining number is unknown when the source gives no total).
- **"Not read" (or a dash):** A source did not finish or cannot answer that slice (for example, a year not yet fetched or a funder that cannot be queried by organization in **Who is funded**). **Details** names a grant source that did not answer. Its count is unknown, including in saved searches, reports, replies, and exports.
- **"Not checked", "+", and "at least":** **Not checked** means a lookup could not run on those records, such as papers without a DOI in **Publication notices** or a category marked **Not covered for papers** in **Where used**. A count marked **so far** can change as reading continues. A **+** after a number (as in **25+**) means the app could read only part of the list. Open **Details** to see what is missing. **At least** means the count cannot fall as the remaining lookups finish.
- **Absence of evidence:** An empty or incomplete result never establishes that no grant, paper, patent, or policy link exists.

## How an AI answer is checked before you see it

Conceptions checks factual statements in **Chat** and **Intelligence** against the records. For a checked answer from a connected assistant, ask it to use **Intelligence**. If prompted, review the question and records. Choose **Allow** to send them to your selected AI service or **Not now** to decline.

1. **Code does the counting.** The app works out numbers and lists from the records and gives those values to the model.
2. **Code checks figures, dates, names, and words such as "all", "only", and "most".** The check compares numbers with values from the records or arithmetic based on those values. It checks words such as "only", "all", "none", "both", "most", and "N of M" against list membership and coverage.
3. **Unsupported claims.** The app removes claims the check finds unsupported.
4. **Plain fallback and clickable citations.** If no drafted sentence passes verification, Conceptions states the finding in one plain sentence from its own calculated result rather than showing an unchecked guess. Retained statements link to numbered citations pointing to the exact records. [Read a checked answer and ask a follow-up](../USER-GUIDE.md#read-a-checked-answer-and-ask-a-follow-up)

## How to check any figure yourself

1. **Open what is behind a chart or number:** Click any bar, pie slice, map circle, or table cell to open the list behind it and inspect the exact grants or papers counted.
2. **Trace a field to its source:** For a grant, open its title, expand the source tag beside any value (or choose **Raw source data**), and follow **Official record ↗**. For a paper, choose **More actions**, then **Access options** or the access status shown. Choose **Open official version** if available.
3. **Read coverage before quoting totals:** Open **Details** on **Grants**, **Outputs**, **Visualize**, **Analytics**, or **Metrics** to see which sources finished, how many records were not read, which awards were excluded, and how the view works.
4. **Inspect citations and method:** Click any numbered citation in **Chat** or **Intelligence** to see the exact record and supporting passage, or open the **Method** tab to inspect how the search ran.
5. **Keep where each value comes from in exports:** Choose **Save → JSON with sources** or **CSV for spreadsheets** so award IDs, funding definitions, coverage notes, and source URLs stay attached to your numbers. [Check how a result was produced](../USER-GUIDE.md#check-how-a-result-was-produced) · [Field classifications](../sources/field-classifications.md)

## How much AI reads at once

Conceptions works out counts, totals, maps, charts, and tables itself, over every research grant and paper in your results. A grant whose research purpose is unverified can be listed and stays out of the figures.

An AI model takes in about 128,000 tokens at a time, or roughly 90,000 words, and some models take more. That is room for the full summaries of about 30 to 100 grants in one reading. If you ask for a summary of 50,000 grants, the figures cover all the research grants among them, and the text draws on the grants that AI has read. **Data and method** in a report says how many. Narrow the list, tick the grants that matter most, or ask for one report per funder, year, or topic to have AI read more of them. [How much AI reads at once](../USER-GUIDE.md#how-much-ai-reads-at-once)

## Known issues

- **Close relatives of a word count too.** A word also finds its close relatives, such as "prevention" and "preventing". Put it in quotation marks, or choose **Exact words** in the search plan menu, to find only the word as typed.
- **A match can also be a passing mention.** It can stand ahead of central work among the first results, so read the matching words and look further down before you quote a count or make a shortlist.
- **Some funders publish only a title.** Those grants are checked on the title alone.
- **Instructions typed in the search box are searched as words.** “Show the ten largest grants” is one example. Ask **Chat** for a calculation.
- **Close department counts are no ranking.** A paper can occasionally be placed in the wrong department.
- **A checked answer can lose more than the unsupported sentence.** Sentences that follow it can go too. Ask again, or open the records.
- **A report describes what a grant's text says.** Many grant texts state aims. Check outcomes in the project's publications and linked outputs.
- **A report's text can name fewer amounts than its table.** Check which grants the table includes and which amounts were available.
- **A Spanish report can still hold English text,** for example headings kept when you change its language. Edit the text before you send the report.

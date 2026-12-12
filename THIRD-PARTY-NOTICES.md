# Third-party notices

Conceptions is licensed under MIT or Apache-2.0 at your option (see `LICENSE-MIT`, `LICENSE-APACHE`).
The material below is bundled or attributed under its own terms. `NOTICE` lists what the license does not cover.

## Bundled files

| Material | Files | License | Source |
|---|---|---|---|
| Montserrat font, weights 400, 500, 600 and 700, and 300 italic | `frontend/assets/fonts/montserrat-*.ttf` | SIL Open Font License 1.1 (text in `frontend/assets/fonts/OFL.txt`) | Copyright 2011 The Montserrat Project Authors, https://github.com/JulietaUla/Montserrat |
| Instats logo | `frontend/assets/instats-logo.svg` | Not licensed. Instats trademark, excluded from MIT and Apache-2.0. Forks must remove or replace it. | Instats |
| Opening sound | `mac/opening.m4a`, `Conceptions.app/Contents/Resources/opening.m4a` | Public domain | Opening: George Gershwin, Rhapsody in Blue (1924 jazz band version), performed by the United States Marine Band, 2018; a work of the US federal government, public domain (Wikimedia Commons file US_Marine_Band_Rhapsody_in_Blue.oga). |
| Python 3.13 runtime, in the Mac app only | `Conceptions.app/Contents/Resources/python` | Python Software Foundation License 2.0. The libraries built into it keep their own permissive licenses, and their texts are in `python/lib/python3.13/LICENSE.txt` inside the app | python-build-standalone release 20261124, https://github.com/astral-sh/python-build-standalone |
| Retraction Watch Database reinstatement extract | `backend/work_reinstatements.json` | CC0 | Retraction Watch Database, Crossref and the Center for Scientific Integrity, https://gitlab.com/crossref/retraction-watch-data/-/commit/f2e4432f5162cbed7454b51b1fb19edfb2f49dba |
| OpenAPC journal payment summary | `backend/data/openapc-venue-summary.json` | ODbL 1.0 database and DbCL 1.0 contents | [OpenAPC release, attribution and method](backend/data/openapc-venue-summary.md) |

The backend uses only the Python standard library. The frontend loads no third-party scripts or stylesheets.
The test suite uses pytest and jsonschema, which are not bundled.

## Data sources and their terms

Conceptions also retrieves records at run time. They are not part of this repository's license. Where a source
requires attribution, the app shows it with the record.

| Source | Terms |
|---|---|
| DOAJ journal metadata | CC0, https://doaj.org/terms/ |
| OpenAlex source metadata | CC0, https://help.openalex.org/api/ |
| OpenAIRE Graph | CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ . Project metadata from the OpenAIRE Graph, https://graph.openaire.eu . |
| Government of Canada, Proactive Disclosure of Grants and Contributions | Open Government Licence - Canada, https://open.canada.ca/en/open-government-licence-canada/ |
| GrantConnect Grant Awards (Australia) | https://help.grants.gov.au/terms-of-use/ |
| Crossref and Retraction Watch notices | Bibliographic metadata and the CC0 Retraction Watch Database, https://www.crossref.org/documentation/retrieve-metadata/#licensing |
| NIH RePORTER, NSF Award Search, UKRI Gateway to Research, EU CORDIS, ARC, NHMRC, MRFF, NWO, Crossref, Europe PMC, Grants.gov | Each service's own terms of use. |

Any copy of source records kept in a distribution stays subject to the terms of the service that supplied it.
The test fixtures are synthetic apart from the OpenAlex-derived cohort metrics responses described in
[NOTICE](NOTICE).

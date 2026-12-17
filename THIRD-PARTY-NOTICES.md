# Third-party notices

See the [Conceptions Personal and University License](LICENSE) for the terms that apply to Conceptions. The following materials retain their own licenses, attribution requirements and other terms.

## Bundled files

The file locations below are inside the installed Mac application. Paths starting with `backend/` or `frontend/` are relative to `Conceptions.app/Contents/Resources/app/`. The [MIT](third-party-licenses/MIT.txt) and [Apache 2.0](third-party-licenses/Apache-2.0.txt) license texts apply only to the third-party components identified below.

| Material | Files | License | Source |
|---|---|---|---|
| Montserrat font, weights 400, 500, 600 and 700, and 300 italic | `frontend/assets/fonts/montserrat-*.ttf` | SIL Open Font License 1.1 (text in `frontend/assets/fonts/OFL.txt`) | Copyright 2011 The Montserrat Project Authors, https://github.com/JulietaUla/Montserrat |
| Instats logo | `frontend/assets/instats-logo.svg` | Instats trademark. Separate permission required. | Instats |
| Opening sound | `frontend/assets/opening.m4a` | Public domain | Opening: George Gershwin, Rhapsody in Blue (1924 jazz band version), performed by the United States Marine Band, 2018; a work of the US federal government, public domain (Wikimedia Commons file US_Marine_Band_Rhapsody_in_Blue.oga). |
| Python 3.13 runtime, in the Mac app only | `Conceptions.app/Contents/Resources/python` | Python Software Foundation License 2.0. The libraries built into it keep their own permissive licenses, and their texts are in `python/lib/python3.13/LICENSE.txt` inside the app | python-build-standalone release 20261124, https://github.com/astral-sh/python-build-standalone |
| ONNX Runtime 1.32.0, in the Mac app | Bundled Python's `site-packages/onnxruntime` | [MIT](third-party-licenses/MIT.txt). The package includes its LICENSE and ThirdPartyNotices.txt | Microsoft, https://github.com/microsoft/onnxruntime |
| Tokenizers 0.22.2 and NumPy 2.5.5, in the Mac app | Bundled Python's `site-packages` | [Apache 2.0](third-party-licenses/Apache-2.0.txt) for Tokenizers and BSD-3-Clause for NumPy. NumPy includes its licenses in `numpy-2.5.5.dist-info/licenses/` | https://github.com/huggingface/tokenizers and https://numpy.org/ |
| Retraction Watch Database reinstatement extract | `backend/work_reinstatements.json` | CC0 | Retraction Watch Database, Crossref and the Center for Scientific Integrity, https://gitlab.com/crossref/retraction-watch-data/-/commit/f2e4432f5162cbed7454b51b1fb19edfb2f49dba |
| OpenAPC journal payment summary | `backend/data/openapc-venue-summary.json` | ODbL 1.0 database and DbCL 1.0 contents | [OpenAPC release, attribution and method](backend/data/openapc-venue-summary.md) |
| ABS ANZSRC FoR 2020 to OECD FORD 2015 correspondence | `backend/fields/ford_2015.csv`, `backend/fields/anzsrc2020_for_to_ford.csv` | CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | Australian Bureau of Statistics and Stats NZ; © Commonwealth of Australia 2020; © Crown Copyright New Zealand 2020 (https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020for_ford_correspondence.xlsx). Converted Table 1 to CSV, retaining partial mappings and excluding conflicting rows from use. |
| ABS ANZSRC FoR 2020 and 2008 correspondences | `backend/fields/anzsrc2020_to_2008.csv`, `backend/fields/anzsrc2008_to_2020.csv` | CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | Australian Bureau of Statistics and Stats NZ; © Commonwealth of Australia 2025; © Crown Copyright New Zealand 2025 (https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020_anzsrc2008_correspondences.xlsx). Converted each direction to a separate CSV, preserving partial mappings and leading zeros. Removed one duplicate row from Table 2. |
| European Commission She Figures Handbook 2021, Annex 4 (ASJC to FORD) | `backend/fields/asjc_to_ford.csv` | Commission Decision 2011/833/EU (https://eur-lex.europa.eu/eli/dec/2011/833/oj/eng); reuse authorised provided the source is acknowledged | © European Union, 2021. European Commission, Directorate-General for Research and Innovation, She Figures Handbook 2021, Annex 4 (https://doi.org/10.2777/003736). Extracted 390 code pairs from PDF pages 197–212 and matched OpenAlex subfields only when both the ID and normalized label agreed. |
| OpenAlex subfields list | `backend/fields/openalex_subfields.csv` | CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/) | OpenAlex (https://api.openalex.org/subfields). Pinned 252 numeric subfield IDs and display names. |
| OpenAIRE Graph Fields of Science vocabulary (`dnet:fos`) | `backend/fields/openaire_fos_to_ford.csv` | CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | OpenAIRE (https://api.openaire.eu/vocabularies/dnet:fos.json). Extracted six top-level and 40 second-level OECD-aligned codes and labels. |

For the original classification sources, credits and changes, see the [correspondence tables](backend/fields/README.md).

The optional Local intelligence download includes the [Qwen3-Embedding-0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) encoder graph, weights and tokenizer under Apache-2.0. The OpenAlex SDG classifier in the download (`classification-model.json`) is available under CC0-1.0. The app lists the file versions, licenses and checksums in `backend/data/classification-model.json`.

The eight grant and publication classifiers in `backend/data/classification-heads/` ship with Conceptions. They are separate from the OpenAlex download. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for the applicable terms and notices.

The 378 UN Sustainable Development Goal keyword rules come from [Aurora v5](https://doi.org/10.5281/zenodo.3817445)
([snapshot](https://github.com/Aurora-Network-Global/sdg-queries/tree/9acd03d),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Credit goes to Aurora
Universities Network, René Otten, Eike Spielberg, Felix Schmidt, Maurice Vanderfeesten,
Alessandro Arienzo, Roberto delle Donne, Ignasi Salvadó Estivill, José Luis González Ugarte,
Didier Vercueil, Nykohla Strong, Linda Hasse, Ane Sesma, Baldvin Zarioh, Friedrich Gaigg,
Nicolien van der Grijp and Yasin Gunes.

Conceptions adapts these queries to match phrases, exclusions and word proximity separately in publication and grant titles and abstracts.

## Data sources and their terms

Conceptions also retrieves records at run time. Each source sets its own terms. Where a source
requires attribution, the app shows it with the record.

| Source | Terms |
|---|---|
| DOAJ journal metadata | CC0, https://doaj.org/terms/ |
| OpenAlex source metadata | CC0, https://help.openalex.org/api/ |
| OpenAIRE Graph | CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ . Project metadata from the OpenAIRE Graph, https://graph.openaire.eu . |
| Government of Canada, Proactive Disclosure of Grants and Contributions | Open Government Licence - Canada, https://open.canada.ca/en/open-government-licence-canada/ |
| GrantConnect Grant Awards (Australia) | https://help.grants.gov.au/terms-of-use/ |
| Crossref and Retraction Watch notices | Bibliographic metadata and the CC0 Retraction Watch Database, https://www.crossref.org/documentation/retrieve-metadata/#licensing |
| NIH RePORTER, NSF Award Search, UKRI Gateway to Research, EU CORDIS, ARC, NHMRC, MRFF, NWO, Europe PMC, Grants.gov and other connected sources | Each service's own terms of use. |

Any copy of source records kept in a distribution stays subject to the terms of the service that supplied it.

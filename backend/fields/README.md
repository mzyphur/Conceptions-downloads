# Research field correspondence tables

Conceptions uses these published tables to compare research fields across classification systems.

## Source files, credits, and licenses

### Australian and New Zealand Standard Research Classification 2020 Correspondence Table - Fields of Research and Development 2015
- **File:** `anzsrc2020for_ford_correspondence.xlsx`
- **SHA-256:** `7e159d92a61d13e06a4c0f294025a1f083cde10cbe8c7d6d95ab9371d0b36108`
- **Publisher:** Australian Bureau of Statistics and Stats NZ (2020-06-30)
- **Source URL:** https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020for_ford_correspondence.xlsx
- **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Credit:** Australian Bureau of Statistics and Stats NZ; (c) Commonwealth of Australia 2020; (c) Crown Copyright New Zealand 2020.
- **Changes:** Extracted Table 1 into CSV preserving text FORD codes (including 2.10), partial (p) and bold flags, 6-digit inclusions/exclusions, and explanatory notes. Left unclassified: conflicting 4-digit placements and labels (3009, 3214, 3602) and 6-digit inclusions/exclusions whose labels contradict the official ANZSRC 2020 FoR vocabulary or conflict across FORD subfields.

### 1297.0 ANZSRC - Australian and New Zealand Standard Research Classification, 2020 - Correspondence Tables
- **File:** `anzsrc2020_anzsrc2008_correspondences.xlsx`
- **SHA-256:** `cc91c94502bea787d93c6d7dfd4bccbe08ed14b7f4ae676a5b07540de55299bf`
- **Publisher:** Australian Bureau of Statistics and Stats NZ (2025-10-24)
- **Source URL:** https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020_anzsrc2008_correspondences.xlsx
- **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Credit:** Australian Bureau of Statistics and Stats NZ; (c) Commonwealth of Australia 2025; (c) Crown Copyright New Zealand 2025.
- **Changes:** Extracted Table 1 (2020 FoR to 2008 FoR) and Table 2 (2008 FoR to 2020 FoR) as separate directional CSVs preserving partial (p) flags and leading zeros. Deduplicated one exact repeated row in Table 2 (row 652: 080303 -> 460404, partial).

### She Figures Handbook 2021, Annex 4: Correspondence of ASJC sub-categories with fields of Research and Development
- **Document:** *She Figures Handbook 2021*, Annex 4 PDF
- **SHA-256:** `7b3f8d2f38e58b63dce462f1b62502becddc40179077b928a8de93550d1a6399`
- **Publisher:** European Commission, Directorate-General for Research and Innovation (2021-09)
- **Source URL:** https://doi.org/10.2777/003736
- **License:** [Commission Decision 2011/833/EU (reuse authorised with acknowledgment)](https://eur-lex.europa.eu/eli/dec/2011/833/oj/eng)
- **Credit:** (c) European Union, 2021. Source: European Commission, She Figures Handbook 2021, Annex 4 (DOI: 10.2777/003736).
- **Changes:** Extracted all 390 ASJC-to-FORD pairs across PDF pages 197-212 (printed pages 185-200), cross-checked between coordinate TSV and layout text extractions. Preserved text FORD codes and raw PDF labels. Joined to OpenAlex subfields only where numeric ID and normalized label words both match (accounting for British/American spellings and reordered parenthetical clinical labels).

### OpenAlex Subfields taxonomy (252 subfields)
- **Document:** OpenAlex subfields API JSON snapshot
- **SHA-256:** `3d81c36cddf5d151766ddac335c84d0460e44d38a1f666700033cf54fca2827a`
- **Publisher:** OpenAlex (2026-12)
- **Source URL:** https://api.openalex.org/subfields
- **License:** [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Credit:** OpenAlex (CC0).
- **Changes:** Extracted numeric subfield ID and display name pairs used to verify strict ID and normalized label joins against ASJC.

### OpenAIRE Graph Fields of Science vocabulary (dnet:fos)
- **Document:** OpenAIRE `dnet:fos.json` vocabulary snapshot
- **SHA-256:** `e0227ceecbad0c25644c619f15b57c7947a23c1a1d2ba82733b1d3bd16989a71`
- **Publisher:** OpenAIRE (2026-12)
- **Source URL:** https://api.openaire.eu/vocabularies/dnet:fos.json
- **License:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Credit:** OpenAIRE Graph Fields of Science vocabulary (dnet:fos), CC BY 4.0.
- **Changes:** Extracted the 6 top-level (2-digit) and 40 second-level (4-digit) OECD-aligned prefix and label pairs from dnet:fos.

## Generated tables

| Table | Rows | SHA-256 |
|---|---|---|
| `ford_2015.csv` | 48 | `838a90a5cc07e7ed92a6d4a169748c7bf6fd4ed27f7f74c2383c1e24b16cee76` |
| `anzsrc2020_for_to_ford.csv` | 538 | `c36ee46d5aeb6ffa5b80756ea3bc360eaa3b3054827ab168131b86675f5264ec` |
| `anzsrc2020_to_2008.csv` | 2460 | `51b1737ac44ac8694ae084b7bc0187c7b5b34e43015f8373cfce51dcbe9840cb` |
| `anzsrc2008_to_2020.csv` | 2442 | `eaadeecba812fdb20280f7cf407f0879e142879101b1d6dfc8bf8e882389a90d` |
| `openalex_subfields.csv` | 252 | `7869a3ba228e3c5fd3c05c14ceadff7bbae107cc706633c4100a45b1c7def58b` |
| `asjc_to_ford.csv` | 390 | `422409aef16de97cdddadfd2c69e7e7b46990fa5757cbc20ab04472fe36b23b4` |
| `openaire_fos_to_ford.csv` | 46 | `184e3508c58a1fc55ebdb94036fd3c361ad2298be2ce4a2d803c48f3ed102b32` |

Combined table bundle version: `75bdbdb3286988b7a8e044b4e18968b216c5f20ae8deafb3ee31cc82638c7678`

## Unclassified ANZSRC FoR 2020 rows

Conflicting placements and labels in the ABS ANZSRC FoR 2020 to FORD workbook stay
unclassified rather than guessed:

- Group `3009`: conflicting labels and placements
- Group `3214`: conflicting placements
- Group `3602`: conflicting placements
- Field `440708`: label mismatch with ANZSRC 2020
- Field `450101`: conflicting inclusions and label mismatch with ANZSRC 2020
- Field `450104`: label mismatch with ANZSRC 2020
- Field `450111`: conflicting inclusions and label mismatch with ANZSRC 2020
- Field `450112`: conflicting inclusions and label mismatch with ANZSRC 2020
- Field `450115`: label mismatch with ANZSRC 2020
- Field `450116`: conflicting inclusions and label mismatch with ANZSRC 2020
- Field `450117`: label mismatch with ANZSRC 2020
- Field `450126`: code not in ANZSRC 2020
- Field `450303`: label mismatch with ANZSRC 2020
- Field `451805`: label mismatch with ANZSRC 2020

# Research field classifications and correspondences

Conceptions uses the OECD Frascati Manual 2015 Fields of Research and Development (FORD) hierarchy (6 broad fields and 42 subfields) as the hub classification when comparing research fields across sources. The [published correspondence tables](../../backend/fields/README.md) show where each mapping comes from. Original source codes are always kept alongside mapped values.

## Published tables, coverage, and licenses

| Correspondence | Pinned files | Coverage and rules | Source, credit, and license |
|---|---|---|---|
| **ANZSRC FoR 2020 → OECD FORD 2015** | `backend/fields/ford_2015.csv`, `backend/fields/anzsrc2020_for_to_ford.csv` | 538 rows from ABS Table 1 covering 2-digit divisions, 4-digit groups (`partial` and `bold` flags kept), 6-digit inclusions and exclusions, and explanatory notes. Preserves text codes including `2.10`. Six-digit inclusions override 4-digit placements (for example `410401 → 1.6`, while `4104` at 4-digit level stays a partial candidate for `1.5` and `1.6`). Conflicting placements and labels are left unclassified: 4-digit groups `3009`, `3214`, `3602` and 11 mis-coded or conflicting 6-digit fields (`440708`, `450101`, `450104`, `450111`, `450112`, `450115`, `450116`, `450117`, `450126`, `450303`, `451805`). Four 2020 groups absent from Table 1 (`3099`, `4299`, `4519`, `5005`) stay unmapped. | Australian Bureau of Statistics and Stats NZ (released 30 June 2020). © Commonwealth of Australia 2020; © Crown Copyright New Zealand 2020. [ABS correspondence file](https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020for_ford_correspondence.xlsx) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| **ANZSRC FoR 2020 ↔ 2008** | `backend/fields/anzsrc2020_to_2008.csv`, `backend/fields/anzsrc2008_to_2020.csv` | Separate directional tables (2,460 rows for 2020 → 2008; 2,442 distinct rows for 2008 → 2020 after deduplicating one exact repeated row, row 652 `080303 → 460404`). Preserves leading zeros and partial (`p`) flags. A 2008 group or division expands across its complete 6-digit 2008 vocabulary; multi-path or partial splits remain candidates unless every descendant path is complete and converges on one FORD code. Missing edition is never guessed from code ranges or award year. | Australian Bureau of Statistics and Stats NZ (released 24 October 2025). © Commonwealth of Australia 2025; © Crown Copyright New Zealand 2025. [ABS correspondence file](https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020_anzsrc2008_correspondences.xlsx) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| **ASJC / OpenAlex subfield → OECD FORD 2015** | `backend/fields/asjc_to_ford.csv`, `backend/fields/openalex_subfields.csv` | 390 ASJC → FORD pairs across 333 distinct ASJC codes (covering 38 of 42 FORD subfields; `2.8`, `2.10`, `3.5`, and `4.4` have no Annex 4 row). Genuine multi-tag rows such as `3312` (`5.4` and `5.6`) count under each assigned FORD subfield. OpenAlex subfields (252 total) join only when both numeric ID and normalized label words match Annex 4 (accounting for British/American spellings and reordered parenthetical clinical labels such as `2728` OpenAlex `Clinical Neurology` against Annex 4 `Neurology (clinical)`): **251 of 252** match; **1** stays unmapped due to a scope difference (`3306` OpenAlex `Health` against Annex 4 `Health (social science)`). For broad FORD `3` (Medical and health sciences), 83 verified OpenAlex subfields match, fitting within OpenAlex's 100-value OR filter limit. | © European Union, 2021. European Commission, Directorate-General for Research and Innovation, *She Figures Handbook 2021*, Annex 4 (PDF pages 197–212; printed pages 185–200). [DOI 10.2777/003736](https://doi.org/10.2777/003736) · [Commission Decision 2011/833/EU](https://eur-lex.europa.eu/eli/dec/2011/833/oj/eng) (reuse authorized with acknowledgment; third-party exceptions in the handbook do not apply to the extracted code pairs). OpenAlex subfields taxonomy: [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). |
| **OpenAIRE Fields of Science (`dnet:fos`) → OECD FORD 2015** | `backend/fields/openaire_fos_to_ford.csv` | 46 OECD-aligned terms (6 two-digit top-level fields `01`–`06` and 40 four-digit subfields `0101`–`0604`; `dnet:fos` omits `0107` and `0605`). Parsing requires both the numeric prefix and the normalized official label to agree (for example `0207 environmental engineering → 2.7` and `02 engineering and technology → 2`). Level-3 six-digit terms, missing prefixes, and mismatched prefix/label pairs stay unclassified. | OpenAIRE Graph Fields of Science vocabulary (`dnet:fos`). [OpenAIRE FOS documentation](https://graph.openaire.eu/docs/apis/graph-api/research-products/fields-of-science/) · [OpenAIRE Graph API terms](https://graph.openaire.eu/docs/apis/terms/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

## Candidate mappings and limits

- **Broader-to-finer mappings stay outside totals.** Projecting a broad field into a more detailed scheme (for example `FORD 1.6` to ANZSRC FoR 2020 groups `3101`, `3103`, and `3104`) marks the matches as possible mappings and excludes them from group totals.
- **No bundled ARC records.** ARC award codes are mapped at runtime from the record's own primary field and edition; no ARC dataset is bundled.
- **Third-party license boundaries.** UK HESA (HECoS/JACS → CAH), US NCSES/NSF directorates, and NIH RCDC have no licensed award-level FORD correspondence bundled here and stay outside these tables.

## Local inference

The optional classifier uses only the record's own text. It cannot establish who
owns a record. It keeps the medical and health sciences field (FORD 3) separate
from good health and well-being (SDG 3). There is no rule for “health” alone.

### Sustainable Development Goal queries and adaptations

The 378 nonempty query lines come from [Aurora v5](https://doi.org/10.5281/zenodo.3817445)
([snapshot](https://github.com/Aurora-Network-Global/sdg-queries/tree/9acd03d),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Credit goes to Aurora
Universities Network, René Otten, Eike Spielberg, Felix Schmidt, Maurice Vanderfeesten,
Alessandro Arienzo, Roberto delle Donne, Ignasi Salvadó Estivill, José Luis González Ugarte,
Didier Vercueil, Nykohla Strong, Linda Hasse, Ane Sesma, Baldvin Zarioh, Friedrich Gaigg,
Nicolien van der Grijp, and Yasin Gunes.

Conceptions normalizes quoted terms and retains the original
zero-based line index for each goal. The matcher case-folds words and evaluates
phrases, wildcards, exclusions, and unordered proximity within the title and
abstract separately. W/n permits up to n intervening words. It uses neither
indexed keywords nor stemming. The first matching span retains the original
punctuation and character offsets. The rules run without a download.

### Local scoring and evidence

The optional Qwen3-Embedding-0.6B model
encodes the title and abstract on the user's device. The app keeps the first
2,000 characters including the field names and separator. Title and abstract
must have compatible provenance. The app checks the running text for English
regardless of the language of the request. A non-English tag retained on the
record excludes it from scoring. Some sources, including Crossref grants and
PubMed, can supply language metadata that the normalized record omits.
In those cases the text check alone determines language eligibility.

ARC awards require ARC's own project title, not the label the app shows
while a title is unknown. In a
publication search, local scoring requires a DOI that OpenAlex checked
and could not match. A missing DOI, an interrupted lookup, or an OpenAlex
work without a field does not qualify. The app checks goals and fields
separately. A supplied or mapped field takes precedence over inferred
fields, but a record can still qualify for an inferred goal. A source
that could not be read or that explicitly returned an empty classification
blocks suggestions of that kind.

For each record type, the scoring files
give the weights, bias, cutoff, and reference counts for each label. The app
takes a dot product with the normalized embedding, adds the bias, and applies
the logistic function. A label needs a numeric cutoff and valid measurements.
Several labels can qualify for one record. FoR divisions are specific to
an edition. The two editions use the same embedding and separate scoring
rules. An inferred division in one edition never supplies an inferred
label for the other.

A matching goal rule can identify an exact passage. If the app cannot locate
the passage in the original text, it omits the quote. A semantic suggestion
can stand without a quote. Inspect the source record before relying on it.

### Interpreting validation

For each label, count a hit when both the reference and the classifier assign
it to the same record. Divide hits by suggestions to calculate precision and by
reference positives to calculate recall. A missing denominator leaves the rate
unavailable. Check the actual counts, especially for rare labels. A field with
no suggestions in the sample has no measured precision, even if the app later
suggests it on another record.

The evaluation measures agreement before source precedence. It counts
record and label pairs. A record can contribute to more than one label.
Source labels, mapped fields, and labels assigned by a separate model
have different limitations. Agreement with OpenAlex goal tags may be higher
because OpenAlex uses a related model. Rates on a sample enriched for rare
labels can differ from those on a general search. Use these figures to judge the sample. Performance on a new source can vary.

### Reference samples for the local model

The table pools label assignments across each sample. For instance, the model
suggested 540 FoR 2020 divisions across 627 grants, of which 426 matched.
The same grants had 764 reference assignments, so the model missed 338.
For a particular division, open its evidence to see the counts for that
division alone.

| Scheme | Records | Matches / suggestions | Matches / reference assignments |
|---|---:|---:|---:|
| FoR 2020 | 627 grants | 426 / 540 | 426 / 764 |
| FoR 2020 | 2,129 publications | 1,879 / 2,373 | 1,879 / 3,824 |
| FoR 2008 | 981 grants | 479 / 618 | 479 / 981 |
| FoR 2008 | 921 publications | 738 / 961 | 738 / 1,318 |
| OECD FORD | 633 grants | 552 / 648 | 552 / 800 |
| OECD FORD | 450 publications | 292 / 351 | 292 / 450 |
| UN goals | 299 grants | 151 / 168 | 151 / 329 |
| UN goals | 920 publications | 951 / 975 | 951 / 974 |

- **FoR.** The 2020 grant references use ARC primary divisions and NHMRC
  fields. The 2008 grant references use historical ARC awards. Publication
  references come from Figshare and DataCite journal records. The 921
  publications form a subset of the 2020 sample with unambiguous mappings
  into 2008. Accuracy against original 2008 publication codes remains unknown.
- **FORD.** The grant references use ARC mappings, CORDIS subjects, UKRI
  subject areas, and proxies based on NSF directorates and NIH funding.
  An agency proxy can miss other fields in a multidisciplinary grant.
  The publication sample has 75 articles per broad field, mapped from
  OpenAlex subfields.
- **Goals.** Separate AI judgments supply the grant references.
  OpenAlex supplies the publication references. The sample includes 280
  additional works selected to cover less common goals.

The samples can overlap. Keep the denominators separate. Before comparing
institutions, check how many records each source classified and how the
counts change when you include inferred labels.

The grant samples produced no suggestions for SDGs 1, 5, and 17 or FoR
2020 divisions 33, 43, and 50. Precision for those labels is unmeasured.
Conceptions can suggest FoR 2008 division 07 (Agricultural and Veterinary
Sciences) for publications. The validation data contain no predictions or
reference assignments for this division, so precision and recall are unavailable.

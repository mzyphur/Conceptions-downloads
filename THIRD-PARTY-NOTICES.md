# Third-party notices

See the [Conceptions Noncommercial License](LICENSE) for the terms that apply to Conceptions. The following materials retain their own licenses, attribution requirements and other terms.

## Bundled files

Paths starting with `backend/` or `frontend/` are relative to `Conceptions.app/Contents/Resources/app/` on macOS and to `app\` beside `Conceptions.exe` on Windows. Paths inside bundled Python are relative to `Conceptions.app/Contents/Resources/python/lib/python3.13/site-packages/` on macOS and to `python\Lib\site-packages\` beside `Conceptions.exe` on Windows. The license texts in `third-party-licenses/` ([Apache 2.0](third-party-licenses/Apache-2.0.txt), [BSD 3-Clause](third-party-licenses/BSD-3-Clause.txt), [MIT](third-party-licenses/MIT.txt), [MPL 2.0](third-party-licenses/MPL-2.0.txt), [PSF 2.0](third-party-licenses/PSF-2.0.txt), [Unicode 3.0](third-party-licenses/Unicode-3.0.txt), [Unlicense](third-party-licenses/Unlicense.txt) and [zlib](third-party-licenses/Zlib.txt)) apply only to the third-party components identified below.

### App assets and data (Mac and Windows)

| Material | Files | License | Source |
|---|---|---|---|
| Montserrat font, weights 400, 500, 600 and 700, and 300 italic | `frontend/assets/fonts/montserrat-*.ttf`, and the smaller copies that saved web pages carry, `frontend/assets/fonts/montserrat-*.woff2` | SIL Open Font License 1.1 (text in `frontend/assets/fonts/OFL.txt`) | Copyright 2011 The Montserrat Project Authors, https://github.com/JulietaUla/Montserrat |
| Instats logo | `frontend/assets/instats-logo.svg` | Instats trademark. Separate permission required. | Instats |
| Opening sound | `frontend/assets/opening.m4a` (also copied to `Contents/Resources/opening.m4a` by the Mac browser-launcher fallback) | Public domain | Opening: George Gershwin, Rhapsody in Blue (1924 jazz band version), performed by the United States Marine Band, 2018; a work of the US federal government, public domain (Wikimedia Commons file US_Marine_Band_Rhapsody_in_Blue.oga). |
| Retraction Watch Database reinstatement extract | `backend/work_reinstatements.json` | CC0 | Retraction Watch Database, Crossref and the Center for Scientific Integrity, https://gitlab.com/crossref/retraction-watch-data/-/commit/f2e4432f5162cbed7454b51b1fb19edfb2f49dba |
| OpenAPC journal payment summary | `backend/data/openapc-venue-summary.json` | ODbL 1.0 database and DbCL 1.0 contents | [OpenAPC release, attribution and method](backend/data/openapc-venue-summary.md) |
| Places of research organizations | `backend/data/places.json.gz` | Organizations: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). City names and coordinates: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | Research Organization Registry (ROR) data release v2.17, 14 December 2026 (https://ror.org), which takes its city names and coordinates from GeoNames (https://www.geonames.org). Kept each organization's ID, names, cities, status, successors, website, the organizations it is part of and whether it has the type education, changed the names to one spelling for comparison, and left out the rest. |
| World country outlines | `frontend/data/outlines-110m.json` | Outlines: public domain. Packaging: ISC license (see [World country outlines](#world-country-outlines)) | Natural Earth 1:110m (4.1.0, https://www.naturalearthdata.com), reduced from `world-atlas` 2.0.2 (https://github.com/topojson/world-atlas). |
| Abbreviations that institutions in several countries use | `backend/data/arc-shared-names.json` | CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/) | Research Organization Registry (ROR) data release v2.17, 14 December 2026 (https://ror.org). Kept the names and countries of the institutions that share a short name with an organisation on the Australian Research Council's list. |
| ABS ANZSRC FoR 2020 to OECD FORD 2015 correspondence | `backend/fields/ford_2015.csv`, `backend/fields/anzsrc2020_for_to_ford.csv` | CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | Australian Bureau of Statistics and Stats NZ; © Commonwealth of Australia 2020; © Crown Copyright New Zealand 2020 (https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020for_ford_correspondence.xlsx). Converted Table 1 to CSV, retaining partial mappings and excluding conflicting rows from use. |
| ABS ANZSRC FoR 2020 and 2008 correspondences | `backend/fields/anzsrc2020_to_2008.csv`, `backend/fields/anzsrc2008_to_2020.csv` | CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | Australian Bureau of Statistics and Stats NZ; © Commonwealth of Australia 2025; © Crown Copyright New Zealand 2025 (https://www.abs.gov.au/statistics/classifications/australian-and-new-zealand-standard-research-classification-anzsrc/2020/anzsrc2020_anzsrc2008_correspondences.xlsx). Converted each direction to a separate CSV, preserving partial mappings and leading zeros. Removed one duplicate row from Table 2. |
| European Commission She Figures Handbook 2021, Annex 4 (ASJC to FORD) | `backend/fields/asjc_to_ford.csv` | Commission Decision 2011/833/EU (https://eur-lex.europa.eu/eli/dec/2011/833/oj/eng); reuse authorised provided the source is acknowledged | © European Union, 2021. European Commission, Directorate-General for Research and Innovation, She Figures Handbook 2021, Annex 4 (https://doi.org/10.2777/003736). Extracted 390 code pairs from PDF pages 197–212 and matched OpenAlex subfields only when both the ID and normalized label agreed. |
| OpenAlex subfields list | `backend/fields/openalex_subfields.csv` | CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/) | OpenAlex (https://api.openalex.org/subfields). Pinned 252 numeric subfield IDs and display names. |
| OpenAIRE Graph Fields of Science vocabulary (`dnet:fos`) | `backend/fields/openaire_fos_to_ford.csv` | CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | OpenAIRE (https://api.openaire.eu/vocabularies/dnet:fos.json). Extracted six top-level and 40 second-level OECD-aligned codes and labels. |

For the original classification sources, credits and changes, see the [correspondence tables](backend/fields/README.md).

### Python runtime and bundled packages

| Material | App | Files | License | Source |
|---|---|---|---|---|
| Python 3.13.18 runtime | Mac and Windows | `Contents/Resources/python` (Mac); `python\` beside `Conceptions.exe` (Windows) | [PSF 2.0](third-party-licenses/PSF-2.0.txt). Built-in libraries keep their own permissive licenses; text is in `python/lib/python3.13/LICENSE.txt` (Mac) | python-build-standalone release 20261124, https://github.com/astral-sh/python-build-standalone |
| pip 26.3 (inside Python runtime archive) | Mac and Windows | `site-packages/pip`, `pip-26.3.dist-info/licenses/` (includes vendored package licenses) | MIT | https://pip.pypa.io/ |
| ONNX Runtime 1.32.0 | Mac and Windows | `site-packages/onnxruntime` | [MIT](third-party-licenses/MIT.txt). The package includes its `LICENSE` and `ThirdPartyNotices.txt` | Microsoft, https://github.com/microsoft/onnxruntime |
| Tokenizers 0.22.2 | Mac and Windows | `site-packages/tokenizers` | [Apache 2.0](third-party-licenses/Apache-2.0.txt). The wheel includes no license file; `METADATA` names Apache Software License | https://github.com/huggingface/tokenizers |
| NumPy 2.5.5 | Mac and Windows | `site-packages/numpy`, `numpy-2.5.5.dist-info/licenses/` | `BSD-3-Clause AND 0BSD AND MIT AND Zlib AND CC0-1.0` (`METADATA` `License-Expression`); component texts in `numpy-2.5.5.dist-info/licenses/` | https://numpy.org/ |
| certifi 2026.11.20 | Mac and Windows | `site-packages/certifi`, `certifi-2026.11.20.dist-info/licenses/LICENSE` | [MPL 2.0](third-party-licenses/MPL-2.0.txt) | https://github.com/certifi/python-certifi |
| charset-normalizer 3.5.3 | Mac and Windows | `site-packages/charset_normalizer`, `charset_normalizer-3.5.3.dist-info/licenses/LICENSE` | MIT (copyright notice in package `LICENSE`) | https://github.com/jawah/charset_normalizer |
| filelock 4.5.3 | Mac and Windows | `site-packages/filelock`, `filelock-4.5.3.dist-info/licenses/LICENSE` | MIT (copyright notice in package `LICENSE`) | https://github.com/tox-dev/filelock |
| flatbuffers 26.12.11 | Mac and Windows | `site-packages/flatbuffers`, `flatbuffers-26.12.11.dist-info/licenses/LICENSE` | [Apache 2.0](third-party-licenses/Apache-2.0.txt) | https://google.github.io/flatbuffers/ |
| fsspec 2026.9.0 | Mac and Windows | `site-packages/fsspec`, `fsspec-2026.9.0.dist-info/licenses/LICENSE` | [BSD 3-Clause](third-party-licenses/BSD-3-Clause.txt) | https://github.com/fsspec/filesystem_spec |
| hf-xet 1.8.2 | Mac and Windows | `site-packages/hf_xet`, `hf_xet-1.8.2.dist-info/licenses/LICENSE` | [Apache 2.0](third-party-licenses/Apache-2.0.txt) | https://huggingface.co/docs/hub/xet/index |
| huggingface_hub 0.36.2 | Mac and Windows | `site-packages/huggingface_hub`, `huggingface_hub-0.36.2.dist-info/licenses/LICENSE` | [Apache 2.0](third-party-licenses/Apache-2.0.txt) | https://github.com/huggingface/huggingface_hub |
| idna 3.22 | Mac and Windows | `site-packages/idna`, `idna-3.22.dist-info/licenses/LICENSE.md` | [BSD 3-Clause](third-party-licenses/BSD-3-Clause.txt) | https://github.com/kjd/idna |
| packaging 26.4 | Mac and Windows | `site-packages/packaging`, `packaging-26.4.dist-info/licenses/` (`LICENSE`, `LICENSE.APACHE`, `LICENSE.BSD`) | [Apache 2.0](third-party-licenses/Apache-2.0.txt) OR BSD-2-Clause | https://packaging.pypa.io/ |
| protobuf 7.37.0 | Mac and Windows | `site-packages/google/protobuf`, `protobuf-7.37.0.dist-info/LICENSE` | [BSD 3-Clause](third-party-licenses/BSD-3-Clause.txt) | https://developers.google.com/protocol-buffers/ |
| PyYAML 6.0.4 | Mac and Windows | `site-packages/yaml`, `pyyaml-6.0.4.dist-info/licenses/LICENSE` | MIT (copyright notice in package `LICENSE`) | https://pyyaml.org/ |
| requests 2.34.2 | Mac and Windows | `site-packages/requests`, `requests-2.34.2.dist-info/licenses/` (`LICENSE`, `NOTICE`) | [Apache 2.0](third-party-licenses/Apache-2.0.txt) | https://requests.readthedocs.io/ |
| tqdm 4.70.1 | Mac and Windows | `site-packages/tqdm`, `tqdm-4.70.1.dist-info/licenses/LICENCE` | [MPL 2.0](third-party-licenses/MPL-2.0.txt) AND MIT (copyright notice in package `LICENCE`) | https://tqdm.github.io/ |
| typing_extensions 4.16.0 | Mac and Windows | `site-packages/typing_extensions.py`, `typing_extensions-4.16.0.dist-info/licenses/LICENSE` | [PSF 2.0](third-party-licenses/PSF-2.0.txt) | https://github.com/python/typing_extensions |
| urllib3 2.8.0 | Mac and Windows | `site-packages/urllib3`, `urllib3-2.8.0.dist-info/licenses/LICENSE.txt` | MIT (copyright notice in package `LICENSE.txt`) | https://github.com/urllib3/urllib3 |
| colorama 0.4.6 | Windows only | `site-packages/colorama` | [BSD 3-Clause](third-party-licenses/BSD-3-Clause.txt) | https://github.com/tartley/colorama |
| tzdata 2026.6 | Windows only | `site-packages/tzdata` | [Apache 2.0](third-party-licenses/Apache-2.0.txt). Bundles public-domain IANA Time Zone Database files | https://github.com/python/tzdata |
| Microsoft Visual C++ runtime files (`msvcp140.dll`, `msvcp140_1.dll`, `vcruntime140.dll`, `vcruntime140_1.dll`) | Windows only | Beside the bundled `python.exe` | Microsoft Visual Studio license terms, distributed unchanged | Microsoft, https://visualstudio.microsoft.com/license-terms/ |

### Desktop shell and native libraries

The desktop shell (`Conceptions.app/Contents/MacOS/Conceptions` on macOS, `Conceptions.exe` on Windows) compiles the Rust dependencies pinned in `shell/Cargo.lock`. Most crates use MIT or Apache 2.0 (`MIT`, `Apache-2.0`, `MIT OR Apache-2.0` or `Apache-2.0 OR MIT`). The direct dependencies and the runtime crates with other license terms are listed below.

| Material | App | Where | License | Source |
|---|---|---|---|---|
| Tauri 2.13.0, tauri-plugin-dialog 2.9.0, tauri-plugin-single-instance 2.4.5, wry 0.58.2, tao 0.38.0 | Mac and Windows | Compiled into shell binary | [Apache 2.0](third-party-licenses/Apache-2.0.txt) OR MIT (`tao`: Apache 2.0) | https://github.com/tauri-apps/tauri |
| serde 1.0.230, serde_json 1.0.157, open 5.4.5 | Mac and Windows | Compiled into shell binary | MIT OR [Apache 2.0](third-party-licenses/Apache-2.0.txt) (`open`: MIT) | https://serde.rs/ and https://github.com/Byron/open-rs |
| icu_normalizer 2.4.0 and ICU4X crates (`icu_collections`, `icu_locale_core`, `icu_normalizer_data`, `icu_properties`, `icu_properties_data`, `icu_provider`, `litemap`, `potential_utf`, `tinystr`, `writeable`, `yoke`, `zerofrom`, `zerotrie`, `zerovec`) | Mac and Windows | Compiled into shell binary | [Unicode 3.0](third-party-licenses/Unicode-3.0.txt) | https://github.com/unicode-org/icu4x |
| `alloc-no-stdlib` 3.0.0, `alloc-stdlib` 0.3.0, `brotli` 9.1.5, `brotli-decompressor` 6.4.2 | Mac and Windows | Compiled into shell binary | [BSD 3-Clause](third-party-licenses/BSD-3-Clause.txt) (`brotli`: `BSD-3-Clause AND MIT`; `brotli-decompressor`: `BSD-3-Clause/MIT`) | https://github.com/dropbox/rust-brotli |
| `cssparser` 0.38.0, `dtoa-short` 0.3.5, `option-ext` 0.2.0, `selectors` 0.41.0 | Mac and Windows | Compiled into shell binary | [MPL 2.0](third-party-licenses/MPL-2.0.txt) | https://crates.io/ |
| `foldhash` 0.2.0 | Mac and Windows | Compiled into shell binary | [zlib](third-party-licenses/Zlib.txt) | https://github.com/orlp/foldhash |
| `aho-corasick` 1.1.5, `byteorder` 1.5.1, `memchr` 2.8.4, `same-file` 1.0.6, `walkdir` 2.5.1 | Mac and Windows | Compiled into shell binary | [Unlicense](third-party-licenses/Unlicense.txt) OR MIT | https://crates.io/ |
| `adler2` 2.0.1, `dunce` 1.0.5, `miniz_oxide` 0.8.9/0.9.1, `raw-window-handle` 0.6.2 | Mac and Windows | Compiled into shell binary | `0BSD OR MIT OR Apache-2.0` (`adler2`); `CC0-1.0 OR MIT-0 OR Apache-2.0` (`dunce`); `MIT OR Zlib OR Apache-2.0` (`miniz_oxide`, `raw-window-handle`); [Apache 2.0](third-party-licenses/Apache-2.0.txt) and [zlib](third-party-licenses/Zlib.txt) | https://crates.io/ |
| `block2` 0.6.2, `objc2` 0.6.5, `objc2-app-kit` 0.3.2 (and related `objc2-*`, `dispatch2`), `libc` 0.2.191 | Mac only | Compiled into `Conceptions` | MIT (`block2`, `objc2`); `Zlib OR Apache-2.0 OR MIT` (`objc2-app-kit`, `dispatch2`); `MIT OR Apache-2.0` (`libc`) | https://github.com/madsmtm/objc2 and https://github.com/rust-lang/libc |
| whisper.cpp 1.8.3 speech engine | Windows only | Compiled into `Conceptions.exe` | MIT, with the notice under [Windows dictation](#windows-dictation) | Copyright (c) 2023-2024 The ggml authors, https://github.com/ggml-org/whisper.cpp |
| whisper-rs 0.16.0 and whisper-rs-sys 0.15.0 engine bindings | Windows only | Compiled into `Conceptions.exe` | [Unlicense](third-party-licenses/Unlicense.txt) | https://codeberg.org/tazz4843/whisper-rs |
| cpal 0.18.2 microphone input | Windows only | Compiled into `Conceptions.exe` | [Apache 2.0](third-party-licenses/Apache-2.0.txt) | The CPAL contributors, https://github.com/RustAudio/cpal |
| `sha2` 0.11.3, `windows-sys` 0.61.2, `webview2-com` 0.39.1, `winapi-util` 0.1.11 | Windows only | Compiled into `Conceptions.exe` | `MIT OR Apache-2.0` (`sha2`, `windows-sys`); MIT (`webview2-com`); [Unlicense](third-party-licenses/Unlicense.txt) OR MIT (`winapi-util`) | https://crates.io/ |

### Optional downloads and bundled classifiers

The optional Local intelligence download includes the [Qwen3-Embedding-0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) encoder graph, weights and tokenizer under Apache-2.0. The OpenAlex SDG classifier in the download (`classification-model.json`) is available under CC0-1.0. The app lists the file versions, licenses and checksums in `backend/data/classification-model.json`.

The optional Windows dictation download is OpenAI's [Whisper](https://github.com/openai/whisper) `base` speech model in the format whisper.cpp reads (`ggml-base.bin`, from https://huggingface.co/ggerganov/whisper.cpp), under the MIT License. The app lists its size and checksum in `shell/speech-models.json`. The notice is under [Windows dictation](#windows-dictation).

The eight grant and publication classifiers in `backend/data/classification-heads/` ship with Conceptions on Mac and Windows. They are separate from the OpenAlex download. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for the applicable terms and notices.

The 378 UN Sustainable Development Goal keyword rules come from [Aurora v5](https://doi.org/10.5281/zenodo.3817445)
([snapshot](https://github.com/Aurora-Network-Global/sdg-queries/tree/9acd03d),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Credit goes to Aurora
Universities Network, René Otten, Eike Spielberg, Felix Schmidt, Maurice Vanderfeesten,
Alessandro Arienzo, Roberto delle Donne, Ignasi Salvadó Estivill, José Luis González Ugarte,
Didier Vercueil, Nykohla Strong, Linda Hasse, Ane Sesma, Baldvin Zarioh, Friedrich Gaigg,
Nicolien van der Grijp and Yasin Gunes.

Conceptions adapts these queries to match phrases, exclusions and word proximity separately in publication and grant titles and abstracts.

## World country outlines

`frontend/data/outlines-110m.json` derives country boundaries from Natural Earth 1:110m (version 4.1.0, public domain) packaged in `world-atlas` 2.0.2 under the ISC License:

```
Copyright (c) 2013-2019, Michael Bostock

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

## Windows dictation

The whisper.cpp speech engine and the Whisper speech model are each offered under the MIT License. This notice applies only to those two components.

whisper.cpp: Copyright (c) 2023-2024 The ggml authors

Whisper model: Copyright (c) 2022 OpenAI

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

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

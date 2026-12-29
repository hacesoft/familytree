[🇨🇿 Česky](../cz/03_DATA.md) | [🇬🇧 English](03_DATA.md)

# GEDCOM 7 / GEDZIP evidence

The app imports FamilySearch GEDCOM 7 (`.ged`) and GEDZIP (`.gdz`), with `gedcom.ged` at the archive root. Local `FILE` references must resolve to safe paths and actual archive entries. Supported JPEG, PNG, GIF and WebP images are checked by content and stored in Files before database changes. Missing or invalid images abort the import. Unsupported media retain metadata and remain in the archived original.

Import ordinary ZIP archives containing exactly one .ged or .gedcom file (also in a subfolder); multiple GEDCOM files are rejected instead of guessed. The original ZIP is archived unchanged. GEDZIP (.gdz) still requires root-level gedcom.ged and GEDCOM 7. Manual character encoding selection works for ordinary ZIP archives.

For GEDCOM 7 in a subfolder, relative local media references are resolved within that folder, not elsewhere in the ZIP. GEDCOM 5.x local media remain subject to the existing legacy import limitations. The existing ZIP safety and size limits apply.

Open **⋮ → Import family tree / backup → GEDCOM 7 / GEDZIP** and select a file and an import destination (new or empty family tree). Enter a stable origin key and inspect the preview. It includes people, families, events, assertions, citations, media, places, tasks, notes, unknown notes and differences. Confirm the checked package to import. The original file is archived in **Files/Rodokmen/Import/tree ID/**. The upload hash is checked again on confirmation.

For a later complete package choose **Update this origin by UID** in the same tree. Stable GEDCOM `UID` identifies people and families; a changed record without UID cannot be safely synchronized. Existing manual edits to the displayed person or event are retained and reported. Records absent from the newer package remain marked for review; their imported relationship edges are hidden. A change to the members of an existing displayed relationship stops for manual review. Repeating an unchanged upload does not duplicate people.

Repeated standard `NAME`, `BIRT` and `MARR` structures remain separate variants. `FAMC.STAT CHALLENGED` is drawn with a dashed edge, while `DISPROVEN` remains evidence without an edge. Sources and citations with `PAGE`, `DATA.TEXT` and `QUAY` remain separate; `QUAY` is not a research confidence percentage. Shared standard `SNOTE` records named `NF_`, `NP_` and `NR_` are interpreted as research facts, a place catalog and tasks. Every original note text and owner link is retained, including unknown `NOTE/SNOTE`. The first standard structure may be displayed as preferred; confidence does not automatically select it.

The original GEDCOM/GEDZIP/ZIP is retained byte for byte for archival use. A full GEDZIP re-export is not yet available. Back up both the Nextcloud database and Files.

### Deleting an imported record
Deleting a person, relationship or event from the tree preserves the original research record but clears its link to the deleted item. A later explicit import of the same source may recreate a person or relationship that is still present in the source. Existing invalid references from older releases are not automatically repaired.

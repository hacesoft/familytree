# Native backup and journal interchange

- #9 — GEDCOM 5.5.x: normalize untagged note continuations before UTF-8 validation, retain literal U+FFFD with a warning and recover one-sided FAMC links with PEDI adopted/foster. The original file is archived unchanged. Only an unambiguous birth family (or a single untyped family) is projected into the tree; other variants are retained in research records with PEDI. Other inconsistent links and invalid encodings remain rejected.


## GEDCOM 5.x

Import GEDCOM 5.5 and 5.5.1 with encoding selection and a sample of names. Versions 5.0 through 5.4 and 5.5.5 have partial support. Preview the source program, possible duplicates and sample record identifiers for tags to review. Export is unchanged.

GEDCOM 5.x imports automatically repair valid UTF-8 characters split across adjacent CONC lines by MyHeritage exports, before final encoding validation. The preview reports the number of repaired characters. The original file is archived unchanged; other invalid UTF-8 is still rejected.

Import ordinary ZIP archives containing exactly one .ged or .gedcom file (also in a subfolder); multiple GEDCOM files are rejected instead of guessed. The original ZIP is archived unchanged. GEDZIP (.gdz) still requires root-level gedcom.ged and GEDCOM 7. Manual character encoding selection works for ordinary ZIP archives.

For GEDCOM 7 in a subfolder, relative local media references are resolved within that folder, not elsewhere in the ZIP. GEDCOM 5.x local media remain subject to the existing legacy import limitations. The existing ZIP safety and size limits apply.

Start with automatic detection for `.ged` and `.gedcom`. If the file only specifies ANSI or names look wrong, choose the encoding manually and preview again. Try Windows-1250 for older Central European Windows exports or CP852 for DOS. Conversion runs in memory. The original file is archived during import.

Check the names, person and relationship counts and unusual tags. Sample references identify records in the source file. Matching given names, surnames and nonempty birth dates within this file produce possible duplicate groups. The preview lists up to 50 groups with ten references each. No automatic merging occurs. Legacy local image paths are skipped. Inline source descriptions are not converted into separate citations.

The GEDCOM text limit is 10 MiB and 180,000 lines with up to 10,000 people. Other record and server limits apply. GEDCOM 7 and GEDZIP still require UTF-8.

UTF-8 · ASCII · UTF-16LE · UTF-16BE · ANSEL · Windows-1250 · Windows-1252 · ISO-8859-1 · ISO-8859-2 · CP852

**Downloaded filenames:** A single-tree backup or GEDCOM is named after the tree, e.g. `Charles_IV_Family_Tree_17112026_1151.zip` or `.ged` (DDMMYYYY_HHMM, local browser time). Spaces become underscores. A multi-tree ZIP backup uses `Vsechny_rodokmeny_DDMMYYYY_HHMM.zip`. The archive format and restore procedure remain unchanged.

**Native ZIP v2** (`hc-familytree-native-backup`, `formatVersion: 2`): full export of all 13 FamilyTree tables of owned trees, including research history/proposals, and accessible local attachments. ZIP root contains `manifest.json` with checksums and `data.json` containing all ordered tables, plus `files/<sha256>` blobs. Import previews and checks integrity, then restores as **new** trees; it never overwrites existing trees. External URLs are retained as references, not downloaded. Limits: 40 MiB data JSON, 48 MiB per attachment, 256 MiB attachments total, 3000 files. v1 ZIP restores are not supported in ZIP backup format v2. Back up private data securely.

**Research journal JSON v1** (`hc-familytree-research-journal`, `formatVersion: 1`): import/export of tasks, searches and evidence only. It does not contain genealogy facts, audit history, proposals or attachments, and does not update existing records when reimported. See [RESEARCH_JOURNAL_FORMAT.md](RESEARCH_JOURNAL_FORMAT.md).

**GEDCOM 7 / GEDZIP** is an interchange format, not the complete archive. Access full backup import/export via the app's top-left `⋯` menu and current tree's `⋯` context menu, not old bottom sidebar buttons.

## Charles IV sample family tree

The **[examples/](../../examples/)** folder contains a guide to using a Charles IV sample tree. GEDCOM or GEDZIP sample files are not included in the source or installation archives. To try the import workflow, use your own GEDCOM file or a separately published sample and create a **new tree**.

GEDCOM/GEDZIP is not a full native FamilyTree backup; the actual sample file is **not included in the release archives**. See the [sample import guide](../../examples/README.md).

## Choosing an import format

Open **⋯ → Import family tree / backup** and choose GEDCOM 5.x / 7 / GEDZIP (`.ged`, `.gedcom`, `.gdz`, or `.zip` with exactly one GEDCOM file) or the complete native FamilyTree backup (`.zip` with the documented FamilyTree manifest). GEDCOM can create a **new tree** directly after preflight, or import into an editable selected tree. Native backup restoration always creates separate trees and retains current records. A ZIP with no GEDCOM or multiple GEDCOM files is rejected in GEDCOM import mode. Only GEDCOM structures supported by the parser are projected into the database; auxiliary archive files remain in the archived original.


## Reviewing older attachments before a full backup

A historical link to a personal Nextcloud Files path does **not** by itself prove that the linked file should be shared with family-tree participants. Open **Application settings → Attachments → Review historical attachments** to see unapproved documents in the family trees that you own.

For each document, the review shows its family tree, title, original file path and availability in your own Nextcloud Files. **Select only files that genuinely belong to that family tree**, then explicitly approve the selection. FamilyTree copies the file into private tree-scoped application storage; it never changes the original. A reader or shared editor cannot approve the tree owner's private files. Editors can still attach new documents from files to which they have authorized access.

If a linked source is missing, invalid or too large, correct or replace the document attachment manually; there is no automatic approval in that case. When a **complete ZIP backup** detects unapproved historical links, it opens the same review. Once all required items are resolved, the export can proceed. Incomplete files are not silently omitted from a full backup. GEDCOM is an interchange format and does not provide access to personal files.

## Privacy of GEDCOM exports

A `.ged` export is a text interchange file containing people, visible relationships, life events, names, dates, places, occupations and notes. It does not embed birth or marriage certificate files, photos, the research journal or full verification history. Records of living people and children are not automatically anonymized; notes may contain sensitive details. Review the export before sharing. For complete backups use native ZIP and keep it in secure storage.

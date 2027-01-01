## 1.7.39 (2027-01-01)

- Fixed JSON/JavaScript inconsistencies in language catalogues; added sticky-toolbar translations in all 12 locales and mandatory catalogue and README naming checks.

## 1.7.38 (2027-01-01)

- Fixed clean installation: email column uses TEXT, with non-destructive upgrade migration and regression check; the 4096-character import limit is preserved.

## 1.7.37 (2027-01-01)

- Global personal sticky-toolbar preference, enabled by default; consistent dialog header controls and person attachment previews.

## 1.7.36 (2027-01-01)

- Local PDF.js first-page canvas previews, no iframe or external service.
- Attachment ZIP name includes the tree, scope and local download time; one identical root folder contains all files.

## 1.7.35 (2027-01-01)

- PDF previews in the catalog, archive P/F/Q and attachment editor; MIME-based fallback.
- GEDZIP import detects actual image/PDF content and resolves missing extensions only when unambiguous. Incorrect FORM metadata does not reject supported binary content.
- Legacy restored files within the same tree are supported; missing media can be recovered from the original ZIP or another same-tree copy only when the original SHA-256 matches.
- Correct image/PDF extensions on download without renaming stored files or changing archival references.
- Journal window controls grouped on the right, import/export actions on the left.

## 1.7.34 (2027-01-01)

- Archive P/F/Q: related local image, text and PDF previews in a right-hand column, based on explicit record or shared source references.
- Owner-only download of all local, non-removed attachments regardless of filters, with a privacy confirmation.
- Human-readable original filenames in attachment and complete backup ZIPs with collision handling. Old backups remain supported; new readable backup ZIPs require 1.7.34 or later.
- New imported and restored files use private AppData, and the original import archive is owner-only. Existing historical Files copies are not deleted.

## 1.7.33 (2027-01-01)

- Foster parents and foster children as separate directed relationships in quick relatives and person details, without adding biological parents.
- Compact person profile with top navigation and guide icons, one action row, and unfilled basic fields hidden.
- Additional family relationships and attachments expand when populated; optional per-account, tree, person and section browser memory.
- Regression tests for relationships, profile and section memory.

## 1.7.32 (2027-01-01)

- The mourning ribbon now sits at the upper-left corner of the portrait or silhouette, rather than across the face. The display preference is unchanged.

## 1.7.31 (2027-01-01)

- GEDCOM 5.5.x: recover untagged ADR1–ADR3 continuations with a separate warning and project structured addresses; archive the original unchanged.
- Allow event date text up to 255 characters with a non-destructive schema upgrade.
- Name prefixes and suffixes, email addresses, baptism date and place, religion; living-person checkbox beside the portrait. Age- and sex-aware silhouettes, including historical children.
- Regression tests for issue #9 (both synthetic reproductions, sanitized export, conversion and validation, existing large synthetic sample); run before developer builds.

## 1.7.30 (2026-12-31)

- Expand the research journal and document editor to available window size; remember the choice locally. Full-width catalogue with collapsible upload form and responsive cards.
- The owner can download each displayed group of local files (including unassigned files) as a ZIP; the existing 256 MiB limit remains and partial archives are not returned.
- Document detail includes image preview and zoom, PDF preview, editable working title, description, additional notes, and adding/removing people by ID or name.
- Reversible removal from the catalogue and person lists, with a removed-files filter and restoration. Original files and citations are preserved; research-export approval is cleared.

## 1.7.29 (2026-12-31)

- Archive, tasks, search log, evidence, proposals, history and file catalogue group records by the actual person IDs. A shared record appears once in its exact group and is found by filtering any associated person.
- Assign multiple persons or restore original links on tasks, search entries, findings and eligible archival records. Original claims, citations, relationships and verification remain intact. Unassigned records are grouped separately.
- Manual assignments are preserved in full ZIP backups with stable ID remapping; journal interchange JSON does not transfer these working assignments.

## 1.7.28 (2026-12-31)

- Personal mourning ribbon preference for deceased persons in classic and side tree views.
- Unified **Documents, registers and photographs** catalog with person/ID, type, approval and unassigned filters, and an index of all persons. Owners can set a working title and exact person assignments without changing the original file, archival citations or evidence.
- Research ZIP masks living persons and persons without a recorded death year, keeps identifiers and visible relationships, and excludes notes, diary, history, events and unapproved files. Only individually approved local files assigned to deceased persons with a recorded death year are permitted, verified by server-side SHA-256. Full private backup remains separate.

## 1.7.27 (2026-12-30)

- Person profiles always display IDs of parents, siblings, partners, children, godparents and godchildren. Relationship details also show IDs.
- Godparenthood is a separate directional relationship. Link an existing person or create a new one; the reverse godchildren list is automatic. It does not change parentage, tree generations or connecting lines. Native backups preserve godparenthood; existing GEDCOM exports do not transfer it.

## 1.7.26 (2026-12-30)

- Fixed rejection of valid downloads when Content-Disposition is missing or rewritten. ZIP is checked by its binary signature, with a fallback name based on the person ID; individual files use their stored filename. HTML/JSON errors are not saved as files. Ownership checks are unchanged.

## 1.7.25 (2026-12-30)

- In the person profile **Attachments** panel, the tree owner can download individual local documents and imported scans, or all in one ZIP. The server verifies ownership and file membership in the tree. Shared users retain preview access; external links are excluded from ZIP.

## 1.7.24 (2026-12-30)

- Under **Settings → Family navigation and person view**, enable **Show person IDs on tree cards**. IDs match the person details and search. This personal preference is off by default and applies to all classic and side tree directions.

## 1.7.23 (2026-12-30)

- **Name or ID** matches names and birth surnames regardless of letter case, accents or word order. Use 140, #140, ID 140, ID140 or id_140 for an exact ID match. The main search shows the first 25 matches. Click a result or use the arrow keys and Enter. Press Enter for a single match.

## 1.7.22 (2026-12-30)

- Select **Arrange tree → Generation spacing → By last generation** to double the ancestor spacing with each step towards younger generations. Missing ancestors retain their slots without creating records. This setting applies to classic and side views and is remembered per account and tree in this browser.

## 1.7.21 (2026-12-30)

- The tree carries spacing across generations, including slots for missing parents. The widest row has about two cards of padding on either side. Drag empty space with the left button to pan, select with the right button and Shift-drag to move the selection. The group button has been removed from the toolbar.

## 1.7.20 (2026-12-30)

- Relationship names, verification states and removal controls align in consistent columns. Narrow dialogs show the status below the name.

## 1.7.19 (2026-12-30)

- Classic and side views start at the widest generation of each connected component. Ties favor the older generation. A lone parent has an empty partner slot in the layout only. Cards are placed from the center outwards in the configured partner order.

## 1.7.18 (2026-12-30)

- Side layout allocates space by branch span. Improved mouse panning, top profile toolbar, expandable attachments and document usage in the research journal.

## 1.7.17 (2026-12-30)

- Final family-block ordering after applying partner order considers individual parent and child anchors, route crossings and overlaps. Both algorithms use bounded local refinement for connected components of up to 400 people; horizontal trunks have independent lanes. Generation levels and stored manual offsets are preserved.

## 1.7.16 (2026-12-30)

- Independent classic, circular and side navigation modes in the toolbar and default navigation settings. Separate tree directions and migration of the previously saved side orientation without changing tree data.

## 1.7.15 (2026-12-30)

- Four classic tree directions exclusively in Appearance settings. Both layout algorithms use the orientation for generation traversal and use swapped card dimensions in side mode. Independent male/female order preferences for unambiguous couples and co-parent pairs. Connection routing, evidence marks, print and drag coordinates follow the selected axes; switching direction does not rewrite manual offsets.

## 1.7.14 (2026-12-30)

- Person-specific dialogs display the reference name and ID in the header when adding relationships, setting parents, adding children or siblings, using quick-add, editing a person, adding events or managing documents. Selecting another person does not change the header.

## 1.7.13 (2026-12-30)

- Quick family overview displays existing parents, siblings, partners and children with individual relationship evidence marks, navigation and add actions. Hidden links are counted separately. Classic tree direction is directly accessible in the toolbar and Appearance settings; this personal preference does not change tree data.

## 1.7.12 (2026-12-30)

- Distinguish existing relationships suppressed by the import filter from ordinary duplicates. Person details list suppressed links; explicit confirmation includes the existing link in the tree while retaining identity, documents, original claims and verification. Reject a third displayed parent or a cycle; later conflicts do not silently override other links. The separate display choice is audited and retained in full ZIP backups.

## 1.7.11 (2026-12-30)

- Personal classic tree direction (ancestors above or below) in Arrange tree. Saved per account; relationships and stored coordinates are unchanged. Fix the search placeholder and retain up to 50 shared manual layout changes in the browser per account and tree. Previously unrecorded changes cannot be restored; incompatible structure or offsets invalidate history.

## 1.7.10 (2026-12-30)

- Restore deleted parent and partner links from audit history, retaining their stable UID, with identity, duplicate, cycle and existing-parent checks. Restore evidence when safely identifiable; older direct document links may be unavailable. Recognized imported text is separated from personal notes; resolved F claims remain archived and can be reopened without changing original confidence.

## 1.7.9 (2026-12-30)

- Individual parent and partner relationship marks in the classic tree and print: ★ verified, ◇ sourced, ! disputed. Person overview displays a mark for the specific relative; sibling evidence is derived only from supported links to a shared parent. Evidence status is unchanged.

## 1.7.8 (2026-12-29)

- Residence entries have notes. Person cards support repeatable historical marital status and age at marriage with optional date and notes. Partnership review has separate wedding date, municipality, house number, parish and religion fields; these do not verify a relationship. Native ZIP preserves all fields; GEDCOM exports person details and family MARR with supplemental notes.

## 1.7.7 (2026-12-29)

- People have an Addresses section supporting multiple residences and optional dates or periods. Person and residence changes are transactional; existing events and links are retained. Addresses are included in native ZIP backups and GEDCOM RESI/ADDR export; import recognizes RESI/PLAC and RESI/ADDR.

## 1.7.6 (2026-12-29)

- Classic tree cards wrap the full person name without ellipsis; evidence badges, dates and the quick-add relative control occupy a separate row. Card width and connection behavior are unchanged.

## 1.7.5 (2026-12-29)

- Manual person matching in research findings import: suggestions by name, birth surname, birth date, database ID or stable ID. Explicit selection and a fresh preview are required after changes. Choosing another ZIP clears previous manual matches.

## 1.7.4 (2026-12-29)

- #9 — GEDCOM 5.5.x: normalize untagged note continuations before UTF-8 validation, retain literal U+FFFD with a warning and recover one-sided FAMC links with PEDI adopted/foster. The original file is archived unchanged. Only an unambiguous birth family (or a single untyped family) is projected into the tree; other variants are retained in research records with PEDI. Other inconsistent links and invalid encodings remain rejected.

## 1.7.3 (2026-12-29)

- Classic tree cards distinguish recorded gender with a colored accent. The + button opens a quick relationship menu for parents, siblings, children and additional partners. New people and links are saved atomically; existing people can be selected. Existing parents and evidence are preserved.

## 1.7.2 (2026-12-29)

- #9 — Import ordinary ZIP archives containing exactly one .ged or .gedcom file (also in a subfolder); multiple GEDCOM files are rejected instead of guessed. The original ZIP is archived unchanged. GEDZIP (.gdz) still requires root-level gedcom.ged and GEDCOM 7. Manual character encoding selection works for ordinary ZIP archives.
- Includes the UTF-8 repair from 1.7.1 for characters split across CONC lines, with the repair count shown in the import preview.
- Invalid null values returned by the translation interface no longer appear in the search placeholder or other localized elements; automatically generated tree names omit both extensions of .ged.zip.

## 1.7.1 (2026-12-29)

- #9 — GEDCOM 5.x imports automatically repair valid UTF-8 characters split across adjacent CONC lines by MyHeritage exports, before final encoding validation. The preview reports the number of repaired characters. The original file is archived unchanged; other invalid UTF-8 is still rejected.

## 1.7.0 (2026-12-28)

- Import GEDCOM 5.5 and 5.5.1 with encoding selection and a sample of names. Versions 5.0 through 5.4 and 5.5.5 have partial support. Preview the source program, possible duplicates and sample record identifiers for tags to review. Export is unchanged.

## 1.6.22 (2026-12-28)

- Person details and the relationship picker show the database ID. Search for `ID 35` or `#35`.
- #9 — Import GEDCOM 5.5.1 directly from a UTF-8 `.ged` or `.gedcom` file up to 5 MiB. Before confirming, check people and relationship counts, tags that may transfer only partially and the number of skipped local media references. A standalone file does not include pictures from your computer. Inline source descriptions are not converted into separate citations. FamilyTree archives the original file during import. Export and GEDZIP remain on version 7.

## 1.6.21 (2026-12-27)

- When adding a relationship or choosing an existing sibling, browse people sorted by surname and given name. Select a person directly or filter by given name, surname or birth surname with or without accents. Use the birth year or #ID to distinguish namesakes. Clear the query to restore the list.

## 1.6.20 (2026-12-27)

- Add relationship now appears in Relationships, above Siblings.
- When adding a relationship or selecting an existing sibling, type part of a name or birth surname with or without accents. Use the birth date and ID to distinguish namesakes, then select the person.
- Application settings → Appearance → Mark new people as living by default is off initially. This personal setting applies to new people, children and siblings. Edits and imports are unchanged.

## 1.6.19 (2026-12-18)

- Personal classic view: absolute locks for cards and groups, selected-only local optimization and hiding/restoring selected people and descendants.
- Server-side per-user and per-tree preferences with access checks, person ID validation and storage limits. No schema changes; circular navigation and card dimensions unchanged.
- Updated in-app help, 12 translation catalogs, user documentation and regression tests.

## 1.6.18 (2026-12-16)

- Persistent per-user, per-tree automatic connection straightening, off by default. Arrange tree shows its status and offers temporary straightening and restoration when disabled.
- Updated in-app help and CZ/EN guides. Card layout algorithms unchanged.

## 1.6.17 (2026-12-15)

- Added Connection routing → Straighten safe branches: individual family branches are straightened only without new collisions or changes to cards or records. Reversible, session-local and reflected in print.
- Removed the Charles IV example ZIP from the source project; example guides remain.

## 1.6.16 (2026-12-15)

- Moved algorithm selection to the Arrange tree menu: four classic/advanced and keep/reset offset combinations. Last algorithm is saved per user; progress panel and worker cancellation remain unchanged.

## 1.6.15 (2026-12-15)

- Renamed automatic layout modes to Classic layout (fast) and Advanced layout (optimized). Settings and guides explain the difference between switching modes (preserves manual offsets) and arranging the tree (clears manual offsets after confirmation). Algorithms and preference values are unchanged.

## 1.6.14 (2026-12-15)

- Couple-aware layout runs in a local Web Worker without the four-second time limit. A progress panel displays phases, branches and elapsed time; users can cancel to classic layout. Input/output validation and structural and operation limits remain.

## 1.6.13 (2026-12-15)

- Optional couple-aware automatic layout of the classic tree (Application settings > Appearance > Automatic layout): partners side by side, each couple centred over its children, families spaced apart. Classic layout stays the default and is unchanged. Synthetic tests and benchmarks in `tests/layout/`.

- Contribution by `pagingred`: retained personal classic/couple-aware selection; actual recorded parents determine family centres; corrected crossing estimates and optimization step size.
- Input/output validation, computation limits and safe fallback to classic layout; no new permissions or changes to genealogical data. Reformatted main JavaScript for readability.

## 1.6.12 (2026-12-13)

- Aligned public documentation and localized App Store descriptions; added an API overview and GEDCOM privacy guidance. Application behavior is unchanged.

## 1.6.11 (2026-12-13)

- Expanded local user guide with contents, search and access from window headers without discarding unsaved changes. Personal shortcut visibility; separate legend for all four crossing modes.

## 1.6.10 (2026-12-13)

- Bundled localized user guide, contextual verification help, compact collapsible mobile tools and inline verification stars.

## 1.6.9 (2026-12-13)

- Compact mobile person profile: full workspace width, portrait beside the name, compact data rows and navigation tabs at the top; desktop unchanged.

## 1.6.8 (2026-12-12)

- Independent partnership verification using an existing marriage certificate, citation or testimony; history, colored stars and backup support. Parent links remain unchanged.
- Complete live and print legend for verification states, star combinations and junctions; CZ/EN guide.

## 1.6.7 (2026-12-12)

- Parent link verification by testimony from an identified person in the same family tree without mandatory documentation or citation; history retains the witness name and backup restoration remaps the reference.
- Personal verification mark colors for official documents, personal testimony and mixed or other evidence; link details and legend distinguish evidence types.

## 1.6.6 (2026-12-12)

- Parent-link verification can reference existing person and relationship documents as well as journal attachments, without copying files. Related documents are offered first; marriage certificate is a new reason preset. Backup validation preserves these references.

## 1.6.5 (2026-12-12)

- Classic tree: individual parent-to-child branches, adjacent siblings, separate challenged links; saved positions remain unchanged. Four personal crossing modes (classic, gap, bridge, junction dots), per-relationship monochrome line styles, a print checkbox and a matching legend. Suggestions: pagingred (#5–#7), extended by HaCeSOFT.

## 1.6.4 (2026-12-12)

- Use the same color tree symbol in the Dashboard widget header, widget selector and favorite-tree shortcut. The installation icon remains unchanged.

## 1.6.3 (2026-12-12)

- Support the color tree symbol in alternative sidebar app menus with image icons. About and the approved installation SVG are unchanged.

## 1.6.2 (2026-12-12)

- Use the same native color tree symbol in the sidebar, Nextcloud app menu and About identity. The approved installation SVG, credits and other applications are unchanged.

## 1.6.1 (2026-12-12)

- Personal colors for parent links, sibling links, partnerships, shared branches and challenged links in Appearance settings. The palette is saved per signed-in user and applies to the legend and color printing. Defaults can be restored.

## 1.6.0 (2026-12-12)

- Stable ordering of people and relationships when loading a tree. Direct sibling lines are distinguished in orange in the chart, legend and colour print; parent links remain blue. Saved positions and genealogy data are unchanged. Suggestions: pagingred (#3, #7).

## 1.5.9 (2026-12-12)

- Attach documents directly from a computer (up to 48 MiB) or from Nextcloud Files. Original files are stored in private tree storage and included in full backups.

## 1.5.8 (2026-12-12)

- Fixed server error response types. Parent-link verification offers reason presets, optional notes and personal knowledge of the family without requiring an attachment or citation.

## 1.5.7 (2026-12-12)

- Manual parent-link verification with a citation or journal attachment, explicit confirmation, reason and change history. Imported assertions and full ZIP backup are preserved.

## 1.5.6 (2026-12-12)

- Research journal import accepts ordinary files as attachments; structured JSON import remains a separate mode.

## 1.5.5 (2026-12-12)

- Research journal: general attachments up to 48 MiB, optional links to tasks, searches or evidence, editable descriptions and full ZIP backup.

## 1.5.4 (2026-12-12)

- Fixed the print scale label in all locales to avoid ambiguous format placeholders.
- Updated external App Store and documentation screenshot links without bundling images.

## 1.5.3 (2026-12-04)

- The temporary print tab closes automatically after the browser print dialog ends, including cancellation; the main tree and its preview stay open. Printed layout is unchanged.

## 1.5.2 (2026-12-04)

- Print reports moved from the top toolbar to the left tree tools menu (⋯); also available in the mobile menu.
- Classic printing preserves card appearance, photos and avatars, verification marks and generation/branch labels. Optional simplified style. Automatic cropping is off by default.

## 1.5.1 (2026-12-04)

- Optional automatic cropping of empty chart space, manual margins (0–40 mm) and chart size (25–100%); shared preview and print layout, without changing paper size or data.

## 1.5.0 (2026-12-04)

- Added print reports for the current classic family tree and circular ancestor chart: vector preview, A4–A0, portrait or landscape, color or black and white.
- Print or save PDF through the browser; the entire chart is fitted to a single sheet. Warns when text may be too small. No server upload or changes to family tree data.
- The first printing release uses names and life years (classic chart), without photographs; circular charts retain the current generation, color and rotation settings.

## 1.4.12 (2026-12-03)

- Grouped settings into responsive, clearly aligned sections; existing preference keys and saved values are unchanged.
- Added application-specific administrator control of About using HC Shared App Core 0.20.9 or newer. The default is full About.
- Runtime CSS and JavaScript use stable file names and Nextcloud cache invalidation. No application database schema change.

## 1.4.11 (2026-11-29)
- Adding a parent relationship rejects a third parent and ancestry cycles, preserves existing relationships and avoids duplicates.
- A root person must belong to the same family tree. Deleting the root person clears the reference.
- Additional authenticated-user check for tree permissions, aligned metadata and versioned assets.
- Export file names cannot contain a backslash.
- Deleting a person, relationship or event preserves its research record and clears its obsolete reference.
- No database schema change or change to the sibling creation workflow.

## 1.4.10 (2026-11-29)
- Sibling creation offers parents of both people directly in the relationship and Add sibling dialogs, including other existing people as explicit shared-parent choices.
- One parent may remain unknown and be added later; one known shared parent alone does not establish whether siblings are full or half siblings.
- The server validates both people, permissions, parent limits and cycles; links are stored atomically without replacing existing parents or creating fictional people.

## 1.4.9 (2026-11-29)
- Add sibling from person details: attach an existing person or create a new one using one or two known shared parents.
- Preserve existing parent links, prevent duplicates and ancestry cycles; list siblings in profiles without changing the schema.

## 1.4.8 (2026-11-29)

- Rotate the circular chart with right mouse button + wheel or two-finger twist, while preserving ordinary zoom; 15° buttons and exact 0–360° entry confirmed with Enter remain.
- Per-user, per-tree saved orientation persists across navigation and Home; both name-label modes remain readable.

## 1.4.7 (2026-11-29)

- Choose horizontal (default) or curved labels following the circular generation rings.
- Home resets the selected person without switching the current tree/circle mode; Escape also preserves that mode.
- The user-specific setting is validated server-side; tree data, backups and permissions are unchanged.

## 1.4.6 (2026-11-29)

- Circular ancestors can show all sectors or only sectors with named ancestors.
- Per-generation backgrounds offer the original design, a pastel gradient, or a customizable gradient between the first and last colors.
- Preferences are private to each Nextcloud account; records, backup formats and permissions remain unchanged.

## 1.4.5 (2026-11-28)

- Keep dashboard widget entries within the widget card using internal scrolling, ellipsized one-line titles and two-line metadata.
- Preserve three recent people and three recent events; the full text remains available via hover and item links.
- Refresh asset cache names without changing genealogical data, permissions or database schema.

## 1.4.4 (2026-11-28)

- Unified tree/circle controls in the toolbar and removed redundant floating person controls.
- Keep the selected person when navigating relatives or opening circular ancestors.
- Escape returns from the profile to preferred navigation; Home restores the configured starting person and view.
- Security fixes and document access controls remain unchanged.

## 1.4.3 (2026-11-28)
- The circular ancestor chart now defaults to the youngest descendant generation of the tree root (generation 0), unless the user selected an explicit starting person. No arbitrary person ID determines the starting generation.
- Person profile and detail dialog offer direct classic tree, default circle, this person’s ancestors and person-filtered research journal navigation.
- Previous CSRF read protections, tree-scoped secure attachments and Nextcloud 35 dashboard count fix are retained.

## 1.4.2 (2026-11-28)
- Fixed direct opening of family-tree documents and import source files in Nextcloud 35 (CSRF failure). Login and tree-specific permission checks remain required.
- Retained private tree-specific AppData copies and owner review of historical unverified paths; unrelated private Files are not automatically approved.

## 1.4.1 (2026-11-27)
- Version 1.4.1 consolidates circular navigation, tree-scoped secure attachments, owner approval before export and the dashboard SQL count fix.
- JavaScript/CSS asset names are refreshed to invalidate browser caches. No database or archive format migration.
- Fixed dashboard people count on Nextcloud 35: SQL aggregate is now built with QueryBuilder functions rather than a quoted column name.
- Settings → Attachments: tree owners explicitly review older documents. Complete ZIP export guides the owner through unresolved attachments; original files stay untouched.
- Security: tree readers receive only approved tree-scoped attachments. Editors attach files from their own accessible Nextcloud Files, not another user’s private storage. Legacy links require explicit approval before sharing, transfer or backup.
- Restoring a native ZIP also restores tree-scoped private copies without changing the archive schema.
- Navigation side tab switches tree/circle navigation to a person profile; personal startup, side, generations and starting-person preferences; mobile support.
- Circular ancestors, centre switching and right-hand person details without changing genealogical records.

## 1.3.2 (2026-11-21)
- Fixed desktop sidebar dragging and small-screen transfer dialog overflow; transfer and journal no longer close on backdrop/Escape. Tree statistics show effective user permissions and owner.

## 1.3.1 (2026-11-21)
- Ownership transfer no longer requires typing the tree name. Explicit confirmation and server-side authorization remain mandatory; account passwords are never collected.
- Resizable tree list panel with pointer/keyboard input, browser persistence, and ellipsis for long tree names.

## 1.3.0 (2026-11-19)
- Transfer entire family tree ownership to another active Nextcloud user, with explicit confirmation, audit history, and non-destructive preservation of private attachments in AppData.

## 1.2.2 (2026-11-18)
- Private AppData for new photos; retains legacy owner-File reads and safe copy-on-edit of original images.
- Native ZIP v2 backup/restore supports both photo locations and remaps paths into restored trees.
- Shared-tree dashboard shows contributors’ recent edits and refreshes on return and at 20-second intervals; permission-isolated counts tested with different users.

## 1.2.1 (2026-11-18)
- Dashboard widget: actual counts for owned and shared family trees; recent person edits and newly created events from access-checked audit history.
- Automatic widget refresh, jump to the first user-ordered tree, links to relevant people, and the original approved FamilyTree icon.
- No database schema changes. Photography issue with Nextcloud Files Versions remains under investigation.

## 1.2.0 – 2026-11-17
- Show three original GitHub-hosted screenshots directly in both READMEs using external Markdown image URLs; no PNG files are bundled.
- Keep the same three App Store screenshot URLs in `info.xml`; update release version and JS/CSS cache keys to 1.2.0.
- No bundled screenshot PNGs, icon changes, data migrations, or feature changes.

## 1.1.10 (2026-11-17)
- Fixed portrait disappearing from tree cards after re-render: select the locally managed gallery photo even when photo_url is empty or outdated.
- Prevent editing a person from overwriting the local portrait reference with stale form data.
- Added safe fallback to the first stored gallery photo in the protected portrait endpoint.

## 1.1.9 – 2026-11-17

- Per-user persistent tree order with lockable drag handles for mouse, touch and keyboard.
- Startup tree: administrator default with a per-user override and safe fallback to an accessible tree.
- Uses Nextcloud app/user preferences, without changes to genealogy tables or native backups.

## 1.1.8 – 2026-11-17

- Add a private, person-linked photo gallery: multiple images, main portrait selection, crop/rotation and re-editing of previews while preserving original images.
- Store images in owner-controlled Nextcloud Files under `Rodokmen/Fotografie/<tree>/<stable-person-id>/<photo-id>/` with access-checked image endpoints for shared trees.
- Extend native ZIP v2 export and restore to include original files and edited portraits, remap person and tree paths on restore; retain 13-table schema and formatVersion 2.
- Prevent generic document editing from changing managed photo records; preserve legacy external photo URL support.
- Add image upload validation (JPEG/PNG/WebP, 12 MiB originals; square JPEG preview, 4 MiB), localized controls and new browser cache keys.
- No changes to GEDCOM 7/GEDZIP exchange formats, approved artwork or screenshot references.

## 1.1.7 – 2026-11-17

- Fix GitHub issue #1: the research import preview now maps H05-prefixed PHP variables to the correct stable response keys instead of using invalid `compact()` names; executable regression test added.
- App Store metadata now expose only the Homepage resource (redundant documentation links removed); the README headers retain only the Czech/English language switch.

- Ship mobile usability updates prepared in the previous source: collapsible tree/tools drawers, touch panning and pinch, person taps, read-only journal access, and compact portrait/landscape layouts. Desktop behavior is unchanged.
- Bump release version after public 1.1.6 and keep versioned JS/CSS, metadata, PHP references, documentation and tests consistent.
- No changes to the approved SVG icon, external screenshot URLs, database schema or findings merge logic.

## 1.1.6 – 2026-11-11

- Mobile portrait and landscape: two slim edge tabs for a resizable tree drawer and the complete permission-aware tools menu, reliable one-finger panning, pinch zoom and person-detail taps, plus long-name handling. Read-only users retain research journal access. Desktop behavior is unchanged.

- App Store screenshots are now separately hosted in the public repository root `screenshot/` folder and excluded from installation and source ZIP archives. Their original bytes remain unchanged.
- The installed app still contains the original approved `img/app.svg`; release checks validate archive contents and exact public URL/approved-hash mapping.
- No genealogy database, findings merge, or feature changes.

## 1.1.5 — 2026-11-10

- New version-specific screenshot URLs (external screenshot URLs) to request fresh Nextcloud App Store cache keys, preserving the exact image bytes.
- The first real UI screenshot now also serves as its own `small-thumbnail` for the catalog card.
- Publish the three new files to GitHub `main` and verify their public URLs before registering the signed release; public gallery rendering remains independently unverified.
- No changes to research findings import, the data schema, or approved icons.

## 1.1.4 – 2026-11-09

- Added review-first findings merge into an existing family tree.
- Exact stable-ID matching, non-destructive genealogical updates, and conflict safeguards.
- Combined GEDZIP, research journal and historical media with an audit trail.
- Repeat imports avoid duplicate journal records and stored media.

## 1.1.3 — 2026-11-09

- The catalog card and gallery now use the original FamilyTree overview screenshot, following Nextcloud Talk; the approved icon remains separate.
- Added lossless copies of approved screenshots under `src/img/`, updated metadata and public URL verification.
- No data, schema or permission changes.

## 1.1.2 — 2026-11-08

- Fixed App Store image roles: the approved 512 × 512 branding image is the first screenshot's `small-thumbnail` for the app card, while the gallery begins with the actual family-tree overview.
- Removed the tiny 64 × 64 thumbnail from published metadata without changing any approved source asset.
- Added blocking checks for undersized preview, screenshot order and URL mapping; external caching and display still require post-publication verification.
- No changes to genealogy features, stored data, schema or source image bytes.

## 1.1.1 — 2026-11-08

- Patch release after 1.1.0 so updated Nextcloud App Store image metadata are distributed under a new version.
- `info.xml` references the approved `src/img/app-store.png` cover and `src/img/menu-preview.png` thumbnail through direct GitHub raw URLs, retaining the three original screenshots.
- Approved images and icon, database schema, genealogical data, import/export formats, and runtime behavior are unchanged.
- Updated metadata, versioned JS/CSS filenames, PHP asset references, package versions and public installation guides to 1.1.1.

## 1.1.0 — 2026-11-08
- Nextcloud App Store metadata now include the original approved `src/img/app-store.png` cover with the `src/img/menu-preview.png` thumbnail. All three original UI screenshots are retained, and URLs are checked against actual repository paths.

- Aligned info.xml version, versioned JavaScript/CSS asset filenames and PHP references.

## 1.0.0 — 2026-10-20

First public source release for Nextcloud 35.

### Features
- Interactive genealogy, relationships and events
- Research records, photos, documents and GEDCOM 7 / GEDZIP import
- Sharing with access permissions

### Compatibility
- Nextcloud 35.
- Requires Hacesoft Shared App Core 0.18.8 or newer.

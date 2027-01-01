# User guide – FamilyTree 1.7.2

- #9 — GEDCOM 5.5.x: normalize untagged note continuations before UTF-8 validation, retain literal U+FFFD with a warning and recover one-sided FAMC links with PEDI adopted/foster. The original file is archived unchanged. Only an unambiguous birth family (or a single untyped family) is projected into the tree; other variants are retained in research records with PEDI. Other inconsistent links and invalid encodings remain rejected.


- Classic tree cards distinguish recorded gender with a colored accent. The + button opens a family overview displaying existing parents, siblings, partners and children with individual evidence marks. Select a relative to navigate to their overview or add missing links. Hidden links are listed separately in person details. New people and links are saved atomically; existing people can be selected. Existing parents and evidence are preserved.


## GEDCOM 5.x

Import GEDCOM 5.5 and 5.5.1 with encoding selection and a sample of names. Versions 5.0 through 5.4 and 5.5.5 have partial support. Preview the source program, possible duplicates and sample record identifiers for tags to review. Export is unchanged.

GEDCOM 5.x imports automatically repair valid UTF-8 characters split across adjacent CONC lines by MyHeritage exports, before final encoding validation. The preview reports the number of repaired characters. The original file is archived unchanged; other invalid UTF-8 is still rejected.

Import ordinary ZIP archives containing exactly one .ged or .gedcom file (also in a subfolder); multiple GEDCOM files are rejected instead of guessed. The original ZIP is archived unchanged. GEDZIP (.gdz) still requires root-level gedcom.ged and GEDCOM 7. Manual character encoding selection works for ordinary ZIP archives.

For GEDCOM 7 in a subfolder, relative local media references are resolved within that folder, not elsewhere in the ZIP. GEDCOM 5.x local media remain subject to the existing legacy import limitations. The existing ZIP safety and size limits apply.

## Person details

- Add notes to each residence. Marriage details record personal historic status and age (e.g. Single, 28 years old), optional date and notes, with multiple entries supported. Partnership verification has separate wedding date, municipality, house number, parish and religion fields. They do not establish verification.
- In Addresses, add multiple residences with an optional date or period (e.g. `FROM 1870 TO 1880` for GEDCOM). Edit addresses when saving the person; remove a saved address with confirmation in person details. Residence events are included in native ZIP backups and GEDCOM exports.
- Person details and the relationship picker show the database ID. Search for `ID 35` or `#35`.
- Add relationship now appears in Relationships, above Siblings.
- When adding a relationship or choosing an existing sibling, browse people sorted by surname and given name. Select a person directly or filter by given name, surname or birth surname with or without accents. Use the birth year or ID to distinguish namesakes. Clear the query to restore the list.
- Application settings → Appearance → Mark new people as living by default is off initially. This personal setting applies to new people, children and siblings. Edits and imports are unchanged.

The global menu always offers the guide. Closing the guide returns to the original window without discarding unsaved changes.

## Getting started and recording data

Create a family tree in the left menu or import an existing one. Add a person, then open their details to add children, parents, siblings or a partnership. Siblings are represented by shared parents; at least one known shared parent is required.

Start with yourself or another well-known person. In the tree list use New family tree, name it and add the first person. Record given name, surname and birth surname, known dates and places, and living status. Leave unknown facts empty instead of guessing. Add life events and notes in person details. Save each form; use search before creating another person to avoid duplicates. Add known parents first, then extend each branch generation by generation.

## Building and checking relationships

In person details use Add child, Set parents, Add sibling or Add relationship. The dialog header retains the reference person’s name and ID while selecting another relative. Prefer an existing person when available. For siblings, select the actual shared parent or parents; one shared parent is enough, but does not prove that both parents are shared. Add partnerships separately: a marriage alone does not establish parenthood. Review both persons after saving. Removing a relationship is different from deleting a person; check the selected action before confirming. The graph derives its branches from recorded relationships, not from similar surnames or the visual proximity of cards.

## Family tree tools

Select the classic tree or circular ancestors. Search for a person, zoom and pan the chart, or use Home to return to the starting person. On a phone, the left tab opens the tree list and the right tab opens the tools. Tap a person to navigate to their details.

In the classic tree, drag a card to arrange it; drag empty space to pan and use the zoom buttons or wheel to change scale. Entire tree fits the chart into the workspace. On touch devices pinch to zoom; enable card movement in Mobile and touch only when you want to move cards. In the circle, choose two to six ancestor generations and rotate the chart; the central person is the starting point for the displayed ancestors. The house returns to the configured starting person. These visual operations do not change kinship.

## Working with documents and evidence

Open the person details and Attach document. Select a file from your computer or Nextcloud, enter a clear title and type, and link it to the relevant person, event or relationship. Use the same stored document for multiple verifications instead of uploading duplicates. A portrait illustrates a person but is not accepted as a verification document. For a register citation, record the archive, register reference, image number or source link so another researcher can locate the record. Compare names, dates, places and the actual relationship before confirming it.

## Verification marks

Sourced means that a source is recorded for the relationship, but it has not been explicitly confirmed as verified. Verified means that the evidence has been assessed and the relationship confirmed. Attaching a document alone does not verify a relationship. A disputed relationship takes precedence over verification.

In the person details under Relationships, click the status of the relevant parent, child or partnership. For a birth certificate, marriage certificate or register entry, select Verified, Primary source, the existing evidence document (or a citation), and the corresponding verification basis. Confirm that you checked the evidence and save. No duplicate upload is needed.

For personal testimony, select Verified and the basis Testimony of a person in the family tree, then choose the witness. For example, a daughter can confirm her parents, or a brother can confirm shared parents. No document or citation is required; confirm and save. Personal knowledge of the family is another option. Testimony is not an official document.

The mark by a name summarizes only that person’s entered parent links. A partnership has its own verification. If both parents are verified, the name has a star; different kinds of evidence produce a neutral star. Marks on connections refer to individual relationships: ★ verified, ◇ sourced, ! disputed. On a shared branch with multiple children, marks are at the corresponding child; hover or focus a mark to see both names. In the person overview, a mark beside a relative refers to the link with the displayed person, not their complete biography. Sibling marks derive from evidence for both links to a shared parent. One known parent is enough for a star if that link is verified. A dot by a name means no parents are entered, not an error.

Example: a birth certificate names a child's parents. Attach it once to the child, then open each parent link separately and choose the certificate. If you have recorded a source but not examined it, keep Sourced link. If you have checked it, choose Verified, the correct basis, tick the confirmation and save. For a marriage certificate verify the partnership independently. For a witness choose the actual person who gave the testimony. If evidence conflicts, use the disputed status and record the reason; do not mark a claim verified just to obtain a star. The application records your assessment; it cannot establish the authenticity of a document or testimony by itself.

- ★ Verified by official evidence
- ★ Verified by personal testimony
- ★ Verified by mixed or other evidence
- ◇ Parent links have sources, but are not all verified
- ? At least one entered parent link is unverified
- ! Parent link is disputed
- · No parents are entered in this tree

## How the application evaluates records

The source status and verification status are distinct from the number of attached files. A document linked to a person can be used as evidence even when a relationship shows zero directly linked documents. A verified relationship can lose its verified status if its only evidence is removed. Imported verification without a known evidence type uses the neutral star. For a person with two recorded parents, a dispute takes priority, then an unverified link, then a merely sourced link; only two verified links give a star. With one recorded parent the mark evaluates that one link. The mark does not certify every detail of the person's life.

## Research journal

Attach documents in the person details, including certificates and photographs. Select an existing document during verification. The research journal stores searches, tasks, findings, proposals, attachments and change history. A finding or a witness does not automatically verify other relationships.

Use the research journal to record a question before searching, note where you looked and the result, attach a finding, and plan follow-up tasks. Keep uncertain findings separate from established family facts. Use proposals and review imported findings before applying them to existing people. The history records changes for later review. Statistics count stored records by type and status, not the certainty of every fact; the total of items includes more than people. The global statistics cover your own trees.

### Recovering deleted relationships and reviewing claims

Open Research journal → Change history, find the deleted relationship by person or ID and choose Restore relationship. Both original identities, duplicates, cycles and existing parents are checked. The stable UID is retained with a new numeric ID; evidence is reattached only from unambiguous unchanged audit records. Direct document links deleted before 1.7.10 may be unavailable. Historic audits from copied trees cannot be restored unless the original identities can be checked.

If person details contain **Hidden relationships**, the relationship exists in the database but import rules suppressed it. Use **Show in tree** (or add the same relationship again) and confirm only after checking the relevant parentage or partnership. No duplicate is created and verification is unchanged. A third displayed parent or a cycle is rejected. The choice is included in full ZIP backups.

In person details mark archived F claims as resolved or reopen them. This is a workflow flag, not proof or a change to the original confidence. Changed source claims become pending again. Recognized imported text is collapsed separately from ordinary notes and preserved on save; unrecognized formats stay in the editor.

## Crossings and junctions

Choose one crossing mode in Application settings, Appearance, Relationship colors and line styles, then Save. Gaps and bridges distinguish internal perpendicular crossings when there is enough room. They do not resolve overlapping parallel lines. The selected style is used on screen and in the classic tree printout. A dot by a person's name has a different meaning: no parents are entered.

- Classic crossings: lines cross without an additional mark. A crossing alone does not establish a relationship.
- Crossing gaps: a small gap distinguishes independent crossing lines; actual junctions remain connected.
- Crossing bridges: an arc passes over another independent line. It is not a connection.
- Junction dots: a filled dot marks an actual branch connection; independent crossings have no dot. This dot is not an evidence mark.

## Application settings

In Application settings, Appearance, you can show or hide verification badges, enable counts in the toolbar, move the legend or reset its position. Set each relationship color and its alternative monochrome line style, choose a crossing mode, then Save. Verification colors have their own Save and Reset buttons. Choose classic or circular navigation, startup view, ear side and starting person. Circular appearance controls generations, unknown sectors, text orientation and the generation color gradient. Tree list and startup controls tree order, its lock and startup tree. Attachments offers the owner's review of older files; Mobile and touch controls card dragging. The About tab provides version information. The full-guide button can be disabled in Appearance; the global menu remains available.

The global menu always offers the guide. Closing the guide returns to the original window without discarding unsaved changes.

The toolbar offers three independent modes: 🌳 classic, ◎ circular and ↦ side tree. Under **Application settings → Appearance → Family navigation and person view**, choose the default mode and separate classic (ancestors above/below) and side (ancestors right/left) directions. Quick switching does not overwrite the default. Set partner order independently for top/bottom layouts (male/female on left) and side layouts (male/female above), or automatic. The rule applies to unambiguous same-generation partner or co-parent pairs; complex relationships and manual locks take priority. Neither preference rewrites saved offsets. Both algorithms refine smaller connected branches (up to 400 people) after applying partner order to reduce crossings and overlapping routes. Complex relationships, locks or manual offsets can leave some crossings. **Arrange tree** retains four algorithm choices:

| Algorithm | Manual offsets |
|---|---|
| Classic layout (fast) | Keep |
| Classic layout (fast) | Reset after confirmation |
| Advanced layout (optimized) | Keep |
| Advanced layout (optimized) | Reset after confirmation |

In the classic tree toolbar, open Arrange tree. For either algorithm, keep manual offsets or reset them after confirmation. Offsets are relative to automatic positions; keeping them does not guarantee unchanged screen coordinates. Resetting affects the shared tree and can be undone with Ctrl+Z. Since 1.7.11 up to 50 steps are also stored in browser storage per account and tree. Ctrl+Y or Ctrl+Shift+Z redo a step. History does not synchronize between devices; previously unrecorded steps cannot be recovered. Incompatible tree structure or stored offsets invalidate history for safety. The last selected algorithm is remembered. Advanced layout runs in a separate browser worker; its panel shows actual stages and elapsed time. Cancel to display classic layout. Cancelling does not undo a confirmed reset or change the saved algorithm. Advanced layout groups partners and optimizes links; large trees may take a long time. Calculation runs locally without a fixed timeout. The progress bar counts steps rather than estimating remaining time. Unsupported workers, invalid results or structural limits retain classic layout. Read-only users can choose either algorithm with offsets preserved; resetting requires edit permission. Classic remains the default; there is no separate algorithm selector in settings. Original contribution: `pagingred`.

**Connection straightening:** In **Application settings → Appearance → Connection routing**, enable **Automatically straighten safe branches for this tree**. It is off by default and stored on the server for the signed-in user and current tree. When enabled, safe branches are straightened automatically after reloading, signing in again or opening the tree on another device. Turn the setting off to restore original routing.

**Arrange tree → Connection routing** shows the preference status. If enabled, no additional straightening is needed and the button is disabled. If disabled, select **Straighten safe branches** to straighten temporarily without changing the saved preference; reloading the page restores original routing. Use **Restore original connection routing** to undo the temporary mode. Turning the persistent preference on and then off also clears the temporary mode.

Each family branch is considered independently when redrawn. Cards and manual offsets do not change. The router uses shared space between branches or a safe edge of individual cards; if a card or independent connection would be hit, or no safe route is found, the original route remains. On large trees a work limit may leave some branches unchecked. The toolbar action reports the number of straightened branches. Current routing is reflected in printing. No people or genealogical relationships are moved or changed, and the option is independent of the card layout algorithm.

## Print reports

In Application settings, Appearance, choose relationship colors, black-and-white line styles, crossing style and verification mark colors. Print reports in the tree menu opens a preview; choose paper A4–A0, orientation and color or black and white, then print or save as PDF. Black-and-white stars do not distinguish evidence types by color.

Choose a paper size and orientation in the print preview, enable or disable photos, verification marks, generation labels and legend as needed. Adjust margins and chart scale; optional cropping removes empty space without deleting people. Black and white activates the configured alternative line styles. Check the preview and use Print or save PDF. Choose the same paper in the browser print dialog and disable browser headers and footers. If the print window is blocked, allow pop-ups for your Nextcloud. Printing does not change tree data.

## Family tree import, export and backup

Use the tree menu to share a tree with users or groups and choose their permissions. For a complete backup use the native ZIP export; GEDCOM is an interchange format and does not preserve all evidence, attachments or settings. Restore a backup as a new tree and check the result. Protect exports containing personal data.

Before a major import, export a native ZIP backup. Use GEDCOM to exchange genealogy, native ZIP to preserve the available stored files and application records, and journal import to add research material. Validate the import preview and prefer a new tree when testing. Updates by UID do not automatically delete missing records. The owner may need to approve older attachment links before a complete export. Grant read or edit access only to intended users or groups; a shared tree may contain sensitive information about living people. Do not publish private backups. Restore and check a backup before relying on it.

### Personal view: locks, local optimization and hidden branches

In the classic tree, select one or several cards with the right mouse button (on touch devices use **Selected cards and branches**). Open **Selected cards and branches** in the selection bar or the **Arrange tree** menu.

- **Lock selected card positions** displays a lock and preserves absolute canvas coordinates across either layout algorithm, manual offset changes and page reloads. Locked cards cannot be dragged. Unlocking retains the personal position until it is cleared.
- **Optimize selected cards only** runs a bounded local algorithm that reduces horizontal distances to relatives. Generations, locked cards and unselected cards stay in place during the operation. A move is accepted only if it improves the score without hitting another card; global connector improvements are not guaranteed. Limits: 200 selected unlocked people, 10,000 visible people and 100,000 relationships.
- **Hide selected cards** hides exactly the selection. **Hide descendants of selected cards** follows parent links while keeping selected people visible. Partners are not automatically hidden; select them separately if desired. The root person is protected and at least one person must remain visible.
- **Show all hidden people** or search and check individual hidden people from the same menu. The personal-view counter on the canvas is a shortcut to this menu. Hiding or restoring recalculates the visible tree; locks remain in place.
- **Unlock all cards** and **Clear unlocked personal positions** restore automatic layout in steps. If two locked cards overlap following a change in rendered card widths, their absolute positions take priority and the menu warns of the conflict.

The personal view is stored in Nextcloud configuration for the current account and tree, not in shared genealogical records. It survives refresh and sign-in on another device. While personal changes are active, dragging unlocked cards (with edit permission) changes personal positions only and does not push other cards. Existing shared manual offsets and their history remain separate. Resetting manual offsets in Arrange tree also clears unlocked personal positions, but keeps locked and hidden states; Ctrl+Z restores only shared manual offsets. Card dimensions stay uniform. Circular navigation, profiles, GEDCOM export and genealogical backups retain all people; classic tree printing reflects the visible view. Personal configuration is not included in portable genealogical ZIP backups. Stored view limits are 10,000 hidden people, 1,000 personal positions and 60,000 bytes.


## Side view and documents (1.7.18)

Arrange the tree to recalculate branch spacing with fixed card sizes. Drag empty space with the left mouse button to pan. Cards have separate controls.

The primary action below the name opens person details. Expand Attachments below the profile data. The browser remembers this setting per account and tree. Relationship details also show available verification documents.

Registers and photos include imported media. Attachments lists journal uploads. Both show known uses. A shared source is an indirect association and does not establish that the specific image depicts that person.

## Generation spacing (1.7.19)

Classic and side views start at the widest generation of each connected component. Ties favor the older generation. A lone parent has an empty partner slot in the layout only. Cards are placed from the center outwards in the configured partner order. Saved manual positions may alter the result.

## Spacing and panning (1.7.21)

The tree carries spacing across generations, including slots for missing parents. The widest row has about two cards of padding on either side. Drag empty space with the left button to pan, select with the right button and Shift-drag to move the selection. The group button has been removed from the toolbar.

## Last generation spacing (1.7.22)

Select **Arrange tree → Generation spacing → By last generation** to double the ancestor spacing with each step towards younger generations. Missing ancestors retain their slots without creating records. This setting applies to classic and side views and is remembered per account and tree in this browser.

**Compact spacing** is the default. Each connected component uses the most extensive pedigree in its youngest generation, preferring the home person in a tie. Collateral relatives are placed separately. Shared ancestors appear once. Manual positions may affect the result. Twelve generations require 2,048 slots. Components over 16 generations automatically use compact spacing.

## Finding people (1.7.23)

**Name or ID** matches names and birth surnames regardless of letter case, accents or word order. Use 140, #140, ID 140, ID140 or id_140 for an exact ID match. The main search shows the first 25 matches. Click a result or use the arrow keys and Enter. Press Enter for a single match.

## Person IDs in the tree (1.7.24)

Under **Settings → Family navigation and person view**, enable **Show person IDs on tree cards**. IDs match the person details and search. This personal preference is off by default and applies to all classic and side tree directions.

## Download person attachments (1.7.25)

The tree owner opens **Person details → Attachments**. Each local file has a **Download file** action and the top of the list offers **Download all files (ZIP)** with the file count. Scans and documents retain their original bytes; duplicate names get a numerical suffix. External links are not downloaded. Limits are 48 MiB per document, 16 MiB per imported image, and 256 MiB total; a failed read aborts ZIP creation. Permission is based on tree ownership, not the global Nextcloud administrator role. Shared users retain permitted previews, which can still be saved using ordinary browser features.

Since 1.7.26, downloads tolerate rewritten or missing HTTP filename headers. The ZIP fallback name is Prilohy_ID_47.zip (based on the person ID). Invalid responses show the HTTP status and content type.


### Relative IDs and godparents (1.7.27)

The person profile displays the ID after every listed relative’s name independently of the tree-card ID preference. Select a name to open the corresponding person.

In **Godparents**, use **Add godparent** to select an existing person or create a new one. The reverse profile automatically lists the godchild. You can also use the quick relatives menu or **Add relationship** in person details, where dates and notes can be entered. Attach documents to the relationship using the document form. Godparenthood does not change parentage or generation layout. Use a native tree backup to transfer godparent relationships; the current GEDCOM export does not transfer this relationship type.


### Mourning ribbons, documents and privacy (1.7.28)

Enable the personal mourning ribbon preference in Settings → Family navigation and person view. It reflects the stored living flag, not independent evidence of death. The unified document catalog lists manually uploaded documents and imported media; filter by person, ID, type, approval or unassigned. The owner can change a working title and select exact person assignments, even an empty list. Original files, citations and event/evidence references remain intact. Native restore remaps assignments; approvals must be reviewed again.

The default Research copy ZIP is assembled on the server. Living persons and persons without a recorded death year are masked; identifiers and visible relationships remain, so family connections can still be inferred. Structured details of deceased persons remain, but notes, events, diary, history and unapproved files are omitted. Only manually approved local files assigned exclusively to deceased persons with a recorded death year can be included. Changed file bytes cause export failure. Review the content, filenames, titles and surviving person fields before external sharing; the system cannot independently guarantee anonymity. Full backup remains available and includes private records. GEDCOM and diary export are not filtered by this mode. A research copy is not a full backup.


### Person overview (1.7.33)

Use the icons at the top to switch tree views or open the guide. Unfilled basic fields are hidden. Additional family relationships (godparents, godchildren, foster parents and foster children) and attachments expand automatically when populated. Under Family navigation and person view, disable section memory to always use the automatic state. Manual choices are stored in the browser per account, tree, person and section. Foster links are distinct from biological parent links and are preserved in native full ZIP backups; GEDCOM conversion of these new links is not supported yet.

### Research journal attachments (1.7.34)

Archive P/F/Q displays related local attachment previews on the right, with shared sources labeled. Owners can download every local, non-removed attachment regardless of filters, including private records. ZIP entries use original readable names when available; duplicate names get a number. Restore new complete backups with version 1.7.34 or later. New imported and restored files use private AppData; historical Files copies are not automatically deleted. Limits remain 48 MiB per attachment and 256 MiB per ZIP.

### PDF previews and historical attachments (1.7.35)

PDF previews use the browser viewer in the catalog, archive and editor. Import detects actual file content and resolves missing extensions only when unambiguous. Legacy files can be recovered from the original archive or another copy in the same tree only when the stored SHA-256 matches. Missing bytes are not substituted by similar names. Window controls are at the right and import/export actions at the left.

### Attachment ZIP and PDF preview (1.7.36)

The ZIP uses the tree name, scope and local download time. All files are in a single identically named root folder (without the ZIP extension). The first PDF page is rendered locally with bundled PDF.js, without an external service or permissions changes. Encrypted or damaged PDFs may need to be opened separately.

### Sticky toolbars and window headers (1.7.37)

In Application settings – Appearance, disable Keep toolbars visible while scrolling to scroll the toolbars with the content. The default is enabled for your account across trees. Window header controls remain accessible. Person cards show previews of local attachments.

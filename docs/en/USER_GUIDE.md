# User guide – FamilyTree 1.7.2

## GEDCOM 5.x

Import GEDCOM 5.5 and 5.5.1 with encoding selection and a sample of names. Versions 5.0 through 5.4 and 5.5.5 have partial support. Preview the source program, possible duplicates and sample record identifiers for tags to review. Export is unchanged.

GEDCOM 5.x imports automatically repair valid UTF-8 characters split across adjacent CONC lines by MyHeritage exports, before final encoding validation. The preview reports the number of repaired characters. The original file is archived unchanged; other invalid UTF-8 is still rejected.

Import ordinary ZIP archives containing exactly one .ged or .gedcom file (also in a subfolder); multiple GEDCOM files are rejected instead of guessed. The original ZIP is archived unchanged. GEDZIP (.gdz) still requires root-level gedcom.ged and GEDCOM 7. Manual character encoding selection works for ordinary ZIP archives.

For GEDCOM 7 in a subfolder, relative local media references are resolved within that folder, not elsewhere in the ZIP. GEDCOM 5.x local media remain subject to the existing legacy import limitations. The existing ZIP safety and size limits apply.

## Person details

- Person details and the relationship picker show the database ID. Search for `ID 35` or `#35`.
- Add relationship now appears in Relationships, above Siblings.
- When adding a relationship or choosing an existing sibling, browse people sorted by surname and given name. Select a person directly or filter by given name, surname or birth surname with or without accents. Use the birth year or ID to distinguish namesakes. Clear the query to restore the list.
- Application settings → Appearance → Mark new people as living by default is off initially. This personal setting applies to new people, children and siblings. Edits and imports are unchanged.

The global menu always offers the guide. Closing the guide returns to the original window without discarding unsaved changes.

## Getting started and recording data

Create a family tree in the left menu or import an existing one. Add a person, then open their details to add children, parents, siblings or a partnership. Siblings are represented by shared parents; at least one known shared parent is required.

Start with yourself or another well-known person. In the tree list use New family tree, name it and add the first person. Record given name, surname and birth surname, known dates and places, and living status. Leave unknown facts empty instead of guessing. Add life events and notes in person details. Save each form; use search before creating another person to avoid duplicates. Add known parents first, then extend each branch generation by generation.

## Building and checking relationships

In person details use Add child, Set parents, Add sibling or Add relationship. Prefer an existing person when available. For siblings, select the actual shared parent or parents; one shared parent is enough, but does not prove that both parents are shared. Add partnerships separately: a marriage alone does not establish parenthood. Review both persons after saving. Removing a relationship is different from deleting a person; check the selected action before confirming. The graph derives its branches from recorded relationships, not from similar surnames or the visual proximity of cards.

## Family tree tools

Select the classic tree or circular ancestors. Search for a person, zoom and pan the chart, or use Home to return to the starting person. On a phone, the left tab opens the tree list and the right tab opens the tools. Tap a person to navigate to their details.

In the classic tree, drag a card to arrange it; drag empty space to pan and use the zoom buttons or wheel to change scale. Entire tree fits the chart into the workspace. On touch devices pinch to zoom; enable card movement in Mobile and touch only when you want to move cards. In the circle, choose two to six ancestor generations and rotate the chart; the central person is the starting point for the displayed ancestors. The house returns to the configured starting person. These visual operations do not change kinship.

## Working with documents and evidence

Open the person details and Attach document. Select a file from your computer or Nextcloud, enter a clear title and type, and link it to the relevant person, event or relationship. Use the same stored document for multiple verifications instead of uploading duplicates. A portrait illustrates a person but is not accepted as a verification document. For a register citation, record the archive, register reference, image number or source link so another researcher can locate the record. Compare names, dates, places and the actual relationship before confirming it.

## Verification marks

Sourced means that a source is recorded for the relationship, but it has not been explicitly confirmed as verified. Verified means that the evidence has been assessed and the relationship confirmed. Attaching a document alone does not verify a relationship. A disputed relationship takes precedence over verification.

In the person details under Relationships, click the status of the relevant parent, child or partnership. For a birth certificate, marriage certificate or register entry, select Verified, Primary source, the existing evidence document (or a citation), and the corresponding verification basis. Confirm that you checked the evidence and save. No duplicate upload is needed.

For personal testimony, select Verified and the basis Testimony of a person in the family tree, then choose the witness. For example, a daughter can confirm her parents, or a brother can confirm shared parents. No document or citation is required; confirm and save. Personal knowledge of the family is another option. Testimony is not an official document.

The mark by a name summarizes only that person’s entered parent links. A partnership has its own verification. If both parents are verified, the name has a star; different kinds of evidence produce a neutral star. Two stars on a parent branch mark two verified links. One known parent is enough for a star if that link is verified. A dot by a name means no parents are entered, not an error.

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

## Crossings and junctions

Choose one crossing mode in Application settings, Appearance, Relationship colors and line styles, then Save. Gaps and bridges distinguish internal perpendicular crossings when there is enough room. They do not resolve overlapping parallel lines. The selected style is used on screen and in the classic tree printout. A dot by a person's name has a different meaning: no parents are entered.

- Classic crossings: lines cross without an additional mark. A crossing alone does not establish a relationship.
- Crossing gaps: a small gap distinguishes independent crossing lines; actual junctions remain connected.
- Crossing bridges: an arc passes over another independent line. It is not a connection.
- Junction dots: a filled dot marks an actual branch connection; independent crossings have no dot. This dot is not an evidence mark.

## Application settings

In Application settings, Appearance, you can show or hide verification badges, enable counts in the toolbar, move the legend or reset its position. Set each relationship color and its alternative monochrome line style, choose a crossing mode, then Save. Verification colors have their own Save and Reset buttons. Choose classic or circular navigation, startup view, ear side and starting person. Circular appearance controls generations, unknown sectors, text orientation and the generation color gradient. Tree list and startup controls tree order, its lock and startup tree. Attachments offers the owner's review of older files; Mobile and touch controls card dragging. The About tab provides version information. The full-guide button can be disabled in Appearance; the global menu remains available.

The global menu always offers the guide. Closing the guide returns to the original window without discarding unsaved changes.

In the classic tree toolbar, click **Arrange tree**. The menu offers four choices:

| Algorithm | Manual offsets |
|---|---|
| Classic layout (fast) | Keep |
| Classic layout (fast) | Reset after confirmation |
| Advanced layout (optimized) | Keep |
| Advanced layout (optimized) | Reset after confirmation |

In the classic tree toolbar, open Arrange tree. For either algorithm, keep manual offsets or reset them after confirmation. Offsets are relative to automatic positions; keeping them does not guarantee unchanged screen coordinates. Resetting affects the shared tree and can be undone with Ctrl+Z. The last selected algorithm is remembered. Advanced layout runs in a separate browser worker; its panel shows actual stages and elapsed time. Cancel to display classic layout. Cancelling does not undo a confirmed reset or change the saved algorithm. Advanced layout groups partners and optimizes links; large trees may take a long time. Calculation runs locally without a fixed timeout. The progress bar counts steps rather than estimating remaining time. Unsupported workers, invalid results or structural limits retain classic layout. Read-only users can choose either algorithm with offsets preserved; resetting requires edit permission. Classic remains the default; there is no separate algorithm selector in settings. Original contribution: `pagingred`.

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

In the classic tree, select one or several cards with the right mouse button or the **Select group** tool (also available for touch input). Open **Selected cards and branches** in the selection bar or the **Arrange tree** menu.

- **Lock selected card positions** displays a lock and preserves absolute canvas coordinates across either layout algorithm, manual offset changes and page reloads. Locked cards cannot be dragged. Unlocking retains the personal position until it is cleared.
- **Optimize selected cards only** runs a bounded local algorithm that reduces horizontal distances to relatives. Generations, locked cards and unselected cards stay in place during the operation. A move is accepted only if it improves the score without hitting another card; global connector improvements are not guaranteed. Limits: 200 selected unlocked people, 10,000 visible people and 100,000 relationships.
- **Hide selected cards** hides exactly the selection. **Hide descendants of selected cards** follows parent links while keeping selected people visible. Partners are not automatically hidden; select them separately if desired. The root person is protected and at least one person must remain visible.
- **Show all hidden people** or search and check individual hidden people from the same menu. The personal-view counter on the canvas is a shortcut to this menu. Hiding or restoring recalculates the visible tree; locks remain in place.
- **Unlock all cards** and **Clear unlocked personal positions** restore automatic layout in steps. If two locked cards overlap following a change in rendered card widths, their absolute positions take priority and the menu warns of the conflict.

The personal view is stored in Nextcloud configuration for the current account and tree, not in shared genealogical records. It survives refresh and sign-in on another device. While personal changes are active, dragging unlocked cards (with edit permission) changes personal positions only and does not push other cards. Existing shared manual offsets and their history remain separate. Resetting manual offsets in Arrange tree also clears unlocked personal positions, but keeps locked and hidden states; Ctrl+Z restores only shared manual offsets. Card dimensions stay uniform. Circular navigation, profiles, GEDCOM export and genealogical backups retain all people; classic tree printing reflects the visible view. Personal configuration is not included in portable genealogical ZIP backups. Stored view limits are 10,000 hidden people, 1,000 personal positions and 60,000 bytes.


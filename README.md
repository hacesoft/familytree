# Hacesoft FamilyTree – Genealogy for Nextcloud

**English** · [Česky](README_CZ.md)

**FamilyTree** is a genealogy application for Nextcloud. Build and explore family trees, document family history, organize photographs and sources, and work with other Nextcloud users in one place.

## Features

- Classic tree cards distinguish recorded gender with a colored accent. The + button opens a quick relationship menu for parents, siblings, children and additional partners. New people and links are saved atomically; existing people can be selected. Existing parents and evidence are preserved.
- **Family trees and people:** interactive classic, side and circular ancestor views, parent-child, sibling and partner relationships, life events and person details.
- **Photos and documents:** personal photo galleries, portrait cropping and rotation, source documents and archival materials.
- **Genealogy research:** a research journal, evidence, citations, tasks, searches and tree statistics.
- **Import and backup:** GEDCOM 5.0–5.5, 5.5.1, 5.5.5, GEDCOM 7 / GEDZIP import, incorporation of research findings into existing trees, and native backup and restore. GEDCOM 5.x imports automatically repair valid UTF-8 characters split across adjacent CONC lines by MyHeritage exports, before final encoding validation. The preview reports the number of repaired characters. The original file is archived unchanged; other invalid UTF-8 is still rejected. Import ordinary ZIP archives containing exactly one .ged or .gedcom file (also in a subfolder); multiple GEDCOM files are rejected instead of guessed. The original ZIP is archived unchanged. GEDZIP (.gdz) still requires root-level gedcom.ged and GEDCOM 7. Manual character encoding selection works for ordinary ZIP archives.
- **Sharing and ownership:** access permissions for Nextcloud users and groups, including transfer of a tree to a new owner.
- **Personal workspace:** choose your starting tree and person, customize circular generations, colors and rotation, and follow recent changes in the dashboard widget.
- **Everyday use:** responsive layout for desktop and mobile devices, with a multilingual interface.
- **Print reports:** vector printing of classic and circular trees, A4–A0, color or black and white, and PDF via the browser. See [printing instructions](docs/en/TOOLBAR_LEGEND_LAYOUT.md#print-reports).

Parent and partnership links can be assessed separately using existing documents, citations or personal testimony. A cited source does not automatically make a relationship verified; explicit review is required. See the [user guide](docs/en/USER_GUIDE.md) for all marks and evidence types.

The full, searchable user guide is included in the application and works without internet access when Nextcloud is reachable. Optional shortcuts in dialog headers return to the original form without discarding unsaved changes.

Personal relationship colors, alternative monochrome line styles and four crossing modes (classic, gaps, bridges and junction dots) in Appearance settings. Preferences are saved per signed-in user and apply to the legend and printing. Defaults can be restored.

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

## Screenshots

![Family tree overview](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/01_1.png)

![Research journal](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/02.png)

![Records and photographs](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/03.png)

![Additional application view](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/20.png)

## Getting started

Install FamilyTree from the [Nextcloud App Store](https://apps.nextcloud.com/apps/hc_familytree). The application uses **Hacesoft Shared App Core**; see the [installation and requirements guide](docs/en/01_INSTALLATION.md) for details.

## Documentation

- [Complete user guide](docs/en/USER_GUIDE.md) · [Application API overview](docs/en/API.md)

- [Circular ancestors](docs/en/CIRCULAR_ANCESTORS.md)
- [Tree controls and layout](docs/en/TOOLBAR_LEGEND_LAYOUT.md) · [Mobile interface](docs/en/MOBILE_LAYOUT.md)
- [Person photos](docs/en/PERSON_PHOTOS.md) · [Research records and media](docs/en/LEGACY_RESEARCH_AND_MEDIA.md)
- [Research journal and filters](docs/en/JOURNAL_FILTERS.md) · [Journal data format](docs/en/RESEARCH_JOURNAL_FORMAT.md)
- [Import, export, backup and restore](docs/en/IMPORT_EXPORT_BACKUP.md) · [GEDCOM/GEDZIP data](docs/en/03_DATA.md)
- [Import research findings into an existing tree](docs/en/IMPORT_FINDINGS_INTO_EXISTING_TREE.md)
- [Transfer of tree ownership](docs/en/OWNERSHIP_TRANSFER.md)

## Project

[Nextcloud App Store](https://apps.nextcloud.com/apps/hc_familytree) · [Changelog](CHANGELOG.en.md) · [Report an issue](https://github.com/hacesoft/familytree/issues) · [License (AGPL-3.0-or-later)](LICENSE)

### Application settings

Preferences are arranged in related groups and retain their existing saved values. A Nextcloud administrator can restrict the full About card for this application alone; the default is available to everyone. This setting requires HC Shared App Core 0.20.9 or newer.


### Research journal attachments

Use the Attachments tab to upload multiple files (up to 48 MiB per file), such as JPG, PDF or spreadsheets. Linking to a task, search or finding is optional. Edit the title and description without changing the original bytes. Supported images and PDFs can be opened; other types are downloaded. Files are included in full ZIP backups, not in the journal-only JSON export. Removing an entry does not guarantee physical deletion of the stored copy.

The Import research journal dialog also accepts ordinary files directly in the default attachment mode. Select the JSON mode for structured research records. Imported files are initially unassigned and can be linked later in the Attachments tab.

### Parent and partnership link verification

In the person details, under Relationships, select the status button beside a parent, child or partner. A partnership can be independently verified using an existing marriage certificate or testimony; verification does not imply parentage. A manually verified link requires a reason preset or custom reason and explicit confirmation. Personal knowledge of the family or testimony from a selected person in the same tree needs no attachment or citation; other reasons require an existing family tree document, journal attachment or source citation (without uploading the document again). The account and date are recorded, and previous assessments remain available in Change history. Witness identity and name are recorded; deleting the only witness makes the assessment unverified unless another valid source remains. Sibling testimony can be used to review the corresponding shared parent links, not to create new links automatically. The green star identifies official evidence, blue identifies personal testimony, and a neutral star identifies mixed or other evidence. Each account can change these colors in view settings; the classic chart, relationship details, legend and color printing reflect the palette. Imported assertions are not overwritten; disputes retain precedence. For documentary verification, removing the only referenced attachment without another citation makes the manual status unverified. Full ZIP backups retain the review and history, whereas journal-only JSON export does not.

When attaching a document in a person’s profile, choose **Upload from computer** or **Choose from Files**. A new local file (up to 48 MiB) is stored directly in private tree storage and included in full ZIP backups.

For all verification marks and combinations, see [legend and guide](docs/en/TOOLBAR_LEGEND_LAYOUT.md#verification-marks-and-combinations).

### Personal view: locks, local optimization and hidden branches

In the classic tree, select one or several cards with the right mouse button or the **Select group** tool (also available for touch input). Open **Selected cards and branches** in the selection bar or the **Arrange tree** menu.

- **Lock selected card positions** displays a lock and preserves absolute canvas coordinates across either layout algorithm, manual offset changes and page reloads. Locked cards cannot be dragged. Unlocking retains the personal position until it is cleared.
- **Optimize selected cards only** runs a bounded local algorithm that reduces horizontal distances to relatives. Generations, locked cards and unselected cards stay in place during the operation. A move is accepted only if it improves the score without hitting another card; global connector improvements are not guaranteed. Limits: 200 selected unlocked people, 10,000 visible people and 100,000 relationships.
- **Hide selected cards** hides exactly the selection. **Hide descendants of selected cards** follows parent links while keeping selected people visible. Partners are not automatically hidden; select them separately if desired. The root person is protected and at least one person must remain visible.
- **Show all hidden people** or search and check individual hidden people from the same menu. The personal-view counter on the canvas is a shortcut to this menu. Hiding or restoring recalculates the visible tree; locks remain in place.
- **Unlock all cards** and **Clear unlocked personal positions** restore automatic layout in steps. If two locked cards overlap following a change in rendered card widths, their absolute positions take priority and the menu warns of the conflict.

The personal view is stored in Nextcloud configuration for the current account and tree, not in shared genealogical records. It survives refresh and sign-in on another device. While personal changes are active, dragging unlocked cards (with edit permission) changes personal positions only and does not push other cards. Existing shared manual offsets and their history remain separate. Resetting manual offsets in Arrange tree also clears unlocked personal positions, but keeps locked and hidden states; Ctrl+Z restores only shared manual offsets. Card dimensions stay uniform. Circular navigation, profiles, GEDCOM export and genealogical backups retain all people; classic tree printing reflects the visible view. Personal configuration is not included in portable genealogical ZIP backups. Stored view limits are 10,000 hidden people, 1,000 personal positions and 60,000 bytes.


# Hacesoft FamilyTree – Genealogy for Nextcloud

**English** · [Česky](README_CZ.md)

**FamilyTree** is a genealogy application for Nextcloud. Build and explore family trees, document family history, organize photographs and sources, and work with other Nextcloud users in one place.

## Features

- **Family trees and people:** interactive classic and circular ancestor views, parent-child, sibling and partner relationships, life events and person details.
- **Photos and documents:** personal photo galleries, portrait cropping and rotation, source documents and archival materials.
- **Genealogy research:** a research journal, evidence, citations, tasks, searches and tree statistics.
- **Import and backup:** GEDCOM 7 / GEDZIP import, incorporation of research findings into existing trees, and native backup and restore.
- **Sharing and ownership:** access permissions for Nextcloud users and groups, including transfer of a tree to a new owner.
- **Personal workspace:** choose your starting tree and person, customize circular generations, colors and rotation, and follow recent changes in the dashboard widget.
- **Everyday use:** responsive layout for desktop and mobile devices, with a multilingual interface.

- **Print reports:** vector printing of classic and circular trees, A4–A0, color or black and white, and PDF via the browser. See [printing instructions](docs/en/TOOLBAR_LEGEND_LAYOUT.md#print-reports).

Parent links can be verified with a reason (birth certificate, register entry, other document, personal knowledge or custom text). Personal knowledge requires explicit confirmation; documentary sources require a citation or attachment.

Personal colors for parent links, sibling links, partnerships, shared branches and challenged links in Appearance settings. The palette is saved per signed-in user and applies to the legend and color printing. Defaults can be restored.

## Screenshots

![Family tree overview](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/01_1.png)

![Research journal](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/02.png)

![Records and photographs](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/03.png)

![Additional application view](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/20.png)

## Getting started

Install FamilyTree from the [Nextcloud App Store](https://apps.nextcloud.com/apps/hc_familytree). The application uses **Hacesoft Shared App Core**; see the [installation and requirements guide](docs/en/01_INSTALLATION.md) for details.

## Documentation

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

### Parent link verification

In the person details, under Relationships, select the status button beside a parent or child. A manually verified link requires a reason preset or custom reason and explicit confirmation. Personal knowledge of the family needs no attachment or citation; other reasons require a journal attachment or source citation. The account and date are recorded, and previous assessments remain available in Change history. Imported assertions are not overwritten; disputes retain precedence. For documentary verification, removing the only referenced attachment without another citation makes the manual status unverified. Full ZIP backups retain the review and history, whereas journal-only JSON export does not.

When attaching a document in a person’s profile, choose **Upload from computer** or **Choose from Files**. A new local file (up to 48 MiB) is stored directly in private tree storage and included in full ZIP backups.

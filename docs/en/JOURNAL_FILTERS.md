# Research journal filters

Filters are read-only views and do not change stored data. Filters are remembered per tree and tab within the current browser app session and reset when switching trees.

Tasks: text/Q, person, status (planned/in progress/waiting verification/done/rejected). Historical uppercase DONE is normalized. Searches: text and outcome. Evidence: text and evidence status. Proposals: text and review status. History: text and action type (history has no task status). P/F/Q archive: text, person, record type, status/verification; records without status remain under All statuses. Media: text/person; statistics: aggregate only.

Filtering runs before the display cap. The native ZIP v2 and separate journal JSON v1 formats remain unchanged.

## Person ID groups (1.7.29)

Each tab groups records by the exact associated set of person IDs. A shared record appears once; filtering any associated ID finds it. Unassigned records have a separate group. On editable records choose Assign persons, select multiple people by name or ID, or use original links to undo the working selection. Original claims, family relationships and verification are unchanged. Use a full ZIP backup to preserve manual assignments; journal interchange JSON does not carry them.

## Document detail and group downloads (1.7.30)

Expand or restore the journal window using the header control. Expand a catalogue group and download the displayed local files as a ZIP; remote links are excluded. The existing 256 MiB limit still applies. Open Edit to preview an image/PDF, zoom images, change working title/description/notes, and add or remove people by name or ID. Removal hides the attachment from the catalogue and person lists without destroying original files or evidence. Use the Attachment status → Removed attachments filter and Restore attachment to recover it. Research-export approval is cleared on removal and requires explicit review on save. Full ZIP backups retain working metadata and removed files.

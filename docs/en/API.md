# Application API overview

FamilyTree uses internal Nextcloud HTTP routes. Paths below are relative to `/index.php/apps/hc_familytree` (`index.php` may be omitted depending on configuration). They serve the web application and are not a separate public versioned API. Authentication and tree-specific permissions are required; write requests are subject to Nextcloud CSRF protection. Full backups and share management are restricted to the owner. Check request parameters in the current controller and service before automating; knowing an ID does not grant access. See [export and backup](IMPORT_EXPORT_BACKUP.md) for interchange formats.

| Method | Path | Handler |
|---|---|---|
| `PUT` | `/api/about/visibility` | `aboutPreference#save` |
| `GET` | `/api/preferences` | `genealogy#treePreferences` |
| `PUT` | `/api/preferences` | `genealogy#updateTreePreferences` |
| `PUT` | `/api/preferences/admin` | `genealogy#updateAdminStartTree` |
| `GET` | `/api/attachments/legacy` | `genealogy#legacyAttachments` |
| `POST` | `/api/attachments/legacy/approve` | `genealogy#approveLegacyAttachment` |
| `GET` | `/api/trees` | `genealogy#trees` |
| `POST` | `/api/trees` | `genealogy#createTree` |
| `DELETE` | `/api/trees` | `genealogy#deleteAllTrees` |
| `GET` | `/api/dashboard` | `genealogy#dashboard` |
| `GET` | `/api/trees/{treeId}/statistics` | `genealogy#treeStatistics` |
| `GET` | `/api/statistics/owned` | `genealogy#ownedStatistics` |
| `GET` | `/api/trees/{treeId}/journal` | `genealogy#journal` |
| `GET` | `/api/trees/{treeId}/journal/export` | `genealogy#exportJournal` |
| `POST` | `/api/trees/{treeId}/journal/import/preview` | `genealogy#importJournalPreview` |
| `POST` | `/api/trees/{treeId}/journal/import/apply` | `genealogy#importJournalApply` |
| `POST` | `/api/trees/{treeId}/journal/tasks` | `genealogy#createJournalTask` |
| `PUT` | `/api/journal/tasks/{id}` | `genealogy#updateJournalTask` |
| `POST` | `/api/trees/{treeId}/journal/searches` | `genealogy#addSearchLog` |
| `POST` | `/api/trees/{treeId}/journal/evidence` | `genealogy#addEvidence` |
| `POST` | `/api/trees/{treeId}/journal/proposals` | `genealogy#addProposal` |
| `POST` | `/api/journal/proposals/{id}/review` | `genealogy#reviewProposal` |
| `POST` | `/api/journal/history/{id}/revert` | `genealogy#revertHistory` |
| `POST` | `/api/trees/{id}/transfer` | `genealogy#transferTree` |
| `GET` | `/api/documents/{id}/file` | `genealogy#documentFile` |
| `GET` | `/api/trees/{id}/import-source` | `genealogy#importSourceFile` |
| `GET` | `/api/trees/{id}` | `genealogy#tree` |
| `PUT` | `/api/trees/{id}` | `genealogy#updateTree` |
| `DELETE` | `/api/trees/{id}` | `genealogy#deleteTree` |
| `POST` | `/api/trees/{treeId}/people` | `genealogy#createPerson` |
| `PUT` | `/api/people/{id}` | `genealogy#updatePerson` |
| `DELETE` | `/api/people/{id}` | `genealogy#deletePerson` |
| `POST` | `/api/trees/{treeId}/children` | `genealogy#createChild` |
| `POST` | `/api/trees/{treeId}/siblings` | `genealogy#createSibling` |
| `POST` | `/api/people/{id}/parents` | `genealogy#setParents` |
| `PUT` | `/api/people/{id}/position` | `genealogy#movePerson` |
| `POST` | `/api/trees/{treeId}/positions` | `genealogy#movePeople` |
| `POST` | `/api/trees/{treeId}/layout/reset` | `genealogy#resetLayout` |
| `GET` | `/api/relationships/{id}/verification` | `genealogy#parentLinkHistory` |
| `PUT` | `/api/relationships/{id}/verification` | `genealogy#verifyParentLink` |
| `POST` | `/api/trees/{treeId}/relationships` | `genealogy#createRelation` |
| `DELETE` | `/api/relationships/{id}` | `genealogy#deleteRelation` |
| `POST` | `/api/people/{personId}/events` | `genealogy#createEvent` |
| `DELETE` | `/api/events/{id}` | `genealogy#deleteEvent` |
| `POST` | `/api/trees/{treeId}/journal/attachments` | `genealogy#uploadJournalAttachment` |
| `PUT` | `/api/journal/attachments/{id}` | `genealogy#editJournalAttachment` |
| `POST` | `/api/trees/{treeId}/documents` | `genealogy#createTreeDocument` |
| `PUT` | `/api/documents/{id}` | `genealogy#updateDocument` |
| `DELETE` | `/api/documents/{id}` | `genealogy#deleteDocument` |
| `POST` | `/api/trees/{treeId}/shares` | `genealogy#saveShare` |
| `DELETE` | `/api/shares/{id}` | `genealogy#deleteShare` |
| `POST` | `/api/import/gedcom/preview` | `genealogy#previewResearchNew` |
| `POST` | `/api/trees/{treeId}/research/preview` | `genealogy#previewResearch` |
| `POST` | `/api/trees/{treeId}/findings/preview` | `genealogy#previewFindings` |
| `POST` | `/api/trees/{treeId}/findings/apply` | `genealogy#applyFindings` |
| `POST` | `/api/trees/{treeId}/research/import` | `genealogy#importResearch` |
| `GET` | `/api/trees/{treeId}/export/gedcom` | `genealogy#exportGedcom` |
| `GET` | `/api/backups/native` | `genealogy#exportNative` |
| `POST` | `/api/backups/native/preview` | `genealogy#previewNative` |
| `POST` | `/api/backups/native/import` | `genealogy#importNative` |
| `POST` | `/api/people/{personId}/photos` | `photo#upload` |
| `GET` | `/api/people/{personId}/portrait` | `photo#portrait` |
| `GET` | `/api/people/{personId}/photos/{photoId}/{variant}` | `photo#image` |
| `POST` | `/api/people/{personId}/photos/{photoId}/portrait` | `photo#replacePortrait` |
| `PUT` | `/api/people/{personId}/photos/{photoId}/primary` | `photo#primary` |
| `DELETE` | `/api/people/{personId}/photos/{photoId}` | `photo#delete` |
| `GET` | `/api/research/media/{id}` | `genealogy#researchMedia` |

### Personal automatic layout

`GET /api/preferences` returns `layoutMode` (`classic` or `couples`). `PUT /api/preferences` accepts e.g. `{"layoutMode":"couples"}`; other values are rejected with HTTP 400. It is stored for the authenticated account only; no tree edit permission is needed and no genealogy data is changed. Standard Nextcloud authentication and CSRF protection apply.

`GET /api/preferences` also returns a `straightenedTrees` object containing accessible tree IDs with automatic straightening enabled (`true`; absent ID = disabled). `PUT /api/preferences` accepts the pair `{"straightenTreeId":1,"straightenConnections":true}` or `false`. Incomplete or invalid types return HTTP 400; inaccessible trees return HTTP 403. Only the authenticated account preference is changed, not genealogy data. Temporary toolbar straightening is not saved to the server.

## Personal classic view (1.6.19)

`GET /api/trees/{id}` also returns `classicView: { hidden: number[], positions: { id: number, x: number, y: number, locked: boolean }[] }`. The underlying people and relationships remain complete.

`PUT /api/trees/{id}/classic-view` accepts `{ classicView: ... }` and returns the confirmed preference. Requires access to the tree (read permission suffices) and normal Nextcloud authentication/CSRF protection. Person IDs must belong to the same tree; the root cannot be hidden. Coordinates are integers 0–10,000,000. Limits: 10,000 hidden people, 1,000 positions and 60,000 bytes. Invalid input returns HTTP 400; inaccessible tree returns 403. Writes affect only the account's private configuration, not genealogical records.

## 1.6.20 – GET / PUT `/api/preferences`

`defaultLiving` (boolean) – Personal preference for new people, default `false`.

# Přehled aplikačního API

FamilyTree používá interní HTTP rozhraní Nextcloudu. Níže uvedené cesty jsou relativní k `/index.php/apps/hc_familytree` (podle konfigurace může být `index.php` vynecháno). Rozhraní slouží webové aplikaci, není samostatným veřejným verzovaným API. Vyžaduje přihlášení a příslušná oprávnění k rodokmenu; změnové požadavky podléhají nativní CSRF ochraně Nextcloudu. Úplná záloha je vyhrazena vlastníkovi, správa sdílení také. Před automatizací ověřte konkrétní vstupy v aktuálním řadiči a službě; samotná znalost ID nezakládá oprávnění. Přenosové formáty popisuje [návod k exportu](IMPORT_EXPORT_ZALOHA.md).

| Metoda | Cesta | Obsluha |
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

### Osobní automatické rozložení

`GET /api/preferences` vrací `layoutMode` (`classic` nebo `couples`). `PUT /api/preferences` přijme např. `{"layoutMode":"couples"}`; jiné hodnoty odmítne HTTP 400. Volba se ukládá výhradně pro přihlášený účet; nevyžaduje oprávnění k editaci rodokmenu a nemění genealogická data. Platí standardní autentizace a CSRF ochrana Nextcloudu.

`GET /api/preferences` navíc vrací objekt `straightenedTrees` s ID dostupných rodokmenů, kde je osobní automatické narovnávání zapnuto (hodnota `true`, chybějící ID = vypnuto). `PUT /api/preferences` přijme dvojici `{"straightenTreeId":1,"straightenConnections":true}` nebo `false`. Neúplný požadavek či neplatný typ vrátí HTTP 400, nepřístupný rodokmen HTTP 403. Zápis mění pouze preference přihlášeného účtu, nikoli genealogická data. Dočasné narovnání z lišty se na server neukládá.

## Osobní klasický pohled (1.6.19)

`GET /api/trees/{id}` vrací navíc `classicView: { hidden: number[], positions: { id: number, x: number, y: number, locked: boolean }[] }`. Pole `people` a `relationships` zůstávají úplná.

`PUT /api/trees/{id}/classic-view` přijímá objekt `{ classicView: ... }` a vrací potvrzenou konfiguraci. Vyžaduje oprávnění alespoň ke čtení daného rodokmenu a běžnou autentizaci/CSRF Nextcloudu. ID musí patřit do téhož stromu, kořen nelze skrýt, hodnoty souřadnic jsou celá čísla 0–10 000 000. Platí limity 10 000 skrytých osob, 1 000 poloh a 60 000 bajtů. Neplatný vstup: HTTP 400, nepřístupný strom: 403. Zápis mění pouze osobní konfiguraci účtu, nikoli osoby nebo vazby.

## 1.6.20 – GET / PUT `/api/preferences`

`defaultLiving` (boolean) – Osobní volba pro nové osoby, výchozí hodnota `false`.

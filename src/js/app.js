/* 2026-12-14 / contribution (PR by pagingred) – optional couple-aware automatic layout of the classic tree (couplesLayout, layout_mode preference); a array, b bool, fn function, n number, o object, s string. */
/* 2026-12-13 / 1.6.11 – úplná příručka, osobní viditelnost a samostatná legenda křížení; s text, a pole, o objekt, h DOM, b bool, n číslo. */
/* 2026-12-13 / 1.6.10 – místní příručka, kontextová nápověda, kompaktní mobilní nástroje; s text, a pole, o objekt, h DOM, b bool, fn funkce. */
/* 2026-12-12 / 1.6.8 – ověření partnerství v detailu, grafu a tisku; s text, n číslo, a pole, o objekt, b bool, h DOM, fn funkce. */
/* 2026-12-12 / 1.6.7 – výběr svědka a stav ověření; a pole, s text, n číslo, b bool, o objekt, h DOM, fn funkce. */
/* 2026-12-12 / 1.6.6 – výběr existujícího dokladu pro ověření; a pole, s text, n číslo, b bool, o objekt, h DOM, fn funkce. */
/* 2026-12-12 / 1.6.5 – větvení, křížení a černobílý tisk; s text, a pole, o objekt, h DOM, n číslo, b bool, fn funkce. */
/* 2026-12-12 / 1.6.1 – osobní paleta vazeb, legenda a tisk; s text, a pole, o objekt, h DOM, b bool, fn funkce. */
/* 2026-12-12 / 1.6.0 – barevné rozlišení přímých sourozeneckých spojnic v grafu i tisku; s text, b bool, n číslo, a pole, o objekt, h DOM, fn funkce. */
/* 2026-12-12 / 1.5.9 – dokumenty z počítače; h DOM, o objekt, a pole, n číslo, s text, b bool, fn funkce. */
/* 2026-12-12 / 1.5.8 – předvolby ověření a osobní znalost; s text, n číslo, a pole, o objekt, b bool, h DOM, fn funkce. */
/* 2026-12-12 / 1.5.7 – ruční ověření rodičovské vazby; s text, n číslo, a pole, o objekt, b bool, h DOM, fn funkce. */
/* 2026-12-12 / 1.5.6 – běžné soubory přímo v importu deníku; h DOM, o objekt, a pole, n číslo, s řetězec, b bool, fn funkce. */
/* 2026-12-12 / 1.5.5 – přílohy výzkumného deníku; h DOM, o objekt, a pole, n číslo, s řetězec, b bool, fn funkce. */
/* 2026-12-12 / 1.5.4 – popisek měřítka bez nejednoznačného printf parametru. Předpony: h DOM, o objekt, a pole, n číslo, s řetězec, b bool, fn funkce. */
/* 2026-12-04 / 1.5.3 – pomocná tisková karta se zavře po ukončení systémového tisku. Předpony: h DOM, o objekt, a pole, n číslo, s řetězec, b bool, fn funkce. */
/* 2026-12-04 / 1.5.2 – tisk skutečných karet, volitelný ořez a tisk v levé nabídce rodokmenu. Předpony: h DOM, o objekt, a pole, n číslo, s řetězec, b bool, fn funkce. */
/* 2026-12-04 / 1.5.1 – volitelný ořez grafu, okraje a měřítko tisku. Předpony: o objekt, h prvek, n číslo, a pole, b bool, s řetězec, fn funkce. */
/* 2026-12-04 / 1.5.0 – vektorové tiskové sestavy, pouze lokální výstup. Předpony: o objekt, h prvek, n číslo, a pole, b bool, s řetězec, fn funkce. */
/* 2026-12-03 / 1.4.12: Tematické nastavení a per-app About. Maďarská notace: h = DOM prvek, o = objekt, s = řetězec, b = bool, a = pole, fn = funkce. */
/* 2026-12-03 / 1.4.12: Stálé názvy zdrojů a aktuální závislost Core. Maďarská notace: h = DOM prvek, o = objekt, s = řetězec, b = bool, a = pole, fn = funkce. */
/* 2026-11-29 / 1.4.11 – aktualizace cache vydání. */
/**
 * @file Hlavní rozhraní rodokmenu, výzkumného deníku a importů.
 * Historie změn: 2026-11-29 / 1.4.10 – výběr rodičů obou osob přímo ve formuláři, neznámý rodič.
 * Historie změn: 2026-11-29 / 1.4.9 – volba existujícího nebo nového sourozence a společných rodičů.
 * Historie změn: 2026-11-29 / 1.4.8 – otáčení pravým tlačítkem a kolečkem nebo dvěma prsty; osobní úhel pro každý rodokmen a číselné zadání.
 * Historie změn: 2026-11-29 / 1.4.7 – volitelné popisky po oblouku; domeček zachovává aktuální navigaci.
 * Historie změn: 2026-11-29 / 1.4.6 – volitelné obsazené výseče a gradient barev generací.
 * Historie změn: 2026-11-28 / 1.4.5 – aktualizace názvu assetu pro cache Nextcloudu.
 * Historie změn: 2026-11-28 / 1.4.4 – sjednocení strom/kruh, aktuální osoba, domeček a ESC.
 * 2026-11-28 / 1.4.3 – výchozí generace kruhu a přímá navigace z profilu.
 * 2026-11-28 / 1.4.2 – nový cache klíč vydání.
 * Historie změn: 2026-11-27 / 1.4.1 – sjednocení zabezpečení příloh, exportu a přehledu do verze 1.4.1.
 * Historie změn: 2026-11-26 – vlastnická revize příloh v nastavení a před exportem.
 * Historie změn: 2026-11-26 – dokumenty se kopírují do ověřeného prostoru rodokmenu.
 * Historie změn: 2026-11-23 / 1.4.0 test R3 – navigace strom/kruh na oušku, profil osoby, režim startu a dotykové ovládání.
 * Historie změn: 2026-11-23 / 1.4.0 test R2 – samostatný výchozí režim, dvě polohy panelu, počáteční osoba a mobilní detail.
 * Historie změn: 2026-11-23 / 1.4.0 – kruhový vývod předků, vlastní úvodní režim, pravý detail.
 * Původní klasický strom, API a exporty zůstávají zachovány.
 * Používané prefixy maďarské notace (Czech / English):
 * - o = objekt / object (např. oRoot, oCore),
 * - s = řetězec / string (např. sTitle, sHtml),
 * - n = číslo / number (např. nIndex),
 * - b = logická hodnota / boolean,
 * - a = pole / array,
 * - fn = funkce nebo callback / function,
 * - h = odkaz na prvek / handle (pokud je použit).
 * Názvy datových polí, CSS tříd, ID prvků a překladových klíčů jsou veřejné kontrakty,
 * a proto se maďarská notace týká pouze lokálních proměnných, nikoli těchto klíčů.
 */
(/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{'use strict';
const sAPP='hc_familytree',fnValue=/**
 * @brief Vyhledá v dokumentu HTML prvek podle jeho identifikátoru.
 * @param {string} sId Textový parametr sId předaný operaci.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */ sId=>document.getElementById(sId),fnEsc=/**
 * @brief Převede nebezpečné HTML znaky na entity pro bezpečné vložení textu.
 * @param {unknown} oS Hodnota, jejíž HTML znaky mají být bezpečně zakódovány.
 * @returns {string} Výsledek uvedené operace nebo informace o jejím dokončení.
 */ oS=>String(oS??'').replace(/[&<>'"]/g,/** @h05-inline
 * @brief Vytvoří náhradní text pro odpovídající část řetězce.
 * @param {string} sC Hodnota sC předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sC=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[sC]));
// Translate only the static HTML chunks. User names and saved notes remain untouched.
// English is a supported source-locale fallback. Nextcloud may not load en.js when its
// own source language is English, so never leave Czech labels untranslated.
const sAppLanguage=String(document.getElementById(sAPP)?.dataset.appLanguage||window.OC?.getLanguage?.()||document.documentElement.lang||'en').toLowerCase();
// Anglický fallback je samotný kanonický anglický klíč; EN slovník není třeba duplikovat.

// English source strings are canonical. Legacy Czech keys are normalized only for
// imported older server messages and older static snippets during migration.
const oLegacyKeyMap=/* LEGACY_KEYS_START */{
  " nelze spustit": " cannot be started",
  " Zkontrolujte vytvořený rodokmen před opakováním; aplikace nic automaticky nemaže.": " Check the new tree before retrying; the app does not delete it automatically.",
  "Aktualizovat tuto sadu podle UID": "Update this dataset by UID",
  "Aktualizováno:": "Updated:",
  "Aktuální deník": "Current journal",
  "Aktuální počty databázových záznamů": "Current database record counts",
  "Aktuálně otevřený rodokmen:": "Currently open family tree:",
  "Aktuálně otevřený strom: osoby, vztahy, události a poznámky. Není to úplná záloha.": "Currently open tree: people, relationships, events and notes. This is not a complete backup.",
  "Aplikace nemůže pokračovat, protože Shared App Core není nainstalované, povolené nebo neodpovídá.": "The app cannot continue because Shared App Core is missing, disabled, or incompatible.",
  "Aplikaci": "the app",
  "Archiv": "Archive",
  "Archiv nelze znovu otevřít.": "Cannot reopen the archive.",
  "Archiv obsahuje duplicitní cestu.": "Archive contains a duplicate path.",
  "Archiv obsahuje nebezpečnou cestu.": "Archive contains an unsafe path.",
  "Archiv obsahuje příliš mnoho souborů.": "Archive contains too many files.",
  "Archiv P/F/Q": "Archive P/F/Q",
  "Archiv překračuje velikostní limit.": "Archive exceeds the size limit.",
  "Archiv ZIP nelze otevřít.": "Cannot open ZIP archive.",
  "Archivní nález": "Archive finding",
  "Archivní údaje osoby": "Archived person records",
  "Automaticky srovnat karty": "Arrange cards automatically",
  "Automaticky srovnat karty?": "Arrange cards automatically?",
  "Badatelská tvrzení": "Research claims",
  "badatelská tvrzení": "research claims",
  "Badatelská tvrzení F": "Research claims F",
  "badatelských tvrzení": "of research claims",
  "Balíček musí být menší než 64 MB.": "The package must be smaller than 64 MB.",
  "Balíček neobsahuje odkazovaný soubor: ": "Package does not contain the referenced file: ",
  "Bez druhého rodiče": "No second parent",
  "Bez důkazu – pouze koncept": "No evidence – draft only",
  "Bez poznámek": "No notes",
  "Bez přiřazeného úkolu": "No assigned task",
  "Bez uvedeného stavu": "Unspecified status",
  "Bez uvedeného typu": "Unspecified type",
  "Beze změny:": "Unchanged:",
  "Budou odstraněny všechny osoby, vztahy, události a odkazy na dokumenty.": "All people, relationships, events, and document links will be removed.",
  "Bydliště": "Residence",
  [
    "Běžný ZIP lze otevřít jako GEDZIP, pokud obsahuje GEDCOM 7 v souboru gedcom.ged. Libovolné " +
    "archivy ZIP podporované nejsou."
  ]: (
    "An ordinary ZIP can be imported as GEDZIP if it contains GEDCOM 7 in a root-level " +
    "gedcom.ged file. Arbitrary ZIP archives are not supported."
  ),
  "C – citace": "C – citations",
  "Celkem položek (prostý součet)": "Total records (simple sum)",
  "Celý strom": "Entire tree",
  "Cesta k importu není složka.": "Import path is not a directory.",
  "Chybí místní soubor média: ": "Local media file is missing: ",
  "Chybí nebo je neplatná tabulka ": "Missing or invalid table: ",
  "Chybí nebo je neplatné source_id v ": "Missing or invalid source_id in ",
  "Chybí obousměrný odkaz FAMC u ": "Missing reciprocal FAMC link for ",
  "Chybí obousměrný odkaz FAMS u ": "Missing reciprocal FAMS link for ",
  "Chybí platný JSON deníku.": "Valid journal JSON is missing.",
  "Chybí soubor přílohy.": "Attachment file is missing.",
  "Chybí stabilní identifikátor. Nejprve spusťte jednorázovou migraci: ": "Stable identifier is missing. Run the one-time migration first: ",
  "Chybějící obrázky": "Missing images",
  "Chybějící obrázky:": "Missing images:",
  "chybějící soubory:": "missing files:",
  "chybějící:": "missing:",
  "Citace": "Citations",
  "citace": "citations",
  "Citace / médium: sken, dokument, fotografie": "Citation / media: scan, document, photograph",
  "Co a kde jsem hledal(a)": "What and where I searched",
  "create": "Created",
  "Cíl importu": "Import destination",
  "Cílová osoba neexistuje.": "Target person does not exist.",
  "Cílový adresář koliduje se souborem.": "Destination directory conflicts with an existing file.",
  "Další akce": "More actions",
  "Další fakta": "Other facts",
  "Další krok": "Next step",
  "Další ověřitelný krok": "Next verifiable step",
  "Databázová část zálohy je příliš velká.": "The database part of the backup is too large.",
  [
    "Databázové záznamy, vazby, výzkumné varianty, sdílení a soubory dostupné ve Files. Externí " +
    "URL jsou uložené jako odkazy."
  ]: (
    "Database records, connections, research variants, sharing, and files accessible in " +
    "Nextcloud Files. External URLs remain links."
  ),
  "Datum": "Date",
  "Datum dokumentu": "Document date",
  "Datum narození": "Date of birth",
  "Datum úmrtí": "Date of death",
  "delete": "Deleted",
  "Deník byl připraven ke stažení.": "The journal is ready for download.",
  "Deník hledání": "Search log",
  "Deník je pro JSON přenos větší než 1 MiB; použijte úplnou ZIP zálohu v2.": "Journal exceeds 1 MiB for JSON transfer; use a complete ZIP backup v2.",
  "Do": "To",
  "Dokument": "Document",
  "Dokument nemá v záloze svůj soubor: ": "The document file is missing from the backup: ",
  "Dokument odkazuje na neznámou osobu.": "Document references an unknown person.",
  "Dokumenty": "Documents",
  "dokumentů": "documents",
  "Domů": "Home",
  "Dopis": "Letter",
  "Druhý rodič": "Second parent",
  "Druhý rodič / partner": "Second parent / partner",
  "Duplicitní GEDCOM identifikátor ": "Duplicate GEDCOM identifier ",
  "Duplicitní nebo nebezpečná položka ZIPu.": "Duplicate or unsafe ZIP entry.",
  "Duplicitní source_id v souboru: ": "Duplicate source_id in file: ",
  "Duplicitní stabilní ID napříč tabulkami.": "Duplicate stable ID across tables.",
  "Duplicitní výzkumný úkol.": "Duplicate research task.",
  "Dvojklikem otevřít výzkumný deník": "Double-click to open the research journal",
  "Dítě": "Child",
  "Dítě lze později upravit stejně jako ostatní osoby.": "You can edit the child later like any other person.",
  "Dítě se nepodařilo přidat: ": "Could not add child: ",
  "Dítě:": "Child:",
  "dřívějších záznamů v novém souboru chybí; zůstanou zachovány k ruční kontrole.": "previous records are absent from the new file; they will be retained for manual review.",
  "Důkaz nepatří do rodokmenu.": "Evidence does not belong to this family tree.",
  "Důkaz odkazuje na chybějící úkol.": "Evidence references a missing task.",
  "Důkazy": "Evidence",
  "E – události": "E – events",
  "evidovaných médií": "registered media",
  "Export": "Export",
  "Export deníku překročil limit 1 MiB.": "Journal export exceeded the 1 MiB limit.",
  "Export GEDCOM": "Export GEDCOM",
  "Export obsahuje základní osoby a vazby. Výzkumná tvrzení se v tomto formátu nepřenášejí.": "The export contains basic people and relationships. Research assertions are not included.",
  "Export rodokmenu": "Export family trees",
  "Export všech mých rodokmenů": "Export all my family trees",
  "Exportovat tento rodokmen": "Export this family tree",
  "Exportovat výzkumný deník (JSON)": "Export research journal (JSON)",
  "F – jednotlivá tvrzení": "F – individual claims",
  "FamilyTree": "FamilyTree",
  "Formát:": "Format:",
  "Fotografie": "Photograph",
  "Fotografie osob a připojené dokumenty": "Person photographs and attached documents",
  "GEDCOM 7 (.ged)": "GEDCOM 7 (.ged)",
  "GEDCOM 7 / GEDZIP (.ged, .gedcom, .gdz, .zip)": "GEDCOM 7 / GEDZIP (.ged, .gedcom, .gdz, .zip)",
  "GEDCOM 7 musí mít kódování UTF-8.": "GEDCOM 7 must use UTF-8 encoding.",
  "GEDCOM import / export": "GEDCOM import / export",
  "GEDCOM je prázdný.": "The GEDCOM file is empty.",
  "GEDCOM musí být UTF-8 a menší než 5 MB.": "GEDCOM must use UTF-8 and be smaller than 5 MB.",
  "GEDCOM musí začínat HEAD a končit TRLR.": "GEDCOM must begin with HEAD and end with TRLR.",
  [
    "GEDCOM není úplná záloha. Výzkumné varianty, citace a přílohy ze Souborů Nextcloudu se " +
    "nepřenášejí. Export databázi nemění."
  ]: (
    "GEDCOM is not a complete backup. Research alternatives, citations, and Nextcloud Files " +
    "attachments are not included. Export does not change the database."
  ),
  "GEDCOM neobsahuje žádnou osobu.": "GEDCOM contains no people.",
  "GEDCOM překračuje limit 5 MB.": "GEDCOM exceeds the 5 MB limit.",
  "Generace": "Generation",
  "Historie nemá úplné hodnoty.": "History record does not contain complete values.",
  "Historie změn": "Change history",
  "Hledat ID, jméno, signaturu, knihu nebo text": "Search ID, person, archive signature, book or text",
  "Hledat osobu": "Search for a person",
  "Hledat uživatele nebo skupinu": "Search for a user or group",
  "Hledat uživatele nebo skupinu…": "Search for a user or group…",
  "Hledat v záznamech": "Search entries",
  "Hledat úkol nebo Q ID": "Search task or Q ID",
  "Hledání": "Searches",
  "Hledání odkazuje na chybějící úkol.": "Search references a missing task.",
  "Hodnoty osoby se od změny liší, automatické vrácení není bezpečné.": "Person values have changed; automatic reversal would be unsafe.",
  "Hotovo": "Completed",
  "Hypotéza": "Hypothesis",
  "Identifikátor na vnořeném řádku GEDCOM.": "Identifier on a nested GEDCOM line.",
  "Import": "Import",
  "Import / export": "Import / export",
  "Import databází": "Import databases",
  "Import GEDCOM 7 / GEDZIP": "Import GEDCOM 7 / GEDZIP",
  [
    "Import genealogických údajů a přiložených obrázků. Můžete rovnou vytvořit nový rodokmen " +
    "nebo importovat do otevřeného stromu."
  ]: (
    "Import genealogical records and attached images. Create a new family tree directly, or " +
    "import into the currently open tree."
  ),
  "Import je uložen, ale obnovení stromu se nepodařilo: ": "The import was saved, but the tree could not be refreshed: ",
  "Import nemá zobrazené vazby; zkontrolujte rodiny FAM a Výzkumné záznamy.": "The import has no displayed links; check FAM families and research records.",
  [
    "Import nemění osoby, vztahy, události ani existující záznamy. Důkazy z importu nelze " +
    "automaticky označit jako ověřené."
  ]: (
    "Import does not alter people, relationships, events or existing records. Imported evidence " +
    "cannot be automatically marked as verified."
  ),
  "Import neobsahuje žádnou osobu.": "Import contains no people.",
  "Import přidá osoby do aktuálního rodokmenu. Před ostrým importem doporučujeme samostatný prázdný rodokmen.": "Import adds people to the current family tree. Test on a separate empty tree first.",
  [
    "Import přidává údaje do právě otevřeného stromu. Stejná sada a ID se při opakování " +
    "neduplikují. Odlišný obsah pod stejným ID se nepřepíše."
  ]: (
    "Import adds to the open tree. Reimporting the same collection and IDs does not duplicate " +
    "data. A changed record with an existing ID is not overwritten."
  ),
  "Import rodokmenu": "Import family trees",
  "Import rodokmenu / zálohy": "Import family tree / backup",
  "Import rodokmenu nebo zálohy": "Import family tree or backup",
  "Import selhal.": "Import failed.",
  "Import výzkumného deníku": "Import research journal",
  "Import výzkumného deníku ": "Research journal import ",
  "Importní sada": "Import package",
  "Importní soubor je neplatný.": "The import file is invalid.",
  "Importované výzkumné záznamy": "Imported research records",
  "importovaných sad": "imported sets",
  "Importovat": "Import now",
  "Importovat do otevřeného rodokmenu": "Import into the open family tree",
  "Importovat do otevřeného rodokmenu:": "Import into the open family tree:",
  "Importovat do prázdného stromu": "Import into an empty tree",
  "Importovat do tohoto rodokmenu": "Import into this family tree",
  "Importovat GEDCOM": "Import GEDCOM",
  "Importovat jako nový rodokmen": "Import as a new family tree",
  "Importovat výzkumný deník (JSON)": "Import research journal (JSON)",
  "Importovat zkontrolovaná data": "Import reviewed data",
  "Importovat zkontrolované záznamy": "Import reviewed records",
  "Importováno nových záznamů: ": "New entries imported: ",
  "Importováno osob: ": "People imported: ",
  [
    "Importuje pouze výzkumné úkoly, průběh hledání a kandidátní důkazy. Osoby, vztahy, " +
    "události ani původní tvrzení nemění."
  ]: (
    "Imports only research tasks, searches, and candidate evidence. People, relationships, " +
    "events, and existing assertions are not modified."
  ),
  [
    "Jen archiv vytvořený funkcí „Export úplné zálohy FamilyTree“. Obnova kopíruje původní " +
    "stromy pod novými ID, nic nepřepisuje."
  ]: (
    "Only archives created by the complete FamilyTree backup export. Restoration creates " +
    "separate trees with new IDs and overwrites nothing."
  ),
  "jen pro čtení": "read-only",
  "Jiná": "Other",
  "Jiná událost": "Other event",
  "Jiný dokument": "Other document",
  "Jistota (slovní hodnocení)": "Confidence (text assessment)",
  "Již existují": "Already present",
  "Již existující záznamy:": "Existing records:",
  "Jméno": "First name",
  [
    "JSON zachová osoby, vztahy, události i všechna tvrzení, prameny, citace a odkazy na média. " +
    "ZIP může navíc obsahovat obrázky ve složce"
  ]: (
    "JSON keeps people, relationships, events, assertions, sources, citations, and media links. " +
    "ZIP may also contain images in"
  ),
  "Kandidát": "Candidate",
  "Karty byly automaticky srovnány.": "Cards were arranged automatically.",
  "Karty nastavení": "Settings tabs",
  "Každé tvrzení zůstává samostatně, včetně rozdílných variant.": "Each assertion remains separate, including conflicting variants.",
  [
    "Každé tvrzení zůstává samostatně, včetně rozdílných variant. Kódy P, F, Q a další lze " +
    "vyhledávat ve Výzkumném deníku."
  ]: (
    "Each claim is preserved separately, including conflicting variants. Search for P, F, Q and " +
    "other IDs in the Research Journal."
  ),
  [
    "Každý databázový záznam je v součtu právě jednou. Počet rodokmenů se počítá jako jedna " +
    "položka na strom. Podrobné rozdělení níže se již nepřičítá. Historie zahrnuje všechny " +
    "uložené záznamy, nejen posledních 500 zobrazených."
  ]: (
    "Each database row is counted exactly once. Each tree is counted as one record. The " +
    "breakdown below does not add to the total. History includes all stored records, not just " +
    "the latest 500 shown."
  ),
  "Konfliktní varianty se neslučují.": "Conflicting variants are kept separately.",
  "Konfliktní vazby a tvrzení:": "Conflicting relationships and claims:",
  "Konflikty:": "Conflicts:",
  "Kontrola dat:": "Data validation:",
  "Kontrolní součet přílohy nesouhlasí.": "Attachment checksum does not match.",
  "Kontroluji import…": "Checking import…",
  "Kontroluji výzkumný deník…": "Checking research journal…",
  "Kořen aplikace hc_familytree nebyl nalezen.": "FamilyTree application root was not found.",
  "Kořenová osoba v záloze neexistuje.": "Root person in backup does not exist.",
  "Křest": "Baptism",
  "Křestní list": "Baptism certificate",
  "Legenda vazeb": "Relationship legend",
  "lokálně uložených obrazových souborů": "locally saved images",
  "M – skeny a fotografie": "M – scans and photographs",
  "Matrika": "Registry",
  "Matriky a fotografie": "Registers and photographs",
  "Mažu rodokmeny…": "Deleting family trees…",
  "MIME typ": "MIME type",
  "Mobil a dotyk": "Mobile and touch",
  "Mobilní práce se stromem": "Using the tree on mobile",
  "Muž": "Man",
  "Média": "Media",
  "média": "media",
  "Média nelze bezpečně uložit: ": "Media cannot be saved safely: ",
  "Médium {name} ({type}) je evidováno; náhled je dostupný jen pro obrázky.": "Media {name} ({type}) is recorded; previews are available only for images.",
  "Místa": "Places",
  "místa": "places",
  "Místo": "Place",
  "Místo narození": "Place of birth",
  "Místo úmrtí": "Place of death",
  "Může upravovat": "Can edit",
  "Na mobilu odemknout přesouvání karet": "Unlock card movement on mobile",
  "Nabídka aplikace": "Application menu",
  "Najetím na čáru zobrazíte konkrétní osoby a vztah.": "Hover over a line to see the people and their relationship.",
  "Nalezeno": "Found",
  "Naposledy upravené": "Recently updated",
  "např. 12. 3. 1948": "e.g. 12 Mar 1948",
  "např. 12. 3. 2020": "e.g. 12 Mar 2020",
  "např. potvrzený originál": "e.g. verified original",
  "Například P0027, F00274, Q0003, 12437…": "For example P0027, F00274, Q0003, 12437…",
  "Narození": "Birth",
  "Nastavení": "Settings",
  "Nastavení a informace": "Settings and information",
  "Nastavení aplikace": "Application settings",
  "Nastavit rodiče": "Set parents",
  "Navrhnout změnu osoby": "Propose a person change",
  "Navrhovaná hodnota": "Proposed value",
  "Načtení rodokmenů selhalo.": "Could not load family trees.",
  "Načíst náhled externí fotografie": "Load external photo preview",
  "Načítání rodokmenu…": "Loading family tree…",
  "Nebezpečná nebo neplatná cesta souboru: ": "Unsafe or invalid file path: ",
  "Nebyl nahrán platný archiv FamilyTree.": "No valid FamilyTree archive was uploaded.",
  "Neexistující odkaz ": "Missing reference ",
  "Neexistující úkol pro záznam ": "Missing task for record ",
  "Nejdříve otevřete rodokmen, který chcete exportovat do GEDCOM.": "Open the family tree that you want to export to GEDCOM first.",
  "Nejdříve přidejte další osobu.": "Add another person first.",
  "Nejdříve vyberte uživatele nebo skupinu.": "Select a user or group first.",
  "Nejdříve vytvořte partnerský vztah.": "Create a partnership first.",
  "Nejdříve vytvořte událost, například Svatba.": "Create an event, such as a marriage, first.",
  [
    "Nejdříve zobrazíme náhled. Stejnou zdrojovou sadu lze bezpečně importovat opakovaně: již " +
    "přítomné položky se přeskočí. Stav ověřeno nelze získat pouhým importem."
  ]: (
    "Preview comes first. Re-importing the same source safely skips existing entries. Imported " +
    "evidence cannot automatically become verified."
  ),
  "Nelze smazat jeden z rodokmenů.": "One of the family trees could not be deleted.",
  "Nelze vytvořit dočasný archiv.": "Cannot create a temporary archive.",
  "Nemáte oprávnění upravovat tento rodokmen.": "You do not have permission to edit this family tree.",
  "Nemáte vlastní rodokmen k zálohování.": "You have no owned family trees to back up.",
  "Nemáte žádné vlastní rodokmeny ke smazání.": "You do not own any family trees to delete.",
  "Nenalezeno": "Not found",
  [
    "Neodvolatelně odstraníte všechny své rodokmeny, osoby, vztahy, dokumentové vazby a " +
    "sdílení. Cizí sdílené stromy zůstanou zachované."
  ]: (
    "This permanently deletes all family trees you own, including people, relationships, " +
    "document links and shares. Trees shared with you by other owners will remain."
  ),
  "Neověřeno": "Unverified",
  "neověřeno": "unverified",
  "Neplatná cesta k médiu.": "Invalid media path.",
  "Neplatná cílová cesta.": "Invalid destination path.",
  "Neplatná databázová hodnota v ": "Invalid database value in ",
  "Neplatná hodnota: ": "Invalid value: ",
  "Neplatná lokální cesta média: ": "Invalid local media path: ",
  "Neplatná nebo příliš dlouhá hodnota: ": "Invalid or excessively long value: ",
  "Neplatná položka ZIPu.": "Invalid ZIP entry.",
  "Neplatná priorita.": "Invalid priority.",
  "Neplatná přípona obrázku.": "Invalid image extension.",
  "Neplatná tabulka: ": "Invalid table: ",
  "Neplatná URL zdroje.": "Invalid source URL.",
  "Neplatná vazba dokumentu.": "Invalid document link.",
  "Neplatná úroveň nebo konec GEDCOM na řádku ": "Invalid GEDCOM level or ending at line ",
  "Neplatné identifikátory osob.": "Invalid person identifiers.",
  "Neplatné nebo duplicitní ID v ": "Invalid or duplicate ID in ",
  "Neplatné nebo duplicitní soubory v záloze.": "Invalid or duplicate files in backup.",
  "Neplatné odkazy osob ve výzkumném úkolu.": "Invalid person references in research task.",
  "Neplatné označení zdrojové sady.": "Invalid source dataset label.",
  "Neplatné person_refs.": "Invalid person_refs.",
  "Neplatné rozhodnutí.": "Invalid decision.",
  "Neplatný archivní odkaz.": "Invalid archive URL.",
  "Neplatný export deníku.": "Invalid journal export.",
  "Neplatný GEDCOM 7.": "Invalid GEDCOM 7.",
  "Neplatný identifikátor původního rodokmenu.": "Invalid original family tree identifier.",
  "Neplatný nebo duplicitní identifikátor v tabulce ": "Invalid or duplicate identifier in table ",
  "Neplatný nebo lokální odkaz na fotografii": "Invalid or local photograph URL",
  "Neplatný návrh.": "Invalid proposal.",
  "Neplatný odkaz na ": "Invalid reference to ",
  "Neplatný odkaz na osobu.": "Invalid reference to person.",
  "Neplatný počet nebo struktura záznamů: ": "Invalid record count or structure: ",
  "Neplatný režim importu.": "Invalid import mode.",
  "Neplatný rodič.": "Invalid parent.",
  "Neplatný rodokmen.": "Invalid family tree.",
  "Neplatný stav důkazu.": "Invalid evidence status.",
  "Neplatný stav úkolu.": "Invalid task status.",
  "Neplatný uživatel nebo skupina.": "Invalid user or group.",
  "Neplatný vztah.": "Invalid relationship.",
  "Neplatný výsledek hledání.": "Invalid search outcome.",
  "Neplatný záznam v ": "Invalid record in ",
  "Neplatný řádek GEDCOM ": "Invalid GEDCOM line ",
  "Nepovolené pole návrhu.": "Disallowed proposal field.",
  "Nepovolený soubor nebo cesta v ZIPu.": "Disallowed file or path in the ZIP archive.",
  "nepřítomných v souboru": "absent from file",
  "Nesouhlasí obousměrné vazby INDI/FAM u ": "Reciprocal INDI/FAM links do not match for ",
  "Nesprávný formát nebo verze výzkumného deníku.": "Invalid research journal format or version.",
  "Neuvedeno": "Unspecified",
  "Nezařazení": "Unassigned",
  "Neznámá osoba": "Unknown person",
  "Neznámé poznámky:": "Unknown notes:",
  "Neznámý nebo nepodporovaný formát zálohy FamilyTree.": "Unknown or unsupported FamilyTree backup format.",
  "Neznámý stav FAMC.STAT: ": "Unknown FAMC.STAT status: ",
  "Neznámý typ vlastníka: ": "Unknown owner type: ",
  "Neúplná záloha.": "Incomplete backup.",
  "Neúplné databázové tabulky FamilyTree v archivu.": "Incomplete FamilyTree database tables in archive.",
  "Normalizace:": "Normalized:",
  "Normální": "Normal",
  "Nová událost": "New event",
  "Nové": "New",
  "Nové osoby:": "New people:",
  "Nové vztahy:": "New relationships:",
  "Nové:": "New:",
  "Nový import vyžaduje prázdný rodokmen. Pro tuto sadu zvolte aktualizaci podle UID.": "A new import requires an empty family tree. Select update by UID for this dataset.",
  "Nový rodokmen": "New family tree",
  [
    "Nový rodokmen se vytvoří teprve po úspěšné kontrole souboru a po vašem potvrzení importu. " +
    "Při aktualizaci se údaje porovnávají podle UID; nepřítomné záznamy se automaticky nemažou."
  ]: (
    "A new tree is created only after the file passes validation and you confirm the import. " +
    "Updates match records by UID and do not automatically delete missing records."
  ),
  "Nový rodokmen vyžaduje režim new.": "Creating a new family tree requires new mode.",
  "Nový výzkumný úkol": "New research task",
  "Nově uložené obrázky:": "Images saved:",
  "Náhled fotografie": "Photograph preview",
  "Nálezy a důkazy": "Findings and evidence",
  "Nápověda": "Help",
  "Nástroje rodokmenu": "Family tree tools",
  "Návrh byl již vyřízen.": "Proposal has already been resolved.",
  "Návrh na osobu": "Person proposal",
  "Návrh odkazuje na cizí důkaz.": "Proposal references evidence from another family tree.",
  "Návrh odkazuje na neznámou osobu.": "Proposal references an unknown person.",
  "Návrhy a rozpory": "Proposals and conflicts",
  "Návrhy změn": "Change proposals",
  "Název": "Name",
  "Název a soubor jsou povinné.": "A title and a file are required.",
  "Název je povinný.": "A name is required.",
  "Název nového rodokmenu": "New family tree name",
  "Název rodokmenu": "Family tree name",
  "Název výzkumného úkolu je povinný.": "Research task title is required.",
  "Název, signatura, text, osoba…": "Title, signature, text, person…",
  "Nízká": "Low",
  "Některá osoba má více než dva zobrazené rodiče. GEDCOM export by ztratil vazby.": "A person has more than two visible parents. GEDCOM export would lose links.",
  "O aplikaci": "About",
  "Obnova by přepsala existující soubor: ": "Restore would overwrite an existing file: ",
  "Obnova vytvoří nové rodokmeny, nic nepřepíše.": "Restore creates new trees without overwriting existing records.",
  [
    "Obnova vytvoří nové stromy. Stávající data se nepřepisují. Sdílení se zapne jen na " +
    "výslovnou žádost."
  ]: (
    "Restoring creates new family trees. Existing data will not be overwritten. Sharing is " +
    "re-enabled only when explicitly requested."
  ),
  "Obnovení": "Restoration",
  "obnovení": "restore",
  "Obnovených rodokmenů:": "Restored family trees:",
  "Obnovených rodokmenů: ": "Restored family trees: ",
  "Obnovit jako nové rodokmeny": "Restore as new family trees",
  "Obnovit výchozí polohu legendy": "Reset legend position",
  "Obnovit zálohu FamilyTree": "Restore FamilyTree backup",
  "Obnovit úplnou zálohu FamilyTree (.zip)": "Restore a full FamilyTree backup (.zip)",
  "Obnoví interní záznamy včetně výzkumných variant, propojení, dokumentů a uložených médií.": "Restores internal records including research variants, references, documents, and stored media.",
  "obrázek": "image",
  "Obrázek chybí.": "Image is missing.",
  "Obrázek není platný nebo nesouhlasí kontrolní součet: ": "Image is invalid or its checksum does not match: ",
  "obrázky": "images",
  "Obrázky a dokumenty": "Images and documents",
  "Obrázky v archivu:": "Images in archive:",
  "Obsah archivu překračuje velikostní limit.": "Archive contents exceed the size limit.",
  "Od": "From",
  "Oddací list": "Marriage certificate",
  "Oddálit": "Zoom out",
  "Odebrat": "Remove",
  "Odebrat další rodičovské vazby?": "Remove additional parent links?",
  "Odebrat dokument z rodokmenu?": "Remove document from the family tree?",
  "Odkaz na zdroj": "Source URL",
  "Odkazy poznámek": "Note references",
  "Odloženo": "Postponed",
  "Odložit": "Postpone",
  "Opakovat rozmístění (Ctrl+Y)": "Redo layout (Ctrl+Y)",
  "Oprávnění": "Permission",
  "Osiřelý záznam: ": "Orphaned record: ",
  "osob": "people",
  "osob a": "people and",
  "osob:": "people:",
  "Osoba": "Person",
  "Osoba a její vztahy budou odstraněny.": "The person and their relationships will be deleted.",
  "Osoba bez známých vazeb": "Person with no known connections",
  "Osoba již neexistuje.": "Person no longer exists.",
  "Osoba se od návrhu změnila. Vytvořte nový návrh.": "Person has changed since the proposal. Create a new proposal.",
  "Osoba – přenosné ID původního rodokmenu": "Person – original portable family-tree identifier",
  "Osobu se nepodařilo uložit: ": "Could not save person: ",
  "Osoby": "People",
  "osoby": "persons",
  [
    "Osoby jsou uložené, ale mezi nimi nejsou zobrazené vazby. Zkontrolujte, zda GEDCOM " +
    "obsahuje rodiny FAM, a podívejte se na výzkumné varianty vztahů."
  ]: (
    "People were saved, but no links are displayed. Check whether the GEDCOM has FAM families " +
    "and review the research relationship variants."
  ),
  [
    "Osoby, základní vztahy, události a poznámky. Výzkumná tvrzení, interní ID a přílohy nejsou " +
    "plně přenositelné."
  ]: (
    "People, basic relationships, events, and notes. Research assertions, internal IDs, and " +
    "attachments are not fully portable."
  ),
  "Ostatní nové záznamy:": "Other new records:",
  "Otevřít": "Open",
  "Otevřít archivní pramen": "Open archival source",
  "Otevřít archivovaný originál v Souborech": "Open the archived source file in Files",
  "Otevřít fotografii osoby": "Open person photograph",
  "Otevřít nabídku": "Open menu",
  "Otevřít originál": "Open original",
  "Otevřít osobu": "Open person",
  "Otevřít pramen": "Open source document",
  "Otevřít Rodokmen": "Open Family Tree",
  "Otevřít uložený sken / fotografii": "Open saved scan / photograph",
  "Otevřít v Souborech Nextcloud": "Open in Nextcloud Files",
  "Otevřít výzkumné záznamy": "Open research records",
  "Otevřít všechny výzkumné záznamy osoby v deníku": "Open all research records for this person in the journal",
  "Otevřít zdroj": "Open source",
  "Otevřít úkoly této osoby v deníku": "Open this person's tasks in journal",
  "Otevřít ↗": "Open ↗",
  "Ovládání stromu": "Tree controls",
  "Ovládání zobrazení": "View controls",
  "Ověřeno": "Verified",
  "Označení importu smí obsahovat jen písmena, číslice, _ a -.": "Import label may contain only letters, digits, _ and -.",
  "Označení sady": "Dataset identifier",
  "P – osoby": "P – people",
  "Partner / manžel": "Partner / spouse",
  "Partnerství": "Partnership",
  "Plánováno": "Planned",
  "Podporován je GEDCOM 7 (.ged, .gedcom) nebo GEDZIP (.gdz, .zip s gedcom.ged).": "GEDCOM 7 (.ged, .gedcom) or GEDZIP (.gdz, .zip with gedcom.ged) is supported.",
  "Podporován je jen FamilySearch GEDCOM 7.0.": "Only FamilySearch GEDCOM 7.0 is supported.",
  "Podrobné rozdělení podle typů a stavů": "Breakdown by type and status",
  "Pohlaví": "Gender",
  "Pohřeb": "Burial",
  "Pokračovat": "Continue",
  "Pokusy": "Search attempts",
  "Polohu se nepodařilo uložit: ": "Could not save position: ",
  "Polohy karet se mezitím změnily. Načtěte strom znovu.": "Card positions have changed. Reload the tree.",
  "Popis": "Description",
  "Popis hledání je povinný.": "Search description is required.",
  "Poslední import sady": "Last import of set",
  "Potvrzením se změní údaje osoby. Ověřený důkaz je povinný.": "Approval will modify person data. Linked verified evidence is required.",
  "Pouze otevřený rodokmen": "Only the open family tree",
  "Pouze čtení": "View only",
  "Povolit přesouvání legendy po celé pracovní oblasti": "Allow moving the legend anywhere in the workspace",
  "Povolání": "Occupation",
  "Poznámka": "Note",
  "Poznámka {item} nemá rozpoznatelný řádek Fxxxxx; celý text je zachován.": "Note {item} has no recognizable Fxxxxx line; its entire text is preserved.",
  "Poznámky": "Notes",
  "poznámky": "notes",
  "Poznámky / ostatní výzkumná data": "Notes / other research data",
  "Poznámky a rozpory": "Notes and conflicts",
  "Počet": "Count",
  "Počet záznamů v kategorii": "Records in category",
  "Poškozená databázová data.": "Corrupted database data.",
  "Poškozená databázová část zálohy.": "The database part of the backup is corrupted.",
  "Poškozená metadata důkazu.": "Corrupted evidence metadata.",
  "Poškozené odkazy výzkumného úkolu.": "Corrupted research task references.",
  "Poškozený návrh změny.": "Corrupted change proposal.",
  "Poškozený výzkumný JSON v záloze.": "Corrupted research JSON in backup.",
  "Požadované soubory aplikace nebo Shared App Core se nepodařilo načíst.": "Required application or Shared App Core files could not be loaded.",
  "Pramen či matrika, signatura, archivační informace": "Source or register with archive signature and metadata",
  "Prameny": "Sources",
  "prameny": "sources",
  "Prameny a jistota": "Sources and evidence",
  "Pravým tlačítkem označte skupinu; Shift + tažením ji přesunete": "Right-click to select a group; Shift-drag to move it",
  "Pravým tlačítkem upravíte výběr; Shift + tažení přesune skupinu a uvolní místo.": "Right-click to adjust the selection; Shift-drag moves the group and opens space.",
  "Priorita": "Priority",
  "Pro GEDCOM nejprve otevřete prázdný rodokmen s oprávněním upravovat.": "For GEDCOM, first open an empty family tree where you can edit.",
  "Pro potvrzení napište SMAZAT": "Type SMAZAT to confirm",
  "Probíhá": "In progress",
  "Prostý součet řádků 13 tabulek. Podskupiny se nepřičítají znovu. Součet není počet osob.": "Simple sum of rows across 13 tables. Subgroups are not counted again. The total is not the number of people.",
  "První rodič": "First parent",
  "Práva": "Rights",
  "Prázdný název úkolu.": "Empty task title.",
  "Prázdný popis hledání.": "Empty search description.",
  "Prázdný začátek GEDCOM.": "Empty GEDCOM header.",
  "Přenos a záloha rodokmenů": "Family tree import, export and backup",
  "Přepis zápisu": "Record transcription",
  "Přepsáno": "Transcribed",
  "Přesunout legendu": "Move legend",
  [
    "Přesunutou legendu lze umístit i na volné místo v postranním panelu nebo na liště. Poloha " +
    "se ukládá v tomto prohlížeči."
  ]: (
    "The legend can also be placed in unused sidebar or toolbar space. Its position is saved in " +
    "this browser."
  ),
  "Přetažením změnit polohu": "Drag to reposition",
  "Přiblížit": "Zoom in",
  "Přidat": "Add",
  "Přidat dítě": "Add child",
  "Přidat důkaz": "Add evidence",
  "Přidat nález nebo důkaz": "Add finding or evidence",
  "Přidat osobu": "Add person",
  "Přidat událost": "Add event",
  "Přidat vybraného uživatele nebo skupinu": "Add selected user or group",
  "Přidat vztah": "Add relationship",
  "Přidat úkol": "Add task",
  "Přidáno záznamů:": "Records added:",
  "Přiložené obrázky:": "Attached images:",
  "přiložených souborů:": "attached files:",
  "Připojit dokument": "Attach document",
  "Připojit k osobám": "Link to people",
  "Připojit k událostem": "Link to events",
  "Připojit ke vztahům a svazkům": "Link to relationships and unions",
  "Připojte dokument alespoň k jedné osobě, události nebo svazku.": "Link the document to at least one person, event, or union.",
  "Připravuji export…": "Preparing export…",
  "Příjmení": "Last name",
  "Příliš dlouhé datum nebo místo události.": "Event date or place is too long.",
  "Příliš dlouhé datum vztahu.": "Relationship date is too long.",
  "Příliš dlouhé pole osoby: ": "Person field is too long: ",
  "Příliš hluboká složka výzkumných příloh.": "Research attachment folder nesting is too deep.",
  "Příliš mnoho položek v archivu.": "Too many items in the archive.",
  "Příliš mnoho příloh; záloha se nevytvořila.": "Too many attachments; backup was not created.",
  "Příliš mnoho souborů v záloze.": "Too many files in backup.",
  "Příloha překračuje deklarovanou velikost.": "Attachment exceeds its declared size.",
  "Přílohu nelze ověřit.": "Cannot verify the attachment.",
  "Přímý odkaz": "Direct link",
  "Přístup byl odepřen.": "Access denied.",
  "Původní archiv – pouze ke čtení": "Legacy archive – read-only",
  "Původní GEDCOM/GEDZIP nelze archivovat do Souborů. Import se nespustil.": "Original GEDCOM/GEDZIP cannot be archived in Files. Import was not started.",
  "Původní osoba již neexistuje.": "Original person no longer exists.",
  [
    "Původní P, F, Q, S a další identifikátory jsou převzaté přímo z uloženého výzkumu. Nic se " +
    "nepřepisuje a nevytvářejí se duplicity."
  ]: (
    "Original P, F, Q, S and other IDs are read directly from saved research. Nothing is " +
    "overwritten or duplicated."
  ),
  [
    "Původní Q a aktuální deník se zobrazují společně. Původní text zůstává nezměněný; shodné " +
    "úkoly jsou pouze propojené."
  ]: (
    "Historical Q and current journal tasks are shown together. Original texts remain " +
    "unchanged; matching tasks are linked for display only."
  ),
  "Původní soubor v Nextcloudu zůstane zachován.": "The original Nextcloud file will be kept.",
  "Původní text": "Original text",
  "Původní tvrzení": "Original claim",
  "původních záznamů": "source records",
  "Q – výzkumné úkoly": "Q – research tasks",
  "Q0002, sňatek, matrika…": "Q0002, marriage, register…",
  "R – vztahy": "R – relationships",
  "Report importu": "Import report",
  "restore": "Restored",
  "revert": "Reverted",
  "Režim pro otevřený rodokmen": "Mode for the open family tree",
  "Rodinná data zůstanou ve vašem Nextcloudu.": "Your family data stays in your Nextcloud.",
  "Rodinné vazby": "Family relationships",
  "Rodiny": "Families",
  "rodiny": "families",
  "Rodič": "Parent",
  "Rodič / dítě": "Parent / child",
  "Rodič a dítě": "Parent and child",
  "Rodič nemůže být potomkem této osoby.": "A parent cannot be this person’s descendant.",
  "Rodič:": "Parent:",
  "Rodiče": "Parents",
  "Rodiče nejsou ve stromu uvedeni": "No parents are entered in this tree",
  "Rodiče se nepodařilo uložit: ": "Could not save parents: ",
  "Rodičovská vazba": "Parent link",
  "Rodičovská vazba neověřená": "Parent link is unverified",
  "Rodičovská vazba sporná": "Parent link is disputed",
  "Rodičovská větev": "Parent-child branch",
  "Rodičovské vazby mají zdroj, ale nejsou všechny ověřené": "Parent links have sources, but are not all verified",
  "Rodičovský vztah": "Parent-child relationship",
  "Rodné příjmení": "Birth surname",
  "Rodné příjmení: ": "Birth surname: ",
  "Rodný list": "Birth certificate",
  "Rodokmen": "Family Tree",
  "Rodokmen byl vytvořen, ale import nebyl potvrzen: ": "The family tree was created, but the import could not be confirmed: ",
  "Rodokmen nelze načíst.": "Family Tree could not be loaded.",
  "Rodokmen nemá stabilní ID.": "Family tree has no stable ID.",
  "Rodokmen používá soukromá data uložená v databázi Nextcloudu.": "Family Tree stores private data in the Nextcloud database.",
  "Rodokmen se nepodařilo vytvořit: ": "Could not create family tree: ",
  "Rodokmen zatím není sdílen.": "This family tree is not shared yet.",
  "Rodokmen zůstane beze změny.": "The family tree will remain unchanged.",
  "Rodokmen: %s": "Family tree: %s",
  "Rodokmeny": "Trees",
  "rodokmenů": "family trees",
  "Rozbalený archiv je příliš velký.": "Unpacked archive is too large.",
  "Rozbalený obsah je příliš velký.": "Uncompressed content is too large.",
  "Rozdíly podle typu záznamu": "Differences by record type",
  "Rozmístění se nepodařilo obnovit: ": "Could not restore card positions: ",
  "Rozsah zálohy": "Backup scope",
  "Rozsah úplné zálohy": "Full backup scope",
  "Rozvod": "Divorce",
  "Ruční posuny všech karet budou odstraněny.": "Manual card positions will be removed.",
  "Ruční posuny všech karet budou odstraněny. Rozmístění můžete vrátit přes Ctrl+Z.": "Manual card positions will be removed. Press Ctrl+Z to undo.",
  "Ručně upravené zobrazení {item} zůstalo zachováno; výzkumný záznam je aktualizován.": "Manually adjusted {item} was preserved; its research record was updated.",
  "S – prameny a knihy": "S – archival books and sources",
  "Samostatná větev": "Separate branch",
  "Samostatné tvrzení o údaji osoby, vztahu nebo události; různé varianty zůstávají vedle sebe": "Individual claim about a person, relationship or event; variants remain separate",
  "Schváleno": "Approved",
  "Schválení vyžaduje navázaný ověřený důkaz.": "Approval requires linked verified evidence.",
  "Schválit (vyžaduje ověřený důkaz)": "Approve (verified evidence required)",
  "Sdílení": "Shares",
  [
    "Sdílení je v archivu uložené vždy. Bez zaškrtnutí se při obnově neaktivuje. Z důvodu " +
    "ochrany dat nejsou do zálohy stahovány soubory z externích URL."
  ]: (
    "Share records are always included in the archive. They are not reactivated unless you opt " +
    "in. External URLs are not fetched into the backup."
  ),
  "Sdílení rodokmenu": "Family tree sharing",
  "sdílení:": "shares:",
  "Sdílený uživatel nebo skupina již neexistuje: ": "Shared user or group no longer exists: ",
  "Server nemá rozšíření PHP ZIP.": "PHP ZIP extension is missing on the server.",
  "Server nevrátil archiv ZIP.": "The server did not return a ZIP archive.",
  "Server nevrátil platný archiv FamilyTree.": "The server did not return a valid FamilyTree archive.",
  "Server nevrátil platný GEDCOM.": "The server did not return a valid GEDCOM file.",
  "Shared App Core je zastaralé": "Shared App Core is outdated",
  "Signatura": "Archive reference",
  "Skutečná velikost": "Actual size",
  "Smazat": "Delete",
  "Smazat celý rodokmen?": "Delete entire family tree?",
  "Smazat osobu?": "Delete person?",
  "Smazat rodokmen": "Delete family tree",
  "Smazat všechny moje rodokmeny": "Delete all my family trees",
  "Smazat všechny moje rodokmeny?": "Delete all my family trees?",
  "Smazání": "Deletion",
  "Snímek": "Image",
  "Soubor": "File",
  "Soubor chybí nebo je příliš velký: ": "File is missing or too large: ",
  "Soubor GEDCOM byl připraven ke stažení.": "The GEDCOM file is ready for download.",
  "Soubor musí obsahovat nejvýše 1 MiB dat.": "File must be at most 1 MiB.",
  "Soubor nebyl zkontrolován nebo se od náhledu změnil.": "File was not validated or has changed since preview.",
  "Soubor nelze přečíst pro úplnou zálohu: ": "Cannot read file for complete backup: ",
  "Soubor nelze přečíst.": "File cannot be read.",
  "Soubor nelze přidat do ZIPu.": "Cannot add file to ZIP.",
  "Soubor neobsahuje platný JSON objekt.": "File is not a valid JSON object.",
  "Soubor překračuje limit 48 MiB: ": "File exceeds the 48 MiB limit: ",
  "Soubor se od náhledu změnil. Spusťte kontrolu znovu.": "File changed since preview. Run validation again.",
  "Soubor stejného jména už existuje s jiným obsahem.": "A file with the same name already exists with different contents.",
  "Soubor v archivu nelze přečíst.": "File in archive cannot be read.",
  "Soubor v Nextcloudu": "File in Nextcloud",
  "Soubor výzkumného deníku (JSON)": "Research journal file (JSON)",
  "soubor zatím chybí": "file not yet available",
  "Soubor zálohy": "Backup file",
  "Soubor zálohy byl během obnovy poškozen.": "The backup file was damaged during restore.",
  "Sourozenci": "Siblings",
  "Součet příloh překračuje limit úplné zálohy.": "Total attachments exceed the complete backup limit.",
  "Společná událost {item} má další zobrazení u druhé osoby; ověřte je ve výzkumných údajích.": "Shared event {item} also appears for another person; review it in the research records.",
  "Společná větev dětí a rodičů": "Shared child-parent branch",
  "Společní rodiče": "Shared parents",
  "Spouštím aplikaci…": "Starting app…",
  "Srovnat": "Arrange",
  "standardní tvrzení": "standard claims",
  "standardních tvrzení": "of standard claims",
  "Statistiky": "Statistics",
  "Statistiky rodokmenu": "Tree statistics",
  "Statistiky všech mých rodokmenů": "Statistics for all my trees",
  "Stav": "Status",
  "Stav / ověření": "Status / verification",
  "Stav ověření": "Verification status",
  "Stav: import dokončen": "Status: import complete",
  "Strom nyní obsahuje:": "The tree now contains:",
  "Strom se nepodařilo uspořádat: ": "Could not arrange the tree: ",
  "Stromů:": "Trees:",
  "Stáhne osoby a vztahy ve formátu GEDCOM UTF-8.": "Download people and relationships as GEDCOM UTF-8.",
  "Stáhnout .ged": "Download .ged",
  "Stáhnout Shared App Core": "Download Shared App Core",
  "Stáhnout soubor": "Download file",
  [
    "Stáhněte aktuálně zobrazený rodokmen jako GEDCOM 7 (.ged, UTF-8). Export zahrnuje osoby, " +
    "rodičovské a partnerské vazby, základní události a textové poznámky."
  ]: (
    "Download the currently displayed family tree as GEDCOM 7 (.ged, UTF-8). The export " +
    "includes people, parent and partner links, basic events, and text notes."
  ),
  "Svatba": "Marriage",
  "Svazek": "Union",
  "Symbolické odkazy v archivu nejsou povolené.": "Symbolic links in archives are not allowed.",
  "Symbolické odkazy v záloze nejsou povolené.": "Symbolic links are not allowed in backups.",
  "Sčítání lidu": "Census",
  "Tato osoba je rodičem vybrané osoby": "This person is the selected person’s parent",
  [
    "Tato osoba má více než dva rodičovské záznamy. Další vazby zůstanou ve výzkumné historii, " +
    "ale ruční uložení rodičů je odebere ze stromu."
  ]: (
    "This person has more than two parent records. Additional links stay in research history, " +
    "but saving parents removes them from the graph."
  ),
  "Tento vztah už existuje.": "This relationship already exists.",
  "Tento ZIP obsahuje GEDCOM (GEDZIP), nikoli úplnou zálohu FamilyTree. Zvolte Import GEDCOM 7 / GEDZIP.": "This ZIP contains GEDCOM (GEDZIP), not a complete FamilyTree backup. Choose Import GEDCOM 7 / GEDZIP.",
  "Test notification": "Test notification",
  "Toto je GEDCOM/GEDZIP, nikoli úplná záloha FamilyTree. Vraťte se a vyberte import GEDCOM 7 / GEDZIP.": "This is GEDCOM/GEDZIP, not a complete FamilyTree backup. Go back and choose GEDCOM 7 / GEDZIP import.",
  "Tvrzení": "Assertions",
  "tvrzení": "assertions",
  "Typ": "Type",
  "Typ akce": "Action type",
  "Typ záznamu": "Record type",
  "Táhněte jednu z označených karet pro společný posun.": "Drag one selected card to move the group.",
  "uchováno v původním archivu": "preserved in the original archive",
  "Událost": "Event",
  "Událost odkazuje na neznámou osobu.": "Event references an unknown person.",
  "Události": "Events",
  "události": "events",
  "Události a jejich původ": "Events and provenance",
  "Ukládá se odkaz na existující soubor. Smazání dokumentu z rodokmenu původní soubor nesmaže.": "A link to the existing file is saved. Removing this document does not delete the original file.",
  "Ukládám rodokmen…": "Saving family tree…",
  "Ukládám zkontrolované výzkumné záznamy…": "Importing reviewed research entries…",
  "Ukládám…": "Saving…",
  "Uložení nahradí dosavadní rodičovské vazby této osoby. Jiných vztahů se nedotkne.": "Saving replaces this person’s existing parent links; other relationships stay unchanged.",
  "uložených popisů pramenů": "saved source descriptions",
  "Uložit": "Save",
  "Uložit dokument": "Save document",
  "Uložit návrh (bez změny rodokmenu)": "Save proposal (do not change the tree)",
  "Uložit rodiče": "Save parents",
  "update": "Updated",
  "Upozornění": "Warnings",
  "Upravit": "Edit",
  "Upravit dokument": "Edit document",
  "Upravit jméno a údaje": "Edit name and details",
  "Upravit osobu": "Edit person",
  "Upravit rodokmen": "Edit family tree",
  "Upravit stav / další krok": "Edit status / next step",
  "Upravit výzkumný úkol": "Edit research task",
  "URL fotografie": "Photo URL",
  "Uspořádat": "Organize",
  "Uspořádat strom": "Arrange tree",
  "Uspořádat strom?": "Arrange the tree?",
  "V archivu zachováno z předchozí verze:": "Retained from the previous version in the archive:",
  "V GEDZIP chybí gedcom.ged v kořeni.": "GEDZIP is missing root-level gedcom.ged.",
  "Vadná položka archivu.": "Invalid archive entry.",
  "Vazba na důkaz": "Linked evidence",
  "Vazby dokumentů": "Document links",
  "Vazby poznámek": "Note links",
  "vazby poznámek": "note links",
  "Ve stromu se zobrazí dvě nejlépe doložené, další varianty zůstanou ve výzkumných záznamech.": "The two best-supported links appear in the tree; other alternatives remain in research records.",
  "Ve stromu se zobrazí dvě nejlépe doložené, ostatní zůstanou ve výzkumných záznamech.": "The two best supported links appear in the tree; other variants remain in the research records.",
  "Volba ovlivní značky u osob ve stromu v tomto prohlížeči.": "This setting controls verification markers on people in the tree in this browser.",
  "Vrácení vytvoří nový auditní záznam a nesmaže původní historii.": "Reverting creates a new audit entry without deleting the original history.",
  "Vrácení změny": "Reverted change",
  "Vrátit": "Revert",
  "Vrátit lze pouze aktualizaci údajů osoby.": "Only updates to person details can be reverted.",
  "Vrátit rozmístění (Ctrl+Z)": "Undo layout (Ctrl+Z)",
  "Vrátit tuto změnu": "Revert this change",
  "Vrátit změnu osoby?": "Revert person change?",
  "Vyberte .ged, .gdz nebo .zip s gedcom.ged.": "Select a .ged, .gdz, or .zip archive containing gedcom.ged.",
  "Vyberte archiv ZIP.": "Select a ZIP archive.",
  "Vyberte dokument": "Select document",
  [
    "Vyberte formát exportu. Vlastní archiv je určený pro úplnou zálohu a pozdější obnovu v " +
    "FamilyTree. GEDCOM 7 slouží pro přenos do jiných genealogických aplikací."
  ]: (
    "Choose an export format. The native archive is for complete backup and restore in " +
    "FamilyTree; GEDCOM 7 is for exchange with other genealogy software."
  ),
  [
    "Vyberte formát exportu. Úplná záloha FamilyTree slouží pro pozdější obnovu všech vlastních " +
    "dat; GEDCOM 7 pro výměnu mezi genealogickými programy."
  ]: (
    "Choose an export format. A full FamilyTree backup allows you to restore all your own data " +
    "later; GEDCOM 7 exchanges data with other genealogy programs."
  ),
  [
    "Vyberte GEDCOM 7 (.ged, .gedcom) nebo GEDZIP (.gdz či .zip s gedcom.ged). Před importem " +
    "zobrazíme počty osob, vztahů a médií. Existující rodokmeny se samy nepřepisují."
  ]: (
    "Select GEDCOM 7 (.ged, .gedcom) or GEDZIP (.gdz or .zip containing gedcom.ged). A preview " +
    "shows people, relationships and media counts. Existing trees are not overwritten " +
    "automatically."
  ),
  "Vyberte GEDCOM soubor.": "Select a GEDCOM file.",
  "Vyberte jednoho nebo dva různé rodiče.": "Choose one or two different parents.",
  "Vyberte JSON nebo ZIP.": "Select a JSON or ZIP file.",
  "Vyberte partnera dané osoby.": "Choose this person’s partner.",
  [
    "Vyberte původní ZIP vytvořený aplikací FamilyTree. Všechny stromy, osoby a soubory se " +
    "obnoví pod novými ID. Existující data zůstanou beze změny."
  ]: (
    "Select the original FamilyTree ZIP. All trees, people and files are restored under new " +
    "IDs. Existing data remains unchanged."
  ),
  "Vyberte rodiče": "Choose a parent",
  "Vyberte rodokmen": "Select a family tree",
  "Vyberte soubor JSON.": "Select a JSON file.",
  [
    "Vyberte typ importu. Úplná záloha FamilyTree obnoví všechny uložené rodokmeny ze ZIPu jako " +
    "nové, bez přepsání současných údajů."
  ]: (
    "Choose an import type. A full FamilyTree backup restores all trees as new trees without " +
    "overwriting existing records."
  ),
  "Vyberte, co obsahuje importovaný soubor. Pouhá přípona ZIP neurčuje jeho formát.": "Select the type of imported file. A ZIP extension alone does not identify the format.",
  "vybraných osob": "selected people",
  "Vybrat osobu": "Select person",
  "Vybrat skupinu": "Select group",
  "Vybrat ze Souborů": "Choose from Files",
  "Vyplňte název nového rodokmenu.": "Enter a name for the new family tree.",
  "Vysoká": "High",
  "Vytvoření": "Creation",
  "Vytvořit": "Create",
  "Vytvořit nový rodokmen": "Create a new family tree",
  "Vyřídit návrh změny?": "Review proposed change?",
  "vzdálené odkazy:": "remote links:",
  "Vzdělání": "Education",
  "Vztah / událost; zachované původní ID importní sady": "Relationship / event; original dataset identifier preserved",
  "Vztah odkazuje na neznámou osobu.": "Relationship references an unknown person.",
  "Vztah se nepodařilo přidat: ": "Could not add relationship: ",
  "Vztahy": "Relationships",
  "vztahy": "relationships",
  "Vztahy a varianty": "Relationships and variants",
  "Více než dvě rodičovské vazby:": "More than two parent links:",
  "Výběr souboru není dostupný; vložte cestu ručně.": "File picker is unavailable; enter the path manually.",
  "Výchozí generace": "Root generation",
  "Výchozí osoba": "Root person",
  "Výchozí stav: vypnuto. Počty se zobrazí v nástrojové liště místo plochy rodokmenu.": "Off by default. Counts appear in the toolbar instead of on the family tree canvas.",
  "Výsledek": "Outcome",
  "Výsledek hledání": "Search outcome",
  "Výsledek importu": "Import result",
  "výzkum": "research",
  "Výzkumná tvrzení": "Research assertions",
  "Výzkumná varianta bez spojnice": "Research variant without a graph link",
  "Výzkumné médium chybí v záloze.": "Research media is missing from backup.",
  "Výzkumné záznamy": "Research records",
  "Výzkumné záznamy zůstanou zachované, ale další vazby ze stromu zmizí.": "Research records remain, but additional links disappear from the graph.",
  "Výzkumné údaje": "Research evidence",
  "Výzkumné úkoly": "Research tasks",
  "Výzkumné úkoly Q": "Research tasks Q",
  "výzkumný archiv": "research archive",
  "Výzkumný deník": "Research journal",
  "Výzkumný deník přesahuje 1 MiB.": "Research journal exceeds 1 MiB.",
  "Výzkumný import JSON / ZIP": "Research import JSON / ZIP",
  [
    "Výzkumný přenos, ne úplná záloha: nezahrnuje genealogická fakta, návrhy změn, audit ani " +
    "média. Dříve ručně ověřené nálezy je při importu do jiného stromu nutné znovu prověřit."
  ]: (
    "Research transfer, not a full backup: genealogical facts, change proposals, history and " +
    "media are not included. Previously verified findings must be reviewed again when imported " +
    "into another tree."
  ),
  "Výzkumný záznam má neplatnou projekci.": "Research record has invalid projection.",
  "Výzkumný záznam odkazuje na cizí úkol.": "Research record references a task in another tree.",
  "Výzkumný úkol, jeho stav, pokusy a další kroky": "Research task, status, attempts and next steps",
  "výzkumných variant vztahů": "research relationship variants",
  "Význam identifikátorů a jejich historie": "Meaning of identifiers and their history",
  [
    "Význam určuje typ záznamu v původní importní sadě, nikoliv pouze první písmeno. ID jsou " +
    "přiřazena k původu, například origin_key. SQL ID není přenosné genealogické ID."
  ]: (
    "Record type from the original import determines meaning, not just the first letter. IDs " +
    "are scoped to their origin_key. SQL IDs are not portable genealogy IDs."
  ),
  "větví": "branches",
  "všech záznamů:": "total records:",
  [
    "Všechny interní záznamy vlastních rodokmenů, výzkumné varianty, sdílení, lokální soubory a " +
    "jejich kontrolní součty."
  ]: (
    "All internal records of your family trees, research variants, sharing records, local files " +
    "and their checksums."
  ),
  "Všechny moje rodokmeny": "All my family trees",
  "Všechny moje rodokmeny (úplná databáze)": "All my family trees (complete database)",
  "Všechny osoby": "All persons",
  "Všechny stavy": "All statuses",
  "Všechny typy": "All types",
  "Všechny zobrazené rodičovské vazby jsou ověřené": "All displayed parent links are verified",
  "Zadejte jméno nebo příjmení.": "Enter a first or last name.",
  "Založte první rodokmen": "Create your first family tree",
  "Zamítnout": "Reject",
  "Zamítnuto": "Rejected",
  "Zaměstnání": "Employment",
  "Zapnuto: táhněte kartu jedním prstem. Prázdným plátnem posouváte strom.": "When enabled, drag a card with one finger. Drag empty canvas to pan the tree.",
  "Zapsat do deníku": "Save search log",
  "Zatím bez dokumentů.": "No documents yet.",
  "Zatím bez vztahů.": "No relationships yet.",
  "Zatím lze navrhovat změny údajů osoby.": "Only person-detail changes can be proposed at present.",
  "Zatím nejsou k dispozici podrobné údaje.": "No detailed statistics are available yet.",
  "Zatím zde nejsou žádné záznamy.": "No records yet.",
  "Zatím zde nejsou žádné úkoly.": "There are no tasks yet.",
  "Zavřít": "Close",
  "Zavřít nabídku": "Close menu",
  "Zaznamenat hledání": "Record search",
  [
    "Zde jsou původní skeny a fotografie uložené z importovaných archivů. Náhledy se načítají z " +
    "chráněného úložiště Nextcloudu. Externí odkazy nejsou stahovány automaticky."
  ]: (
    "Original scans and photos from imported archives. Thumbnails use protected Nextcloud " +
    "storage. Remote links are never fetched automatically."
  ),
  "Zdroj / odkaz": "Source / link",
  "Zdrojová sada": "Source collection",
  "Zdůvodnění": "Rationale",
  "ZIP nelze dokončit.": "Cannot finish ZIP.",
  "ZIP nelze přečíst.": "Cannot read ZIP.",
  "ZIP obsahuje nepopsané soubory.": "ZIP contains unlisted files.",
  "Zkontrolovat soubor": "Preview file",
  "Zkontrolovat zálohu": "Verify backup",
  "Zkusit znovu": "Try again",
  "Změna členů vztahu ": "Changing relationship members ",
  "Změněné záznamy přeskočené kvůli shodnému ID:": "Changed records skipped because of an existing ID:",
  "Změněné záznamy se stejným ID zůstaly v původní podobě; nový soubor je archivován.": "Changed records with an existing ID were kept as before; the new source file was archived.",
  "Změněné:": "Changed:",
  "Změněný záznam ": "Modified record ",
  "změněných záznamů se stejným ID se nepřepíše.": "changed records with existing IDs will not be overwritten.",
  [
    "Značka u jména hodnotí vazbu k rodičům: ★ ověřená, ◇ se zdrojem, ? neověřená, ! sporná, · " +
    "bez zadaných rodičů."
  ]: (
    "The badge by a name describes parent links: ★ verified, ◇ sourced, ? unverified, ! " +
    "disputed, · no parents entered."
  ),
  "Znovu aktivovat sdílení s existujícími uživateli a skupinami (volitelné)": "Reactivate shares to existing users and groups (optional)",
  "Zobrazeno": "Shown",
  "Zobrazeno ve stromu": "Shown in tree",
  "Zobrazení": "Appearance",
  "Zobrazení stromu": "Tree appearance",
  "zobrazených vztahů": "displayed relationships",
  "zobrazených vztahů.": "displayed relationships.",
  "zobrazených úkolů": "visible tasks",
  "Zobrazit celý strom": "Show entire tree",
  "Zobrazit přehled osob, vztahů a větví v horní liště": "Show people, relationships and branches summary in the top bar",
  "Zobrazit značky ověření u jmen": "Show parent-link verification badges by names",
  "Zpochybněná rodičovská vazba": "Challenged parent link",
  "zpochybněná vazba": "challenged link",
  "Zrušit": "Cancel",
  "Zrušit výběr": "Clear selection",
  "Záloha byla připravena ke stažení.": "Backup is ready to download.",
  "Záloha neobsahuje žádný rodokmen.": "Backup contains no family trees.",
  "Záloha obsahuje příliš mnoho záznamů.": "Backup contains too many records.",
  "Záloha ověřena.": "Backup verified.",
  "Záloha se od náhledu změnila. Zkontrolujte ji znovu.": "Backup has changed since preview. Verify it again.",
  [
    "Záloha se vytvoří beze změny databáze. Současný jednosouborový formát podporuje nejvýše 48 " +
    "MiB na přílohu, 256 MiB příloh celkem a 3 000 příloh. Externí webové odkazy zůstávají " +
    "odkazy."
  ]: (
    "The backup is created without modifying the database. The current single-file format " +
    "supports up to 48 MiB per attachment, 256 MiB of attachments in total and 3,000 " +
    "attachments. External website links are stored as references."
  ),
  "Záznam neobsahuje vratitelné údaje.": "Record has no reversible values.",
  "Záznam v2 nemá platné stabilní ID: ": "Record v2 has no valid stable ID: ",
  "Záznam {item} je uchován v původním souboru.": "Record {item} is retained in the original file.",
  "Záznamy hledání": "Search log records",
  "Záznamy nepřítomné v novém souboru zůstaly zachovány. Jejich odstranění vyžaduje ruční kontrolu.": "Records absent from the new file were preserved. Removing them requires manual review.",
  "Záznamy:": "Records:",
  "{name} vyžaduje Core {required} nebo novější. Nainstalováno je {installed}.": "{name} requires Core {required} or newer. Installed: {installed}.",
  "Údaj": "Field",
  "Údaje jsou přečtené, ale úkol nebyl dokončen.": "Records were read, but the task was not completed.",
  "Úkol": "Task",
  "Úkol není v tomto stromu.": "Task is not in this family tree.",
  "Úkol nepatří do rodokmenu.": "Task does not belong to this family tree.",
  "Úkoly": "Tasks",
  "úkoly": "tasks",
  "úkolů": "of tasks",
  "Úmrtní list": "Death certificate",
  "Úmrtí": "Death",
  "Úplnou zálohu konkrétního rodokmenu může vytvořit pouze vlastník.": "Only the owner can create a complete backup of a particular family tree.",
  "Úplná záloha FamilyTree (.zip)": "Complete FamilyTree backup (.zip)",
  "Úplná záloha FamilyTree (ZIP)": "Full FamilyTree backup (ZIP)",
  "Úprava": "Update",
  "Čeká na ověření": "Awaiting verification",
  "Čeká na schválení": "Pending review",
  "Čtení přílohy selhalo.": "Failed to read the attachment.",
  "Číslo snímku": "Image number",
  "Žena": "Woman",
  "Žijící osoba": "Living person",
  "Žádné odpovídající záznamy.": "No matching records.",
  "⬆ Import": "⬆ Import",
  "⬆ Import / obnova": "⬆ Import / Restore",
  "⬇ Export": "⬇ Export"
}/* LEGACY_KEYS_END */;
const oCzechCatalog=/* CS_CATALOG_START */{
  " Check the new tree before retrying; the app does not delete it automatically.": " Zkontrolujte vytvořený rodokmen před opakováním; aplikace nic automaticky nemaže.",
  " cannot be started": " nelze spustit",
  "A disputed parent link takes precedence. Otherwise a question mark takes precedence over a sourced mark. A star by a name requires all entered parent links to be verified; mixed evidence uses the neutral star.": "Sporná rodičovská vazba má přednost. Jinak má otazník přednost před kosočtvercem. Hvězdička u jména vyžaduje ověření všech evidovaných rodičovských vazeb; při různých druzích důkazů je neutrální.",
  "A document photograph belongs to another family tree.": "Fotografie dokumentu patří k jinému rodokmenu.",
  "A dot on a branch is an actual junction, not a verification mark.": "Tečka na větvi označuje skutečné spojení čar, nikoli ověření.",
  "A file with the same name already exists with different contents.": "Soubor stejného jména už existuje s jiným obsahem.",
  "A historical document must be approved by editing and saving it before export.": "Starší dokument je před exportem nutné schválit jeho úpravou a uložením.",
  "A link to the existing file is saved. Removing this document does not delete the original file.": "Ukládá se odkaz na existující soubor. Smazání dokumentu z rodokmenu původní soubor nesmaže.",
  "A name is required.": "Název je povinný.",
  "A new import requires an empty family tree. Select update by UID for this dataset.": "Nový import vyžaduje prázdný rodokmen. Pro tuto sadu zvolte aktualizaci podle UID.",
  "A new tree is created only after the file passes validation and you confirm the import. Updates match records by UID and do not automatically delete missing records.": "Nový rodokmen se vytvoří teprve po úspěšné kontrole souboru a po vašem potvrzení importu. Při aktualizaci se údaje porovnávají podle UID; nepřítomné záznamy se automaticky nemažou.",
  "A parent cannot be this person’s descendant.": "Rodič nemůže být potomkem této osoby.",
  "A person has more than two visible parents. GEDCOM export would lose links.": "Některá osoba má více než dva zobrazené rodiče. GEDCOM export by ztratil vazby.",
  "A source citation or attached document is required.": "Je vyžadována citace pramene nebo připojený dokument.",
  "A source citation or journal attachment is required.": "Je vyžadována citace pramene nebo příloha výzkumného deníku.",
  "A title and a file are required.": "Název a soubor jsou povinné.",
  "About": "O aplikaci",
  "Access and ownership": "Přístup a vlastnictví",
  "Access denied.": "Přístup byl odepřen.",
  "Access granted through": "Přístup udělen přes",
  "Action": "Akce",
  "Action type": "Typ akce",
  "Actual size": "Skutečná velikost",
  "Add": "Přidat",
  "Add another person first.": "Nejdříve přidejte další osobu.",
  "Add at least one known parent to this person before linking a sibling.": "Nejdříve této osobě přiřaďte alespoň jednoho známého rodiče.",
  "Add child": "Přidat dítě",
  "Add event": "Přidat událost",
  "Add evidence": "Přidat důkaz",
  "Add files": "Přidat soubory",
  "Add finding or evidence": "Přidat nález nebo důkaz",
  "Add person": "Přidat osobu",
  "Add relationship": "Přidat vztah",
  "Add selected user or group": "Přidat vybraného uživatele nebo skupinu",
  "Add sibling": "Přidat sourozence",
  "Add task": "Přidat úkol",
  "Added by": "Přidal(a)",
  "Additional note (optional)": "Doplňující poznámka (nepovinná)",
  "Administration": "Správa",
  "Administrator default": "Výchozí nastavení správce",
  "Administrator default saved.": "Výchozí nastavení správce bylo uloženo.",
  "All displayed parent links are verified": "Všechny zobrazené rodičovské vazby jsou ověřené",
  "All historical attachments are approved.": "Všechny starší přílohy jsou schválené.",
  "All internal records of your family trees, research variants, sharing records, local files and their checksums.": "Všechny interní záznamy vlastních rodokmenů, výzkumné varianty, sdílení, lokální soubory a jejich kontrolní součty.",
  "All my family trees": "Všechny moje rodokmeny",
  "All my family trees (complete database)": "Všechny moje rodokmeny (úplná databáze)",
  "All people, relationships, events, and document links will be removed.": "Budou odstraněny všechny osoby, vztahy, události a odkazy na dokumenty.",
  "All persons": "Všechny osoby",
  "All sectors, including unknown ancestors": "Všechny výseče včetně neznámých předků",
  "All statuses": "Všechny stavy",
  "All types": "Všechny typy",
  "Allow moving the legend anywhere in the workspace": "Povolit přesouvání legendy po celé pracovní oblasti",
  "Allow rearranging family trees": "Povolit přesouvání rodokmenů",
  "Already present": "Již existují",
  "Already recorded parents": "Již evidovaní rodiče",
  "An ordinary ZIP can be imported as GEDZIP if it contains GEDCOM 7 in a root-level gedcom.ged file. Arbitrary ZIP archives are not supported.": "Běžný ZIP lze otevřít jako GEDZIP, pokud obsahuje GEDCOM 7 v souboru gedcom.ged. Libovolné archivy ZIP podporované nejsou.",
  "Ancestor generations": "Počet generací předků",
  "Ancestor sectors": "Výseče předků",
  "Appearance": "Zobrazení",
  "Appearance as in the app": "Vzhled jako v aplikaci",
  "Application menu": "Nabídka aplikace",
  "Application settings": "Nastavení aplikace",
  "Approval requires linked verified evidence.": "Schválení vyžaduje navázaný ověřený důkaz.",
  "Approval will modify person data. Linked verified evidence is required.": "Potvrzením se změní údaje osoby. Ověřený důkaz je povinný.",
  "Approve (verified evidence required)": "Schválit (vyžaduje ověřený důkaz)",
  "Approve selected attachments": "Schválit vybrané přílohy",
  "Approved": "Schváleno",
  "Approved attachments": "Schválené přílohy",
  "Archive": "Archiv",
  "Archive P/F/Q": "Archiv P/F/Q",
  "Archive contains a duplicate path.": "Archiv obsahuje duplicitní cestu.",
  "Archive contains an unsafe path.": "Archiv obsahuje nebezpečnou cestu.",
  "Archive contains too many files.": "Archiv obsahuje příliš mnoho souborů.",
  "Archive contents exceed the size limit.": "Obsah archivu překračuje velikostní limit.",
  "Archive exceeds the size limit.": "Archiv překračuje velikostní limit.",
  "Archive finding": "Archivní nález",
  "Archive reference": "Signatura",
  "Archived person records": "Archivní údaje osoby",
  "Arrange": "Srovnat",
  "Arrange cards automatically": "Automaticky srovnat karty",
  "Arrange cards automatically?": "Automaticky srovnat karty?",
  "Arrange the tree?": "Uspořádat strom?",
  "Arrange tree": "Uspořádat strom",
  "Assertions": "Tvrzení",
  "At least one entered parent link is unverified": "Nejméně jedna evidovaná rodičovská vazba není ověřena",
  "Attach document": "Připojit dokument",
  "Attach documents in the person details, including certificates and photographs. Select an existing document during verification. The research journal stores searches, tasks, findings, proposals, attachments and change history. A finding or a witness does not automatically verify other relationships.": "V detailu osoby připojte dokumenty, například úřední doklady a fotografie. Při ověřování vyberte existující dokument. Výzkumný deník uchovává hledání, úkoly, nálezy, návrhy, přílohy a historii změn. Nález ani svědek automaticky neověří další vztahy.",
  "Attached images:": "Přiložené obrázky:",
  "Attachment checksum does not match.": "Kontrolní součet přílohy nesouhlasí.",
  "Attachment exceeds its declared size.": "Příloha překračuje deklarovanou velikost.",
  "Attachment exceeds the 48 MiB limit.": "Příloha překračuje limit 48 MiB.",
  "Attachment file is missing.": "Chybí soubor přílohy.",
  "Attachment is not associated with the exported family tree.": "Příloha nepatří k exportovanému rodokmenu.",
  "Attachment upload failed.": "Nahrávání přílohy se nezdařilo.",
  "Attachments": "Přílohy",
  "Automatically crop empty space": "Automaticky oříznout prázdné místo",
  "Available in your Nextcloud Files": "Dostupné ve vašich souborech Nextcloud",
  "Awaiting verification": "Čeká na ověření",
  "Backup contains no family trees.": "Záloha neobsahuje žádný rodokmen.",
  "Backup contains too many records.": "Záloha obsahuje příliš mnoho záznamů.",
  "Backup file": "Soubor zálohy",
  "Backup has changed since preview. Verify it again.": "Záloha se od náhledu změnila. Zkontrolujte ji znovu.",
  "Backup is ready to download.": "Záloha byla připravena ke stažení.",
  "Backup scope": "Rozsah zálohy",
  "Backup verified.": "Záloha ověřena.",
  "Baptism": "Křest",
  "Baptism certificate": "Křestní list",
  "Before a major import, export a native ZIP backup. Use GEDCOM to exchange genealogy, native ZIP to preserve the available stored files and application records, and journal import to add research material. Validate the import preview and prefer a new tree when testing. Updates by UID do not automatically delete missing records. The owner may need to approve older attachment links before a complete export. Grant read or edit access only to intended users or groups; a shared tree may contain sensitive information about living people. Do not publish private backups. Restore and check a backup before relying on it.": "Před velkým importem vytvořte nativní ZIP zálohu. GEDCOM slouží k výměně genealogie, nativní ZIP uchová dostupné uložené soubory a záznamy aplikace, import deníku doplňuje badatelské materiály. Zkontrolujte náhled importu a pro zkoušení použijte nový rodokmen. Aktualizace podle UID automaticky nemaže chybějící záznamy. Vlastník může potřebovat schválit starší odkazy na přílohy před úplným exportem. Oprávnění číst nebo upravovat udělujte pouze zamýšleným uživatelům či skupinám; sdílený strom může obsahovat citlivé údaje žijících osob. Nezveřejňujte soukromé zálohy. Zálohu obnovte a zkontrolujte, než se na ni spolehnete.",
  "Birth": "Narození",
  "Birth certificate": "Rodný list",
  "Birth certificate inspected": "Rodný list",
  "Birth surname": "Rodné příjmení",
  "Birth surname: ": "Rodné příjmení: ",
  "Black and white": "Černobíle",
  "Breakdown by type and status": "Podrobné rozdělení podle typů a stavů",
  "Building and checking relationships": "Vytváření a kontrola vztahů",
  "Burial": "Pohřeb",
  "C – citations": "C – citace",
  "Can edit": "Může upravovat",
  "Cancel": "Zrušit",
  "Candidate": "Kandidát",
  "Cannot add file to ZIP.": "Soubor nelze přidat do ZIPu.",
  "Cannot check historical attachments.": "Nepodařilo se zkontrolovat starší přílohy.",
  "Cannot create a temporary archive.": "Nelze vytvořit dočasný archiv.",
  "Cannot create portrait preview.": "Nelze vytvořit náhled portrétu.",
  "Cannot finish ZIP.": "ZIP nelze dokončit.",
  "Cannot open ZIP archive.": "Archiv ZIP nelze otevřít.",
  "Cannot open the image.": "Nelze otevřít obrázek.",
  "Cannot open the original image.": "Nelze otevřít originální obrázek.",
  "Cannot read ZIP.": "ZIP nelze přečíst.",
  "Cannot read file for complete backup: ": "Soubor nelze přečíst pro úplnou zálohu: ",
  "Cannot reopen the archive.": "Archiv nelze znovu otevřít.",
  "Cannot save attachment.": "Přílohu nelze uložit.",
  "Cannot verify the attachment.": "Přílohu nelze ověřit.",
  "Card positions have changed. Reload the tree.": "Polohy karet se mezitím změnily. Načtěte strom znovu.",
  "Cards were arranged automatically.": "Karty byly automaticky srovnány.",
  "Census": "Sčítání lidu",
  "Challenged parent link": "Zpochybněná rodičovská vazba",
  "Change history": "Historie změn",
  "Change proposals": "Návrhy změn",
  "Changed records skipped because of an existing ID:": "Změněné záznamy přeskočené kvůli shodnému ID:",
  "Changed records with an existing ID were kept as before; the new source file was archived.": "Změněné záznamy se stejným ID zůstaly v původní podobě; nový soubor je archivován.",
  "Changed:": "Změněné:",
  "Changing relationship members ": "Změna členů vztahu ",
  "Changing relationship members {id} requires manual review; no changes were imported.": "Změna členů vztahu {id} vyžaduje ruční kontrolu; žádné změny nebyly importovány.",
  "Chart size (percent of available area)": "Velikost rodokmenu (procenta dostupné plochy)",
  "Check older document links in family trees you own and explicitly approve only those that belong to the tree. Other private Nextcloud files must remain private.": "Zkontrolujte starší odkazy na dokumenty ve svých rodokmenech a výslovně schvalte jen ty, které do rodokmenu patří. Ostatní soukromé soubory Nextcloudu musí zůstat soukromé.",
  "Checking import…": "Kontroluji import…",
  "Checking research journal…": "Kontroluji výzkumný deník…",
  "Child": "Dítě",
  "Child:": "Dítě:",
  "Children": "Děti",
  "Choose a paper size and orientation in the print preview, enable or disable photos, verification marks, generation labels and legend as needed. Adjust margins and chart scale; optional cropping removes empty space without deleting people. Black and white activates the configured alternative line styles. Check the preview and use Print or save PDF. Choose the same paper in the browser print dialog and disable browser headers and footers. If the print window is blocked, allow pop-ups for your Nextcloud. Printing does not change tree data.": "V tiskovém náhledu vyberte papír a orientaci, podle potřeby vypněte či zapněte fotografie, značky ověření, popisky generací a legendu. Upravte okraje a měřítko; volitelný ořez odstraní prázdné místo bez smazání osob. Černobíle aktivuje nastavené alternativní styly čar. Zkontrolujte náhled a zvolte Tisk / uložit PDF. V tiskovém dialogu prohlížeče zvolte stejný papír a vypněte záhlaví a zápatí. Pokud je tiskové okno blokováno, povolte vyskakovací okna pro svůj Nextcloud. Tisk nemění data rodokmenu.",
  "Choose a parent": "Vyberte rodiče",
  "Choose a person in the tree or circle; the navigation closes and their profile opens. Use the side ear to return. The house icon restores the starting person.": "Vyberte osobu ve stromu nebo kruhu: navigace zmizí a otevře se profil. Ouškem se vrátíte k navigaci. Domeček obnoví výchozí osobu.",
  "Choose an existing person": "Vybrat existující osobu",
  "Choose an export format. A full FamilyTree backup allows you to restore all your own data later; GEDCOM 7 exchanges data with other genealogy programs.": "Vyberte formát exportu. Úplná záloha FamilyTree slouží pro pozdější obnovu všech vlastních dat; GEDCOM 7 pro výměnu mezi genealogickými programy.",
  "Choose an export format. The native archive is for complete backup and restore in FamilyTree; GEDCOM 7 is for exchange with other genealogy software.": "Vyberte formát exportu. Vlastní archiv je určený pro úplnou zálohu a pozdější obnovu v FamilyTree. GEDCOM 7 slouží pro přenos do jiných genealogických aplikací.",
  "Choose an import type. A full FamilyTree backup restores all trees as new trees without overwriting existing records.": "Vyberte typ importu. Úplná záloha FamilyTree obnoví všechny uložené rodokmeny ze ZIPu jako nové, bez přepsání současných údajů.",
  "Choose from Files": "Vybrat ze Souborů",
  "Choose one crossing mode in Application settings, Appearance, Relationship colors and line styles, then Save. Gaps and bridges distinguish internal perpendicular crossings when there is enough room. They do not resolve overlapping parallel lines. The selected style is used on screen and in the classic tree printout. A dot by a person's name has a different meaning: no parents are entered.": "Vyberte jeden režim v Nastavení aplikace → Zobrazení → Barvy a styly vazeb a uložte. Mezery a obloučky rozlišují vnitřní kolmá křížení, pokud je na značku dostatek místa. Neřeší souběžné překrytí čar. Vybraný styl se používá na obrazovce i při tisku klasického stromu. Tečka u jména osoby má jiný význam: nejsou evidováni rodiče.",
  "Choose one or two different parents.": "Vyberte jednoho nebo dva různé rodiče.",
  "Choose one shared parent for half-siblings, or both for full siblings. Existing parent links are never removed.": "Pro polorodé sourozence vyberte jednoho společného rodiče, pro plné oba. Dosavadní rodičovské vazby se nemažou.",
  "Choose photo (JPG, PNG, WebP)": "Vybrat fotografii (JPG, PNG, WebP)",
  "Choose this person’s partner.": "Vyberte partnera dané osoby.",
  "Circular ancestors": "Kruhový rodokmen",
  "Circular chart appearance": "Vzhled kruhového rodokmenu",
  "Citation / media: scan, document, photograph": "Citace / médium: sken, dokument, fotografie",
  "Citations": "Citace",
  "Classic crossings": "Klasické křížení",
  "Automatic layout": "Automatické rozložení",
  "Layout of the classic tree": "Rozložení klasického stromu",
  "Classic layout": "Klasické rozložení",
  "Couples centred over their children": "Páry vystředěné nad svými dětmi",
  "Couples centred: partners side by side, each couple centred over its children and families spaced apart. Saved card positions stay as offsets from the automatic layout.": "Vystředěné páry: partneři vedle sebe, každý pár vystředěný nad svými dětmi a rodiny od sebe odsazené. Uložené polohy karet zůstávají jako posun od automatického rozložení.",
  "Automatic layout sets how the classic tree arranges cards. Classic layout keeps the original arrangement. Couples centred over their children places partners side by side, centres each couple over its children and spaces families apart; very large trees take longer to compute. Cards you moved by hand keep their offset from the automatic position, so switching layouts can move them relative to their neighbours.": "Automatické rozložení určuje, jak klasický strom rozmístí karty. Klasické rozložení zachová původní uspořádání. Páry vystředěné nad svými dětmi umístí partnery vedle sebe, každý pár vystředí nad jeho dětmi a rodiny od sebe odsadí; u velmi velkých rodokmenů trvá výpočet déle. Ručně přesunuté karty si zachovají posun od automatické polohy, takže změna rozložení je může vůči sousedům posunout.",
  "Classic crossings: lines cross without an additional mark. A crossing alone does not establish a relationship.": "Klasické zobrazení: čáry se kříží bez další značky. Samotné křížení neznamená příbuzenský vztah.",
  "Classic tree": "Klasický rodokmen",
  "Clear selection": "Zrušit výběr",
  "Close": "Zavřít",
  "Close menu": "Zavřít nabídku",
  "Color": "Barevně",
  "Complete FamilyTree backup (.zip)": "Úplná záloha FamilyTree (.zip)",
  "Completed": "Hotovo",
  "Confidence (text assessment)": "Jistota (slovní hodnocení)",
  "Confirm ownership transfer before continuing.": "Před pokračováním potvrďte předání vlastnictví.",
  "Confirm the exact family tree name before transfer.": "Před předáním potvrďte přesný název rodokmenu.",
  "Conflicting relationships and claims:": "Konfliktní vazby a tvrzení:",
  "Conflicting variants are kept separately.": "Konfliktní varianty se neslučují.",
  "Conflicts – import blocked": "Konflikty – import zablokován",
  "Conflicts:": "Konflikty:",
  "Contents": "Obsah",
  "Continue": "Pokračovat",
  "Corrupted change proposal.": "Poškozený návrh změny.",
  "Corrupted database data.": "Poškozená databázová data.",
  "Corrupted evidence metadata.": "Poškozená metadata důkazu.",
  "Corrupted research JSON in backup.": "Poškozený výzkumný JSON v záloze.",
  "Corrupted research task references.": "Poškozené odkazy výzkumného úkolu.",
  "Could not add child: ": "Dítě se nepodařilo přidat: ",
  "Could not add relationship: ": "Vztah se nepodařilo přidat: ",
  "Could not add sibling: ": "Sourozence nelze přidat: ",
  "Could not arrange the tree: ": "Strom se nepodařilo uspořádat: ",
  "Could not create family tree: ": "Rodokmen se nepodařilo vytvořit: ",
  "Could not load family trees.": "Načtení rodokmenů selhalo.",
  "Could not restore card positions: ": "Rozmístění se nepodařilo obnovit: ",
  "Could not save About visibility.": "Viditelnost O aplikaci se nepodařilo uložit.",
  "Could not save family tree order: ": "Nelze uložit pořadí rodokmenů: ",
  "Could not save parents: ": "Rodiče se nepodařilo uložit: ",
  "Could not save person: ": "Osobu se nepodařilo uložit: ",
  "Could not save position: ": "Polohu se nepodařilo uložit: ",
  "Could not save view preference.": "Nepodařilo se uložit nastavení zobrazení.",
  "Count": "Počet",
  "Create": "Vytvořit",
  "Create a family tree in the left menu or import an existing one. Add a person, then open their details to add children, parents, siblings or a partnership. Siblings are represented by shared parents; at least one known shared parent is required.": "V levé nabídce vytvořte rodokmen nebo importujte existující. Přidejte osobu a v jejím detailu přidejte děti, rodiče, sourozence nebo partnerství. Sourozenci jsou reprezentováni společnými rodiči; je nutný alespoň jeden známý společný rodič.",
  "Create a new family tree": "Vytvořit nový rodokmen",
  "Create a new person": "Vytvořit novou osobu",
  "Create a partnership first.": "Nejdříve vytvořte partnerský vztah.",
  "Create an event, such as a marriage, first.": "Nejdříve vytvořte událost, například Svatba.",
  "Create person": "Vytvořit osobu",
  "Create your first family tree": "Založte první rodokmen",
  "Created": "create",
  "Creating a new family tree requires new mode.": "Nový rodokmen vyžaduje režim new.",
  "Creation": "Vytvoření",
  "Crop / rotate": "Oříznout / otočit",
  "Cropping keeps all visible people and connections. Paper size stays unchanged.": "Ořez zachová všechny zobrazené osoby a spoje. Formát papíru se nemění.",
  "Crossing and junction style": "Styl křížení a spojování",
  "Crossing bridges": "Přemostění obloučkem",
  "Crossing bridges: an arc passes over another independent line. It is not a connection.": "Přemostění obloučkem: oblouček překlene jinou nezávislou čáru. Nejde o spoj.",
  "Crossing gaps": "Přerušení při křížení",
  "Crossing gaps: a small gap distinguishes independent crossing lines; actual junctions remain connected.": "Přerušení čáry: malá mezera odlišuje nezávislé křížení; skutečné spoje zůstávají propojené.",
  "Crossings and junctions": "Křížení a spojování čar",
  "Current database record counts": "Aktuální počty databázových záznamů",
  "Current journal": "Aktuální deník",
  "Currently open family tree:": "Aktuálně otevřený rodokmen:",
  "Currently open tree: people, relationships, events and notes. This is not a complete backup.": "Aktuálně otevřený strom: osoby, vztahy, události a poznámky. Není to úplná záloha.",
  "Custom color gradient": "Vlastní barevný přechod",
  "Custom reason": "Vlastní odůvodnění",
  "Dash-dot line": "Čerchovaná čára",
  "Dash-dot-dot line": "Dvojitě čerchovaná čára",
  "Dashed line": "Čárkovaná čára",
  "Data validation:": "Kontrola dat:",
  "Database records, connections, research variants, sharing, and files accessible in Nextcloud Files. External URLs remain links.": "Databázové záznamy, vazby, výzkumné varianty, sdílení a soubory dostupné ve Files. Externí URL jsou uložené jako odkazy.",
  "Dataset identifier": "Označení sady",
  "Date": "Datum",
  "Date of birth": "Datum narození",
  "Date of death": "Datum úmrtí",
  "Death": "Úmrtí",
  "Death certificate": "Úmrtní list",
  "Default family tree for users": "Výchozí rodokmen pro uživatele",
  "Default navigation": "Výchozí navigace",
  "Delete": "Smazat",
  "Delete all my family trees": "Smazat všechny moje rodokmeny",
  "Delete all my family trees?": "Smazat všechny moje rodokmeny?",
  "Delete entire family tree?": "Smazat celý rodokmen?",
  "Delete family tree": "Smazat rodokmen",
  "Delete person?": "Smazat osobu?",
  "Deleted": "delete",
  "Deleting family trees…": "Mažu rodokmeny…",
  "Deletion": "Smazání",
  "Description": "Popis",
  "Destination directory conflicts with an existing file.": "Cílový adresář koliduje se souborem.",
  "Differences by record type": "Rozdíly podle typu záznamu",
  "Direct link": "Přímý odkaz",
  "Direct user share": "Přímé sdílení uživateli",
  "Disallowed file or path in the ZIP archive.": "Nepovolený soubor nebo cesta v ZIPu.",
  "Disallowed proposal field.": "Nepovolené pole návrhu.",
  "Display and navigation": "Zobrazení a navigace",
  "Divorce": "Rozvod",
  "Document": "Dokument",
  "Document date": "Datum dokumentu",
  "Document links": "Vazby dokumentů",
  "Document not found.": "Dokument nebyl nalezen.",
  "Document references an unknown person.": "Dokument odkazuje na neznámou osobu.",
  "Documents": "Dokumenty",
  "Dotted line": "Tečkovaná čára",
  "Double-click to open the research journal": "Dvojklikem otevřít výzkumný deník",
  "Download .ged": "Stáhnout .ged",
  "Download Shared App Core": "Stáhnout Shared App Core",
  "Download file": "Stáhnout soubor",
  "Download people and relationships as GEDCOM UTF-8.": "Stáhne osoby a vztahy ve formátu GEDCOM UTF-8.",
  "Download the currently displayed family tree as GEDCOM 7 (.ged, UTF-8). The export includes people, parent and partner links, basic events, and text notes.": "Stáhněte aktuálně zobrazený rodokmen jako GEDCOM 7 (.ged, UTF-8). Export zahrnuje osoby, rodičovské a partnerské vazby, základní události a textové poznámky.",
  "Drag one selected card to move the group.": "Táhněte jednu z označených karet pro společný posun.",
  "Drag to rearrange family trees": "Tažením změnit pořadí rodokmenů",
  "Drag to reposition": "Přetažením změnit polohu",
  "Drag to rotate": "Otáčet tažením",
  "Duplicate GEDCOM identifier ": "Duplicitní GEDCOM identifikátor ",
  "Duplicate or unsafe ZIP entry.": "Duplicitní nebo nebezpečná položka ZIPu.",
  "Duplicate research task.": "Duplicitní výzkumný úkol.",
  "Duplicate source_id in file: ": "Duplicitní source_id v souboru: ",
  "Duplicate stable ID across tables.": "Duplicitní stabilní ID napříč tabulkami.",
  "E – events": "E – události",
  "Each assertion remains separate, including conflicting variants.": "Každé tvrzení zůstává samostatně, včetně rozdílných variant.",
  "Each claim is preserved separately, including conflicting variants. Search for P, F, Q and other IDs in the Research Journal.": "Každé tvrzení zůstává samostatně, včetně rozdílných variant. Kódy P, F, Q a další lze vyhledávat ve Výzkumném deníku.",
  "Each database row is counted exactly once. Each tree is counted as one record. The breakdown below does not add to the total. History includes all stored records, not just the latest 500 shown.": "Každý databázový záznam je v součtu právě jednou. Počet rodokmenů se počítá jako jedna položka na strom. Podrobné rozdělení níže se již nepřičítá. Historie zahrnuje všechny uložené záznamy, nejen posledních 500 zobrazených.",
  "Each star beside a line marks one verified relationship.": "Každá hvězdička u čáry označuje jednu ověřenou vazbu.",
  "Each star beside a line marks one verified relationship. Two stars above a child mean two verified parent links; a star on a partnership line verifies only that partnership.": "Každá hvězdička u čáry označuje jednu ověřenou vazbu. Dvě hvězdičky nad dítětem znamenají dvě ověřené rodičovské vazby; hvězdička u partnerské čáry ověřuje pouze partnerství.",
  "Edit": "Upravit",
  "Edit document": "Upravit dokument",
  "Edit family tree": "Upravit rodokmen",
  "Edit name and details": "Upravit jméno a údaje",
  "Edit person": "Upravit osobu",
  "Edit research task": "Upravit výzkumný úkol",
  "Edit status / next step": "Upravit stav / další krok",
  "Editor": "Editor",
  "Education": "Vzdělání",
  "Employment": "Zaměstnání",
  "Empty GEDCOM header.": "Prázdný začátek GEDCOM.",
  "Empty search description.": "Prázdný popis hledání.",
  "Empty task title.": "Prázdný název úkolu.",
  "Enter a first or last name.": "Zadejte jméno nebo příjmení.",
  "Enter a name for the new family tree.": "Vyplňte název nového rodokmenu.",
  "Enter an angle from 0 to 360.": "Zadejte úhel od 0 do 360.",
  "Entire tree": "Celý strom",
  "Event": "Událost",
  "Event date or place is too long.": "Příliš dlouhé datum nebo místo události.",
  "Event references an unknown person.": "Událost odkazuje na neznámou osobu.",
  "Events": "Události",
  "Events and provenance": "Události a jejich původ",
  "Evidence": "Důkazy",
  "Evidence document": "Doklad k ověření",
  "Evidence does not belong to this family tree.": "Důkaz nepatří do rodokmenu.",
  "Evidence references a missing task.": "Důkaz odkazuje na chybějící úkol.",
  "Example: a birth certificate names a child's parents. Attach it once to the child, then open each parent link separately and choose the certificate. If you have recorded a source but not examined it, keep Sourced link. If you have checked it, choose Verified, the correct basis, tick the confirmation and save. For a marriage certificate verify the partnership independently. For a witness choose the actual person who gave the testimony. If evidence conflicts, use the disputed status and record the reason; do not mark a claim verified just to obtain a star. The application records your assessment; it cannot establish the authenticity of a document or testimony by itself.": "Příklad: rodný list uvádí rodiče dítěte. Připojte jej jednou k dítěti, potom otevřete každou rodičovskou vazbu zvlášť a zvolte tento doklad. Pokud jste zdroj pouze zapsali, ale neprověřili, ponechte Doloženo pramenem. Pokud jste jej zkontrolovali, vyberte Ověřeno, správný důvod, zaškrtněte potvrzení a uložte. Oddacím listem ověřte samostatně partnerství. U svědectví vyberte skutečnou osobu, která tvrzení poskytla. Pokud si důkazy odporují, nastavte zpochybněný stav a zaznamenejte důvod; neověřujte vazbu jen kvůli hvězdičce. Aplikace zaznamenává vaše posouzení; sama nedokáže prokázat pravost dokladu ani svědectví.",
  "Existing persons and events will not be overwritten. A repeat import skips existing journal records and files.": "Existující osoby a události se nepřepíšou. Opakovaný import přeskočí již uložené záznamy deníku a soubory.",
  "Existing records:": "Již existující záznamy:",
  "Explicit confirmation and a reason are required to verify a link.": "K ověření vazby je nutné výslovné potvrzení a odůvodnění.",
  "Export": "Export",
  "Export GEDCOM": "Export GEDCOM",
  "Export all my family trees": "Export všech mých rodokmenů",
  "Export family trees": "Export rodokmenu",
  "Export research journal (JSON)": "Exportovat výzkumný deník (JSON)",
  "Export this family tree": "Exportovat tento rodokmen",
  "External photo URL (optional)": "Externí URL fotografie (volitelné)",
  "F – individual claims": "F – jednotlivá tvrzení",
  "Failed to read the attachment.": "Čtení přílohy selhalo.",
  "Families": "Rodiny",
  "Family Tree": "Rodokmen",
  "Family Tree could not be loaded.": "Rodokmen nelze načíst.",
  "Family Tree stores private data in the Nextcloud database.": "Rodokmen používá soukromá data uložená v databázi Nextcloudu.",
  "Family navigation and person view": "Navigace rodokmenu a zobrazení osoby",
  "Family relationships": "Rodinné vazby",
  "Family testimony": "Rodinné svědectví",
  "Family tree has no stable ID.": "Rodokmen nemá stabilní ID.",
  "Family tree import, export and backup": "Přenos a záloha rodokmenů",
  "Family tree list": "Seznam rodokmenů",
  "Family tree name": "Název rodokmenu",
  "Family tree opened at startup": "Rodokmen při spuštění",
  "Family tree ownership transferred.": "Vlastnictví rodokmenu bylo předáno.",
  "Family tree sharing": "Sdílení rodokmenu",
  "Family tree tools": "Nástroje rodokmenu",
  "Family tree: %s": "Rodokmen: %s",
  "FamilyTree": "Rodokmen",
  "FamilyTree application root was not found.": "Kořen aplikace hc_familytree nebyl nalezen.",
  "Field": "Údaj",
  "File": "Soubor",
  "File cannot be read.": "Soubor nelze přečíst.",
  "File changed since preview. Run validation again.": "Soubor se od náhledu změnil. Spusťte kontrolu znovu.",
  "File exceeds the 48 MiB limit: ": "Soubor překračuje limit 48 MiB: ",
  "File in Nextcloud": "Soubor v Nextcloudu",
  "File in archive cannot be read.": "Soubor v archivu nelze přečíst.",
  "File is missing or too large: ": "Soubor chybí nebo je příliš velký: ",
  "File is not a valid JSON object.": "Soubor neobsahuje platný JSON objekt.",
  "File must be at most 1 MiB.": "Soubor musí obsahovat nejvýše 1 MiB dat.",
  "File picker is unavailable; enter the path manually.": "Výběr souboru není dostupný; vložte cestu ručně.",
  "File source": "Zdroj souboru",
  "File was not validated or has changed since preview.": "Soubor nebyl zkontrolován nebo se od náhledu změnil.",
  "Files are copied to private FamilyTree storage only after your explicit approval. Your original files remain unchanged.": "Soubory se zkopírují do soukromého úložiště FamilyTree až po vašem výslovném schválení. Originály se nezmění.",
  "Files are stored as attachments without changing research records.": "Soubory se uloží jako přílohy, aniž by se změnily výzkumné záznamy.",
  "Findings and evidence": "Nálezy a důkazy",
  "Findings imported": "Nálezy byly importovány",
  "First available family tree": "První dostupný rodokmen",
  "First generation color": "Barva první generace",
  "First name": "Jméno",
  "First parent": "První rodič",
  "For GEDCOM, first open an empty family tree where you can edit.": "Pro GEDCOM nejprve otevřete prázdný rodokmen s oprávněním upravovat.",
  "For best readability, choose pastel shades for custom colors.": "Pro lepší čitelnost zvolte u vlastních barev pastelové odstíny.",
  "For example P0027, F00274, Q0003, 12437…": "Například P0027, F00274, Q0003, 12437…",
  "For personal testimony, select Verified and the basis Testimony of a person in the family tree, then choose the witness. For example, a daughter can confirm her parents, or a brother can confirm shared parents. No document or citation is required; confirm and save. Personal knowledge of the family is another option. Testimony is not an official document.": "Pro osobní svědectví zvolte Ověřeno a důvod Osobní svědectví osoby z rodokmenu, poté vyberte svědka. Dcera může například potvrdit své rodiče, bratr společné rodiče. Dokument ani citace nejsou nutné; potvrďte a uložte. Další možností je osobní znalost rodiny. Svědectví není úřední doklad.",
  "Format:": "Formát:",
  "Found": "Nalezeno",
  "From": "Od",
  "Full FamilyTree backup (ZIP)": "Úplná záloha FamilyTree (ZIP)",
  "Full backup scope": "Rozsah úplné zálohy",
  "GEDCOM 7 (.ged)": "GEDCOM 7 (.ged)",
  "GEDCOM 7 (.ged, .gedcom) or GEDZIP (.gdz, .zip with gedcom.ged) is supported.": "Podporován je GEDCOM 7 (.ged, .gedcom) nebo GEDZIP (.gdz, .zip s gedcom.ged).",
  "GEDCOM 7 / GEDZIP (.ged, .gedcom, .gdz, .zip)": "GEDCOM 7 / GEDZIP (.ged, .gedcom, .gdz, .zip)",
  "GEDCOM 7 must use UTF-8 encoding.": "GEDCOM 7 musí mít kódování UTF-8.",
  "GEDCOM contains no people.": "GEDCOM neobsahuje žádnou osobu.",
  "GEDCOM exceeds the 5 MB limit.": "GEDCOM překračuje limit 5 MB.",
  "GEDCOM import / export": "GEDCOM import / export",
  "GEDCOM is not a complete backup. Research alternatives, citations, and Nextcloud Files attachments are not included. Export does not change the database.": "GEDCOM není úplná záloha. Výzkumné varianty, citace a přílohy ze Souborů Nextcloudu se nepřenášejí. Export databázi nemění.",
  "GEDCOM must begin with HEAD and end with TRLR.": "GEDCOM musí začínat HEAD a končit TRLR.",
  "GEDCOM must use UTF-8 and be smaller than 5 MB.": "GEDCOM musí být UTF-8 a menší než 5 MB.",
  "GEDZIP is missing root-level gedcom.ged.": "V GEDZIP chybí gedcom.ged v kořeni.",
  "Gender": "Pohlaví",
  "Generation": "Generace",
  "Generation colors": "Barvy generací",
  "Generations": "Generace",
  "Getting started and recording data": "První kroky a zaznamenávání údajů",
  "Group share": "Skupinové sdílení",
  "Help": "Nápověda",
  "High": "Vysoká",
  "Historical Q and current journal tasks are shown together. Original texts remain unchanged; matching tasks are linked for display only.": "Původní Q a aktuální deník se zobrazují společně. Původní text zůstává nezměněný; shodné úkoly jsou pouze propojené.",
  "Historical attachment review": "Kontrola starších příloh",
  "History chart series": "Řady grafu historie",
  "History record does not contain complete values.": "Historie nemá úplné hodnoty.",
  "Hold the right mouse button and scroll, or twist with two fingers to rotate.": "Podržte pravé tlačítko myši a otáčejte kolečkem, nebo otáčejte dvěma prsty.",
  "Home": "Domů",
  "Horizontal names": "Vodorovně",
  "Hover over a line to see the people and their relationship.": "Najetím na čáru zobrazíte konkrétní osoby a vztah.",
  "How the application evaluates records": "Jak aplikace vyhodnocuje záznamy",
  "Hypothesis": "Hypotéza",
  "I have checked the evidence and confirm this parent link.": "Zkontroloval/a jsem důkazy a potvrzuji tuto rodičovskou vazbu.",
  "I have checked the evidence and confirm this partnership.": "Zkontroloval/a jsem důkazy a potvrzuji toto partnerství.",
  "I have reviewed the plan and backed up this family tree.": "Zkontroloval jsem návrh a zálohoval rodokmen.",
  "Identifier on a nested GEDCOM line.": "Identifikátor na vnořeném řádku GEDCOM.",
  "Image": "Snímek",
  "Image dimensions are too large.": "Obrázek má příliš velké rozměry.",
  "Image is invalid or its checksum does not match: ": "Obrázek není platný nebo nesouhlasí kontrolní součet: ",
  "Image is missing.": "Obrázek chybí.",
  "Image number": "Číslo snímku",
  "Images and documents": "Obrázky a dokumenty",
  "Images in archive:": "Obrázky v archivu:",
  "Images saved:": "Nově uložené obrázky:",
  "Import": "Import",
  "Import / export": "Import / export",
  "Import GEDCOM": "Importovat GEDCOM",
  "Import GEDCOM 7 / GEDZIP": "Import GEDCOM 7 / GEDZIP",
  "Import adds people to the current family tree. Test on a separate empty tree first.": "Import přidá osoby do aktuálního rodokmenu. Před ostrým importem doporučujeme samostatný prázdný rodokmen.",
  "Import adds to the open tree. Reimporting the same collection and IDs does not duplicate data. A changed record with an existing ID is not overwritten.": "Import přidává údaje do právě otevřeného stromu. Stejná sada a ID se při opakování neduplikují. Odlišný obsah pod stejným ID se nepřepíše.",
  "Import approved findings": "Importovat schválené nálezy",
  "Import as a new family tree": "Importovat jako nový rodokmen",
  "Import contains no people.": "Import neobsahuje žádnou osobu.",
  "Import databases": "Import databází",
  "Import destination": "Cíl importu",
  "Import does not alter people, relationships, events or existing records. Imported evidence cannot be automatically marked as verified.": "Import nemění osoby, vztahy, události ani existující záznamy. Důkazy z importu nelze automaticky označit jako ověřené.",
  "Import failed.": "Import selhal.",
  "Import family tree / backup": "Import rodokmenu / zálohy",
  "Import family tree or backup": "Import rodokmenu nebo zálohy",
  "Import family trees": "Import rodokmenu",
  "Import files": "Importovat soubory",
  "Import files as attachments": "Importovat soubory jako přílohy",
  "Import findings into the existing family tree": "Importovat nálezy do existujícího rodokmenu",
  "Import findings into the existing family tree (.zip)": "Importovat nálezy do existujícího rodokmenu (.zip)",
  "Import genealogical records and attached images. Create a new family tree directly, or import into the currently open tree.": "Import genealogických údajů a přiložených obrázků. Můžete rovnou vytvořit nový rodokmen nebo importovat do otevřeného stromu.",
  "Import into an empty tree": "Importovat do prázdného stromu",
  "Import into the open family tree": "Importovat do otevřeného rodokmenu",
  "Import into the open family tree:": "Importovat do otevřeného rodokmenu:",
  "Import into this family tree": "Importovat do tohoto rodokmenu",
  "Import label may contain only letters, digits, _ and -.": "Označení importu smí obsahovat jen písmena, číslice, _ a -.",
  "Import now": "Importovat",
  "Import package": "Importní sada",
  "Import path is not a directory.": "Cesta k importu není složka.",
  "Import report": "Report importu",
  "Import research journal": "Import výzkumného deníku",
  "Import research journal (JSON)": "Importovat výzkumný deník (JSON)",
  "Import result": "Výsledek importu",
  "Import reviewed data": "Importovat zkontrolovaná data",
  "Import reviewed records": "Importovat zkontrolované záznamy",
  "Imported research records": "Importované výzkumné záznamy",
  "Importing approved findings…": "Importuji schválené nálezy…",
  "Importing reviewed research entries…": "Ukládám zkontrolované výzkumné záznamy…",
  "Imports only research tasks, searches, and candidate evidence. People, relationships, events, and existing assertions are not modified.": "Importuje pouze výzkumné úkoly, průběh hledání a kandidátní důkazy. Osoby, vztahy, události ani původní tvrzení nemění.",
  "In Application settings, Appearance, choose relationship colors, black-and-white line styles, crossing style and verification mark colors. Print reports in the tree menu opens a preview; choose paper A4–A0, orientation and color or black and white, then print or save as PDF. Black-and-white stars do not distinguish evidence types by color.": "V Nastavení aplikace → Zobrazení vyberte barvy vazeb, černobílé styly čar, styl křížení a barvy značek ověření. Tiskové sestavy v nabídce rodokmenu otevřou náhled; zvolte papír A4–A0, orientaci, barevný či černobílý tisk a tiskněte nebo uložte PDF. Černobílé hvězdičky nerozlišují druh důkazu barvou.",
  "In Application settings, Appearance, you can show or hide verification badges, enable counts in the toolbar, move the legend or reset its position. Set each relationship color and its alternative monochrome line style, choose a crossing mode, then Save. Verification colors have their own Save and Reset buttons. Choose classic or circular navigation, startup view, ear side and starting person. Circular appearance controls generations, unknown sectors, text orientation and the generation color gradient. Tree list and startup controls tree order, its lock and startup tree. Attachments offers the owner's review of older files; Mobile and touch controls card dragging. The About tab provides version information. The full-guide button can be disabled in Appearance; the global menu remains available.": "V Nastavení aplikace → Zobrazení můžete zobrazit či skrýt značky ověření, zapnout počty v liště, povolit přesun legendy nebo obnovit její polohu. Nastavte barvu každého typu vazby a alternativní černobílý styl, režim křížení a Uložit. Barvy značek ověření mají vlastní tlačítka Uložit a Obnovit. Zvolte klasickou nebo kruhovou navigaci, úvodní pohled, stranu ouška a výchozí osobu. Vzhled kruhu nastavuje generace, neznámé výseče, orientaci textu a barevný přechod generací. Seznam rodokmenů a spuštění ovládá pořadí, jeho zámek a úvodní strom. Přílohy nabízejí vlastníkovi revizi starších souborů; Mobilní a dotykové ovládání přesun karet. O aplikaci ukazuje verzi. V Zobrazení lze vypnout tlačítka celé příručky, globální nabídka zůstává.",
  "In person details use Add child, Set parents, Add sibling or Add relationship. Prefer an existing person when available. For siblings, select the actual shared parent or parents; one shared parent is enough, but does not prove that both parents are shared. Add partnerships separately: a marriage alone does not establish parenthood. Review both persons after saving. Removing a relationship is different from deleting a person; check the selected action before confirming. The graph derives its branches from recorded relationships, not from similar surnames or the visual proximity of cards.": "V detailu osoby použijte Přidat dítě, Nastavit rodiče, Přidat sourozence nebo Přidat vztah. Pokud už osoba existuje, vyberte ji místo vytvoření duplikátu. U sourozenců zvolte skutečně společné rodiče; stačí jeden, ale tím není prokázáno, že jsou společní oba. Partnerství přidávejte samostatně: samotný sňatek neprokazuje rodičovství. Po uložení zkontrolujte obě osoby. Odstranění vztahu není totéž jako smazání osoby; před potvrzením zkontrolujte vybranou akci. Graf odvozuje větve z evidovaných vztahů, nikoli z podobnosti příjmení nebo blízkosti karet.",
  "In progress": "Probíhá",
  "In the classic tree, drag a card to arrange it; drag empty space to pan and use the zoom buttons or wheel to change scale. Entire tree fits the chart into the workspace. On touch devices pinch to zoom; enable card movement in Mobile and touch only when you want to move cards. In the circle, choose two to six ancestor generations and rotate the chart; the central person is the starting point for the displayed ancestors. The house returns to the configured starting person. These visual operations do not change kinship.": "V klasickém stromu přetáhněte kartu pro její uspořádání; tažením prázdné plochy posouváte pohled a tlačítky nebo kolečkem měníte měřítko. Celý strom přizpůsobí graf pracovní ploše. Na dotykovém zařízení přibližujte dvěma prsty; přesouvání karet povolte v Mobilní a dotykové ovládání jen tehdy, chcete-li karty přemisťovat. V kruhu zvolte dvě až šest generací předků a natočte graf; středová osoba je výchozím bodem zobrazených předků. Domeček vrací na nastavenou výchozí osobu. Tyto operace nemění příbuzenství.",
  "In the person details under Relationships, click the status of the relevant parent, child or partnership. For a birth certificate, marriage certificate or register entry, select Verified, Primary source, the existing evidence document (or a citation), and the corresponding verification basis. Confirm that you checked the evidence and save. No duplicate upload is needed.": "V detailu osoby v části Vztahy klikněte na stav příslušného rodiče, dítěte nebo partnerství. U rodného listu, oddacího listu nebo matriky zvolte Ověřeno, Primární pramen, existující doklad k ověření (nebo citaci) a odpovídající důvod ověření. Potvrďte kontrolu důkazu a uložte. Soubor není nutné znovu nahrávat.",
  "Incomplete FamilyTree database tables in archive.": "Neúplné databázové tabulky FamilyTree v archivu.",
  "Incomplete backup.": "Neúplná záloha.",
  "Individual claim about a person, relationship or event; variants remain separate": "Samostatné tvrzení o údaji osoby, vztahu nebo události; různé varianty zůstávají vedle sebe",
  "Invalid GEDCOM 7.": "Neplatný GEDCOM 7.",
  "Invalid GEDCOM level or ending at line ": "Neplatná úroveň nebo konec GEDCOM na řádku ",
  "Invalid GEDCOM line ": "Neplatný řádek GEDCOM ",
  "Invalid ZIP entry.": "Neplatná položka ZIPu.",
  "Invalid archive URL.": "Neplatný archivní odkaz.",
  "Invalid archive entry.": "Vadná položka archivu.",
  "Invalid attachment approval.": "Neplatné potvrzení přílohy.",
  "Invalid attachment filename.": "Neplatný název souboru přílohy.",
  "Invalid attachment target.": "Neplatný cílový záznam přílohy.",
  "Invalid database value in ": "Neplatná databázová hodnota v ",
  "Invalid decision.": "Neplatné rozhodnutí.",
  "Invalid destination path.": "Neplatná cílová cesta.",
  "Invalid document URL.": "Neplatná adresa URL dokumentu.",
  "Invalid document data.": "Neplatné údaje dokumentu.",
  "Invalid document link.": "Neplatná vazba dokumentu.",
  "Invalid evidence status.": "Neplatný stav důkazu.",
  "Invalid family tree order.": "Neplatné pořadí rodokmenů.",
  "Invalid family tree.": "Neplatný rodokmen.",
  "Invalid generation count.": "Neplatný počet generací.",
  "Invalid image extension.": "Neplatná přípona obrázku.",
  "Invalid import mode.": "Neplatný režim importu.",
  "Invalid journal export.": "Neplatný export deníku.",
  "Invalid local media path: ": "Neplatná lokální cesta média: ",
  "Invalid media path.": "Neplatná cesta k médiu.",
  "Invalid or duplicate ID in ": "Neplatné nebo duplicitní ID v ",
  "Invalid or duplicate files in backup.": "Neplatné nebo duplicitní soubory v záloze.",
  "Invalid or duplicate identifier in table ": "Neplatný nebo duplicitní identifikátor v tabulce ",
  "Invalid or excessively long value: ": "Neplatná nebo příliš dlouhá hodnota: ",
  "Invalid or local photograph URL": "Neplatný nebo lokální odkaz na fotografii",
  "Invalid or reserved document path.": "Neplatná nebo vyhrazená cesta k dokumentu.",
  "Invalid ordering lock setting.": "Neplatné nastavení zámku pořadí.",
  "Invalid original family tree identifier.": "Neplatný identifikátor původního rodokmenu.",
  "Invalid parent.": "Neplatný rodič.",
  "Invalid person identifiers.": "Neplatné identifikátory osob.",
  "Invalid person position.": "Neplatná poloha osoby.",
  "Invalid person references in research task.": "Neplatné odkazy osob ve výzkumném úkolu.",
  "Invalid person selection.": "Neplatný výběr osob.",
  "Invalid person_refs.": "Neplatné person_refs.",
  "Invalid photo path.": "Neplatná cesta fotografie.",
  "Invalid portrait path.": "Neplatná cesta portrétu.",
  "Invalid priority.": "Neplatná priorita.",
  "Invalid proposal.": "Neplatný návrh.",
  "Invalid record count or structure: ": "Neplatný počet nebo struktura záznamů: ",
  "Invalid record in ": "Neplatný záznam v ",
  "Invalid reference to ": "Neplatný odkaz na ",
  "Invalid reference to person.": "Neplatný odkaz na osobu.",
  "Invalid relationship.": "Neplatný vztah.",
  "Invalid research journal format or version.": "Nesprávný formát nebo verze výzkumného deníku.",
  "Invalid rotation angle.": "Neplatný úhel natočení.",
  "Invalid search outcome.": "Neplatný výsledek hledání.",
  "Invalid sibling selection.": "Neplatný výběr sourozence.",
  "Invalid source URL.": "Neplatná URL zdroje.",
  "Invalid source dataset label.": "Neplatné označení zdrojové sady.",
  "Invalid startup family tree.": "Neplatný úvodní rodokmen.",
  "Invalid startup screen.": "Neplatná výchozí obrazovka.",
  "Invalid table: ": "Neplatná tabulka: ",
  "Invalid task status.": "Neplatný stav úkolu.",
  "Invalid user or group.": "Neplatný uživatel nebo skupina.",
  "Invalid value: ": "Neplatná hodnota: ",
  "Invalid verification data.": "Neplatné údaje ověření.",
  "Invalid view preference.": "Neplatné nastavení zobrazení.",
  "JSON keeps people, relationships, events, assertions, sources, citations, and media links. ZIP may also contain images in": "JSON zachová osoby, vztahy, události i všechna tvrzení, prameny, citace a odkazy na média. ZIP může navíc obsahovat obrázky ve složce",
  "Journal attachment": "Příloha výzkumného deníku",
  "Journal exceeds 1 MiB for JSON transfer; use a complete ZIP backup v2.": "Deník je pro JSON přenos větší než 1 MiB; použijte úplnou ZIP zálohu v2.",
  "Journal export exceeded the 1 MiB limit.": "Export deníku překročil limit 1 MiB.",
  "Junction dots": "Spojovací uzly (tečky)",
  "Junction dots: a filled dot marks an actual branch connection; independent crossings have no dot. This dot is not an evidence mark.": "Spojovací uzly: plná tečka označuje skutečné spojení větví; nezávislá křížení tečku nemají. Tato tečka není značkou ověření.",
  "LINEA connection": "Připojení LINEA",
  "Landscape": "Na šířku",
  "Last generation color": "Barva poslední generace",
  "Last import of set": "Poslední import sady",
  "Last name": "Příjmení",
  "Last reviewed by": "Naposledy posoudil/a",
  "Left": "Vlevo",
  "Legacy archive – read-only": "Původní archiv – pouze ke čtení",
  "Letter": "Dopis",
  "Line styles apply only to black and white printing.": "Styly čar se použijí pouze při černobílém tisku.",
  "Link the document to at least one person, event, or union.": "Připojte dokument alespoň k jedné osobě, události nebo svazku.",
  "Link to events": "Připojit k událostem",
  "Link to journal entry": "Přiřadit k záznamu deníku",
  "Link to people": "Připojit k osobám",
  "Link to relationships and unions": "Připojit ke vztahům a svazkům",
  "Linked evidence": "Vazba na důkaz",
  "Live view": "Živý přehled",
  "Living person": "Žijící osoba",
  "Load external photo preview": "Načíst náhled externí fotografie",
  "Loading family tree…": "Načítání rodokmenu…",
  "Local media file is missing: ": "Chybí místní soubor média: ",
  "Lock tree ordering": "Zamknout pořadí rodokmenů",
  "Low": "Nízká",
  "M – scans and photographs": "M – skeny a fotografie",
  "MIME type": "MIME typ",
  "Main portrait": "Hlavní portrét",
  "Man": "Muž",
  "Managed photographs may only be added through the photo gallery.": "Spravované fotografie lze přidávat pouze prostřednictvím galerie fotografií.",
  "Manual card positions will be removed.": "Ruční posuny všech karet budou odstraněny.",
  "Manual card positions will be removed. Press Ctrl+Z to undo.": "Ruční posuny všech karet budou odstraněny. Rozmístění můžete vrátit přes Ctrl+Z.",
  "Manual match": "Ruční přiřazení",
  "Manually adjusted {item} was preserved; its research record was updated.": "Ručně upravené zobrazení {item} zůstalo zachováno; výzkumný záznam je aktualizován.",
  "Map appearance": "Vzhled mapy",
  "Map services": "Mapové služby",
  "Marriage": "Svatba",
  "Marriage certificate": "Oddací list",
  "Marriage certificate inspected": "Oddací list",
  "Matches existing person": "Odpovídá existující osobě",
  "Maximum 48 MiB per file.": "Nejvýše 48 MiB na soubor.",
  "Meaning of identifiers and their history": "Význam identifikátorů a jejich historie",
  "Media": "Média",
  "Media cannot be saved safely: ": "Média nelze bezpečně uložit: ",
  "Media {name} ({type}) is recorded; previews are available only for images.": "Médium {name} ({type}) je evidováno; náhled je dostupný jen pro obrázky.",
  "Missing images": "Chybějící obrázky",
  "Missing images:": "Chybějící obrázky:",
  "Missing or invalid source_id in ": "Chybí nebo je neplatné source_id v ",
  "Missing or invalid table: ": "Chybí nebo je neplatná tabulka ",
  "Missing reciprocal FAMC link for ": "Chybí obousměrný odkaz FAMC u ",
  "Missing reciprocal FAMS link for ": "Chybí obousměrný odkaz FAMS u ",
  "Missing reference ": "Neexistující odkaz ",
  "Missing task for record ": "Neexistující úkol pro záznam ",
  "Mobile and touch": "Mobil a dotyk",
  "Mode for the open family tree": "Režim pro otevřený rodokmen",
  "Modified record ": "Změněný záznam ",
  "Modified record {type} cannot be synchronized safely without a UID.": "Změněný záznam {type} nelze bez UID bezpečně synchronizovat.",
  "More actions": "Další akce",
  "More than two parent links:": "Více než dvě rodičovské vazby:",
  "Move family tree": "Přesunout rodokmen",
  "Move legend": "Přesunout legendu",
  "Move the photo by dragging; adjust zoom and rotation. Original remains unchanged.": "Fotografii posouvejte tažením; upravte přiblížení a otočení. Originál zůstane nezměněný.",
  "My startup family tree": "Můj úvodní rodokmen",
  "Name": "Název",
  "Name label orientation": "Směr popisků osob",
  "Names follow each generation ring. The central person stays horizontal.": "Jména sledují oblouk své generace. Středová osoba zůstává vodorovná.",
  "Names following the arc": "Po oblouku",
  "Navigate ancestors of this person": "Zobrazit předky této osoby v kruhu",
  "Navigation": "Navigace",
  "Navigation ear side": "Strana navigačního ouška",
  "New": "Nové",
  "New entries imported: ": "Importováno nových záznamů: ",
  "New event": "Nová událost",
  "New family tree": "Nový rodokmen",
  "New family tree name": "Název nového rodokmenu",
  "New owner": "Nový vlastník",
  "New people:": "Nové osoby:",
  "New relationships:": "Nové vztahy:",
  "New research task": "Nový výzkumný úkol",
  "New:": "Nové:",
  "Next step": "Další krok",
  "Next verifiable step": "Další ověřitelný krok",
  "No assigned task": "Bez přiřazeného úkolu",
  "No attachments yet.": "Zatím žádné přílohy.",
  "No detailed statistics are available yet.": "Zatím nejsou k dispozici podrobné údaje.",
  "No documents yet.": "Zatím bez dokumentů.",
  "No evidence – draft only": "Bez důkazu – pouze koncept",
  "No local photos yet.": "Zatím žádné uložené fotografie.",
  "No matching chapters.": "Žádná odpovídající kapitola.",
  "No matching records.": "Žádné odpovídající záznamy.",
  "No notes": "Bez poznámek",
  "No parents are entered in this tree": "Rodiče nejsou ve stromu uvedeni",
  "No recent updates.": "Zatím žádné nedávné změny.",
  "No recently added events.": "Zatím žádné nové události.",
  "No records yet.": "Zatím zde nejsou žádné záznamy.",
  "No relationships yet.": "Zatím bez vztahů.",
  "No second parent": "Bez druhého rodiče",
  "No siblings recorded.": "Zatím nejsou zaznamenáni sourozenci.",
  "No valid FamilyTree archive was uploaded.": "Nebyl nahrán platný archiv FamilyTree.",
  "No valid photo was uploaded.": "Nebyla nahrána platná fotografie.",
  "Normal": "Normální",
  "Normalized:": "Normalizace:",
  "Not found": "Nenalezeno",
  "Note": "Poznámka",
  "Note links": "Vazby poznámek",
  "Note references": "Odkazy poznámek",
  "Note {item} has no recognizable Fxxxxx line; its entire text is preserved.": "Poznámka {item} nemá rozpoznatelný řádek Fxxxxx; celý text je zachován.",
  "Notes": "Poznámky",
  "Notes / other research data": "Poznámky / ostatní výzkumná data",
  "Notes and conflicts": "Poznámky a rozpory",
  "Occupation": "Povolání",
  "Off by default. Counts appear in the toolbar instead of on the family tree canvas.": "Výchozí stav: vypnuto. Počty se zobrazí v nástrojové liště místo plochy rodokmenu.",
  "One known shared parent does not establish whether the siblings are full or half siblings.": "Jeden známý společný rodič ještě neurčuje, zda jde o plnorodé nebo polorodé sourozence.",
  "One of the family trees could not be deleted.": "Nelze smazat jeden z rodokmenů.",
  "Only FamilySearch GEDCOM 7.0 is supported.": "Podporován je jen FamilySearch GEDCOM 7.0.",
  "Only approve files that genuinely belong to the selected family tree. Another editor might have entered an unrelated private file path.": "Schvalujte pouze soubory, které skutečně patří do vybraného rodokmenu. Jiný editor mohl dříve zadat cestu k nesouvisejícímu soukromému souboru.",
  "Only archives created by the complete FamilyTree backup export. Restoration creates separate trees with new IDs and overwrites nothing.": "Jen archiv vytvořený funkcí „Export úplné zálohy FamilyTree“. Obnova kopíruje původní stromy pod novými ID, nic nepřepisuje.",
  "Only parent links can be verified here.": "Zde lze ověřovat pouze rodičovské vazby.",
  "Only person-detail changes can be proposed at present.": "Zatím lze navrhovat změny údajů osoby.",
  "Only sectors with names": "Pouze výseče se jmény",
  "Only the open family tree": "Pouze otevřený rodokmen",
  "Only the owner can create a complete backup of a particular family tree.": "Úplnou zálohu konkrétního rodokmenu může vytvořit pouze vlastník.",
  "Only this photo and its edited preview will be removed.": "Odstraní se pouze tato fotografie a její upravený náhled.",
  "Only updates to person details can be reverted.": "Vrátit lze pouze aktualizaci údajů osoby.",
  "Open": "Otevřít",
  "Open Family Tree": "Otevřít Rodokmen",
  "Open all research records for this person in the journal": "Otevřít všechny výzkumné záznamy osoby v deníku",
  "Open application with": "Po spuštění zobrazit",
  "Open archival source": "Otevřít archivní pramen",
  "Open document": "Otevřít dokument",
  "Open family navigation": "Otevřít navigaci rodokmenu",
  "Open favorite family tree": "Otevřít oblíbený rodokmen",
  "Open in Nextcloud Files": "Otevřít v Souborech Nextcloud",
  "Open menu": "Otevřít nabídku",
  "Open original": "Otevřít originál",
  "Open person": "Otevřít osobu",
  "Open person details": "Otevřít detail osoby",
  "Open person photograph": "Otevřít fotografii osoby",
  "Open research records": "Otevřít výzkumné záznamy",
  "Open saved scan / photograph": "Otevřít uložený sken / fotografii",
  "Open source": "Otevřít zdroj",
  "Open source document": "Otevřít pramen",
  "Open the archived source file in Files": "Otevřít archivovaný originál v Souborech",
  "Open the family tree that you want to export to GEDCOM first.": "Nejdříve otevřete rodokmen, který chcete exportovat do GEDCOM.",
  "Open the full user guide in windows": "Otevírat celou uživatelskou příručku z oken",
  "Open the person details and Attach document. Select a file from your computer or Nextcloud, enter a clear title and type, and link it to the relevant person, event or relationship. Use the same stored document for multiple verifications instead of uploading duplicates. A portrait illustrates a person but is not accepted as a verification document. For a register citation, record the archive, register reference, image number or source link so another researcher can locate the record. Compare names, dates, places and the actual relationship before confirming it.": "Otevřete detail osoby a Připojit dokument. Vyberte soubor z počítače nebo Nextcloudu, zadejte srozumitelný název a typ a připojte jej k příslušné osobě, události nebo vztahu. Tentýž uložený dokument použijte při více ověřeních místo nahrávání kopií. Portrét osobu ilustruje, ale není dokladem pro ověření vztahu. U citace matriky zapište archiv, signaturu matriky, číslo snímku nebo odkaz, aby záznam mohl najít další badatel. Před potvrzením porovnejte jména, data, místa a skutečnou příbuzenskou vazbu.",
  "Open this person's tasks in journal": "Otevřít úkoly této osoby v deníku",
  "Open ↗": "Otevřít ↗",
  "Organize": "Uspořádat",
  "Original": "Originál",
  "Original GEDCOM/GEDZIP cannot be archived in Files. Import was not started.": "Původní GEDCOM/GEDZIP nelze archivovat do Souborů. Import se nespustil.",
  "Original P, F, Q, S and other IDs are read directly from saved research. Nothing is overwritten or duplicated.": "Původní P, F, Q, S a další identifikátory jsou převzaté přímo z uloženého výzkumu. Nic se nepřepisuje a nevytvářejí se duplicity.",
  "Original appearance": "Původní vzhled",
  "Original claim": "Původní tvrzení",
  "Original person no longer exists.": "Původní osoba již neexistuje.",
  "Original scans and photos from imported archives. Thumbnails use protected Nextcloud storage. Remote links are never fetched automatically.": "Zde jsou původní skeny a fotografie uložené z importovaných archivů. Náhledy se načítají z chráněného úložiště Nextcloudu. Externí odkazy nejsou stahovány automaticky.",
  "Original text": "Původní text",
  "Orphaned record: ": "Osiřelý záznam: ",
  "Other": "Jiná",
  "Other document": "Jiný dokument",
  "Other document inspected": "Jiný dokument",
  "Other documents": "Ostatní dokumenty",
  "Other event": "Jiná událost",
  "Other facts": "Další fakta",
  "Other new records:": "Ostatní nové záznamy:",
  "Other official document inspected": "Jiný úřední doklad",
  "Other people": "Ostatní osoby",
  "Outcome": "Výsledek",
  "Own family tree": "Vlastní rodokmen",
  "Owner": "Vlastník",
  "Owner (administrator)": "Vlastník (správce)",
  "Ownership transfer failed. No ownership change was saved.": "Předání vlastnictví se nezdařilo. Vlastník nebyl změněn.",
  "Ownership was not transferred: a linked file could not be preserved safely.": "Vlastnictví nebylo předáno: některou přílohu nelze bezpečně zachovat.",
  "P – people": "P – osoby",
  "PHP ZIP extension is missing on the server.": "Server nemá rozšíření PHP ZIP.",
  "Package does not contain the referenced file: ": "Balíček neobsahuje odkazovaný soubor: ",
  "Page layout": "Rozložení stránky",
  "Page margins (mm)": "Okraje stránky (mm)",
  "Page orientation": "Orientace stránky",
  "Paper size": "Formát papíru",
  "Parent": "Rodič",
  "Parent / child": "Rodič / dítě",
  "Parent and child": "Rodič a dítě",
  "Parent link": "Rodičovská vazba",
  "Parent link is disputed": "Rodičovská vazba sporná",
  "Parent link is unverified": "Rodičovská vazba neověřená",
  "Parent link verification": "Ověření rodičovské vazby",
  "Parent links have sources, but are not all verified": "Rodičovské vazby mají zdroj, ale nejsou všechny ověřené",
  "Parent of": "Rodič osoby",
  "Parent-child branch": "Rodičovská větev",
  "Parent-child relationship": "Rodičovský vztah",
  "Parent:": "Rodič:",
  "Parents": "Rodiče",
  "Partner / spouse": "Partner / manžel",
  "Partners": "Partneři",
  "Partnership": "Partnerství",
  "Partnership is disputed": "Partnerství je zpochybněno",
  "Partnership verification": "Ověření partnerství",
  "Pastel color gradient": "Pastelový barevný přechod",
  "Pending review": "Čeká na schválení",
  "People": "Osoby",
  "People and matching": "Osoby a přiřazení",
  "People imported: ": "Importováno osob: ",
  "People were saved, but no links are displayed. Check whether the GEDCOM has FAM families and review the research relationship variants.": "Osoby jsou uložené, ale mezi nimi nejsou zobrazené vazby. Zkontrolujte, zda GEDCOM obsahuje rodiny FAM, a podívejte se na výzkumné varianty vztahů.",
  "People, basic relationships, events, and notes. Research assertions, internal IDs, and attachments are not fully portable.": "Osoby, základní vztahy, události a poznámky. Výzkumná tvrzení, interní ID a přílohy nejsou plně přenositelné.",
  "Permission": "Oprávnění",
  "Person": "Osoba",
  "Person details": "Údaje osoby",
  "Person does not belong to this family tree.": "Osoba do tohoto rodokmenu nepatří.",
  "Person field is too long: ": "Příliš dlouhé pole osoby: ",
  "Person has changed since the proposal. Create a new proposal.": "Osoba se od návrhu změnila. Vytvořte nový návrh.",
  "Person no longer exists.": "Osoba již neexistuje.",
  "Person photographs and attached documents": "Fotografie osob a připojené dokumenty",
  "Person proposal": "Návrh na osobu",
  "Person values have changed; automatic reversal would be unsafe.": "Hodnoty osoby se od změny liší, automatické vrácení není bezpečné.",
  "Person view": "Profil osoby",
  "Person with no known connections": "Osoba bez známých vazeb",
  "Person – original portable family-tree identifier": "Osoba – přenosné ID původního rodokmenu",
  "Personal colors apply to the classic tree, legend and color printing.": "Osobní barvy platí pro klasický strom, legendu a barevný tisk.",
  "Personal knowledge and testimony of a selected person need no document or citation. Other sources require a citation or attached document.": "Osobní znalost a svědectví vybrané osoby nevyžadují dokument ani citaci. U ostatních pramenů je nutná citace nebo připojený dokument.",
  "Personal knowledge may be confirmed without an attachment or citation. Other sources require a citation or attached document.": "Osobní znalost lze potvrdit bez přílohy nebo citace. U ostatních pramenů je nutná citace nebo připojený dokument.",
  "Personal knowledge may be confirmed without an attachment or citation. Other sources require a citation or journal attachment.": "Osobní znalost lze potvrdit bez přílohy nebo citace. U ostatních pramenů je nutná citace nebo příloha deníku.",
  "Personal knowledge of the family": "Osobní znalost rodiny",
  "Photo URL": "URL fotografie",
  "Photo could not be removed.": "Fotografii se nepodařilo odstranit.",
  "Photo could not be stored.": "Fotografii se nepodařilo uložit.",
  "Photo file is missing or exceeds its size limit.": "Soubor fotografie chybí nebo překračuje limit velikosti.",
  "Photo file not found.": "Soubor fotografie nebyl nalezen.",
  "Photo not found or access denied.": "Fotografie nebyla nalezena nebo je přístup odepřen.",
  "Photo not found.": "Fotografie nebyla nalezena.",
  "Photo saved.": "Fotografie uložena.",
  "Photo storage path is not a folder.": "Cesta úložiště fotografie není složka.",
  "Photograph": "Fotografie",
  "Photograph preview": "Náhled fotografie",
  "Photos are stored privately in Nextcloud and included in the full FamilyTree ZIP backup.": "Fotografie jsou uložené soukromě v Nextcloudu a zahrnuté do úplné ZIP zálohy FamilyTree.",
  "Photos of this person": "Fotografie osoby",
  "Place": "Místo",
  "Place of birth": "Místo narození",
  "Place of death": "Místo úmrtí",
  "Places": "Místa",
  "Planned": "Plánováno",
  "Portrait could not be updated.": "Portrét se nepodařilo upravit.",
  "Portrait crop preview": "Náhled ořezu portrétu",
  "Portrait file does not exist.": "Soubor portrétu neexistuje.",
  "Portrait orientation": "Na výšku",
  "Postpone": "Odložit",
  "Postponed": "Odloženo",
  "Preparing export…": "Připravuji export…",
  "Preserving family tree attachments…": "Zajišťuji přílohy rodokmenu…",
  "Press Enter to apply angle": "Úhel potvrďte klávesou Enter",
  "Preview comes first. Re-importing the same source safely skips existing entries. Imported evidence cannot automatically become verified.": "Nejdříve zobrazíme náhled. Stejnou zdrojovou sadu lze bezpečně importovat opakovaně: již přítomné položky se přeskočí. Stav ověřeno nelze získat pouhým importem.",
  "Preview file": "Zkontrolovat soubor",
  "Preview findings": "Zkontrolovat nálezy",
  "Preview matched people, new relatives, events, evidence images and research journal; no duplicates or overwriting.": "Náhled spárovaných osob, nových příbuzných, událostí, snímků a deníku; bez duplicit a přepisování.",
  "Primary source": "Primární pramen",
  "Print / save PDF": "Tisk / uložit PDF",
  "Print colors": "Barevnost tisku",
  "Print family tree": "Tisk rodokmenu",
  "Print reports": "Tiskové sestavy",
  "Print style": "Styl tisku",
  "Priority": "Priorita",
  "Proposal has already been resolved.": "Návrh byl již vyřízen.",
  "Proposal references an unknown person.": "Návrh odkazuje na neznámou osobu.",
  "Proposal references evidence from another family tree.": "Návrh odkazuje na cizí důkaz.",
  "Proposals and conflicts": "Návrhy a rozpory",
  "Propose a person change": "Navrhnout změnu osoby",
  "Proposed value": "Navrhovaná hodnota",
  "Q – research tasks": "Q – výzkumné úkoly",
  "Q0002, marriage, register…": "Q0002, sňatek, matrika…",
  "R – relationships": "R – vztahy",
  "Rationale": "Zdůvodnění",
  "Reactivate shares to existing users and groups (optional)": "Znovu aktivovat sdílení s existujícími uživateli a skupinami (volitelné)",
  "Recently added events": "Nově přidané události",
  "Recently updated": "Naposledy upravené",
  "Recently updated people": "Naposledy upravené osoby",
  "Reciprocal INDI/FAM links do not match for ": "Nesouhlasí obousměrné vazby INDI/FAM u ",
  "Record has no reversible values.": "Záznam neobsahuje vratitelné údaje.",
  "Record search": "Zaznamenat hledání",
  "Record transcription": "Přepis zápisu",
  "Record type": "Typ záznamu",
  "Record type from the original import determines meaning, not just the first letter. IDs are scoped to their origin_key. SQL IDs are not portable genealogy IDs.": "Význam určuje typ záznamu v původní importní sadě, nikoliv pouze první písmeno. ID jsou přiřazena k původu, například origin_key. SQL ID není přenosné genealogické ID.",
  "Record v2 has no valid stable ID: ": "Záznam v2 nemá platné stabilní ID: ",
  "Record {item} is retained in the original file.": "Záznam {item} je uchován v původním souboru.",
  "Records absent from the new file were preserved. Removing them requires manual review.": "Záznamy nepřítomné v novém souboru zůstaly zachovány. Jejich odstranění vyžaduje ruční kontrolu.",
  "Records added:": "Přidáno záznamů:",
  "Records in category": "Počet záznamů v kategorii",
  "Records were read, but the task was not completed.": "Údaje jsou přečtené, ale úkol nebyl dokončen.",
  "Records:": "Záznamy:",
  "Redo layout (Ctrl+Y)": "Opakovat rozmístění (Ctrl+Y)",
  "Reference person:": "Výchozí osoba:",
  "Register entry inspected": "Záznam z matriky",
  "Register signature": "Signatura matriky",
  "Registers and photographs": "Matriky a fotografie",
  "Registry": "Matrika",
  "Reject": "Zamítnout",
  "Rejected": "Zamítnuto",
  "Related documents": "Dokumenty související s vazbou",
  "Relationship / event; original dataset identifier preserved": "Vztah / událost; zachované původní ID importní sady",
  "Relationship colors": "Barvy vazeb",
  "Relationship colors and line styles": "Barvy a styly vazeb",
  "Relationship date is too long.": "Příliš dlouhé datum vztahu.",
  "Relationship legend": "Legenda vazeb",
  "Relationship references an unknown person.": "Vztah odkazuje na neznámou osobu.",
  "Relationships": "Vztahy",
  "Relationships and variants": "Vztahy a varianty",
  "Relationships for review": "Vztahy ke kontrole",
  "Remove": "Odstranit",
  "Remove additional parent links?": "Odebrat další rodičovské vazby?",
  "Remove attachment from the journal?": "Odstranit přílohu z deníku?",
  "Remove document from the family tree?": "Odebrat dokument z rodokmenu?",
  "Remove photo?": "Odstranit fotografii?",
  "Required application or Shared App Core files could not be loaded.": "Požadované soubory aplikace nebo Shared App Core se nepodařilo načíst.",
  "Research assertions": "Výzkumná tvrzení",
  "Research attachment folder nesting is too deep.": "Příliš hluboká složka výzkumných příloh.",
  "Research claims": "Badatelská tvrzení",
  "Research claims F": "Badatelská tvrzení F",
  "Research evidence": "Výzkumné údaje",
  "Research findings ZIP": "ZIP s výzkumnými nálezy",
  "Research import JSON / ZIP": "Výzkumný import JSON / ZIP",
  "Research journal": "Výzkumný deník",
  "Research journal exceeds 1 MiB.": "Výzkumný deník přesahuje 1 MiB.",
  "Research journal file (JSON)": "Soubor výzkumného deníku (JSON)",
  "Research journal import ": "Import výzkumného deníku ",
  "Research media is missing from backup.": "Výzkumné médium chybí v záloze.",
  "Research record has invalid projection.": "Výzkumný záznam má neplatnou projekci.",
  "Research record references a task in another tree.": "Výzkumný záznam odkazuje na cizí úkol.",
  "Research records": "Výzkumné záznamy",
  "Research records remain, but additional links disappear from the graph.": "Výzkumné záznamy zůstanou zachované, ale další vazby ze stromu zmizí.",
  "Research task title is required.": "Název výzkumného úkolu je povinný.",
  "Research task, status, attempts and next steps": "Výzkumný úkol, jeho stav, pokusy a další kroky",
  "Research tasks": "Výzkumné úkoly",
  "Research tasks Q": "Výzkumné úkoly Q",
  "Research transfer, not a full backup: genealogical facts, change proposals, history and media are not included. Previously verified findings must be reviewed again when imported into another tree.": "Výzkumný přenos, ne úplná záloha: nezahrnuje genealogická fakta, návrhy změn, audit ani média. Dříve ručně ověřené nálezy je při importu do jiného stromu nutné znovu prověřit.",
  "Research variant without a graph link": "Výzkumná varianta bez spojnice",
  "Reset legend position": "Obnovit výchozí polohu legendy",
  "Reset to defaults": "Obnovit výchozí hodnoty",
  "Residence": "Bydliště",
  "Resize tree sidebar": "Změnit šířku seznamu rodokmenů",
  "Restoration": "Obnovení",
  "Restore FamilyTree backup": "Obnovit zálohu FamilyTree",
  "Restore a full FamilyTree backup (.zip)": "Obnovit úplnou zálohu FamilyTree (.zip)",
  "Restore as new family trees": "Obnovit jako nové rodokmeny",
  "Restore creates new trees without overwriting existing records.": "Obnova vytvoří nové rodokmeny, nic nepřepíše.",
  "Restore default colors": "Obnovit výchozí barvy",
  "Restore would overwrite an existing file: ": "Obnova by přepsala existující soubor: ",
  "Restored": "restore",
  "Restored family trees:": "Obnovených rodokmenů:",
  "Restored family trees: ": "Obnovených rodokmenů: ",
  "Restores internal records including research variants, references, documents, and stored media.": "Obnoví interní záznamy včetně výzkumných variant, propojení, dokumentů a uložených médií.",
  "Restoring creates new family trees. Existing data will not be overwritten. Sharing is re-enabled only when explicitly requested.": "Obnova vytvoří nové stromy. Stávající data se nepřepisují. Sdílení se zapne jen na výslovnou žádost.",
  "Restrict About to administrators": "Omezit O aplikaci na správce",
  "Retained from the previous version in the archive:": "V archivu zachováno z předchozí verze:",
  "Return to starting person": "Vrátit na výchozí osobu",
  "Revert": "Vrátit",
  "Revert person change?": "Vrátit změnu osoby?",
  "Revert this change": "Vrátit tuto změnu",
  "Reverted": "revert",
  "Reverted change": "Vrácení změny",
  "Reverting creates a new audit entry without deleting the original history.": "Vrácení vytvoří nový auditní záznam a nesmaže původní historii.",
  "Review historical attachments": "Zkontrolovat starší přílohy",
  "Review historical attachments before exporting the family tree.": "Před exportem rodokmenu zkontrolujte a schvalte starší přílohy.",
  "Review proposed change?": "Vyřídit návrh změny?",
  "Right": "Vpravo",
  "Right-click to adjust the selection; Shift-drag moves the group and opens space.": "Pravým tlačítkem upravíte výběr; Shift + tažení přesune skupinu a uvolní místo.",
  "Right-click to select a group; Shift-drag to move it": "Pravým tlačítkem označte skupinu; Shift + tažením ji přesunete",
  "Rights": "Práva",
  "Root generation": "Výchozí generace",
  "Root person": "Výchozí osoba",
  "Root person in backup does not exist.": "Kořenová osoba v záloze neexistuje.",
  "Rotate circular chart": "Otáčení kruhového rodokmenu",
  "Rotate left": "Otočit doleva",
  "Rotate left 15 degrees": "Otočit vlevo o 15°",
  "Rotate right": "Otočit doprava",
  "Rotate right 15 degrees": "Otočit vpravo o 15°",
  "Rotation angle": "Úhel natočení",
  "S – archival books and sources": "S – prameny a knihy",
  "Save": "Uložit",
  "Save crop": "Uložit ořez",
  "Save document": "Uložit dokument",
  "Save parents": "Uložit rodiče",
  "Save photo": "Uložit fotografii",
  "Save proposal (do not change the tree)": "Uložit návrh (bez změny rodokmenu)",
  "Save search log": "Zapsat do deníku",
  "Save the person first to add local photos.": "Pro přidání fotografií nejprve osobu uložte.",
  "Saved immediately. Applies only to this application.": "Ukládá se ihned. Platí pouze pro tuto aplikaci.",
  "Saved.": "Uloženo.",
  "Saved. Reload the page to refresh About.": "Uloženo. Obnovte stránku pro aktualizaci O aplikaci.",
  "Saving family tree…": "Ukládám rodokmen…",
  "Saving replaces this person’s existing parent links; other relationships stay unchanged.": "Uložení nahradí dosavadní rodičovské vazby této osoby. Jiných vztahů se nedotkne.",
  "Saving…": "Ukládám…",
  "Search ID, person, archive signature, book or text": "Hledat ID, jméno, signaturu, knihu nebo text",
  "Search attempts": "Pokusy",
  "Search description is required.": "Popis hledání je povinný.",
  "Search entries": "Hledat v záznamech",
  "Search for a person": "Hledat osobu",
  "Search for a user or group": "Hledat uživatele nebo skupinu",
  "Search for a user or group…": "Hledat uživatele nebo skupinu…",
  "Search for a user…": "Vyhledat uživatele…",
  "Search log": "Deník hledání",
  "Search log records": "Záznamy hledání",
  "Search outcome": "Výsledek hledání",
  "Search references a missing task.": "Hledání odkazuje na chybějící úkol.",
  "Search task or Q ID": "Hledat úkol nebo Q ID",
  "Search the guide": "Hledat v příručce",
  "Searches": "Hledání",
  "Second parent": "Druhý rodič",
  "Second parent / partner": "Druhý rodič / partner",
  "Secondary source": "Sekundární pramen",
  "Select GEDCOM 7 (.ged, .gedcom) or GEDZIP (.gdz or .zip containing gedcom.ged). A preview shows people, relationships and media counts. Existing trees are not overwritten automatically.": "Vyberte GEDCOM 7 (.ged, .gedcom) nebo GEDZIP (.gdz či .zip s gedcom.ged). Před importem zobrazíme počty osob, vztahů a médií. Existující rodokmeny se samy nepřepisují.",
  "Select a .ged, .gdz, or .zip archive containing gedcom.ged.": "Vyberte .ged, .gdz nebo .zip s gedcom.ged.",
  "Select a GEDCOM file.": "Vyberte GEDCOM soubor.",
  "Select a JSON file.": "Vyberte soubor JSON.",
  "Select a JSON or ZIP file.": "Vyberte JSON nebo ZIP.",
  "Select a ZIP archive.": "Vyberte archiv ZIP.",
  "Select a family tree": "Vyberte rodokmen",
  "Select a user or group first.": "Nejdříve vyberte uživatele nebo skupinu.",
  "Select a witness from this family tree.": "Vyberte svědka z tohoto rodokmenu.",
  "Select an active Nextcloud user.": "Vyberte aktivního uživatele Nextcloudu.",
  "Select an editable family tree.": "Vyber upravitelný rodokmen.",
  "Select an existing Nextcloud user.": "Vyberte existujícího uživatele Nextcloudu.",
  "Select at least one known shared parent. Leave the other unknown or add later. Existing parent links are never removed.": "Vyberte alespoň jednoho známého společného rodiče. Druhého ponechte neznámého nebo jej doplňte později. Dosavadní rodičovské vazby se nikdy nemažou.",
  "Select document": "Vyberte dokument",
  "Select files to approve first.": "Nejprve vyberte soubory ke schválení.",
  "Select files.": "Vyberte soubory.",
  "Select group": "Vybrat skupinu",
  "Select one or two shared parents.": "Vyberte jednoho nebo dva společné rodiče.",
  "Select person": "Vybrat osobu",
  "Select the classic tree or circular ancestors. Search for a person, zoom and pan the chart, or use Home to return to the starting person. On a phone, the left tab opens the tree list and the right tab opens the tools. Tap a person to navigate to their details.": "Zvolte klasický nebo kruhový rodokmen. Vyhledejte osobu, přibližujte a posouvejte graf nebo se domečkem vraťte na výchozí osobu. Na telefonu levé ouško otevře seznam rodokmenů a pravé nástroje. Klepnutím na osobu přejdete k jejím údajům.",
  "Select the original FamilyTree ZIP. All trees, people and files are restored under new IDs. Existing data remains unchanged.": "Vyberte původní ZIP vytvořený aplikací FamilyTree. Všechny stromy, osoby a soubory se obnoví pod novými ID. Existující data zůstanou beze změny.",
  "Select the type of imported file. A ZIP extension alone does not identify the format.": "Vyberte, co obsahuje importovaný soubor. Pouhá přípona ZIP neurčuje jeho formát.",
  "Selected parent is not a parent of the reference person.": "Vybraný rodič není rodičem výchozí osoby.",
  "Separate branch": "Samostatná větev",
  "Set as main": "Nastavit jako hlavní",
  "Set parents": "Nastavit rodiče",
  "Settings": "Nastavení",
  "Settings and information": "Nastavení a informace",
  "Settings tabs": "Karty nastavení",
  "Share records are always included in the archive. They are not reactivated unless you opt in. External URLs are not fetched into the backup.": "Sdílení je v archivu uložené vždy. Bez zaškrtnutí se při obnově neaktivuje. Z důvodu ochrany dat nejsou do zálohy stahovány soubory z externích URL.",
  "Shared App Core is outdated": "Shared App Core je zastaralé",
  "Shared child-parent branch": "Společná větev dětí a rodičů",
  "Shared event {item} also appears for another person; review it in the research records.": "Společná událost {item} má další zobrazení u druhé osoby; ověřte je ve výzkumných údajích.",
  "Shared family tree": "Sdílený rodokmen",
  "Shared parents": "Společní rodiče",
  "Shared user or group no longer exists: ": "Sdílený uživatel nebo skupina již neexistuje: ",
  "Shares": "Sdílení",
  "Show entire tree": "Zobrazit celý strom",
  "Show generation and branch labels": "Zobrazit označení generací a větví",
  "Show parent-link verification badges by names": "Zobrazit značky ověření u jmen",
  "Show people, relationships and branches summary in the top bar": "Zobrazit přehled osob, vztahů a větví v horní liště",
  "Show photos and avatars": "Zobrazit fotografie a avatary",
  "Show selected person": "Zobrazit vybranou osobu",
  "Show verification marks": "Zobrazit značky ověření",
  "Shown": "Zobrazeno",
  "Shown in tree": "Zobrazeno ve stromu",
  "Sibling of selected person": "Sourozenec vybrané osoby",
  "Sibling record": "Sourozenec",
  "Siblings": "Sourozenci",
  "Simple sum of rows across 13 tables. Subgroups are not counted again. The total is not the number of people.": "Prostý součet řádků 13 tabulek. Podskupiny se nepřičítají znovu. Součet není počet osob.",
  "Simplified print style": "Zjednodušený tiskový vzhled",
  "Solid line": "Plná čára",
  "Source / link": "Zdroj / odkaz",
  "Source URL": "Odkaz na zdroj",
  "Source collection": "Zdrojová sada",
  "Source or register with archive signature and metadata": "Pramen či matrika, signatura, archivační informace",
  "Source type": "Typ pramene",
  "Sourced link": "Doloženo pramenem",
  "Sourced means that a source is recorded for the relationship, but it has not been explicitly confirmed as verified. Verified means that the evidence has been assessed and the relationship confirmed. Attaching a document alone does not verify a relationship. A disputed relationship takes precedence over verification.": "Doloženo pramenem znamená, že je u vazby evidován zdroj, ale vazba nebyla výslovně potvrzena jako ověřená. Ověřeno znamená, že důkaz byl posouzen a vztah potvrzen. Samotné připojení dokumentu vztah neověří. Zpochybněná vazba má před ověřením přednost.",
  "Sources": "Prameny",
  "Sources and evidence": "Prameny a jistota",
  "Stable identifier is missing. Run the one-time migration first: ": "Chybí stabilní identifikátor. Nejprve spusťte jednorázovou migraci: ",
  "Start with yourself or another well-known person. In the tree list use New family tree, name it and add the first person. Record given name, surname and birth surname, known dates and places, and living status. Leave unknown facts empty instead of guessing. Add life events and notes in person details. Save each form; use search before creating another person to avoid duplicates. Add known parents first, then extend each branch generation by generation.": "Začněte sebou nebo jinou dobře známou osobou. V seznamu rodokmenů zvolte Nový rodokmen, pojmenujte jej a přidejte první osobu. Zapište jméno, příjmení a rodné příjmení, známá data a místa a stav žijící osoby. Neznámé údaje nechte prázdné, nevymýšlejte je. V detailu osoby přidávejte životní události a poznámky. Každý formulář uložte; před založením další osoby ji vyhledejte, abyste předešli duplicitám. Nejdříve přidejte známé rodiče a následně rozšiřujte jednotlivé větve po generacích.",
  "Starting app…": "Spouštím aplikaci…",
  "Starting person for this family tree": "Výchozí osoba tohoto rodokmenu",
  "Startup family tree saved.": "Úvodní rodokmen byl uložen.",
  "Statistics": "Statistiky",
  "Statistics for all my trees": "Statistiky všech mých rodokmenů",
  "Status": "Stav",
  "Status / verification": "Stav / ověření",
  "Status: import complete": "Stav: import dokončen",
  "Stop dragging to rotate": "Ukončit otáčení tažením",
  "Symbolic links are not allowed in backups.": "Symbolické odkazy v záloze nejsou povolené.",
  "Symbolic links in archives are not allowed.": "Symbolické odkazy v archivu nejsou povolené.",
  "Target person does not exist.": "Cílová osoba neexistuje.",
  "Task": "Úkol",
  "Task does not belong to this family tree.": "Úkol nepatří do rodokmenu.",
  "Task is not in this family tree.": "Úkol není v tomto stromu.",
  "Tasks": "Úkoly",
  "Test notification": "Testovací oznámení",
  "Testimony of a person in the family tree": "Osobní svědectví osoby z rodokmenu",
  "Text may be too small. Select a larger paper size.": "Písmo může být příliš malé. Vyberte větší formát papíru.",
  "The GEDCOM file is empty.": "GEDCOM je prázdný.",
  "The GEDCOM file is ready for download.": "Soubor GEDCOM byl připraven ke stažení.",
  "The app cannot continue because Shared App Core is missing, disabled, or incompatible.": "Aplikace nemůže pokračovat, protože Shared App Core není nainstalované, povolené nebo neodpovídá.",
  "The attachment changed during approval. Review it again.": "Příloha se během schvalování změnila. Zkontrolujte ji znovu.",
  "The attachment has changed or is no longer available. Review it again.": "Příloha se změnila nebo už není dostupná. Zkontrolujte ji znovu.",
  "The backup file was damaged during restore.": "Soubor zálohy byl během obnovy poškozen.",
  "The backup is created without modifying the database. The current single-file format supports up to 48 MiB per attachment, 256 MiB of attachments in total and 3,000 attachments. External website links are stored as references.": "Záloha se vytvoří beze změny databáze. Současný jednosouborový formát podporuje nejvýše 48 MiB na přílohu, 256 MiB příloh celkem a 3 000 příloh. Externí webové odkazy zůstávají odkazy.",
  "The badge by a name describes parent links: ★ verified, ◇ sourced, ? unverified, ! disputed, · no parents entered.": "Značka u jména hodnotí vazbu k rodičům: ★ ověřená, ◇ se zdrojem, ? neověřená, ! sporná, · bez zadaných rodičů.",
  "The cropped person portrait is missing from the backup.": "V záloze chybí upravený portrét osoby.",
  "The database part of the backup is corrupted.": "Poškozená databázová část zálohy.",
  "The database part of the backup is too large.": "Databázová část zálohy je příliš velká.",
  "The document file is missing from the backup: ": "Dokument nemá v záloze svůj soubor: ",
  "The entire current view is fitted onto one sheet.": "Celý aktuální pohled se přizpůsobí jednomu listu.",
  "The export contains basic people and relationships. Research assertions are not included.": "Export obsahuje základní osoby a vazby. Výzkumná tvrzení se v tomto formátu nepřenášejí.",
  "The family tree was created, but the import could not be confirmed: ": "Rodokmen byl vytvořen, ale import nebyl potvrzen: ",
  "The family tree will remain unchanged.": "Rodokmen zůstane beze změny.",
  "The global menu always offers the guide. Closing the guide returns to the original window without discarding unsaved changes.": "Příručka zůstává vždy dostupná v globální nabídce. Zavřením příručky se vrátíte do původního okna bez ztráty rozepsaných změn.",
  "The import file is invalid.": "Importní soubor je neplatný.",
  "The import has no displayed links; check FAM families and research records.": "Import nemá zobrazené vazby; zkontrolujte rodiny FAM a Výzkumné záznamy.",
  "The import was saved, but the tree could not be refreshed: ": "Import je uložen, ale obnovení stromu se nepodařilo: ",
  "The importer adds people, verified relationships, events, research journal and images. Existing facts are not overwritten. Unverified partnerships and conflicting birth dates stay for manual review.": "Import doplní osoby, doložené vazby, události, deník a obrázky. Existující fakta se nepřepisují. Neověřené páry a rozporná narození zůstávají k posouzení.",
  "The journal is ready for download.": "Deník byl připraven ke stažení.",
  "The legend can also be placed in unused sidebar or toolbar space. Its position is saved in this browser.": "Přesunutou legendu lze umístit i na volné místo v postranním panelu nebo na liště. Poloha se ukládá v tomto prohlížeči.",
  "The mark by a name summarizes only entered parent links, not partnerships.": "Značka u jména shrnuje pouze evidované vazby k rodičům, nikoli partnerství.",
  "The mark by a name summarizes only that person’s entered parent links. A partnership has its own verification. If both parents are verified, the name has a star; different kinds of evidence produce a neutral star. Two stars on a parent branch mark two verified links. One known parent is enough for a star if that link is verified. A dot by a name means no parents are entered, not an error.": "Značka u jména hodnotí pouze evidované vazby této osoby k jejím rodičům. Partnerství má vlastní ověření. Jsou-li oba rodiče ověřeni, u jména je hvězdička; různé druhy důkazů dávají neutrální hvězdičku. Dvě hvězdičky u rodičovské větve značí dvě ověřené vazby. Je-li evidován pouze jeden rodič, stačí ověření jeho vazby. Tečka u jména znamená, že nejsou zadáni rodiče, nikoli chybu.",
  "The new owner must be another user.": "Novým vlastníkem musí být jiný uživatel.",
  "The new owner will have full administrative control. You will not be able to reverse this transfer.": "Nový vlastník získá plnou správu rodokmenu. Toto předání sami nevrátíte zpět.",
  "The original GEDCOM/GEDZIP and unknown substructures remain in an archived copy of the original.": "Původní GEDCOM/GEDZIP a neznámé podstruktury zůstávají v archivované kopii originálu.",
  "The original Nextcloud file will be kept.": "Původní soubor v Nextcloudu zůstane zachován.",
  "The original family tree is preserved. Exact stable IDs match existing people; uncertain identities require manual matching. Other people are never removed or marked as missing.": "Původní rodokmen zůstane zachován. Osoby se párují podle stabilních ID; nejasné shody vyžadují ruční potvrzení. Ostatní osoby se nemažou.",
  "The package must be smaller than 64 MB.": "Balíček musí být menší než 64 MB.",
  "The person already has two other parents. No existing parent was replaced.": "Osoba už má dva jiné rodiče. Žádný dosavadní rodič nebyl nahrazen.",
  "The person and their relationships will be deleted.": "Osoba a její vztahy budou odstraněny.",
  "The print window could not be opened. Allow pop-ups and try again.": "Tiskové okno se nepodařilo otevřít. Povolte vyskakovací okna a zkuste to znovu.",
  "The selected file is copied to this family tree. The original remains in Nextcloud Files.": "Vybraný soubor se zkopíruje do tohoto rodokmenu. Originál zůstane v Nextcloud Files.",
  "The selected file is not accessible in your Nextcloud Files or cannot be approved.": "Vybraný soubor není dostupný ve vašich souborech Nextcloud nebo jej nelze schválit.",
  "The selected user will become the new owner and administrator of this family tree, including all people, events, research, photographs and shares.": "Vybraný uživatel se stane novým vlastníkem a správcem celého rodokmenu včetně osob, událostí, výzkumu, fotografií a sdílení.",
  "The server did not return a ZIP archive.": "Server nevrátil archiv ZIP.",
  "The server did not return a valid FamilyTree archive.": "Server nevrátil platný archiv FamilyTree.",
  "The server did not return a valid GEDCOM file.": "Server nevrátil platný GEDCOM.",
  "The source status and verification status are distinct from the number of attached files. A document linked to a person can be used as evidence even when a relationship shows zero directly linked documents. A verified relationship can lose its verified status if its only evidence is removed. Imported verification without a known evidence type uses the neutral star. For a person with two recorded parents, a dispute takes priority, then an unverified link, then a merely sourced link; only two verified links give a star. With one recorded parent the mark evaluates that one link. The mark does not certify every detail of the person's life.": "Stav doložení a ověření je odlišný od počtu připojených souborů. Dokument připojený k osobě lze použít jako důkaz, i když je u vztahu uvedeno 0 přímo připojených dokumentů. Ověřená vazba může ztratit ověření, pokud je odstraněn její jediný důkaz. Importované ověření bez známého druhu důkazu používá neutrální hvězdičku. U osoby se dvěma evidovanými rodiči má přednost rozpor, potom neověřená vazba, potom vazba pouze doložená pramenem; hvězdička vyžaduje obě ověřené vazby. U jediného evidovaného rodiče značka hodnotí pouze tuto vazbu. Značka neověřuje všechny životopisné údaje osoby.",
  "The tree now contains:": "Strom nyní obsahuje:",
  "The two best supported links appear in the tree; other variants remain in the research records.": "Ve stromu se zobrazí dvě nejlépe doložené, ostatní zůstanou ve výzkumných záznamech.",
  "The two best-supported links appear in the tree; other alternatives remain in research records.": "Ve stromu se zobrazí dvě nejlépe doložené, další varianty zůstanou ve výzkumných záznamech.",
  "The uploaded image is incomplete.": "Nahraný obrázek není úplný.",
  "There are no people to print.": "Nejsou žádné osoby k tisku.",
  "There are no tasks yet.": "Zatím zde nejsou žádné úkoly.",
  "These shared parent links already exist.": "Tyto společné rodičovské vazby již existují.",
  "This ZIP contains GEDCOM (GEDZIP), not a complete FamilyTree backup. Choose Import GEDCOM 7 / GEDZIP.": "Tento ZIP obsahuje GEDCOM (GEDZIP), nikoli úplnou zálohu FamilyTree. Zvolte Import GEDCOM 7 / GEDZIP.",
  "This attachment is already approved or cannot be approved here.": "Tato příloha už byla schválena nebo ji zde nelze schválit.",
  "This cannot be undone by the previous owner.": "Původní vlastník nemůže toto předání sám vrátit zpět.",
  "This default is used when users have not selected their own tree and have access to the chosen tree.": "Tato volba platí pro uživatele bez vlastní volby, pokud mají k vybranému rodokmenu přístup.",
  "This family tree is not shared yet.": "Rodokmen zatím není sdílen.",
  "This historical attachment must first be approved by the tree owner.": "Tuto starší přílohu musí nejprve schválit vlastník rodokmenu.",
  "This is GEDCOM/GEDZIP, not a complete FamilyTree backup. Go back and choose GEDCOM 7 / GEDZIP import.": "Toto je GEDCOM/GEDZIP, nikoli úplná záloha FamilyTree. Vraťte se a vyberte import GEDCOM 7 / GEDZIP.",
  "This permanently deletes all family trees you own, including people, relationships, document links and shares. Trees shared with you by other owners will remain.": "Neodvolatelně odstraníte všechny své rodokmeny, osoby, vztahy, dokumentové vazby a sdílení. Cizí sdílené stromy zůstanou zachované.",
  "This person has more than two parent records. Additional links stay in research history, but saving parents removes them from the graph.": "Tato osoba má více než dva rodičovské záznamy. Další vazby zůstanou ve výzkumné historii, ale ruční uložení rodičů je odebere ze stromu.",
  "This person is the selected person’s parent": "Tato osoba je rodičem vybrané osoby",
  "This relationship already exists.": "Tento vztah už existuje.",
  "This setting controls verification markers on people in the tree in this browser.": "Volba ovlivní značky u osob ve stromu v tomto prohlížeči.",
  "Title, signature, text, person…": "Název, signatura, text, osoba…",
  "To": "Do",
  "Too many attachments; backup was not created.": "Příliš mnoho příloh; záloha se nevytvořila.",
  "Too many files in backup.": "Příliš mnoho souborů v záloze.",
  "Too many items in the archive.": "Příliš mnoho položek v archivu.",
  "Too many legacy attachments.": "Příliš mnoho starších příloh.",
  "Total attachments exceed the complete backup limit.": "Součet příloh překračuje limit úplné zálohy.",
  "Total records (simple sum)": "Celkem položek (prostý součet)",
  "Transcribed": "Přepsáno",
  "Transfer family tree ownership": "Předat vlastnictví rodokmenu",
  "Transfer ownership": "Předat vlastnictví",
  "Tree appearance": "Vzhled rodokmenu",
  "Tree controls": "Ovládání stromu",
  "Tree list and startup": "Seznam a úvodní rodokmen",
  "Tree or circle navigation": "Navigaci stromem nebo kruhem",
  "Tree statistics": "Statistiky rodokmenu",
  "Trees": "Rodokmeny",
  "Trees:": "Stromů:",
  "Try again": "Zkusit znovu",
  "Type": "Typ",
  "Type SMAZAT to confirm": "Pro potvrzení napište SMAZAT",
  "Type the exact family tree name to confirm": "Pro potvrzení napište přesný název rodokmenu",
  "Unapproved documents": "Neschválené dokumenty",
  "Unassigned": "Nezařazení",
  "Unavailable or invalid source. Correct this document manually before export.": "Zdroj chybí nebo je neplatný. Před exportem opravte tento dokument ručně.",
  "Unavailable photos are replaced with avatars.": "Nedostupné fotografie jsou nahrazeny avatary.",
  "Unchanged:": "Beze změny:",
  "Uncompressed content is too large.": "Rozbalený obsah je příliš velký.",
  "Undo layout (Ctrl+Z)": "Vrátit rozmístění (Ctrl+Z)",
  "Union": "Svazek",
  "Unknown / add later": "Neznámý / doplnit později",
  "Unknown FAMC.STAT status: ": "Neznámý stav FAMC.STAT: ",
  "Unknown ancestor": "Neznámý předek",
  "Unknown notes:": "Neznámé poznámky:",
  "Unknown or unsupported FamilyTree backup format.": "Neznámý nebo nepodporovaný formát zálohy FamilyTree.",
  "Unknown owner type: ": "Neznámý typ vlastníka: ",
  "Unknown person": "Neznámá osoba",
  "Unlock card movement on mobile": "Na mobilu odemknout přesouvání karet",
  "Unlock tree ordering": "Odemknout pořadí rodokmenů",
  "Unlock tree ordering before moving family trees.": "Před přesouváním rodokmenů odemkněte jejich pořadí.",
  "Unlock, drag a family tree by its handle, and lock again to keep the order. The order is saved for your account.": "Odemkněte pořadí, přetáhněte rodokmen za úchyt a znovu jej zamkněte. Pořadí se ukládá k vašemu účtu.",
  "Unpacked archive is too large.": "Rozbalený archiv je příliš velký.",
  "Unsafe or invalid file path: ": "Nebezpečná nebo neplatná cesta souboru: ",
  "Unsafe photo path.": "Nebezpečná cesta fotografie.",
  "Unspecified": "Neuvedeno",
  "Unspecified status": "Bez uvedeného stavu",
  "Unspecified type": "Bez uvedeného typu",
  "Unsupported document URL scheme.": "Nepodporované schéma adresy URL dokumentu.",
  "Unsupported image or file exceeds 12 MiB.": "Nepodporovaný obrázek nebo soubor přesahuje 12 MiB.",
  "Unsupported photo format or dimensions.": "Nepodporovaný formát nebo rozměry fotografie.",
  "Unverified": "Neověřeno",
  "Update": "Úprava",
  "Update this dataset by UID": "Aktualizovat tuto sadu podle UID",
  "Updated": "update",
  "Updated by": "Upravil(a)",
  "Updated:": "Aktualizováno:",
  "Upload from computer": "Nahrát z počítače",
  "Use administrator default": "Použít výchozí nastavení správce",
  "Use as main portrait": "Použít jako hlavní portrét",
  "Use automatic mapping": "Použít automatické přiřazení",
  "Use root person": "Použít kořenovou osobu",
  "Use the person photo gallery to manage photographs.": "Fotografie spravujte v galerii dané osoby.",
  "Use the person photo gallery to remove photographs.": "Fotografie odstraňujte v galerii dané osoby.",
  "Use the research journal to record a question before searching, note where you looked and the result, attach a finding, and plan follow-up tasks. Keep uncertain findings separate from established family facts. Use proposals and review imported findings before applying them to existing people. The history records changes for later review. Statistics count stored records by type and status, not the certainty of every fact; the total of items includes more than people. The global statistics cover your own trees.": "Ve výzkumném deníku nejdříve zaznamenejte otázku, poté kde jste hledali a jaký byl výsledek, připojte nález a naplánujte další úkoly. Nejisté nálezy držte odděleně od doložených rodinných údajů. Využívejte návrhy a importované nálezy před použitím u existujících osob zkontrolujte. Historie zaznamenává změny pro pozdější kontrolu. Statistiky počítají uložené záznamy podle typu a stavu, nikoli jistotu všech údajů; součet položek není počet osob. Globální statistiky zahrnují vlastní rodokmeny.",
  "Use the tree menu to share a tree with users or groups and choose their permissions. For a complete backup use the native ZIP export; GEDCOM is an interchange format and does not preserve all evidence, attachments or settings. Restore a backup as a new tree and check the result. Protect exports containing personal data.": "V nabídce rodokmenu jej sdílejte s uživateli nebo skupinami a nastavte jejich oprávnění. Pro úplnou zálohu použijte nativní ZIP export; GEDCOM je výměnný formát a neuchovává všechny důkazy, přílohy ani nastavení. Zálohu obnovte jako nový rodokmen a výsledek zkontrolujte. Chraňte exporty s osobními údaji.",
  "User guide": "Uživatelská příručka",
  "Using the tree on mobile": "Mobilní práce se stromem",
  "Valid journal JSON is missing.": "Chybí platný JSON deníku.",
  "Verification basis": "Důvod ověření",
  "Verification mark colors": "Barvy značek ověření",
  "Verification marks": "Značky ověření",
  "Verification reason": "Odůvodnění ověření",
  "Verification status": "Stav ověření",
  "Verified": "Ověřeno",
  "Verified (monochrome: proof type not distinguished)": "Ověřeno (černobíle: druh důkazu nerozlišen)",
  "Verified by mixed or other evidence": "Ověřeno smíšenými nebo jinými důkazy",
  "Verified by official evidence": "Ověřeno úředním dokladem",
  "Verified by personal testimony": "Ověřeno osobním svědectvím",
  "Verify backup": "Zkontrolovat zálohu",
  "View controls": "Ovládání zobrazení",
  "View only": "Pouze čtení",
  "View preference saved.": "Nastavení zobrazení uloženo.",
  "Viewer": "Čtenář",
  "Warnings": "Upozornění",
  "What and where I searched": "Co a kde jsem hledal(a)",
  "When enabled, drag a card with one finger. Drag empty canvas to pan the tree.": "Zapnuto: táhněte kartu jedním prstem. Prázdným plátnem posouváte strom.",
  "Witness": "Svědek",
  "Witness is no longer available.": "Svědek již není dostupný.",
  "Woman": "Žena",
  "Working with documents and evidence": "Práce s dokumenty a důkazy",
  "You can edit the child later like any other person.": "Dítě lze později upravit stejně jako ostatní osoby.",
  "You do not have permission to edit this family tree.": "Nemáte oprávnění upravovat tento rodokmen.",
  "You do not own any family trees to delete.": "Nemáte žádné vlastní rodokmeny ke smazání.",
  "You have no owned family trees to back up.": "Nemáte vlastní rodokmen k zálohování.",
  "Your direct ownership access will end. Existing group shares may still grant access.": "Ztratíte přímý vlastnický přístup. Přístup prostřednictvím stávajícího skupinového sdílení může zůstat zachován.",
  "Your family data stays in your Nextcloud.": "Rodinná data zůstanou ve vašem Nextcloudu.",
  "Your own choice overrides the administrator default. Only family trees you can access can be opened.": "Vaše volba má přednost před nastavením správce. Otevřít lze pouze rodokmeny, ke kterým máte přístup.",
  "Your role": "Moje oprávnění",
  "ZIP contains unlisted files.": "ZIP obsahuje nepopsané soubory.",
  "Zoom": "Přiblížení",
  "Zoom in": "Přiblížit",
  "Zoom out": "Oddálit",
  "absent from file": "nepřítomných v souboru",
  "assertions": "tvrzení",
  "attached files:": "přiložených souborů:",
  "branches": "větví",
  "challenged link": "zpochybněná vazba",
  "changed records with existing IDs will not be overwritten.": "změněných záznamů se stejným ID se nepřepíše.",
  "citations": "citace",
  "displayed relationships": "zobrazených vztahů",
  "displayed relationships.": "zobrazených vztahů.",
  "documents": "dokumentů",
  "e.g. 12 Mar 1948": "např. 12. 3. 1948",
  "e.g. 12 Mar 2020": "např. 12. 3. 2020",
  "e.g. verified original": "např. potvrzený originál",
  "events": "události",
  "existing": "existující",
  "existing people": "existující osoby",
  "families": "rodiny",
  "family trees": "rodokmenů",
  "file not yet available": "soubor zatím chybí",
  "image": "obrázek",
  "images": "obrázky",
  "imported sets": "importovaných sad",
  "journal records": "záznamy deníku",
  "locally saved images": "lokálně uložených obrazových souborů",
  "media": "média",
  "missing files:": "chybějící soubory:",
  "missing:": "chybějící:",
  "new events": "nové události",
  "new people": "nové osoby",
  "new relationships": "nové vztahy",
  "note links": "vazby poznámek",
  "notes": "poznámky",
  "of research claims": "badatelských tvrzení",
  "of standard claims": "standardních tvrzení",
  "of tasks": "úkolů",
  "people": "osob",
  "people and": "osob a",
  "people:": "osob:",
  "persons": "osoby",
  "places": "místa",
  "preserved in the original archive": "uchováno v původním archivu",
  "previous records are absent from the new file; they will be retained for manual review.": "dřívějších záznamů v novém souboru chybí; zůstanou zachovány k ruční kontrole.",
  "read-only": "jen pro čtení",
  "registered media": "evidovaných médií",
  "relationships": "vztahy",
  "remote links:": "vzdálené odkazy:",
  "research": "výzkum",
  "research archive": "výzkumný archiv",
  "research claims": "badatelská tvrzení",
  "research relationship variants": "výzkumných variant vztahů",
  "restore": "obnovení",
  "saved source descriptions": "uložených popisů pramenů",
  "selected people": "vybraných osob",
  "shares:": "sdílení:",
  "source records": "původních záznamů",
  "sources": "prameny",
  "standard claims": "standardní tvrzení",
  "tasks": "úkoly",
  "the app": "Aplikaci",
  "total records:": "všech záznamů:",
  "unverified": "neověřeno",
  "visible tasks": "zobrazených úkolů",
  "{name} requires Core {required} or newer. Installed: {installed}.": "{name} vyžaduje Core {required} nebo novější. Nainstalováno je {installed}.",
  "⬆ Import": "⬆ Import",
  "⬆ Import / Restore": "⬆ Import / obnova",
  "⬇ Export": "⬇ Export"
}/* CS_CATALOG_END */;
/**
 * @brief Přeloží anglický klíč podle aktivního jazyka a použije anglický fallback.
 * @param {unknown} oS2 Anglický překladový klíč nebo text určený k překladu.
 * @returns {string} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnTr=oS2=>{
 const sSource=String(oS2??'');
 const sKey=Object.prototype.hasOwnProperty.call(oCzechCatalog,sSource)
    ? sSource // Kanonický anglický klíč má přednost před historickou českou aliasovou mapou.
    : (Object.prototype.hasOwnProperty.call(oLegacyKeyMap,sSource)?oLegacyKeyMap[sSource]:sSource);
 const oNative=typeof window.t==='function'?window.t(sAPP,sKey):sKey;
 if(oNative!==sKey)return oNative;
 // Missing translations fall back to the English source; never to Czech.
 if(sAppLanguage.startsWith('cs'))return oCzechCatalog[sKey]??sKey;
 return sKey;
};
/**
 * @brief Přeloží serverové hlášení a zachová identifikátory nebo neznámý text beze změny.
 * @param {unknown} oS3 Serverová zpráva, která se má převést na lokalizovaný text.
 * @returns {string} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnTrServer=oS3=>{const sSource2=String(oS3??'');const oExact=fnTr(sSource2);if(oExact!==sSource2)return oExact;
 // Backend warnings may append a filename, GEDCOM identifier or line number.
 for(const sKey2 of aServerMessagePrefixes){if(sSource2.startsWith(sKey2)&&sSource2.length>sKey2.length)return fnTr(sKey2)+sSource2.slice(sKey2.length)}
 let oMatch;
   // Server uses canonical English error templates. Keep the variable portion unchanged.
  if((oMatch=/^Modified record (.+) cannot be synchronized safely without a UID\.$/u.exec(sSource2)))
    return fnTr('Modified record {type} cannot be synchronized safely without a UID.').replace('{type}',oMatch[1]);
  if((oMatch=/^Changing relationship members (.+) requires manual review; no changes were imported\.$/u.exec(sSource2)))
    return fnTr('Changing relationship members {id} requires manual review; no changes were imported.').replace('{id}',oMatch[1]);
  if((oMatch=/^Manually adjusted (.+) was preserved; its research record was updated\.$/u.exec(sSource2)))
    return fnTr('Manually adjusted {item} was preserved; its research record was updated.').replace('{item}',oMatch[1]);
  if((oMatch=/^Shared event (.+) also appears for another person; review it in the research records\.$/u.exec(sSource2)))
    return fnTr('Shared event {item} also appears for another person; review it in the research records.').replace('{item}',oMatch[1]);
  if((oMatch=/^Record (.+) is retained in the original file\.$/u.exec(sSource2)))
    return fnTr('Record {item} is retained in the original file.').replace('{item}',oMatch[1]);
  if((oMatch=/^Note (.+) has no recognizable Fxxxxx line; its entire text is preserved\.$/u.exec(sSource2)))
    return fnTr('Note {item} has no recognizable Fxxxxx line; its entire text is preserved.').replace('{item}',oMatch[1]);
  if((oMatch=/^Media (.+) \(([^()]*)\) is recorded; previews are available only for images\.$/u.exec(sSource2)))
    return fnTr('Media {name} ({type}) is recorded; previews are available only for images.').replace('{name}',oMatch[1]).replace('{type}',oMatch[2]);
  if(sAppLanguage.startsWith('cs'))return sSource2;
  if((oMatch=/^Ručně upravené zobrazení (.+) zůstalo zachováno; výzkumný záznam je aktualizován\.$/u.exec(sSource2)))
   return fnTr("Manually adjusted {item} was preserved; its research record was updated.").replace('{item}',oMatch[1].replace(/^události /,'event ').replace(/^osoby /,'person '));
  if((oMatch=/^Společná událost (.+) má další zobrazení u druhé osoby; ověřte je ve výzkumných údajích\.$/u.exec(sSource2)))
   return fnTr("Shared event {item} also appears for another person; review it in the research records.").replace('{item}',oMatch[1]);
  if((oMatch=/^Médium (.+) \(([^()]*)\) je evidováno; náhled je dostupný jen pro obrázky\.$/u.exec(sSource2)))
   return fnTr("Media {name} ({type}) is recorded; previews are available only for images.").replace('{name}',oMatch[1]).replace('{type}',oMatch[2]);
  if((oMatch=/^Záznam (.+) je uchován v původním souboru\.$/u.exec(sSource2)))
   return fnTr("Record {item} is retained in the original file.").replace('{item}',oMatch[1]);
  if((oMatch=/^Poznámka (.+) nemá rozpoznatelný řádek Fxxxxx; celý text je zachován\.$/u.exec(sSource2)))
   return fnTr("Note {item} has no recognizable Fxxxxx line; its entire text is preserved.").replace('{item}',oMatch[1]);
return sSource2;
};
const aServerMessagePrefixes=/* SERVER_PREFIX_START */["Chybí stabilní identifikátor. Nejprve spusťte jednorázovou migraci: ",
  "Obrázek není platný nebo nesouhlasí kontrolní součet: ","Neplatný nebo duplicitní identifikátor v tabulce ",
  "Sdílený uživatel nebo skupina již neexistuje: ","Neplatná úroveň nebo konec GEDCOM na řádku ","Nebezpečná nebo neplatná cesta souboru: ",
  "Soubor nelze přečíst pro úplnou zálohu: ","Neplatný počet nebo struktura záznamů: ","Nesouhlasí obousměrné vazby INDI/FAM u ",
  "Balíček neobsahuje odkazovaný soubor: ","Obnova by přepsala existující soubor: ","Neplatná nebo příliš dlouhá hodnota: ",
  "Dokument nemá v záloze svůj soubor: ","Chybí nebo je neplatné source_id v ","Soubor chybí nebo je příliš velký: ",
  "Záznam v2 nemá platné stabilní ID: ","Duplicitní GEDCOM identifikátor ","Duplicitní source_id v souboru: ",
  "Soubor překračuje limit 48 MiB: ","Chybí nebo je neplatná tabulka ","Chybí obousměrný odkaz FAMC u ",
  "Chybí obousměrný odkaz FAMS u ","Neplatná databázová hodnota v ","Neplatná lokální cesta média: ","Neplatné nebo duplicitní ID v ",
  "Média nelze bezpečně uložit: ","Neexistující úkol pro záznam ","Chybí místní soubor média: ","Příliš dlouhé pole osoby: ",
  "Import výzkumného deníku ","Neznámý stav FAMC.STAT: ","Neznámý typ vlastníka: ","Neplatný řádek GEDCOM ",
  "Neexistující odkaz ","Změna členů vztahu ","Neplatná hodnota: ","Neplatná tabulka: ","Neplatný odkaz na ",
  "Neplatný záznam v ","Osiřelý záznam: ","Rodné příjmení: ","Změněný záznam "]/* SERVER_PREFIX_END */;
/**
 * @brief Přeloží pouze statické textové úseky HTML, nikoliv uživatelské údaje.
 * @param {unknown} oChunk Kontextová hodnota oChunk potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnLocalizeStatic=oChunk=>oChunk.replace(/>([^<>]*)</g,/** @h05-inline
 * @brief Vytvoří náhradní text pro odpovídající část řetězce.
 * @param {unknown} oWhole Hodnota oWhole předaná callbacku.
 * @param {unknown} oRaw Hodnota oRaw předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oWhole,oRaw)=>{
 const oMatch2=/^(\s*[^\p{L}\p{N}]*)(.*?)(\s*)$/u.exec(oRaw);
 return oMatch2&&oMatch2[2]?`>${oMatch2[1]}${fnTr(oMatch2[2])}${oMatch2[3]}<`:oWhole;
}).replace(/(placeholder|title|aria-label)="([^"]*)"/g,/** @h05-inline
 * @brief Vytvoří náhradní text pro odpovídající část řetězce.
 * @param {unknown} oWhole2 Hodnota oWhole2 předaná callbacku.
 * @param {string} sAttr Hodnota sAttr předaná callbacku.
 * @param {string} sValue Hodnota sValue předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oWhole2,sAttr,sValue)=>`${sAttr}="${fnTr(sValue)}"`);
const fnLoc=fnLocalizeStatic;
/**
 * @brief Sestaví HTML ze statických fragmentů s lokalizací popisků.
 * @param {unknown[]} aParts Kolekce aParts se zpracovávanými záznamy.
 * @param {unknown[]} aValues Kolekce aValues se zpracovávanými záznamy.
 * @returns {string} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnHtml=(aParts,...aValues)=>aParts.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPart Hodnota oPart předaná callbacku.
 * @param {number} nIndex Hodnota nIndex předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oPart,nIndex)=>fnLoc(oPart)+(nIndex<aValues.length?aValues[nIndex]:'')).join('');
const oCore=window.HcSharedAppCore;oCore.assertCompatible('0.20.9');const oLogger=oCore.logger;
const oRoot=fnValue(sAPP);if(!oRoot)throw new Error(fnTr("FamilyTree application root was not found."));
oRoot.className='hc-familytree-app hc-shared-app-core-layout';
oRoot.innerHTML=fnHtml`<div class="hc-shared-app-core-layout__content hc-familytree-shell">
 <aside id="hc-familytree-sidebar" class="hc-familytree-sidebar hc-shared-app-core-panel" aria-label="Trees"><div class="hc-familytree-brand">\
<span class="hc-familytree-logo">🌳</span><div class="hc-familytree-brand-copy"><h2>Family Tree</h2><small>v${
    fnEsc(oRoot.dataset.appVersion||'')}</small></div><button id="hc-familytree-sidebar-more" type="button" aria-label="Application menu" title="Application menu">⋯</button>\
<button id="hc-familytree-close-nav" type="button" aria-label="Close menu">×</button></div><button id="hc-familytree-new-tree" class="primary"><span aria-hidden="true">＋\
</span><span class="hc-familytree-button-label">New family tree</span></button><button id="hc-familytree-order-toggle" type="button" class="hc-familytree-order-toggle" aria-pressed="false">🔒 ${fnTr("Unlock tree ordering")}</button><div id="hc-familytree-tree-list" class="hc-familytree-tree-list hc-shared-app-core-scroll-area"></div></aside>
 <div id="hc-familytree-sidebar-resizer" class="hc-familytree-sidebar-resizer" role="separator" aria-orientation="vertical" aria-controls="hc-familytree-sidebar" tabindex="0" aria-label="${fnEsc(fnTr('Resize tree sidebar'))}" title="${fnEsc(fnTr('Resize tree sidebar'))}" aria-valuemin="180" aria-valuemax="640" aria-valuenow="320"></div>
 <main class="hc-familytree-main hc-shared-app-core-view"><header class="hc-familytree-toolbar hc-shared-app-core-layout__toolbar">\
<button id="hc-familytree-open-nav" type="button" aria-controls="hc-familytree-sidebar" aria-expanded="false" aria-label="Open menu">☰</button><div>\
<h1 id="hc-familytree-title">Select a family tree</h1><p id="hc-familytree-subtitle"></p></div>\
<output id="hc-familytree-toolbar-status" class="hc-familytree-toolbar-status" aria-live="off" hidden></output><div class="hc-familytree-actions">\
<input id="hc-familytree-search" type="search" placeholder="Search for a person"><nav id="hc-familytree-core-toolbar"></nav></div></header>\
<div id="hc-familytree-empty" class="hc-familytree-empty hc-shared-app-core-scroll-area"><span>🌱</span><h2>Create your first family tree</h2>\
<p>Your family data stays in your Nextcloud.</p></div><div id="hc-familytree-stage" class="hc-familytree-stage" hidden>\
<div id="hc-familytree-canvas-wrap" class="hc-familytree-canvas-wrap hc-shared-app-core-surface hc-shared-app-core-scroll-area"><div class="hc-familytree-pan">\
<div id="hc-familytree-canvas" class="hc-familytree-canvas"></div></div></div>
<aside id="hc-familytree-radial-detail" class="hc-familytree-radial-detail" aria-label="Person details" hidden></aside>
<button type="button" id="hc-familytree-navigator-ear" class="hc-familytree-navigator-ear" aria-controls="hc-familytree-radial-detail" aria-expanded="false" title="Open person details" hidden>👤</button>
<div id="hc-familytree-radial-options" class="hc-familytree-radial-options" hidden>
<label for="hc-familytree-radial-generations">Generations</label>
<select id="hc-familytree-radial-generations" aria-label="Generations"><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option></select>
<div class="hc-ft-rotation-controls" role="group" aria-label="Rotate circular chart">
<button type="button" id="hc-ft-rotation-left" aria-label="Rotate left 15 degrees" title="Rotate left 15 degrees">↶</button>
<label for="hc-ft-rotation-angle">Rotation angle</label>
<input id="hc-ft-rotation-angle" type="number" min="0" max="360" step="1" inputmode="numeric" value="0" aria-label="Rotation angle" title="Press Enter to apply angle">
<span aria-hidden="true">°</span>
<button type="button" id="hc-ft-rotation-right" aria-label="Rotate right 15 degrees" title="Rotate right 15 degrees">↷</button>
<span class="hc-ft-rotation-hint" id="hc-ft-rotation-hint" aria-label="Rotation gesture help" title="Hold the right mouse button and scroll, or twist with two fingers to rotate.">ⓘ</span>
</div>
</div>
<div class="hc-familytree-view-controls" aria-label="Tree controls">
<button id="hc-familytree-zoom-out" type="button" aria-label="Zoom out">−</button><button id="hc-familytree-zoom-label" type="button" title="Actual size">100 %</button>\
<button id="hc-familytree-zoom-in" type="button" aria-label="Zoom in">+</button><button id="hc-familytree-fit" type="button">Entire tree</button>\
<button id="hc-familytree-reflow" type="button" hidden>Arrange tree</button>\
<button id="hc-familytree-select" type="button" aria-pressed="false" title="Right-click to select a group; Shift-drag to move it">Select group</button></div>\
<div id="hc-familytree-tree-status" class="hc-familytree-tree-status" role="status"></div>\
<div id="hc-familytree-selection-status" class="hc-familytree-selection-status" hidden><span></span><button id="hc-familytree-clear-selection" type="button">Clear selection\
</button></div><details class="hc-familytree-legend"><summary>Relationship legend</summary><div><span class="hc-familytree-legend-line siblings"></span> Siblings</div><div>\
<span class="hc-familytree-legend-line branch"></span> Shared child-parent branch</div><div><span class="hc-familytree-legend-line parent"></span> Parent link</div><div>\
<span class="hc-familytree-legend-line partner"></span> Partnership</div><div><span class="hc-familytree-legend-line challenged"></span> Challenged parent link</div>\
<div data-ft-legend-mode hidden><svg viewBox="0 0 200 70" width="85" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"/></svg><span></span></div><small>Hover over a line to see the people and their relationship.</small></details><div id="hc-familytree-marquee" class="hc-familytree-marquee" hidden></div></div></main>
</div><div id="hc-familytree-tree-menu" class="hc-familytree-popover hc-familytree-tree-popover" role="menu" aria-label="${fnTr("Family tree tools")
    }" hidden></div><div id="hc-familytree-sidebar-menu" class="hc-familytree-popover" hidden><button data-app-action="settings">⚙ Settings</button><button data-app-action="help">📖 User guide</button>\
<button data-app-action="statistics">📊 Statistics for all my trees</button><button data-app-action="import-all">⬆ Import family tree / backup</button>\
<button data-app-action="export-all">⬇ Export all my family trees</button><button data-app-action="delete-all" class="danger">🗑 Delete all my family trees</button></div>`;
/**
 * @brief Odešle autentizovaný HTTP požadavek na API FamilyTree, ověří stav odpovědi a vrátí data.
 * @param {string} sPath Textový parametr sPath předaný operaci.
 * @param {unknown} oO Volitelná nastavení HTTP požadavku (metoda, tělo, hlavičky).
 * @returns {Promise<unknown>} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnApi=async(sPath,oO={})=>{const oHeaders={requesttoken:OC.requestToken,...(oO.body instanceof FormData?{}:{'Content-Type':'application/json'}),...(oO.headers||{})};
    const oR=await fetch(OC.generateUrl('/apps/'+sAPP+sPath),{cache:'no-store',...oO,headers: oHeaders});const sText=await oR.text();let oD={};try{oD=sText?JSON.parse(sText):{}}catch(oValue){}if(!oR.ok){
    const oDetail=typeof oD.error==='string'&&oD.error.trim()?oD.error.trim():(oR.statusText?.trim()||('HTTP '+oR.status));throw Error(fnTrServer(oDetail))}return oD};
oRoot.insertAdjacentHTML('beforeend',fnLoc("<button id=\"hc-familytree-nav-backdrop\" type=\"button\" tabindex=\"-1\" aria-label=\"Close menu\" hidden></button>"));

const hViewControls=oRoot.querySelector('.hc-familytree-view-controls');
hViewControls.id='hc-familytree-view-controls';
hViewControls.insertAdjacentHTML('afterend',
    fnLoc(("<button id=\"hc-familytree-view-toggle\" class=\"hc-familytree-view-toggle\" type=\"button\" " +
    "aria-controls=\"hc-familytree-view-controls\" aria-expanded=\"false\" aria-label=\"View controls\" " +
    "title=\"View controls\">☷</button>")));
const hLegend=oRoot.querySelector('.hc-familytree-legend');
hLegend.insertAdjacentHTML('beforeend',verificationLegendMarkup());
 fnValue('hc-familytree-tree-status').hidden=true; // CZ: Přehled přesunut do lišty; výchozí zobrazení je vypnuté.
hLegend.querySelector('summary').insertAdjacentHTML('afterend',fnLoc("<button id=\"hc-familytree-legend-handle\" type=\"button\" aria-label=\"Move legend\" title=\"Move legend\">⠿</button>"));

const hNavButton=fnValue('hc-familytree-open-nav'),oSidebar=fnValue('hc-familytree-sidebar'),oBackdrop=fnValue('hc-familytree-nav-backdrop');
const hTreeSidebarResizer=fnValue('hc-familytree-sidebar-resizer');
const hTreeShell=oRoot.querySelector('.hc-familytree-shell');
const sTreeSidebarWidthKey='hc_familytree:desktop-sidebar-width';
let nTreeSidebarPreferredWidth=320;
try {
 const nSavedWidth=Number(localStorage.getItem(sTreeSidebarWidthKey));
 if(Number.isFinite(nSavedWidth)&&nSavedWidth>=180&&nSavedWidth<=640)nTreeSidebarPreferredWidth=nSavedWidth;
} catch(oIgnore){}
/**
 * @brief Nastaví šířku levého panelu v rámci dostupného místa, bez změny mobilního draweru.
 * @param {number} nRequestedWidth Požadovaná šířka v pixelech.
 * @returns {void} Aktualizuje CSS proměnnou a hodnoty přístupného oddělovače.
 */
function setTreeSidebarWidth(nRequestedWidth){
 const nMaxWidth=Math.max(180,Math.min(640,hTreeShell.clientWidth-260));
 const nWidth=Math.max(180,Math.min(nMaxWidth,Math.round(nRequestedWidth)));
 hTreeShell.style.setProperty('--hc-familytree-sidebar-width',nWidth+'px');
 hTreeSidebarResizer.setAttribute('aria-valuenow',String(nWidth));
 hTreeSidebarResizer.setAttribute('aria-valuemax',String(nMaxWidth));
}
setTreeSidebarWidth(nTreeSidebarPreferredWidth);
let oTreeSidebarDrag=null;
hTreeSidebarResizer.addEventListener('pointerdown',/** @h05-inline
 * @brief Začne změnu šířky při tažení myší nebo perem.
 * @param {PointerEvent} oEvent Začátek tažení.
 * @returns {void} Bez návratové hodnoty.
 */oEvent=>{
 if(oEvent.button!==0||oRoot.classList.contains('hc-familytree-touch-layout'))return;
 oEvent.preventDefault();oEvent.stopPropagation();
 oTreeSidebarDrag={id:oEvent.pointerId,startX:oEvent.clientX,startWidth:oSidebar.getBoundingClientRect().width};
 hTreeSidebarResizer.setPointerCapture(oEvent.pointerId);
 oRoot.classList.add('hc-familytree-sidebar-resizing');
});
hTreeSidebarResizer.addEventListener('pointermove',/** @h05-inline
 * @brief Průběžně přizpůsobí šířku panelu během tažení.
 * @param {PointerEvent} oEvent Pohyb ukazatele.
 * @returns {void} Bez návratové hodnoty.
 */oEvent=>{
 if(!oTreeSidebarDrag||oEvent.pointerId!==oTreeSidebarDrag.id)return;
 nTreeSidebarPreferredWidth=oTreeSidebarDrag.startWidth+oEvent.clientX-oTreeSidebarDrag.startX;
 setTreeSidebarWidth(nTreeSidebarPreferredWidth);
});
/**
 * @brief Ukončí přetahování a uloží šířku do prohlížeče.
 * @param {PointerEvent} oEvent Ukončovací událost.
 * @returns {void} Bez návratové hodnoty.
 */
function finishTreeSidebarResize(oEvent){
 if(!oTreeSidebarDrag||oEvent.pointerId!==oTreeSidebarDrag.id)return;
 oTreeSidebarDrag=null;
 oRoot.classList.remove('hc-familytree-sidebar-resizing');
 nTreeSidebarPreferredWidth=oSidebar.getBoundingClientRect().width;
 if(oState)scheduleConnections();
 try{localStorage.setItem(sTreeSidebarWidthKey,String(Math.round(nTreeSidebarPreferredWidth)))}catch(oIgnore){}
}
hTreeSidebarResizer.addEventListener('pointerup',finishTreeSidebarResize);
hTreeSidebarResizer.addEventListener('pointercancel',finishTreeSidebarResize);
hTreeSidebarResizer.addEventListener('keydown',/** @h05-inline
 * @brief Ovládá oddělovač pomocí šipek nebo kláves Home a End.
 * @param {KeyboardEvent} oEvent Stisknutá klávesa.
 * @returns {void} Bez návratové hodnoty.
 */oEvent=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(oEvent.key))return;
 oEvent.preventDefault();
 const nCurrentWidth=oSidebar.getBoundingClientRect().width;
 const nRequestedWidth=oEvent.key==='Home'?180:oEvent.key==='End'?640:nCurrentWidth+(oEvent.key==='ArrowRight'?20:-20);
 setTreeSidebarWidth(nRequestedWidth);
 nTreeSidebarPreferredWidth=oSidebar.getBoundingClientRect().width;
 if(oState)scheduleConnections();
 try{localStorage.setItem(sTreeSidebarWidthKey,String(Math.round(nTreeSidebarPreferredWidth)))}catch(oIgnore){}
});
window.addEventListener('resize',()=>{if(!oTreeSidebarDrag)setTreeSidebarWidth(nTreeSidebarPreferredWidth)});

//*****************************************************************************
/**
 * @brief Nastaví nav open v uživatelském rozhraní FamilyTree.
 * @param {boolean} bOpen Vstupní hodnota open; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function setNavOpen(bOpen) { oSidebar.classList.toggle('is-open', bOpen); oBackdrop.hidden = !bOpen; hNavButton.setAttribute('aria-expanded', String(bOpen)); if (bOpen)
    fnValue('hc-familytree-close-nav').focus();
else
    (oRoot.classList.contains('hc-familytree-touch-layout')?fnValue('hc-familytree-mobile-trees'):hNavButton).focus(); }
hNavButton.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>setNavOpen(true);fnValue('hc-familytree-close-nav').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>setNavOpen(false);oBackdrop.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>setNavOpen(false);
oRoot.addEventListener('keydown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE Hodnota oE předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE=>{if(oE.key==='Escape'&&oSidebar.classList.contains('is-open')){oE.preventDefault();setNavOpen(false)}});
let aTrees=[],oState=null,nCurrent=0,bSelected=null,oToolbarController=null,bSelectionMode=false;
// CZ: Osobní pořadí, zámek a úvodní rodokmen jsou uložené na serveru Nextcloud pro každý účet.
let oTreePrefs={treeOrder:[],orderLocked:true,userStartTreeId:0,adminStartTreeId:0,startTreeId:0,isAdmin:false,radialSectors:'all',radialTextMode:'horizontal',radialColorMode:'original',radialColorStart:'#dce8f8',radialColorEnd:'#f6dfdf',radialRotationAngles:{}};
// RELATIONSHIP_COLORS_START
/** Vrátí všechny značky ověření, sdílené živou a tiskovou legendou. @param {boolean} bMono Černobílý tisk. @returns {Array} Značky a popisy. */
function verificationLegendRows(bMono=false){
 const aStars=bMono?[['verified','★','Verified (monochrome: proof type not distinguished)']]:[
 ['official','★','Verified by official evidence'],['testimony','★','Verified by personal testimony'],['other','★','Verified by mixed or other evidence']];
 return [...aStars,['cited','◇','Parent links have sources, but are not all verified'],['unverified','?','At least one entered parent link is unverified'],['challenged','!','Parent link is disputed'],['none','·','No parents are entered in this tree']];
}
/** Vytvoří úplnou legendu značek se stejnými CSS barvami jako karty. @returns {string} HTML legendy. */
function verificationLegendMarkup(){
 let sHtml='<section class="hc-ft-evidence-legend" aria-label="'+fnEsc(fnTr('Verification marks'))+'"><strong>'+fnEsc(fnTr('Verification marks'))+'</strong><small>'+fnEsc(fnTr('The mark by a name summarizes only entered parent links, not partnerships.'))+'</small>';
 for(const [sKind,sSymbol,sLabel] of verificationLegendRows()){
  const sClass=['official','testimony','other'].includes(sKind)?'verified '+sKind:sKind;
  sHtml+=`<div><span class="hc-familytree-evidence-badge ${sClass}" aria-hidden="true">${sSymbol}</span><span>${fnEsc(fnTr(sLabel))}</span></div>`;
 }
 sHtml+='<small>'+fnEsc(fnTr('A disputed parent link takes precedence. Otherwise a question mark takes precedence over a sourced mark. A star by a name requires all entered parent links to be verified; mixed evidence uses the neutral star.'))+'</small>';
 sHtml+='<small>'+fnEsc(fnTr('Each star beside a line marks one verified relationship. Two stars above a child mean two verified parent links; a star on a partnership line verifies only that partnership.'))+'</small>';
 sHtml+='</section>';
 return sHtml;
}
/** @brief Vytvoří místní příručku nebo její část. @param {boolean} bVerificationOnly Jen ověřování. @returns {string} Bezpečné HTML z lokalizace. */
function userGuideMarkup(bVerificationOnly=false){
 const aSections=[
  [
    "Getting started and recording data",
    [
      "Create a family tree in the left menu or import an existing one. Add a person, then open their details to add children, parents, siblings or a partnership. Siblings are represented by shared parents; at least one known shared parent is required.",
      "Start with yourself or another well-known person. In the tree list use New family tree, name it and add the first person. Record given name, surname and birth surname, known dates and places, and living status. Leave unknown facts empty instead of guessing. Add life events and notes in person details. Save each form; use search before creating another person to avoid duplicates. Add known parents first, then extend each branch generation by generation."
    ]
  ],
  [
    "Building and checking relationships",
    [
      "In person details use Add child, Set parents, Add sibling or Add relationship. Prefer an existing person when available. For siblings, select the actual shared parent or parents; one shared parent is enough, but does not prove that both parents are shared. Add partnerships separately: a marriage alone does not establish parenthood. Review both persons after saving. Removing a relationship is different from deleting a person; check the selected action before confirming. The graph derives its branches from recorded relationships, not from similar surnames or the visual proximity of cards."
    ]
  ],
  [
    "Family tree tools",
    [
      "Select the classic tree or circular ancestors. Search for a person, zoom and pan the chart, or use Home to return to the starting person. On a phone, the left tab opens the tree list and the right tab opens the tools. Tap a person to navigate to their details.",
      "In the classic tree, drag a card to arrange it; drag empty space to pan and use the zoom buttons or wheel to change scale. Entire tree fits the chart into the workspace. On touch devices pinch to zoom; enable card movement in Mobile and touch only when you want to move cards. In the circle, choose two to six ancestor generations and rotate the chart; the central person is the starting point for the displayed ancestors. The house returns to the configured starting person. These visual operations do not change kinship."
    ]
  ],
  [
    "Working with documents and evidence",
    [
      "Open the person details and Attach document. Select a file from your computer or Nextcloud, enter a clear title and type, and link it to the relevant person, event or relationship. Use the same stored document for multiple verifications instead of uploading duplicates. A portrait illustrates a person but is not accepted as a verification document. For a register citation, record the archive, register reference, image number or source link so another researcher can locate the record. Compare names, dates, places and the actual relationship before confirming it."
    ]
  ],
  [
    "Verification marks",
    [
      "Sourced means that a source is recorded for the relationship, but it has not been explicitly confirmed as verified. Verified means that the evidence has been assessed and the relationship confirmed. Attaching a document alone does not verify a relationship. A disputed relationship takes precedence over verification.",
      "In the person details under Relationships, click the status of the relevant parent, child or partnership. For a birth certificate, marriage certificate or register entry, select Verified, Primary source, the existing evidence document (or a citation), and the corresponding verification basis. Confirm that you checked the evidence and save. No duplicate upload is needed.",
      "For personal testimony, select Verified and the basis Testimony of a person in the family tree, then choose the witness. For example, a daughter can confirm her parents, or a brother can confirm shared parents. No document or citation is required; confirm and save. Personal knowledge of the family is another option. Testimony is not an official document.",
      "The mark by a name summarizes only that person’s entered parent links. A partnership has its own verification. If both parents are verified, the name has a star; different kinds of evidence produce a neutral star. Two stars on a parent branch mark two verified links. One known parent is enough for a star if that link is verified. A dot by a name means no parents are entered, not an error.",
      "Example: a birth certificate names a child's parents. Attach it once to the child, then open each parent link separately and choose the certificate. If you have recorded a source but not examined it, keep Sourced link. If you have checked it, choose Verified, the correct basis, tick the confirmation and save. For a marriage certificate verify the partnership independently. For a witness choose the actual person who gave the testimony. If evidence conflicts, use the disputed status and record the reason; do not mark a claim verified just to obtain a star. The application records your assessment; it cannot establish the authenticity of a document or testimony by itself."
    ]
  ],
  [
    "How the application evaluates records",
    [
      "The source status and verification status are distinct from the number of attached files. A document linked to a person can be used as evidence even when a relationship shows zero directly linked documents. A verified relationship can lose its verified status if its only evidence is removed. Imported verification without a known evidence type uses the neutral star. For a person with two recorded parents, a dispute takes priority, then an unverified link, then a merely sourced link; only two verified links give a star. With one recorded parent the mark evaluates that one link. The mark does not certify every detail of the person's life."
    ]
  ],
  [
    "Research journal",
    [
      "Attach documents in the person details, including certificates and photographs. Select an existing document during verification. The research journal stores searches, tasks, findings, proposals, attachments and change history. A finding or a witness does not automatically verify other relationships.",
      "Use the research journal to record a question before searching, note where you looked and the result, attach a finding, and plan follow-up tasks. Keep uncertain findings separate from established family facts. Use proposals and review imported findings before applying them to existing people. The history records changes for later review. Statistics count stored records by type and status, not the certainty of every fact; the total of items includes more than people. The global statistics cover your own trees."
    ]
  ],
  [
    "Crossings and junctions",
    [
      "Choose one crossing mode in Application settings, Appearance, Relationship colors and line styles, then Save. Gaps and bridges distinguish internal perpendicular crossings when there is enough room. They do not resolve overlapping parallel lines. The selected style is used on screen and in the classic tree printout. A dot by a person's name has a different meaning: no parents are entered."
    ]
  ],
  [
    "Application settings",
    [
      "In Application settings, Appearance, you can show or hide verification badges, enable counts in the toolbar, move the legend or reset its position. Set each relationship color and its alternative monochrome line style, choose a crossing mode, then Save. Verification colors have their own Save and Reset buttons. Choose classic or circular navigation, startup view, ear side and starting person. Circular appearance controls generations, unknown sectors, text orientation and the generation color gradient. Tree list and startup controls tree order, its lock and startup tree. Attachments offers the owner's review of older files; Mobile and touch controls card dragging. The About tab provides version information. The full-guide button can be disabled in Appearance; the global menu remains available.",
      "Automatic layout sets how the classic tree arranges cards. Classic layout keeps the original arrangement. Couples centred over their children places partners side by side, centres each couple over its children and spaces families apart; very large trees take longer to compute. Cards you moved by hand keep their offset from the automatic position, so switching layouts can move them relative to their neighbours.",
      "The global menu always offers the guide. Closing the guide returns to the original window without discarding unsaved changes."
    ]
  ],
  [
    "Print reports",
    [
      "In Application settings, Appearance, choose relationship colors, black-and-white line styles, crossing style and verification mark colors. Print reports in the tree menu opens a preview; choose paper A4–A0, orientation and color or black and white, then print or save as PDF. Black-and-white stars do not distinguish evidence types by color.",
      "Choose a paper size and orientation in the print preview, enable or disable photos, verification marks, generation labels and legend as needed. Adjust margins and chart scale; optional cropping removes empty space without deleting people. Black and white activates the configured alternative line styles. Check the preview and use Print or save PDF. Choose the same paper in the browser print dialog and disable browser headers and footers. If the print window is blocked, allow pop-ups for your Nextcloud. Printing does not change tree data."
    ]
  ],
  [
    "Family tree import, export and backup",
    [
      "Use the tree menu to share a tree with users or groups and choose their permissions. For a complete backup use the native ZIP export; GEDCOM is an interchange format and does not preserve all evidence, attachments or settings. Restore a backup as a new tree and check the result. Protect exports containing personal data.",
      "Before a major import, export a native ZIP backup. Use GEDCOM to exchange genealogy, native ZIP to preserve the available stored files and application records, and journal import to add research material. Validate the import preview and prefer a new tree when testing. Updates by UID do not automatically delete missing records. The owner may need to approve older attachment links before a complete export. Grant read or edit access only to intended users or groups; a shared tree may contain sensitive information about living people. Do not publish private backups. Restore and check a backup before relying on it."
    ]
  ]
];
 const aVisible=bVerificationOnly?aSections.filter(([sHeading])=>sHeading==='Verification marks'):aSections;
 let sHtml='<div class="hc-ft-user-guide">';
 if(!bVerificationOnly){
  sHtml+=`<nav class="hc-ft-guide-index" aria-label="${fnEsc(fnTr('Contents'))}"><label>${fnEsc(fnTr('Search the guide'))}<input type="search" data-ft-guide-search></label><strong>${fnEsc(fnTr('Contents'))}</strong><ol>`;
  for(const [nIndex,[sHeading]] of aVisible.entries())sHtml+=`<li><button type="button" data-ft-guide-target="${nIndex}">${fnEsc(fnTr(sHeading))}</button></li>`;
  sHtml+=`</ol><p data-ft-guide-empty role="status" hidden>${fnEsc(fnTr('No matching chapters.'))}</p></nav>`;
 }
 for(const [nIndex,[sHeading,aParagraphs]] of aVisible.entries()){
  sHtml+=`<section data-ft-guide-chapter="${nIndex}"><h3>${fnEsc(fnTr(sHeading))}</h3>`;
  for(const sParagraph of aParagraphs)sHtml+='<p>'+fnEsc(fnTr(sParagraph))+'</p>';
  if(sHeading==='Verification marks')sHtml+=verificationLegendMarkup();
  if(sHeading==='Crossings and junctions')sHtml+=crossingLegendMarkup(normalizeRelationshipCrossing(oTreePrefs.relationshipCrossing));
  sHtml+='</section>';
 }
 return sHtml+'</div>';
}
let oGuideController=null;
/** @brief Zobrazí celou příručku v samostatném dialogu nad stávajícím oknem. @returns {void} Zachová rozepsaný formulář. */
function openUserGuide(){
 if(oGuideController)return;
 const hBody=document.createElement('div');hBody.className='hc-familytree-core-dialog-body hc-ft-guide-body';hBody.innerHTML=userGuideMarkup();
 for(const [sKind,sColor] of Object.entries(normalizeVerificationColors(oTreePrefs.verificationColors)))hBody.style.setProperty('--hc-ft-verified-'+sKind,sColor);
 for(const [sKind,sColor] of Object.entries(normalizeRelationshipColors(oTreePrefs.relationshipColors)))hBody.style.setProperty('--hc-ft-link-'+sKind,sColor);
 const hUnderlying=typeof oDialogController!=='undefined'?oDialogController?.element:null;
 const bWasInert=!!hUnderlying?.inert;
 const oOpened=oCore.dialogs.open({title:fnTr('User guide'),content:hBody,size:'large',closeLabel:fnTr('Close')});
 oGuideController=oOpened;
 if(hUnderlying)hUnderlying.inert=true;
 /** @brief Obnoví dostupnost původního okna a fokusu. @returns {void} */
 oOpened.closed.then(()=>{if(hUnderlying){hUnderlying.inert=bWasInert;hUnderlying.querySelector('[data-ft-guide-shortcut]:not([hidden])')?.focus();}if(oGuideController===oOpened)oGuideController=null;});
 bindGuideNavigation(hBody);
}
/** @brief Zapojí hledání a obsah celé příručky. @param {HTMLElement} hBody Obsah dialogu. @returns {void} */
function bindGuideNavigation(hBody){
 const hSearch=hBody.querySelector('[data-ft-guide-search]');
 const aChapters=[...hBody.querySelectorAll('[data-ft-guide-chapter]')];
 const aLinks=[...hBody.querySelectorAll('[data-ft-guide-target]')];
 /** @brief Posune obsah na vybranou kapitolu. @param {HTMLElement} hLink Tlačítko kapitoly. @returns {void} */
 for(const hLink of aLinks)hLink.onclick=()=>aChapters[Number(hLink.dataset.ftGuideTarget)]?.scrollIntoView({block:'start'});
 if(hSearch)hSearch.oninput=/** @h05-inline @brief Filtruje kapitoly podle uživatelského dotazu. @returns {void} */()=>{
  const sQuery=hSearch.value.trim().toLocaleLowerCase();let nMatches=0;
  for(const [nIndex,hChapter] of aChapters.entries()){
   const bMatch=hChapter.textContent.toLocaleLowerCase().includes(sQuery);hChapter.hidden=!bMatch;aLinks[nIndex].closest('li').hidden=!bMatch;if(bMatch)nMatches++;
  }
  hBody.querySelector('[data-ft-guide-empty]').hidden=nMatches!==0;
 };
}
/** @brief Přidá jednotné tlačítko plné příručky do záhlaví okna. @param {HTMLElement} hHeader Záhlaví dialogu. @returns {void} */
function attachGuideShortcut(hHeader){
 if(!hHeader||hHeader.querySelector('[data-ft-guide-shortcut]'))return;
 const hButton=document.createElement('button');hButton.type='button';hButton.className='hc-ft-guide-shortcut';hButton.dataset.ftGuideShortcut='';hButton.title=fnTr('User guide');hButton.setAttribute('aria-label',fnTr('User guide'));hButton.textContent='📖';hButton.hidden=oTreePrefs.showGuideShortcuts===false;hButton.onclick=openUserGuide;
 hHeader.insertBefore(hButton,hHeader.querySelector('.hc-shared-app-core-dialog__close'));
}
/** @brief Aktualizuje viditelnost přímých odkazů, nikoli globální nabídky. @returns {void} */
function syncGuideShortcuts(){
 for(const hControl of document.querySelectorAll('[data-ft-guide-shortcut],.hc-ft-context-help'))hControl.hidden=oTreePrefs.showGuideShortcuts===false;
}
/** @brief Uloží osobní volbu tlačítek příručky. @param {HTMLInputElement} hControl Přepínač. @returns {Promise<void>} Serverové preference. */
async function saveGuideShortcuts(hControl){
 hControl.disabled=true;
 try{const oUpdated=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({showGuideShortcuts:hControl.checked})});oTreePrefs.showGuideShortcuts=oUpdated.showGuideShortcuts!==false;syncGuideShortcuts();fnToast(fnTr('View preference saved.'),'success');}
 catch(oError){fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}
 finally{hControl.checked=oTreePrefs.showGuideShortcuts!==false;hControl.disabled=false;}
}
const oDefaultVerificationColors=Object.freeze({official:'#207247',testimony:'#2563b8',other:'#646b75'});
const oVerificationLabels=Object.freeze({official:'Verified by official evidence',testimony:'Verified by personal testimony',other:'Verified by mixed or other evidence'});
/** Ověří osobní paletu hvězdiček. @param {object} oColors Uložené barvy. @returns {object} Bezpečné barvy. */
function normalizeVerificationColors(oColors){
 const oResult={...oDefaultVerificationColors};
 for(const sKind of Object.keys(oResult))if(typeof oColors?.[sKind]==='string'&&/^#[a-fA-F0-9]{6}$/.test(oColors[sKind]))oResult[sKind]=oColors[sKind].toLowerCase();
 return oResult;
}
/** Nastaví barvy v aplikaci. @param {object} oColors Osobní paleta. @returns {void} CSS proměnné. */
function applyVerificationColors(oColors){for(const [sKind,sColor] of Object.entries(normalizeVerificationColors(oColors)))oRoot.style.setProperty('--hc-ft-verified-'+sKind,sColor);}
/** Vytvoří samostatné nastavení hvězdiček. @returns {string} HTML. */
function verificationColorsPanel(){
 const oColors=normalizeVerificationColors(oTreePrefs.verificationColors),aFields=[];
 for(const [sKind,sLabel] of Object.entries(oVerificationLabels))aFields.push(`<label><span>${fnEsc(fnTr(sLabel))}</span><input type="color" data-ft-verification-color="${sKind}" value="${oColors[sKind]}"></label>`);
 return `<div class="hc-familytree-settings-card"><h3>${fnEsc(fnTr('Verification mark colors'))}</h3><fieldset id="hc-ft-verification-colors" class="hc-ft-relationship-colors">${aFields.join('')}<div class="hc-ft-relationship-color-actions"><button type="button" data-ft-verification-save>${fnEsc(fnTr('Save'))}</button><button type="button" data-ft-verification-reset>${fnEsc(fnTr('Reset to defaults'))}</button></div></fieldset></div>`;
}
/** Připojí uložení a obnovu osobních barev. @param {HTMLElement} hPanel Ovladače. @returns {void} Události. */
function bindVerificationColors(hPanel){
 if(!hPanel)return;
 const aControls=[...hPanel.querySelectorAll('[data-ft-verification-color]')];
 /** Uloží barvy na server. @param {object} oColors Paleta. @returns {Promise<void>} Zápis. */
 async function saveVerification(oColors){
  hPanel.disabled=true;
  try{const oUpdated=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({verificationColors:normalizeVerificationColors(oColors)})});
   oTreePrefs.verificationColors=normalizeVerificationColors(oUpdated.verificationColors);applyVerificationColors(oTreePrefs.verificationColors);
   for(const hControl of aControls)hControl.value=oTreePrefs.verificationColors[hControl.dataset.ftVerificationColor];
   fnToast(fnTr('View preference saved.'),'success');
  }catch(oError){fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}finally{hPanel.disabled=false;}
 }
 /** Uloží výběr. @returns {Promise<void>} Zápis. */
 hPanel.querySelector('[data-ft-verification-save]').onclick=()=>{const oColors={};for(const hControl of aControls)oColors[hControl.dataset.ftVerificationColor]=hControl.value;return saveVerification(oColors);};
 /** Obnoví výchozí paletu. @returns {Promise<void>} Zápis. */
 hPanel.querySelector('[data-ft-verification-reset]').onclick=()=>saveVerification(oDefaultVerificationColors);
}
const oDefaultRelationshipColors=Object.freeze({parent:'#537bc9',branch:'#537bc9',siblings:'#c1802b',partner:'#37a574',challenged:'#537bc9'});
/**
 * Ověří barvy z uživatelské konfigurace. @param {object} oColors Uložená paleta.
 * @returns {object} Úplná bezpečná paleta, bez změny vstupu.
 */
function normalizeRelationshipColors(oColors){
 const oResult={...oDefaultRelationshipColors};
 for(const sKind of Object.keys(oResult)){
  const oColor=oColors?.[sKind];
  if(typeof oColor==='string'&&/^#[a-fA-F0-9]{6}$/.test(oColor))oResult[sKind]=oColor.toLowerCase();
 }
 return oResult;
}
/**
 * Změní barvy živého SVG a legendy přes CSS proměnné.
 * @param {object} oColors Paleta uživatele. @returns {void} Mění pouze styly kořene aplikace.
 */
function applyRelationshipColors(oColors){
 const oPalette=normalizeRelationshipColors(oColors);
 for(const [sKind,sColor] of Object.entries(oPalette))oRoot.style.setProperty('--hc-ft-link-'+sKind,sColor);
}
const oRelationshipDashes=Object.freeze({solid:'none',dash:'10 5',dot:'2 5',dashdot:'12 4 2 4',dashdotdot:'12 4 2 4 2 4'});
const oDefaultRelationshipMono=Object.freeze({parent:'solid',branch:'solid',siblings:'dash',partner:'dashdot',challenged:'dot'});
const oRelationshipStyleLabels=Object.freeze({solid:'Solid line',dash:'Dashed line',dot:'Dotted line',dashdot:'Dash-dot line',dashdotdot:'Dash-dot-dot line'});
const oRelationshipCrossLabels=Object.freeze({classic:'Classic crossings',gap:'Crossing gaps',arc:'Crossing bridges',dot:'Junction dots'});
const aRelationshipFields=[['parent','Parent link'],['branch','Shared child-parent branch'],['siblings','Siblings'],['partner','Partnership'],['challenged','Challenged parent link']];
/** Ověří styly tisku. @param {object} oStyles Uložené styly. @returns {object} Úplná mapa povolených stylů. */
function normalizeRelationshipMono(oStyles){
 const oResult={...oDefaultRelationshipMono};
 for(const sKind of Object.keys(oResult))if(typeof oStyles?.[sKind]==='string'&&Object.hasOwn(oRelationshipDashes,oStyles[sKind]))oResult[sKind]=oStyles[sKind];
 return oResult;
}
/** Ověří režim křížení. @param {string} sMode Uložený režim. @returns {string} Povolený režim nebo klasický. */
/** Automatic layout modes of the classic tree. */
const oLayoutModeLabels=Object.freeze({classic:'Classic layout',couples:'Couples centred over their children'});
/** Vrátí platný režim rozložení. @param {string} sMode Režim. @returns {string} Platný režim. */
function normalizeLayoutMode(sMode){return typeof sMode==='string'&&Object.hasOwn(oLayoutModeLabels,sMode)?sMode:'classic';}
/** @returns {boolean} True when the couple-aware layout is selected. */
function couplesLayoutEnabled(){return typeof oTreePrefs!=='undefined'&&normalizeLayoutMode(oTreePrefs.layoutMode)==='couples';}
/** Vytvoří kartu nastavení rozložení. @returns {string} HTML karty. */
function layoutModePanel(){
 return `<div class="hc-familytree-settings-card"><h3>${fnEsc(fnTr('Automatic layout'))}</h3><fieldset id="hc-ft-layout-mode"><label>${fnEsc(fnTr('Layout of the classic tree'))}<select data-ft-layout-mode>${relationshipOptions(oLayoutModeLabels,normalizeLayoutMode(oTreePrefs.layoutMode))}</select></label><p class="hc-familytree-hint">${fnEsc(fnTr('Couples centred: partners side by side, each couple centred over its children and families spaced apart. Saved card positions stay as offsets from the automatic layout.'))}</p></fieldset></div>`;
}
/** Uloží režim rozložení a strom překreslí. @param {HTMLElement|null} hPanel Karta. @returns {void} */
function bindLayoutMode(hPanel){
 if(!hPanel)return;
 const hSelect=hPanel.querySelector('[data-ft-layout-mode]');
 hSelect.onchange=async()=>{
  hPanel.disabled=true;
  try{
   const oUpdated=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({layoutMode:normalizeLayoutMode(hSelect.value)})});
   oTreePrefs.layoutMode=normalizeLayoutMode(oUpdated.layoutMode);hSelect.value=oTreePrefs.layoutMode;
   oCpCardW.clear();nCpRelayouts=0;
   if(typeof render==='function')render();
   fnToast(fnTr('View preference saved.'),'success');
  }catch(oError){hSelect.value=normalizeLayoutMode(oTreePrefs.layoutMode);fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}
  finally{hPanel.disabled=false;}
 };
}
function normalizeRelationshipCrossing(sMode){return typeof sMode==='string'&&Object.hasOwn(oRelationshipCrossLabels,sMode)?sMode:'classic';}
/** Určí typ spojnice s předností zpochybnění. @param {Element} hGroup Skupina. @returns {string} Klíč typu. */
function relationshipKind(hGroup){
 for(const sKind of ['challenged','partner','siblings','branch'])if(hGroup.classList.contains(sKind))return sKind;
 return 'parent';
}
/** Určí barvu tisku. @param {Element} hGroup Skupina. @param {object} oColors Paleta. @returns {string} Barva. */
function relationshipPrintColor(hGroup,oColors){return normalizeRelationshipColors(oColors)[relationshipKind(hGroup)];}
/** Vytvoří volby stylu s lokalizací. @param {object} oLabels Mapa klíčů. @param {string} sSelected Vybraný klíč. @returns {string} HTML voleb. */
function relationshipOptions(oLabels,sSelected){
 const aOptions=[];for(const [sKey,sLabel] of Object.entries(oLabels))aOptions.push(`<option value="${sKey}"${sKey===sSelected?' selected':''}>${fnEsc(fnTr(sLabel))}</option>`);return aOptions.join('');
}
/** Vytvoří osobní nastavení. @param {object} oColors Paleta. @returns {string} HTML dialogu. */
function relationshipColorsPanel(oColors){
 const oPalette=normalizeRelationshipColors(oColors),oMono=normalizeRelationshipMono(oTreePrefs.relationshipMono),sCross=normalizeRelationshipCrossing(oTreePrefs.relationshipCrossing);
 const aControls=[];
 for(const [sKind,sLabel] of aRelationshipFields){
  aControls.push(`<div class="hc-ft-relationship-row"><label><span>${fnEsc(fnTr(sLabel))}</span><input aria-label="${fnEsc(fnTr(sLabel)+' – '+fnTr('Color'))}" type="color" data-ft-relationship-color="${sKind}" value="${oPalette[sKind]}"></label><label><span>${fnEsc(fnTr('Black and white'))}</span><select data-ft-relationship-mono="${sKind}" aria-label="${fnEsc(fnTr(sLabel)+' – '+fnTr('Black and white'))}">${relationshipOptions(oRelationshipStyleLabels,oMono[sKind])}</select></label><svg class="hc-ft-line-sample" viewBox="0 0 120 12" aria-hidden="true"><line data-ft-mono-sample="${sKind}" x1="2" y1="6" x2="118" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="${oRelationshipDashes[oMono[sKind]]}"/></svg></div>`);
 }
 return `<div class="hc-familytree-settings-card"><h3>${fnEsc(fnTr('Relationship colors and line styles'))}</h3><fieldset id="hc-ft-relationship-colors" class="hc-ft-relationship-colors"><div class="hc-ft-relationship-color-fields">${aControls.join('')}</div><label>${fnEsc(fnTr('Crossing and junction style'))}<select data-ft-relationship-crossing>${relationshipOptions(oRelationshipCrossLabels,sCross)}</select></label><svg class="hc-ft-crossing-sample" viewBox="0 0 200 70" aria-hidden="true"><g data-ft-crossing-sample fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg><p class="hc-familytree-hint">${fnEsc(fnTr('Personal colors apply to the classic tree, legend and color printing.'))} ${fnEsc(fnTr('Line styles apply only to black and white printing.'))}</p><div class="hc-ft-relationship-color-actions"><button type="button" data-ft-color-save>${fnEsc(fnTr('Save'))}</button><button type="button" data-ft-color-reset>${fnEsc(fnTr('Reset to defaults'))}</button></div></fieldset></div>`;
}
/** Aktualizuje ukázky před uložením. @param {HTMLElement} hPanel Ovládací sekce. @returns {void} Pouze náhled. */
function refreshRelationshipSamples(hPanel){
 for(const hControl of hPanel.querySelectorAll('[data-ft-relationship-mono]'))hPanel.querySelector(`[data-ft-mono-sample="${hControl.dataset.ftRelationshipMono}"]`).setAttribute('stroke-dasharray',oRelationshipDashes[hControl.value]||'none');
 const sMode=normalizeRelationshipCrossing(hPanel.querySelector('[data-ft-relationship-crossing]').value);
 hPanel.querySelector('[data-ft-crossing-sample]').innerHTML=relationshipModeSample(sMode);
}
/** Vytvoří schematickou ukázku nezávislého křížení a skutečné odbočky. @param {string} sMode Režim. @returns {string} SVG. */
function relationshipModeSample(sMode){
 const sHorizontal=sMode==='gap'?'M 10 35 H 42 M 58 35 H 90':sMode==='arc'?'M 10 35 H 42 A 8 8 0 0 1 58 35 H 90':'M 10 35 H 90';
 const sVertical=sMode==='arc'?'M 50 8 V 24 M 50 30 V 62':'M 50 8 V 62';
 return `<path d="${sVertical} ${sHorizontal} M 115 35 H 185 M 150 35 V 62"/>${sMode==='dot'?'<circle cx="150" cy="35" r="4" fill="currentColor" stroke="none"/>':''}`;
}
/** @brief Vytvoří samostatný přehled všech režimů křížení a skutečných spojů. @param {string} sMode Aktivní režim. @returns {string} Bezpečné HTML a SVG. */
function crossingLegendMarkup(sMode){
 const oDescriptions={classic:"Classic crossings: lines cross without an additional mark. A crossing alone does not establish a relationship.",gap:"Crossing gaps: a small gap distinguishes independent crossing lines; actual junctions remain connected.",arc:"Crossing bridges: an arc passes over another independent line. It is not a connection.",dot:"Junction dots: a filled dot marks an actual branch connection; independent crossings have no dot. This dot is not an evidence mark."};
 let sHtml='<section class="hc-ft-crossing-legend"><strong>'+fnEsc(fnTr('Crossings and junctions'))+'</strong>';
 for(const [sKey,sLabel] of Object.entries(oRelationshipCrossLabels)){
  sHtml+=`<div data-ft-crossing-choice="${sKey}" ${sKey===sMode?'aria-current="true"':''}><svg viewBox="0 0 200 70" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3">${relationshipModeSample(sKey)}</g></svg><span><b>${fnEsc(fnTr(sLabel))}${sKey===sMode?' ✓':''}</b><small>${fnEsc(fnTr(oDescriptions[sKey]))}</small></span></div>`;
 }
 return sHtml+'</section>';
}
/** Aktualizuje vysvětlení všech režimů v živé legendě. @returns {void} Pouze DOM. */
function refreshRelationshipLegend(){
 const hMode=oRoot.querySelector('[data-ft-legend-mode]');if(!hMode)return;
 hMode.innerHTML=crossingLegendMarkup(normalizeRelationshipCrossing(oTreePrefs.relationshipCrossing));hMode.hidden=false;
}
/** Zapojí osobní nastavení. @param {HTMLElement} hPanel Ovládací sekce. @returns {void} Váže události a uložení. */
function bindRelationshipColors(hPanel){
 if(!hPanel)return;
 const aControls=[...hPanel.querySelectorAll('[data-ft-relationship-color]')],aMono=[...hPanel.querySelectorAll('[data-ft-relationship-mono]')],hCross=hPanel.querySelector('[data-ft-relationship-crossing]');
 /** Uloží všechny volby jedním požadavkem. @param {object} oColors Barvy. @param {object} oMono Styly. @param {string} sCross Režim. @returns {Promise<void>} Zápis. */
 async function saveColors(oColors,oMono,sCross){
  hPanel.disabled=true;
  try{
   const oUpdated=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({relationshipColors:normalizeRelationshipColors(oColors),relationshipMono:normalizeRelationshipMono(oMono),relationshipCrossing:normalizeRelationshipCrossing(sCross)})});
   oTreePrefs.relationshipColors=normalizeRelationshipColors(oUpdated.relationshipColors);oTreePrefs.relationshipMono=normalizeRelationshipMono(oUpdated.relationshipMono);oTreePrefs.relationshipCrossing=normalizeRelationshipCrossing(oUpdated.relationshipCrossing);
   applyRelationshipColors(oTreePrefs.relationshipColors);refreshRelationshipLegend();
   for(const hControl of aControls)hControl.value=oTreePrefs.relationshipColors[hControl.dataset.ftRelationshipColor];
   for(const hControl of aMono)hControl.value=oTreePrefs.relationshipMono[hControl.dataset.ftRelationshipMono];
   hCross.value=oTreePrefs.relationshipCrossing;refreshRelationshipSamples(hPanel);
   if(typeof scheduleConnections==='function')scheduleConnections();
   fnToast(fnTr('View preference saved.'),'success');
  }catch(oError){fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}
  finally{hPanel.disabled=false;}
 }
 /** Uloží hodnoty ovladačů. @returns {Promise<void>} Zápis. */
 hPanel.querySelector('[data-ft-color-save]').onclick=()=>{
  const oColors={},oMono={};for(const hControl of aControls)oColors[hControl.dataset.ftRelationshipColor]=hControl.value;for(const hControl of aMono)oMono[hControl.dataset.ftRelationshipMono]=hControl.value;
  return saveColors(oColors,oMono,hCross.value);
 };
 /** Obnoví výchozí hodnoty. @returns {Promise<void>} Zápis. */
 hPanel.querySelector('[data-ft-color-reset]').onclick=()=>saveColors(oDefaultRelationshipColors,oDefaultRelationshipMono,'classic');
 /** Aktualizuje ukázku. @returns {void} Lokální náhled. */
 hPanel.addEventListener('change',()=>refreshRelationshipSamples(hPanel));refreshRelationshipSamples(hPanel);
}
// RELATIONSHIP_COLORS_END
// CZ: Pohled a počet generací jsou osobní preference ukládané na serveru Nextcloudu.
let bRadialView=false,nRadialGenerations=4,nRadialCenterId=0,sRadialDetailSide='right',bViewPreferenceInitialized=false;
let nRadialRotationAngle=0,oRadialRightWheelGesture=null;
let oRadialRotationSaveQueue=Promise.resolve();
// CZ: Navigace a profil tvoří dvě alternativní pracovní plochy, nikoli trvale otevřené sloupce.
let sStartupScreen='navigator',bPersonScreen=false,nActivePersonId=0,bPersonExplicitlySelected=false;

let bTreeOrderBusy=false,nDraggingTreeId=0,oTouchTreeDrag=null;
const oSelectedIds=new Set();
const oLayoutHistory=new Map();let bLayoutBusy=false;
//*****************************************************************************
/**
 * @brief Zpracuje signature v uživatelském rozhraní FamilyTree.
 * @param {object} oTreeState Vstupní hodnota treeState; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function layoutSignature(oTreeState) {
    return [oTreeState.tree.root_person_id,
        oTreeState.people.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPerson Hodnota oPerson předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPerson => +oPerson.id).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA Hodnota oA předaná callbacku.
 * @param {unknown} oB Hodnota oB předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA, oB) => oA - oB).join(','),
        oTreeState.relationships.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oRelation Hodnota oRelation předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oRelation => [oRelation.id, oRelation.type, oRelation.person1_id, oRelation.person2_id].join(':')).sort().join(',')].join('|');
}
//*****************************************************************************
/**
 * @brief Zpracuje historii for v uživatelském rozhraní FamilyTree.
 * @param {number} nTreeId Vstupní hodnota treeId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {object} oTreeState2 Vstupní hodnota treeState; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function layoutHistoryFor(nTreeId, oTreeState2) {
    if (!oTreeState2)
        return null;
    const oSignature = layoutSignature(oTreeState2);
    let oHistory = oLayoutHistory.get(nTreeId);
    if (!oHistory || oHistory.signature !== oSignature) {
        oHistory = { signature: oSignature, undo: [], redo: [] };
        oLayoutHistory.set(nTreeId, oHistory);
    }
    return oHistory;
}
//*****************************************************************************
/**
 * @brief Vrátí aktuální rozložení historii v uživatelském rozhraní FamilyTree.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function currentLayoutHistory() { return layoutHistoryFor(nCurrent, oState); }
//*****************************************************************************
/**
 * @brief Aktualizuje historii buttons v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function updateHistoryButtons(){
 const oHistory2=currentLayoutHistory(),bEditable=!!oState?.canEdit&&!bLayoutBusy;
 const hUndo=oRoot.querySelector('[data-action="undo-layout"]'),hRedo=oRoot.querySelector('[data-action="redo-layout"]');
 if(hUndo)hUndo.disabled=!bEditable||!oHistory2?.undo.length;
 if(hRedo)hRedo.disabled=!bEditable||!oHistory2?.redo.length;
}
//*****************************************************************************
/**
 * @brief Zaznamená rozložení change v uživatelském rozhraní FamilyTree.
 * @param {unknown} oBefore Vstupní hodnota before; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oAfter Vstupní hodnota after; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nTreeId2 Vstupní hodnota treeId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {object} oTreeState3 Vstupní hodnota treeState; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function recordLayoutChange(oBefore, oAfter, nTreeId2 = nCurrent, oTreeState3 = oState) {
    if (!oBefore.length)
        return;
    const oHistory3 = layoutHistoryFor(nTreeId2, oTreeState3);
    if (!oHistory3)
        return;
    oHistory3.undo.push({ before: oBefore, after: oAfter });
    if (oHistory3.undo.length > 50)
        oHistory3.undo.shift();
    oHistory3.redo.length = 0;
    updateHistoryButtons();
}
//*****************************************************************************
/**
 * @brief Zpracuje rozložení positions v uživatelském rozhraní FamilyTree.
 * @param {Array<unknown>} aPositions Vstupní hodnota positions; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nTreeId3 Vstupní hodnota treeId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function persistLayoutPositions(aPositions, nTreeId3 = nCurrent) {
    if (aPositions.length === 1)
        await fnApi('/api/people/' + aPositions[0].id + '/position', { method: 'PUT', body: JSON.stringify(aPositions[0]) });
    else if (aPositions.length > 1)
        await fnApi('/api/trees/' + nTreeId3 + '/positions', { method: 'POST', body: JSON.stringify({ positions: aPositions }) });
}
//*****************************************************************************
/**
 * @brief Zpracuje rozložení historii v uživatelském rozhraní FamilyTree.
 * @param {unknown} oDirection Vstupní hodnota direction; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function travelLayoutHistory(oDirection) {
    if (!oState?.canEdit || bLayoutBusy)
        return;
    const oHistory4 = currentLayoutHistory(), oFrom = oDirection === 'undo' ? oHistory4.undo : oHistory4.redo;
    if (!oFrom.length)
        return;
    const oChange = oFrom.at(-1), oExpected = oDirection === 'undo' ? oChange.after : oChange.before, oPositions = oDirection === 'undo' ? oChange.before : oChange.after;
    if (oExpected.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oItem Hodnota oItem předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oItem => { const oPerson2 = byId(oItem.id); return !oPerson2 || (+oPerson2.layout_x || 0) !== oItem.x || (+oPerson2.layout_y || 0) !== oItem.y; })) {
        oHistory4.undo.length = 0;
        oHistory4.redo.length = 0;
        updateHistoryButtons();
        fnToast(fnTr("Card positions have changed. Reload the tree."), 'warning');
        return;
    }
    const nTreeAtStart = nCurrent, oTreeState4 = oState;
    bLayoutBusy = true;
    updateHistoryButtons();
    try {
        await persistLayoutPositions(oPositions, nTreeAtStart);
        for (const oItem2 of oPositions) {
            const oPerson3 = oTreeState4.people.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {string} sValue2 Hodnota sValue2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sValue2 => +sValue2.id === oItem2.id);
            oPerson3.layout_x = oItem2.x;
            oPerson3.layout_y = oItem2.y;
        }
        oFrom.pop();
        (oDirection === 'undo' ? oHistory4.redo : oHistory4.undo).push(oChange);
        if (nCurrent === nTreeAtStart) {
            if (oState === oTreeState4)
                render();
            else
                await selectTree(nTreeAtStart);
        }
    }
    catch (oError2) {
        fnToast(fnTr("Could not restore card positions: ") + oError2.message, 'error');
    }
    finally {
        bLayoutBusy = false;
        updateHistoryButtons();
    }
}
document.addEventListener('keydown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oEvent Hodnota oEvent předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oEvent=>{
 if(!(oEvent.ctrlKey||oEvent.metaKey)||oEvent.altKey||!oState?.canEdit||oDialogController)return;
 const oTarget=oEvent.target;
 if(oTarget!==document.body&&!oRoot.contains(oTarget))return;
 if(oTarget.closest?.('input, textarea, select, [contenteditable], [role="textbox"]'))return;
 const sKey3=oEvent.key.toLowerCase(),oDirection2=sKey3==='z'?(oEvent.shiftKey?'redo':'undo'):sKey3==='y'&&!oEvent.shiftKey?'redo':null;
 if(oDirection2&&!bLayoutBusy&&(oDirection2==='undo'?currentLayoutHistory().undo:currentLayoutHistory().redo).length){
  oEvent.preventDefault();void travelLayoutHistory(oDirection2);
 }
});
// PRINT_REPORTS_START
const oPrintPaperSizes=Object.freeze({A4:[210,297],A3:[297,420],A2:[420,594],A1:[594,841],A0:[841,1189]});
let oPrintMeasureContext=null;
/**
 * Vytvoří SVG prvek s pevnými atributy a bezpečným textem.
 * @param {string} sTag Název SVG prvku z kódu. @param {object} oAttrs Atributy.
 * @param {string} sText Volitelný text. @returns {SVGElement} Nový prvek; bez síťových či DB operací.
 */
function printSvg(sTag,oAttrs={},sText=''){
 const hSvg=document.createElementNS('http://www.w3.org/2000/svg',sTag);
 for(const [sKey,oValue] of Object.entries(oAttrs))hSvg.setAttribute(sKey,String(oValue));
 if(sText)hSvg.textContent=sText;
 return hSvg;
}
/**
 * Vytvoří jednořádkový popisek; dlouhý text zůstane celý, pouze se přizpůsobí šířce.
 * @param {string} sText Text osoby či nadpisu. @param {object} oAttrs SVG atributy.
 * @param {number} nWidth Dostupná šířka. @returns {SVGElement} Text bez změn dat.
 */
function printText(sText,oAttrs,nWidth){
 const hText=printSvg('text',oAttrs,String(sText??''));
 const oContext=oPrintMeasureContext||(oPrintMeasureContext=document.createElement('canvas').getContext('2d'));
 if(oContext){
  oContext.font=`${oAttrs['font-weight']||400} ${oAttrs['font-size']||14}px Arial`;
  if(oContext.measureText(hText.textContent).width>nWidth){hText.setAttribute('textLength',String(nWidth));hText.setAttribute('lengthAdjust','spacingAndGlyphs');}
 }
 return hText;
}
/**
 * Změří skutečný obsah tiskového SVG v jeho vlastních souřadnicích, včetně popisků.
 * @param {SVGElement} hChart Hotový tiskový graf. @returns {object|null} Rozsah s ochranným okrajem.
 * Vedlejší účinky: dočasně připojí kopii SVG mimo viditelnou plochu; vždy ji odstraní.
 */
function measurePrintBounds(hChart){
 const hMeasure=hChart.cloneNode(true);
 hMeasure.setAttribute('font-family','Arial, sans-serif');
 hMeasure.setAttribute('aria-hidden','true');
 hMeasure.style.cssText='position:fixed;left:-100000px;top:0;visibility:hidden;pointer-events:none;';
 document.body.append(hMeasure);
 try{
  const oBox=hMeasure.getBBox(),nPad=8;
  if(![oBox.x,oBox.y,oBox.width,oBox.height].every(Number.isFinite)||oBox.width<=0||oBox.height<=0)return null;
  return {nX:oBox.x-nPad,nY:oBox.y-nPad,nWidth:oBox.width+2*nPad,nHeight:oBox.height+2*nPad};
 }catch(oError){return null;}finally{hMeasure.remove();}
}
/**
 * Vloží již načtený portrét do soukromého SVG jako samostatný obrázek; nevyžaduje síť.
 * @param {HTMLImageElement|null} hPhoto Obrázek živé karty.
 * @returns {string} PNG data URL nebo prázdný řetězec při nedostupnosti/omezení CORS. Pouze paměť.
 */
function printPortrait(hPhoto){
 if(!hPhoto?.complete||!hPhoto.naturalWidth||!hPhoto.naturalHeight)return '';
 try{
  const hBuffer=document.createElement('canvas'),nRatio=Math.min(1,256/Math.max(hPhoto.naturalWidth,hPhoto.naturalHeight));
  hBuffer.width=Math.max(1,Math.round(hPhoto.naturalWidth*nRatio));hBuffer.height=Math.max(1,Math.round(hPhoto.naturalHeight*nRatio));
  hBuffer.getContext('2d').drawImage(hPhoto,0,0,hBuffer.width,hBuffer.height);
  return hBuffer.toDataURL('image/png');
 }catch(oError){return '';}
}
/**
 * Vykreslí kartu v původních souřadnicích s portrétem, stavem ověření a plnými texty.
 * @param {HTMLElement} hCard Živá karta. @param {object} oPerson Data osoby.
 * @param {object} oBox Souřadnice karty. @param {boolean} bRoot Kořenová osoba.
 * @returns {object} Vektorová skupina a příznak nedostupného portrétu; bez změn živého DOM.
 */
function printOriginalCard(hCard,oPerson,oBox,bRoot){
 const {nX,nY,nW,nH}=oBox,hGroup=printSvg('g',{'data-print-card':'original'}),oStyle=getComputedStyle(hCard);
 const nRadius=Math.min(nH/2,parseFloat(oStyle.borderRadius)||12),nBorder=parseFloat(oStyle.borderTopWidth)||2;
 hGroup.append(printSvg('rect',{x:nX,y:nY,width:nW,height:nH,rx:nRadius,fill:'#fff',stroke:bRoot?'#47705a':'#d6d6cb','stroke-width':nBorder}));
 const nPad=Math.min(9,nW/10),nAvatar=Math.min(52,nH-2*nPad,nW/3),nAx=nX+nPad,nAy=nY+(nH-nAvatar)/2;
 const hAvatar=printSvg('g',{'data-print-avatar':'true'}),hPhoto=hCard.querySelector('img'),sPhoto=printPortrait(hPhoto);
 hAvatar.append(printSvg('circle',{cx:nAx+nAvatar/2,cy:nAy+nAvatar/2,r:nAvatar/2,fill:'#ecebe4',stroke:'none'}));
 if(sPhoto)hAvatar.append(printSvg('image',{x:nAx,y:nAy,width:nAvatar,height:nAvatar,href:sPhoto,preserveAspectRatio:'xMidYMid meet'}));
 else hAvatar.append(printSvg('text',{x:nAx+nAvatar/2,y:nAy+nAvatar*.70,'text-anchor':'middle','font-size':Math.min(28,nAvatar*.55)},hCard.querySelector('.hc-familytree-avatar')?.textContent|| (oPerson.gender==='female'?'👩':oPerson.gender==='male'?'👨':'👤')));
 hGroup.append(hAvatar);
 const hName=hCard.querySelector('strong'),hYears=hCard.querySelector('small'),hBadge=hCard.querySelector('.hc-familytree-evidence-badge');
 const nFont=parseFloat(hName?getComputedStyle(hName).fontSize:'14')||14,nSmall=parseFloat(hYears?getComputedStyle(hYears).fontSize:'12')||12;
 const nTextX=nAx+nAvatar+10,nTextY=nY+nH/2-3,nBadge=18,nBadgeX=nX+nW-nPad-nBadge/2;
 const sName=(String(oPerson.given_name||'')+' '+String(oPerson.surname||'')).trim()||fnTr('Unknown person');
 const hText=printSvg('g',{'data-print-text':'true','data-full-x':nX+nPad,'data-photo-x':nTextX,'data-right':nX+nW-nPad});
 hText.append(printText(sName,{x:nTextX,y:nTextY,fill:'#222','font-size':nFont,'font-weight':700,'data-print-name':'true'},Math.max(1,nX+nW-nPad-nTextX-(hBadge?23:0))),printText(String(years(oPerson)||oPerson.birth_place||''),{x:nTextX,y:nTextY+nSmall+6,fill:'#666','font-size':nSmall},Math.max(1,nX+nW-nPad-nTextX)));
 hGroup.append(hText);
 if(hBadge){
  const oBadgeStyle=getComputedStyle(hBadge),hMark=printSvg('g',{'data-print-badge':'true'});
  hMark.append(printSvg('circle',{cx:nBadgeX,cy:nTextY-4,r:nBadge/2,fill:oBadgeStyle.backgroundColor,stroke:'none'}),printSvg('text',{x:nBadgeX,y:nTextY,'text-anchor':'middle','font-size':13,'font-weight':700,fill:oBadgeStyle.color},hBadge.textContent));hGroup.append(hMark);
 }
 return {hGroup,bMissing:!!hPhoto&&!sPhoto};
}
/**
 * Zachytí aktuální kruh nebo celý klasický strom v souřadnicích nezávislých na zoomu.
 * @returns {object|null} Soukromý vektorový snímek v paměti. Pouze čtení; žádné nové požadavky ani zápisy dat.
 */
function capturePrintChart(){
 if(!oState?.people?.length)return null;
 const hCanvas=fnValue('hc-familytree-canvas'),hRadial=hCanvas.querySelector('.hc-ft-radial-svg');
 if(bRadialView){
  if(!hRadial)return null;
  const hChart=hRadial.cloneNode(true),oView=hRadial.viewBox.baseVal;
  // Předejít kolizím ID textPath mezi živým kruhem a náhledem.
  for(const hId of hChart.querySelectorAll('[id]'))hId.id='hc-ft-print-'+hId.id;
  for(const hTextPath of hChart.querySelectorAll('textPath')){
   const sHref=hTextPath.getAttribute('href')||'';
   if(sHref.startsWith('#'))hTextPath.setAttribute('href','#hc-ft-print-'+sHref.slice(1));
  }
  const bColored=hRadial.dataset.colors!=='original';
  let nSector=0;
  for(const hGroup of hChart.querySelectorAll('.hc-ft-radial-sector,.hc-ft-radial-center')){
   const bCenter=hGroup.classList.contains('hc-ft-radial-center'),bUnknown=hGroup.classList.contains('is-unknown');
   nSector++;
   const hShape=hGroup.querySelector(bCenter?'circle':'path');
   const sFill=bColored?hGroup.style.getPropertyValue('--hc-radial-fill').trim():bCenter?'#436b53':bUnknown?'#eff0ec':nSector%2?'#dfece5':'#ebf2e9';
   const sInk=bColored?hGroup.style.getPropertyValue('--hc-radial-text').trim():bCenter?'#ffffff':'#203a30';
   hShape.setAttribute('fill',sFill||'#ebf2e9');hShape.setAttribute('stroke',bCenter?'#254834':bUnknown?'#dce1db':'#c1cfbf');hShape.setAttribute('stroke-width',bCenter?'3':'2');
   hGroup.removeAttribute('style');hGroup.removeAttribute('tabindex');hGroup.removeAttribute('role');
   for(const hText of hGroup.querySelectorAll('text')){
    hText.setAttribute('fill',sInk||'#203a30');hText.setAttribute('font-weight',bCenter&&!hText.classList.contains('hc-ft-radial-years')?'700':'600');
    if(bCenter)hText.setAttribute('font-size',hText.classList.contains('hc-ft-radial-years')?'12':'15');
   }
  }
  // Odstranit třídy živého rozhraní, které by v náhledu mohly přepsat barvy či velikosti.
  for(const hNode of hChart.querySelectorAll('[class]'))hNode.removeAttribute('class');
  hChart.removeAttribute('class');hChart.removeAttribute('style');
  return {hChart,nWidth:oView.width,nHeight:oView.height,oCrop:measurePrintBounds(hChart),nFont:11,sSubtitle:fnTr('Circular ancestors')+' · '+nRadialGenerations+' '+fnTr('Generations')};
 }
 const hChart=printSvg('svg'),hLinks=printSvg('g'),hCards=printSvg('g',{'data-print-simple':'true'}),hOriginal=printSvg('g',{'data-print-original':'true'}),hLabels=printSvg('g',{'data-print-labels':'true'});
 let nMissingPhotos=0;
 const oCanvasRect=hCanvas.getBoundingClientRect(),nZoom=nTreeZoom;
 if(!Number.isFinite(nZoom)||nZoom<=0)return null;
 let nLeft=Infinity,nTop=Infinity,nRight=-Infinity,nBottom=-Infinity;
 const oPeople=new Map();for(const oPerson of oState.people)oPeople.set(Number(oPerson.id),oPerson);
 for(const hCard of hCanvas.querySelectorAll('.hc-familytree-person[data-person]')){
  const oPerson=oPeople.get(Number(hCard.dataset.person));if(!oPerson)continue;
  const oRect=hCard.getBoundingClientRect(),nX=(oRect.left-oCanvasRect.left)/nZoom,nY=(oRect.top-oCanvasRect.top)/nZoom,nW=oRect.width/nZoom,nH=oRect.height/nZoom;
  if(![nX,nY,nW,nH].every(Number.isFinite)||nW<=0||nH<=0)continue;
  nLeft=Math.min(nLeft,nX);nTop=Math.min(nTop,nY);nRight=Math.max(nRight,nX+nW);nBottom=Math.max(nBottom,nY+nH);
  const bRoot=Number(oPerson.id)===Number(oState.tree.root_person_id);
  const oOriginal=printOriginalCard(hCard,oPerson,{nX,nY,nW,nH},bRoot);hOriginal.append(oOriginal.hGroup);if(oOriginal.bMissing)nMissingPhotos++;
  hCards.append(printSvg('rect',{x:nX,y:nY,width:nW,height:nH,rx:9,fill:'#fff',stroke:bRoot?'#47705a':'#777', 'stroke-width':bRoot?3:1.5}));
  const sGiven=String(oPerson.given_name||''),sSurname=String(oPerson.surname||''),sName=(sGiven+' '+sSurname).trim();
  const oText={x:nX+10,fill:'#202020','font-size':14,'font-weight':700};
  hCards.append(printText(sName||fnTr('Unknown person'),{...oText,y:nY+25},nW-20));
  hCards.append(printText(String(years(oPerson)||oPerson.birth_place||''),{x:nX+10,y:nY+49,fill:'#333','font-size':12},nW-20));
 }
 if(!Number.isFinite(nLeft))return null;
 // Vygenerovat spoje ze stejné geometrie jako živý strom; nezahrnovat hitboxy a interaktivní prvky.
 drawConnections();
 for(const hPath of hCanvas.querySelectorAll('.hc-familytree-link-line')){
  const hGroup=hPath.parentElement,bChallenged=hGroup.classList.contains('challenged'),sKind=relationshipKind(hGroup);
  const hLine=printSvg('path',{d:hPath.getAttribute('d'),fill:'none',stroke:relationshipPrintColor(hGroup,oTreePrefs.relationshipColors),'stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round','data-print-link-kind':sKind});
  if(bChallenged)hLine.setAttribute('stroke-dasharray','7 6');
  hLinks.append(hLine);
  try{const oBounds=hPath.getBBox();nLeft=Math.min(nLeft,oBounds.x);nTop=Math.min(nTop,oBounds.y);nRight=Math.max(nRight,oBounds.x+oBounds.width);nBottom=Math.max(nBottom,oBounds.y+oBounds.height);}catch(oError){/* Karty již stanovují bezpečný rozsah. */}
 }
 for(const hNode of hCanvas.querySelectorAll('.hc-familytree-link-node')){
  const sKind=hNode.dataset.ftLinkKind,nX=Number(hNode.getAttribute('cx')),nY=Number(hNode.getAttribute('cy')),nR=Number(hNode.getAttribute('r'));
  hLinks.append(printSvg('circle',{cx:nX,cy:nY,r:nR,fill:normalizeRelationshipColors(oTreePrefs.relationshipColors)[sKind],stroke:'none','data-print-link-node':sKind}));
  nLeft=Math.min(nLeft,nX-nR);nTop=Math.min(nTop,nY-nR);nRight=Math.max(nRight,nX+nR);nBottom=Math.max(nBottom,nY+nR);
 }
 for(const hMark of hCanvas.querySelectorAll('.hc-ft-link-verification')){
  const hText=hMark.querySelector('text'),sKind=hMark.dataset.ftVerificationKind,nX=Number(hText.getAttribute('x')),nY=Number(hText.getAttribute('y'));
  hLinks.append(printSvg('text',{x:nX,y:nY,'text-anchor':'middle','dominant-baseline':'central','font-size':15,'font-weight':700,fill:normalizeVerificationColors(oTreePrefs.verificationColors)[sKind],'data-print-link-verification':sKind},'★'));
  nLeft=Math.min(nLeft,nX-10);nTop=Math.min(nTop,nY-10);nRight=Math.max(nRight,nX+10);nBottom=Math.max(nBottom,nY+10);
 }
 // Popisky a jemné generační linky přebírají skutečné pozice; neprodlužují se do prázdné plochy.
 for(const hLine of hCanvas.querySelectorAll('.hc-familytree-generation-line')){
  const nY=(hLine.getBoundingClientRect().top-oCanvasRect.top)/nZoom;
  if(Number.isFinite(nY))hLabels.append(printSvg('path',{d:`M ${nLeft} ${nY} H ${nRight}`,fill:'none',stroke:'#d6d6cb','stroke-width':1,'stroke-dasharray':'4 5'}));
 }
 for(const hLabel of hCanvas.querySelectorAll('.hc-familytree-graph-label')){
  const oRect=hLabel.getBoundingClientRect(),nX=(oRect.left-oCanvasRect.left)/nZoom,nY=(oRect.top-oCanvasRect.top)/nZoom,nW=oRect.width/nZoom,nH=oRect.height/nZoom;
  if(![nX,nY,nW,nH].every(Number.isFinite)||nW<=0||nH<=0)continue;
  nLeft=Math.min(nLeft,nX);nTop=Math.min(nTop,nY);nRight=Math.max(nRight,nX+nW);nBottom=Math.max(nBottom,nY+nH);
  hLabels.append(printSvg('rect',{x:nX,y:nY,width:nW,height:nH,fill:'#fff',stroke:'none'}),printText(hLabel.textContent,{x:nX+5,y:nY+nH*.78,fill:'#666b62','font-size':11},Math.max(1,nW-10)));
 }
 const nPadding=12,nWidth=Math.ceil(nRight-nLeft+2*nPadding),nHeight=Math.ceil(nBottom-nTop+2*nPadding);
 hChart.setAttribute('viewBox',`${nLeft-nPadding} ${nTop-nPadding} ${nWidth} ${nHeight}`);hChart.append(hLabels,hLinks,hOriginal,hCards);
 return {hChart,nWidth,nHeight,bClassic:true,oVerificationColors:normalizeVerificationColors(oTreePrefs.verificationColors),oRelationshipColors:normalizeRelationshipColors(oTreePrefs.relationshipColors),oRelationshipMono:normalizeRelationshipMono(oTreePrefs.relationshipMono),sRelationshipCrossing:normalizeRelationshipCrossing(oTreePrefs.relationshipCrossing),nMissingPhotos,oCrop:{nX:nLeft-8,nY:nTop-8,nWidth:nRight-nLeft+16,nHeight:nBottom-nTop+16},nFont:12,sSubtitle:fnTr('Classic tree')+' · '+oState.people.length+' '+fnTr('people')};
}
/**
 * Sestaví jeden list s volitelným ořezem grafu, okraji a měřítkem.
 * @param {object} oSnapshot Vektorový snímek a název. @param {object} oOptions Formát, orientace, barvy, ořez, okraj v mm a měřítko v procentech.
 * @returns {object} SVG list a odhad velikosti písma; bez změny snímku nebo dat.
 */
function createPrintPage(oSnapshot,oOptions){
 const aSize=oPrintPaperSizes[oOptions.sPaper]||oPrintPaperSizes.A4;
 const bLandscape=oOptions.sOrientation==='landscape',nPaperW=aSize[bLandscape?1:0],nPaperH=aSize[bLandscape?0:1];
 const nUnits=4,nW=nPaperW*nUnits,nH=nPaperH*nUnits,nHeader=70;
 const nMarginMm=Number.isFinite(oOptions.nMarginMm)?Math.max(0,Math.min(40,oOptions.nMarginMm)):10;
 const nPercent=Number.isFinite(oOptions.nPercent)?Math.max(25,Math.min(100,oOptions.nPercent)):100;
 const hChart=oSnapshot.hChart.cloneNode(true);
 if(oSnapshot.bClassic){
  const bSimple=oOptions.sStyle==='simple',bPhotos=oOptions.bPhotos!==false,bBadges=oOptions.bBadges!==false;
  hChart.querySelector(bSimple?'[data-print-original]':'[data-print-simple]')?.remove();
  if(oOptions.bGenerations===false)hChart.querySelector('[data-print-labels]')?.remove();
  if(!bBadges)for(const hMark of hChart.querySelectorAll('[data-print-link-verification]'))hMark.remove();
  for(const hCard of hChart.querySelectorAll('[data-print-card]')){
   if(!bPhotos)hCard.querySelector('[data-print-avatar]')?.remove();
   if(!bBadges)hCard.querySelector('[data-print-badge]')?.remove();
   const hText=hCard.querySelector('[data-print-text]'),nX=Number(bPhotos?hText.dataset.photoX:hText.dataset.fullX),nRight=Number(hText.dataset.right);
   for(const hLine of hText.querySelectorAll('text')){
    const nReserve=hLine.hasAttribute('data-print-name')&&hCard.querySelector('[data-print-badge]')?23:0;
    hLine.setAttribute('x',String(nX));hLine.removeAttribute('textLength');hLine.removeAttribute('lengthAdjust');
    const hNew=printText(hLine.textContent,Object.fromEntries(Array.from(hLine.attributes,hAttr=>[hAttr.name,hAttr.value])),Math.max(1,nRight-nX-nReserve));hLine.replaceWith(hNew);
   }
  }
 }
 const nLegend=oSnapshot.bClassic&&oOptions.bLegend!==false?(oOptions.bBadges!==false?(oOptions.bMono?140:160):72):0;
 const nMargin=nMarginMm*nUnits,oCrop=oOptions.bCrop?(oSnapshot.bClassic?measurePrintBounds(hChart)||oSnapshot.oCrop:oSnapshot.oCrop):null;
 const nContentW=oCrop?oCrop.nWidth:oSnapshot.nWidth,nContentH=oCrop?oCrop.nHeight:oSnapshot.nHeight;
 const nScale=Math.min((nW-2*nMargin)/nContentW,(nH-2*nMargin-nHeader-nLegend)/nContentH)*nPercent/100;
 const nChartW=nContentW*nScale,nChartH=nContentH*nScale;
 const hPage=printSvg('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:`0 0 ${nW} ${nH}`,width:nPaperW+'mm',height:nPaperH+'mm','font-family':'Arial, sans-serif',role:'img','aria-label':oSnapshot.sTitle});
 hPage.append(printSvg('rect',{width:nW,height:nH,fill:'#fff'}),printText(oSnapshot.sTitle,{x:nMargin,y:nMargin+23,fill:'#202020','font-size':23,'font-weight':700},nW-2*nMargin),printText(oSnapshot.sSubtitle,{x:nMargin,y:nMargin+48,fill:'#555','font-size':15},nW-2*nMargin));
 if(oCrop)hChart.setAttribute('viewBox',`${oCrop.nX} ${oCrop.nY} ${oCrop.nWidth} ${oCrop.nHeight}`);
 hChart.setAttribute('x',String((nW-nChartW)/2));hChart.setAttribute('y',String(nMargin+nHeader+(nH-2*nMargin-nHeader-nLegend-nChartH)/2));
 hChart.setAttribute('width',String(nChartW));hChart.setAttribute('height',String(nChartH));
 if(oOptions.bMono){
  for(const hShape of hChart.querySelectorAll('rect,circle,path')){
   if(hShape.closest('defs'))continue;
   if(hShape.hasAttribute('data-print-link-node')){hShape.setAttribute('fill','#333');hShape.setAttribute('stroke','none');continue;}
   if(hShape.hasAttribute('data-print-link-kind')){hShape.setAttribute('stroke','#333');hShape.setAttribute('stroke-dasharray',oRelationshipDashes[normalizeRelationshipMono(oSnapshot.oRelationshipMono)[hShape.dataset.printLinkKind]]);continue;}
   if(hShape.getAttribute('fill')!=='none')hShape.setAttribute('fill','#fff');
   hShape.setAttribute('stroke','#333');
  }
  for(const hText of hChart.querySelectorAll('text'))hText.setAttribute('fill','#111');
  if(oSnapshot.bClassic){
   const hDefs=printSvg('defs'),hFilter=printSvg('filter',{id:'hc-ft-print-gray','color-interpolation-filters':'sRGB'});
   hFilter.append(printSvg('feColorMatrix',{type:'saturate',values:'0'}));hDefs.append(hFilter);hChart.prepend(hDefs);
   for(const hAvatar of hChart.querySelectorAll('[data-print-avatar]'))hAvatar.setAttribute('filter','url(#hc-ft-print-gray)');
  }
 }
 hPage.append(hChart);
 if(nLegend){
  const hLegend=printSvg('g',{'data-print-relationship-legend':'true'}),oColors=normalizeRelationshipColors(oSnapshot.oRelationshipColors),oMono=normalizeRelationshipMono(oSnapshot.oRelationshipMono),nColW=(nW-2*nMargin)/2;
  for(const [nI,[sKind,sLabel]] of aRelationshipFields.entries()){
   const nX=nMargin+(nI%2)*nColW,nY=nH-nMargin-nLegend+14+Math.floor(nI/2)*20,sInk=oOptions.bMono?'#333':oColors[sKind],sDash=oOptions.bMono?oRelationshipDashes[oMono[sKind]]:sKind==='challenged'?'7 6':'none';
   hLegend.append(printSvg('line',{x1:nX,y1:nY,x2:nX+40,y2:nY,stroke:sInk,'stroke-width':2,'stroke-linecap':'round','stroke-dasharray':sDash,'data-print-legend-kind':sKind}),printText(fnTr(sLabel),{x:nX+48,y:nY+4,fill:'#222','font-size':12},nColW-50));
  }
  const sMode=normalizeRelationshipCrossing(oSnapshot.sRelationshipCrossing);
  hLegend.append(printText(fnTr(oRelationshipCrossLabels[sMode]),{x:nMargin+nColW,y:nH-nMargin-nLegend+58,fill:'#222','font-size':12},nColW));
  if(oOptions.bBadges!==false){
   const oVerification=normalizeVerificationColors(oSnapshot.oVerificationColors),oStatusInk={cited:'#3c619f',unverified:'#525963',challenged:'#9f5d00',none:'#72746e'};
   for(const [nI,[sKind,sSymbol,sLabel]] of verificationLegendRows(oOptions.bMono).entries()){
    const nX=nMargin+(nI%2)*nColW,nY=nH-nMargin-nLegend+78+Math.floor(nI/2)*18;
    const oAttr={x:nX+16,y:nY,fill:oOptions.bMono?'#111':(oVerification[sKind]||oStatusInk[sKind]||'#111'),'font-size':16,'font-weight':700,'text-anchor':'middle','data-print-evidence-legend':sKind};
    if(!oOptions.bMono&&oVerification[sKind])oAttr['data-print-verification-legend']=sKind;
    hLegend.append(printSvg('text',oAttr,sSymbol),printText(fnTr(sLabel),{x:nX+48,y:nY,fill:'#222','font-size':12},nColW-50));
   }
   hLegend.append(printText(fnTr('Each star beside a line marks one verified relationship.'),{x:nMargin,y:nH-nMargin-4,fill:'#222','font-size':12},nW-2*nMargin));
  }
  hPage.append(hLegend);
 }
 return {hPage,nPaperW,nPaperH,nFontPt:oSnapshot.nFont*nScale/nUnits*72/25.4};
}
/**
 * Vytvoří oddělené lokální tiskové okno, otevře systémový dialog tisku a po jeho ukončení zavře pouze pomocné okno.
 * @param {object} oPage Hotový list. @returns {boolean} Zda se okno otevřelo; bez odesílání dat na server.
 */
function openPrintWindow(oPage){
 const oWindow=window.open('','_blank');if(!oWindow)return false;
 try{
  oWindow.opener=null;
  /** Zavře pouze pomocné okno po ukončení nebo zrušení tisku; bez časového limitu. @returns {void} Nemění hlavní aplikaci ani její data. */
  oWindow.addEventListener('afterprint',()=>{if(!oWindow.closed)oWindow.close();},{once:true});
  const hDoc=oWindow.document;hDoc.title=oPage.hPage.getAttribute('aria-label')||fnTr('Print family tree');
  hDoc.documentElement.lang=sAppLanguage;
  const hStyle=hDoc.createElement('style');
  hStyle.textContent=`@page {size:${oPage.nPaperW}mm ${oPage.nPaperH}mm;margin:0} html,body{margin:0;padding:0;background:#eee} body{font-family:Arial,sans-serif;color:#222} .hc-ft-print-sheet{width:${oPage.nPaperW}mm;height:${oPage.nPaperH}mm;background:#fff;margin:16px auto} .hc-ft-print-sheet>svg{display:block;width:100%;height:100%} .hc-ft-print-controls{padding:10px;text-align:center} button{padding:8px 16px} @media print{html,body{background:#fff;margin:0}.hc-ft-print-controls{display:none!important}.hc-ft-print-sheet{margin:0;width:100%;height:calc(${oPage.nPaperH}mm - 1mm);overflow:hidden;break-inside:avoid}.hc-ft-print-sheet>svg{width:100%;height:100%} *{print-color-adjust:exact;-webkit-print-color-adjust:exact}}`;
  hDoc.head.append(hStyle);
  const hControls=hDoc.createElement('div');hControls.className='hc-ft-print-controls';
  const hButton=hDoc.createElement('button');hButton.type='button';hButton.textContent=fnTr('Print / save PDF');
  /** Spustí systémový tisk. @returns {void} Otevře tiskový dialog v odděleném okně. */
  hButton.addEventListener('click',()=>oWindow.print());hControls.append(hButton);
  const hSheet=hDoc.createElement('div');hSheet.className='hc-ft-print-sheet';hSheet.append(hDoc.importNode(oPage.hPage,true));hDoc.body.replaceChildren(hControls,hSheet);
  oWindow.focus();
  /** Po vykreslení listu spustí tisk; tlačítko je záložní ovládání, pokud prohlížeč automatický tisk neotevře. @returns {void} Bez síťových operací. */
  const aImages=Array.from(oPage.hPage.querySelectorAll('image'));
  if(!aImages.length)oWindow.requestAnimationFrame(()=>{if(!oWindow.closed)oWindow.print();});
  else{
   const aReady=[];
   for(const hImage of aImages){const hLoader=new oWindow.Image();hLoader.src=hImage.getAttribute('href');aReady.push(hLoader.decode());}
   /** Po dekódování portrétů vytiskne list; při chybě zůstává ruční tlačítko. @returns {void} */
   Promise.allSettled(aReady).then(()=>{if(!oWindow.closed)oWindow.requestAnimationFrame(()=>{if(!oWindow.closed)oWindow.print();});});
  }
  return true;
 }catch(oError){oWindow.close();return false;}
}
/**
 * Otevře sdílený dialog Core s náhledem tisku aktuálního pohledu.
 * @returns {void} Lokální náhled a tisk; nepřepisuje preference ani databázi.
 */
function openPrintReports(){
 const oSnapshot=capturePrintChart();
 if(!oSnapshot){fnToast(fnTr('There are no people to print.'),'warning');return;}
 oSnapshot.sTitle=currentTreeName();
 const hBody=openModal(fnTr('Print reports'),`<div class="hc-ft-print-dialog">
 <div class="hc-ft-print-fields">
 <label>${fnEsc(fnTr('Paper size'))}<select data-print-paper><option>A4</option><option>A3</option><option>A2</option><option>A1</option><option>A0</option></select></label>
 <label>${fnEsc(fnTr('Page orientation'))}<select data-print-orientation><option value="landscape">${fnEsc(fnTr('Landscape'))}</option><option value="portrait">${fnEsc(fnTr('Portrait orientation'))}</option></select></label>
 <label class="hc-ft-print-crop"><input type="checkbox" data-print-color>${fnEsc(fnTr('Black and white'))}</label>
 </div>${oSnapshot.bClassic?`<fieldset class="hc-ft-print-layout"><legend>${fnEsc(fnTr('Tree appearance'))}</legend>
 <label>${fnEsc(fnTr('Print style'))}<select data-print-style><option value="original">${fnEsc(fnTr('Appearance as in the app'))}</option><option value="simple">${fnEsc(fnTr('Simplified print style'))}</option></select></label>
 <label class="hc-ft-print-crop"><input type="checkbox" data-print-photos checked>${fnEsc(fnTr('Show photos and avatars'))}</label>
 <label class="hc-ft-print-crop"><input type="checkbox" data-print-badges checked>${fnEsc(fnTr('Show verification marks'))}</label>
 <label class="hc-ft-print-crop"><input type="checkbox" data-print-generations checked>${fnEsc(fnTr('Show generation and branch labels'))}</label>
 <label class="hc-ft-print-crop"><input type="checkbox" data-print-legend checked>${fnEsc(fnTr('Relationship legend'))}</label><p class="hc-ft-print-hint" data-print-photo-warning hidden>${fnEsc(fnTr('Unavailable photos are replaced with avatars.'))}</p></fieldset>`:''}<fieldset class="hc-ft-print-layout"><legend>${fnEsc(fnTr('Page layout'))}</legend>
 <label class="hc-ft-print-crop"><input type="checkbox" data-print-crop>${fnEsc(fnTr('Automatically crop empty space'))}</label>
 <div class="hc-ft-print-fields">
 <label>${fnEsc(fnTr('Page margins (mm)'))}<input type="number" min="0" max="40" step="1" value="10" data-print-margin></label>
 <label>${fnEsc(fnTr('Chart size (percent of available area)'))}<input type="number" min="25" max="100" step="1" value="100" data-print-scale></label>
 </div><p class="hc-ft-print-hint">${fnEsc(fnTr('Cropping keeps all visible people and connections. Paper size stays unchanged.'))}</p>
 </fieldset><p>${fnEsc(fnTr('The entire current view is fitted onto one sheet.'))}</p>
 <p class="hc-ft-print-warning" data-print-warning role="status" hidden></p>
 <div class="hc-ft-print-preview" data-print-preview></div>
 <div class="hc-familytree-form-actions"><button type="button" data-print-reset>${fnEsc(fnTr('Reset to defaults'))}</button><button type="button" data-print-close>${fnEsc(fnTr('Close'))}</button><button type="button" class="primary" data-print-submit>${fnEsc(fnTr('Print / save PDF'))}</button></div></div>`,{closeOnBackdrop:false});
 let oPage=null;
 /** Přepočítá náhled po změně voleb. @returns {void} Změní pouze DOM dialogu. */
 function refreshPrintPreview(){
  const hMargin=hBody.querySelector('[data-print-margin]'),hScale=hBody.querySelector('[data-print-scale]');
  const hStyle=hBody.querySelector('[data-print-style]'),hPhotos=hBody.querySelector('[data-print-photos]'),hBadges=hBody.querySelector('[data-print-badges]'),hPhotoWarning=hBody.querySelector('[data-print-photo-warning]');
  const bSimple=hStyle?.value==='simple';if(hPhotos)hPhotos.disabled=bSimple;if(hBadges)hBadges.disabled=bSimple;
  if(hPhotoWarning)hPhotoWarning.hidden=bSimple||!hPhotos.checked||!oSnapshot.nMissingPhotos;
  oPage=createPrintPage(oSnapshot,{sStyle:hStyle?.value,bPhotos:hPhotos?.checked,bBadges:hBadges?.checked,bGenerations:hBody.querySelector('[data-print-generations]')?.checked,sPaper:hBody.querySelector('[data-print-paper]').value,sOrientation:hBody.querySelector('[data-print-orientation]').value,bLegend:hBody.querySelector('[data-print-legend]')?.checked,bMono:hBody.querySelector('[data-print-color]').checked,bCrop:hBody.querySelector('[data-print-crop]').checked,nMarginMm:hMargin.valueAsNumber,nPercent:hScale.valueAsNumber});
  const hPreview=hBody.querySelector('[data-print-preview]');hPreview.replaceChildren(oPage.hPage);const hWarning=hBody.querySelector('[data-print-warning]');
  hWarning.hidden=oPage.nFontPt>=7;hWarning.textContent=fnTr('Text may be too small. Select a larger paper size.');
 }
 for(const hControl of hBody.querySelectorAll('select,input[type=checkbox]'))hControl.addEventListener('change',refreshPrintPreview);
 for(const hNumber of hBody.querySelectorAll('input[type=number]')){
  hNumber.addEventListener('input',refreshPrintPreview);
  /** Normalizuje ruční vstup po dokončení editace. @param {Event} oEvent Změna pole. @returns {void} Pouze lokální DOM a náhled. */
  hNumber.addEventListener('change',oEvent=>{
   const hInput=oEvent.currentTarget,nFallback=hInput.hasAttribute('data-print-margin')?10:100;
   hInput.value=String(Number.isFinite(hInput.valueAsNumber)?Math.round(Math.max(Number(hInput.min),Math.min(Number(hInput.max),hInput.valueAsNumber))):nFallback);
   refreshPrintPreview();
  });
 }
 /** Obnoví výchozí volby pouze v dialogu. @returns {void} Nemění uložené preference. */
 hBody.querySelector('[data-print-reset]').addEventListener('click',()=>{
  for(const hSelect of hBody.querySelectorAll('select'))hSelect.selectedIndex=0;
  for(const hCheck of hBody.querySelectorAll('input[type=checkbox]'))hCheck.checked=!hCheck.hasAttribute('data-print-crop')&&!hCheck.hasAttribute('data-print-color');
  hBody.querySelector('[data-print-margin]').value='10';hBody.querySelector('[data-print-scale]').value='100';refreshPrintPreview();
 });
 hBody.querySelector('[data-print-close]').addEventListener('click',closeModal);
 /** Otevře tisk vybraného listu. @returns {void} Případně zobrazí varování blokování okna. */
 hBody.querySelector('[data-print-submit]').addEventListener('click',()=>{if(!openPrintWindow(oPage))fnToast(fnTr('The print window could not be opened. Allow pop-ups and try again.'),'warning');});
 refreshPrintPreview();
}
// PRINT_REPORTS_END

/**
 * @brief Vytvoří seznam dostupných akcí v liště aplikace.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnToolbarActions=()=>[
 {id:"view-classic",label:fnTr("Classic tree"),icon:"🌳",compact:true,hidden:!oState,onClick:/** @h05-inline
 * @brief Zobrazí klasický strom bez ztráty právě vybrané osoby.
 * @returns {void} Přepne pouze aktuální navigační režim.
 */()=>{void setRadialView(false)}},
 {id:"view-radial",label:fnTr("Circular ancestors"),icon:"◎",compact:true,hidden:!oState,onClick:/** @h05-inline
 * @brief Zobrazí kruhový vývod od poslední výslovně vybrané osoby.
 * @returns {void} Zachová výběr osoby; nezapisuje výchozí režim.
 */()=>{void setRadialView(true)}},
 {id:"add-person",label:fnTr("Add person"),icon:"＋",variant:"primary",hidden:!oState?.canEdit,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>personForm(null)},
 {id:"home",label:fnTr("Home"),icon:"⌂",compact:true,hidden:!oState,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>homeTreeView()},
 {id:"zoom-out",label:fnTr("Zoom out"),icon:"−",title:fnTr("Zoom out"),compact:true,hidden:!oState,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{const hR=oTreeView.getBoundingClientRect();zoomTree(nTreeZoom/1.25,hR.left+hR.width/2,hR.top+hR.height/2)}},
 {id:"zoom-label",label:Math.round(nTreeZoom*100)+' %',compact:true,hidden:!oState,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>resetTreeView()},
 {id:"zoom-in",label:fnTr("Zoom in"),icon:"＋",compact:true,hidden:!oState,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{const hR2=oTreeView.getBoundingClientRect();zoomTree(nTreeZoom*1.25,hR2.left+hR2.width/2,hR2.top+hR2.height/2)}},
 {id:"reflow",label:fnTr("Arrange tree"),icon:"↺",compact:true,hidden:!oState?.canEdit||bRadialView,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>reflowTree()},
 {id:"fit",label:fnTr("Entire tree"),icon:"⌗",compact:true,hidden:!oState,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>fitTree()},
 {id:"select",label:fnTr("Select group"),icon:"⬚",compact:true,hidden:!oState||bRadialView,onClick:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>toggleSelectionMode()},
];
// Běžné úspěšné uložení proběhne tiše. Oznámení je vyhrazené pro chybu, varování nebo výsledek dlouhé operace.
/**
 * @brief Zobrazí uživatelské upozornění s odpovídající úrovní závažnosti.
 * @param {string} sMessage Textový parametr sMessage předaný operaci.
 * @param {string} sType Textový parametr sType předaný operaci.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnToast=(sMessage,sType='success')=>{if(sType==='success')return null;sMessage=fnTrServer(sMessage);const fnNotify=oCore.notifications[sType]||oCore.notifications.info;
    return fnNotify.call(oCore.notifications,sMessage,{dedupeKey:'hc_familytree:'+sType+':'+sMessage,cooldownMs:1800})};
/**
 * @brief Převede data formuláře na jednoduchou mapu hodnot.
 * @param {unknown} oF Kontextová hodnota oF potřebná pro daný výpočet.
 * @returns {FormData} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnFormData=oF=>Object.fromEntries(new FormData(oF).entries());
let oDialogController=null,oAboutController=null,fnModalCleanup=null;
//*****************************************************************************
/**
 * @brief Zpracuje dialog v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function cleanupModal() { fnModalCleanup?.(); fnModalCleanup = null; if (oAboutController) {
    oAboutController.destroy();
    oAboutController = null;
} }
//*****************************************************************************
/**
 * @brief Otevře dialog v uživatelském rozhraní FamilyTree.
 * @param {string} sTitle Vstupní hodnota sTitle; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {string} sHtml Vstupní hodnota sHtml; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function openModal(sTitle, sHtml, oOptions={}) { oGuideController?.close('replace'); if (oDialogController)
    oDialogController.close('replace'); cleanupModal(); const oBody = document.createElement('div'); oBody.id = 'hc-familytree-modal-body';
     oBody.className = 'hc-familytree-core-dialog-body'; oBody.innerHTML = sHtml; oDialogController = oCore.dialogs.open({ title: sTitle, content: oBody, size: 'large',
     closeLabel: fnTr("Close"), closeOnBackdrop: oOptions.closeOnBackdrop !== false, closeOnEscape: oOptions.closeOnEscape !== false }); attachGuideShortcut(oDialogController.element.querySelector('.hc-shared-app-core-dialog__header'));syncGuideShortcuts(); const oOpened = oDialogController; oOpened.closed.then(/** @h05-inline
 * @brief Zpracuje úspěšné dokončení asynchronního požadavku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
() => { if (oDialogController === oOpened) {
    cleanupModal();
    oDialogController = null;
} }); return oBody; }
//*****************************************************************************
/**
 * @brief Zavře dialog v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function closeModal() { oGuideController?.close('application'); cleanupModal(); oDialogController?.close('application'); oDialogController = null; }
/**
 * @brief Otevře potvrzovací dialog prostřednictvím Shared App Core.
 * @param {unknown} oOptions Kontextová hodnota oOptions potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnConfirmDialog=oOptions=>oCore.dialogs.confirm(oOptions);
oCore.about.register({id:sAPP,name:fnTr("Family Tree"),version:oRoot.dataset.appVersion,repository:'https://github.com/hacesoft/familytree',
    releaseNotes:'https://github.com/hacesoft/familytree/releases',documentation:'https://github.com/hacesoft/familytree#readme',core:'>=0.20.9'});
//*****************************************************************************
/**
 * @brief Popíše rodokmen item v uživatelském rozhraní FamilyTree.
 * @param {object} oTree Vstupní hodnota tree; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function describeTreeItem(oTree) { const aBits = []; if (oTree.description)
    aBits.push(fnEsc(oTree.description)); aBits.push((+oTree.people_count || 0) + ' ' + fnTr("people")); if (!oTree.canEdit)
    aBits.push(fnTr("read-only")); return aBits.join(' · '); }
// One compact three-dot action launcher per tree. The popup is rendered outside the scrolling sidebar.
//*****************************************************************************
/**
 * @brief Zpracuje action nabídku v uživatelském rozhraní FamilyTree.
 * @param {object} oTree2 Vstupní hodnota tree; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function treeActionMenu(oTree2){
 const bCanEdit=!!oTree2.canEdit,bOwner=!!oTree2.isOwner;
 return [
  bCanEdit?'<button type="button" role="menuitem" data-tree-tool="edit">✏️ '+fnTr("Edit family tree")+'</button>':'',
  bOwner?'<button type="button" role="menuitem" data-tree-tool="share">👥 '+fnTr("Shares")+'</button>':'',
  bOwner?'<button type="button" role="menuitem" data-tree-tool="transfer">↗ '+fnTr("Transfer family tree ownership")+'</button>':'',
  bCanEdit?'<button type="button" role="menuitem" data-tree-tool="import">⬆ '+fnTr("Import into this family tree")+'</button>':'',
  '<button type="button" role="menuitem" data-tree-tool="export">⬇ '+fnTr("Export this family tree")+'</button>',
  '<button type="button" role="menuitem" data-tree-tool="print">🖨 '+fnTr("Print reports")+'</button>',
  '<button type="button" role="menuitem" data-tree-tool="research">🔎 '+fnTr("Research records")+'</button>',
  '<button type="button" role="menuitem" data-tree-tool="journal">📖 '+fnTr("Research journal")+'</button>',
  '<button type="button" role="menuitem" data-tree-tool="statistics">📊 '+fnTr("Tree statistics")+'</button>',
  bCanEdit?'<button type="button" role="menuitem" data-tree-tool="reflow">↺ '+fnTr("Arrange tree")+'</button>':'',
  bOwner?'<button type="button" role="menuitem" data-tree-tool="delete" class="danger">🗑 '+fnTr("Delete family tree")+'</button>':'',
 ].join('');
}
//*****************************************************************************
/**
 * @brief Načte rodokmeny v uživatelském rozhraní FamilyTree.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
/**
 * @brief Seřadí pouze dostupné rodokmeny podle osobní uložené volby, nové přidá na konec.
 * @returns {void} Trvale uložené pořadí nemění.
 */
function sortTreesByPreference(){
 const aOrder=Array.isArray(oTreePrefs.treeOrder)?oTreePrefs.treeOrder.map(Number):[];
 const oPositions=new Map(aOrder.map((nId,nIndex)=>[nId,nIndex]));
 aTrees.sort((oA,oB)=>{
  const nA=oPositions.has(+oA.id)?oPositions.get(+oA.id):Number.MAX_SAFE_INTEGER;
  const nB=oPositions.has(+oB.id)?oPositions.get(+oB.id):Number.MAX_SAFE_INTEGER;
  return nA-nB;
 });
}
/**
 * @brief Vykreslí seznam s odděleným úchytem přetažení, který nezaměňuje pohyb za otevření stromu.
 * @returns {void} Aktualizovaný seznam rodokmenů.
 */
function renderTreeList(){
 const hList=fnValue('hc-familytree-tree-list');
 const bUnlocked=!oTreePrefs.orderLocked;
 hList.classList.toggle('is-order-unlocked',bUnlocked);
 fnValue('hc-familytree-order-toggle').textContent=(bUnlocked?'🔓 ':'🔒 ')+fnTr(bUnlocked?'Lock tree ordering':'Unlock tree ordering');
 fnValue('hc-familytree-order-toggle').setAttribute('aria-pressed',String(bUnlocked));
 hList.innerHTML=aTrees.map(oT=>fnHtml`<section class="hc-familytree-tree-item ${+oT.id===nCurrent?'active':''}" data-tree-wrap="${oT.id}">
  ${bUnlocked?`<button type="button" class="hc-familytree-tree-grip" draggable="true" data-tree-drag-id="${oT.id}" title="${fnEsc(fnTr('Drag to rearrange family trees'))}" aria-label="${fnEsc(fnTr('Move family tree'))}: ${fnEsc(oT.name)}">⠿</button>`:''}
  <button type="button" data-tree="${oT.id}" class="hc-familytree-tree-main ${+oT.id===nCurrent?'active':''}" title="${fnEsc(oT.name)}" aria-label="${fnEsc(oT.name)}"><span>🌳</span><span><strong>${fnEsc(oT.name)}</strong><small>${describeTreeItem(oT)}</small></span></button>
  <button type="button" class="hc-familytree-tree-more" data-tree-menu-toggle="${oT.id}" aria-label="${fnTr('Family tree tools')}: ${fnEsc(oT.name)}" aria-haspopup="menu" aria-expanded="false" title="${fnTr('Family tree tools')}: ${fnEsc(oT.name)}">⋯</button>
 </section>`).join('');
 fnValue('hc-familytree-empty').hidden=aTrees.length>0;
}
/**
 * @brief Získá seznam a nastavení; úvodní rodokmen otevře pouze při prvním startu.
 * @returns {Promise<void>} Načtené rodokmeny a jejich pořadí.
 */
async function loadTrees(){
 const [aLoaded,oPrefs]=await Promise.all([fnApi('/api/trees'),fnApi('/api/preferences')]);
 aTrees=aLoaded;oTreePrefs=oPrefs;syncGuideShortcuts();applyVerificationColors(oTreePrefs.verificationColors);applyRelationshipColors(oTreePrefs.relationshipColors);refreshRelationshipLegend();
 if(nCurrent&&!oRadialRightWheelGesture)nRadialRotationAngle=radialRotationForCurrentTree();
 if(!bViewPreferenceInitialized){bRadialView=oPrefs.viewMode==='radial';bViewPreferenceInitialized=true;}
 nRadialGenerations=Math.max(2,Math.min(6,Number(oPrefs.radialGenerations)||4));
 sRadialDetailSide=oPrefs.radialDetailSide==='left'?'left':'right';
 sStartupScreen=oPrefs.startupScreen==='person'?'person':'navigator';
 sortTreesByPreference();
 closeTreeActionMenu();renderTreeList();
 if(!nCurrent&&aTrees.length){
  // CZ: URL z widgetu může požádat o konkrétní rodokmen a osobu.
  // Vybereme jej jen z už dříve oprávněně načtených rodokmenů.
  const oParams=new URLSearchParams(window.location.search);
  const sTreeId=String(oParams.get('treeId')||'');
  const sPersonId=String(oParams.get('personId')||'');
  const nLinkedTree=/^[1-9][0-9]{0,11}$/.test(sTreeId)?Number(sTreeId):0;
  const nLinkedPerson=/^[1-9][0-9]{0,11}$/.test(sPersonId)?Number(sPersonId):0;
  const nStart=Number(oTreePrefs.startTreeId)||0;
  const oFirst=aTrees.find(oT=>+oT.id===nLinkedTree)
     ||aTrees.find(oT=>+oT.id===nStart)||aTrees[0];
  await selectTree(+oFirst.id);
  if(nLinkedPerson && +oFirst.id===nLinkedTree &&
     Array.isArray(oState?.people) && oState.people.some(oP=>+oP.id===nLinkedPerson)){
   personDetail(nLinkedPerson);
  }
 }
}
/**
 * @brief Přesune položku do nové pozice a uloží pořadí na server Nextcloudu.
 * @param {number} nSource Identifikátor přesouvaného rodokmenu.
 * @param {number} nTarget Identifikátor cílové položky.
 * @param {boolean} bBefore Před (true), nebo za cílovou položku.
 * @returns {Promise<void>} Uložené pořadí nebo obnovení původního stavu při chybě.
 */
async function moveTreeInList(nSource,nTarget,bBefore){
 if(oTreePrefs.orderLocked||bTreeOrderBusy||nSource===nTarget)return;
 const aIds=aTrees.map(oT=>+oT.id);
 if(!aIds.includes(nSource)||!aIds.includes(nTarget))return;
 const aNext=aIds.filter(nId=>nId!==nSource);
 let nPos=aNext.indexOf(nTarget);
 if(!bBefore)nPos++;
 aNext.splice(nPos,0,nSource);
 if(aIds.every((nId,nIndex)=>nId===aNext[nIndex]))return;
 bTreeOrderBusy=true;
 try{
  oTreePrefs=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({treeOrder:aNext})});
  aTrees.sort((oA,oB)=>aNext.indexOf(+oA.id)-aNext.indexOf(+oB.id));
  renderTreeList();
 }catch(oError){
  fnToast(fnTr('Could not save family tree order: ')+oError.message,'error');
  try{await loadTrees()}catch(oIgnored){oLogger.error('Failed to reload tree order',oIgnored)}
 }finally{bTreeOrderBusy=false}
}
/**
 * @brief Přepne zámek ručního přesouvání rodokmenů.
 * @param {?boolean} bLock Požadovaná hodnota, případně null pro přepnutí.
 * @returns {Promise<void>} Uložené nastavení.
 */
async function setTreeOrderLock(bLock=null){
 const bNext=bLock===null?!oTreePrefs.orderLocked:!!bLock;
 const oNew=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({orderLocked:bNext})});
 oTreePrefs=oNew;renderTreeList();
 const hSetting=fnValue('hc-familytree-order-setting');if(hSetting)hSetting.checked=!bNext;
}
fnValue('hc-familytree-order-toggle').onclick=async()=>{
 try{await setTreeOrderLock()}catch(oError){fnToast(oError.message,'error')}
};
/** @brief Odebere zvýraznění místa přetažení. @returns {void} Připravený seznam. */
function clearTreeDragTarget(){
 fnValue('hc-familytree-tree-list').querySelectorAll('.tree-drop-before,.tree-drop-after').forEach(hRow=>hRow.classList.remove('tree-drop-before','tree-drop-after'));
}
/**
 * @brief Určí cílovou položku pod ukazatelem a označí místo přetažení.
 * @param {number} nX Souřadnice X v okně.
 * @param {number} nY Souřadnice Y v okně.
 * @returns {?object} Cíl a požadovaná pozice.
 */
function treeDropTarget(nX,nY){
 clearTreeDragTarget();
 const hRow=document.elementFromPoint(nX,nY)?.closest('[data-tree-wrap]');
 if(!hRow||!fnValue('hc-familytree-tree-list').contains(hRow))return null;
 const nId=Number(hRow.dataset.treeWrap);
 const bBefore=nY<hRow.getBoundingClientRect().top+hRow.getBoundingClientRect().height/2;
 hRow.classList.add(bBefore?'tree-drop-before':'tree-drop-after');
 return {id:nId,before:bBefore};
}
const hTreeList=fnValue('hc-familytree-tree-list');
hTreeList.addEventListener('dragstart',oEvent=>{
 const hGrip=oEvent.target.closest('[data-tree-drag-id]');
 if(oTreePrefs.orderLocked||!hGrip){oEvent.preventDefault();return}
 nDraggingTreeId=Number(hGrip.dataset.treeDragId);fnCancelPendingTreeClick();
 oEvent.dataTransfer.effectAllowed='move';oEvent.dataTransfer.setData('text/plain',String(nDraggingTreeId));
});
hTreeList.addEventListener('dragover',oEvent=>{
 if(!nDraggingTreeId||oTreePrefs.orderLocked)return;
 oEvent.preventDefault();oEvent.dataTransfer.dropEffect='move';treeDropTarget(oEvent.clientX,oEvent.clientY);
});
hTreeList.addEventListener('drop',oEvent=>{
 if(!nDraggingTreeId||oTreePrefs.orderLocked)return;
 oEvent.preventDefault();const oTarget=treeDropTarget(oEvent.clientX,oEvent.clientY);const nSource=nDraggingTreeId;
 nDraggingTreeId=0;clearTreeDragTarget();if(oTarget)void moveTreeInList(nSource,oTarget.id,oTarget.before);
});
hTreeList.addEventListener('dragend',()=>{nDraggingTreeId=0;clearTreeDragTarget()});
// CZ: Dotykové obrazovky používají pointer události na úchytu; volba stromu zůstává běžným kliknutím.
hTreeList.addEventListener('pointerdown',oEvent=>{
 if(oEvent.pointerType==='mouse'||oTreePrefs.orderLocked)return;
 const hGrip=oEvent.target.closest('[data-tree-drag-id]');if(!hGrip)return;
 fnCancelPendingTreeClick();oEvent.preventDefault();
 oTouchTreeDrag={id:Number(hGrip.dataset.treeDragId),pointerId:oEvent.pointerId,x:oEvent.clientX,y:oEvent.clientY};
 hGrip.setPointerCapture(oEvent.pointerId);
});
hTreeList.addEventListener('pointermove',oEvent=>{
 if(!oTouchTreeDrag||oTouchTreeDrag.pointerId!==oEvent.pointerId)return;
 oEvent.preventDefault();oTouchTreeDrag.x=oEvent.clientX;oTouchTreeDrag.y=oEvent.clientY;
 treeDropTarget(oEvent.clientX,oEvent.clientY);
});
hTreeList.addEventListener('pointerup',oEvent=>{
 if(!oTouchTreeDrag||oTouchTreeDrag.pointerId!==oEvent.pointerId)return;
 const nSource=oTouchTreeDrag.id;
 const oTarget=treeDropTarget(oEvent.clientX,oEvent.clientY);
 oTouchTreeDrag=null;clearTreeDragTarget();
 if(oTarget)void moveTreeInList(nSource,oTarget.id,oTarget.before);
});
hTreeList.addEventListener('pointercancel',()=>{oTouchTreeDrag=null;clearTreeDragTarget()});
hTreeList.addEventListener('keydown',oEvent=>{
 const hGrip=oEvent.target.closest('[data-tree-drag-id]');
 if(!hGrip||oTreePrefs.orderLocked||!['ArrowUp','ArrowDown'].includes(oEvent.key))return;
 oEvent.preventDefault();const nId=Number(hGrip.dataset.treeDragId);
 const nIndex=aTrees.findIndex(oT=>+oT.id===nId);
 const nNext=nIndex+(oEvent.key==='ArrowUp'?-1:1);
 if(nNext<0||nNext>=aTrees.length)return;
 void moveTreeInList(nId,+aTrees[nNext].id,oEvent.key==='ArrowUp').then(()=>{
  hTreeList.querySelector(`[data-tree-drag-id="${nId}"]`)?.focus();
 });
});
//*****************************************************************************
/**
 * @brief Vybere rodokmen v uživatelském rozhraní FamilyTree.
 * @param {number} nId Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function selectTree(nId) { const bFirstOrDifferent = !oState || nCurrent !== nId; if(bFirstOrDifferent){nRadialCenterId=0;} nCurrent = nId; if(bFirstOrDifferent)nRadialRotationAngle=radialRotationForCurrentTree(); oState = await fnApi('/api/trees/' + nId); if(bFirstOrDifferent){nActivePersonId=radialStartingPersonId();bPersonExplicitlySelected=false;bPersonScreen=sStartupScreen==='person'&&nActivePersonId>0;} bSelected = null; oSelectedIds.clear(); if (bFirstOrDifferent) {
    nTreeZoom = 1;
    nTreePanX = 0;
    nTreePanY = 0;
    bMobileViewMenuOpen = false;
    applyTreeScale();
    positionTree();
} render(); if (bFirstOrDifferent)
    requestAnimationFrame(/** @h05-inline
 * @brief Aktualizuje vykreslení při následujícím obnovovacím snímku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
() => { if (isTouchTree())
        focusMobileTree();
    else
        fitTree(); }); if (oSidebar.classList.contains('is-open'))
    setNavOpen(false); await loadTrees(); }
//*****************************************************************************
/**
 * @brief Vyhledá id v uživatelském rozhraní FamilyTree.
 * @param {number} nId2 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function byId(nId2) { return oState?.people.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {unknown} oP Hodnota oP předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP => +oP.id === +nId2); }
//*****************************************************************************
/**
 * @brief Zpracuje rows v uživatelském rozhraní FamilyTree.
 * @param {string} sType2 Vstupní hodnota type; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function researchRows(sType2) { return (oState?.research || []).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR2 Hodnota oR2 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR2 => oR2.entity_type === sType2); }
//*****************************************************************************
/**
 * @brief Zpracuje osobu ids v uživatelském rozhraní FamilyTree.
 * @param {number} nId3 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function importedPersonIds(nId3) { return new Set(researchRows('persons').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR3 Hodnota oR3 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR3 => +oR3.native_id === +nId3).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR4 Hodnota oR4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR4 => oR4.origin_key + '/' + oR4.external_id)); }
//*****************************************************************************
/**
 * @brief Zpracuje média url v uživatelském rozhraní FamilyTree.
 * @param {number} nId4 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function researchMediaUrl(nId4) { return OC.generateUrl('/apps/' + sAPP + '/api/research/media/' + nId4); }
//*****************************************************************************
/**
 * @brief Zpracuje photo v uživatelském rozhraní FamilyTree.
 * @param {unknown} oP2 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function importedPhoto(oP2) { const aIds = importedPersonIds(oP2.id); return researchRows('media').find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {unknown} oR5 Hodnota oR5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR5 => 
    oR5.media_path && aIds.has(oR5.origin_key + '/' + oR5.data.linked_entity_id) && /^(person_photo|portrait|photograph)$/.test(oR5.data.media_type || '')); }
//*****************************************************************************
/**
 * @brief Zpracuje links v uživatelském rozhraní FamilyTree.
 * @param {number} nId5 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function docLinks(nId5) { return (oState.documentLinks || []).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX Hodnota nX předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX => +nX.document_id === +nId5); }
//*****************************************************************************
/**
 * @brief Zpracuje for v uživatelském rozhraní FamilyTree.
 * @param {string} sType3 Vstupní hodnota type; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nId6 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function docsFor(sType3, nId6) { const aIds2 = new Set((oState.documentLinks || []).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX2 Hodnota nX2 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX2 => nX2.link_type === sType3 && +nX2.target_id === +nId6).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX3 Hodnota nX3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX3 => +nX3.document_id)); return oState.documents.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX4 Hodnota nX4 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX4 => aIds2.has(+nX4.id)); }
//*****************************************************************************
/**
 * @brief Zpracuje url v uživatelském rozhraní FamilyTree.
 * @param {string} sPath2 Vstupní hodnota path; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
/** @brief Vrátí chráněné API pro dokument, nikoli soubor jiného vlastníka.
 * @param {object} oDocument Záznam dokumentu rodokmenu.
 * @returns {string} Odkaz pro oprávněné uživatele.
 */
function documentFileUrl(oDocument){
 const sRemote=safeSourceUrl(oDocument?.file_path||'');
 return sRemote||OC.generateUrl('/apps/'+sAPP+'/api/documents/'+Number(oDocument.id)+'/file');
}
/** @brief Vrátí chráněné URL původního importu v daném rodokmenu.
 * @param {string} sPath Relativní cesta importního archivu.
 * @returns {string} Autentizované API nebo původní odkaz.
 */
function importSourceUrl(sPath){
 const sPathText=String(sPath||'');
 if(!/^Rodokmen\/Import\/[1-9][0-9]*\//.test(sPathText))return fileUrl(sPathText);
 const nTreeId=Number(sPathText.split('/')[2]);
 return OC.generateUrl('/apps/'+sAPP+'/api/trees/'+nTreeId+'/import-source')+'?path='+encodeURIComponent(sPathText);
}
function fileUrl(sPath2) { let sClean = String(sPath2 || ''); while (sClean.startsWith('/'))
    sClean = sClean.slice(1); const aParts2 = sClean.split('/'), sFile = aParts2.pop() || '', sDir = '/' + aParts2.join('/'); return OC.generateUrl('/apps/files/?dir={dir}&openfile={file}', { dir: sDir, file: sFile }); }
//*****************************************************************************
/**
 * @brief Zpracuje name v uživatelském rozhraní FamilyTree.
 * @param {unknown} oR6 Vstupní hodnota r; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function relationName(oR6) { const oA2 = byId(oR6.person1_id), oB2 = byId(oR6.person2_id); return (oA2 ? oA2.given_name + ' ' + oA2.surname : '') + ' — ' + (oB2 ? oB2.given_name + ' ' + oB2.surname : ''); }
//*****************************************************************************
/**
 * @brief Vrátí interval let narození a úmrtí osoby pro stručnou vizitku.
 * @param {unknown} oP3 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function years(oP3) { /**
 * @brief Získá ze zadané datumové hodnoty rok pro přehled života osoby.
 * @param {unknown} oS4 Datum, z něhož se má získat čtyřciferný rok.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnY = oS4 => oS4 ? String(oS4).match(/\d{4}/)?.[0] || oS4 : ''; return [fnY(oP3.birth_date), fnY(oP3.death_date)].filter(Boolean).join('–'); }
/** @brief Najde aktuální ruční posouzení vazby, oddělené od původního importu.
 * @param {number} nRelationId ID rodičovské vazby. @returns {object|null} Ruční posouzení.
 */
function parentLinkReview(nRelationId){
    const oRow=(oState?.research||[]).find(/** @h05-inline @brief Najde místní posouzení jednoznačného ID vazby. @returns {boolean} Shoda. */
        oItem=>+oItem.native_id===+nRelationId&&['parent_verification','partner_verification'].includes(oItem.entity_type)&&oItem.origin_key==='local_'+oItem.entity_type);
    return oRow?.data||null;
}
/** @brief Vyhodnotí jednotlivou vazbu, přičemž importovaný rozpor má přednost.
 * @param {number} nRelationId ID vazby. @returns {string} Účinný stav.
 */
function parentLinkStatus(nRelationId){
        const aRecords = researchRows('relationships').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oRow Hodnota oRow předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRow => +oRow.native_id === +nRelationId && !oRow.data.absent_in_current_file);
        const aValues2 = aRecords.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oRow2 Hodnota oRow2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oRow2 => String(oRow2.data.verification_status || 'unverified').toLowerCase());
        if (aValues2.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {string} sValue3 Hodnota sValue3 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sValue3 => ['challenged', 'disproven', 'conflict'].some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {string} sWord Hodnota sWord předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sWord => sValue3.includes(sWord))))
            return 'challenged';
        const oManual=parentLinkReview(nRelationId);
        if(oManual){
            if(oManual.status==='challenged')return 'challenged';
            if(oManual.status==='unverified')return 'unverified';
            if(!['verified','cited'].includes(oManual.status))return 'unverified';
            const bCitation=!!safeSourceUrl(oManual.source_url||'')||!!(oManual.archive&&oManual.signature&&oManual.image_number);
            const bDocument=(oState.documents||[]).some(/** @h05-inline @brief Ověří, že odkazovaný důkaz stále existuje v rodokmenu. @returns {boolean} Platnost odkazu. */
                oDoc=>+oDoc.id===+oManual.document_id&&oDoc.document_type!=='person_photo');
            const bPersonal=oManual.status==='verified'&&oManual.reason_code==='personal_knowledge'&&oManual.source_type==='family';
            const bWitness=oManual.reason_code==='person_testimony'&&oManual.source_type==='family'&&(oState.people||[]).some(/** @h05-inline @brief Ověří totožnost stále evidovaného svědka. @returns {boolean} Shoda. */
                oPerson=>+oPerson.id===+oManual.witness_person_id&&!!oManual.witness_stable_id&&oPerson.stable_id===oManual.witness_stable_id);
            return bCitation||bDocument||bPersonal||bWitness?oManual.status:'unverified';
        }
        if(!aRecords.length)return 'unverified';
        if (aValues2.every(/** @h05-inline
 * @brief Ověří podmínku pro jednotlivý prvek kontrolované kolekce.
 * @param {string} sValue4 Hodnota sValue4 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sValue4 => sValue4 === 'proven' || sValue4.startsWith('confirmed_primary')))
            return 'verified';
        if (aRecords.every(/** @h05-inline
 * @brief Ověří podmínku pro jednotlivý prvek kontrolované kolekce.
 * @param {unknown} oRow3 Hodnota oRow3 předaná callbacku.
 * @param {number} nIndex2 Hodnota nIndex2 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
(oRow3, nIndex2) => aValues2[nIndex2] === 'proven' || aValues2[nIndex2].startsWith('confirmed_primary') ||
            (!!oRow3.data.source_id && (aValues2[nIndex2].startsWith('confirmed_') || aValues2[nIndex2] === 'cited'))))
            return 'cited';
        return 'unverified';

}
/** Určí druh platného ověření bez povyšování svědectví na úřední doklad.
 * @param {number} nRelationId ID vazby. @returns {string} Druh důkazu.
 */
function parentVerificationKind(nRelationId){
 if(parentLinkStatus(nRelationId)!=='verified')return '';
 const oReview=parentLinkReview(nRelationId);
 if(!oReview)return 'other';
 if(['personal_knowledge','person_testimony'].includes(oReview.reason_code)||oReview.source_type==='family')return 'testimony';
 if(oReview.source_type==='primary'&&['birth_certificate','marriage_certificate','register_record','official_document'].includes(oReview.reason_code))return 'official';
 return 'other';
}
/** Vrátí lokalizovaný popis druhu důkazu. @param {string} sKind Druh. @returns {string} Popis. */
function verificationKindLabel(sKind){return fnTr(sKind==='official'?'Verified by official evidence':sKind==='testimony'?'Verified by personal testimony':'Verified by mixed or other evidence');}
/** Vykreslí značku jednotlivé vazby. @param {number} nRelationId ID. @returns {string} HTML. */
function parentLinkStatusMarkup(nRelationId){
 const sKind=parentVerificationKind(nRelationId);
 return sKind?`<span class="hc-ft-verified-status"><span class="hc-ft-verified-mark ${sKind}" style="color:${typeof oTreePrefs!=='undefined'?normalizeVerificationColors(oTreePrefs.verificationColors)[sKind]:'inherit'}">★</span><span>${fnEsc(verificationKindLabel(sKind))}</span></span>`:fnEsc(parentLinkStatusLabel(nRelationId));
}
/** @brief Vrátí lokalizovanou značku a stav jedné rodičovské vazby.
 * @param {number} nRelationId ID vazby. @returns {string} Popis stavu.
 */
function parentLinkStatusLabel(nRelationId){
    const sStatus=parentLinkStatus(nRelationId);
    const aLabels={verified:['★','Verified'],cited:['◇','Sourced link'],unverified:['?','Unverified'],challenged:['!',(oState.relationships||[]).some(/** @h05-inline @brief Rozliší partnerský rozpor. @returns {boolean} Shoda. */ oRelation=>+oRelation.id===+nRelationId&&oRelation.type==='partner')?'Partnership is disputed':'Parent link is disputed']};
    return aLabels[sStatus][0]+' '+(sStatus==='verified'?verificationKindLabel(parentVerificationKind(nRelationId)):fnTr(aLabels[sStatus][1]));
}
/** @brief Zobrazí ověření vztahu, výběr existujícího dokladu rodokmenu a serverem uložené údaje o posouzení.
 * @param {number} nRelationId ID vazby. @param {number} nPersonId Návrat do detailu osoby.
 * @returns {void} Otevře dialog.
 */
function parentLinkVerificationForm(nRelationId,nPersonId){
    const aReasons=[['custom','Custom reason'],['birth_certificate','Birth certificate inspected'],['marriage_certificate','Marriage certificate inspected'],['register_record','Register entry inspected'],['official_document','Other official document inspected'],['other_document','Other document inspected'],['personal_knowledge','Personal knowledge of the family'],['person_testimony','Testimony of a person in the family tree']];
    const oRelation=oState.relationships.find(/** @h05-inline @brief Najde rodičovskou vazbu. @returns {boolean} Shoda. */
        oItem=>+oItem.id===+nRelationId&&['parent','partner'].includes(oItem.type));
    if(!oRelation)return;
    const bPartner=oRelation.type==='partner';
    const nTreeId=nCurrent,bEdit=!!oState.canEdit,oReview=parentLinkReview(nRelationId)||{};
    const sStatus=oReview.status||parentLinkStatus(nRelationId),sType=oReview.source_type||'primary';
    const aStatuses=[['unverified','Unverified'],['cited','Sourced link'],['verified','Verified'],['challenged',bPartner?'Partnership is disputed':'Parent link is disputed']];
    const aTypes=[['primary','Primary source'],['secondary','Secondary source'],['family','Family testimony'],['other','Other']];
    const aDocuments=(oState.documents||[]).filter(/** @h05-inline @brief Vybere doklady kromě spravovaných portrétů. @returns {boolean} Shoda typu. */
        oDoc=>oDoc.document_type!=='person_photo');
    const aPersons=new Set([+oRelation.person1_id,+oRelation.person2_id]);
    const aEventIds=new Set((oState.events||[]).filter(/** @h05-inline @brief Vybere události rodiče a dítěte. @returns {boolean} Shoda. */
        oEvent=>aPersons.has(+oEvent.person_id)).map(/** @h05-inline @brief Vrátí ID události. @returns {number} ID. */oEvent=>+oEvent.id));
    const aRelatedIds=new Set((oState.documentLinks||[]).filter(/** @h05-inline @brief Vybere vazby dokumentů k oběma osobám, jejich událostem nebo ověřovanému vztahu. @returns {boolean} Shoda. */
        oLink=>(oLink.link_type==='person'&&aPersons.has(+oLink.target_id))||(oLink.link_type==='event'&&aEventIds.has(+oLink.target_id))||(oLink.link_type==='relation'&&+oLink.target_id===+nRelationId)).map(/** @h05-inline @brief Vrátí ID připojeného dokladu. @returns {number} ID. */oLink=>+oLink.document_id));
    const aGroups=[[],[],[]];
    for(const oDoc of aDocuments){
        const nGroup=oDoc.document_type==='journal_attachment'?2:(aRelatedIds.has(+oDoc.id)||aPersons.has(+oDoc.person_id)?0:1);
        aGroups[nGroup].push(oDoc);
    }
    const aGroupLabels=['Related documents','Other documents','Journal attachment'];
    const sOptions=aGroups.map(/** @h05-inline @brief Vytvoří skupiny dokladů a bezpečné popisky. @returns {string} HTML voleb. */
        (aGroup,nIndex)=>aGroup.length?`<optgroup label="${fnEsc(fnTr(aGroupLabels[nIndex]))}">${aGroup.map(/** @h05-inline @brief Vytvoří bezpečnou možnost dokladu. @returns {string} HTML volby. */
        oDoc=>`<option value="${Number(oDoc.id)}" ${+oDoc.id===+oReview.document_id?'selected':''}>${fnEsc(oDoc.title)}</option>`).join('')}</optgroup>`:'').join('');
    const aWitnesses=[...(oState.people||[])].sort(/** @h05-inline @brief Seřadí svědky podle příjmení a jména. @returns {number} Pořadí. */
        (oLeft,oRight)=>String(oLeft.surname||'').localeCompare(String(oRight.surname||''))||String(oLeft.given_name||'').localeCompare(String(oRight.given_name||''))||Number(oLeft.id)-Number(oRight.id));
    const sWitnessOptions=aWitnesses.map(/** @h05-inline @brief Vytvoří volbu svědka se stabilním ID osoby. @returns {string} HTML. */
        oPerson=>`<option value="${Number(oPerson.id)}" ${+oPerson.id===+oReview.witness_person_id&&oPerson.stable_id===oReview.witness_stable_id?'selected':''}>${fnEsc(relationshipLabel(oPerson.id))}${oPerson.birth_date?' · '+fnEsc(oPerson.birth_date):''} (#${Number(oPerson.id)})</option>`).join('');
    const bWitnessMissing=oReview.reason_code==='person_testimony'&&!aWitnesses.some(/** @h05-inline @brief Ověří dostupnost uloženého svědka. @returns {boolean} Shoda. */
        oPerson=>+oPerson.id===+oReview.witness_person_id&&oPerson.stable_id===oReview.witness_stable_id);
    const bMissing=!!oReview.document_title&&!aDocuments.some(/** @h05-inline @brief Ověří dostupnost dřívější přílohy. @returns {boolean} Shoda. */
        oDoc=>+oDoc.id===+oReview.document_id);
    const hBody=openModal(fnTr(bPartner?'Partnership verification':'Parent link verification'),`<form class="hc-familytree-journal-form" data-parent-review>
      <p><b>${fnEsc(relationshipLabel(oRelation.person1_id))} ${bPartner?'↔':'→'} ${fnEsc(relationshipLabel(oRelation.person2_id))}</b></p>
      <p>${parentLinkStatusMarkup(nRelationId)}</p>
      ${oReview.reviewed_by?`<p>${fnEsc(fnTr('Last reviewed by'))}: ${fnEsc(oReview.reviewed_by)} · ${fnEsc(new Date(Number(oReview.reviewed_at)*1000).toLocaleString())}</p>`:''}
      ${bMissing?`<p>${fnEsc(fnTr('Attachment file is missing.'))} ${fnEsc(oReview.document_title)}</p>`:''}
      ${bWitnessMissing?`<p>${fnEsc(fnTr('Witness is no longer available.'))} ${fnEsc(oReview.witness_name||'')}</p>`:''}
      <fieldset class="hc-familytree-parent-review-fields" ${bEdit?'':'disabled'}>
      <label>${fnEsc(fnTr('Verification status'))}<select name="status">${aStatuses.map(/** @h05-inline @brief Vytvoří volbu stavu. @returns {string} HTML. */
        aItem=>`<option value="${aItem[0]}" ${sStatus===aItem[0]?'selected':''}>${fnEsc(fnTr(aItem[1]))}</option>`).join('')}</select></label>
      <label>${fnEsc(fnTr('Source type'))}<select name="source_type">${aTypes.map(/** @h05-inline @brief Vytvoří volbu typu pramene. @returns {string} HTML. */
        aItem=>`<option value="${aItem[0]}" ${sType===aItem[0]?'selected':''}>${fnEsc(fnTr(aItem[1]))}</option>`).join('')}</select></label>
      <label>${fnEsc(fnTr('Source URL'))}<input name="source_url" type="url" maxlength="1024" value="${fnEsc(oReview.source_url||'')}"></label>
      <label>${fnEsc(fnTr('Archive'))}<input name="archive" maxlength="255" value="${fnEsc(oReview.archive||'')}"></label>
      <label>${fnEsc(fnTr('Register signature'))}<input name="signature" maxlength="128" value="${fnEsc(oReview.signature||'')}"></label>
      <label>${fnEsc(fnTr('Image number'))}<input name="image_number" maxlength="64" value="${fnEsc(oReview.image_number||'')}"></label>
      <label>${fnEsc(fnTr('Evidence document'))}<select name="document_id"><option value="">—</option>${sOptions}</select></label>
      <p data-review-document-open></p>
      <label>${fnEsc(fnTr('Verification basis'))}<select name="reason_code">${aReasons.map(/** @h05-inline @brief Vytvoří lokalizovanou předvolbu důvodu. @returns {string} HTML. */
        aItem=>`<option value="${aItem[0]}" ${(oReview.reason_code||'custom')===aItem[0]?'selected':''}>${fnEsc(fnTr(aItem[1]))}</option>`).join('')}</select></label>
      <label data-review-witness ${oReview.reason_code==='person_testimony'?'':'hidden'}>${fnEsc(fnTr('Witness'))}<select name="witness_person_id"><option value="">—</option>${sWitnessOptions}</select></label>
      <label><span data-review-reason-label>${fnEsc(fnTr(!oReview.reason_code||oReview.reason_code==='custom'?'Verification reason':'Additional note (optional)'))}</span><textarea name="reason" maxlength="4000">${fnEsc(oReview.reason||'')}</textarea></label>
      <label data-review-confirm><input name="confirmed" type="checkbox"> ${fnEsc(fnTr(bPartner?'I have checked the evidence and confirm this partnership.':'I have checked the evidence and confirm this parent link.'))}</label>
      </fieldset>
      <p>${fnEsc(fnTr('Personal knowledge and testimony of a selected person need no document or citation. Other sources require a citation or attached document.'))} ${fnEsc(fnTr('Explicit confirmation and a reason are required to verify a link.'))}</p>
      <details class="hc-ft-context-help"><summary>${fnEsc(fnTr('User guide'))} – ${fnEsc(fnTr('Verification marks'))}</summary>${userGuideMarkup(true)}</details>
      <details data-review-history><summary>${fnEsc(fnTr('Change history'))}</summary><div data-review-history-content></div></details>
      <p data-review-error role="status" aria-live="polite"></p>
      <div class="hc-familytree-form-actions"><button type="button" data-review-back>${fnEsc(fnTr('Cancel'))}</button>${bEdit?`<button type="submit" class="primary">${fnEsc(fnTr('Save'))}</button>`:''}</div></form>`,{closeOnBackdrop:false});
    const hForm=hBody.querySelector('[data-parent-review]'),hError=hForm.querySelector('[data-review-error]');
    for(const [sKind,sColor] of Object.entries(normalizeVerificationColors(oTreePrefs.verificationColors)))hBody.style.setProperty('--hc-ft-verified-'+sKind,sColor);
    for(const [sKind,sColor] of Object.entries(normalizeRelationshipColors(oTreePrefs.relationshipColors)))hBody.style.setProperty('--hc-ft-link-'+sKind,sColor);
    hForm.querySelector('[data-review-back]').onclick=/** @h05-inline @brief Vrátí detail osoby. @returns {void} Návrat. */
        ()=>personDetail(nPersonId);
    const fnDocumentLink=/** @h05-inline @brief Aktualizuje chráněný odkaz na právě vybraný důkaz. @returns {void} Změna odkazu. */()=>{
        const hTarget=hForm.querySelector('[data-review-document-open]');hTarget.replaceChildren();
        const oDoc=aDocuments.find(/** @h05-inline @brief Najde zvolenou přílohu. @returns {boolean} Shoda. */oItem=>+oItem.id===+hForm.elements.document_id.value);
        if(oDoc){const hLink=document.createElement('a');hLink.href=documentFileUrl(oDoc);hLink.target='_blank';hLink.rel='noopener noreferrer';hLink.textContent=fnTr('Open')+' – '+oDoc.title;hTarget.append(hLink);}
    };
    hForm.elements.document_id.onchange=fnDocumentLink;fnDocumentLink();
    const hHistory=hForm.querySelector('[data-review-history]'),hHistoryContent=hForm.querySelector('[data-review-history-content]');
    hHistory.ontoggle=/** @h05-inline @brief Načte historii posouzení jen po rozbalení. @returns {Promise<void>} Dokončení. */async ()=>{
        if(!hHistory.open)return;
        try{
            const aHistory=await fnApi('/api/relationships/'+nRelationId+'/verification');
            hHistoryContent.innerHTML=aHistory.map(/** @h05-inline @brief Vykreslí historii stavu a pramene. @returns {string} HTML. */
                oEntry=>{const oData=oEntry.verification||{},aStatus=aStatuses.find(/** @h05-inline @brief Najde popisek stavu. @returns {boolean} Shoda. */aItem=>aItem[0]===oData.status);
                return `<article class="hc-familytree-journal-item"><b>${fnEsc(fnTr(aStatus?.[1]||'Unverified'))}</b><small>${fnEsc(oEntry.actor_uid)} · ${fnEsc(new Date(Number(oEntry.created_at)*1000).toLocaleString())}</small><p>${fnEsc(oData.reason_code&&oData.reason_code!=='custom'?fnTr(aReasons.find(/** @h05-inline @brief Najde popisek důvodu. @returns {boolean} Shoda. */aItem=>aItem[0]===oData.reason_code)?.[1]||'Custom reason'):'')}${oData.reason_code&&oData.reason_code!=='custom'&&oData.reason?' · ':''}${fnEsc(oData.reason||'')}</p><p>${fnEsc([oData.archive,oData.signature,oData.image_number,oData.source_url,oData.document_title,oData.witness_name?fnTr('Witness')+': '+oData.witness_name:''].filter(Boolean).join(' · '))}</p></article>`;
                }).join('')||'—';
        }catch(oError){hHistoryContent.textContent=oError.message;}
    };
    if(!bEdit)return;
    const fnRequired=/** @h05-inline @brief Nastaví potvrzení a odůvodnění podle vybraného stavu. @returns {void} Změna formuláře. */()=>{
        const bVerified=hForm.elements.status.value==='verified';
        hForm.querySelector('[data-review-confirm]').hidden=!bVerified;
        hForm.elements.confirmed.required=bVerified;
        const bWitness=hForm.elements.reason_code.value==='person_testimony';
        hForm.querySelector('[data-review-witness]').hidden=!bWitness;
        hForm.elements.witness_person_id.required=bWitness;
        hForm.elements.witness_person_id.disabled=!bWitness;
        if(bWitness)hForm.elements.source_type.value='family';
        for(const sField of ['source_url','archive','signature','image_number','document_id']){const hField=hForm.elements[sField];hField.disabled=bWitness;hField.closest('label').hidden=bWitness;}
        hForm.querySelector('[data-review-document-open]').hidden=bWitness;
        hForm.elements.source_type.disabled=bWitness;
        const bCustom=hForm.elements.reason_code.value==='custom';
        hForm.elements.reason.required=bVerified&&bCustom;
        hForm.querySelector('[data-review-reason-label]').textContent=fnTr(bCustom?'Verification reason':'Additional note (optional)');
    };
    hForm.elements.status.onchange=fnRequired;
    hForm.elements.reason_code.onchange=/** @h05-inline @brief Nastaví typ osobního svědectví a povinnost poznámky. @returns {void} Aktualizace formuláře. */()=>{
        if(['personal_knowledge','person_testimony'].includes(hForm.elements.reason_code.value))hForm.elements.source_type.value='family';
        else if(['birth_certificate','marriage_certificate','register_record','official_document'].includes(hForm.elements.reason_code.value))hForm.elements.source_type.value='primary';
        fnRequired();
    };fnRequired();
    hForm.onsubmit=/** @h05-inline @brief Odešle ruční posouzení a obnoví značky z nového serverového stavu. @returns {Promise<void>} Dokončení uložení. */async oEvent=>{
        oEvent.preventDefault();if(!hForm.reportValidity()||nCurrent!==nTreeId)return;
        const oData=Object.fromEntries(new FormData(hForm));oData.source_type=hForm.elements.source_type.value;oData.confirmed=hForm.elements.confirmed.checked;
        const hButton=hForm.querySelector('[type=submit]');hButton.disabled=true;hError.textContent='';
        try{await fnApi('/api/relationships/'+nRelationId+'/verification',{method:'PUT',body:JSON.stringify(oData)});
            if(nCurrent===nTreeId){await selectTree(nTreeId);if(hBody.isConnected&&nCurrent===nTreeId)personDetail(nPersonId);}}
        catch(oError){hError.textContent=oError.message;hButton.disabled=false;}
    };
}

//*****************************************************************************
/**
 * @brief Zpracuje důkaz v uživatelském rozhraní FamilyTree.
 * @param {number} nId7 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function relationshipEvidence(nId7) {
    const aParents = oState.relationships.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oRelation2 Hodnota oRelation2 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRelation2 => oRelation2.type === 'parent' && +oRelation2.person2_id === +nId7);
    if (!aParents.length)
        return { kind: 'none', symbol: '·', label: fnTr("No parents are entered in this tree") };
    const aStatus=aParents.map(/** @h05-inline @brief Vyhodnotí rodičovské vazby. @returns {string} Stav. */
        oRelation=>parentLinkStatus(Number(oRelation.id)));
    if (aStatus.includes('challenged'))
        return { kind: 'challenged', symbol: '!', label: fnTr("Parent link is disputed") };
    if (aStatus.every(/** @h05-inline
 * @brief Ověří podmínku pro jednotlivý prvek kontrolované kolekce.
 * @param {string} sValue5 Hodnota sValue5 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sValue5 => sValue5 === 'verified'))
    {
        const aKinds=new Set(aParents.map(/** Určí typ každého platného důkazu. @param {object} oRelation Vazba. @returns {string} Druh. */ oRelation=>parentVerificationKind(Number(oRelation.id))));
        const sKind=aKinds.size===1?[...aKinds][0]:'other';
        return {kind:'verified '+sKind,symbol:'★',label:verificationKindLabel(sKind)+' · '+fnTr('All displayed parent links are verified')};
    }
    if (aStatus.every(/** @h05-inline
 * @brief Ověří podmínku pro jednotlivý prvek kontrolované kolekce.
 * @param {string} sValue6 Hodnota sValue6 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sValue6 => sValue6 === 'verified' || sValue6 === 'cited'))
        return { kind: 'cited', symbol: '◇', label: fnTr("Parent links have sources, but are not all verified") };
    return { kind: 'unverified', symbol: '?', label: fnTr("At least one entered parent link is unverified") };
}
//*****************************************************************************
/**
 * @brief Zpracuje kartu v uživatelském rozhraní FamilyTree.
 * @param {unknown} oP4 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nX5 Vstupní hodnota x; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nY Vstupní hodnota y; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function card(oP4, nX5, nY) {
    const oImported = importedPhoto(oP4), oPhoto = personPhotoSource(oP4) ? fnHtml `<img src="${fnEsc(personPhotoSource(oP4))}" alt="">` : oImported ? fnHtml `<img src="${fnEsc(researchMediaUrl(oImported.id))
    }" alt="">` : fnHtml `<span class="hc-familytree-avatar">${oP4.gender === 'female' ? '👩' : oP4.gender === 'male' ? '👨' : '👤'}</span>`;
    const nDx = Number.isFinite(+oP4.layout_x) ? +oP4.layout_x : 0, nDy = Number.isFinite(+oP4.layout_y) ? +oP4.layout_y : 0, oEvidence = relationshipEvidence(oP4.id);
    return fnHtml `<button class="hc-familytree-person ${+oP4.id === +oState.tree.root_person_id ? 'root' : ''} ${oSelectedIds.has(+oP4.id) ? 'selected' : ''}" data-person="${oP4.id}" style="left:${
    Math.round(nX5)}px;top:${Math.round(nY)}px;--hc-familytree-dx:${nDx}px;--hc-familytree-dy:${nDy}px" title="${oState.canEdit ? fnTr("Drag to reposition") : ''}">${oPhoto
    }<span class="hc-familytree-person-info"><span class="hc-familytree-person-title"><strong>${fnEsc((oP4.given_name + ' ' + oP4.surname).trim())
    }</strong><span class="hc-familytree-evidence-badge ${oEvidence.kind}" role="img" aria-label="${fnEsc(oEvidence.label)}" title="${fnEsc(oEvidence.label)}">${oEvidence.symbol
    }</span></span><small>${fnEsc(years(oP4) || oP4.birth_place || '')}</small></span></button>`;
}
//*****************************************************************************
/**
 * @brief Zpracuje path v uživatelském rozhraní FamilyTree.
 * @param {unknown} oA3 Vstupní hodnota a; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oB3 Vstupní hodnota b; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {string} sType4 Vstupní hodnota type; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function connectionPath(oA3, oB3, sType4) {
    const nDx2 = oB3.cx - oA3.cx, nDy2 = oB3.cy - oA3.cy;
    const bHorizontal = sType4 === 'partner' ? Math.abs(nDx2) >= Math.abs(nDy2) : Math.abs(nDx2) > Math.max(120, Math.abs(nDy2) * 1.5);
    if (bHorizontal) {
        const bRight = nDx2 >= 0, oStartX = bRight ? oA3.right : oA3.left, oEndX = bRight ? oB3.left : oB3.right;
        if (Math.abs(nDy2) < 1)
            return `M ${oStartX} ${oA3.cy} H ${oEndX}`;
        const nMiddle = (oStartX + oEndX) / 2;
        return `M ${oStartX} ${oA3.cy} H ${nMiddle} V ${oB3.cy} H ${oEndX}`;
    }
    const bDown = nDy2 >= 0, oStartY = bDown ? oA3.bottom : oA3.top, oEndY = bDown ? oB3.top : oB3.bottom, nMidY = (oStartY + oEndY) / 2;
    return `M ${oA3.cx} ${oStartY} V ${nMidY} H ${oB3.cx} V ${oEndY}`;
}
//*****************************************************************************
/**
 * @brief Zpracuje label v uživatelském rozhraní FamilyTree.
 * @param {number} nId8 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function relationshipLabel(nId8) { const oPerson4 = byId(nId8); return oPerson4 ? (oPerson4.given_name + ' ' + oPerson4.surname).trim() : fnTr("Unknown person"); }
//*****************************************************************************
/**
 * @brief Zpracuje odkaz v uživatelském rozhraní FamilyTree.
 * @param {string} sPath3 Vstupní hodnota path; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {string} sKind Vstupní hodnota kind; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {string} sLabel Vstupní hodnota label; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oExtra Vstupní hodnota extra; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function svgLink(sPath3, sKind, sLabel, oExtra = '') {
    return fnHtml `<g class="hc-familytree-link ${sKind} ${oExtra}"><path class="hc-familytree-link-line" d="${sPath3}"/><path class="hc-familytree-link-hit" d="${sPath3
    }" tabindex="0" role="img" aria-label="${fnEsc(sLabel)}"><title>${fnEsc(sLabel)}</title></path></g>`;
}
/** Rozloží ortogonální SVG trasu na úseky. @param {string} sPath Cesta M/H/V. @returns {Array} Úseky s původním směrem a místy úprav. */
function relationshipSegments(sPath){
 const aTokens=sPath.trim().split(/\s+/),aSegments=[];let nX=0,nY=0,bMove=true;
 for(let nI=0;nI<aTokens.length;){
  const sCmd=aTokens[nI++];if(sCmd==='M'){nX=Number(aTokens[nI++]);nY=Number(aTokens[nI++]);bMove=true;continue;}
  if(sCmd!=='H'&&sCmd!=='V')return [];
  const nEnd=Number(aTokens[nI++]),bH=sCmd==='H',nStart=bH?nX:nY;
  if(nEnd!==nStart){aSegments.push({bH,bMove,nFixed:bH?nY:nX,nStart,nEnd,nLo:Math.min(nStart,nEnd),nHi:Math.max(nStart,nEnd),aCuts:[]});bMove=false;}
  if(bH)nX=nEnd;else nY=nEnd;
 }
 return aSegments;
}
/** Vykreslí upravený úsek. @param {object} oSeg Úsek. @returns {string} SVG cesta s mezerami nebo obloučky. */
function relationshipSegmentPath(oSeg){
 const {bH,nFixed,nStart,nEnd}=oSeg,nDir=nEnd>=nStart?1:-1;
 /** Převede souřadnici na bod. @param {number} nPos Poloha. @returns {string} SVG bod. */
 const fnPoint=nPos=>bH?`${nPos} ${nFixed}`:`${nFixed} ${nPos}`;
 const aCuts=oSeg.aCuts.sort(/** Seřadí úpravy po směru. @param {object} oA První. @param {object} oB Druhá. @returns {number} Rozdíl. */ (oA,oB)=>nDir*(oA.nPos-oB.nPos));
 let sPath=oSeg.bMove?`M ${fnPoint(nStart)}`:'';
 for(const {nPos,nRadius,bArc} of aCuts){
  const nA=nPos-nDir*nRadius,nB=nPos+nDir*nRadius;
  sPath+=` L ${fnPoint(nA)}`+(bArc?` A ${nRadius} ${nRadius} 0 0 ${nDir>0?1:0} ${fnPoint(nB)}`:` M ${fnPoint(nB)}`);
 }
 return sPath+` L ${fnPoint(nEnd)}`;
}
/** Upraví pouze vnitřní ortogonální křížení nezávislých tras. @param {Array} aLinks Trasy s identitou rodiny. @param {string} sMode Režim. @returns {Array<string>} Hotové SVG cesty ve stejném pořadí. */
function relationshipCrossPaths(aLinks,sMode,aNodes=[]){
 if(sMode!=='gap'&&sMode!=='arc')return aLinks.map(/** Vrátí cestu. @param {object} oLink Trasa. @returns {string} Cesta. */ oLink=>oLink.sPath);
 const aHorizontal=[],aVertical=[],aRoutes=aLinks.map(/** Rozloží trasu. @param {object} oLink Trasa. @param {number} nI Index. @returns {Array} Úseky. */ (oLink,nI)=>{
  const aSegs=relationshipSegments(oLink.sPath);for(const oSeg of aSegs){oSeg.sGroup=oLink.sGroup;oSeg.nLink=nI;(oSeg.bH?aHorizontal:aVertical).push(oSeg);}return aSegs;
 });
 aVertical.sort(/** Seřadí svislice. @param {object} oA První. @param {object} oB Druhá. @returns {number} Rozdíl. */ (oA,oB)=>oA.nFixed-oB.nFixed);
 /** Najde první svislici napravo od X. @param {number} nX X. @returns {number} Index. */
 const fnLower=nX=>{let nLo=0,nHi=aVertical.length;while(nLo<nHi){const nMid=(nLo+nHi)>>1;if(aVertical[nMid].nFixed<nX)nLo=nMid+1;else nHi=nMid;}return nLo;};
 /** Prověří prostor bez překrytí již přidané úpravy. @param {object} oSeg Úsek. @param {number} nPos Poloha. @param {number} nRadius Poloměr. @returns {boolean} Volné místo. */
 const fnFits=(oSeg,nPos,nRadius)=>nPos-nRadius>oSeg.nLo+1&&nPos+nRadius<oSeg.nHi-1&&!oSeg.aCuts.some(/** Ověří kolizi úprav. @param {object} oCut Úprava. @returns {boolean} Kolize. */ oCut=>Math.abs(oCut.nPos-nPos)<oCut.nRadius+nRadius+2);
 const oJunctions=new Map();for(const oNode of aNodes){if(!oJunctions.has(oNode.sGroup))oJunctions.set(oNode.sGroup,[]);oJunctions.get(oNode.sGroup).push(oNode);}
 /** Chrání skutečné odbočky na průběžné větvi. @param {object} oSeg Úsek. @param {number} nPos Poloha. @param {number} nRadius Poloměr. @returns {boolean} Bezpečné místo. */
 const fnSafe=(oSeg,nPos,nRadius)=>fnFits(oSeg,nPos,nRadius)&&!(oJunctions.get(oSeg.sGroup)||[]).some(/** Zjistí blízkost skutečné odbočky. @param {object} oNode Uzlový bod. @returns {boolean} Kolize. */ oNode=>Math.abs((oSeg.bH?oNode.nY:oNode.nX)-oSeg.nFixed)<1&&Math.abs((oSeg.bH?oNode.nX:oNode.nY)-nPos)<nRadius+5);
 const nR=6;
 for(const oH of aHorizontal){
  for(let nI=fnLower(oH.nLo+nR+1);nI<aVertical.length&&aVertical[nI].nFixed<oH.nHi-nR-1;nI++){
   const oV=aVertical[nI],nX=oV.nFixed,nY=oH.nFixed;
   if(oH.sGroup===oV.sGroup||nY<=oV.nLo+1||nY>=oV.nHi-1)continue;
   // Oblouk je skutečný SVG oblouk; pod jeho vrcholem se odstraní jen několik pixelů svislice, aby nevzniklo další falešné spojení.
   if(sMode==='arc'){
    if(fnSafe(oH,nX,nR)&&fnSafe(oV,nY-nR,2.4)){
     oH.aCuts.push({nPos:nX,nRadius:nR,bArc:true});oV.aCuts.push({nPos:nY-nR,nRadius:2.4,bArc:false});
    }else if(fnSafe(oV,nY,nR)&&fnSafe(oH,nX+nR,2.4)){
     oV.aCuts.push({nPos:nY,nRadius:nR,bArc:true});oH.aCuts.push({nPos:nX+nR,nRadius:2.4,bArc:false});
    }
   }else if(fnSafe(oH,nX,nR))oH.aCuts.push({nPos:nX,nRadius:nR,bArc:false});
   else if(fnSafe(oV,nY,nR))oV.aCuts.push({nPos:nY,nRadius:nR,bArc:false});
  }
 }
 return aRoutes.map(/** Zachová původní trasu, pokud se nezměnila. @param {Array} aSegs Úseky. @param {number} nI Index. @returns {string} Cesta. */ (aSegs,nI)=>aSegs.some(/** Ověří úpravy. @param {object} oSeg Úsek. @returns {boolean} Má úpravu. */ oSeg=>oSeg.aCuts.length)?aSegs.map(relationshipSegmentPath).join(' '):aLinks[nI].sPath);
}
//*****************************************************************************
/**
 * @brief Vytvoří SVG spojnice rodin z aktuálních pozic karet. Přímé sourozenecké úseky jsou odlišeny od rodičovských větví.
 * @param {Map} aPoints Mapa ID osob na souřadnice a rozměry karet.
 * @returns {string} SVG značky spojnic; nemění pozice, data ani stav.
 */
function familyConnections(aPoints) {
    const oByChild = new Map(), aPartners = [];
    for (const oRelation4 of oState.relationships) {
        const nA = +oRelation4.person1_id, nB = +oRelation4.person2_id;
        if (!aPoints.has(String(nA)) || !aPoints.has(String(nB)))
            continue;
        if (oRelation4.type === 'parent') {
            if (!oByChild.has(nB))
                oByChild.set(nB, new Map());
            oByChild.get(nB).set(nA, oRelation4);
        }
        else if (oRelation4.type === 'partner')
            aPartners.push(oRelation4);
    }
    const oFamilies = new Map();
    for (const [oChild, oParentRows] of oByChild) {
        const aParents2 = [...oParentRows.keys()].sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA4 Hodnota oA4 předaná callbacku.
 * @param {unknown} oB4 Hodnota oB4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA4, oB4) => oA4 - oB4), sKey4 = aParents2.join('|')+';'+aParents2.filter(/** Určí zpochybněné rodiče. @param {number} nId ID. @returns {boolean} Stav. */ nId=>oParentRows.get(nId)?.research_status==='challenged').join('|');
        if (!oFamilies.has(sKey4))
            oFamilies.set(sKey4, { parents: aParents2, children: [], relations: new Map() });
        const oFamily = oFamilies.get(sKey4);
        oFamily.children.push(oChild);
        for (const [sId2, oRelation5] of oParentRows)
            oFamily.relations.set(sId2 + '|' + oChild, oRelation5);
    }
    // Overlapping family intervals on the same generation get distinct rails.
    // This keeps horizontal and vertical links from merging into a false union.
    const aRoutes = [...oFamilies.values()].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oFamily2 Hodnota oFamily2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oFamily2 => {
        const aChildren = oFamily2.children.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId3 Hodnota sId3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId3 => aPoints.get(String(sId3))).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA5 Hodnota oA5 předaná callbacku.
 * @param {unknown} oB5 Hodnota oB5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA5, oB5) => oA5.cx - oB5.cx);
        const aParents3 = oFamily2.parents.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId4 Hodnota sId4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId4 => aPoints.get(String(sId4))).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA6 Hodnota oA6 předaná callbacku.
 * @param {unknown} oB6 Hodnota oB6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA6, oB6) => oA6.cx - oB6.cx);
        const aAll = [...aChildren, ...aParents3];
        return { family: oFamily2, children: aChildren, parents: aParents3, row: Math.round(aChildren[0].top / 80),
            lo: Math.min(...aAll.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPoint Hodnota oPoint předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPoint => oPoint.cx)), hi: Math.max(...aAll.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPoint2 Hodnota oPoint2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPoint2 => oPoint2.cx)), lane: 0 };
    }).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA7 Hodnota oA7 předaná callbacku.
 * @param {unknown} oB7 Hodnota oB7 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA7, oB7) => oA7.row - oB7.row || oA7.lo - oB7.lo);
    const oRails = new Map();
    for (const oRoute of aRoutes) {
        const oLanes = oRails.get(oRoute.row) || [];
        while (oLanes[oRoute.lane]?.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oOther Hodnota oOther předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oOther => oRoute.lo <= oOther.hi + 28 && oRoute.hi >= oOther.lo - 28))
            oRoute.lane++;
        (oLanes[oRoute.lane] ??= []).push(oRoute);
        oRails.set(oRoute.row, oLanes);
    }
    const oParentUses = new Map();
    for (const oRoute2 of aRoutes) {
        oRoute2.parentOffsets = new Map();
        for (const sId5 of oRoute2.family.parents) {
            if (!oParentUses.has(sId5))
                oParentUses.set(sId5, []);
            oParentUses.get(sId5).push(oRoute2);
        }
    }
    for (const [sId6, oUses] of oParentUses) {
        oUses.sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA8 Hodnota oA8 předaná callbacku.
 * @param {unknown} oB8 Hodnota oB8 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA8, oB8) => oA8.children.reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum Hodnota oSum předaná callbacku.
 * @param {unknown} oPoint3 Hodnota oPoint3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum, oPoint3) => oSum + oPoint3.cx, 0) / oA8.children.length -
            oB8.children.reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum2 Hodnota oSum2 předaná callbacku.
 * @param {unknown} oPoint4 Hodnota oPoint4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum2, oPoint4) => oSum2 + oPoint4.cx, 0) / oB8.children.length);
        oUses.forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oRoute3 Hodnota oRoute3 předaná callbacku.
 * @param {number} nIndex3 Hodnota nIndex3 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
(oRoute3, nIndex3) => oRoute3.parentOffsets.set(sId6, (nIndex3 - (oUses.length - 1) / 2) * 18));
    }
    const aLinks=[],aNodes=[];
    /** Přidá trasu se sémantickým identifikátorem rodiny. @param {string} sPath SVG cesta. @param {string} sKind Typ. @param {string} sLabel Popis. @param {string} sGroup Rodina. @param {string} sExtra Stav. @returns {void} Záznam trasy. */
    const fnAdd=(sPath,sKind,sLabel,sGroup,sExtra='')=>aLinks.push({sPath,sKind,sLabel,sGroup,sExtra});
    for (const [nRoute,oRoute] of aRoutes.entries()) {
        const {family:oFamily,children:aChildren,parents:aParents,lane:nLane,parentOffsets:oOffsets}=oRoute,sGroup='family-'+nRoute;
        const sParentNames=oFamily.parents.map(relationshipLabel).join(' + '),sChildNames=oFamily.children.map(relationshipLabel).join(', '),sLabel=`${fnTr('Parent-child branch')}: ${sParentNames} → ${sChildNames}`;
        const bAbove=Math.max(...aChildren.map(/** Vrátí střed. @param {object} oP Karta. @returns {number} Y. */ oP=>oP.cy))<Math.min(...aParents.map(/** Vrátí střed. @param {object} oP Karta. @returns {number} Y. */ oP=>oP.cy));
        const nDir=bAbove?-1:1;
        const nParentEdge=bAbove?Math.min(...aParents.map(/** Vrátí horní hranu. @param {object} oP Karta. @returns {number} Y. */ oP=>oP.top)):Math.max(...aParents.map(/** Vrátí dolní hranu. @param {object} oP Karta. @returns {number} Y. */ oP=>oP.bottom));
        const nChildEdge=bAbove?Math.max(...aChildren.map(/** Vrátí dolní hranu. @param {object} oP Karta. @returns {number} Y. */ oP=>oP.bottom)):Math.min(...aChildren.map(/** Vrátí horní hranu. @param {object} oP Karta. @returns {number} Y. */ oP=>oP.top));
        const nGap=(nChildEdge-nParentEdge)*nDir;
        // Při ručním přesunu do stejné řady raději samostatné skutečné vazby, nikoli převrácená společná větev.
        if(nGap<12){
          for(const nChild of oFamily.children)for(const nParent of oFamily.parents){
           const bChallenged=oFamily.relations.get(nParent+'|'+nChild)?.research_status==='challenged';
           fnAdd(connectionPath(aPoints.get(String(nParent)),aPoints.get(String(nChild)),'parent'),'parent',`${fnTr('Parent')}: ${relationshipLabel(nParent)} → ${relationshipLabel(nChild)}${bChallenged?' · '+fnTr('challenged link'):''}`,sGroup,bChallenged?'challenged':'');
          }
          continue;
        }
        const nInset=Math.min(28+nLane*9,nGap*.42),nParentY=nParentEdge+nDir*nInset,nChildY=nChildEdge-nDir*nInset;
        const aAnchors=oFamily.parents.map(/** Vrátí bezpečnou kotvu rodiče. @param {number} nId ID. @returns {number} X. */ nId=>{const oP=aPoints.get(String(nId));return Math.max(oP.left+5,Math.min(oP.right-5,oP.cx+(oOffsets.get(nId)||0)));}).sort(/** Seřadí souřadnice. @param {number} nA X. @param {number} nB X. @returns {number} Rozdíl. */ (nA,nB)=>nA-nB);
        const nParentX=(aAnchors[0]+aAnchors.at(-1))/2,nChildX=(aChildren[0].cx+aChildren.at(-1).cx)/2;
        // Samostatná rodičovská ramena zachovávají stav konkrétního rodiče; každé dítě má vlastní vstup.
        for(const nParent of oFamily.parents){
          const oP=aPoints.get(String(nParent)),nAnchor=Math.max(oP.left+5,Math.min(oP.right-5,oP.cx+(oOffsets.get(nParent)||0))),bChallenged=oFamily.children.some(/** Ověří stav vazby. @param {number} nChild ID. @returns {boolean} Zpochybněná. */ nChild=>oFamily.relations.get(nParent+'|'+nChild)?.research_status==='challenged');
          fnAdd(`M ${nAnchor} ${bAbove?oP.top:oP.bottom} V ${nParentY}${nAnchor===nParentX?'':` H ${nParentX}`}`,'parent',`${fnTr('Parent')}: ${relationshipLabel(nParent)} → ${sChildNames}${bChallenged?' · '+fnTr('challenged link'):''}`,sGroup,bChallenged?'challenged':'');
        }
        const nMidY=(nParentY+nChildY)/2;
        fnAdd(`M ${nParentX} ${nParentY}${nParentX===nChildX?` V ${nChildY}`:` V ${nMidY} H ${nChildX} V ${nChildY}`}`,'branch',sLabel,sGroup);
        if(aChildren.length>1)fnAdd(`M ${aChildren[0].cx} ${nChildY} H ${aChildren.at(-1).cx}`,'branch',sLabel,sGroup);
        for(const nChild of oFamily.children){const oChild=aPoints.get(String(nChild));fnAdd(`M ${oChild.cx} ${nChildY} V ${bAbove?oChild.bottom:oChild.top}`,'branch',`${fnTr('Parents')}: ${sParentNames} → ${relationshipLabel(nChild)}`,sGroup);}
        // Uzly se odvozují pouze z explicitní topologie této rodiny; žádné tečky z geometrického křížení.
        if(aAnchors.length>1&&aAnchors[0]<nParentX&&nParentX<aAnchors.at(-1))aNodes.push({nX:nParentX,nY:nParentY,sKind:'branch',sGroup});
        if(aChildren.length>1){
          if(aChildren[0].cx<nChildX&&nChildX<aChildren.at(-1).cx)aNodes.push({nX:nChildX,nY:nChildY,sKind:'branch',sGroup});
          for(const oChild of aChildren.slice(1,-1))aNodes.push({nX:oChild.cx,nY:nChildY,sKind:'branch',sGroup});
        }
    }
    // Sourozenecké vazby jen mezi skutečně sousedícími kartami a při alespoň jednom společném nezpochybněném rodiči.
    const aVisible=[...aPoints.entries()].sort(/** Seřadí karty podle X. @param {Array} aA První. @param {Array} aB Druhá. @returns {number} Rozdíl. */ (aA,aB)=>aA[1].left-aB[1].left);
    for(let nI=0;nI<aVisible.length;nI++){
      const [sLeftId,oLeft]=aVisible[nI],oLeftParents=oByChild.get(Number(sLeftId));if(!oLeftParents)continue;
      for(let nJ=nI+1;nJ<aVisible.length;nJ++){
        const [sRightId,oRight]=aVisible[nJ];if(oRight.bottom<=oLeft.cy||oRight.top>=oLeft.cy)continue;
        if(oRight.left<oLeft.right)break;
        if(Math.abs(oRight.cy-oLeft.cy)<1){
          const oRightParents=oByChild.get(Number(sRightId)),aShared=[...oLeftParents.keys()].filter(/** Ověří společného rodiče bez zpochybnění. @param {number} nId ID. @returns {boolean} Shoda. */ nId=>oRightParents?.has(nId)&&oLeftParents.get(nId)?.research_status!=='challenged'&&oRightParents.get(nId)?.research_status!=='challenged');
          if(aShared.length)fnAdd(`M ${oLeft.right} ${oLeft.cy} H ${oRight.left}`,'siblings',`${fnTr('Siblings')}: ${relationshipLabel(Number(sLeftId))}, ${relationshipLabel(Number(sRightId))}. ${fnTr('Shared parents')}: ${aShared.map(relationshipLabel).join(', ')}`,'siblings-'+sLeftId+'-'+sRightId);
        }
        break;
      }
    }
    for(const oRelation of aPartners)fnAdd(connectionPath(aPoints.get(String(oRelation.person1_id)),aPoints.get(String(oRelation.person2_id)),'partner'),'partner',`${fnTr('Partnership')}: ${relationshipLabel(+oRelation.person1_id)} ↔ ${relationshipLabel(+oRelation.person2_id)}`,'partner-'+oRelation.person1_id+'-'+oRelation.person2_id);
    const sMode=typeof oTreePrefs==='undefined'?'classic':oTreePrefs.relationshipCrossing;
    const aPaths=relationshipCrossPaths(aLinks,sMode,aNodes);
    let sMarkup=aLinks.map(/** Vytvoří SVG trasy. @param {object} oLink Trasa. @param {number} nI Index. @returns {string} SVG. */ (oLink,nI)=>svgLink(aPaths[nI],oLink.sKind,oLink.sLabel,oLink.sExtra)).join('');
    if(sMode==='dot'){
      const oSeen=new Set();for(const {nX,nY,sKind} of aNodes){const sKey=nX+'|'+nY;if(oSeen.has(sKey))continue;oSeen.add(sKey);sMarkup+=`<circle class="hc-familytree-link-node" data-ft-link-kind="${sKind}" cx="${nX}" cy="${nY}" r="3.8"/>`;}
    }
    return sMarkup;
}

let nConnectionFrame=0;
const oConnectionObserver=typeof ResizeObserver==='function'?new ResizeObserver(/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{
 if(!oDrag)spaceRenderedCards(fnValue('hc-familytree-canvas'));
 scheduleConnections();
}):null;
//*****************************************************************************
/**
 * @brief Naplánuje connections v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function scheduleConnections() { if (nConnectionFrame)
    return; nConnectionFrame = requestAnimationFrame(/** @h05-inline
 * @brief Aktualizuje vykreslení při následujícím obnovovacím snímku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
() => { nConnectionFrame = 0; drawConnections(); }); }
//*****************************************************************************
/**
 * @brief Zpracuje connection cards v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function observeConnectionCards() { if (!oConnectionObserver)
    return; oConnectionObserver.disconnect(); const bCanvas = fnValue('hc-familytree-canvas'); oConnectionObserver.observe(bCanvas); bCanvas.querySelectorAll('[data-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oCard Hodnota oCard předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oCard => oConnectionObserver.observe(oCard)); }
//*****************************************************************************
/**
 * @brief Vykreslí connections v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function drawConnections() {
    const bCanvas2 = fnValue('hc-familytree-canvas'), hSvg = bCanvas2.querySelector('.hc-familytree-connections');
    if (!hSvg || !oState)
        return;
    // The SVG is absolutely positioned; its previous dimensions must not inflate scrollWidth.
    hSvg.style.width = '0px';
    hSvg.style.height = '0px';
    const hBox = bCanvas2.getBoundingClientRect(), nScale = nTreeZoom, aPoints2 = new Map();
    bCanvas2.querySelectorAll('[data-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hEl Hodnota hEl předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hEl => {
        const hR3 = hEl.getBoundingClientRect(), nLeft = (hR3.left - hBox.left) / nScale, nTop = (hR3.top - hBox.top) / nScale, nRight = (hR3.right - hBox.left) / nScale, nBottom = (hR3.bottom - hBox.top) / nScale;
        aPoints2.set(hEl.dataset.person, { left: nLeft, top: nTop, right: nRight, bottom: nBottom, cx: (nLeft + nRight) / 2, cy: (nTop + nBottom) / 2 });
    });
    const aBounds = [...aPoints2.values()];
    const nW = Math.ceil(Math.max(bCanvas2.scrollWidth, bCanvas2.clientWidth, ...aBounds.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP15 Hodnota oP15 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP15 => oP15.right + 24)));
    const nH = Math.ceil(Math.max(bCanvas2.scrollHeight, bCanvas2.clientHeight, ...aBounds.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP16 Hodnota oP16 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP16 => oP16.bottom + 24)));
    hSvg.setAttribute('viewBox', `0 0 ${nW} ${nH}`);
    hSvg.setAttribute('width', nW);
    hSvg.setAttribute('height', nH);
    hSvg.style.width = nW + 'px';
    hSvg.style.height = nH + 'px';
    hSvg.innerHTML = familyConnections(aPoints2)+parentVerificationMarks(aPoints2);
}
/** Vykreslí samostatnou značku každé ověřené rodičovské vazby u vstupu do karty dítěte.
 * Společná větev sama nedostává značku: mohla by označit i neověřeného rodiče.
 * @param {Map} aPoints Souřadnice karet. @returns {string} SVG značky s popisem konkrétní vazby.
 */
function parentVerificationMarks(aPoints){
 const oCandidates=new Set();for(const oRow of oState.research||[])if(['parent_verification','partner_verification','relationships'].includes(oRow.entity_type))oCandidates.add(Number(oRow.native_id));
 if(!oCandidates.size)return '';
 const oByChild=new Map();let sMarkup='';
 for(const oRelation of oState.relationships){
  if(oRelation.type==='partner'&&oCandidates.has(Number(oRelation.id))){
   const oFirst=aPoints.get(String(oRelation.person1_id)),oSecond=aPoints.get(String(oRelation.person2_id)),sKind=parentVerificationKind(Number(oRelation.id));
   if(!oFirst||!oSecond||!sKind)continue;
   // CZ: Hvězdička u nejdelšího úseku partnerské spojnice, mimo samotnou čáru.
   const aSegments=relationshipSegments(connectionPath(oFirst,oSecond,'partner'));
   let oLongest=null;for(const oSegment of aSegments)if(!oLongest||oSegment.nHi-oSegment.nLo>oLongest.nHi-oLongest.nLo)oLongest=oSegment;
   if(!oLongest)continue;
   const nMid=(oLongest.nLo+oLongest.nHi)/2,nX=oLongest.bH?nMid:oLongest.nFixed+10,nY=oLongest.bH?oLongest.nFixed-10:nMid;
   const sLabel=relationshipLabel(oRelation.person1_id)+' ↔ '+relationshipLabel(oRelation.person2_id)+' · '+verificationKindLabel(sKind);
   sMarkup+=`<g class="hc-ft-link-verification ${sKind}" data-ft-verification-kind="${sKind}" data-ft-verification-id="${Number(oRelation.id)}" role="img" aria-label="${fnEsc(sLabel)}"><title>${fnEsc(sLabel)}</title><text x="${nX}" y="${nY}" text-anchor="middle" dominant-baseline="central">★</text></g>`;
   continue;
  }
  if(oRelation.type!=='parent'||!oCandidates.has(Number(oRelation.id)))continue;
  const oChild=aPoints.get(String(oRelation.person2_id)),oParent=aPoints.get(String(oRelation.person1_id));if(!oChild||!oParent)continue;
  const sKind=parentVerificationKind(Number(oRelation.id));if(!sKind)continue;
  const bAbove=oParent.cy<oChild.cy,sKey=String(oRelation.person2_id)+'|'+String(bAbove);
  if(!oByChild.has(sKey))oByChild.set(sKey,[]);oByChild.get(sKey).push({oRelation,oChild,bAbove,sKind});
 }
 for(const aMarks of oByChild.values())for(const [nI,{oRelation,oChild,bAbove,sKind}] of aMarks.entries()){
  const nX=oChild.cx+12+(nI-(aMarks.length-1)/2)*17,nY=bAbove?oChild.top-10:oChild.bottom+10;
  const sLabel=relationshipLabel(oRelation.person1_id)+' → '+relationshipLabel(oRelation.person2_id)+' · '+verificationKindLabel(sKind);
  sMarkup+=`<g class="hc-ft-link-verification ${sKind}" data-ft-verification-kind="${sKind}" data-ft-verification-id="${Number(oRelation.id)}" role="img" aria-label="${fnEsc(sLabel)}"><title>${fnEsc(sLabel)}</title><text x="${nX}" y="${nY}" text-anchor="middle" dominant-baseline="central">★</text></g>`;
 }
 return sMarkup;
}
// Partner groups share a generation. A sibling group is kept together within it.
// These positions only affect the view; no genealogy or saved offsets are changed.
//*****************************************************************************
/**
 * @brief Zpracuje rozložení v uživatelském rozhraní FamilyTree.
 * @param {Array<unknown>} aPeople Vstupní hodnota people; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {Array<unknown>} aRelationships Vstupní hodnota relationships; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oRootId Vstupní hodnota rootId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oViewWidth Vstupní hodnota viewWidth; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
//*****************************************************************************
/**
 * @brief Couple-aware horizontal layout for one connected block of the classic tree.
 * Generations (ranks) are taken as computed by graphLayout and never changed; only x
 * positions are recomputed so that partners sit side by side, siblings stay together
 * where possible and every parent couple is centred over its children.
 * Steps: 1) partners in one generation form a node; 2) rows are ordered to reduce
 * crossings (sibling blocks, families joined by a marriage placed end to end, in-laws
 * without ancestors may sit anywhere), then improved locally while crossings go down;
 * 3) initial positions; 4) each partner is placed
 * next to their own siblings; 5) exact centring by bound-constrained least squares.
 * @param {number[]} aIds People of the block.
 * @param {Map<number,number>} oRanks Generation of each person.
 * @param {Map<number,number[]>} aParents Parents of each person.
 * @param {Map<number,number[]>} aChildren Children of each person.
 * @param {Map<number,number[]>} aPartners Partners of each person (incl. co-parents).
 * @param {Set<number>} oMembers Members of the block.
 * @param {number} nStep Nominal card step (card width + gap).
 * @param {number} nGap Minimum extra space between different families in a row.
 * @param {Map<number,number>} oStartX Current x of each person (initial order).
 * @param {function(number):?number} fnYear Birth year or null (sibling tie-break).
 * @param {function(number):number} fnCardW Rendered card width of a person.
 * @returns {Map<number,number>} Left x of each card.
 */
function couplesLayout(aIds, oRanks, aParents, aChildren, aPartners, oMembers, nStep, nGap, oStartX, fnYear, fnCardW = () => 210) {
    const nCardGap = Math.max(18, nStep - 210); // space between cards inside a family
    // 1. Nodes: partners in the same row are joined into one node.
    const oRoot = new Map(aIds.map(n => [n, n]));
    /**
     * Union-find root of a person (partners in one generation share a root).
     * @param {number} n Person id.
     * @returns {number} Root person id.
     */
    const fnFind = n => { while (oRoot.get(n) !== n) n = oRoot.get(n); return n; };
    for (const n of aIds)
        for (const m of aPartners.get(n))
            if (oMembers.has(m) && oRanks.get(m) === oRanks.get(n) && fnFind(m) !== fnFind(n))
                oRoot.set(fnFind(m), fnFind(n));
    const oNodeOf = new Map(), aNodes = [];
    for (const n of aIds) {
        const r = fnFind(n);
        if (!oNodeOf.has(r)) {
            const oNode = { id: aNodes.length, members: [], rank: oRanks.get(n), up: new Set(), down: new Set() };
            aNodes.push(oNode);
            oNodeOf.set(r, oNode);
        }
        oNodeOf.get(r).members.push(n);
        oNodeOf.set(n, oNodeOf.get(r));
    }
    // Order members of a node as a partner chain (A - B - C for someone with two spouses).
    for (const oNode of aNodes) {
        if (oNode.members.length < 3)
            continue;
        const oSet = new Set(oNode.members);
        const nDeg = n => aPartners.get(n).filter(m => oSet.has(m)).length;
        let nCur = oNode.members.find(n => nDeg(n) === 1) ?? oNode.members[0];
        const aChain = [], oSeen = new Set();
        while (nCur !== undefined && !oSeen.has(nCur)) {
            aChain.push(nCur);
            oSeen.add(nCur);
            nCur = aPartners.get(nCur).find(m => oSet.has(m) && !oSeen.has(m));
        }
        oNode.members = [...aChain, ...oNode.members.filter(n => !oSeen.has(n))];
    }
    // Edges between nodes: child node -> parents' node (rows differ by parent/child links).
    for (const oNode of aNodes)
        for (const n of oNode.members)
            for (const p of aParents.get(n))
                if (oMembers.has(p) && oNodeOf.get(p) !== oNode) {
                    oNode.up.add(oNodeOf.get(p));
                    oNodeOf.get(p).down.add(oNode);
                }
    const aRanks = [...new Set(aNodes.map(o => o.rank))].sort((a, b) => a - b);
    const oRows = new Map(aRanks.map(r => [r, []]));
    for (const oNode of aNodes)
        oRows.get(oNode.rank).push(oNode);
    const fnStartX = oNode => oNode.members.reduce((s, n) => s + (oStartX.get(n) ?? 0), 0) / oNode.members.length;
    /**
     * Earliest birth year among a node's members, for ordering siblings.
     * @param {Object} o Node.
     * @returns {number} Year, or Infinity when unknown.
     */
    const fnBirth = oNode => Math.min(...oNode.members.map(n => fnYear(n) ?? 9999));
    for (const aRow of oRows.values())
        aRow.sort((a, b) => fnStartX(a) - fnStartX(b));
    // 2. Order each row. Siblings (children of the same parents' node) form a block
    //    that stays together; a couple whose two partners come from two different
    //    families joins those two blocks end to end, with the couple at the seam.
    const fnFams = o => {
        const oSet = new Set();
        for (const n of o.members)
            for (const p of aParents.get(n))
                if (oMembers.has(p) && oNodeOf.get(p) !== o)
                    oSet.add(oNodeOf.get(p));
        return [...oSet];
    };
    const oSupers = new Map(); // rank -> [ chain: [{ free: [nodes], left, right }] ]
    for (const r of aRanks) {
        const oBlocks = new Map();
        const fnBlock = k => { if (!oBlocks.has(k)) oBlocks.set(k, { nodes: [], links: [] }); return oBlocks.get(k); };
        const aLinkNodes = [];
        const oFamSize = new Map();
        for (const o of oRows.get(r))
            for (const f of fnFams(o))
                oFamSize.set(f, (oFamSize.get(f) || 0) + 1);
        for (const o of oRows.get(r)) {
            // Primary family first: the one with more children in this row.
            const aF = fnFams(o).sort((a, b) => oFamSize.get(b) - oFamSize.get(a));
            if (!aF.length)
                fnBlock('solo' + o.id).nodes.push(o);
            else {
                fnBlock(aF[0]).nodes.push(o);
                if (aF.length >= 2)
                    aLinkNodes.push([o, aF[0], aF[1]]);
            }
        }
        const oUnion = new Map([...oBlocks.keys()].map(k => [k, k]));
        const fnU = k => { while (oUnion.get(k) !== k) k = oUnion.get(k); return k; };
        for (const [o, f1, f2] of aLinkNodes) {
            const b1 = fnBlock(f1), b2 = fnBlock(f2);
            // A family whose only child is this couple adds nothing to link to.
            if (oFamSize.get(f1) < 2 || oFamSize.get(f2) < 2)
                continue;
            if (!oUnion.has(f2))
                oUnion.set(f2, f2);
            if (b1.links.length >= 2 || b2.links.length >= 2 || fnU(f1) === fnU(f2))
                continue; // keep it simple: no branching or loops
            b1.links.push({ node: o, other: f2 });
            b2.links.push({ node: o, other: f1 });
            b2.nodes.push(o);
            oUnion.set(fnU(f2), fnU(f1));
        }
        const aChains = [], oDone = new Set();
        for (const [k, b] of oBlocks) {
            if (oDone.has(k) || b.links.length > 1)
                continue;
            const aChain = [];
            let kCur = k, oPrev = null;
            while (kCur !== undefined && !oDone.has(kCur)) {
                oDone.add(kCur);
                const b2 = oBlocks.get(kCur);
                const oNext = b2.links.find(l => !oDone.has(l.other));
                const nLeft = oPrev ? oPrev.node : null, nRight = oNext ? oNext.node : null;
                aChain.push({ free: b2.nodes.filter(o => o !== nLeft && o !== nRight), left: nLeft, right: nRight });
                oPrev = oNext;
                kCur = oNext?.other;
            }
            aChains.push(aChain);
        }
        for (const [k, b] of oBlocks) // anything left (shouldn't happen) becomes its own chain
            if (!oDone.has(k))
                aChains.push([{ free: b.nodes, left: null, right: null }]);
        oSupers.set(r, aChains);
    }
    // Positions inside each row, cached per row and dropped when the row changes.
    // Position inside its row, kept on the node itself (read very often).
    /**
     * Position of a node inside its row.
     * @param {Object} o Node.
     * @returns {number} Index in the row.
     */
    const fnPos = o => o.pos;
    /**
     * Replace the order of one row and refresh the stored positions.
     * @param {number} r Generation.
     * @param {Object[]} a Nodes in the new order.
     * @returns {void}
     */
    const fnSetRow = (r, a) => { oRows.set(r, a); a.forEach((o, i) => { o.pos = i; }); };
    for (const [r, a] of oRows)
        fnSetRow(r, a);
    // Rows whose crossing count depends on the order of row r: r itself and every row
    // that has a node with a parent in r.
    const oDependents = new Map(aRanks.map(r => [r, new Set([r])]));
    for (const o of aNodes)
        for (const p of o.up)
            oDependents.get(p.rank).add(o.rank);
    // Work budget (counted in edges looked at), so huge trees still finish quickly;
    // counted rather than timed, so every device gets the same chart.
    let nWork = 0;
    const nWorkMax = 5e7;
    // Crossings between row r and its parents: inversions of (child, parent) positions,
    // counted with a Fenwick tree in O(E log E).
    /**
     * Line crossings between row r and the rows of its parents (Fenwick-tree inversion count).
     * @param {number} r Generation.
     * @returns {number} Crossings. Adds the edges looked at to the work budget.
     */
    const fnRowCross = r => {
        const aEdges = [];
        for (const o of oRows.get(r)) {
            const c = fnPos(o);
            for (const p of o.up)
                aEdges.push([c, fnPos(p)]);
        }
        nWork += aEdges.length;
        if (aEdges.length < 2)
            return 0;
        aEdges.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
        const nMax = Math.max(...aEdges.map(e => e[1])) + 2, aBit = new Array(nMax + 1).fill(0);
        let nCount = 0, nSeen = 0, i = 0;
        while (i < aEdges.length) {
            let j = i;
            while (j < aEdges.length && aEdges[j][0] === aEdges[i][0]) j++;
            // edges of the same child never cross each other: count them all first
            for (let k = i; k < j; k++) {
                let nLe = 0;
                for (let x = aEdges[k][1] + 1; x > 0; x -= x & -x) nLe += aBit[x];
                nCount += nSeen - nLe;
            }
            for (let k = i; k < j; k++) {
                for (let x = aEdges[k][1] + 1; x <= nMax; x += x & -x) aBit[x]++;
                nSeen++;
            }
            i = j;
        }
        return nCount;
    };
    /**
     * Total line crossings of the block.
     * @returns {number} Crossings.
     */
    const fnCrossings = () => aRanks.reduce((s, r) => s + fnRowCross(r), 0);
    /**
     * Line crossings counted for a set of rows.
     * @param {Set<number>} oSet Generations.
     * @returns {number} Crossings.
     */
    const fnCrossRows = oSet => [...oSet].reduce((s, r) => s + fnRowCross(r), 0);
    /**
     * Copy of the current order of every row.
     * @returns {Map<number,Object[]>} Generation to nodes.
     */
    const fnSave = () => new Map([...oRows].map(([r, a]) => [r, [...a]]));
    /**
     * Restore rows saved by fnSave.
     * @param {Map<number,Object[]>} oSaved Saved rows.
     * @returns {void}
     */
    const fnRestore = oSaved => { for (const [r, a] of oSaved) fnSetRow(r, a); };
    /**
     * One barycentre pass over a row: nodes move towards the mean position of their parents
     * (bDown false) or children (bDown true); sibling runs and marriage-linked chains stay together.
     * @param {number} r Generation.
     * @param {boolean} bDown Use children instead of parents.
     * @returns {void}
     */
    const fnSweepRow = (r, bDown) => {
        const fnBary = o => {
            const aN = [...(bDown ? o.down : o.up)];
            return aN.length ? aN.reduce((s, x) => s + fnPos(x), 0) / aN.length : null;
        };
        const fnKey = o => fnBary(o) ?? fnPos(o);
        const aBuilt = oSupers.get(r).map(aChain => {
            let aSeq = [];
            for (const oPart of aChain) {
                const aFree = [...oPart.free].sort((a, b) => fnKey(a) - fnKey(b) || fnBirth(a) - fnBirth(b) || fnPos(a) - fnPos(b));
                if (oPart.left && aSeq.at(-1) !== oPart.left)
                    aSeq.push(oPart.left);
                aSeq.push(...aFree);
                if (oPart.right)
                    aSeq.push(oPart.right);
            }
            const nHalf = Math.floor(aSeq.length / 2);
            const fnMeanKey = a => a.length ? a.reduce((s, o) => s + fnKey(o), 0) / a.length : 0;
            if (aSeq.length > 1 && fnMeanKey(aSeq.slice(0, nHalf)) > fnMeanKey(aSeq.slice(aSeq.length - nHalf)))
                aSeq.reverse();
            return { aSeq, k: fnMeanKey(aSeq), i: Math.min(...aSeq.map(o => fnPos(o))) };
        });
        aBuilt.sort((a, b) => a.k - b.k || a.i - b.i);
        fnSetRow(r, aBuilt.flatMap(b => b.aSeq));
    };
    let oBest = null, nBest = Infinity;
    // Several starts: the given order first, then a few fixed shuffles of it (seeded,
    // so the chart is the same on every load). The best order found is kept.
    const oStart = fnSave();
    nBest = fnCrossings(); // the given order itself is a candidate too
    oBest = fnSave();
    const nStarts = aNodes.length > 400 ? 2 : aNodes.length > 150 ? 4 : 12;
    for (let nStart = 0; nStart < nStarts && nBest > 0; nStart++) {
        if (nStart) {
            let nSeed = nStart * 2654435761 >>> 0;
            const fnRand = () => { nSeed = (nSeed + 0x6D2B79F5) >>> 0; let t = nSeed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
            for (const [r, a] of oStart) {
                const aRow = [...a];
                for (let i = aRow.length - 1; i > 0; i--) { const j = Math.floor(fnRand() * (i + 1)); [aRow[i], aRow[j]] = [aRow[j], aRow[i]]; }
                fnSetRow(r, aRow);
            }
        }
        for (let nPass = 0, nStale = 0; nPass < 30 && nStale < 6; nPass++) {
            const bDown = nPass % 2 === 0;
            for (const r of (bDown ? aRanks : [...aRanks].reverse()))
                fnSweepRow(r, bDown);
            const nNow = fnCrossings();
            if (nNow < nBest) {
                nBest = nNow;
                oBest = fnSave();
                nStale = 0;
            } else
                nStale++;
        }
    }
    fnRestore(oBest);
    nWork = 0;
    // The sweeps can settle in a poor order (for example after parents are added for
    // someone who married in). Improve it locally while crossings go down: move one
    // member inside its run of siblings, or reverse or move a whole chain.
    const oRunOf = new Map(), oChainOf = new Map();
    for (const [r, aChains] of oSupers)
        aChains.forEach((aChain, nC) => {
            for (const oPart of aChain) {
                const oRun = new Set(oPart.free);
                for (const o of oPart.free) { oRunOf.set(o, oRun); oChainOf.set(o, r + ':' + nC); }
                for (const o of [oPart.left, oPart.right]) if (o) oChainOf.set(o, r + ':' + nC);
            }
        });
    let nCross = nBest;
    // Crossings between the lines of u and v (to any other row) when u is left of v.
    // Moving cards past each other only changes these pairwise counts, so a move is
    // judged from the cards it passes instead of recounting whole rows.
    const oNbrs = new Map(aNodes.map(o => [o, [...o.up, ...o.down]]));
    /**
     * Crossings between the lines of u and the lines of v when u is left of v.
     * @param {Object} u Node.
     * @param {Object} v Node in the same row.
     * @returns {number} Crossings.
     */
    const fnPair = (u, v) => {
        let n = 0;
        for (const a of oNbrs.get(u)) {
            const pa = fnPos(a);
            for (const b of oNbrs.get(v))
                if (a.rank === b.rank && pa > fnPos(b))
                    n++;
        }
        nWork += 1;
        return n;
    };
    /**
     * Crossings removed by swapping two neighbouring nodes (u left of v).
     * @param {Object} u Node.
     * @param {Object} v Node.
     * @returns {number} Gain, negative when the swap adds crossings.
     */
    const fnSwapGain = (u, v) => fnPair(u, v) - fnPair(v, u); // gain if u (left of v) and v swap
    // Best place for node o among the allowed slots of its row; slot i = before aRest[i].
    /**
     * Move a node to the allowed slot of its row with the fewest crossings, judged from the
     * nodes it passes. Only nWindow nodes on each side are considered.
     * @param {number} r Generation.
     * @param {Object} o Node.
     * @param {function(Object[],number):boolean} fnAllowed Whether slot i of the row without o is allowed.
     * @param {number} nWindow Largest distance to look.
     * @returns {boolean} True when the node moved.
     */
    const fnBestSlot = (r, o, fnAllowed, nWindow) => {
        const aRow = oRows.get(r), nAt = o.pos, aRest = aRow.filter(x => x !== o);
        let nBestGain = 0, nBestAt = nAt, nGain = 0;
        for (let i = nAt - 1; i >= Math.max(0, nAt - nWindow); i--) { // move left past aRest[i]
            nGain += fnSwapGain(aRest[i], o);
            if (fnAllowed(aRest, i) && nGain > nBestGain) { nBestGain = nGain; nBestAt = i; }
        }
        nGain = 0;
        for (let i = nAt; i < Math.min(aRest.length, nAt + nWindow); i++) { // move right past aRest[i]
            nGain += fnSwapGain(o, aRest[i]);
            if (fnAllowed(aRest, i + 1) && nGain > nBestGain) { nBestGain = nGain; nBestAt = i + 1; }
        }
        if (nBestAt !== nAt) {
            fnSetRow(r, [...aRest.slice(0, nBestAt), o, ...aRest.slice(nBestAt)]);
            nCross -= nBestGain;
            return true;
        }
        return false;
    };
    // A move that only pays off once the next generation follows (a parent whose child
    // married into another family): re-sort the rows below and recount them.
    const aBelow = new Map(aRanks.map(r => [r, aRanks.filter(r2 => r2 < r).reverse().slice(0, 1)]));
    let nDeepLeft = 300; // each costs a re-sort of a whole row
    /**
     * Try a new order of row r, re-sort the generation below under it and keep the change
     * only when crossings go down.
     * @param {number} r Generation.
     * @param {Object[]} aRow Proposed order.
     * @returns {boolean} True when kept.
     */
    const fnTryDeep = (r, aRow) => {
        const oSet = new Set([r, ...aBelow.get(r)]);
        for (const r2 of [...oSet]) for (const r3 of oDependents.get(r2)) oSet.add(r3);
        const oSaved = new Map([...oSet].map(r2 => [r2, oRows.get(r2)]));
        const nBefore = fnCrossRows(oSet);
        fnSetRow(r, aRow);
        for (const r2 of aBelow.get(r))
            fnSweepRow(r2, false);
        const nAfter = fnCrossRows(oSet);
        if (nAfter < nBefore) { nCross -= nBefore - nAfter; return true; }
        fnRestore(oSaved);
        return false;
    };
    /**
     * Whether a node has a child whose other parent belongs to another family.
     * @param {Object} o Node.
     * @returns {boolean} True for such a link.
     */
    const fnLinksFamilies = o => [...o.down].some(c => c.up.size > 1);
    /**
     * Whether the work budget still allows more local improvement.
     * @returns {boolean} True while under the limit.
     */
    const fnBudget = () => nWork < nWorkMax;
    for (let nRound = 0; nRound < 8 && nCross > 0 && fnBudget(); nRound++) {
        let bBetter = false;
        for (const r of aRanks) {
            // one member inside its run of siblings
            for (const o of [...oRows.get(r)]) {
                const oRun = oRunOf.get(o);
                if (!oRun || oRun.size < 2 || !fnBudget())
                    continue;
                const fnInRun = (aRest, i) => (i > 0 && oRun.has(aRest[i - 1])) || (i < aRest.length && oRun.has(aRest[i]));
                if (fnBestSlot(r, o, fnInRun, oRun.size + 1))
                    bBetter = true;
                else if (nDeepLeft > 0 && fnLinksFamilies(o)) {
                    nDeepLeft--;
                    // such a parent belongs at one end of its siblings, next to the other family
                    const aRest = oRows.get(r).filter(x => x !== o);
                    const aSlots = [];
                    for (let i = 0; i <= aRest.length; i++)
                        if (fnInRun(aRest, i)) aSlots.push(i);
                    for (const i of [aSlots[0], aSlots.at(-1)])
                        if (fnTryDeep(r, [...aRest.slice(0, i), o, ...aRest.slice(i)])) { bBetter = true; break; }
                }
            }
            // reverse or move a whole chain
            /**
             * Current row split into chains (contiguous nodes of the same chain).
             * @returns {Object[][]} Segments.
             */
            const fnSegments = () => {
                const aSeg = [];
                for (const o of oRows.get(r)) {
                    if (aSeg.length && oChainOf.get(aSeg.at(-1)[0]) === oChainOf.get(o)) aSeg.at(-1).push(o);
                    else aSeg.push([o]);
                }
                return aSeg;
            };
            /**
             * Crossings removed by moving segment aR to the left of segment aL.
             * @param {Object[]} aL Left segment.
             * @param {Object[]} aR Right segment.
             * @returns {number} Gain.
             */
            const fnSegGain = (aL, aR) => { let n = 0; for (const u of aL) for (const v of aR) n += fnSwapGain(u, v); return n; };
            let aSeg = fnSegments();
            for (let nS = 0; nS < aSeg.length && fnBudget(); nS++) {
                const aS = aSeg[nS];
                if (aS.length > 1) {
                    let nGain = 0;
                    for (let i = 0; i < aS.length; i++) for (let j = i + 1; j < aS.length; j++) nGain += fnSwapGain(aS[i], aS[j]);
                    if (nGain > 0) {
                        fnSetRow(r, aSeg.flatMap((a, j) => j === nS ? [...a].reverse() : a));
                        nCross -= nGain; bBetter = true;
                        aSeg = fnSegments();
                    }
                }
                const aMove = aSeg[nS];
                let nBestGain = 0, nBestAt = nS, nGain = 0;
                // nearby chains only: far moves almost never pay off and cost the most
                for (let j = nS - 1; j >= Math.max(0, nS - 40); j--) { nGain += fnSegGain(aSeg[j], aMove); if (nGain > nBestGain) { nBestGain = nGain; nBestAt = j; } }
                nGain = 0;
                for (let j = nS + 1; j < Math.min(aSeg.length, nS + 41); j++) { nGain += fnSegGain(aMove, aSeg[j]); if (nGain > nBestGain) { nBestGain = nGain; nBestAt = j; } }
                if (nBestAt !== nS) {
                    const aOthers = aSeg.filter((_, j) => j !== nS);
                    const nIns = nBestAt; // same index among the other segments either way
                    fnSetRow(r, [...aOthers.slice(0, nIns), aMove, ...aOthers.slice(nIns)].flat());
                    nCross -= nBestGain; bBetter = true;
                    aSeg = fnSegments();
                }
            }
        }
        if (!bBetter)
            break;
    }
    // In-laws (no ancestors in the tree, so no siblings to stay with) can sit anywhere
    // in their row, even between siblings, wherever that gives the fewest crossings.
    for (let nRound = 0; nRound < 2; nRound++)
        for (const r of aRanks)
            for (const o of [...oRows.get(r)].filter(x => !x.up.size && x.down.size))
                if (fnBudget())
                    fnBestSlot(r, o, () => true, 80);
    // 3. Coordinates: centre of each node near the mean of its parents' and children's
    //    centres, keeping row order and spacing (pool-adjacent-violators per row).
    const oCentre = new Map();
    /**
     * Width of a node: its cards and the gaps between them.
     * @param {Object} o Node.
     * @returns {number} Width in px.
     */
    const fnWidth = o => o.members.reduce((s, n) => s + fnCardW(n), 0) + nCardGap * (o.members.length - 1);
    /**
     * Smallest distance between the centres of two neighbouring nodes (wider between families).
     * @param {Object} a Left node.
     * @param {Object} b Right node.
     * @returns {number} Distance in px.
     */
    const fnSep = (a, b) => (fnWidth(a) + fnWidth(b)) / 2 + nCardGap + (fnShareParents(a, b) ? 0 : nGap);
    /**
     * Whether two nodes contain siblings (a shared parent).
     * @param {Object} a Node.
     * @param {Object} b Node.
     * @returns {boolean} True for siblings.
     */
    const fnShareParents = (a, b) => [...a.up].some(p => b.up.has(p));
    for (const aRow of oRows.values()) {
        let x = 0;
        aRow.forEach((o, i) => { if (i) x += fnSep(aRow[i - 1], o); oCentre.set(o, x); });
    }
    /**
     * Place one row as close to target centres as the minimum spacing allows (isotonic regression).
     * @param {Object[]} aRow Nodes in order.
     * @param {Map<Object,number>} oTarget Wanted centre of each node.
     * @returns {void} Writes oCentre.
     */
    const fnPlaceRow = (aRow, fnWant) => {
        const aOff = [0];
        for (let i = 1; i < aRow.length; i++)
            aOff.push(aOff[i - 1] + fnSep(aRow[i - 1], aRow[i]));
        const aPools = [];
        aRow.forEach((o, i) => {
            const v = fnWant(o) - aOff[i];
            aPools.push({ s: i, e: i, sum: v, n: 1, mean: v });
            while (aPools.length > 1 && aPools.at(-2).mean > aPools.at(-1).mean) {
                const q = aPools.pop(), p = aPools.at(-1);
                p.e = q.e; p.sum += q.sum; p.n += q.n; p.mean = p.sum / p.n;
            }
        });
        for (const p of aPools)
            for (let i = p.s; i <= p.e; i++)
                oCentre.set(aRow[i], p.mean + aOff[i]);
    };
    const fnMean = a => a.reduce((s, v) => s + v, 0) / a.length;
    for (let nPass = 0; nPass < 40; nPass++) {
        const aOrder = nPass % 2 === 0 ? aRanks : [...aRanks].reverse();
        for (const r of aOrder)
            fnPlaceRow(oRows.get(r), o => {
                const aN = [...o.up, ...o.down].map(x => oCentre.get(x));
                return aN.length ? fnMean(aN) : oCentre.get(o);
            });
    }
    // 4. Inside a couple, put each partner next to their own siblings (or, with no
    //    siblings in the row, on the side of their own parents).
    for (const o of aNodes) {
        if (o.members.length !== 2)
            continue;
        const aRowS = oRows.get(o.rank), nAt = aRowS.indexOf(o);
        const fnSibSide = n => {
            const oPN = new Set(aParents.get(n).filter(p => oMembers.has(p)).map(p => oNodeOf.get(p)));
            const aIdx = aRowS.map((x, i) => x !== o && [...x.up].some(p => oPN.has(p)) ? i - nAt : null).filter(v => v !== null);
            return aIdx.length ? fnMean(aIdx) : 0;
        };
        const nS0 = fnSibSide(o.members[0]), nS1 = fnSibSide(o.members[1]);
        if (nS0 || nS1) {
            if (nS0 > nS1)
                o.members.reverse();
            continue;
        }
        const fnSide = n => { const a = aParents.get(n).filter(p => oMembers.has(p)).map(p => oCentre.get(oNodeOf.get(p))); return a.length ? fnMean(a) - oCentre.get(o) : 0; };
        if (fnSide(o.members[0]) > fnSide(o.members[1]))
            o.members.reverse();
    }
    // 5. Centre every parent couple exactly over its children where possible,
    //    opening up space between neighbours instead of squeezing families.
    //    Variables per row: centre of its first node and the extra gap (>= 0) after
    //    each node. Minimised exactly (Lawson-Hanson NNLS) for small trees, and by
    //    accelerated projected gradient on node positions for large ones:
    //      W   * (parent centre - midpoint of first and last child card)  for each family
    //      EPS * extra gap                                                 (keep it compact)
    const oFamilies = new Map();
    for (const o of aNodes)
        for (const n of o.members) {
        const aP = aParents.get(n).filter(p => oMembers.has(p) && oNodeOf.get(p) !== o);
        if (!aP.length)
            continue;
        const oP = oNodeOf.get(aP[0]);
        if (!oFamilies.has(oP))
            oFamilies.set(oP, []);
        oFamilies.get(oP).push(n);
        }
    /**
     * Offset of one person's card centre from the centre of its node.
     * @param {number} n Person id.
     * @returns {number} Offset in px.
     */
    const fnCardOff = n => { const o = oNodeOf.get(n); let x = -fnWidth(o) / 2; for (const m of o.members) { if (m === n) return x + fnCardW(m) / 2; x += fnCardW(m) + nCardGap; } return 0; };
    // Up to this many variables the exact solver below is used; bigger trees use
    // fnSolveSparse, whose cost grows roughly linearly with the tree.
    const nDenseMax = 300;
    // Same least-squares problem in node positions, where every term touches at most
    // three nodes: accelerated projected gradient (FISTA). The projection onto "at least
    // the minimum spacing after the previous card" is one isotonic regression per row.
    /**
     * Centring for large trees: the same least-squares problem in node positions, solved by
     * accelerated projected gradient (FISTA); the projection is one isotonic regression per row.
     * @param {Map<number,Object[]>} oRowsF Rows in order.
     * @param {Array[]} aFamTerms [parent node, offset, first child, last child, weight] per family.
     * @param {number} W Family weight.
     * @param {number} EPS Weight of gaps between families.
     * @param {number} EPS_SIB Weight of gaps between siblings.
     * @param {number} ANCHOR Weight keeping each row near its start.
     * @returns {void} Writes oCentre.
     */
    const fnSolveSparse = (oRowsF, aFamTerms, W, EPS, EPS_SIB, ANCHOR) => {
        const aList = [], oVar = new Map(), aRowsL = [];
        for (const [, aRow] of oRowsF) {
            const aIdx = [], aSepL = [0];
            aRow.forEach((o, i) => { oVar.set(o, aList.length); aIdx.push(aList.length); aList.push(o); if (i) aSepL.push(fnSep(aRow[i - 1], o)); });
            aRowsL.push([aIdx, aSepL]);
        }
        const n = aList.length, aT = [], aB = []; // residual k = sum(c * x) - b
        const fnRes = (aTerms, b) => { aT.push(aTerms); aB.push(b); };
        for (const [oP, nPOff, nF, nL, nW] of aFamTerms)
            fnRes([[oVar.get(oP), nW], [oVar.get(oNodeOf.get(nF)), -0.5 * nW], [oVar.get(oNodeOf.get(nL)), -0.5 * nW]],
                -nW * (nPOff - 0.5 * fnCardOff(nF) - 0.5 * fnCardOff(nL)));
        for (const [aIdx, aSepL] of aRowsL) {
            for (let i = 1; i < aIdx.length; i++) {
                const e = fnShareParents(aList[aIdx[i - 1]], aList[aIdx[i]]) ? EPS_SIB : EPS;
                fnRes([[aIdx[i], e], [aIdx[i - 1], -e]], e * aSepL[i]);
            }
            fnRes([[aIdx[0], ANCHOR]], ANCHOR * oCentre.get(aList[aIdx[0]]));
        }
        /**
         * Gradient of the sum of squared residuals.
         * @param {Float64Array} x Positions.
         * @param {Float64Array} g Output gradient.
         * @returns {void}
         */
        const fnGrad = (x, g) => {
            g.fill(0);
            for (let k = 0; k < aT.length; k++) {
                let r = -aB[k];
                for (const [i, c] of aT[k]) r += c * x[i];
                for (const [i, c] of aT[k]) g[i] += 2 * c * r;
            }
        };
        /**
         * Project positions onto the minimum spacing of every row.
         * @param {Float64Array} x Positions, changed in place.
         * @returns {void}
         */
        const fnProject = x => {
            for (const [aIdx, aSepL] of aRowsL) {
                let nOff = 0;
                const aPools = [];
                aIdx.forEach((i, j) => {
                    nOff += aSepL[j];
                    const v = x[i] - nOff;
                    aPools.push({ s: j, e: j, sum: v, n: 1, mean: v });
                    while (aPools.length > 1 && aPools.at(-2).mean > aPools.at(-1).mean) {
                        const q = aPools.pop(), p = aPools.at(-1);
                        p.e = q.e; p.sum += q.sum; p.n += q.n; p.mean = p.sum / p.n;
                    }
                });
                nOff = 0;
                const aOffs = aSepL.map(s => (nOff += s));
                for (const p of aPools)
                    for (let j = p.s; j <= p.e; j++)
                        x[aIdx[j]] = p.mean + aOffs[j];
            }
        };
        // Step size from the largest eigenvalue of 2 A^T A (power iteration).
        let v = new Float64Array(n).fill(1), g = new Float64Array(n), nL = 1;
        for (let nIt = 0; nIt < 40; nIt++) {
            g.fill(0);
            for (let k = 0; k < aT.length; k++) {
                let r = 0;
                for (const [i, c] of aT[k]) r += c * v[i];
                for (const [i, c] of aT[k]) g[i] += 2 * c * r;
            }
            let nN = 0, nV = 0;
            for (let i = 0; i < n; i++) { nN += g[i] * g[i]; nV += v[i] * v[i]; }
            nN = Math.sqrt(nN);
            nL = nN / Math.sqrt(nV);
            for (let i = 0; i < n; i++) v[i] = g[i] / nN;
        }
        const nStep = 1 / (nL * 1.05);
        let x = Float64Array.from(aList, o => oCentre.get(o));
        fnProject(x);
        let y = Float64Array.from(x), t = 1;
        const xNew = new Float64Array(n);
        for (let nIt = 0; nIt < 6000; nIt++) {
            fnGrad(y, g);
            for (let i = 0; i < n; i++) xNew[i] = y[i] - nStep * g[i];
            fnProject(xNew);
            let nMove = 0;
            for (let i = 0; i < n; i++) nMove = Math.max(nMove, Math.abs(xNew[i] - x[i]));
            const tNew = (1 + Math.sqrt(1 + 4 * t * t)) / 2;
            for (let i = 0; i < n; i++) { y[i] = xNew[i] + ((t - 1) / tNew) * (xNew[i] - x[i]); x[i] = xNew[i]; }
            t = tNew;
            if (nMove < 0.01 && nIt > 50)
                break;
        }
        aList.forEach((o, i) => oCentre.set(o, x[i]));
    };
    /**
     * Centre every parent couple over its children: exact bound-constrained least squares
     * (Lawson-Hanson) for small trees, fnSolveSparse above nDenseMax variables.
     * @returns {void} Writes oCentre.
     */
    const fnSolveRows = () => {
        const oRowsF = new Map([...oRows].filter(([, a]) => a.length));
        const W = 10, EPS = 0.15, EPS_SIB = 2, ANCHOR = 0.002;
        const aVars = []; // { v, lo }
        const oRowVar = new Map(), oGapVar = new Map(), oSepBefore = new Map();
        for (const [r, aRow] of oRowsF) {
            oRowVar.set(r, aVars.length);
            aVars.push({ v: oCentre.get(aRow[0]), lo: -Infinity });
            aRow.forEach((o, i) => {
                if (!i)
                    return;
                const nSep = fnSep(aRow[i - 1], o);
                oSepBefore.set(o, nSep);
                oGapVar.set(o, aVars.length);
                aVars.push({ v: Math.max(0, oCentre.get(o) - oCentre.get(aRow[i - 1]) - nSep), lo: 0 });
            });
        }
        // Centre of a node as constant + sum of variables.
        /**
         * Centre of a node as a constant plus a sum of gap variables.
         * @param {Object} o Node.
         * @returns {Object} {c, terms}.
         */
        const fnExpr = o => {
            const aRow = oRowsF.get(o.rank), nI = aRow.indexOf(o);
            const aTerms = [[oRowVar.get(o.rank), 1]];
            let nConst = 0;
            for (let i = 1; i <= nI; i++) {
                nConst += oSepBefore.get(aRow[i]);
                aTerms.push([oGapVar.get(aRow[i]), 1]);
            }
            return { aTerms, nConst };
        };
        const aRes = []; // { terms: [[var, coef]], b }
        /**
         * Add one weighted residual to the least-squares system.
         * @param {Array[]} aParts [expression, coefficient, offset] terms.
         * @param {number} nW Weight.
         * @returns {void}
         */
        const fnAdd = (aParts, nW) => { // aParts: [[expr, factor, constOffset]]
            const oCoef = new Map();
            let nB = 0;
            for (const [oE, nF, nOff] of aParts) {
                for (const [k, c] of oE.aTerms)
                    oCoef.set(k, (oCoef.get(k) || 0) + nF * c);
                nB -= nF * (oE.nConst + nOff);
            }
            aRes.push({ terms: [...oCoef].filter(([, c]) => c).map(([k, c]) => [k, c * nW]), b: nB * nW });
        };
        const aFamTerms = []; // [parent node, offset, first child, last child, weight]
        for (const [oP, aKids] of oFamilies) {
            const nRank = oNodeOf.get(aKids[0]).rank;
            const aSame = aKids.filter(n => oNodeOf.get(n).rank === nRank);
            const fnPosKey = n => oRowsF.get(nRank).indexOf(oNodeOf.get(n)) * 10 + oNodeOf.get(n).members.indexOf(n);
            aSame.sort((a, b) => fnPosKey(a) - fnPosKey(b));
            const nF = aSame[0], nL = aSame.at(-1);
            // Parents with no ancestors in the tree (in-laws) give way first when two
            // families cannot both be centred.
            const nW = oP.up.size ? W : W / 4;
            // Centre over the parents actually recorded (e.g. one partner only).
            const aRec = oP.members.filter(m => aKids.some(k => aParents.get(k).includes(m)));
            const nPOff = aRec.length === 1 && oP.members.length > 1 ? fnCardOff(aRec[0]) : 0;
            aFamTerms.push([oP, nPOff, nF, nL, nW]);
        }
        if (aVars.length > nDenseMax)
            return fnSolveSparse(oRowsF, aFamTerms, W, EPS, EPS_SIB, ANCHOR);
        for (const [oP, nPOff, nF, nL, nW] of aFamTerms)
            fnAdd([[fnExpr(oP), 1, nPOff], [fnExpr(oNodeOf.get(nF)), -0.5, fnCardOff(nF)], [fnExpr(oNodeOf.get(nL)), -0.5, fnCardOff(nL)]], nW);
        for (const [o, k] of oGapVar) {
            const aRow = oRowsF.get(o.rank), oPrev = aRow[aRow.indexOf(o) - 1];
            aRes.push({ terms: [[k, fnShareParents(oPrev, o) ? EPS_SIB : EPS]], b: 0 });
        }
        for (const [r, k] of oRowVar)
            aRes.push({ terms: [[k, ANCHOR]], b: ANCHOR * aVars[k].v });
        // Bound-constrained least squares (Lawson-Hanson NNLS; row positions are free).
        const n = aVars.length, m = aRes.length;
        const A = aRes.map(oR => { const a = new Float64Array(n); for (const [k, c] of oR.terms) a[k] += c; return a; });
        const B = aRes.map(oR => oR.b);
        const bBounded = aVars.map(o => o.lo === 0);
        /**
         * Unconstrained least squares on the passive (free) variables of the Lawson-Hanson solver.
         * @param {number[]} aP Passive variable indices.
         * @returns {number[]} Values, 0 outside the passive set.
         */
        const fnSolve = aP => { // least squares on the passive set, others = 0
            const k = aP.length, M = aP.map(() => new Float64Array(k + 1));
            for (let i = 0; i < k; i++) {
                for (let j = i; j < k; j++) {
                    let t = 0;
                    for (let r = 0; r < m; r++) t += A[r][aP[i]] * A[r][aP[j]];
                    M[i][j] = M[j][i] = t + (i === j ? 1e-9 : 0);
                }
                let t = 0;
                for (let r = 0; r < m; r++) t += A[r][aP[i]] * B[r];
                M[i][k] = t;
            }
            for (let c = 0; c < k; c++) { // Gaussian elimination with partial pivoting
                let p = c;
                for (let r = c + 1; r < k; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
                [M[c], M[p]] = [M[p], M[c]];
                for (let r = c + 1; r < k; r++) {
                    const f = M[r][c] / M[c][c];
                    if (f) for (let j = c; j <= k; j++) M[r][j] -= f * M[c][j];
                }
            }
            const z = new Float64Array(n);
            for (let c = k - 1; c >= 0; c--) {
                let t = M[c][k];
                for (let j = c + 1; j < k; j++) t -= M[c][j] * z[aP[j]];
                z[aP[c]] = t / M[c][c];
            }
            return z;
        };
        let x = new Float64Array(n);
        const oPassive = new Set(aVars.map((o, i) => i).filter(i => !bBounded[i]));
        x = fnSolve([...oPassive]);
        for (let nOuter = 0; nOuter < 3 * n; nOuter++) {
            const aResid = B.map((bb, r) => { let t = bb; for (let j = 0; j < n; j++) t -= A[r][j] * x[j]; return t; });
            let nBest = -1, nBestW = 1e-6;
            for (let j = 0; j < n; j++) {
                if (!bBounded[j] || oPassive.has(j)) continue;
                let w = 0;
                for (let r = 0; r < m; r++) w += A[r][j] * aResid[r];
                if (w > nBestW) { nBestW = w; nBest = j; }
            }
            if (nBest < 0) break;
            oPassive.add(nBest);
            for (let nInner = 0; nInner < 3 * n; nInner++) {
                const z = fnSolve([...oPassive]);
                const aBad = [...oPassive].filter(j => bBounded[j] && z[j] <= 1e-9);
                if (!aBad.length) { x = z; break; }
                let nAlpha = 1;
                for (const j of aBad) nAlpha = Math.min(nAlpha, x[j] / (x[j] - z[j]));
                for (let j = 0; j < n; j++) x[j] += nAlpha * (z[j] - x[j]);
                for (const j of [...oPassive]) if (bBounded[j] && x[j] <= 1e-9) { oPassive.delete(j); x[j] = 0; }
            }
        }
        aVars.forEach((o, i) => { o.v = x[i]; });
        for (const [r, aRow] of oRowsF) {
            let x = aVars[oRowVar.get(r)].v;
            aRow.forEach((o, i) => {
                if (i)
                    x += oSepBefore.get(o) + aVars[oGapVar.get(o)].v;
                oCentre.set(o, x);
            });
        }
    };
    fnSolveRows();
    const oX = new Map();
    for (const o of aNodes) {
        let nLeft = oCentre.get(o) - fnWidth(o) / 2;
        for (const n of o.members) {
            oX.set(n, nLeft);
            nLeft += fnCardW(n) + nCardGap;
        }
    }
    return oX;
}
// Measured card widths (person id -> px) for the couple-aware layout, filled after each render.
const oCpCardW = new Map();
let nCpRelayouts = 0;
//*****************************************************************************
function graphLayout(aPeople, aRelationships, oRootId, oViewWidth) {
    const nCardWidth = 210, nStepX = 236, nStepY = 276, nGroupGap = 54;
    // Couple-aware layout: minimum space between different families in a row.
    const nFamilyGapCp = 300;
    const oPersonMap = new Map(aPeople.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP17 Hodnota oP17 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP17 => [+oP17.id, oP17]));
    const oOriginal = new Map(aPeople.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP18 Hodnota oP18 předaná callbacku.
 * @param {number} nIndex6 Hodnota nIndex6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oP18, nIndex6) => [+oP18.id, nIndex6]));
    const aAdjacent = new Map(aPeople.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP19 Hodnota oP19 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP19 => [+oP19.id, []]));
    const aParents5 = new Map(aPeople.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP20 Hodnota oP20 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP20 => [+oP20.id, []]));
    const aChildren3 = new Map(aPeople.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP21 Hodnota oP21 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP21 => [+oP21.id, []]));
    const aPartners2 = new Map(aPeople.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP22 Hodnota oP22 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP22 => [+oP22.id, []]));
    const oRepresentative = new Map(aPeople.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP23 Hodnota oP23 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP23 => [+oP23.id, +oP23.id]));
    /**
 * @brief Najde zástupce uzlu v algoritmu sjednocených množin.
 * @param {string} sId9 Textový parametr sId9 předaný operaci.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnFind = sId9 => { let oCurrent = sId9; while (oRepresentative.get(oCurrent) !== oCurrent)
        oCurrent = oRepresentative.get(oCurrent); return oCurrent; };
    /**
 * @brief Spojí dvě navzájem související množiny při sestavování genealogického grafu.
 * @param {unknown} oA11 Identifikátor prvního uzlu pro sloučení množin.
 * @param {unknown} oB11 Identifikátor druhého uzlu pro sloučení množin.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnJoin = (oA11, oB11) => { const nLeft2 = fnFind(oA11), nRight2 = fnFind(oB11); if (nLeft2 !== nRight2)
        oRepresentative.set(nRight2, nLeft2); };
    for (const oRelation7 of aRelationships) {
        const nA2 = +oRelation7.person1_id, nB2 = +oRelation7.person2_id;
        if (nA2 === nB2 || !oPersonMap.has(nA2) || !oPersonMap.has(nB2))
            continue;
        aAdjacent.get(nA2).push(nB2);
        aAdjacent.get(nB2).push(nA2);
        if (oRelation7.type === 'partner') {
            fnJoin(nA2, nB2);
            aPartners2.get(nA2).push(nB2);
            aPartners2.get(nB2).push(nA2);
        }
        else if (oRelation7.type === 'parent') {
            aParents5.get(nB2).push(nA2);
            aChildren3.get(nA2).push(nB2);
        }
    }
    // Two recorded parents of the same child belong together on the row even if
    // the source does not explicitly call them partners. This is layout-only:
    // it never creates a marriage/partner relationship or a green connector.
    for (const aParentIds of aParents5.values()) {
        const aPair = [...new Set(aParentIds)];
        if (aPair.length !== 2)
            continue;
        const [oA12, oB12] = aPair;
        if (!aPartners2.get(oA12).includes(oB12)) {
            aPartners2.get(oA12).push(oB12);
            aPartners2.get(oB12).push(oA12);
        }
    }
    const oSeen = new Set(), aComponents = [];
    for (const oPerson5 of aPeople) {
        const nStart = +oPerson5.id;
        if (oSeen.has(nStart))
            continue;
        const aIds3 = [], aQueue = [nStart];
        oSeen.add(nStart);
        for (let nN = 0; nN < aQueue.length; nN++) {
            const nId9 = aQueue[nN];
            aIds3.push(nId9);
            for (const oNext of aAdjacent.get(nId9))
                if (!oSeen.has(oNext)) {
                    oSeen.add(oNext);
                    aQueue.push(oNext);
                }
        }
        aComponents.push(aIds3);
    }
    aComponents.sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown[]} aA Hodnota aA předaná callbacku.
 * @param {unknown[]} aB Hodnota aB předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(aA, aB) => Number(aB.includes(+oRootId)) - Number(aA.includes(+oRootId)) || aB.length - aA.length || oOriginal.get(aA[0]) - oOriginal.get(aB[0]));
    const aBlocks = [];
    for (const aIds4 of aComponents) {
        const oMembers = new Set(aIds4), oGroupEdges = new Map();
        for (const nId10 of aIds4)
            oGroupEdges.set(fnFind(nId10), []);
        for (const nId11 of aIds4)
            for (const oParent of aParents5.get(nId11))
                if (oMembers.has(oParent) && fnFind(nId11) !== fnFind(oParent)) {
                    oGroupEdges.get(fnFind(nId11)).push({ id: fnFind(oParent), delta: 1 });
                    oGroupEdges.get(fnFind(oParent)).push({ id: fnFind(nId11), delta: -1 });
                }
        const nAnchor = oMembers.has(+oRootId) ? +oRootId :
            (aIds4.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nId12 Hodnota nId12 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nId12 => !aChildren3.get(nId12).some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oChild3 Hodnota oChild3 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oChild3 => oMembers.has(oChild3))).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {number} nA3 Hodnota nA3 předaná callbacku.
 * @param {number} nB3 Hodnota nB3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(nA3, nB3) => oOriginal.get(nA3) - oOriginal.get(nB3))[0] ?? aIds4[0]);
        const oGroupRanks = new Map([[fnFind(nAnchor), 0]]), aQueue2 = [fnFind(nAnchor)];
        for (let nN2 = 0; nN2 < aQueue2.length; nN2++)
            for (const oEdge of oGroupEdges.get(aQueue2[nN2]) || []) {
                if (!oGroupRanks.has(oEdge.id)) {
                    oGroupRanks.set(oEdge.id, oGroupRanks.get(aQueue2[nN2]) + oEdge.delta);
                    aQueue2.push(oEdge.id);
                }
            }
        const oRanks = new Map(aIds4.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nId13 Hodnota nId13 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nId13 => [nId13, oGroupRanks.get(fnFind(nId13)) ?? 0]));
        // Partnership cycles may put a child in the same partner group as a parent.
        // Respect parent-child direction first; a conflicting partnership can use
        // a stepped connector across rows instead of reversing a generation.
        const oIndegree = new Map(aIds4.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nId14 Hodnota nId14 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nId14 => [nId14, aParents5.get(nId14).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oParent2 Hodnota oParent2 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oParent2 => oMembers.has(oParent2)).length]));
        const aAncestryQueue = aIds4.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nId15 Hodnota nId15 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nId15 => oIndegree.get(nId15) === 0);
        for (let nI = 0; nI < aAncestryQueue.length; nI++) {
            const nParent = aAncestryQueue[nI];
            for (const oChild4 of aChildren3.get(nParent)) {
                if (!oMembers.has(oChild4))
                    continue;
                oRanks.set(oChild4, Math.min(oRanks.get(oChild4), oRanks.get(nParent) - 1));
                oIndegree.set(oChild4, oIndegree.get(oChild4) - 1);
                if (oIndegree.get(oChild4) === 0)
                    aAncestryQueue.push(oChild4);
            }
        }
        const aValues3 = [...oRanks.values()], nMinRank = Math.min(...aValues3), nMaxRank = Math.max(...aValues3);
        const oLayers = new Map(), nX6 = new Map();
        for (const nId16 of aIds4) {
            const nRank = oRanks.get(nId16);
            if (!oLayers.has(nRank))
                oLayers.set(nRank, []);
            oLayers.get(nRank).push(nId16);
        }
        const oUnits = new Map();
        for (const [nRank2, oRow4] of oLayers) {
            const oSiblings = new Map();
            for (const sId10 of oRow4) {
                const aParentIds2 = [...new Set(aParents5.get(sId10).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oParent3 Hodnota oParent3 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oParent3 => oMembers.has(oParent3)))].sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA13 Hodnota oA13 předaná callbacku.
 * @param {unknown} oB13 Hodnota oB13 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA13, oB13) => oA13 - oB13);
                const sKey5 = aParentIds2.length ? aParentIds2.join('|') : 'single:' + sId10;
                if (!oSiblings.has(sKey5))
                    oSiblings.set(sKey5, []);
                oSiblings.get(sKey5).push(sId10);
            }
            const aGroups = [...oSiblings.values()].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup Hodnota oGroup předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup => ({
                ids: oGroup.sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA14 Hodnota oA14 předaná callbacku.
 * @param {unknown} oB14 Hodnota oB14 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA14, oB14) => oOriginal.get(oA14) - oOriginal.get(oB14)),
                order: Math.min(...oGroup.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId11 Hodnota sId11 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId11 => oOriginal.get(sId11))),
            })).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA15 Hodnota oA15 předaná callbacku.
 * @param {unknown} oB15 Hodnota oB15 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA15, oB15) => oA15.order - oB15.order);
            oUnits.set(nRank2, aGroups);
            let nCursor = 0;
            for (const oGroup2 of aGroups) {
                for (const sId12 of oGroup2.ids) {
                    nX6.set(sId12, nCursor);
                    nCursor += nStepX;
                }
                nCursor += nGroupGap;
            }
            const nMidpoint = (Math.min(...oRow4.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId13 Hodnota sId13 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId13 => nX6.get(sId13))) + Math.max(...oRow4.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId14 Hodnota sId14 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId14 => nX6.get(sId14)))) / 2;
            for (const sId15 of oRow4)
                nX6.set(sId15, nX6.get(sId15) - nMidpoint);
        }
        /**
 * @brief Vypočítá průměrnou hodnotu potřebnou pro rozložení grafu.
 * @param {unknown} oList Kontextová hodnota oList potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnAvg = oList => oList.reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum3 Hodnota oSum3 předaná callbacku.
 * @param {string} sValue7 Hodnota sValue7 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum3, sValue7) => oSum3 + sValue7, 0) / oList.length;
        let bUsePartnerClusters = true;
        /**
 * @brief Uspořádá položky genealogického grafu pro vykreslení.
 * @param {number} nRank3 Číselný parametr nRank3 pro výpočet nebo výběr.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnArrange = nRank3 => {
            const aGroups2 = oUnits.get(nRank3);
            if (!aGroups2?.length)
                return;
            /**
 * @brief Určí požadovanou pozici grafového uzlu pro automatické uspořádání.
 * @param {unknown} oGroup3 Kontextová hodnota oGroup3 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnDesired = oGroup3 => {
                const aNeighborXs = [];
                for (const sId16 of oGroup3.ids) {
                    for (const oNeighbor of [...aParents5.get(sId16), ...aChildren3.get(sId16)])
                        if (oMembers.has(oNeighbor) && oRanks.get(oNeighbor) !== nRank3)
                            aNeighborXs.push(nX6.get(oNeighbor));
                    for (const oNeighbor2 of aPartners2.get(sId16))
                        if (oMembers.has(oNeighbor2) && oRanks.get(oNeighbor2) === nRank3)
                            aNeighborXs.push(nX6.get(oNeighbor2));
                }
                return aNeighborXs.length ? .8 * fnAvg(aNeighborXs) + .2 * fnAvg(oGroup3.ids.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId17 Hodnota sId17 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId17 => nX6.get(sId17))) : fnAvg(oGroup3.ids.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId18 Hodnota sId18 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId18 => nX6.get(sId18)));
            };
            const oTargets = new Map(aGroups2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup4 Hodnota oGroup4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup4 => [oGroup4, fnDesired(oGroup4)]));
            const oOwner = new Map(aGroups2.flatMap(/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @param {unknown} oGroup5 Hodnota oGroup5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup5 => oGroup5.ids.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId19 Hodnota sId19 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId19 => [sId19, oGroup5])));
            const oRepresentative2 = new Map(aGroups2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup6 Hodnota oGroup6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup6 => [oGroup6, oGroup6]));
            /**
 * @brief Vyhledá zástupce skupiny v rozmísťovacím algoritmu.
 * @param {unknown} oGroup7 Kontextová hodnota oGroup7 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnFindGroup = oGroup7 => { while (oRepresentative2.get(oGroup7) !== oGroup7)
                oGroup7 = oRepresentative2.get(oGroup7); return oGroup7; };
            if (bUsePartnerClusters)
                for (const oGroup8 of aGroups2)
                    for (const sId20 of oGroup8.ids)
                        for (const oPartner of aPartners2.get(sId20)) {
                            const oOther2 = oOwner.get(oPartner);
                            if (!oOther2 || oOther2 === oGroup8)
                                continue;
                            const oA16 = fnFindGroup(oGroup8), oB16 = fnFindGroup(oOther2);
                            if (oA16 !== oB16)
                                oRepresentative2.set(oB16, oA16);
                        }
            const oClusterMap = new Map();
            for (const oGroup9 of aGroups2) {
                const sKey6 = fnFindGroup(oGroup9);
                if (!oClusterMap.has(sKey6))
                    oClusterMap.set(sKey6, []);
                oClusterMap.get(sKey6).push(oGroup9);
            }
            const aClusters = [...oClusterMap.values()].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oMembers2 Hodnota oMembers2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oMembers2 => {
                oMembers2.sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA17 Hodnota oA17 předaná callbacku.
 * @param {unknown} oB17 Hodnota oB17 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA17, oB17) => fnAvg(oA17.ids.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId21 Hodnota sId21 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId21 => nX6.get(sId21))) - fnAvg(oB17.ids.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId22 Hodnota sId22 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId22 => nX6.get(sId22))) || oA17.order - oB17.order);
                const aSpans = oMembers2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup10 Hodnota oGroup10 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup10 => (oGroup10.ids.length - 1) * nStepX / 2), aLocal = [0];
                for (let nI2 = 1; nI2 < oMembers2.length; nI2++)
                    aLocal.push(aLocal[nI2 - 1] + aSpans[nI2 - 1] + aSpans[nI2] + nStepX);
                const nCenter = (aLocal[0] - aSpans[0] + aLocal.at(-1) + aSpans.at(-1)) / 2;
                const nSpan = (aLocal.at(-1) + aSpans.at(-1) - aLocal[0] + aSpans[0]) / 2;
                for (let nI3 = 0; nI3 < aLocal.length; nI3++)
                    aLocal[nI3] -= nCenter;
                const oGroupIndex = new Map(oMembers2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup11 Hodnota oGroup11 předaná callbacku.
 * @param {number} nI4 Hodnota nI4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oGroup11, nI4) => [oGroup11, nI4]));
                for (const [nI5, oGroup12] of oMembers2.entries())
                    if (oGroup12.ids.length > 1) {
                        /**
 * @brief Spočítá hodnotu penalizace při hledání vhodného rozložení.
 * @param {unknown[]} aIds5 Kolekce aIds5 se zpracovávanými záznamy.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnCost = aIds5 => aIds5.reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum4 Hodnota oSum4 předaná callbacku.
 * @param {string} sId23 Hodnota sId23 předaná callbacku.
 * @param {number} nIndex7 Hodnota nIndex7 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum4, sId23, nIndex7) => {
                            const nPosition = aLocal[nI5] + (nIndex7 - (aIds5.length - 1) / 2) * nStepX;
                            return oSum4 + aPartners2.get(sId23).reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {number} nTotal Hodnota nTotal předaná callbacku.
 * @param {unknown} oOther3 Hodnota oOther3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(nTotal, oOther3) => {
                                const oPartnerIndex = oGroupIndex.get(oOwner.get(oOther3));
                                return nTotal + (oPartnerIndex === undefined ? 0 : Math.abs(nPosition - aLocal[oPartnerIndex]));
                            }, 0);
                        }, 0);
                        if (fnCost([...oGroup12.ids].reverse()) + 1 < fnCost(oGroup12.ids))
                            oGroup12.ids.reverse();
                    }
                return { members: oMembers2, local: aLocal, span: nSpan, target: fnAvg(oMembers2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup13 Hodnota oGroup13 předaná callbacku.
 * @param {number} nI6 Hodnota nI6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oGroup13, nI6) => oTargets.get(oGroup13) - aLocal[nI6])),
                    order: Math.min(...oMembers2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup14 Hodnota oGroup14 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup14 => oGroup14.order)) };
            }).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown[]} aA2 Hodnota aA2 předaná callbacku.
 * @param {unknown[]} aB2 Hodnota aB2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(aA2, aB2) => aA2.target - aB2.target || aA2.order - aB2.order);
            aGroups2.splice(0, aGroups2.length, ...aClusters.flatMap(/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @param {unknown[]} aCluster Hodnota aCluster předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
aCluster => aCluster.members));
            // Keep partner groups together. Project whole clusters toward their family
            // with a gap between unrelated links in the same generation.
            const aOffsets = [0];
            for (let nI7 = 1; nI7 < aClusters.length; nI7++)
                aOffsets.push(aOffsets[nI7 - 1] + aClusters[nI7 - 1].span + aClusters[nI7].span + nStepX + nGroupGap);
            const aPools = [];
            for (let nI8 = 0; nI8 < aClusters.length; nI8++) {
                const nValue = aClusters[nI8].target - aOffsets[nI8];
                aPools.push({ start: nI8, end: nI8, sum: nValue, count: 1, mean: nValue });
                while (aPools.length > 1 && aPools.at(-2).mean > aPools.at(-1).mean) {
                    const oLast = aPools.pop(), oPrevious = aPools.at(-1);
                    oPrevious.end = oLast.end;
                    oPrevious.sum += oLast.sum;
                    oPrevious.count += oLast.count;
                    oPrevious.mean = oPrevious.sum / oPrevious.count;
                }
            }
            for (const oPool of aPools)
                for (let nI9 = oPool.start; nI9 <= oPool.end; nI9++) {
                    const nCenter2 = oPool.mean + aOffsets[nI9], aCluster2 = aClusters[nI9];
                    aCluster2.members.forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oGroup15 Hodnota oGroup15 předaná callbacku.
 * @param {number} nJ Hodnota nJ předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
(oGroup15, nJ) => oGroup15.ids.forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {string} sId24 Hodnota sId24 předaná callbacku.
 * @param {number} nIndex8 Hodnota nIndex8 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
(sId24, nIndex8) => nX6.set(sId24, nCenter2 + aCluster2.local[nJ] + (nIndex8 - (oGroup15.ids.length - 1) / 2) * nStepX)));
                }
        };
        const oInitialX = new Map(nX6), oInitialUnits = new Map([...oUnits].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [nRank4, aGroups3] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([nRank4, aGroups3]) => [nRank4, aGroups3.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup16 Hodnota oGroup16 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup16 => ({ ids: [...oGroup16.ids], order: oGroup16.order }))]));
        let oBestPositions = null, nBestScore = Infinity;
        for (const bClustered of [true, false]) {
            bUsePartnerClusters = bClustered;
            nX6.clear();
            for (const [sId25, sValue8] of oInitialX)
                nX6.set(sId25, sValue8);
            for (const [nRank5, aGroups4] of oInitialUnits)
                oUnits.set(nRank5, aGroups4.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oGroup17 Hodnota oGroup17 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oGroup17 => ({ ids: [...oGroup17.ids], order: oGroup17.order })));
            for (let nPass = 0; nPass < 8; nPass++) {
                for (let nRank6 = nMinRank; nRank6 <= nMaxRank; nRank6++)
                    fnArrange(nRank6);
                for (let nRank7 = nMaxRank; nRank7 >= nMinRank; nRank7--)
                    fnArrange(nRank7);
            }
            let nScore = 0;
            for (const nId17 of aIds4) {
                for (const oChild5 of aChildren3.get(nId17))
                    if (oMembers.has(oChild5)) {
                        const nDistance = Math.abs(nX6.get(nId17) - nX6.get(oChild5));
                        nScore += nDistance + 4 * Math.max(0, nDistance - 700);
                    }
                for (const oPartner2 of aPartners2.get(nId17))
                    if (nId17 < oPartner2 && oMembers.has(oPartner2)) {
                        const nDistance2 = Math.abs(nX6.get(nId17) - nX6.get(oPartner2));
                        nScore += 1.2 * nDistance2 + 4 * Math.max(0, nDistance2 - 700);
                    }
            }
            nScore += .25 * (Math.max(...nX6.values()) - Math.min(...nX6.values()));
            if (nScore < nBestScore) {
                nBestScore = nScore;
                oBestPositions = new Map(nX6);
            }
        }
        nX6.clear();
        for (const [sId26, sValue9] of oBestPositions)
            nX6.set(sId26, sValue9);
        // Optional couple-aware layout: replace the x positions of this block.
        if (couplesLayoutEnabled()) {
            const fnYearCp = n => { const oM = /\b(\d{4})\b/.exec(String(oPersonMap.get(n)?.birth_date || '')); return oM ? +oM[1] : null; };
            const oCp = couplesLayout(aIds4, oRanks, aParents5, aChildren3, aPartners2, oMembers, nStepX, nFamilyGapCp, new Map(nX6), fnYearCp, n => oCpCardW.get(+n) ?? nCardWidth);
            for (const [n, x] of oCp)
                nX6.set(n, x);
        }
        const oFamilyRanges = new Map();
        for (const nId18 of aIds4) {
            const aParentIds3 = [...new Set(aParents5.get(nId18).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oParent4 Hodnota oParent4 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oParent4 => oMembers.has(oParent4)))].sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA18 Hodnota oA18 předaná callbacku.
 * @param {unknown} oB18 Hodnota oB18 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA18, oB18) => oA18 - oB18);
            if (!aParentIds3.length)
                continue;
            const sKey7 = oRanks.get(nId18) + '|' + aParentIds3.join('|');
            if (!oFamilyRanges.has(sKey7))
                oFamilyRanges.set(sKey7, { rank: oRanks.get(nId18), positions: [] });
            oFamilyRanges.get(sKey7).positions.push(nX6.get(nId18), ...aParentIds3.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oParent5 Hodnota oParent5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oParent5 => nX6.get(oParent5)));
        }
        const oRangesByRank = new Map(), oLaneCount = new Map();
        for (const oFamily4 of oFamilyRanges.values()) {
            const oRange = { lo: Math.min(...oFamily4.positions), hi: Math.max(...oFamily4.positions) };
            if (!oRangesByRank.has(oFamily4.rank))
                oRangesByRank.set(oFamily4.rank, []);
            oRangesByRank.get(oFamily4.rank).push(oRange);
        }
        for (const [nRank8, oRanges] of oRangesByRank) {
            const aLanes = [];
            for (const oRange2 of oRanges.sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA19 Hodnota oA19 předaná callbacku.
 * @param {unknown} oB19 Hodnota oB19 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA19, oB19) => oA19.lo - oB19.lo)) {
                let nLane2 = 0;
                while (aLanes[nLane2]?.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oOther4 Hodnota oOther4 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oOther4 => oRange2.lo <= oOther4.hi + 28 && oRange2.hi >= oOther4.lo - 28))
                    nLane2++;
                (aLanes[nLane2] ??= []).push(oRange2);
            }
            oLaneCount.set(nRank8, aLanes.length);
        }
        const oRowOffsets = new Map([[nMinRank, 0]]);
        for (let nRank9 = nMinRank + 1; nRank9 <= nMaxRank; nRank9++)
            oRowOffsets.set(nRank9, oRowOffsets.get(nRank9 - 1) + Math.max(nStepY, 180 + 36 * ((oLaneCount.get(nRank9 - 1) || 1) - 1)));
        const nMinX = Math.min(...nX6.values()), nMaxX = Math.max(...nX6.values());
        aBlocks.push({ ids: aIds4, layers: oLayers, x: nX6, minX: nMinX, minRank: nMinRank, maxRank: nMaxRank, rowOffsets: oRowOffsets, width: nMaxX - nMinX + nCardWidth + 80, height: oRowOffsets.get(nMaxRank) + 192 });
    }
    const aNodes = [], aLabels = [], nLimit = Math.max(900, oViewWidth - 80);
    let nCursorX = 40, nCursorY = 40, nRowHeight = 0, nRight3 = 0;
    for (const [nIndex9, aBlock] of aBlocks.entries()) {
        if (nCursorX > 40 && nCursorX + aBlock.width > nLimit + 40) {
            nCursorY += nRowHeight + 60;
            nCursorX = 40;
            nRowHeight = 0;
        }
        const nBaseX = nIndex9 === 0 && aBlock.ids.length > 1 ? Math.max(nCursorX, (oViewWidth - aBlock.width) / 2) : nCursorX;
        if (nIndex9 === 0 && aBlock.ids.length > 1)
            nCursorX = nLimit + 80;
        else
            nCursorX += aBlock.width + 40;
        nRowHeight = Math.max(nRowHeight, aBlock.height);
        nRight3 = Math.max(nRight3, nBaseX + aBlock.width);
        if (aBlocks.length > 1)
            aLabels.push({ x: nBaseX + 12, y: nCursorY + 8, text: aBlock.ids.length === 1 ? fnTr("Person with no known connections") : fnTr("Separate branch") });
        for (const [nRank10, oRow5] of aBlock.layers) {
            const nTop2 = nCursorY + 76 + aBlock.rowOffsets.get(nRank10);
            if (aBlock.ids.length > 1)
                aLabels.push({ x: nBaseX + 12, y: nTop2 - 29, text: `${fnTr("Generation")} ${nRank10 - aBlock.minRank + 1}`, generation: true });
            for (const sId27 of oRow5)
                aNodes.push({ person: oPersonMap.get(sId27), x: nBaseX + 40 + aBlock.x.get(sId27) - aBlock.minX, y: nTop2 });
        }
    }
    const nMinNodeX = Math.min(40, ...aNodes.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nN3 Hodnota nN3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nN3 => nN3.x + (+nN3.person.layout_x || 0)));
    const nMinNodeY = Math.min(40, ...aNodes.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nN4 Hodnota nN4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nN4 => nN4.y + (+nN4.person.layout_y || 0)));
    const nShiftX = Math.max(0, 40 - nMinNodeX), nShiftY = Math.max(0, 40 - nMinNodeY);
    for (const hNode of aNodes) {
        hNode.x += nShiftX;
        hNode.y += nShiftY;
    }
    for (const sLabel3 of aLabels) {
        sLabel3.x += nShiftX;
        sLabel3.y += nShiftY;
    }
    const nWidth = Math.max(oViewWidth, nRight3 + nShiftX + 40, ...aNodes.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nN5 Hodnota nN5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nN5 => nN5.x + (+nN5.person.layout_x || 0) + nCardWidth + 40));
    const nHeight = Math.max(nCursorY + nRowHeight + nShiftY + 40, ...aNodes.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nN6 Hodnota nN6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nN6 => nN6.y + (+nN6.person.layout_y || 0) + 125));
    return { nodes: aNodes, labels: aLabels, width: nWidth, height: nHeight, branches: aBlocks.length };
}
//*****************************************************************************
/**
 * @brief Zarovná nearby rows v uživatelském rozhraní FamilyTree.
 * @param {Array<unknown>} aPeople2 Vstupní hodnota people; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {Array<unknown>} aRelationships2 Vstupní hodnota relationships; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {Array<unknown>} aNodes2 Vstupní hodnota nodes; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function alignNearbyRows(aPeople2, aRelationships2, aNodes2) {
    const oById = new Map(aNodes2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {HTMLElement} hNode2 Hodnota hNode2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
hNode2 => [+hNode2.person.id, hNode2])), oAdjacent = new Map(aPeople2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPerson6 Hodnota oPerson6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPerson6 => [+oPerson6.id, new Set()]));
    /**
 * @brief Propojí odpovídající sousední uzly v pomocném grafu.
 * @param {unknown} oA20 Identifikátor prvního uzlu pro propojení.
 * @param {unknown} oB20 Identifikátor druhého uzlu pro propojení.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnJoin2 = (oA20, oB20) => { if (!oById.has(oA20) || !oById.has(oB20) || Math.abs(oById.get(oA20).y - oById.get(oB20).y) > 1)
        return; oAdjacent.get(oA20).add(oB20); oAdjacent.get(oB20).add(oA20); };
    const oSiblingFamilies = new Map();
    for (const oRelation8 of aRelationships2) {
        const nA4 = +oRelation8.person1_id, nB4 = +oRelation8.person2_id;
        if (oRelation8.type === 'partner')
            fnJoin2(nA4, nB4);
        else if (oRelation8.type === 'parent' && oById.has(nA4) && oById.has(nB4)) {
            if (!oSiblingFamilies.has(nB4))
                oSiblingFamilies.set(nB4, []);
            oSiblingFamilies.get(nB4).push(nA4);
        }
    }
    const oSiblingGroups = new Map();
    for (const [oChild6, aParents6] of oSiblingFamilies) {
        const sKey8 = [...new Set(aParents6)].sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA21 Hodnota oA21 předaná callbacku.
 * @param {unknown} oB21 Hodnota oB21 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA21, oB21) => oA21 - oB21).join('|');
        if (!oSiblingGroups.has(sKey8))
            oSiblingGroups.set(sKey8, []);
        oSiblingGroups.get(sKey8).push(oChild6);
    }
    for (const aChildren4 of oSiblingGroups.values())
        for (let nI10 = 1; nI10 < aChildren4.length; nI10++)
            fnJoin2(aChildren4[0], aChildren4[nI10]);
    const oSeen2 = new Set();
    let bChanged = false;
    for (const nId19 of oAdjacent.keys()) {
        if (oSeen2.has(nId19))
            continue;
        const aComponent = [], aQueue3 = [nId19];
        oSeen2.add(nId19);
        for (let nI11 = 0; nI11 < aQueue3.length; nI11++) {
            const nMember = aQueue3[nI11];
            aComponent.push(nMember);
            for (const oOther5 of oAdjacent.get(nMember))
                if (!oSeen2.has(oOther5)) {
                    oSeen2.add(oOther5);
                    aQueue3.push(oOther5);
                }
        }
        const aSorted = aComponent.sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {number} nA5 Hodnota nA5 předaná callbacku.
 * @param {number} nB5 Hodnota nB5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(nA5, nB5) => (oById.get(nA5).y + (+oById.get(nA5).person.layout_y || 0)) - (oById.get(nB5).y + (+oById.get(nB5).person.layout_y || 0)));
        for (let nStart2 = 0; nStart2 < aSorted.length;) {
            const oFirst = oById.get(aSorted[nStart2]), oFirstY = oFirst.y + (+oFirst.person.layout_y || 0);
            let nEnd = nStart2 + 1;
            while (nEnd < aSorted.length && oById.get(aSorted[nEnd]).y + (+oById.get(aSorted[nEnd]).person.layout_y || 0) - oFirstY <= 18)
                nEnd++;
            if (nEnd - nStart2 > 1) {
                const oAnchor = aSorted.slice(nStart2, nEnd).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nMember2 Hodnota nMember2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nMember2 => oById.get(nMember2)).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA22 Hodnota oA22 předaná callbacku.
 * @param {unknown} oB22 Hodnota oB22 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA22, oB22) => Math.abs(+oA22.person.layout_y || 0) - Math.abs(+oB22.person.layout_y || 0))[0];
                const oTarget2 = oAnchor.y + (+oAnchor.person.layout_y || 0);
                for (const nMember3 of aSorted.slice(nStart2, nEnd)) {
                    const hNode3 = oById.get(nMember3), nOffset = Math.round(oTarget2 - hNode3.y);
                    if ((+hNode3.person.layout_y || 0) !== nOffset) {
                        hNode3.person.layout_y = nOffset;
                        bChanged = true;
                    }
                }
            }
            nStart2 = nEnd;
        }
    }
    return bChanged;
}
// Preserve each row's order while making room for cards that render wider than
// the nominal width used by graphLayout (names, badges, fonts or browser CSS).
//*****************************************************************************
/**
 * @brief Rozmístí cards v uživatelském rozhraní FamilyTree.
 * @param {Array<unknown>} aCards Vstupní hodnota cards; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oGap Vstupní hodnota gap; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function spaceCards(aCards, oGap = 18) {
    const aOrdered = [...aCards].sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA23 Hodnota oA23 předaná callbacku.
 * @param {unknown} oB23 Hodnota oB23 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA23, oB23) => oA23.x - oB23.x || oA23.y - oB23.y || oA23.id - oB23.id);
    const oPositions2 = new Map();
    for (let nIndex10 = 0; nIndex10 < aOrdered.length; nIndex10++) {
        const oCurrent2 = aOrdered[nIndex10];
        let nX7 = oCurrent2.x;
        for (let nPrevious = 0; nPrevious < nIndex10; nPrevious++) {
            const oOther6 = aOrdered[nPrevious], nLeft3 = oPositions2.get(oOther6.id);
            if (oCurrent2.y < oOther6.y + oOther6.h && oCurrent2.y + oCurrent2.h > oOther6.y)
                nX7 = Math.max(nX7, nLeft3 + oOther6.w + oGap);
        }
        oPositions2.set(oCurrent2.id, nX7);
    }
    return oPositions2;
}
//*****************************************************************************
/**
 * @brief Rozmístí rendered cards v uživatelském rozhraní FamilyTree.
 * @param {object} bCanvas3 Vstupní hodnota canvas; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function spaceRenderedCards(bCanvas3) {
    if (!oState || !bCanvas3)
        return;
    const nScale2 = nTreeZoom;
    const aCards2 = [...bCanvas3.querySelectorAll('[data-person]')].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {HTMLElement} hEl2 Hodnota hEl2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
hEl2 => {
        const nId20 = +hEl2.dataset.person, oPerson7 = byId(nId20), nDx3 = +oPerson7.layout_x || 0, nDy3 = +oPerson7.layout_y || 0;
        const hRect = hEl2.getBoundingClientRect();
        return { id: nId20, el: hEl2, dx: nDx3, x: (Number.parseFloat(hEl2.style.left) || 0) + nDx3, y: (Number.parseFloat(hEl2.style.top) || 0) + nDy3,
            w: Math.max(hEl2.offsetWidth || 0, hEl2.scrollWidth || 0, hRect.width / nScale2 || 0, 210),
            h: Math.max(hEl2.offsetHeight || 0, hEl2.scrollHeight || 0, hRect.height / nScale2 || 0, 78) };
    });
    if (!aCards2.length)
        return;
    // Couple-aware layout: remember real card widths; if they changed, lay out again.
    if (couplesLayoutEnabled()) {
        let bCpChanged = false;
        for (const oCardW of aCards2) {
            const nW = Math.ceil(oCardW.w);
            if (Math.abs((oCpCardW.get(oCardW.id) ?? 210) - nW) > 1) {
                oCpCardW.set(oCardW.id, nW);
                bCpChanged = true;
            }
        }
        if (bCpChanged && nCpRelayouts < 3) {
            nCpRelayouts++;
            requestAnimationFrame(() => render());
        }
        else if (!bCpChanged)
            nCpRelayouts = 0;
    }
    const oPositions3 = spaceCards(aCards2);
    for (const oCard2 of aCards2) {
        const nX8 = oPositions3.get(oCard2.id);
        if (nX8 > oCard2.x + .5)
            oCard2.el.style.left = Math.ceil(nX8 - oCard2.dx) + 'px';
    }
    const nRight4 = Math.max(...aCards2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oCard3 Hodnota oCard3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oCard3 => oPositions3.get(oCard3.id) + oCard3.w)) + 40;
    bCanvas3.style.width = Math.max(Number.parseFloat(bCanvas3.style.width) || 0, Math.ceil(nRight4)) + 'px';
}
//*****************************************************************************
/**
 * @brief Aktualizuje výběr ui v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function updateSelectionUI() {
    const nCount = oSelectedIds.size, oBar = fnValue('hc-familytree-selection-status');
    oBar.hidden = !nCount;
    oBar.querySelector('span').textContent = `${nCount} ${fnTr("selected people")} · ${fnTr("Right-click to adjust the selection; Shift-drag moves the group and opens space.")}`;
    fnValue('hc-familytree-select').setAttribute('aria-pressed', String(bSelectionMode));
    fnValue('hc-familytree-select').classList.toggle('active', bSelectionMode);
    fnValue('hc-familytree-canvas').querySelectorAll('[data-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hEl3 Hodnota hEl3 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hEl3 => hEl3.classList.toggle('selected', oSelectedIds.has(+hEl3.dataset.person)));
}
//*****************************************************************************
/**
 * @brief Vrátí aktuální rodokmen name v uživatelském rozhraní FamilyTree.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function currentTreeName() { return oState?.tree?.name || ''; }
//*****************************************************************************
/**
 * @brief Přepne výběr mode v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function toggleSelectionMode(){bSelectionMode=!bSelectionMode;oSelectedIds.clear();updateSelectionUI();oToolbarController?.update(fnToolbarActions());syncToolbarModeButtons();scheduleConnections()}
//*****************************************************************************
// === FamilyTree 1.4.0 – kruhový vývod předků ===
/**
 * @brief Sestaví pozice předků v přesném binárním pořadí, bez odhadování neznámých osob.
 * @param {Array<object>} aPeople Osoby přístupného rodokmenu.
 * @param {Array<object>} aRelations Viditelné genealogické vazby; parent: person1 rodič, person2 dítě.
 * @param {number} nCenterId ID osoby ve středu kruhu.
 * @param {number} nGenerations Počet předkovských kruhů (2–6).
 * @returns {Array<Array<number>>} Generace včetně prázdných slotů (0 znamená neznámého předka).
 */
function radialAncestorSlots(aPeople,aRelations,nCenterId,nGenerations){
 const oPeople=new Map(aPeople.map(oPerson=>[Number(oPerson.id),oPerson]));
 const oParents=new Map();
 for(const oRelation of aRelations){
  if(oRelation.type!=='parent')continue;
  const nChild=Number(oRelation.person2_id),nParent=Number(oRelation.person1_id);
  if(!oPeople.has(nChild)||!oPeople.has(nParent)||nChild===nParent)continue;
  if(!oParents.has(nChild))oParents.set(nChild,new Set());
  oParents.get(nChild).add(nParent);
 }
 const aLevels=[[oPeople.has(nCenterId)?nCenterId:0]];
 for(let nGeneration=1;nGeneration<=nGenerations;nGeneration++){
  const aNext=[];
  for(const nChild of aLevels[nGeneration-1]){
   const aCandidates=[...(oParents.get(nChild)||[])].sort((nA,nB)=>{
    const sGenderA=String(oPeople.get(nA)?.gender||'').toLowerCase();
    const sGenderB=String(oPeople.get(nB)?.gender||'').toLowerCase();
    const nRankA=['m','male','man','muž'].includes(sGenderA)?0:['f','female','woman','žena'].includes(sGenderA)?1:2;
    const nRankB=['m','male','man','muž'].includes(sGenderB)?0:['f','female','woman','žena'].includes(sGenderB)?1:2;
    return nRankA-nRankB||nA-nB;
   });
   // CZ: Dva sloty vývodu předků neznamenají mazání dalších vazeb v databázi.
   aNext.push(aCandidates[0]||0,aCandidates[1]||0);
  }
  aLevels.push(aNext);
 }
 return aLevels;
}
/**
 * @brief Vytvoří uzavřenou výseč prstence v SVG souřadnicích.
 * @param {number} nCx Střed X v pixelech.
 * @param {number} nCy Střed Y v pixelech.
 * @param {number} nInner Vnitřní poloměr.
 * @param {number} nOuter Vnější poloměr.
 * @param {number} nStart Výchozí úhel ve stupních.
 * @param {number} nEnd Koncový úhel ve stupních.
 * @returns {string} Bezpečná SVG path reprezentace výseče.
 */
function radialSectorPath(nCx,nCy,nInner,nOuter,nStart,nEnd){
 /** @brief Převede polární souřadnice na bod. @param {number} nRadius Poloměr. @param {number} nAngle Úhel. @returns {number[]} Dvě souřadnice. */
 const fnPoint=(nRadius,nAngle)=>{
  const nRadians=nAngle*Math.PI/180;
  return [+(nCx+Math.cos(nRadians)*nRadius).toFixed(2),+(nCy+Math.sin(nRadians)*nRadius).toFixed(2)];
 };
 const [nAx,nAy]=fnPoint(nInner,nStart),[nBx,nBy]=fnPoint(nOuter,nStart);
 const [nDx,nDy]=fnPoint(nOuter,nEnd),[nEx,nEy]=fnPoint(nInner,nEnd);
 const nLarge=nEnd-nStart>180?1:0;
 return `M ${nAx} ${nAy} L ${nBx} ${nBy} A ${nOuter} ${nOuter} 0 ${nLarge} 1 ${nDx} ${nDy} L ${nEx} ${nEy} A ${nInner} ${nInner} 0 ${nLarge} 0 ${nAx} ${nAy} Z`;
}
/**
 * @brief Vytvoří oblouk pro čitelný text ve výseči; ve spodní polovině obrátí směr.
 * @param {number} nCx Střed kruhu X.
 * @param {number} nCy Střed kruhu Y.
 * @param {number} nRadius Poloměr středu výseče.
 * @param {number} nStart Počáteční úhel ve stupních.
 * @param {number} nEnd Koncový úhel ve stupních.
 * @returns {string} SVG cesta s textem orientovaným čitelně vůči stránce.
 */
function radialLabelArcPath(nCx,nCy,nRadius,nStart,nEnd){
 // CZ: Horní polovina běží zleva doprava; spodní zprava doleva.
 const nMiddle=(nStart+nEnd)/2;
 const bReverse=Math.sin(nMiddle*Math.PI/180)>0.000001;
 const nFrom=bReverse?nEnd:nStart,nTo=bReverse?nStart:nEnd;
 /**
  * @brief Převede úhel popisku na souřadnice bodu v SVG.
  * @param {number} nAngle Úhel ve stupních.
  * @returns {string[]} Souřadnice X a Y zaokrouhlené pro SVG.
  */
 const fnPoint=(nAngle)=>{
  const nRadians=nAngle*Math.PI/180;
  return [(nCx+Math.cos(nRadians)*nRadius).toFixed(2),(nCy+Math.sin(nRadians)*nRadius).toFixed(2)];
 };
 const [sX1,sY1]=fnPoint(nFrom),[sX2,sY2]=fnPoint(nTo);
 const nSweep=bReverse?0:1,nLarge=Math.abs(nEnd-nStart)>180?1:0;
 return `M ${sX1} ${sY1} A ${nRadius.toFixed(2)} ${nRadius.toFixed(2)} 0 ${nLarge} ${nSweep} ${sX2} ${sY2}`;
}
/**
 * @brief Zkrátí popisek podle fyzické délky oblouku, aby zůstal uvnitř výseče.
 * @param {string} sName Úplné jméno osoby.
 * @param {number} nRadius Poloměr umístění textu.
 * @param {number} nSpan Úhlová šířka výseče ve stupních.
 * @param {number} nFontSize Velikost písma v pixelech.
 * @returns {string} Bezpečně zkrácený text; celé jméno zůstává v SVG title/aria-label.
 */
function radialArcLabel(sName,nRadius,nSpan,nFontSize){
 const nArcLength=Math.max(0,nRadius*nSpan*Math.PI/180-18);
 // CZ: Rezerva na širší glyfy a háčky/čárky; při velmi úzké výseči ponecháme výpustku.
 const nMaxChars=Math.max(1,Math.floor(nArcLength/(nFontSize*0.66)));
 if([...sName].length<=nMaxChars)return sName;
 return nMaxChars<2?'…':[...sName].slice(0,nMaxChars-1).join('').trimEnd()+'…';
}
/**
 * @brief Vypočítá barvu generace lineární interpolací dvou RGB odstínů.
 * @param {number} nGeneration Číslo generace, včetně středové generace nula.
 * @param {number} nTotal Počet vnějších generací.
 * @param {string} sMode Režim barev original/pastel/custom.
 * @param {string} sStart Vybraná počáteční barva v #RRGGBB.
 * @param {string} sEnd Vybraná koncová barva v #RRGGBB.
 * @returns {string} Bezpečný šestiznakový HTML hex odstín.
 */
function radialGenerationColor(nGeneration,nTotal,sMode,sStart,sEnd){
 // CZ: Přednastavená paleta je pastelová; vlastní režim přesně respektuje barvy uživatele.
 const bPreset=sMode==='pastel';
 const sA=bPreset?'#e1f1e5':(/^#[0-9a-f]{6}$/i.test(sStart||'')?sStart:'#dce8f8');
 const sB=bPreset?'#f8e2ed':(/^#[0-9a-f]{6}$/i.test(sEnd||'')?sEnd:'#f6dfdf');
 const nRatio=Math.max(0,Math.min(1,Number(nGeneration)/Math.max(1,Number(nTotal))));
 const aRgb=[0,1,2].map(nChannel=>{
  const nOffset=1+nChannel*2;
  const nA=parseInt(sA.slice(nOffset,nOffset+2),16),nB=parseInt(sB.slice(nOffset,nOffset+2),16);
  return Math.round(nA+(nB-nA)*nRatio);
 });
 return '#'+aRgb.map(nValue=>nValue.toString(16).padStart(2,'0')).join('');
}
/**
 * @brief Zajistí kontrastní černý či bílý text na vlastní barvě prstence.
 * @param {string} sColor Uživatelská barva ve formátu #RRGGBB.
 * @returns {string} Bezpečná kontrastní CSS barva pro popisek.
 */
function radialTextColor(sColor){
 if(!/^#[0-9a-f]{6}$/i.test(sColor))return '#203a30';
 const aRgb=[0,1,2].map(nChannel=>parseInt(sColor.slice(1+nChannel*2,3+nChannel*2),16)/255);
 const aLinear=aRgb.map(nValue=>nValue<=0.04045?nValue/12.92:((nValue+0.055)/1.055)**2.4);
 const nLuminance=aLinear[0]*0.2126+aLinear[1]*0.7152+aLinear[2]*0.0722;
 return nLuminance<0.26?'#ffffff':'#203a30';
}
/**
 * @brief Ověří, že úhel je celé číslo v rozsahu 0 až 360 stupňů.
 * @param {unknown} oValue Neověřený vstup (číslo nebo text z pole).
 * @returns {?number} Platný úhel nebo null pro nepřípustnou hodnotu.
 */
function parseRadialRotation(oValue){
 if(typeof oValue!=='number'&&typeof oValue!=='string')return null;
 const sValue=String(oValue).trim();
 if(!/^(?:0|[1-9][0-9]{0,2})$/.test(sValue))return null;
 const nAngle=Number(sValue);
 return Number.isInteger(nAngle)&&nAngle>=0&&nAngle<=360?nAngle:null;
}
/**
 * @brief Načte uložené natočení konkrétního rodokmenu přihlášeného uživatele.
 * @returns {number} Bezpečný úhel v rozsahu 0–360; bez preference 0.
 */
function radialRotationForCurrentTree(){
 return parseRadialRotation(oTreePrefs.radialRotationAngles?.[String(nCurrent)])??0;
}
/**
 * @brief Synchronizuje ovládání úhlu a přístupný přepínač režimu otáčení.
 * @returns {void} Stav DOM je totožný s interním aktuálním natočením.
 */
function syncRadialRotationControls(){
 const hAngle=fnValue('hc-ft-rotation-angle'),hHelp=fnValue('hc-ft-rotation-hint');
 if(hAngle&&document.activeElement!==hAngle)hAngle.value=String(nRadialRotationAngle);
 if(hHelp){const sHelp=fnTr('Hold the right mouse button and scroll, or twist with two fingers to rotate.');hHelp.title=sHelp;hHelp.setAttribute('aria-label',sHelp);}
 for(const [sId,sKey] of [['hc-ft-rotation-left','Rotate left 15 degrees'],['hc-ft-rotation-right','Rotate right 15 degrees']]){
  const hButton=fnValue(sId);
  if(hButton){hButton.title=fnTr(sKey);hButton.setAttribute('aria-label',hButton.title);}
 }
 if(hAngle){hAngle.setAttribute('aria-label',fnTr('Rotation angle'));hAngle.title=fnTr('Press Enter to apply angle');}

}
/**
 * @brief Okamžitě natočí vývod bez zápisu uživatelských dat; využívá se při tažení.
 * @param {number} nAngle Nový úhel 0 až 360.
 * @returns {void} Přepočítá pouze geometrické sektory a popisky kruhu.
 */
function previewRadialRotation(nAngle){
 const nValid=parseRadialRotation(nAngle);
 if(nValid===null)return;
 nRadialRotationAngle=nValid;
 const hInput=fnValue('hc-ft-rotation-angle');
 if(hInput)hInput.value=String(nValid);
 if(bRadialView&&oState&&!bPersonScreen)renderRadialTree();
}
/**
 * @brief Uloží osobní natočení per rodokmen; při neúspěchu obnoví dřívější úhel.
 * @param {number} nAngle Požadovaný platný celočíselný úhel.
 * @param {number} nPrevious Úhel před úpravou pro bezpečný návrat při selhání.
 * @returns {Promise<void>} Serverem potvrzené natočení bez změny údajů osob.
 */
async function saveRadialRotation(nAngle,nPrevious){
 const nTreeId=nCurrent;
 const nValid=parseRadialRotation(nAngle);
 if(nValid===null||!nTreeId)return;
 // CZ: Požadavky řadíme za sebe: rychlá kliknutí nevrátí na serveru starší úhel.
 const oPending=oRadialRotationSaveQueue.then(async()=>{
  try{
   const oUpdated=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({radialRotationTreeId:nTreeId,radialRotationAngle:nValid})});
   // CZ: Odpověď může dorazit po přepnutí rodokmenu, proto nikdy nepřevádíme jeho lokální úhel.
   oTreePrefs.radialRotationAngles=oUpdated.radialRotationAngles||oTreePrefs.radialRotationAngles||{};
  }catch(oError){
   if(nCurrent===nTreeId&&nRadialRotationAngle===nValid)previewRadialRotation(nPrevious);
   fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');
  }
 });
 oRadialRotationSaveQueue=oPending.catch(()=>{});
 await oPending;
}
/**
 * @brief Upraví natočení z tlačítka nebo pole a uloží je pro aktuální rodokmen.
 * @param {number} nAngle Úhel 0 až 360, 0 znamená základní polohu.
 * @returns {Promise<void>} Nové natočení kruhu.
 */
async function setRadialRotation(nAngle){
 const nValid=parseRadialRotation(nAngle);
 if(nValid===null){fnToast(fnTr('Enter an angle from 0 to 360.'),'error');syncRadialRotationControls();return;}
 const nPrevious=nRadialRotationAngle;
 previewRadialRotation(nValid);
 if(nValid!==nPrevious)await saveRadialRotation(nValid,nPrevious);
}
/**
 * @brief Vrátí aktuální rodokmen na úhel 0 až 359 po relativním otočení.
 * @param {number} nDelta Počet stupňů otočení.
 * @returns {Promise<void>} Natočený kruh; 360° se považuje geometricky za 0°.
 */
async function turnRadialRotation(nDelta){
 const nNext=((nRadialRotationAngle+nDelta)%360+360)%360;
 await setRadialRotation(nNext);
}
/**
 * @brief Vrátí sklon spojnice dvou dotyků v úhlových stupních pro otáčení dvěma prsty.
 * @param {{x:number,y:number}} oFirst Poloha prvního dotyku.
 * @param {{x:number,y:number}} oSecond Poloha druhého dotyku.
 * @returns {number} Orientace dvou prstů v rozsahu -180 až 180 stupňů.
 */
function radialTwoFingerAngle(oFirst,oSecond){
 return Math.atan2(oSecond.y-oFirst.y,oSecond.x-oFirst.x)*180/Math.PI;
}
/**
 * @brief Vyhodnotí rozdíl úhlů přes hranici -180/180 bez skoku o celé otočení.
 * @param {number} nPrevious Předchozí úhel spojnice.
 * @param {number} nCurrentAngle Aktuální úhel spojnice.
 * @returns {number} Podepsaná změna úhlu v rozsahu -180 až 180.
 */
function radialSignedAngleDelta(nPrevious,nCurrentAngle){
 return ((nCurrentAngle-nPrevious+540)%360+360)%360-180;
}
/**
 * @brief Zredukuje relativní natočení na interval 0 až 359 stupňů.
 * @param {number} nAngle Natočení včetně záporných a vícečetných úhlů.
 * @returns {number} Normalizovaný celý počet stupňů.
 */
function radialNormalizedAngle(nAngle){
 return ((Math.round(nAngle)%360)+360)%360;
}
/**
 * @brief Vykreslí chráněný vývod předků a aktualizuje panel detailu osoby.
 * @returns {void} Pouze DOM vykreslení; žádné změny genealogických dat.
 */
function renderRadialTree(){
 const hCanvas=fnValue('hc-familytree-canvas');
 const nCenter=byId(nRadialCenterId)?nRadialCenterId:radialStartingPersonId();
 if(!nCenter){hCanvas.replaceChildren();fnValue('hc-familytree-radial-detail').replaceChildren();return;}
 nRadialCenterId=nCenter;
 const nRing=128,nRadius=96+nRadialGenerations*nRing,nSize=nRadius*2+52,nCx=nSize/2,nCy=nSize/2;
 const aLevels=radialAncestorSlots(oState.people,oState.relationships,nCenter,nRadialGenerations);
 // CZ: Výběr výsečí ovlivňuje pouze vykreslení; pozice a pořadí známých předků zůstávají stejné.
 const bNamedOnly=oTreePrefs.radialSectors==='named';
 const bArcLabels=oTreePrefs.radialTextMode==='arc';
 const sColorMode=['pastel','custom'].includes(oTreePrefs.radialColorMode)?oTreePrefs.radialColorMode:'original';
 const bColored=sColorMode!=='original';
 const fnColor=nGeneration=>radialGenerationColor(nGeneration,nRadialGenerations,sColorMode,oTreePrefs.radialColorStart,oTreePrefs.radialColorEnd);
 const aMarkup=[],aLabelPaths=[];
 for(let nGen=1;nGen<aLevels.length;nGen++){
  const aGeneration=aLevels[nGen],nCount=aGeneration.length;
  for(let nIndex=0;nIndex<nCount;nIndex++){
   const nId=aGeneration[nIndex],oPerson=nId?byId(nId):null;
   const nStart=-90+nRadialRotationAngle+360*nIndex/nCount,nEnd=-90+nRadialRotationAngle+360*(nIndex+1)/nCount;
   const nInner=96+(nGen-1)*nRing+2,nOuter=96+nGen*nRing-2;
   const nMid=(nStart+nEnd)*Math.PI/360,nTextRadius=(nInner+nOuter)/2;
   const nX=nCx+Math.cos(nMid)*nTextRadius,nY=nCy+Math.sin(nMid)*nTextRadius;
   const sName=oPerson?(String(oPerson.given_name||'')+' '+String(oPerson.surname||'')).trim():'';
   if(bNamedOnly&&!sName)continue;
   const nLimit=nGen>=5?10:nGen>=4?14:nGen>=3?20:26;
   const sShort=sName.length>nLimit?sName.slice(0,nLimit-1)+'…':sName;
   const sPath=radialSectorPath(nCx,nCy,nInner,nOuter,nStart,nEnd);
   const nFontSize=nGen>=5?11:13;
   // CZ: SVG textPath odkazuje jen na interně generované ID, nikoliv na uživatelská data.
   const sLabelId=`hc-ft-radial-arc-${nGen}-${nIndex}`;
   if(bArcLabels&&oPerson){
    const sArcPath=radialLabelArcPath(nCx,nCy,nTextRadius,nStart,nEnd);
    aLabelPaths.push(`<path id="${sLabelId}" d="${sArcPath}"/>`);
   }
   const sLabel=oPerson?(bArcLabels
    ?`<text class="hc-ft-radial-arc-label" font-size="${nFontSize}" dy="0.34em" text-anchor="middle"><textPath href="#${sLabelId}" startOffset="50%">${fnEsc(radialArcLabel(sName,nTextRadius,nEnd-nStart,nFontSize))}</textPath></text>`
    :`<text x="${nX.toFixed(2)}" y="${nY.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" font-size="${nFontSize}">${fnEsc(sShort)}</text>`):'';
   aMarkup.push(`<g class="hc-ft-radial-sector ${oPerson?'has-person':'is-unknown'}" ${bColored?`style="--hc-radial-fill:${fnColor(nGen)};--hc-radial-text:${radialTextColor(fnColor(nGen))}"`:''} ${oPerson?`data-radial-person="${nId}" tabindex="0" role="button" aria-label="${fnEsc(sName)}"`:''}>`+
    `<path d="${sPath}"/><title>${fnEsc(sName||fnTr('Unknown ancestor'))}</title>`+
    sLabel+'</g>');
  }
 }
 const oCenter=byId(nCenter),sCenterName=(String(oCenter?.given_name||'')+' '+String(oCenter?.surname||'')).trim();
 aMarkup.push(`<g class="hc-ft-radial-center" ${bColored?`style="--hc-radial-fill:${fnColor(0)};--hc-radial-text:${radialTextColor(fnColor(0))}"`:''} data-radial-person="${nCenter}" tabindex="0" role="button" aria-label="${fnEsc(sCenterName)}">`+
  `<circle cx="${nCx}" cy="${nCy}" r="91"/><text x="${nCx}" y="${nCy-8}" text-anchor="middle">${fnEsc(sCenterName.length>18?sCenterName.slice(0,17)+'…':sCenterName)}</text>`+
  `<text class="hc-ft-radial-years" x="${nCx}" y="${nCy+22}" text-anchor="middle">${fnEsc(years(oCenter))}</text></g>`);
 hCanvas.style.width=nSize+'px';hCanvas.style.height=nSize+'px';
 hCanvas.innerHTML=`<svg class="hc-ft-radial-svg" data-colors="${sColorMode}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${nSize} ${nSize}" width="${nSize}" height="${nSize}" aria-label="${fnEsc(fnTr('Circular ancestors'))}"><defs>${aLabelPaths.join('')}</defs>${aMarkup.join('')}</svg>`;
 if(bPersonScreen)renderRadialDetails(byId(nActivePersonId)||oCenter);
 fnValue('hc-familytree-tree-status').textContent=fnTr('Circular ancestors')+' · '+nRadialGenerations+' '+fnTr('Generations');
 fnValue('hc-familytree-toolbar-status').textContent=fnValue('hc-familytree-tree-status').textContent;
 fnValue('hc-familytree-toolbar-status').hidden=!bShowToolbarSummary;
 updateHistoryButtons();
}
/**
 * @brief Vyhledá sourozence podle alespoň jednoho shodného rodiče bez nového typu DB vazby.
 * @param {number} nPersonId ID osoby ve stávajícím rodokmenu.
 * @returns {Array<object>} Jedinečné osoby se společným rodičem.
 */
function siblingsOf(nPersonId){
 const aParentIds=new Set(oState.relationships.filter(/** @h05-inline
  * @brief Určí rodiče zvolené osoby.
  * @param {object} oRel Vazba rodič-dítě.
  * @returns {boolean} True pro jejího rodiče.
  */oRel=>oRel.type==='parent'&&Number(oRel.person2_id)===Number(nPersonId)).map(/** @h05-inline
  * @brief Převede vazbu na ID rodiče.
  * @param {object} oRel Vazba rodič-dítě.
  * @returns {number} Číselné ID rodiče.
  */oRel=>Number(oRel.person1_id)));
 const aIds=new Set();
 for(const oRel of oState.relationships){
  if(oRel.type==='parent'&&aParentIds.has(Number(oRel.person1_id))&&Number(oRel.person2_id)!==Number(nPersonId))aIds.add(Number(oRel.person2_id));
 }
 return [...aIds].map(/** @h05-inline
  * @brief Načte sourozence z dat rodokmenu.
  * @param {number} nId ID příbuzné osoby.
  * @returns {object|null} Osoba nebo null.
  */nId=>byId(nId)).filter(Boolean);
}
/**
 * @brief Ukáže čitelný detail středové osoby a její nejbližší příbuzné.
 * @param {object} oPerson Osoba vybraná ve vývodu předků.
 * @returns {void} Aktualizuje informační panel podle osobní volby pravá/levá.
 */
function renderRadialDetails(oPerson){
 const hPanel=fnValue('hc-familytree-radial-detail');
 if(!oPerson){hPanel.replaceChildren();return;}
 const nId=Number(oPerson.id),sName=(String(oPerson.given_name||'')+' '+String(oPerson.surname||'')).trim();
 const aParents=oState.relationships.filter(oRel=>oRel.type==='parent'&&Number(oRel.person2_id)===nId).map(oRel=>byId(Number(oRel.person1_id))).filter(Boolean);
 const aChildren=oState.relationships.filter(oRel=>oRel.type==='parent'&&Number(oRel.person1_id)===nId).map(oRel=>byId(Number(oRel.person2_id))).filter(Boolean);
 const aSiblings=siblingsOf(nId);
 const aPartners=oState.relationships.filter(oRel=>oRel.type==='partner'&&(Number(oRel.person1_id)===nId||Number(oRel.person2_id)===nId))
  .map(oRel=>byId(Number(oRel.person1_id)===nId?oRel.person2_id:oRel.person1_id)).filter(Boolean);
 /**
  * @brief Vytvoří přístupné odkazy na příbuzné bez provádění nebezpečného HTML.
  * @param {Array<object>} aPeople Příbuzní ze stejného přístupného rodokmenu.
  * @returns {string} Bezpečný HTML řetězec pro navigaci mezi osobami.
  */
 const fnNames=aPeople=>aPeople.length?aPeople.map(oRelative=>`<button type="button" class="hc-ft-relative-link" data-ft-relative="${Number(oRelative.id)}">${fnEsc((String(oRelative.given_name||'')+' '+String(oRelative.surname||'')).trim())}</button>`).join(', '):'–';
 const sPhoto=personPhotoSource(oPerson);
 hPanel.innerHTML=`<div class="hc-ft-person-profile"><div class="hc-ft-person-heading"><span class="hc-ft-person-eyebrow">${fnEsc(fnTr('Person details'))}</span><h3>${fnEsc(sName||fnTr('Unknown ancestor'))}</h3></div>`+
  (sPhoto?`<img class="hc-ft-radial-portrait" src="${fnEsc(sPhoto)}" alt="${fnEsc(sName)}">`:'')+
  `<dl>`+
  `<dt>${fnEsc(fnTr('Birth'))}</dt><dd>${fnEsc(oPerson.birth_date||'–')} ${fnEsc(oPerson.birth_place||'')}</dd>`+
  `<dt>${fnEsc(fnTr('Death'))}</dt><dd>${fnEsc(oPerson.death_date||'–')} ${fnEsc(oPerson.death_place||'')}</dd>`+
  `<dt>${fnEsc(fnTr('Parents'))}</dt><dd>${fnNames(aParents)}</dd>`+
  `<dt>${fnEsc(fnTr('Siblings'))}</dt><dd>${fnNames(aSiblings)}</dd>`+
  `<dt>${fnEsc(fnTr('Partners'))}</dt><dd>${fnNames(aPartners)}</dd>`+
  `<dt>${fnEsc(fnTr('Children'))}</dt><dd>${fnNames(aChildren)}</dd></dl>`+
  `<div class="hc-ft-person-actions"><button type="button" id="hc-familytree-radial-open-person">${fnEsc(fnTr('Open person details'))}</button>`+
  `<button type="button" id="hc-ft-open-classic">🌳 ${fnEsc(fnTr('Classic tree'))}</button>`+
  `<button type="button" id="hc-ft-open-circle">◎ ${fnEsc(fnTr('Circular ancestors'))}</button>`+
  `<button type="button" id="hc-ft-open-journal">📖 ${fnEsc(fnTr('Research journal'))}</button>`+
  `<button type="button" id="hc-ft-person-home">⌂ ${fnEsc(fnTr('Return to starting person'))}</button><button type="button" data-ft-guide-shortcut ${oTreePrefs.showGuideShortcuts===false?'hidden':''}>📖 ${fnEsc(fnTr('User guide'))}</button></div></div>`;
 fnValue('hc-familytree-radial-open-person').onclick=()=>personDetail(nId);
 fnValue('hc-ft-open-classic').onclick=()=>{void setRadialView(false)};
 fnValue('hc-ft-open-circle').onclick=()=>{void setRadialView(true,nId)};
 fnValue('hc-ft-open-journal').onclick=()=>{void openResearchJournal('archive',nId)};
 fnValue('hc-ft-person-home').onclick=homeTreeView;hPanel.querySelector('[data-ft-guide-shortcut]').onclick=openUserGuide;
 hPanel.querySelectorAll('[data-ft-relative]').forEach(/** @h05-inline
  * @brief Přejde z profilu na příbuzného v témže rodokmenu.
  * @param {HTMLElement} hButton Tlačítko přístupného příbuzného.
  * @returns {void} Změní pouze vybranou osobu.
  */hButton=>{hButton.onclick=()=>openPersonScreen(Number(hButton.dataset.ftRelative));});
}
/**
 * @brief Udrží viditelný aktivní režim strom/kruh i po opětovném sestavení Core toolbaru.
 * @returns {void} Synchronizuje přístupné aria-pressed a vzhled ikon v horní liště.
 */
function syncToolbarModeButtons(){
 for(const sMode of ['classic','radial']){
  const hToolbarButton=oRoot.querySelector(`[data-toolbar-action="view-${sMode}"]`);
  if(!hToolbarButton)continue;
  const bActive=(sMode==='radial')===bRadialView;
  hToolbarButton.setAttribute('aria-pressed',String(bActive));
  hToolbarButton.dataset.ftSelected=String(bActive);
  hToolbarButton.title=fnTr(sMode==='radial'?'Circular ancestors':'Classic tree');
  hToolbarButton.setAttribute('aria-label',hToolbarButton.title);
 }
}
/**
 * @brief Synchronizuje přepínač pohledů, filtr generací a pouze relevantní nástroje.
 * @returns {void} Aktualizuje ovládací prvky bez zápisu do databáze.
 */
function syncRadialControls(){
 oRoot.classList.toggle('hc-familytree-radial-mode',bRadialView);
 oRoot.classList.toggle('hc-familytree-radial-left',sRadialDetailSide==='left');
 oRoot.classList.toggle('hc-ft-ear-left',sRadialDetailSide==='left');
 oRoot.classList.toggle('hc-ft-person-screen',bPersonScreen);
 oRoot.classList.toggle('hc-ft-detail-collapsed',!bPersonScreen);
 syncToolbarModeButtons();
 fnValue('hc-familytree-radial-options').hidden=!bRadialView;
 fnValue('hc-familytree-radial-detail').hidden=!bPersonScreen;
 const hEar=fnValue('hc-familytree-navigator-ear');
 hEar.hidden=!oState||!bPersonScreen;
 hEar.textContent=bRadialView?'◎':'🌳';
 hEar.title=fnTr(bPersonScreen?'Open family navigation':'Show selected person');
 hEar.setAttribute('aria-label',hEar.title);
 hEar.setAttribute('aria-expanded',String(bPersonScreen));
 fnValue('hc-familytree-radial-detail').setAttribute('aria-label',fnTr('Person details'));
 fnValue('hc-familytree-radial-generations').value=String(nRadialGenerations);
 fnValue('hc-familytree-radial-generations').setAttribute('aria-label',fnTr('Generations'));
 syncRadialRotationControls();
 fnValue('hc-familytree-reflow').hidden=bRadialView||!oState?.canEdit;
 fnValue('hc-familytree-select').hidden=bRadialView;
}
/**
 * @brief Vrátí u aktuálního stromu výchozí osobu; nikdy nezvolí osobu z jiného stromu.
 * @returns {number} ID přednastavené osoby, nebo potomka z nejnižší generace vybrané větve.
 */
function radialStartingPersonId(){
 if(!oState||!Array.isArray(oState.people)||!oState.people.length)return 0;
 // CZ: Výslovná volba uživatele má vždy přednost před automatickým výběrem.
 const nSavedId=Number(oTreePrefs.radialStartPeople?.[String(nCurrent)])||0;
 if(nSavedId&&byId(nSavedId))return nSavedId;
 const nRootId=Number(oState.tree.root_person_id)||0;
 const nAnchor=byId(nRootId)?nRootId:Number(oState.people[0]?.id)||0;
 if(!nAnchor)return 0;
 // CZ: Klasický strom může mít jako kořen osobu uprostřed rodové větve.
 // Pro střed kruhu automaticky vybereme nejnižší generaci jejích potomků.
 // Identifikátor osoby neurčuje stáří ani její genealogickou generaci.
 const oChildren=new Map(oState.people.map(oPerson=>[Number(oPerson.id),[]]));
 for(const oRelation of oState.relationships||[]){
  if(oRelation.type!=='parent')continue;
  const nParent=Number(oRelation.person1_id),nChild=Number(oRelation.person2_id);
  if(nParent!==nChild&&oChildren.has(nParent)&&oChildren.has(nChild))oChildren.get(nParent).push(nChild);
 }
 const oVisited=new Set([nAnchor]),aQueue=[{nId:nAnchor,nDepth:0}];
 let nSelected=nAnchor,nMaxDepth=0,nNewestYear=-Infinity;
 for(let nIndex=0;nIndex<aQueue.length;nIndex++){
  const {nId,nDepth}=aQueue[nIndex],oPerson=byId(nId);
  const sDate=String(oPerson?.birth_date||'');
  const nYear=/^[0-9]{4}/.test(sDate)?Number(sDate.slice(0,4)):-Infinity;
  if(nDepth>nMaxDepth||(nDepth===nMaxDepth&&nYear>nNewestYear)){
   nSelected=nId;nMaxDepth=nDepth;nNewestYear=nYear;
  }
  for(const nChild of oChildren.get(nId)||[]){
   if(oVisited.has(nChild))continue;
   oVisited.add(nChild);aQueue.push({nId:nChild,nDepth:nDepth+1});
  }
 }
 return nSelected;
}
/**
 * @brief Vrátí kruhový pohled na výchozí osobu v generaci nula a obnoví výřez.
 * @returns {void} Nový střed bez změny dat a uložených preferencí.
 */
function radialGoHome(){homeTreeView();}
/**
 * @brief Domeček obnoví výchozí osobu a výřez, aniž změní právě aktivní strom/kruh.
 * @returns {void} Návrat na generaci nula v aktuálním navigačním režimu.
 */
function homeTreeView(){
 if(!oState)return;
 nActivePersonId=radialStartingPersonId();
 nRadialCenterId=nActivePersonId;
 bPersonExplicitlySelected=false;
 // CZ: Domeček nikdy nemění aktivní pracovní režim; volba z nastavení platí jen při startu.
 bPersonScreen=false;
 render();requestAnimationFrame(fitTree);
}
/**
 * @brief Zavře profil do právě zvoleného navigačního režimu bez ztráty výběru.
 * @returns {void} Strom/kruh i aktuální osoba zůstávají beze změny.
 */
function returnToCurrentNavigation(){
 if(!oState)return;
 // CZ: ESC a ouško nejsou přepínače režimu; jen vracejí z profilu do navigace.
 if(bRadialView)nRadialCenterId=bPersonExplicitlySelected&&byId(nActivePersonId)?nActivePersonId:radialStartingPersonId();
 bPersonScreen=false;
 render();requestAnimationFrame(fitTree);
}
/**
 * @brief Zobrazí profil existující osoby, schová navigační strom nebo kruh.
 * @param {number} nPersonId Identifikátor osoby v právě přístupném rodokmenu.
 * @returns {void} Přístupný profil bez změny genealogických údajů.
 */
function openPersonScreen(nPersonId){
 if(!oState||!byId(nPersonId))return;
 nActivePersonId=nPersonId;
 bPersonExplicitlySelected=true;
 if(bRadialView)nRadialCenterId=nPersonId;
 bPersonScreen=true;
 syncRadialControls();renderRadialDetails(byId(nPersonId));
 fnValue('hc-familytree-radial-detail').scrollTop=0;
}
/**
 * @brief Otevře navigační plochu posledně zvoleného stromu nebo kruhu.
 * @returns {void} Profil se skryje; navigace zůstává bez změny výchozí preference.
 */
function openNavigatorScreen(){
 if(!oState)return;
 bPersonScreen=false;
 render();requestAnimationFrame(fitTree);
}
/**
 * @brief Přepne ouško mezi výběrem osoby a jejím přehledem.
 * @returns {void} Zachová naposledy vybraného člověka a střed kruhu.
 */
function toggleNavigatorEar(){
 if(bPersonScreen)returnToCurrentNavigation();
}
/**
 * @brief Přepne režim pouze pro aktuální práci, nikoliv uložený výchozí režim.
 * @param {boolean} bEnabled Požadavek na kruhové zobrazení.
 * @param {?number} nRequestedCenter Vlastní střed při otevření kruhu z detailu osoby.
 * @returns {Promise<void>} Nově vykreslený pohled.
 */
async function setRadialView(bEnabled,nRequestedCenter=null){
 if(!oState)return;
 bRadialView=!!bEnabled;
 bPersonScreen=false;
 // CZ: Pouze první otevření používá výchozího potomka. Po výběru osoby
 // musí kruh zobrazit její předky, nikoli se vracet na generaci nula.
 if(bRadialView){
  const nExplicit=nRequestedCenter!==null&&byId(nRequestedCenter)?Number(nRequestedCenter):0;
  if(nExplicit){nActivePersonId=nExplicit;bPersonExplicitlySelected=true;}
  nRadialCenterId=(bPersonExplicitlySelected&&byId(nActivePersonId)?nActivePersonId:radialStartingPersonId());
 }
 render();requestAnimationFrame(fitTree);
}
/**
 * @brief Uloží osobní počet generací (2–6) a ihned obnoví kruhový pohled.
 * @param {number} nCount Počet předkovských generací.
 * @returns {Promise<void>} Změněný rozsah vývodu a uložená preference.
 */
async function setRadialGenerations(nCount){
 const nPrevious=nRadialGenerations;
 nRadialGenerations=Math.max(2,Math.min(6,Math.round(nCount)||4));
 try{oTreePrefs=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({radialGenerations:nRadialGenerations})});}
 catch(oError){nRadialGenerations=nPrevious;fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}
 render();requestAnimationFrame(fitTree);
}
/**
 * @brief Uloží osobní režim výsečí nebo barev bezpečně přes validované serverové API.
 * @param {object} oPatch Částečné uživatelské nastavení kruhu.
 * @returns {Promise<void>} Serverem potvrzené preference a aktualizovaný vývod.
 */
async function setRadialAppearance(oPatch){
 const oUpdated=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify(oPatch)});
 oTreePrefs=oUpdated;
 if(bRadialView&&oState)render();
}
/**
 * @brief Trvale nastaví stranu panelu, v dotykovém režimu zůstává výsuvný.
 * @param {string} sSide Požadovaná strana left nebo right.
 * @returns {Promise<void>} Uložené nastavení a překreslený pohled.
 */
async function setRadialDetailSide(sSide){
 const sPrevious=sRadialDetailSide;
 sRadialDetailSide=sSide==='left'?'left':'right';
 try{oTreePrefs=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({radialDetailSide:sRadialDetailSide})});}
 catch(oError){sRadialDetailSide=sPrevious;fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}
 render();requestAnimationFrame(fitTree);
}
/**
 * @brief Uloží výchozí osobu jen pro právě otevřený rodokmen s ověřením na serveru.
 * @param {number} nPersonId ID osoby, nebo nula pro výchozí kořen stromu.
 * @returns {Promise<void>} Osobní preference a obnovení výchozího středu.
 */
async function setRadialStartingPerson(nPersonId){
 const nTreeId=Number(nCurrent);
 if(!nTreeId||nPersonId>0&&!byId(nPersonId))return;
 oTreePrefs=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({radialStartTreeId:nTreeId,radialStartPersonId:nPersonId})});
 nRadialCenterId=radialStartingPersonId();
 if(bRadialView){render();requestAnimationFrame(fitTree);}
}
/**
 * @brief Uloží režim zvolený pro příští otevření aplikace, nemění aktuální náhled.
 * @param {string} sMode Uložený režim classic nebo radial.
 * @returns {Promise<void>} Potvrzené osobní preference.
 */
async function setRadialDefaultMode(sMode){
 oTreePrefs=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({viewMode:sMode})});
}
/**
 * @brief Uloží samostatnou výchozí pracovní plochu pro příští otevření aplikace.
 * @param {string} sScreen navigator (strom/kruh) nebo person (profil).
 * @returns {Promise<void>} Preference potvrzená serverem Nextcloud.
 */
async function setStartupScreen(sScreen){
 oTreePrefs=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({startupScreen:sScreen})});
 sStartupScreen=oTreePrefs.startupScreen==='person'?'person':'navigator';
}

// === konec kruhového vývodu ===
// === konec kruhového vývodu ===
/**
 * @brief Vykreslí dílčí část aplikace v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function render(){if(!oState)return;
 syncViewControls();
 fnValue('hc-familytree-title').textContent=oState.tree.name;
 fnValue('hc-familytree-subtitle').textContent=oState.tree.description||`${oState.people.length} ${fnTr("people")}`;
 oToolbarController?.update(fnToolbarActions());fnValue('hc-familytree-empty').hidden=true;fnValue('hc-familytree-stage').hidden=false;
 fnValue('hc-familytree-reflow').hidden=!oState.canEdit;
 syncRadialControls();
 if(bPersonScreen)renderRadialDetails(byId(nActivePersonId)||byId(radialStartingPersonId()));
 if(bRadialView){renderRadialTree();oRoot.classList.add('has-active-tree');return;}
 const bCanvas4=fnValue('hc-familytree-canvas'),oQ=fnValue('hc-familytree-search').value.trim().toLocaleLowerCase();
 let oLayout=graphLayout(oState.people,oState.relationships,oState.tree.root_person_id,fnValue('hc-familytree-canvas-wrap').clientWidth);
 if(alignNearbyRows(oState.people,oState.relationships,oLayout.nodes))oLayout=graphLayout(oState.people,oState.relationships,oState.tree.root_person_id,fnValue('hc-familytree-canvas-wrap').clientWidth);
 bCanvas4.style.width=Math.ceil(oLayout.width)+'px';bCanvas4.style.height=Math.ceil(oLayout.height)+'px';
 bCanvas4.classList.toggle('hide-evidence-badges',!bShowEvidenceBadges);
 const aGenerationYs=[...new Set(oLayout.labels.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {string} sLabel4 Hodnota sLabel4 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sLabel4=>sLabel4.generation).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sLabel5 Hodnota sLabel5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sLabel5=>Math.round(sLabel5.y+8)))];
 bCanvas4.innerHTML=aGenerationYs.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nY2 Hodnota nY2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nY2=>`<div class="hc-familytree-generation-line" style="top:${nY2}px" aria-hidden="true"></div>`).join('')+
  fnLoc("<svg class=\"hc-familytree-connections\" role=\"group\" aria-label=\"Family relationships\"></svg>")+
  oLayout.labels.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sLabel6 Hodnota sLabel6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sLabel6=>fnHtml`<div class="hc-familytree-graph-label" style="left:${Math.round(sLabel6.x)}px;top:${Math.round(sLabel6.y)}px">${fnEsc(sLabel6.text)}</div>`).join('')+
  oLayout.nodes.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {HTMLElement} hNode4 Hodnota hNode4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
hNode4=>card(hNode4.person,hNode4.x,hNode4.y)).join('')+'<div class="hc-familytree-snap-guide" hidden aria-hidden="true"></div>';
 spaceRenderedCards(bCanvas4);
 if(oQ)bCanvas4.querySelectorAll('[data-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hEl4 Hodnota hEl4 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hEl4=>{const oP24=byId(+hEl4.dataset.person);hEl4.classList.toggle('dimmed',!(oP24.given_name+' '+oP24.surname).toLocaleLowerCase().includes(oQ))});
 const oImported2=researchRows('persons').length,oVariantCount=researchRows('relationships').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR7 Hodnota oR7 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR7=>!oR7.native_id).length,oImports=researchRows('package').length;
 fnValue('hc-familytree-tree-status').textContent=`${oState.people.length} ${fnTr("people")} · ${oState.relationships.length} ${fnTr("displayed relationships")} · ${oLayout.branches} ${fnTr("branches")
    }`+(oImports?` · ${oImports} ${fnTr("imported sets")}`:'')+(oVariantCount?` · ${oVariantCount} ${fnTr("research relationship variants")}`:'')+(oImported2&&!oState.relationships.length?` · ${
    fnTr("The import has no displayed links; check FAM families and research records.")}`:'');
  fnValue('hc-familytree-toolbar-status').textContent=fnValue('hc-familytree-tree-status').textContent;
  fnValue('hc-familytree-toolbar-status').hidden=!bShowToolbarSummary;
  oRoot.classList.add('has-active-tree');
  updateSelectionUI();updateHistoryButtons();observeConnectionCards();scheduleConnections();requestAnimationFrame(restoreLegendPosition);
}
//*****************************************************************************
/**
 * @brief Spustí rodokmen action v uživatelském rozhraní FamilyTree.
 * @param {number} nTreeId4 Vstupní hodnota treeId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {string} sAction Vstupní hodnota action; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function runTreeAction(nTreeId4,sAction){if(nTreeId4&&nTreeId4!==nCurrent)await selectTree(nTreeId4);if(sAction==='edit')return treeEdit();if(sAction==='share')return shares();if(sAction==='transfer')return transferTreeOwnership();
    if(sAction==='import')return showImportChoice();if(sAction==='export')return showExportChoice('current');if(sAction==='print')return openPrintReports();if(sAction==='research')return openResearchJournal('archive');
    if(sAction==='journal')return openResearchJournal();if(sAction==='statistics')return openResearchJournal('statistics');if(sAction==='delete')return deleteTree();if(sAction==='reflow')return reflowTree()}
//*****************************************************************************
/**
 * @brief Zavře rodokmen action nabídku v uživatelském rozhraní FamilyTree.
 * @param {boolean} bRestoreFocus Vstupní hodnota restoreFocus; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function closeTreeActionMenu(bRestoreFocus=false){
 const oMenu=fnValue('hc-familytree-tree-menu'),nTreeId5=Number(oMenu.dataset.treeId)||0;
 oMenu.hidden=true;oMenu.replaceChildren();delete oMenu.dataset.treeId;
 oRoot.querySelectorAll('[data-tree-menu-toggle]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oBtn Hodnota oBtn předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oBtn=>oBtn.setAttribute('aria-expanded','false'));
 if(bRestoreFocus&&nTreeId5)oRoot.querySelector(`[data-tree-menu-toggle="${nTreeId5}"]`)?.focus();
}
//*****************************************************************************
/**
 * @brief Přepne rodokmen action nabídku v uživatelském rozhraní FamilyTree.
 * @param {number} nTreeId6 Vstupní hodnota treeId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {object} oAnchor2 Vstupní hodnota anchor; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function toggleTreeActionMenu(nTreeId6,oAnchor2){
 const oMenu2=fnValue('hc-familytree-tree-menu');
 if(!oMenu2.hidden&&Number(oMenu2.dataset.treeId)===nTreeId6){closeTreeActionMenu();return}
 const oTree3=aTrees.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {unknown} oItem3 Hodnota oItem3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oItem3=>Number(oItem3.id)===nTreeId6);
 if(!oTree3){closeTreeActionMenu();return}
 fnValue('hc-familytree-sidebar-menu').hidden=true;
 closeTreeActionMenu();
 oMenu2.dataset.treeId=String(nTreeId6);oMenu2.innerHTML=treeActionMenu(oTree3);oMenu2.hidden=false;
 oAnchor2.setAttribute('aria-expanded','true');positionPopover(oMenu2,oAnchor2,278);
}
// CZ: Výběr stromu zůstává na kliknutí, dvojklik na jeho názvu otevírá deník.
// Krátké odložení kliknutí zabrání překreslení položky před událostí dblclick.
let oPendingTreeClick=null;
/**
 * @brief Zjistí podmínku cancel pending tree click používanou při zpracování rodokmenu.
 * @returns {boolean} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnCancelPendingTreeClick=()=>{if(oPendingTreeClick!==null){clearTimeout(oPendingTreeClick);oPendingTreeClick=null}};
fnValue('hc-familytree-tree-list').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE2 Hodnota oE2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oE2=>{
 if(oE2.target.closest('[data-tree-drag-id]')){oE2.preventDefault();return}
 const hToggle=oE2.target.closest('[data-tree-menu-toggle]');
 if(hToggle){fnCancelPendingTreeClick();oE2.preventDefault();oE2.stopPropagation();toggleTreeActionMenu(Number(hToggle.dataset.treeMenuToggle),hToggle);return}
 const hButton=oE2.target.closest('[data-tree]');
 if(!hButton)return;
 closeTreeActionMenu();
 const nTreeId7=Number(hButton.dataset.tree);
 fnCancelPendingTreeClick();
 // CZ: Klávesnice (Enter/mezerník) nemá mouse click count, výběr je okamžitý.
 if(oE2.detail===0){if(nTreeId7!==nCurrent)void selectTree(nTreeId7).catch(/** @h05-inline
 * @brief Ošetří chybu asynchronní operace.
 * @param {unknown} oError3 Hodnota oError3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oError3=>fnToast(oError3.message,'error'));return}
 if(nTreeId7===nCurrent)return;
 oPendingTreeClick=setTimeout(/** @h05-inline
 * @brief Provede odloženou akci po uplynutí požadovaného intervalu.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{
  oPendingTreeClick=null;
  void selectTree(nTreeId7).catch(/** @h05-inline
 * @brief Ošetří chybu asynchronní operace.
 * @param {unknown} oError4 Hodnota oError4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oError4=>fnToast(oError4.message,'error'));
 },350);
};
fnValue('hc-familytree-tree-list').addEventListener('dblclick',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE3 Hodnota oE3 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
async oE3=>{
 const hButton2=oE3.target.closest('[data-tree]');
 if(!hButton2)return;
 oE3.preventDefault();fnCancelPendingTreeClick();closeTreeActionMenu();
 const nTreeId8=Number(hButton2.dataset.tree);
 try{
  if(nTreeId8!==nCurrent)await selectTree(nTreeId8);
  await openResearchJournal('archive');
 }catch(oError5){fnToast(oError5.message,'error')}
});
fnValue('hc-familytree-tree-menu').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE4 Hodnota oE4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE4=>{
 const sAction2=oE4.target.closest('[data-tree-tool]')?.dataset.treeTool,nTreeId9=Number(fnValue('hc-familytree-tree-menu').dataset.treeId);
 if(!sAction2||!nTreeId9)return;
 closeTreeActionMenu();
 try{await runTreeAction(nTreeId9,sAction2)}catch(oError6){fnToast(oError6.message,'error')}
};
fnValue('hc-familytree-tree-list').addEventListener('scroll',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>closeTreeActionMenu(),{passive:true});
fnValue('hc-familytree-search').oninput=render;
fnValue('hc-familytree-new-tree').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{openModal(fnTr("New family tree"),
    fnHtml`<form id="hc-familytree-tree-form" class="hc-familytree-form"><label>Name<input name="name" required autofocus></label><label>Description\
<textarea name="description"></textarea></label><div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button class="primary">Create</button></div></form>`);
    fnValue('hc-familytree-tree-form').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE5 Hodnota oE5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE5=>{oE5.preventDefault();const oForm=oE5.target,hButton3=oForm.querySelector('button.primary'),oOriginal2=hButton3.textContent;hButton3.disabled=true;
    hButton3.textContent=fnTr("Saving…");try{const oT2=await fnApi('/api/trees',{method:'POST',body:JSON.stringify(fnFormData(oForm))});closeModal();await selectTree(+oT2.id)}catch(oError7){
    fnToast(fnTr("Could not create family tree: ")+oError7.message,'error');hButton3.disabled=false;hButton3.textContent=oOriginal2}}};
//*****************************************************************************
/**
 * @brief Zpracuje formulář v uživatelském rozhraní FamilyTree.
 * @param {unknown} oP25 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
//*****************************************************************************
/**
 * @brief Sestaví adresu portrétu uloženého v chráněném úložišti vlastníka rodokmenu.
 * @param {object} oPerson Databázový záznam osoby.
 * @returns {string} URL obrázku nebo prázdný řetězec.
 */
function personPhotoSource(oPerson){
 const sValue=String(oPerson?.photo_url||'');
 const aPhotos=photoDocumentsFor(oPerson?.id);
 // CZ: Zobrazovat konkrétní bezpečně evidovaný soubor. Odkaz photo_url může být
 // po dřívějším uložení formuláře prázdný nebo zastaralý, fotografie však zůstává
 // připojena v galerii. První dostupná fotografie v takovém případě tvoří fallback.
 const oSelected=aPhotos.find(oDoc=>String(oDoc.source||'')===sValue);
 const oPhoto=oSelected||aPhotos[0];
 if(sValue.startsWith('Rodokmen/')||!sValue){
  if(!oPhoto)return '';
  const sUrl=OC.generateUrl('/apps/'+sAPP+'/api/people/'+Number(oPerson.id)+'/photos/'+Number(oPhoto.id)+'/portrait');
  return sUrl+'?v='+encodeURIComponent(oPhoto.updated_at||'0');
 }
 // CZ: Externí fotografie se chová jako dříve; nedochází k žádnému stahování cizí URL.
 return safeSourceUrl(sValue);
}
//*****************************************************************************
/**
 * @brief Rozpozná spravovaný soukromý obrázek, nikoli historický dokument typu person_photo.
 * @param {object} oDoc Metadatový záznam dokumentu.
 * @returns {boolean} True, pokud jde o fotografii uloženou galerií.
 */
function isManagedPersonPhoto(oDoc){
 return oDoc?.document_type==='person_photo'
  && String(oDoc.source||'').startsWith('Rodokmen/')
  && String(oDoc.file_path||'').startsWith('Rodokmen/');
}
//*****************************************************************************
/**
 * @brief Vybere pouze fotografie galerie svázané s aktuální osobou.
 * @param {number} nPersonId Identifikátor osoby.
 * @returns {Array<object>} Seznam dokumentů s fotografiemi.
 */
function photoDocumentsFor(nPersonId){
 return (oState?.documents||[]).filter(/** @h05-inline
  * @brief Zkontroluje příslušnost fotografie ke konkrétní osobě.
  * @param {object} oDoc Záznam dokumentu.
  * @returns {boolean} True jen pro fotografii dané osoby.
  */oDoc=>isManagedPersonPhoto(oDoc)&&Number(oDoc.person_id)===Number(nPersonId));
}
//*****************************************************************************
/**
 * @brief Sestaví seznam fotografií, odkazy na jejich originály a akce galerie.
 * @param {object} oPerson Databázový záznam osoby.
 * @returns {string} Bezpečně sestavený HTML obsah galerie.
 */
function personPhotoGalleryHtml(oPerson){
 const aPhotos=photoDocumentsFor(oPerson.id);
 return aPhotos.length?aPhotos.map(/** @h05-inline
  * @brief Vykreslí jednu fotografii galerie včetně volby hlavního portrétu.
  * @param {object} oDoc Metadata fotografie.
  * @returns {string} HTML fotografie.
  */oDoc=>{
   const nPhotoId=Number(oDoc.id);
   const sUrl=OC.generateUrl('/apps/'+sAPP+'/api/people/'+Number(oPerson.id)+'/photos/'+nPhotoId+'/portrait')+'?v='+encodeURIComponent(oDoc.updated_at||0);
   const sOriginal=OC.generateUrl('/apps/'+sAPP+'/api/people/'+Number(oPerson.id)+'/photos/'+nPhotoId+'/original');
   const bMain=String(oPerson.photo_url||'')===String(oDoc.source||'');
   return fnHtml`<article class="hc-ft-photo-tile"><img loading="lazy" alt="${fnEsc(oDoc.title)}" src="${fnEsc(sUrl)}"><small>${fnEsc(oDoc.title)}</small><div class="hc-ft-photo-actions"><button type="button" data-ft-photo-primary="${nPhotoId}" ${bMain?'disabled':''}>${fnTr(bMain?'Main portrait':'Set as main')}</button><button type="button" data-ft-photo-edit="${nPhotoId}">${fnTr('Crop / rotate')}</button><a href="${fnEsc(sOriginal)}" target="_blank" rel="noopener" title="${fnTr('Open original')}">${fnTr('Original')}</a><button type="button" class="danger" data-ft-photo-delete="${nPhotoId}">${fnTr('Remove')}</button></div></article>`;
  }).join(''):fnHtml`<p class="hc-ft-photo-hint">${fnTr('No local photos yet.')}</p>`;
}
//*****************************************************************************
/**
 * @brief Nabídne ve čtecím detailu osoby všechny uložené fotografie bez editačních akcí.
 * @param {object} oPerson Osoba v rodokmenu.
 * @returns {string} Zobrazení fotogalerie pro oprávněného čtenáře.
 */
function personPhotoReadOnlyHtml(oPerson){
 const aPhotos=photoDocumentsFor(oPerson.id);if(!aPhotos.length)return '';
 return fnHtml`<section class="hc-ft-photo-panel"><h3>${fnTr('Photos of this person')}</h3><div class="hc-ft-photo-gallery">${aPhotos.map(/** @h05-inline
  * @brief Převede fotografii na bezpečný náhled s odkazem k originálu.
  * @param {object} oDoc Metadatový záznam fotografie.
  * @returns {string} HTML náhled fotografie.
  */oDoc=>{
   const nPhoto=Number(oDoc.id),sBase=OC.generateUrl('/apps/'+sAPP+'/api/people/'+Number(oPerson.id)+'/photos/'+nPhoto+'/');
   return fnHtml`<article class="hc-ft-photo-tile"><a href="${fnEsc(sBase+'original')}" target="_blank" rel="noopener"><img loading="lazy" alt="${fnEsc(oDoc.title)}" src="${fnEsc(sBase+'portrait?v='+encodeURIComponent(oDoc.updated_at||0))}"></a><small>${fnEsc(oDoc.title)}${String(oDoc.source)===String(oPerson.photo_url)?' · '+fnTr('Main portrait'):''}</small></article>`;
  }).join('')}</div></section>`;
}
//*****************************************************************************
/**
 * @brief Sestaví editor fotografie, který uchovává originál odděleně od výřezu.
 * @param {object} oPerson Záznam editované osoby.
 * @returns {string} HTML panelu fotografie.
 */
function personPhotoPanelHtml(oPerson){
 if(!oPerson.id)return fnHtml`<p class="hc-ft-photo-hint">${fnTr('Save the person first to add local photos.')}</p>`;
 return fnHtml`<section id="hc-ft-photo-panel" class="hc-ft-photo-panel"><h3>${fnTr('Photos of this person')}</h3><p class="hc-ft-photo-hint">${fnTr('Photos are stored privately in Nextcloud and included in the full FamilyTree ZIP backup.')}</p><div id="hc-ft-photo-gallery" class="hc-ft-photo-gallery">${personPhotoGalleryHtml(oPerson)}</div><label class="hc-ft-photo-upload-label">${fnTr('Choose photo (JPG, PNG, WebP)')}<input id="hc-ft-photo-file" type="file" accept="image/jpeg,image/png,image/webp"></label><div id="hc-ft-photo-editor" class="hc-ft-photo-editor" hidden><canvas id="hc-ft-photo-canvas" width="600" height="600" aria-label="${fnTr('Portrait crop preview')}"></canvas><div class="hc-ft-photo-tools"><label>${fnTr('Zoom')}<input id="hc-ft-photo-zoom" type="range" min="100" max="300" step="5" value="100"></label><button type="button" data-ft-photo-rotate="-90">↶ ${fnTr('Rotate left')}</button><button type="button" data-ft-photo-rotate="90">↷ ${fnTr('Rotate right')}</button></div><label class="hc-familytree-check"><input type="checkbox" id="hc-ft-photo-main" checked> ${fnTr('Use as main portrait')}</label><p class="hc-ft-photo-hint">${fnTr('Move the photo by dragging; adjust zoom and rotation. Original remains unchanged.')}</p><div class="hc-ft-photo-tools"><button type="button" id="hc-ft-photo-cancel">${fnTr('Cancel')}</button><button type="button" class="primary" id="hc-ft-photo-save">${fnTr('Save photo')}</button></div></div></section>`;
}
//*****************************************************************************
/**
 * @brief Připojí editor výřezu, nahrávání a akce galerie k formuláři osoby.
 * @param {object} oPerson Údaje právě editované osoby.
 * @returns {Function} Funkce úklidu prostředků náhledu.
 */
function bindPersonPhotos(oPerson){
 const hPanel=fnValue('hc-ft-photo-panel');
 if(!hPanel)return ()=>{};
 const hFile=fnValue('hc-ft-photo-file'),hEditor=fnValue('hc-ft-photo-editor'),hCanvas=fnValue('hc-ft-photo-canvas');
 const oCtx=hCanvas.getContext('2d'),hZoom=fnValue('hc-ft-photo-zoom');
 let oPhotoFile=null,oPhotoImage=null,nEditId=0,nAngle=0,nZoom=1,nShiftX=0,nShiftY=0,oDrag=null,sObjectUrl='';
 const nCanvas=600;
 /**
  * @brief Překreslí čtvercový náhled s korekcí rotace a omezením posunu.
  * @returns {void}
  */
 function drawPhotoCrop(){
  if(!oCtx||!oPhotoImage)return;
  const bRotate=Math.abs(nAngle)%180===90;
  const nW=bRotate?oPhotoImage.height:oPhotoImage.width,nH=bRotate?oPhotoImage.width:oPhotoImage.height;
  const nScale=Math.max(nCanvas/nW,nCanvas/nH)*nZoom;
  const nMaxX=Math.max(0,(nW*nScale-nCanvas)/2),nMaxY=Math.max(0,(nH*nScale-nCanvas)/2);
  nShiftX=Math.max(-nMaxX,Math.min(nMaxX,nShiftX));
  nShiftY=Math.max(-nMaxY,Math.min(nMaxY,nShiftY));
  oCtx.clearRect(0,0,nCanvas,nCanvas);
  oCtx.save();oCtx.translate(nCanvas/2+nShiftX,nCanvas/2+nShiftY);oCtx.rotate(nAngle*Math.PI/180);
  oCtx.drawImage(oPhotoImage,-oPhotoImage.width*nScale/2,-oPhotoImage.height*nScale/2,oPhotoImage.width*nScale,oPhotoImage.height*nScale);
  oCtx.restore();
 }
 /**
  * @brief Načte nahraný nebo existující originál do editoru bez ztráty kvality.
  * @param {File} oFile Původní obrazový soubor.
  * @param {number} nExistingId Volitelné ID upravované fotografie.
  * @returns {Promise<void>} Dokončení načtení.
  */
 async function openPhotoEditor(oFile,nExistingId=0){
  if(!['image/jpeg','image/png','image/webp'].includes(oFile.type)||oFile.size>12*1024*1024){throw new Error(fnTr('Unsupported image or file exceeds 12 MiB.'))}
  if(sObjectUrl)URL.revokeObjectURL(sObjectUrl);
  sObjectUrl=URL.createObjectURL(oFile);
  const oImage=new Image();
  await new Promise((fnResolve,fnReject)=>{oImage.onload=fnResolve;oImage.onerror=()=>fnReject(new Error(fnTr('Cannot open the image.')));oImage.src=sObjectUrl});
  if(oImage.width*oImage.height>36000000)throw new Error(fnTr('Image dimensions are too large.'));
  oPhotoFile=oFile;oPhotoImage=oImage;nEditId=nExistingId;nAngle=0;nZoom=1;nShiftX=0;nShiftY=0;hZoom.value='100';
  fnValue('hc-ft-photo-main').closest('label').hidden=!!nExistingId;
  fnValue('hc-ft-photo-save').textContent=fnTr(nExistingId?'Save crop':'Save photo');
  hEditor.hidden=false;drawPhotoCrop();
 }
 /**
  * @brief Načte nový stav osoby a galerie po úspěšné úpravě fotografie.
  * @returns {Promise<void>} Dokončení aktualizace rozhraní.
  */
 async function refreshPhotoGallery(){
  oState=await fnApi('/api/trees/'+nCurrent);
  const oFresh=(oState.people||[]).find(/** @h05-inline
   * @brief Vyhledá editovanou osobu podle stabilního SQL záznamu.
   * @param {object} oCandidate Aktuální databázová osoba.
   * @returns {boolean} True pro shodné ID.
   */oCandidate=>Number(oCandidate.id)===Number(oPerson.id));
  if(oFresh){oPerson.photo_url=oFresh.photo_url;oPerson.updated_at=oFresh.updated_at;}
  fnValue('hc-ft-photo-gallery').innerHTML=personPhotoGalleryHtml(oPerson);
  const hForm=fnValue('hc-familytree-person-form');
  if(hForm?.elements?.photo_url){hForm.elements.photo_url.value=oPerson.photo_url||'';hForm.elements.photo_url.readOnly=String(oPerson.photo_url||'').startsWith('Rodokmen/');}
  const hPreview=hForm?.querySelector('.hc-familytree-photo-preview');
  if(hPreview)hPreview.innerHTML=personPhotoSource(oPerson)?fnHtml`<img src="${fnEsc(personPhotoSource(oPerson))}" alt="">`:'👤';
  render();
 }
 hFile.addEventListener('change',async()=>{if(!hFile.files?.length)return;try{await openPhotoEditor(hFile.files[0])}catch(oError){fnToast(oError.message,'error')}hFile.value=''});
 hZoom.addEventListener('input',()=>{nZoom=Number(hZoom.value)/100;drawPhotoCrop()});
 hCanvas.addEventListener('pointerdown',oEvent=>{if(!oPhotoImage)return;oDrag={x:oEvent.clientX,y:oEvent.clientY,shiftX:nShiftX,shiftY:nShiftY};hCanvas.setPointerCapture(oEvent.pointerId)});
 hCanvas.addEventListener('pointermove',oEvent=>{if(!oDrag)return;const oRect=hCanvas.getBoundingClientRect();nShiftX=oDrag.shiftX+(oEvent.clientX-oDrag.x)*nCanvas/oRect.width;nShiftY=oDrag.shiftY+(oEvent.clientY-oDrag.y)*nCanvas/oRect.height;drawPhotoCrop()});
 hCanvas.addEventListener('pointerup',()=>oDrag=null);hCanvas.addEventListener('pointercancel',()=>oDrag=null);
 hPanel.addEventListener('click',async oEvent=>{
  const hButton=oEvent.target.closest('button');if(!hButton)return;
  if(hButton.dataset.ftPhotoRotate){nAngle=(nAngle+Number(hButton.dataset.ftPhotoRotate)+360)%360;nShiftX=0;nShiftY=0;drawPhotoCrop();return;}
  if(hButton.id==='hc-ft-photo-cancel'){hEditor.hidden=true;oPhotoImage=null;nEditId=0;return;}
  if(hButton.id==='hc-ft-photo-save'){
   if(!oPhotoFile||!oPhotoImage||!oCtx)return;
   hButton.disabled=true;
   try{
    const oBlob=await new Promise(fnResolve=>hCanvas.toBlob(fnResolve,'image/jpeg',0.90));
    if(!oBlob)throw new Error(fnTr('Cannot create portrait preview.'));
    const oFormData=new FormData();oFormData.append('portrait',oBlob,'portrait.jpg');
    if(nEditId){await fnApi('/api/people/'+oPerson.id+'/photos/'+nEditId+'/portrait',{method:'POST',body:oFormData});}
    else{oFormData.append('photo',oPhotoFile,oPhotoFile.name);oFormData.append('set_primary',fnValue('hc-ft-photo-main').checked?'1':'0');await fnApi('/api/people/'+oPerson.id+'/photos',{method:'POST',body:oFormData});}
    hEditor.hidden=true;oPhotoImage=null;nEditId=0;await refreshPhotoGallery();fnToast(fnTr('Photo saved.'));
   }catch(oError){fnToast(oError.message,'error')}finally{hButton.disabled=false}
   return;
  }
  const nSet=Number(hButton.dataset.ftPhotoPrimary||0),nRemove=Number(hButton.dataset.ftPhotoDelete||0),nEdit=Number(hButton.dataset.ftPhotoEdit||0);
  if(!nSet&&!nRemove&&!nEdit)return;
  hButton.disabled=true;
  try{
   if(nEdit){
    const sUrl=OC.generateUrl('/apps/'+sAPP+'/api/people/'+oPerson.id+'/photos/'+nEdit+'/original');
    const oResponse=await fetch(sUrl,{credentials:'same-origin',cache:'no-store'});
    if(!oResponse.ok)throw new Error(fnTr('Cannot open the original image.'));
    const oBlob=await oResponse.blob();await openPhotoEditor(new File([oBlob],'original',{type:oBlob.type}),nEdit);
   }else if(nSet){await fnApi('/api/people/'+oPerson.id+'/photos/'+nSet+'/primary',{method:'PUT'});await refreshPhotoGallery();}
   else if(nRemove){
    const bConfirm=await fnConfirmDialog({title:fnTr('Remove photo?'),message:fnTr('Only this photo and its edited preview will be removed.'),confirmLabel:fnTr('Remove'),cancelLabel:fnTr('Cancel'),danger:true});
    if(bConfirm){await fnApi('/api/people/'+oPerson.id+'/photos/'+nRemove,{method:'DELETE'});await refreshPhotoGallery();}
   }
  }catch(oError){fnToast(oError.message,'error')}finally{hButton.disabled=false}
 });
 return ()=>{if(sObjectUrl)URL.revokeObjectURL(sObjectUrl)};
}

function personForm(oP25){oP25=oP25||{is_living:1,gender:'other'};openModal(oP25.id?fnTr("Edit person"):fnTr("Add person"),
    fnHtml`<form id="hc-familytree-person-form" class="hc-familytree-form"><div class="hc-familytree-photo-preview">${personPhotoSource(oP25)?fnHtml`<img src="${fnEsc(personPhotoSource(oP25))}" alt="">`:'👤'
    }</div>${personPhotoPanelHtml(oP25)}<div class="hc-familytree-grid"><label>First name<input name="given_name" value="${fnEsc(oP25.given_name)}"></label><label>Last name<input name="surname" value="${fnEsc(oP25.surname)
    }"></label><label>Birth surname<input name="birth_surname" value="${fnEsc(oP25.birth_surname)
    }"></label><label>Gender<select name="gender"><option value="other">Unspecified</option><option value="female" ${oP25.gender==='female'?'selected':''}>Woman</option><option value="male" ${
    oP25.gender==='male'?'selected':''}>Man</option></select></label><label>Date of birth<input name="birth_date" value="${fnEsc(oP25.birth_date)
    }" placeholder="e.g. 12 Mar 1948"></label><label>Place of birth<input name="birth_place" value="${fnEsc(oP25.birth_place)}"></label><label>Date of death<input name="death_date" value="${
    fnEsc(oP25.death_date)}"></label><label>Place of death<input name="death_place" value="${fnEsc(oP25.death_place)}"></label><label>Occupation<input name="occupation" value="${fnEsc(oP25.occupation)
    }"></label><label>${fnTr("External photo URL (optional)")}<input name="photo_url" ${String(oP25.photo_url||" ").startsWith("Rodokmen/")?"readonly":""} value="${fnEsc(oP25.photo_url)}"></label></div><label class="hc-familytree-check"><input type="checkbox" name="is_living" ${
    +oP25.is_living?'checked':''}> Living person</label><label>Notes</label><div id="hc-familytree-notes-editor"></div><textarea name="notes" hidden>${fnEsc(oP25.notes)
    }</textarea><div class="hc-familytree-form-actions">${oP25.id?fnLoc("<button type=\"button\" class=\"danger\" id=\"hc-familytree-delete-person\">Delete</button>"):''
    }<button type="button" data-close>Cancel</button><button class="primary">Save</button></div></form>`);const oNotesEditor=oCore.editor.create(fnValue('hc-familytree-notes-editor'),
    {value:String(oP25.notes||''),label:fnTr("Notes"),onChange:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @param {string} sValue10 Hodnota sValue10 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sValue10=>{fnValue('hc-familytree-person-form').elements.notes.value=sValue10}});const fnPhotoCleanup=bindPersonPhotos(oP25);fnModalCleanup=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{oNotesEditor.destroy();fnPhotoCleanup()};
    document.querySelector('[data-close]').onclick=closeModal;fnValue('hc-familytree-person-form').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE6 Hodnota oE6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE6=>{oE6.preventDefault();const oD2=fnFormData(oE6.target);
    oD2.is_living=oE6.target.is_living.checked;const hButton4=oE6.target.querySelector('button.primary'),oOriginal3=hButton4.textContent;hButton4.disabled=true;hButton4.textContent=fnTr("Saving…");
    try{await fnApi(oP25.id?'/api/people/'+oP25.id:'/api/trees/'+nCurrent+'/people',{method:oP25.id?'PUT':'POST',body:JSON.stringify(oD2)});closeModal();await selectTree(nCurrent)}catch(oError8){
    fnToast(fnTr("Could not save person: ")+oError8.message,'error');hButton4.disabled=false;hButton4.textContent=oOriginal3}};if(oP25.id)fnValue('hc-familytree-delete-person').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
    if(await fnConfirmDialog({title:fnTr("Delete person?"),message:fnTr("The person and their relationships will be deleted."),confirmLabel:fnTr("Delete"),cancelLabel:fnTr("Cancel"),danger:true})){
    await fnApi('/api/people/'+oP25.id,{method:'DELETE'});closeModal();await selectTree(nCurrent)}}}
let oDrag=null,bSuppressCardClick=false,bCanvasGesture=null,bRightSelectionDragged=false;
// Touch gestures affect only the tree. One finger moves it; two fingers change its
// scale without resizing the whole Nextcloud page or interfering with mouse edits.
const oTreeView=fnValue('hc-familytree-canvas-wrap'),hTreeCanvas=fnValue('hc-familytree-canvas'),oTouches=new Map();
const oTreePanLayer=hTreeCanvas.parentElement;
let nTreeZoom=1,nTreePanX=0,nTreePanY=0,oPinch=null,bGestureMoved=false;
let bMobileViewMenuOpen=false;
let bAllowTouchCardDrag=false;try{bAllowTouchCardDrag=localStorage.getItem('hc_familytree:touch-card-drag')==='1'}catch(oValue2){}
let bShowEvidenceBadges=true;try{bShowEvidenceBadges=localStorage.getItem('hc_familytree:evidence-badges')!=='0'}catch(oValue3){}
 let bShowToolbarSummary=false;try{bShowToolbarSummary=localStorage.getItem('hc_familytree:toolbar-summary')==='1'}catch(oValue4){}
 let bAllowLegendDrag=true;try{bAllowLegendDrag=localStorage.getItem('hc_familytree:legend-draggable')!=='0'}catch(oValue5){}
 //*****************************************************************************
/**
 * @brief Synchronizuje legendu drag setting v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function syncLegendDragSetting(){hLegend.classList.toggle('drag-disabled',!bAllowLegendDrag);fnValue('hc-familytree-legend-handle').hidden=!bAllowLegendDrag;}
 syncLegendDragSetting();
//*****************************************************************************
/**
 * @brief Zjistí, zda touch rodokmen v uživatelském rozhraní FamilyTree.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function isTouchTree(){return window.matchMedia('(max-width:760px), (pointer: coarse) and (max-width:1180px)').matches}
// CZ: Posun a přiblížení se týkají pouze vnitřní vrstvy. Viewport se nikdy neškáluje.
//*****************************************************************************
/**
 * @brief Umístí rodokmen v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function positionTree(){oTreePanLayer.style.transform=`translate3d(${nTreePanX}px,${nTreePanY}px,0) scale(${nTreeZoom})`}
//*****************************************************************************
/**
 * @brief Aktualizuje přiblížení label v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function updateZoomLabel(){fnValue('hc-familytree-zoom-label').textContent=Math.round(nTreeZoom*100)+' %';oToolbarController?.update(fnToolbarActions());syncToolbarModeButtons()}
//*****************************************************************************
/**
 * @brief Použije rodokmen scale v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function applyTreeScale(){
 // CZ: CSS zoom by měnil layoutové rozměry a zmenšoval viditelnou plochu.
 // Jediná transformace vnitřní vrstvy platí pro PC, dotyk a obě barevná témata.
 hTreeCanvas.style.zoom='1';hTreeCanvas.style.transform='';
 positionTree();
}
//*****************************************************************************
/**
 * @brief Synchronizuje pohled controls v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function syncViewControls(){
 const oMobile=isTouchTree(),oToggle=fnValue('hc-familytree-view-toggle');
 oToggle.hidden=!oMobile;hViewControls.hidden=oMobile&&!bMobileViewMenuOpen;
 oToggle.setAttribute('aria-expanded',String(oMobile&&bMobileViewMenuOpen));
}
//*****************************************************************************
/**
 * @brief Nastaví mobile pohled nabídku v uživatelském rozhraní FamilyTree.
 * @param {boolean} bOpen2 Vstupní hodnota open; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function setMobileViewMenu(bOpen2){bMobileViewMenuOpen=!!bOpen2&&isTouchTree();syncViewControls()}
//*****************************************************************************
/**
 * @brief Zpracuje mobile rodokmen v uživatelském rozhraní FamilyTree.
 * @param {unknown} oPreferredZoom Vstupní hodnota preferredZoom; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function focusMobileTree(oPreferredZoom){
 if(bRadialView){fitTree();return;}
 if(!oState||!oTreeView.clientWidth||!oTreeView.clientHeight)return;
 nTreeZoom=oPreferredZoom??Math.min(1,Math.max(.8,(oTreeView.clientWidth-24)/300));
 applyTreeScale();
 const hRoot=hTreeCanvas.querySelector(`[data-person="${+oState.tree.root_person_id}"]`)||hTreeCanvas.querySelector('[data-person]');
 if(!hRoot)return;
 const oPerson8=byId(+hRoot.dataset.person);
 const nX9=(Number.parseFloat(hRoot.style.left)||0)+(+oPerson8.layout_x||0),nY3=(Number.parseFloat(hRoot.style.top)||0)+(+oPerson8.layout_y||0);
 nTreePanX=Math.round(oTreeView.clientWidth/2-(nX9+(hRoot.offsetWidth||174)/2)*nTreeZoom);
 nTreePanY=Math.round(oTreeView.clientHeight*.27-nY3*nTreeZoom);
 positionTree();updateZoomLabel();scheduleConnections();
}
//*****************************************************************************
/**
 * @brief Obnoví rodokmen pohled v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function resetTreeView(){
 if(bRadialView){fitTree();return;}
 if(isTouchTree()){focusMobileTree(1);return}
 nTreeZoom=1;nTreePanX=0;nTreePanY=0;applyTreeScale();updateZoomLabel();scheduleConnections();
}
//*****************************************************************************
/**
 * @brief Změní přiblížení rodokmen v uživatelském rozhraní FamilyTree.
 * @param {unknown} oNext2 Vstupní hodnota next; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nClientX Vstupní hodnota clientX; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nClientY Vstupní hodnota clientY; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function zoomTree(oNext2,nClientX,nClientY){
 const nTarget=Math.max(.02,Math.min(3.5,oNext2));if(Math.abs(nTarget-nTreeZoom)<.005)return;
 const hRect2=oTreeView.getBoundingClientRect(),nX10=nClientX-hRect2.left,nY4=nClientY-hRect2.top,nRatio=nTarget/nTreeZoom;
 // CZ: Ukotvit bod pod kurzorem; šířka a výška viewportu jsou stále stejné.
 nTreePanX=nX10-(nX10-nTreePanX)*nRatio;nTreePanY=nY4-(nY4-nTreePanY)*nRatio;
 nTreeZoom=nTarget;applyTreeScale();updateZoomLabel();scheduleConnections();
}
//*****************************************************************************
/**
 * @brief Přizpůsobí rodokmen v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function fitTree(){
 if(!oState||!oTreeView.clientWidth||!oTreeView.clientHeight)return;
 const nWidth2=Number.parseFloat(hTreeCanvas.style.width)||hTreeCanvas.scrollWidth;
 const nHeight2=Number.parseFloat(hTreeCanvas.style.height)||hTreeCanvas.scrollHeight;
 if(nWidth2<=0||nHeight2<=0)return;
 const nTarget2=Math.max(.02,Math.min(1,(oTreeView.clientWidth-28)/nWidth2,(oTreeView.clientHeight-28)/nHeight2));
 nTreeZoom=nTarget2;
 nTreePanX=Math.round((oTreeView.clientWidth-nWidth2*nTarget2)/2);
 nTreePanY=Math.round((oTreeView.clientHeight-nHeight2*nTarget2)/2);
 applyTreeScale();updateZoomLabel();scheduleConnections();
}
fnValue('hc-familytree-view-toggle').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>setMobileViewMenu(!bMobileViewMenuOpen);
hViewControls.addEventListener('click',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oEvent2 Hodnota oEvent2 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oEvent2=>{if(isTouchTree()&&oEvent2.target.closest('button'))setMobileViewMenu(false)});
oTreeView.addEventListener('pointerdown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{if(bMobileViewMenuOpen)setMobileViewMenu(false)});
document.addEventListener('pointerdown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oEvent3 Hodnota oEvent3 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oEvent3=>{if(bMobileViewMenuOpen&&!hViewControls.contains(oEvent3.target)&&!fnValue('hc-familytree-view-toggle').contains(oEvent3.target))setMobileViewMenu(false)});
document.addEventListener('keydown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oEvent4 Hodnota oEvent4 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oEvent4=>{if(oEvent4.key==='Escape'&&bMobileViewMenuOpen){setMobileViewMenu(false);fnValue('hc-familytree-view-toggle').focus()}});
const oLegendHandle=fnValue('hc-familytree-legend-handle'),oLegendStage=fnValue('hc-familytree-stage');
let oLegendDrag=null,oLegendSaved=null;
try{const oSaved=JSON.parse(localStorage.getItem('hc_familytree:legend-position-workspace')||'null');if(oSaved&&Number.isFinite(oSaved.x)&&Number.isFinite(oSaved.y))oLegendSaved=oSaved}catch(oValue6){}
// CZ: Souřadnice patří celé aplikaci, nikoliv jen viewportu kreslícího plátna.
// Legenda se po prvním přesunu stane přímým potomkem kořene (překryje i boční panel a lištu).
//*****************************************************************************
/**
 * @brief Zpracuje bounds v uživatelském rozhraní FamilyTree.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legendBounds(){return {x:Math.max(8,oRoot.clientWidth-hLegend.offsetWidth-8),y:Math.max(8,oRoot.clientHeight-hLegend.offsetHeight-8)}}
//*****************************************************************************
/**
 * @brief Umístí legendu v uživatelském rozhraní FamilyTree.
 * @param {number} nX11 Vstupní hodnota x; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nY5 Vstupní hodnota y; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function placeLegend(nX11,nY5){
 if(hLegend.parentElement!==oRoot)oRoot.appendChild(hLegend);
 hLegend.classList.add('is-moved');
 const oBound=legendBounds();
 hLegend.style.left=Math.round(Math.max(8,Math.min(oBound.x,nX11)))+'px';
 hLegend.style.top=Math.round(Math.max(8,Math.min(oBound.y,nY5)))+'px';
 hLegend.style.right='auto';hLegend.style.bottom='auto';
}
//*****************************************************************************
/**
 * @brief Zpracuje reset position v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function legendResetPosition(){
 oLegendSaved=null;try{localStorage.removeItem('hc_familytree:legend-position-workspace')}catch(oValue7){}
 if(hLegend.parentElement!==oLegendStage)oLegendStage.insertBefore(hLegend,fnValue('hc-familytree-marquee'));
 hLegend.classList.remove('is-moved');hLegend.style.left='';hLegend.style.top='';hLegend.style.right='';hLegend.style.bottom='';
}
//*****************************************************************************
/**
 * @brief Obnoví legendu position v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function restoreLegendPosition(){
 if(!oLegendSaved||!oLegendStage.clientWidth||!oRoot.clientWidth||oLegendDrag)return;
 const oBound2=legendBounds();placeLegend(8+oLegendSaved.x*(oBound2.x-8),8+oLegendSaved.y*(oBound2.y-8));
}
//*****************************************************************************
/**
 * @brief Uloží legendu position v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function saveLegendPosition(){
 const oBound3=legendBounds();oLegendSaved={x:Math.max(0,Math.min(1,(parseFloat(hLegend.style.left)-8)/Math.max(1,oBound3.x-8))),y:Math.max(0,Math.min(1,(parseFloat(hLegend.style.top)-8)/Math.max(1,oBound3.y-8)))};
 try{localStorage.setItem('hc_familytree:legend-position-workspace',JSON.stringify(oLegendSaved))}catch(oValue8){}
}
oLegendHandle.addEventListener('pointerdown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oEvent5 Hodnota oEvent5 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oEvent5=>{
 if(!bAllowLegendDrag||oEvent5.button!==0)return;
 const hBox2=hLegend.getBoundingClientRect(),hRootBox=oRoot.getBoundingClientRect();
 oLegendDrag={id:oEvent5.pointerId,x:oEvent5.clientX,y:oEvent5.clientY,left:hBox2.left-hRootBox.left,top:hBox2.top-hRootBox.top,moved:false};
 oEvent5.preventDefault();oEvent5.stopPropagation();
});
// CZ: Posloucháme okno, protože úchyt během přesunu změní rodičovský element.
window.addEventListener('pointermove',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oEvent6 Hodnota oEvent6 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oEvent6=>{
 if(!oLegendDrag||oLegendDrag.id!==oEvent6.pointerId)return;
 const nDx4=oEvent6.clientX-oLegendDrag.x,nDy4=oEvent6.clientY-oLegendDrag.y;
 if(!oLegendDrag.moved&&Math.hypot(nDx4,nDy4)<4)return;
 oLegendDrag.moved=true;placeLegend(oLegendDrag.left+nDx4,oLegendDrag.top+nDy4);
 oEvent6.preventDefault();
},{passive:false});
//*****************************************************************************
/**
 * @brief Dokončí legendu drag v uživatelském rozhraní FamilyTree.
 * @param {object} oEvent7 Vstupní hodnota event; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function finishLegendDrag(oEvent7){
 if(!oLegendDrag||oLegendDrag.id!==oEvent7.pointerId)return;
 const oMoved=oLegendDrag.moved;oLegendDrag=null;
 if(oMoved)saveLegendPosition();
}
window.addEventListener('pointerup',finishLegendDrag);
window.addEventListener('pointercancel',finishLegendDrag);
hLegend.addEventListener('toggle',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>requestAnimationFrame(restoreLegendPosition));
fnValue('hc-familytree-zoom-in').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{const hR4=oTreeView.getBoundingClientRect();zoomTree(nTreeZoom*1.25,hR4.left+hR4.width/2,hR4.top+hR4.height/2)};
fnValue('hc-familytree-zoom-out').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{const hR5=oTreeView.getBoundingClientRect();zoomTree(nTreeZoom/1.25,hR5.left+hR5.width/2,hR5.top+hR5.height/2)};
fnValue('hc-familytree-zoom-label').onclick=resetTreeView;
fnValue('hc-familytree-fit').onclick=fitTree;
//*****************************************************************************
/**
 * @brief Přepočítá rodokmen v uživatelském rozhraní FamilyTree.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function reflowTree(){
 if(!oState?.canEdit||bLayoutBusy)return;
 const nTreeAtStart2=nCurrent,oTreeState5=oState;
 bLayoutBusy=true;updateHistoryButtons();
 try{
  const aMoved=oTreeState5.people.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oPerson9 Hodnota oPerson9 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oPerson9=>(+oPerson9.layout_x||0)!==0||(+oPerson9.layout_y||0)!==0);
  if(aMoved.length&&!await fnConfirmDialog({title:fnTr("Arrange the tree?"),message:fnTr("Manual card positions will be removed. Press Ctrl+Z to undo."),confirmLabel:fnTr("Organize"),cancelLabel:fnTr("Cancel")}))return;
  if(nCurrent!==nTreeAtStart2||oState!==oTreeState5)return;
  if(aMoved.length){
   const aBefore=aMoved.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPerson10 Hodnota oPerson10 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPerson10=>({id:+oPerson10.id,x:+oPerson10.layout_x||0,y:+oPerson10.layout_y||0}));
   await fnApi('/api/trees/'+nTreeAtStart2+'/layout/reset',{method:'POST',body:'{}'});
   for(const oPerson11 of aMoved){oPerson11.layout_x=0;oPerson11.layout_y=0}
   recordLayoutChange(aBefore,aBefore.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oItem4 Hodnota oItem4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oItem4=>({id:oItem4.id,x:0,y:0})),nTreeAtStart2,oTreeState5);
  }
  if(nCurrent===nTreeAtStart2)await selectTree(nTreeAtStart2);
 }catch(oError9){fnToast(fnTr("Could not arrange the tree: ")+oError9.message,'error')}
 finally{bLayoutBusy=false;updateHistoryButtons()}
}
fnValue('hc-familytree-reflow').onclick=reflowTree;
fnValue('hc-familytree-select').onclick=toggleSelectionMode;
fnValue('hc-familytree-clear-selection').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{oSelectedIds.clear();updateSelectionUI()};
// CZ: Rotace na PC je dostupná jen při současném držení PRAVÉHO tlačítka myši
// a otáčení kolečka nad kruhem. Samotné kolečko ponechává standardní zoom.
oTreeView.addEventListener('pointerdown',/**
 * @brief Zahájí změnu úhlu pouze pravým tlačítkem na SVG kruhového vývodu.
 * @param {PointerEvent} oEvent Stisk ukazatele na pracovní ploše.
 * @returns {void} Obyčejné levé kliknutí a klasický strom zůstávají beze změny.
 */oEvent=>{
 if(!bRadialView||bPersonScreen||oRadialRightWheelGesture||oEvent.pointerType!=='mouse'||oEvent.button!==2)return;
 const hSvg=oEvent.target.closest?.('.hc-ft-radial-svg');
 if(!hSvg||!oTreeView.contains(hSvg))return;
 oRadialRightWheelGesture={id:oEvent.pointerId,treeId:nCurrent,start:nRadialRotationAngle,remainder:0,moved:false};
 oEvent.preventDefault();oEvent.stopImmediatePropagation();
 try{oTreeView.setPointerCapture(oEvent.pointerId)}catch(oCaptureError){}
 oTreeView.classList.add('is-rotating');
},{capture:true});
oTreeView.addEventListener('wheel',/**
 * @brief Otočí pouze aktivní kruh při pravém tlačítku plus kolečku bez změny zoomu.
 * @param {WheelEvent} oEvent Otáčení kolečka myši.
 * @returns {void} Offset je okamžitě vidět; uloží se jednou po puštění tlačítka.
 */oEvent=>{
 const oGesture=oRadialRightWheelGesture;
 if(!oGesture||!bRadialView||bPersonScreen||oGesture.treeId!==nCurrent)return;
 oEvent.preventDefault();oEvent.stopImmediatePropagation();
 if(!Number.isFinite(oEvent.deltaY)||oEvent.deltaY===0)return;
 const nPixels=oEvent.deltaY*(oEvent.deltaMode===1?16:oEvent.deltaMode===2?oTreeView.clientHeight:1);
 oGesture.remainder+=nPixels;
 const nSteps=Math.trunc(oGesture.remainder/12);
 if(!nSteps)return;
 oGesture.remainder-=nSteps*12;
 oGesture.moved=true;
 previewRadialRotation(radialNormalizedAngle(nRadialRotationAngle+Math.max(-45,Math.min(45,nSteps))));
},{passive:false,capture:true});
/**
 * @brief Ukončí kombinaci pravého tlačítka a kolečka a zapíše jeden úhel na server.
 * @param {PointerEvent} oEvent Uvolnění či zrušení pravého tlačítka.
 * @returns {void} Při zrušení se vrátí původní natočení, jinak se uloží nové.
 */
function finishRadialRightWheelGesture(oEvent){
 const oGesture=oRadialRightWheelGesture;
 if(!oGesture||oEvent.pointerId!==oGesture.id)return;
 oRadialRightWheelGesture=null;
 oTreeView.classList.remove('is-rotating');
 try{if(oTreeView.hasPointerCapture?.(oEvent.pointerId))oTreeView.releasePointerCapture(oEvent.pointerId)}catch(oCaptureError){}
 if(oGesture.moved&&oGesture.treeId===nCurrent){
  bSuppressCardClick=true;setTimeout(()=>{bSuppressCardClick=false},180);
  if(oEvent.type==='pointercancel')previewRadialRotation(oGesture.start);
  else void saveRadialRotation(nRadialRotationAngle,oGesture.start);
 }
}
window.addEventListener('pointerup',finishRadialRightWheelGesture);
window.addEventListener('pointercancel',finishRadialRightWheelGesture);
window.addEventListener('blur',/**
 * @brief Uvolní pravé tlačítko při opuštění okna bez uložení nedokončeného gesta.
 * @returns {void} V případě potřeby obnoví poslední potvrzené natočení.
 */()=>{if(oRadialRightWheelGesture){const oGesture=oRadialRightWheelGesture;oRadialRightWheelGesture=null;oTreeView.classList.remove('is-rotating');if(oGesture.moved&&oGesture.treeId===nCurrent)previewRadialRotation(oGesture.start);}});
oTreeView.addEventListener('wheel',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE7 Hodnota oE7 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE7=>{if(!oE7.deltaY)return;oE7.preventDefault();const nDelta=oE7.deltaY*(oE7.deltaMode===1?16:oE7.deltaMode===2?oTreeView.clientHeight:1);
    zoomTree(nTreeZoom*Math.exp(-Math.max(-240,Math.min(240,nDelta))*.002),oE7.clientX,oE7.clientY)},{passive:false});
oTreeView.addEventListener('pointerdown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE8 Hodnota oE8 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE8=>{if(oE8.pointerType!=='touch'||oE8.target.closest('input,select,textarea'))return;oTouches.set(oE8.pointerId,{x:oE8.clientX,y:oE8.clientY});
    if(oTouches.size===2){const [oA24,oB24]=[...oTouches.values()];oPinch={distance:Math.hypot(oA24.x-oB24.x,oA24.y-oB24.y),zoom:nTreeZoom};
     if(bRadialView&&!bPersonScreen){oPinch.twist={treeId:nCurrent,previous:radialTwoFingerAngle(oA24,oB24),start:nRadialRotationAngle,total:0,moved:false};}
     // CZ: Udržet obě gesta i při průběžném překreslení SVG kruhového rodokmenu.
     for(const nId of oTouches.keys())try{oTreeView.setPointerCapture(nId)}catch(oCaptureError){}
    }});
oTreeView.addEventListener('pointermove',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE9 Hodnota oE9 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE9=>{if(!oTouches.has(oE9.pointerId))return;const oPrev=oTouches.get(oE9.pointerId);oTouches.set(oE9.pointerId,{x:oE9.clientX,y:oE9.clientY});
    const nDx5=oE9.clientX-oPrev.x,nDy5=oE9.clientY-oPrev.y;if(Math.abs(nDx5)+Math.abs(nDy5)<=1)return;try{oTreeView.setPointerCapture(oE9.pointerId)}catch(oValue9){}bGestureMoved=true;if(oTouches.size===2&&oPinch){
    const [oA25,oB25]=[...oTouches.values()],nDistance3=Math.hypot(oA25.x-oB25.x,oA25.y-oB25.y);if(oPinch.distance>0)zoomTree(oPinch.zoom*nDistance3/oPinch.distance,(oA25.x+oB25.x)/2,(oA25.y+oB25.y)/2);
    // CZ: Současný pinch mění zoom a twist pouze úhel. Zápis nastane až po dokončení gesta.
    const oTwist=oPinch.twist;
    if(oTwist&&oTwist.treeId===nCurrent&&bRadialView&&!bPersonScreen){
     const nNow=radialTwoFingerAngle(oA25,oB25);
     oTwist.total+=radialSignedAngleDelta(oTwist.previous,nNow);
     oTwist.previous=nNow;
     if(Math.abs(oTwist.total)>=1){oTwist.moved=true;previewRadialRotation(radialNormalizedAngle(oTwist.start+oTwist.total));}
     oE9.preventDefault();
    }
   }else if(oTouches.size===1){
    nTreePanX+=nDx5;nTreePanY+=nDy5;positionTree()}});
/**
 * @brief Ukončí dotykové ovládání stromu a připraví stav pro další gesto.
 * @param {unknown} oE10 Kontextová hodnota oE10 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnEndTreeTouch=oE10=>{if(!oTouches.has(oE10.pointerId))return;
 // CZ: Po prvním zvednutém prstu uložit právě jednou společný úhlový offset.
 const oTwist=oTouches.size===2?oPinch?.twist:null;
 if(oTwist?.moved&&oTwist.treeId===nCurrent){
  if(oE10.type==='pointercancel')previewRadialRotation(oTwist.start);
  else void saveRadialRotation(nRadialRotationAngle,oTwist.start);
 }
 oTouches.delete(oE10.pointerId);if(oTouches.size<2)oPinch=null;if(bGestureMoved){bSuppressCardClick=true;
    setTimeout(/** @h05-inline
 * @brief Provede odloženou akci po uplynutí požadovaného intervalu.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{bSuppressCardClick=false;bGestureMoved=false},80)}};
window.addEventListener('pointerup',fnEndTreeTouch);window.addEventListener('pointercancel',fnEndTreeTouch);
// Work in canvas coordinates so the same collision rules hold at every zoom.
//*****************************************************************************
/**
 * @brief Zpracuje skupinu to row v uživatelském rozhraní FamilyTree.
 * @param {Array<unknown>} aEntries Vstupní hodnota entries; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} bActive Vstupní hodnota active; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nDx6 Vstupní hodnota dx; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nDy6 Vstupní hodnota dy; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function snapGroupToRow(aEntries,bActive,nDx6,nDy6){
 let oNearest=null;
 for(const bMoving of aEntries){
  if(!bActive.has(bMoving.id))continue;
  const nLeft4=bMoving.baseX+bMoving.x+nDx6,nRight5=nLeft4+bMoving.w,nTop3=bMoving.baseY+bMoving.y+nDy6;
  for(const oNeighbor3 of aEntries){
   if(bActive.has(oNeighbor3.id))continue;
   const oOtherLeft=oNeighbor3.baseX+oNeighbor3.x,oOtherRight=oOtherLeft+oNeighbor3.w;
   const nHorizontalGap=Math.max(0,oOtherLeft-nRight5,nLeft4-oOtherRight);
   if(nHorizontalGap>110)continue;
   const oOtherTop=oNeighbor3.baseY+oNeighbor3.y,nDifference=oOtherTop-nTop3;
   if(Math.abs(nDifference)>18)continue;
   const nScore2=Math.abs(nDifference)+nHorizontalGap/30;
   if(!oNearest||nScore2<oNearest.score)oNearest={score: nScore2,difference: nDifference,guideY:oOtherTop+oNeighbor3.h/2};
  }
 }
 return oNearest?{dx: nDx6,dy:nDy6+oNearest.difference,guideY:oNearest.guideY}:{dx: nDx6,dy: nDy6,guideY:null};
}
//*****************************************************************************
/**
 * @brief Připraví room for skupinu v uživatelském rozhraní FamilyTree.
 * @param {Array<unknown>} aEntries2 Vstupní hodnota entries; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} bActive2 Vstupní hodnota active; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nDx7 Vstupní hodnota dx; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nDy7 Vstupní hodnota dy; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function makeRoomForGroup(aEntries2,bActive2,nDx7,nDy7){
 const oPlaced=new Map(aEntries2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oEntry Hodnota oEntry předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oEntry=>[oEntry.id,{x:oEntry.baseX+oEntry.x,y:oEntry.baseY+oEntry.y,w:oEntry.w,h:oEntry.h}]));
 const aMoving=aEntries2.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oEntry2 Hodnota oEntry2 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oEntry2=>bActive2.has(oEntry2.id));
 if(!aMoving.length)return oPlaced;
 nDx7=Math.max(nDx7,24-Math.min(...aMoving.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oEntry3 Hodnota oEntry3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oEntry3=>oPlaced.get(oEntry3.id).x)));
 nDy7=Math.max(nDy7,24-Math.min(...aMoving.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oEntry4 Hodnota oEntry4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oEntry4=>oPlaced.get(oEntry4.id).y)));
 for(const oEntry5 of aMoving){oPlaced.get(oEntry5.id).x+=nDx7;oPlaced.get(oEntry5.id).y+=nDy7}
 const oAxis=Math.abs(nDx7)>=Math.abs(nDy7)?'x':'y',oDirection3=(oAxis==='x'?nDx7:nDy7)<0?-1:1,nGap=18;
 const oAffected=new Set(aMoving.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oEntry6 Hodnota oEntry6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oEntry6=>oEntry6.id));
 for(let nPass2=0;nPass2<aEntries2.length*2;nPass2++){
  let bChanged2=false;
  for(const sSource3 of aEntries2){
   if(!oAffected.has(sSource3.id))continue;
   const oA26=oPlaced.get(sSource3.id);
   for(const oTarget3 of aEntries2){
    if(bActive2.has(oTarget3.id)||oTarget3.id===sSource3.id)continue;
    const oB26=oPlaced.get(oTarget3.id);
    if(oA26.x>=oB26.x+oB26.w+nGap||oA26.x+oA26.w+nGap<=oB26.x||oA26.y>=oB26.y+oB26.h+nGap||oA26.y+oA26.h+nGap<=oB26.y)continue;
    const oRequired=oDirection3>0?oA26[oAxis]+(oAxis==='x'?oA26.w:oA26.h)+nGap:oA26[oAxis]-(oAxis==='x'?oB26.w:oB26.h)-nGap;
    if(oDirection3*(oRequired-oB26[oAxis])<=.5)continue;
    oB26[oAxis]=oRequired;oAffected.add(oTarget3.id);bChanged2=true;
   }
  }
  if(!bChanged2)break;
 }
 // Keep the newly opened space reachable at the left and top canvas edges.
 const nMinX2=Math.min(...[...oPlaced.values()].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPoint6 Hodnota oPoint6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPoint6=>oPoint6.x)),nMinY=Math.min(...[...oPlaced.values()].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPoint7 Hodnota oPoint7 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPoint7=>oPoint7.y));
 if(nMinX2<24||nMinY<24)for(const oPoint8 of oPlaced.values()){
  oPoint8.x+=Math.max(0,24-nMinX2);oPoint8.y+=Math.max(0,24-nMinY);
 }
 return oPlaced;
}
//*****************************************************************************
/**
 * @brief Zahájí kartu drag v uživatelském rozhraní FamilyTree.
 * @param {unknown} oE11 Vstupní hodnota e; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} aIds6 Vstupní hodnota ids; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oCaptureTarget Vstupní hodnota captureTarget; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function beginCardDrag(oE11,aIds6,oCaptureTarget){
 const bActive3=new Set(aIds6),aEntries3=[...hTreeCanvas.querySelectorAll('[data-person]')].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oCard4 Hodnota oCard4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oCard4=>{
  const nId21=+oCard4.dataset.person,oPerson12=byId(nId21),hBounds=oCard4.getBoundingClientRect();
  return {id: nId21,person: oPerson12,card: oCard4,baseX:Number.parseFloat(oCard4.style.left)||0,baseY:Number.parseFloat(oCard4.style.top)||0,
   x:+oPerson12.layout_x||0,y:+oPerson12.layout_y||0,w:hBounds.width/nTreeZoom||oCard4.offsetWidth||210,h:hBounds.height/nTreeZoom||oCard4.offsetHeight||78};
 });
 oDrag={id:oE11.pointerId,startX:oE11.clientX,startY:oE11.clientY,moved:false,active: bActive3,entries: aEntries3,placed:null};
 oCaptureTarget.setPointerCapture?.(oE11.pointerId);
 if(oE11.shiftKey)oE11.preventDefault();
}
//*****************************************************************************
/**
 * @brief Připraví náhled kartu drag v uživatelském rozhraní FamilyTree.
 * @param {unknown} oCurrentDrag Vstupní hodnota currentDrag; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nDx8 Vstupní hodnota dx; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nDy8 Vstupní hodnota dy; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function previewCardDrag(oCurrentDrag,nDx8,nDy8){
 const oSnap=snapGroupToRow(oCurrentDrag.entries,oCurrentDrag.active,nDx8,nDy8);
 const hGuide=hTreeCanvas.querySelector('.hc-familytree-snap-guide');
 if(hGuide){hGuide.hidden=oSnap.guideY===null;if(oSnap.guideY!==null)hGuide.style.top=Math.round(oSnap.guideY)+'px'}
 const oPlaced2=makeRoomForGroup(oCurrentDrag.entries,oCurrentDrag.active,oSnap.dx,oSnap.dy);oCurrentDrag.placed=oPlaced2;
 for(const oEntry7 of oCurrentDrag.entries){
  const oPoint9=oPlaced2.get(oEntry7.id),nX12=Math.round(oPoint9.x-oEntry7.baseX),nY6=Math.round(oPoint9.y-oEntry7.baseY);
  oEntry7.person.layout_x=nX12;oEntry7.person.layout_y=nY6;
  oEntry7.card.style.setProperty('--hc-familytree-dx',nX12+'px');oEntry7.card.style.setProperty('--hc-familytree-dy',nY6+'px');
  oEntry7.card.classList.toggle('dragging',oCurrentDrag.active.has(oEntry7.id));
  oEntry7.card.classList.toggle('pushed',!oCurrentDrag.active.has(oEntry7.id)&&(nX12!==oEntry7.x||nY6!==oEntry7.y));
 }
 const nRight6=Math.max(...[...oPlaced2.values()].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPoint10 Hodnota oPoint10 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPoint10=>oPoint10.x+oPoint10.w))+40;
 const nBottom2=Math.max(...[...oPlaced2.values()].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oPoint11 Hodnota oPoint11 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oPoint11=>oPoint11.y+oPoint11.h))+40;
 hTreeCanvas.style.width=Math.max(Number.parseFloat(hTreeCanvas.style.width)||0,Math.ceil(nRight6))+'px';
 hTreeCanvas.style.height=Math.max(Number.parseFloat(hTreeCanvas.style.height)||0,Math.ceil(nBottom2))+'px';
 scheduleConnections();
}
oTreeView.addEventListener('pointerdown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE12 Hodnota oE12 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE12=>{if(oE12.pointerType!=='mouse'||![0,2].includes(oE12.button)||bLayoutBusy)return;
 if(oE12.button===2)bRightSelectionDragged=false;
 if(oE12.target.closest('[data-person], [data-radial-person]'))return;
 if(oE12.button===0&&oE12.shiftKey&&oSelectedIds.size&&oState?.canEdit){beginCardDrag(oE12,[...oSelectedIds],oTreeView);return}
 const hStage=fnValue('hc-familytree-stage').getBoundingClientRect();bCanvasGesture={id:oE12.pointerId,button:oE12.button,mode:oE12.button===2||oE12.shiftKey?'select':'pan',x:oE12.clientX,y:oE12.clientY,
    left:nTreePanX,top:nTreePanY,stage: hStage,moved:false,add:oE12.ctrlKey||oE12.metaKey};
 oTreeView.setPointerCapture?.(oE12.pointerId);if(bCanvasGesture.mode==='select'){oTreeView.classList.add('is-selecting');oE12.preventDefault()}else oTreeView.classList.add('is-panning')});
oTreeView.addEventListener('pointermove',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE13 Hodnota oE13 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE13=>{const oG=bCanvasGesture;if(!oG||oG.id!==oE13.pointerId)return;
 if(Math.hypot(oE13.clientX-oG.x,oE13.clientY-oG.y)>5)oG.moved=true;
 if(oG.mode==='pan'){nTreePanX=oG.left+oE13.clientX-oG.x;nTreePanY=oG.top+oE13.clientY-oG.y;positionTree();return}
 const oBox=fnValue('hc-familytree-marquee');oBox.hidden=false;oBox.style.left=Math.min(oG.x,oE13.clientX)-oG.stage.left+'px';oBox.style.top=Math.min(oG.y,oE13.clientY)-oG.stage.top+'px';
    oBox.style.width=Math.abs(oE13.clientX-oG.x)+'px';oBox.style.height=Math.abs(oE13.clientY-oG.y)+'px';
});
//*****************************************************************************
/**
 * @brief Ukončí canvas gesture v uživatelském rozhraní FamilyTree.
 * @param {unknown} oE14 Vstupní hodnota e; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function endCanvasGesture(oE14){const oG2=bCanvasGesture;if(!oG2||oG2.id!==oE14.pointerId)return;bCanvasGesture=null;oTreeView.classList.remove('is-panning','is-selecting');fnValue('hc-familytree-marquee').hidden=true;
 if(oG2.button===2&&oG2.moved)bRightSelectionDragged=true;
 if(oG2.mode==='select'&&oG2.moved){if(!oG2.add)oSelectedIds.clear();const nLeft5=Math.min(oG2.x,oE14.clientX),nRight7=Math.max(oG2.x,oE14.clientX),nTop4=Math.min(oG2.y,oE14.clientY),nBottom3=Math.max(oG2.y,oE14.clientY);
  hTreeCanvas.querySelectorAll('[data-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hEl5 Hodnota hEl5 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hEl5=>{const hR6=hEl5.getBoundingClientRect();if(hR6.left<nRight7&&hR6.right>nLeft5&&hR6.top<nBottom3&&hR6.bottom>nTop4)oSelectedIds.add(+hEl5.dataset.person)});updateSelectionUI()}
 else if(!oG2.moved&&!oE14.target.closest?.('[data-person]')){oSelectedIds.clear();updateSelectionUI()}
}
window.addEventListener('pointerup',endCanvasGesture);window.addEventListener('pointercancel',endCanvasGesture);
oTreeView.addEventListener('contextmenu',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE15 Hodnota oE15 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE15=>{
 oE15.preventDefault();if(bRightSelectionDragged){bRightSelectionDragged=false;return}
 const hCard=oE15.target.closest?.('[data-person]');if(!hCard)return;
 const nId22=+hCard.dataset.person;if(oSelectedIds.has(nId22))oSelectedIds.delete(nId22);else oSelectedIds.add(nId22);updateSelectionUI();
});
hTreeCanvas.addEventListener('pointerdown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE16 Hodnota oE16 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE16=>{const hCard2=oE16.target.closest('[data-person]');
    if(!hCard2||!oState?.canEdit||bLayoutBusy||oE16.button!==0||!(oE16.pointerType==='mouse'||(oE16.pointerType==='touch'&&(bAllowTouchCardDrag||bSelectionMode)&&isTouchTree())))return;
 oE16.stopPropagation();const nId23=+hCard2.dataset.person,aIds7=oSelectedIds.has(nId23)?[...oSelectedIds]:[nId23];
 beginCardDrag(oE16,aIds7,hCard2);
});
oTreeView.addEventListener('pointermove',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE17 Hodnota oE17 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE17=>{if(!oDrag||oDrag.id!==oE17.pointerId)return;const nDx9=oE17.clientX-oDrag.startX,nDy9=oE17.clientY-oDrag.startY;
 if(!oDrag.moved&&Math.hypot(nDx9,nDy9)<5)return;oDrag.moved=true;
 previewCardDrag(oDrag,nDx9/nTreeZoom,nDy9/nTreeZoom);
});
oTreeView.addEventListener('pointerup',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE18 Hodnota oE18 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
async oE18=>{if(!oDrag||oDrag.id!==oE18.pointerId)return;const bDone=oDrag;oDrag=null;if(!bDone.moved)return;
 previewCardDrag(bDone,(oE18.clientX-bDone.startX)/nTreeZoom,(oE18.clientY-bDone.startY)/nTreeZoom);
 bSuppressCardClick=true;oE18.preventDefault();
 const aPositions2=bDone.entries.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oEntry8 Hodnota oEntry8 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oEntry8=>oEntry8.person.layout_x!==oEntry8.x||oEntry8.person.layout_y!==oEntry8.y)
  .map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oEntry9 Hodnota oEntry9 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oEntry9=>({id:oEntry9.id,x:oEntry9.person.layout_x,y:oEntry9.person.layout_y}));
 const aBefore2=aPositions2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oItem5 Hodnota oItem5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oItem5=>{const oEntry10=bDone.entries.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {string} sValue11 Hodnota sValue11 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sValue11=>sValue11.id===oItem5.id);return {id:oItem5.id,x:oEntry10.x,y:oEntry10.y}});
 const nTreeAtStart3=nCurrent,oTreeState6=oState;
 bLayoutBusy=true;updateHistoryButtons();
 try{
  await persistLayoutPositions(aPositions2,nTreeAtStart3);
  recordLayoutChange(aBefore2,aPositions2,nTreeAtStart3,oTreeState6);
  if(nCurrent===nTreeAtStart3){if(oState===oTreeState6)render();else await selectTree(nTreeAtStart3)}
 }catch(oError10){for(const oEntry11 of bDone.entries){oEntry11.person.layout_x=oEntry11.x;oEntry11.person.layout_y=oEntry11.y}if(nCurrent===nTreeAtStart3){if(oState===oTreeState6)render();
    else await selectTree(nTreeAtStart3)}fnToast(fnTr("Could not save position: ")+oError10.message,'error')}
 finally{bLayoutBusy=false;updateHistoryButtons()}
 setTimeout(/** @h05-inline
 * @brief Provede odloženou akci po uplynutí požadovaného intervalu.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>bSuppressCardClick=false,0);
});
oTreeView.addEventListener('pointercancel',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{if(oDrag){for(const oEntry12 of oDrag.entries){oEntry12.person.layout_x=oEntry12.x;oEntry12.person.layout_y=oEntry12.y}oDrag=null;render()}});
hTreeCanvas.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE19 Hodnota oE19 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oE19=>{if(bSuppressCardClick)return;
 if(bRadialView){
  const hRadial=oE19.target.closest('[data-radial-person]');
  if(!hRadial)return;
  const nId=Number(hRadial.dataset.radialPerson);
  if(byId(nId))openPersonScreen(nId);
  return;
 }
 const hB=oE19.target.closest('[data-person]');if(!hB)return;
 const nId24=+hB.dataset.person;if(bSelectionMode||oE19.ctrlKey||oE19.metaKey){if(oSelectedIds.has(nId24))oSelectedIds.delete(nId24);else oSelectedIds.add(nId24);updateSelectionUI();return}openPersonScreen(nId24)
};
hTreeCanvas.addEventListener('keydown',oEvent=>{
 if(!bRadialView||!['Enter',' '].includes(oEvent.key))return;
 const hSector=oEvent.target.closest('[data-radial-person]');
 if(!hSector)return;
 oEvent.preventDefault();const nId=Number(hSector.dataset.radialPerson);
 if(byId(nId))openPersonScreen(nId);
});
/**
 * @brief ESC uzavře pouze profil osoby a vrátí uloženou navigaci; otevřené dialogy
 * a editační pole ponechá na starosti standardním ovládacím prvkům Nextcloudu.
 * @param {KeyboardEvent} oEvent Událost klávesnice.
 * @returns {void} Bezpečný návrat bez změny genealogických dat.
 */
function onPersonEscape(oEvent){
 if(oEvent.key!=='Escape'||!bPersonScreen||oDialogController||oGuideController||!oState)return;
 if(oSidebar.classList.contains('is-open'))return;
 if(!fnValue('hc-familytree-sidebar-menu').hidden||!fnValue('hc-familytree-tree-menu').hidden)return;
 if(!fnValue('hc-familytree-mobile-tool-panel')?.hidden)return;
 if(oEvent.target?.closest?.('input,textarea,select,[contenteditable="true"]'))return;
 oEvent.preventDefault();oEvent.stopPropagation();
 returnToCurrentNavigation();
}
document.addEventListener('keydown',onPersonEscape);
fnValue('hc-familytree-navigator-ear').onclick=toggleNavigatorEar;
fnValue('hc-familytree-radial-generations').onchange=oEvent=>{void setRadialGenerations(Number(oEvent.target.value))};
// CZ: Úhel z číselného pole použijeme POUZE po Enteru; blur vrátí poslední platnou hodnotu.
const hRadialRotationInput=fnValue('hc-ft-rotation-angle');
hRadialRotationInput.addEventListener('keydown',/**
 * @brief Potvrdí ručně zadaný úhel Enterem nebo vrátí hodnotu Escape.
 * @param {KeyboardEvent} oEvent Událost klávesnice v číselném poli.
 * @returns {void} Nedotýká se dat rodokmenu.
 */oEvent=>{
 if(oEvent.key==='Enter'){oEvent.preventDefault();void setRadialRotation(hRadialRotationInput.value).then(()=>hRadialRotationInput.blur());}
 if(oEvent.key==='Escape'){oEvent.stopPropagation();hRadialRotationInput.value=String(nRadialRotationAngle);hRadialRotationInput.blur();}
});
hRadialRotationInput.addEventListener('blur',()=>{hRadialRotationInput.value=String(nRadialRotationAngle)});
fnValue('hc-ft-rotation-left').onclick=()=>{void turnRadialRotation(-15)};
fnValue('hc-ft-rotation-right').onclick=()=>{void turnRadialRotation(15)};
oRoot.addEventListener('keydown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE20 Hodnota oE20 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE20=>{if(oE20.key==='Escape'&&!oGuideController&&oSelectedIds.size){oSelectedIds.clear();updateSelectionUI()}});
//*****************************************************************************
/**
 * @brief Zpracuje row v uživatelském rozhraní FamilyTree.
 * @param {number} nX13 Vstupní hodnota x; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function documentRow(nX13){return fnHtml`<div class="hc-familytree-document"><div class="hc-familytree-doc-icon">${nX13.mime_type?.includes('pdf')?'📕':nX13.mime_type?.startsWith('image/')?'🖼️':'📄'
    }</div><div><a href="${fnEsc(documentFileUrl(nX13))}" target="_blank" rel="noopener"><b>${fnEsc(nX13.title)}</b></a><small>${fnEsc(nX13.document_type||fnTr("Document"))}${
    nX13.document_date?' · '+fnEsc(nX13.document_date):''}${nX13.place?' · '+fnEsc(nX13.place):''}</small><small>${fnEsc(nX13.archive||'')}${nX13.signature?' · sign. '+fnEsc(nX13.signature):''}</small></div>${
    oState.canEdit?fnHtml`<div class="hc-familytree-doc-actions"><button data-edit-doc="${nX13.id}" title="Edit">✏️</button><button data-del-doc="${nX13.id}" title="Delete">×</button></div>`:''}</div>`}
//*****************************************************************************
/**
 * @brief Ověří bezpečnost pramen url v uživatelském rozhraní FamilyTree.
 * @param {unknown} sValue12 Vstupní hodnota value; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function safeSourceUrl(sValue12){try{const sUrl=new URL(sValue12);return ['http:','https:'].includes(sUrl.protocol)?sUrl.href:''}catch{return ''}}
// CZ: Náhled vytváříme jen pro lokálně uložené obrázky. Server při každém požadavku
// ověřuje přístup ke stromu, MIME a velikost. Externí adresy necháváme jako odkazy.
//*****************************************************************************
/**
 * @brief Zpracuje média preview v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function researchMediaPreview(oRecord){
 if(!oRecord?.media_path)return '';
 const sUrl2=researchMediaUrl(oRecord.id),sName=oRecord.data?.title||oRecord.data?.file_name||oRecord.external_id;
 return fnHtml`<a class="hc-familytree-media-thumbnail" href="${fnEsc(sUrl2)}" target="_blank" rel="noopener" title="${fnEsc(sName)}"><img src="${fnEsc(sUrl2)}" loading="lazy" alt="${fnEsc(sName)}"></a>`;
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní identity v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord2 Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyIdentity(oRecord2){
 const oData=oRecord2.data||{};
 if(oRecord2.entity_type==='research_facts')return oData.external_fact_id||oRecord2.external_id;
 if(oRecord2.entity_type==='research')return oData.external_task_id||oRecord2.external_id;
 return oRecord2.external_id||oRecord2.stable_id||('DB '+oRecord2.id);
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní kind v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord3 Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyKind(oRecord3){
 return {persons:'P – osoby',research_facts:'F – jednotlivá tvrzení',research:'Q – výzkumné úkoly',sources:'S – prameny a knihy',citations:'C – citace',media:'M – skeny a fotografie',
    events:'E – události',relationships:'R – vztahy',families:'Rodiny',facts:'Další fakta',places:'Místa',notes:'Poznámky',note_links:'Vazby poznámek',package:'Importní sada',
    import_report:'Report importu'}[oRecord3.entity_type]||oRecord3.entity_type;
}
// CZ: Původní úkoly Q mohou být pouze v poznámkách osob. Zobrazujeme je jako
// read-only projekci a nezakládáme v databázi duplicitní výzkumné úkoly.
//*****************************************************************************
/**
 * @brief Zpracuje archivní výzkum tasks v uživatelském rozhraní FamilyTree.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyResearchTasks(){
 // CZ: Promítneme původní Q bez INSERT/UPDATE. Klíč tvoří původ + označení Q.
 // Rozdílné původy se neslučují bez jednoznačné vazby; neměníme state.research.
 const aTasks=researchRows('research').map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oRow6 Hodnota oRow6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oRow6=>({...oRow6,data:{...(oRow6.data||{})},native_person_ids:[]}));
 const oByPerson=new Map((oState?.people||[]).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP26 Hodnota oP26 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP26=>[+oP26.id,importedPersonIds(oP26.id)]));
 /**
 * @brief Sestaví normalizovaný klíč pro kód záznamu.
 * @param {unknown} oRow7 Kontextová hodnota oRow7 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnCodeKey=oRow7=>String(legacyIdentity(oRow7)||'').trim().toUpperCase();
 for(const oPerson13 of oState?.people||[]){
  const sNotes=String(oPerson13.notes||'').replace(/\r\n?/g,'\n');
  const aHeaders=[...sNotes.matchAll(/(?:^|\n)[ \t]*Výzkumný[ \t]+úkol[ \t]+(Q\d{3,8})[ \t]*[—–-][ \t]*([^\n]*)/gim)];
  for(let nI12=0;nI12<aHeaders.length;nI12++){
   const oMatch3=aHeaders[nI12],sCode=oMatch3[1].toUpperCase();
   const sFragment=sNotes.slice(oMatch3.index,aHeaders[nI12+1]?.index??sNotes.length);
   /**
 * @brief Získá z formuláře nebo objektu hodnotu zvoleného pole.
 * @param {string} sName2 Textový parametr sName2 předaný operaci.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnField=sName2=>{
    const oLine=sFragment.match(new RegExp('(?:^|\\n)[ \\t]*'+sName2+'[ \\t]*:[ \\t]*([^\\n]*)','i'));
    return (oLine?.[1]||'').trim();
   };
   const aRelated=aTasks.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oT3 Hodnota oT3 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oT3=>fnCodeKey(oT3)===sCode);
   // Vybereme jednoznačně odpovídající historickou položku podle propojení P.
   const aLinked=aRelated.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oT4 Hodnota oT4 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oT4=>(oT4.data.target_person_ids||[]).some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oRef Hodnota oRef předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRef=>oByPerson.get(+oPerson13.id)?.has(oT4.origin_key+'/'+oRef)));
   const oExisting=aLinked.length===1?aLinked[0]:(aRelated.length===1?aRelated[0]:null);
   if(oExisting){
    if(!oExisting.native_person_ids.includes(+oPerson13.id))oExisting.native_person_ids.push(+oPerson13.id);
    for(const [sKey9,sLabel7] of [['attempts','Pokusy'],['result','Výsledek'],['next_step','Další krok'],['checkpoint','CHECKPOINT'],['target_text','Cíl']]){
     if(!oExisting.data[sKey9]&&fnField(sLabel7))oExisting.data[sKey9]=fnField(sLabel7);
    }
    continue;
   }
   // Když existuje více Q stejného čísla, necháváme archivní položky oddělené.
   const aRow={id:'notes:'+oPerson13.id+':'+sCode,entity_type:'research',origin_key:'person-notes:'+oPerson13.id,external_id:sCode,native_person_ids:[+oPerson13.id],data:{external_task_id:sCode,
    title:oMatch3[2].trim(),question:oMatch3[2].trim(),status:fnField('Stav').replace(/[. ]+$/,'').toLowerCase()||'unknown',attempts:fnField('Pokusy'),result:fnField('Výsledek'),
    next_step:fnField('Další krok'),checkpoint:fnField('CHECKPOINT'),target_text:fnField('Cíl'),from_person_notes:true}};
   aTasks.push(aRow);
  }
 }
 // Výslovné target_person_ids propojí Q s nativními osobami, i když v poznámce Q není.
 for(const oTask of aTasks){
  for(const [sId28,oRefs] of oByPerson){
   if(oTask.native_person_ids.includes(sId28))continue;
   if((oTask.data.target_person_ids||[]).some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oRef2 Hodnota oRef2 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRef2=>oRefs.has(oTask.origin_key+'/'+oRef2)))oTask.native_person_ids.push(sId28);
  }
 }
 return aTasks;
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní osobu native id v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord4 Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyPersonNativeId(oRecord4){
 if(oRecord4.native_person_ids?.length)return +oRecord4.native_person_ids[0];
 if(oRecord4.entity_type==='persons')return +oRecord4.native_id||0;
 const oData2=oRecord4.data||{},sOrigin=oRecord4.origin_key;
 const aImportedIds=[oData2.subject_id,oData2.owner_id,oData2.person_id,oData2.linked_entity_id,oData2.person1_id,oData2.person2_id].filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oV Hodnota oV předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oV=>typeof oV==='string'||typeof oV==='number');
 const aPeople3=researchRows('persons');
 for(const sValue13 of aImportedIds){
  for(const sRaw of String(sValue13).split('|')){
   const oPerson14=aPeople3.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {unknown} oP27 Hodnota oP27 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP27=>oP27.origin_key===sOrigin&&oP27.external_id===sRaw);
   if(oPerson14?.native_id)return +oPerson14.native_id;
  }
 }
 return 0;
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní záznam text v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord5 Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyRecordText(oRecord5){
 const aValues4=[legacyIdentity(oRecord5),legacyKind(oRecord5),oRecord5.origin_key,oRecord5.external_id];
 // CZ: Výchozí hledání zahrnuje signatury, lokátory, přepisy i externí ID.
 try{aValues4.push(JSON.stringify(oRecord5.data||{}))}catch(oValue10){}
 return aValues4.join(' ').toLocaleLowerCase('cs');
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní osobu options v uživatelském rozhraní FamilyTree.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyPersonOptions(){
 return (oState?.people||[]).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP28 Hodnota oP28 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP28=>{
  const aIdentities=[...importedPersonIds(oP28.id)].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX14 Hodnota nX14 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX14=>nX14.split('/').pop());
  return fnHtml`<option value="${oP28.id}">${fnEsc((oP28.given_name+' '+oP28.surname).trim())}${aIdentities.length?' · '+fnEsc(aIdentities.join(', ')):''}</option>`;
 }).join('');
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní pramen for v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord6 Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacySourceFor(oRecord6){
 const sOrigin2=oRecord6.origin_key,oSourceId=oRecord6.data?.source_id;
 return oSourceId?researchRows('sources').find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {unknown} oR8 Hodnota oR8 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR8=>oR8.origin_key===sOrigin2&&oR8.external_id===oSourceId):null;
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní média item v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord7 Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyMediaItem(oRecord7){
 const sTitle2=oRecord7.data?.title||oRecord7.data?.file_name||legacyIdentity(oRecord7);
 const sSource4=legacySourceFor(oRecord7),oSourceUrl=safeSourceUrl(oRecord7.data?.url||sSource4?.data?.url||'');
 const oLocal=oRecord7.media_path?researchMediaUrl(oRecord7.id):'';
 const sType5=oRecord7.data?.media_type||oRecord7.data?.form||fnTr("image");
 return fnHtml`<article class="hc-familytree-media-card">${researchMediaPreview(oRecord7)}<div class="hc-familytree-media-description"><strong>${fnEsc(sTitle2)}</strong><small>${
    fnEsc(legacyIdentity(oRecord7))} · ${fnEsc(sType5)}</small>${sSource4?fnHtml`<small>${fnEsc([sSource4.data?.archive,sSource4.data?.signatura,sSource4.data?.title].filter(Boolean).join(' · '))}</small>`:''}${
    oRecord7.data?.rights?fnHtml`<small>${fnTr("Rights")}: ${fnEsc(oRecord7.data.rights)}</small>`:''}<div class="hc-familytree-media-links">${oLocal?fnHtml`<a href="${fnEsc(oLocal)
    }" target="_blank" rel="noopener">${fnTr("Open saved scan / photograph")}</a>`:''}${oSourceUrl?fnHtml`<a href="${fnEsc(oSourceUrl)}" target="_blank" rel="noopener noreferrer">${
    fnTr("Open archival source")}</a>`:''}</div></div></article>`;
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní záznam stav v uživatelském rozhraní FamilyTree.
 * @param {object} oRecord8 Vstupní hodnota record; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyRecordStatus(oRecord8){
 // CZ: Archiv obsahuje více typů záznamů; stav úkolu a ověření tvrzení
 // jsou odlišné pojmy, filtr je ale smí prohledávat stejným výběrem.
 const oData3=oRecord8.data||{};
 return fnJournalNormalizeStatus(oData3.status||oData3.verification_status||oData3.research_status||'');
}
//*****************************************************************************
/**
 * @brief Zpracuje archivní výzkumný deník pohled v uživatelském rozhraní FamilyTree.
 * @param {string} sKind2 Vstupní hodnota kind; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function legacyJournalView(sKind2){
 const aAll2=(oState?.research||[]).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR9 Hodnota oR9 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR9=>sKind2==='media'?oR9.entity_type==='media':!['import_report','package','research'].includes(oR9.entity_type)).concat(sKind2==='archive'?legacyResearchTasks():[]);
 const aSources=researchRows('sources'),oMedia=researchRows('media');
 return fnHtml`<div class="hc-familytree-legacy-journal" data-legacy-view="${sKind2}">
 <p class="hc-familytree-hint">${sKind2==='media'?
    fnTr("Original scans and photos from imported archives. Thumbnails use protected Nextcloud storage. Remote links are never fetched automatically."):
    fnTr("Original P, F, Q, S and other IDs are read directly from saved research. Nothing is overwritten or duplicated.")}</p>
 <div class="hc-familytree-legacy-filters"><label>${fnTr("Search ID, person, archive signature, book or text")}<input type="search" data-legacy-search placeholder="${
    fnTr("For example P0027, F00274, Q0003, 12437…")}"></label><label>${fnTr("Person")}<select data-legacy-person><option value="">${fnTr("All persons")}</option>${legacyPersonOptions()
    }</select></label>${sKind2!=='media'?fnHtml`<label>${fnTr("Record type")}<select data-legacy-kind><option value="">${fnTr("All types")}</option>${
    [...new Set(aAll2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR10 Hodnota oR10 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR10=>oR10.entity_type))].sort().map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sType6 Hodnota sType6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sType6=>fnHtml`<option value="${fnEsc(sType6)}">${fnEsc(legacyKind({entity_type:sType6}))}</option>`).join('')}</select></label>`:''}${
    sKind2==='archive'?fnHtml`<label>${fnTr("Status / verification")}<select data-legacy-status>${journalStatusFilterOptions(aAll2.map(legacyRecordStatus))}</select></label>`:''}</div>
 ${sKind2==='archive'?fnHtml`<details class="hc-familytree-identity-legend"><summary>${fnTr("Meaning of identifiers and their history")}</summary><dl><div><dt>P</dt><dd>${
    fnTr("Person – original portable family-tree identifier")}</dd></div><div><dt>F</dt><dd>${fnTr("Individual claim about a person, relationship or event; variants remain separate")
    }</dd></div><div><dt>Q</dt><dd>${fnTr("Research task, status, attempts and next steps")}</dd></div><div><dt>S</dt><dd>${fnTr("Source or register with archive signature and metadata")
    }</dd></div><div><dt>C / M</dt><dd>${fnTr("Citation / media: scan, document, photograph")}</dd></div><div><dt>R / E</dt><dd>${
    fnTr("Relationship / event; original dataset identifier preserved")}</dd></div></dl><small>${
    fnTr("Record type from the original import determines meaning, not just the first letter. IDs are scoped to their origin_key. SQL IDs are not portable genealogy IDs.")}</small></details>`:''}
 <p class="hc-familytree-hint" data-legacy-count role="status"></p><div data-legacy-results class="hc-familytree-legacy-results"></div>
 ${sKind2==='media'?fnHtml`<p class="hc-familytree-hint">${aSources.length} ${fnTr("saved source descriptions")} · ${oMedia.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR11 Hodnota oR11 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR11=>oR11.media_path).length} ${fnTr("locally saved images")} · ${
    oMedia.length} ${fnTr("registered media")}</p><details><summary>${fnTr("Person photographs and attached documents")}</summary><div class="hc-familytree-media-grid">${
    (oState?.people||[]).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oP29 Hodnota oP29 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oP29=>oP29.photo_url).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP30 Hodnota oP30 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP30=>{const oU=personPhotoSource(oP30);return fnHtml`<article class="hc-familytree-media-card" data-media-native-person="${oP30.id}"><strong>${
    fnEsc((oP30.given_name+' '+oP30.surname).trim())}</strong>${oU?fnHtml`${new URL(oU,window.location.origin).origin===window.location.origin?fnHtml`<a class="hc-familytree-media-thumbnail" href="${fnEsc(oU)
    }" target="_blank" rel="noopener"><img src="${fnEsc(oU)}" loading="lazy" alt="${fnEsc((oP30.given_name+' '+oP30.surname).trim())}"></a>`:fnHtml`<button type="button" data-load-external-photo="${fnEsc(oU)
    }">${fnTr("Load external photo preview")}</button>`}<a href="${fnEsc(oU)}" target="_blank" rel="noopener noreferrer">${fnTr("Open person photograph")}</a>`:fnHtml`<small>${
    fnTr("Invalid or local photograph URL")}</small>`}</article>`}).join('')}${(oState?.documents||[]).filter(/** @h05-inline
 * @brief V běžném seznamu dokumentů nezobrazovat soukromé soubory galerie.
 * @param {object} oDoc Dokument rodokmenu.
 * @returns {boolean} True pro běžné dokumenty.
 */oDoc=>!isManagedPersonPhoto(oDoc)).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oDoc Hodnota oDoc předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oDoc=>fnHtml`<article class="hc-familytree-media-card" data-media-native-document="${oDoc.id
    }"><strong>${fnEsc(oDoc.title)}</strong><small>${fnEsc([oDoc.archive,oDoc.signature,oDoc.document_type].filter(Boolean).join(' · '))}</small>${oDoc.file_path?fnHtml`<a href="${
    fnEsc(documentFileUrl(oDoc))}" target="_blank" rel="noopener">${fnTr("Open document")}</a>`:''}</article>`).join('')}</div></details>`:''}
 </div>`;
}
//*****************************************************************************
/**
 * @brief Zpracuje legacy výzkumný deník v uživatelském rozhraní FamilyTree.
 * @param {object} oBody2 Vstupní hodnota body; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {string} sKind3 Vstupní hodnota kind; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function activateLegacyJournal(oBody2,sKind3){
 const hWidget=oBody2.querySelector('[data-legacy-view]');if(!hWidget)return;
 const aAll3=(oState?.research||[]).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR12 Hodnota oR12 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR12=>sKind3==='media'?oR12.entity_type==='media':!['import_report','package','research'].includes(oR12.entity_type)).concat(sKind3==='archive'?legacyResearchTasks():[]);
 const hSearch=hWidget.querySelector('[data-legacy-search]'),hPerson=hWidget.querySelector('[data-legacy-person]'),hType=hWidget.querySelector('[data-legacy-kind]'),
    hStatus=hWidget.querySelector('[data-legacy-status]'),hResults=hWidget.querySelector('[data-legacy-results]'),hCount=hWidget.querySelector('[data-legacy-count]');
 const oSaved2=journalSavedFilter(sKind3);if(oSaved2.search)hSearch.value=oSaved2.search;if(oSaved2.person)hPerson.value=oSaved2.person;if(hType&&oSaved2.type)hType.value=oSaved2.type;if(hStatus&&oSaved2.status)hStatus.value=oSaved2.status;
 /**
 * @brief Překreslí zobrazené výsledky podle aktuálního stavu.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnRender=()=>{
  const oNeedle=hSearch.value.trim().toLocaleLowerCase('cs'),nPersonId=Number(hPerson.value)||0,oSelectedType=hType?.value||'',oSelectedStatus=hStatus?.value||'';
  Object.assign(oSaved2,{search:hSearch.value,person:hPerson.value,type:oSelectedType,status:oSelectedStatus});
  const oPersonMedia=nPersonId&&sKind3==='media'?new Set(researchFor(nPersonId).media.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR13 Hodnota oR13 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR13=>oR13.id)):null;
  const aMatching=aAll3.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR14 Hodnota oR14 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR14=>{
   if(oSelectedType&&oR14.entity_type!==oSelectedType)return false;
   if(oSelectedStatus&&legacyRecordStatus(oR14)!==oSelectedStatus)return false;
   if(oNeedle&&!legacyRecordText(oR14).includes(oNeedle))return false;
   if(nPersonId){
    if(oPersonMedia)return oPersonMedia.has(oR14.id);
    if(oR14.entity_type==='research'){
     const oRefs2=importedPersonIds(nPersonId);
     if(!oR14.native_person_ids?.includes(nPersonId)&&!(oR14.data?.target_person_ids||[]).some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {string} sId29 Hodnota sId29 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sId29=>oRefs2.has(oR14.origin_key+'/'+sId29)))return false;
    }else if(legacyPersonNativeId(oR14)!==nPersonId)return false;
   }
   return true;
  });
  const aShown=aMatching.slice(0,sKind3==='media'?60:120);
  // CZ: Při filtraci podle osoby omezit také její fotografie a dokumenty.
  if(sKind3==='media'){
   const oLinkedDocuments=nPersonId?new Set(docsFor('person',nPersonId).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oDoc2 Hodnota oDoc2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oDoc2=>+oDoc2.id)):null;
   hWidget.querySelectorAll('[data-media-native-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oItem6 Hodnota oItem6 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oItem6=>{oItem6.hidden=!!nPersonId&&+oItem6.dataset.mediaNativePerson!==nPersonId});
   hWidget.querySelectorAll('[data-media-native-document]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oItem7 Hodnota oItem7 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oItem7=>{oItem7.hidden=!!oLinkedDocuments&&!oLinkedDocuments.has(+oItem7.dataset.mediaNativeDocument)});
  }
  hCount.textContent=`${fnTr("Found")}: ${aMatching.length} · ${fnTr("Shown")}: ${aShown.length} / ${aAll3.length}`;
  hResults.innerHTML=aShown.length?(sKind3==='media'?fnHtml`<div class="hc-familytree-media-grid">${aShown.map(legacyMediaItem).join('')}</div>`:aShown.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR15 Hodnota oR15 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR15=>{
   const oD3=oR15.data||{},sName3=oD3.preferred_name||oD3.title||oD3.raw_value||oD3.question||oD3.value||oD3.name||oD3.file_name||oD3.transcription||oD3.full_text||'';
   const sId30=legacyIdentity(oR15),oPersonId=legacyPersonNativeId(oR15),sSource5=legacySourceFor(oR15),sUrl3=safeSourceUrl(oD3.url||sSource5?.data?.url||'');
   return fnHtml`<article class="hc-familytree-journal-item"><div class="hc-familytree-journal-item-head"><strong>${fnEsc(sId30)} · ${fnEsc(legacyKind(oR15))}</strong><small>${fnEsc(oR15.origin_key)
    }</small></div><p>${fnEsc(String(sName3).slice(0,600))}</p>${oR15.entity_type==='research'?fnHtml`<small>${fnTr("Status")}: ${fnEsc(fnTr(oJournalStatusNames[oD3.status]||oD3.status||'—'))}${
    oD3.checkpoint?' · '+fnEsc(oD3.checkpoint):''}</small>${oD3.attempts?fnHtml`<p>${fnTr("Search attempts")}: ${fnEsc(oD3.attempts)}</p>`:''}${oD3.result?fnHtml`<p>${fnTr("Outcome")}: ${fnEsc(oD3.result)}</p>`:''}${
    oD3.next_step?fnHtml`<p>${fnTr("Next step")}: ${fnEsc(oD3.next_step)}</p>`:''}`:''}${oD3.verification_status?fnHtml`<small>${fnEsc(oD3.verification_status)}${
    oD3.confidence_percent==null?'':' · '+fnEsc(oD3.confidence_percent)+' %'}</small>`:''}${oD3.locator?fnHtml`<small>${fnEsc(oD3.locator)}</small>`:''}${sSource5?fnHtml`<small>${
    fnEsc([sSource5.data?.archive,sSource5.data?.signatura,sSource5.data?.title].filter(Boolean).join(' · '))}</small>`:''}${sUrl3?fnHtml`<a href="${fnEsc(sUrl3)}" target="_blank" rel="noopener noreferrer">${
    fnTr("Open source document")}</a>`:''}${oPersonId?fnHtml`<button type="button" data-legacy-open-person="${oPersonId}">${fnTr("Open person")}</button>`:''}${
    oR15.entity_type==='research_facts'?fnHtml`<details><summary>${fnTr("Original claim")}</summary><p>${fnEsc(oD3.original_text||'')}</p></details>`:''}</article>`;
  }).join('')):fnHtml`<p class="hc-familytree-hint">${fnTr("No matching records.")}</p>`;
  hResults.querySelectorAll('[data-legacy-open-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oBtn2 Hodnota oBtn2 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oBtn2=>oBtn2.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>personDetail(+oBtn2.dataset.legacyOpenPerson));
 };
 hWidget.querySelectorAll('[data-load-external-photo]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hButton5 Hodnota hButton5 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hButton5=>hButton5.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{
  const sUrl4=safeSourceUrl(hButton5.dataset.loadExternalPhoto);if(!sUrl4)return;
  // CZ: Externí web se kontaktuje pouze na výslovné kliknutí uživatele.
  const hImg=document.createElement('img');hImg.loading='lazy';hImg.referrerPolicy='no-referrer';hImg.alt=fnTr("Photograph preview");hImg.src=sUrl4;
  const hLink=document.createElement('a');hLink.href=sUrl4;hLink.target='_blank';hLink.rel='noopener noreferrer';hLink.className='hc-familytree-media-thumbnail';hLink.append(hImg);hButton5.replaceWith(hLink);
 });
 hSearch.oninput=fnRender;hPerson.onchange=fnRender;if(hType)hType.onchange=fnRender;if(hStatus)hStatus.onchange=fnRender;fnRender();
}

//*****************************************************************************
/**
 * @brief Zpracuje for v uživatelském rozhraní FamilyTree.
 * @param {number} nId25 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function researchFor(nId25){
 const aIds8=importedPersonIds(nId25);
 /**
 * @brief Zjistí podmínku has person používanou při zpracování rodokmenu.
 * @param {unknown} oR16 Kontextová hodnota oR16 potřebná pro daný výpočet.
 * @param {string} sValue14 Textový parametr sValue14 předaný operaci.
 * @returns {boolean} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnHasPerson=(oR16,sValue14)=>String(sValue14||'').split('|').some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {string} sX Hodnota sX předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sX=>aIds8.has(oR16.origin_key+'/'+sX));
 const aRelationships3=researchRows('relationships').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR17 Hodnota oR17 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR17=>fnHasPerson(oR17,oR17.data.person1_id)||fnHasPerson(oR17,oR17.data.person2_id));
 const oRels=new Set(aRelationships3.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR18 Hodnota oR18 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR18=>oR18.origin_key+'/'+oR18.external_id));
 const aEvents=researchRows('events').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR19 Hodnota oR19 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR19=>fnHasPerson(oR19,oR19.data.person_id));
 const oEventIds=new Set(aEvents.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR20 Hodnota oR20 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR20=>oR20.origin_key+'/'+oR20.external_id));
 const aFamilies=researchRows('families').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR21 Hodnota oR21 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR21=>oR21.data.parent_ids?.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {number} nX15 Hodnota nX15 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX15=>fnHasPerson(oR21,nX15))||oR21.data.child_ids?.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {number} nX16 Hodnota nX16 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX16=>fnHasPerson(oR21,nX16)));
 const aFamilyIds=new Set(aFamilies.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR22 Hodnota oR22 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR22=>oR22.origin_key+'/'+oR22.external_id));
 const aResearchFacts=researchRows('research_facts').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR23 Hodnota oR23 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR23=>oR23.data.owner_type==='event'?oEventIds.has(oR23.origin_key+'/'+oR23.data.owner_id):oR23.data.owner_type==='family'?
    aFamilyIds.has(oR23.origin_key+'/'+oR23.data.owner_id):oR23.data.owner_type==='person'&&fnHasPerson(oR23,oR23.data.owner_id));
 const oFactIds=new Set(aResearchFacts.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR24 Hodnota oR24 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR24=>oR24.origin_key+'/'+oR24.external_id));
 /**
 * @brief Zjistí související záznamy pro vykreslení vazeb v rodokmenu.
 * @param {unknown} oR25 Kontextová hodnota oR25 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnLinked=oR25=>oR25.data.linked_entity_type==='event'?oEventIds.has(oR25.origin_key+'/'+oR25.data.linked_entity_id):oR25.data.linked_entity_type==='family'?
    aFamilyIds.has(oR25.origin_key+'/'+oR25.data.linked_entity_id):oR25.data.linked_entity_type==='research_facts'?oFactIds.has(oR25.origin_key+'/'+oR25.data.linked_entity_id):
    oR25.data.linked_entity_type==='person'&&fnHasPerson(oR25,oR25.data.linked_entity_id);
 const aCitations=researchRows('citations').filter(fnLinked);
 const oCitationIds=new Set(aCitations.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR26 Hodnota oR26 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR26=>oR26.origin_key+'/'+oR26.external_id));
 const oSourceIds=new Set(aCitations.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR27 Hodnota oR27 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR27=>oR27.origin_key+'/'+oR27.data.source_id));
 const aNoteLinks=researchRows('note_links').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR28 Hodnota oR28 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR28=>oR28.data.owner_type==='event'?oEventIds.has(oR28.origin_key+'/'+oR28.data.owner_id):oR28.data.owner_type==='family'?
    aFamilyIds.has(oR28.origin_key+'/'+oR28.data.owner_id):oR28.data.owner_type==='person'&&fnHasPerson(oR28,oR28.data.owner_id));
 const oNoteIds=new Set(aNoteLinks.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR29 Hodnota oR29 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR29=>oR29.origin_key+'/'+oR29.data.note_id));
 return {
  people:researchRows('persons').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR30 Hodnota oR30 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR30=>aIds8.has(oR30.origin_key+'/'+oR30.external_id)),
  relationships: aRelationships3,families: aFamilies,researchFacts: aResearchFacts,
  facts:researchRows('facts').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR31 Hodnota oR31 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR31=>oR31.data.subject_type==='relationship'?oRels.has(oR31.origin_key+'/'+oR31.data.subject_id):fnHasPerson(oR31,oR31.data.subject_id)),
  events: aEvents,
  citations: aCitations,
  media:researchRows('media').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR32 Hodnota oR32 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR32=>fnLinked(oR32)||oCitationIds.has(oR32.origin_key+'/'+oR32.data.citation_id)||oSourceIds.has(oR32.origin_key+'/'+oR32.data.source_id)),
  tasks:legacyResearchTasks().filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR33 Hodnota oR33 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR33=>oR33.native_person_ids?.includes(+nId25)||oR33.data.target_person_ids?.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {number} nX17 Hodnota nX17 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX17=>fnHasPerson(oR33,nX17))||researchRows('notes').some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {number} nN7 Hodnota nN7 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nN7=>
    nN7.origin_key===oR33.origin_key&&nN7.data.xref===oR33.data.snote_xref&&oNoteIds.has(nN7.origin_key+'/'+nN7.external_id))),
  notes:researchRows('notes').filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR34 Hodnota oR34 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR34=>oNoteIds.has(oR34.origin_key+'/'+oR34.external_id))
 };
}
//*****************************************************************************
/**
 * @brief Zpracuje detail v uživatelském rozhraní FamilyTree.
 * @param {number} nId26 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function researchDetail(nId26){
 const oOwn=researchFor(nId26);if(!oOwn.people.length)return;
 const oSourceMap=new Map(researchRows('sources').map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR35 Hodnota oR35 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR35=>[oR35.origin_key+'/'+oR35.external_id,oR35]));
 /**
 * @brief Vytvoří textový popisek source label pro zobrazení v genealogickém rozhraní.
 * @param {string} sKey10 Textový parametr sKey10 předaný operaci.
 * @param {string} sOrigin3 Textový parametr sOrigin3 předaný operaci.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnSourceLabel=(sKey10,sOrigin3)=>{const oS5=oSourceMap.get(sOrigin3+'/'+sKey10);return oS5?fnHtml`<small>${fnEsc(oS5.data.title||sKey10)}${oS5.data.signatura?' · '+fnEsc(oS5.data.signatura):''}\
</small>`:sKey10?fnHtml`<small>${fnEsc(sKey10)}</small>`:''};
 /**
 * @brief Vytvoří textový popisek status pro zobrazení v genealogickém rozhraní.
 * @param {unknown} oR36 Kontextová hodnota oR36 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnStatus=(oR36)=>fnHtml`<small>${fnEsc(fnTr(oR36.data.verification_status||'neověřeno'))}${oR36.data.confidence_percent==null?'':' · '+fnEsc(oR36.data.confidence_percent)+' %'}</small>`;
 const hSection=document.createElement('section');hSection.className='hc-familytree-research';
 hSection.innerHTML=fnHtml`<h3>${fnTr("Archived person records")} · ${fnEsc(oOwn.people.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP31 Hodnota oP31 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP31=>oP31.external_id).join(', '))}</h3><p class="hc-familytree-hint">${
    fnTr("Each claim is preserved separately, including conflicting variants. Search for P, F, Q and other IDs in the Research Journal.")}</p>
 <details><summary>${fnTr("Relationships and variants")} (${oOwn.relationships.length})</summary>${oOwn.relationships.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR37 Hodnota oR37 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR37=>
   fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR37.data.relationship_type)} · ${fnEsc(oR37.external_id)}</b>${fnStatus(oR37)}${fnSourceLabel(oR37.data.source_id,
   oR37.origin_key)}<small>${oR37.native_id&&oState.relationships.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {number} nX18 Hodnota nX18 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX18=>+nX18.id===+oR37.native_id)?fnTr("Shown in tree"):fnTr("Research variant without a graph link")}</small>${oR37.data.notes?fnHtml`<p>${
    fnEsc(oR37.data.notes)}</p>`:''}</div>`).join('')}</details>
 <details><summary>${fnTr("Assertions")} (${oOwn.facts.length})</summary>${oOwn.facts.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR38 Hodnota oR38 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR38=>fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR38.data.predicate)}:</b> ${fnEsc(oR38.data.value)
    }${fnStatus(oR38)}${fnSourceLabel(oR38.data.source_id,
   oR38.origin_key)}${oR38.data.citation_detail?fnHtml`<small>${fnEsc(oR38.data.citation_detail)}</small>`:''}${oR38.data.notes?fnHtml`<small>${fnEsc(oR38.data.notes)}</small>`:''}</div>`).join('')}</details>
 <details open><summary>${fnTr("Research claims F")} (${oOwn.researchFacts.length})</summary>${oOwn.researchFacts.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR39 Hodnota oR39 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR39=>
   fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR39.data.external_fact_id)} · ${fnEsc(oR39.data.fact_type)}:</b> ${fnEsc(oR39.data.raw_value)}${fnStatus(oR39)}${
    oR39.data.normalized_value?fnHtml`<small>${fnTr("Normalized:")} ${fnEsc(oR39.data.normalized_value)}</small>`:''}${fnSourceLabel(oR39.data.source_id,
   oR39.origin_key)}${oR39.data.locator?fnHtml`<small>${fnEsc(oR39.data.locator)}</small>`:''}<details><summary>Original text</summary><p>${fnEsc(oR39.data.original_text)}</p></details></div>`).join('')}</details>
 <details><summary>${fnTr("Events and provenance")} (${oOwn.events.length})</summary>${oOwn.events.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR40 Hodnota oR40 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR40=>
   fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR40.data.event_type)}</b> · ${fnEsc(oR40.data.date_value)} · ${fnEsc(oR40.data.place)}${fnStatus(oR40)}${fnSourceLabel(oR40.data.source_id,
   oR40.origin_key)}${oR40.data.description?fnHtml`<small>${fnEsc(oR40.data.description)}</small>`:''}</div>`).join('')}</details>
 <details><summary>${fnTr("Citations")} (${oOwn.citations.length})</summary>${oOwn.citations.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR41 Hodnota oR41 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR41=>fnHtml`<div class="hc-familytree-research-row">${fnSourceLabel(oR41.data.source_id,
   oR41.origin_key)}<small>${fnEsc(oR41.data.locator)}${oR41.data.quay!==''&&oR41.data.quay!=null?' · QUAY '+fnEsc(oR41.data.quay):''}</small><p>${fnEsc(oR41.data.transcription)}</p>${oR41.data.notes?fnHtml`<small>${
    fnEsc(oR41.data.notes)}</small>`:''}</div>`).join('')}</details>
 <details open><summary>${fnTr("Images and documents")} (${oOwn.media.length})</summary>${oOwn.media.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR42 Hodnota oR42 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR42=>{const oU2=safeSourceUrl(oR42.data.url);
    return fnHtml`<div class="hc-familytree-research-row hc-familytree-person-media-row">${researchMediaPreview(oR42)}<div>${oR42.media_path?fnHtml`<a href="${fnEsc(researchMediaUrl(oR42.id))
    }" target="_blank" rel="noopener"><b>${fnEsc(oR42.data.title||oR42.data.file_name)}</b> ↗</a>`:oU2?fnHtml`<a href="${fnEsc(oU2)}" target="_blank" rel="noopener noreferrer"><b>${
    fnEsc(oR42.data.title||oR42.data.file_name)}</b> ↗</a>`:fnHtml`<b>${fnEsc(oR42.data.title||oR42.data.file_name)}</b> · ${
    oR42.data.supported===false?fnTr("preserved in the original archive"):fnTr("file not yet available")}`}<small>${fnEsc(oR42.data.file_name)} · ${fnEsc(oR42.data.rights||'')}</small>${
    fnSourceLabel(oR42.data.source_id,oR42.origin_key)}</div></div>`}).join('')}</details>
 ${oOwn.tasks.length?fnHtml`<details><summary>${fnTr("Research tasks Q")} (${oOwn.tasks.length})</summary><button type="button" data-person-open-tasks="${nId26}">${
    fnTr("Open this person's tasks in journal")}</button>${oOwn.tasks.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR43 Hodnota oR43 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR43=>fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR43.data.external_task_id||oR43.external_id)} · ${fnEsc(oR43.data.status)
    } · ${fnEsc(oR43.data.checkpoint)}</b><p>${fnEsc(oR43.data.title||oR43.data.question)}</p><small>${fnEsc(oR43.data.next_step)}</small><small>${fnEsc(oR43.data.target_text||'')}</small></div>`).join('')}</details>`:''}
 <details><summary>${fnTr("Notes")} (${oOwn.notes.length})</summary>${oOwn.notes.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR44 Hodnota oR44 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR44=>fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR44.data.xref||'NOTE')} · ${
    fnEsc(oR44.data.kind||'other')}</b><p>${fnEsc(oR44.data.full_text)}</p>${fnSourceLabel(oR44.data.source_links?.[0],oR44.origin_key)}</div>`).join('')}</details>`;
 fnValue('hc-familytree-modal-body').querySelector('.hc-familytree-tabs')?.append(hSection);
}
//*****************************************************************************
/**
 * @brief Importuje report markup v uživatelském rozhraní FamilyTree.
 * @param {object} oReport Vstupní hodnota report; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function importReportMarkup(oReport){
 /**
 * @brief Spočítá součet položek ve zpracovávané kolekci.
 * @param {unknown[]} aValues5 Kolekce aValues5 se zpracovávanými záznamy.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnTotal=aValues5=>Object.values(aValues5||{}).reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum5 Hodnota oSum5 předaná callbacku.
 * @param {number} nCount2 Hodnota nCount2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum5,nCount2)=>oSum5+(+nCount2||0),0);
 const oCreated=oReport.created||{},oUnchanged=fnTotal(oReport.unchanged),oUpdated=fnTotal(oReport.updated),oRetained=fnTotal(oReport.removed_retained),oMissing=oReport.missing_media||[],oWarnings=oReport.warnings||[];
 return fnHtml`<div class="hc-familytree-import-report"><p><b>${fnTr("Status: import complete")}</b>${oReport.completed_at?' · '+fnEsc(new Date(oReport.completed_at).toLocaleString()):''}</p>
 <p><b>${fnTr("New people:")}</b> ${+oCreated.persons||0} · <b>${fnTr("New relationships:")}</b> ${+oCreated.relationships||0} · <b>${fnTr("Other new records:")}</b> ${
    Math.max(0,fnTotal(oCreated)-(+oCreated.persons||0)-(+oCreated.relationships||0))}</p>
 <p>${fnTr("Unchanged:")} ${oUnchanged} · ${fnTr("Updated:")} ${oUpdated} · ${fnTr("Retained from the previous version in the archive:")} ${oRetained} · ${fnTr("Images saved:")} ${+oReport.media_stored||0}</p>
 <p>${fnTr("Data validation:")} ${Object.entries(oReport.counts||{}).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sKey11,sValue15] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sKey11,sValue15])=>fnHtml`${fnEsc(sKey11)} ${+sValue15||0}`).join(' · ')} · ${fnTr("Unknown notes:")} ${+oReport.unknown_notes||0} · ${
    fnTr("Conflicting relationships and claims:")} ${+oReport.variants||0}</p>
 <p><b>${fnTr("The tree now contains:")}</b> ${+oReport.tree_people||0} ${fnTr("people and")} ${+oReport.tree_relationships||0} ${fnTr("displayed relationships.")}</p>
 ${oReport.tree_people>1&&!oReport.tree_relationships?fnHtml`<p class="hc-familytree-import-warning">${
    fnTr("People were saved, but no links are displayed. Check whether the GEDCOM has FAM families and review the research relationship variants.")}</p>`:''}
 ${oRetained?fnHtml`<p class="hc-familytree-import-warning">${fnTr("Records absent from the new file were preserved. Removing them requires manual review.")}</p>`:''}
 ${oReport.backup_path?fnHtml`<p><a href="${fnEsc(importSourceUrl(oReport.backup_path))}" target="_blank" rel="noopener">${fnTr("Open the archived source file in Files")} ↗</a></p>`:''}
 ${oMissing.length?fnHtml`<details><summary>${fnTr("Missing images")} (${oMissing.length})</summary><ul>${oMissing.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sName4 Hodnota sName4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sName4=>fnHtml`<li>${fnEsc(sName4)}</li>`).join('')}</ul></details>`:''}
 ${oWarnings.length?fnHtml`<details><summary>${fnTr("Warnings")} (${oWarnings.length})</summary><ul>${oWarnings.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sMessage2 Hodnota sMessage2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sMessage2=>fnHtml`<li>${fnEsc(fnTrServer(sMessage2))}</li>`).join('')}</ul></details>`:''}</div>`;
}
//*****************************************************************************
/**
 * @brief Zobrazí import report v uživatelském rozhraní FamilyTree.
 * @param {object} oReport2 Vstupní hodnota report; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function showImportReport(oReport2){openModal(fnTr("Import result"),importReportMarkup(oReport2)+fnLoc("<p><button id=\"hc-familytree-show-research\" type=\"button\">Open research records</button></p>"));
 fnValue('hc-familytree-show-research').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>openResearchJournal('archive')}
//*****************************************************************************
/**
 * @brief Zpracuje overview v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function researchOverview(){
 const aRecords2=(oState.research||[]).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR45 Hodnota oR45 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR45=>oR45.entity_type!=='import_report'),aSources2=researchRows('sources'),oPlaces=researchRows('places'),aTasks2=researchRows('research'),
    oPackages=researchRows('package'),oReports=researchRows('import_report'),oNotes=researchRows('notes'),oFacts=researchRows('research_facts'),oMedia2=researchRows('media');
 openModal(fnTr("Research records"),fnHtml`<div class="hc-familytree-research"><p>${aRecords2.length} ${fnTr("source records")}; ${researchRows('facts').length} ${fnTr("of standard claims")}; ${
    oFacts.length} ${fnTr("of research claims")}. ${fnTr("Conflicting variants are kept separately.")}</p>
 ${oPackages.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR46 Hodnota oR46 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR46=>fnHtml`<p><b>${fnEsc(oR46.origin_key)}</b> · ${fnEsc(oR46.data.format||'výzkumný archiv')}</p>`).join('')}
 ${oReports.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR47 Hodnota oR47 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR47=>fnHtml`<details open><summary>${fnTr("Last import of set")} ${fnEsc(oR47.origin_key)}</summary>${importReportMarkup(oR47.data)}</details>`).join('')}
 <details open><summary>${fnTr("Sources")} (${aSources2.length})</summary>${aSources2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR48 Hodnota oR48 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR48=>{const oU3=safeSourceUrl(oR48.data.url);
   return fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR48.external_id)} · ${fnEsc(oR48.data.title)}</b><small>${fnEsc([oR48.data.archive,
   oR48.data.fond,oR48.data.signatura,oR48.data.page,oR48.data.scan].filter(Boolean).join(' · '))}</small>${oU3?fnHtml`<a href="${fnEsc(oU3)}" target="_blank" rel="noopener noreferrer">${
    fnTr("Open source document")} ↗</a>`:''}</div>`}).join('')}</details>
 <details><summary>${fnTr("Media")} (${oMedia2.length})</summary>${oMedia2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR49 Hodnota oR49 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR49=>{const oU4=oR49.media_path?researchMediaUrl(oR49.id):safeSourceUrl(oR49.data.url);
   return fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR49.data.title||oR49.data.file_name)}</b><small>${fnEsc(oR49.data.file_name)} · ${fnEsc(oR49.data.form||'')} · ${fnEsc(oR49.data.rights||'')
    }</small>${oU4?fnHtml`<a href="${fnEsc(oU4)}" target="_blank" rel="noopener noreferrer">Open ↗</a>`:''}</div>`}).join('')}</details>
 <details><summary>${fnTr("Research claims")} (${oFacts.length})</summary>${oFacts.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR50 Hodnota oR50 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR50=>fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR50.data.external_fact_id||oR50.external_id)} · ${
    fnEsc(oR50.data.fact_type)}</b><p>${fnEsc(oR50.data.raw_value)}</p><small>${fnEsc(oR50.data.verification_status)}${oR50.data.locator?' · '+fnEsc(oR50.data.locator):''}</small></div>`).join('')}</details>
 <details><summary>${fnTr("Places")} (${oPlaces.length})</summary>${oPlaces.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR51 Hodnota oR51 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR51=>fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR51.data.catalog_id||oR51.external_id)} · ${fnEsc(oR51.data.name)
    }</b><small>${fnEsc([oR51.data.current_municipality,
   oR51.data.district,oR51.data.region,oR51.data.country].filter(Boolean).join(' · '))}</small><small>${fnEsc(oR51.data.historical_names||'')}</small><details><summary>Original text</summary><p>${
    fnEsc(oR51.data.original_text||'')}</p></details></div>`).join('')}</details>
 <details><summary>${fnTr("Research tasks")} (${aTasks2.length})</summary>${aTasks2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR52 Hodnota oR52 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR52=>fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR52.data.external_task_id||oR52.external_id)} · ${
    fnEsc(oR52.data.checkpoint)} · ${fnEsc(oR52.data.status)}</b><p>${fnEsc(oR52.data.title||oR52.data.question)}</p><small>${fnEsc(oR52.data.attempts||'')} · ${fnEsc(oR52.data.result||'')}</small><small>${
    fnEsc(oR52.data.next_step)}</small><small>${fnEsc(oR52.data.target_text||'')}</small></div>`).join('')}</details>
 <details><summary>${fnTr("Notes / other research data")} (${oNotes.length})</summary>${oNotes.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR53 Hodnota oR53 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR53=>fnHtml`<div class="hc-familytree-research-row"><b>${fnEsc(oR53.data.xref||'NOTE')} · ${
    fnEsc(oR53.data.kind||'other')}</b><p>${fnEsc(oR53.data.full_text)}</p></div>`).join('')}</details></div>`);
}
const oSystemEventTitles=new Set(['Narození','Svatba','Křest','Úmrtí','Povolání','Událost']);
/**
 * @brief Vytvoří textový popisek event title pro zobrazení v genealogickém rozhraní.
 * @param {string} sValue16 Textový parametr sValue16 předaný operaci.
 * @returns {string} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnEventTitle=sValue16=>oSystemEventTitles.has(sValue16)?fnTr(sValue16):sValue16;
//*****************************************************************************
/**
 * @brief Zpracuje detail v uživatelském rozhraní FamilyTree.
 * @param {number} nId27 Vstupní hodnota id; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function personDetail(nId27){
 if(!byId(nId27))return;
 nActivePersonId=nId27;bPersonExplicitlySelected=true;
 const oP32=byId(nId27),aSiblings=siblingsOf(nId27),aEv=oState.events.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX19 Hodnota nX19 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX19=>+nX19.person_id===nId27),oDocs=docsFor('person',nId27).filter(/** @h05-inline
 * @brief Nezobrazovat fotografické záznamy mezi obecnými dokumenty osoby.
 * @param {object} oDocument Záznam dokumentu.
 * @returns {boolean} True pro běžný dokument.
 */oDocument=>!isManagedPersonPhoto(oDocument)),aRels=oState.relationships.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX20 Hodnota nX20 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX20=>
    +nX20.person1_id===nId27||+nX20.person2_id===nId27);bSelected=nId27;const oImportedPhoto=researchFor(nId27).media.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {unknown} oR54 Hodnota oR54 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR54=>oR54.data.media_type==='person_photo'&&(oR54.media_path||safeSourceUrl(oR54.data.url)));
    const oPortrait=personPhotoSource(oP32)||(oImportedPhoto?.media_path?researchMediaUrl(oImportedPhoto.id):safeSourceUrl(oImportedPhoto?.data.url||''));
    openModal((oP32.given_name+' '+oP32.surname).trim(),fnHtml`<div class="hc-familytree-detail"><div class="hc-familytree-person-actions"><button type="button" id="hc-familytree-open-classic">🌳 ${fnTr("Classic tree")}</button><button type="button" id="hc-familytree-open-radial">◎ ${fnTr("Circular ancestors")}</button><button type="button" id="hc-familytree-open-person-journal">📖 ${fnTr("Research journal")}</button><button type="button" id="hc-familytree-open-person-home">⌂ ${fnTr("Return to starting person")}</button></div>${
    oState.canEdit?fnLoc(("<div class=\"hc-familytree-person-actions\"><button type=\"button\" id=\"hc-familytree-edit-person\" " +
    "class=\"primary\">✏️ Edit name and details</button><button type=\"button\" " +
    "id=\"hc-familytree-add-child\">＋ Add child</button><button type=\"button\" " +
    "id=\"hc-familytree-set-parents\">⇧ Nastavit rodiče</button><button type=\"button\" id=\"hc-familytree-add-sibling\">＋ Add sibling</button></div>")):
    ''}<div class="hc-familytree-profile">${oPortrait?fnHtml`<img src="${fnEsc(oPortrait)}">`:fnLoc('<span>👤</span>')}<div><b>${fnEsc(years(oP32))}</b><p>${fnEsc(oP32.birth_place)}</p><p>${fnEsc(oP32.occupation)
    }</p></div></div>${personPhotoReadOnlyHtml(oP32)}<div id="hc-familytree-note-preview" class="hc-familytree-notes"></div><div class="hc-familytree-tabs"><h3>Relationships</h3>${
    aRels.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR55 Hodnota oR55 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR55=>fnHtml`<div class="hc-familytree-row"><span>${oR55.type==='parent'?(+oR55.person2_id===nId27?fnTr("Parent"):fnTr("Child")):fnTr("Partnership")}: <b>${
    fnEsc((/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{const nX21=byId(+oR55.person1_id===nId27?oR55.person2_id:oR55.person1_id);return nX21?(nX21.given_name+' '+nX21.surname):''})())}</b><small>${docsFor('relation',oR55.id).length} ${fnTr("documents")
    }</small></span>${['parent','partner'].includes(oR55.type)?`<button type="button" data-parent-review-id="${Number(oR55.id)}" title="${fnEsc(fnTr(oR55.type==='partner'?'Partnership verification':'Parent link verification'))}">${parentLinkStatusMarkup(Number(oR55.id))}</button>`:''}${oState.canEdit?fnHtml`<button data-del-rel="${oR55.id}">×</button>`:''}</div>`).join('')||fnLoc("<p>No relationships yet.</p>")}${
    `<h4>${fnEsc(fnTr('Siblings'))}</h4>`+
    (aSiblings.length?aSiblings.map(/** @h05-inline
     * @brief Vytvoří odkaz na sourozence ze stejných rodičovských vazeb.
     * @param {object} oSibling Jedna sourozenecká osoba.
     * @returns {string} Klikatelný přístupný odkaz.
     */oSibling=>`<div class="hc-familytree-row"><button type="button" data-open-sibling="${Number(oSibling.id)}">${fnEsc((oSibling.given_name+' '+oSibling.surname).trim())}</button></div>`).join(''):`<p>${fnEsc(fnTr('No siblings recorded.'))}</p>`)+
    (oState.canEdit?fnLoc("<button id=\"hc-familytree-add-rel\">＋ Add relationship</button>"):'')}<h3>Events</h3>${aEv.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX22 Hodnota nX22 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX22=>fnHtml`<div class="hc-familytree-row"><span><b>${
    fnEsc(fnEventTitle(nX22.title||nX22.type))}</b><small>${fnEsc(nX22.event_date)} · ${fnEsc(nX22.place)} · ${docsFor('event',nX22.id).length} ${fnTr("documents")}</small></span>${
    oState.canEdit?fnHtml`<button data-del-event="${nX22.id}">×</button>`:''}</div>`).join('')}${oState.canEdit?fnLoc("<button id=\"hc-familytree-add-event\">＋ Add event</button>"):''
    }<h3>Documents</h3>${oDocs.map(documentRow).join('')||fnLoc("<p>No documents yet.</p>")}${oState.canEdit?fnLoc("<button id=\"hc-familytree-add-doc\">＋ Attach document</button>"):''
    }</div></div>`);fnValue('hc-familytree-note-preview').replaceChildren(oCore.editor.render(oP32.notes||fnTr("No notes")));researchDetail(nId27);
 // CZ: Přechody z detailu zachovávají vybranou osobu; pouze domeček resetuje vývod.
 fnValue('hc-familytree-open-classic').onclick=/** @h05-inline
  * @brief Přepne z podrobností osoby na klasický strom.
  * @returns {void} Zavře dialog a vykreslí strom.
  */()=>{closeModal();void setRadialView(false)};
 fnValue('hc-familytree-open-radial').onclick=/** @h05-inline
  * @brief Otevře kruhový rodokmen s vybranou osobou jako středem.
  * @returns {void} Zavře dialog a zobrazí kruhovou navigaci.
  */()=>{closeModal();void setRadialView(true,nId27)};
 fnValue('hc-familytree-open-person-home').onclick=/** @h05-inline
  * @brief Vrátí z detailu na výchozího potomka a uložené zobrazení.
  * @returns {void} Zavře dialog a obnoví počáteční pohled.
  */()=>{closeModal();homeTreeView()};
 fnValue('hc-familytree-open-person-journal').onclick=/** @h05-inline
  * @brief Otevře výzkumný deník s filtrem na aktuální osobu.
  * @returns {void} Zobrazí záznamy oprávněného rodokmenu.
  */()=>{void openResearchJournal('archive',nId27)};
 const hPersonArchive=fnValue('hc-familytree-modal-body').querySelector('.hc-familytree-research');
 if(hPersonArchive){hPersonArchive.insertAdjacentHTML('afterbegin',fnHtml`<button type="button" id="hc-familytree-person-open-journal">${
    fnTr("Open all research records for this person in the journal")}</button>`);fnValue('hc-familytree-person-open-journal').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>openResearchJournal('archive',nId27)}
 fnValue('hc-familytree-modal-body').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE21 Hodnota oE21 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE21=>{const hReview=oE21.target.closest('[data-parent-review-id]');if(hReview)return parentLinkVerificationForm(Number(hReview.dataset.parentReviewId),nId27);const hSibling=oE21.target.closest('[data-open-sibling]');if(hSibling)return personDetail(Number(hSibling.dataset.openSibling));if(oE21.target.closest('[data-person-open-tasks]'))return openResearchJournal('tasks',nId27);const hEdit=oE21.target.closest('[data-edit-doc]');
    if(hEdit)return docForm(oP32,oState.documents.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {number} nX23 Hodnota nX23 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX23=>+nX23.id===+hEdit.dataset.editDoc));let sPath4;if(oE21.target.dataset.delRel)sPath4='/api/relationships/'+oE21.target.dataset.delRel;
    if(oE21.target.dataset.delEvent)sPath4='/api/events/'+oE21.target.dataset.delEvent;if(oE21.target.dataset.delDoc&&await fnConfirmDialog({title:fnTr("Remove document from the family tree?"),
    message:fnTr("The original Nextcloud file will be kept."),confirmLabel:fnTr("Remove"),cancelLabel:fnTr("Cancel"),danger:true}))sPath4='/api/documents/'+oE21.target.dataset.delDoc;
    if(sPath4){await fnApi(sPath4,{method:'DELETE'});await selectTree(nCurrent);personDetail(nId27)}};if(oState.canEdit){fnValue('hc-familytree-edit-person').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>personForm(oP32);
    fnValue('hc-familytree-add-child').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>childForm(oP32);fnValue('hc-familytree-set-parents').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>parentsForm(oP32);fnValue('hc-familytree-add-sibling').onclick=/** @h05-inline
 * @brief Otevře bezpečné přidání sourozence z detailu osoby.
 * @returns {void} Zobrazí formulář výběru společných rodičů.
 */
()=>siblingForm(oP32);fnValue('hc-familytree-add-rel').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>relationForm(oP32);
    fnValue('hc-familytree-add-event').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>eventForm(oP32);fnValue('hc-familytree-add-doc').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>docForm(oP32)}}
//*****************************************************************************
/**
 * @brief Zpracuje formulář v uživatelském rozhraní FamilyTree.
 * @param {unknown} oP33 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function parentsForm(oP33){
 const aParents7=oState.relationships.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR56 Hodnota oR56 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR56=>oR56.type==='parent'&&+oR56.person2_id===+oP33.id).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR57 Hodnota oR57 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR57=>+oR57.person1_id);
 const aOthers=oState.people.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX24 Hodnota nX24 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX24=>+nX24.id!==+oP33.id);
 if(!aOthers.length)return fnToast(fnTr("Add another person first."),'warning');
 /**
 * @brief Sestaví dostupné volby ovládacího prvku.
 * @param {boolean} bSelected2 Přepínač bSelected2, který určuje chování.
 * @param {HTMLElement} hEmptyLabel Ovládací či HTML prvek hEmptyLabel.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnOptions=(bSelected2,hEmptyLabel)=>fnHtml`<option value="0">${fnTr(hEmptyLabel)}</option>${aOthers.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX25 Hodnota nX25 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX25=>fnHtml`<option value="${nX25.id}" ${+nX25.id===bSelected2?'selected':''}>${
    fnEsc((nX25.given_name+' '+nX25.surname).trim())}</option>`).join('')}`;
 openModal(fnTr("Set parents"),fnHtml`<form id="hc-familytree-parents-form" class="hc-familytree-form"><p>${fnTr("Child:")} <strong>${fnEsc((oP33.given_name+' '+oP33.surname).trim())}</strong></p>${
    aParents7.length>2?fnHtml`<p class="hc-familytree-import-warning">${
    fnTr("This person has more than two parent records. Additional links stay in research history, but saving parents removes them from the graph.")}</p>`:''
    }<label>First parent<select name="parent1_id" required>${fnOptions(aParents7[0]||0,'Vyberte rodiče')}</select></label><label>Second parent<select name="parent2_id">${
    fnOptions(aParents7[1]||0,'Bez druhého rodiče')}</select></label><p class="hc-familytree-hint">${fnTr("Saving replaces this person’s existing parent links; other relationships stay unchanged.")
    }</p><div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button type="submit" class="primary">Save parents</button></div></form>`);
 fnValue('hc-familytree-parents-form').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE22 Hodnota oE22 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE22=>{oE22.preventDefault();const oForm2=oE22.target,oD4=fnFormData(oForm2),hButton6=oForm2.querySelector('button.primary');
    if(!+oD4.parent1_id||+oD4.parent1_id===+oD4.parent2_id)return fnToast(fnTr("Choose one or two different parents."),'error');
    if(aParents7.length>2&&!await fnConfirmDialog({title:fnTr("Remove additional parent links?"),message:fnTr("Research records remain, but additional links disappear from the graph."),
    confirmLabel:fnTr("Save parents"),cancelLabel:fnTr("Cancel"),danger:true}))return;hButton6.disabled=true;try{await fnApi('/api/people/'+oP33.id+'/parents',{method:'POST',body:JSON.stringify(oD4)});
    await selectTree(nCurrent);personDetail(+oP33.id)}catch(oError11){fnToast(fnTr("Could not save parents: ")+oError11.message,'error');hButton6.disabled=false}};
}
//*****************************************************************************
/**
 * @brief Zpracuje formulář v uživatelském rozhraní FamilyTree.
 * @param {unknown} oP34 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function childForm(oP34){
 const oPartnerIds=new Set(oState.relationships.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oR58 Hodnota oR58 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR58=>oR58.type==='partner'&&(+oR58.person1_id===+oP34.id||+oR58.person2_id===+oP34.id)).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oR59 Hodnota oR59 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oR59=>+oR59.person1_id===+oP34.id?+oR59.person2_id:+oR59.person1_id));
 const aPartners3=oState.people.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX26 Hodnota nX26 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX26=>+nX26.id!==+oP34.id).sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA27 Hodnota oA27 předaná callbacku.
 * @param {unknown} oB27 Hodnota oB27 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA27,oB27)=>Number(oPartnerIds.has(+oB27.id))-Number(oPartnerIds.has(+oA27.id)));const aPreferred=aPartners3.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {number} nX27 Hodnota nX27 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
nX27=>oPartnerIds.has(+nX27.id));
 openModal(fnTr("Add child"),fnHtml`<form id="hc-familytree-child-form" class="hc-familytree-form"><p>${fnTr("Parent:")} <strong>${fnEsc((oP34.given_name+' '+oP34.surname).trim())
    }</strong></p><label>Second parent / partner<select name="parent2_id"><option value="0">No second parent</option>${aPartners3.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX28 Hodnota nX28 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX28=>fnHtml`<option value="${nX28.id}" ${
    aPreferred.length===1&&+nX28.id===+aPreferred[0].id?'selected':''}>${fnEsc((nX28.given_name+' '+nX28.surname).trim())}</option>`).join('')
    }</select></label><div class="hc-familytree-grid"><label>First name<input name="given_name" autocomplete="off"></label><label>Last name<input name="surname" value="${fnEsc(oP34.surname)
    }" autocomplete="off"></label><label>Gender<select name="gender"><option value="other">Unspecified</option><option value="female">Woman</option><option value="male">Man\
</option></select></label><label>Date of birth<input name="birth_date" placeholder="e.g. 12 Mar 2020"></label></div><p class="hc-familytree-hint">${
    fnTr("You can edit the child later like any other person.")
    }</p><div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button type="submit" class="primary">Add child</button></div></form>`);
 fnValue('hc-familytree-child-form').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE23 Hodnota oE23 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE23=>{oE23.preventDefault();const oForm3=oE23.target,oD5=fnFormData(oForm3),hButton7=oForm3.querySelector('button.primary'),oOriginal4=hButton7.textContent;
    oD5.parent1_id=+oP34.id;oD5.is_living=true;if(!String(oD5.given_name||'').trim()&&!String(oD5.surname||'').trim())return fnToast(fnTr("Enter a first or last name."),'error');hButton7.disabled=true;
    hButton7.textContent=fnTr("Saving…");try{const oChild7=await fnApi('/api/trees/'+nCurrent+'/children',{method:'POST',body:JSON.stringify(oD5)});closeModal();await selectTree(nCurrent);
    personDetail(+oChild7.id)}catch(oError12){fnToast(fnTr("Could not add child: ")+oError12.message,'error');hButton7.disabled=false;hButton7.textContent=oOriginal4}};
}
//*****************************************************************************
/**
 * @brief Vrátí ID evidovaných rodičů osoby v aktuálním rodokmenu.
 * @param {number} nPersonId ID osoby; 0 pro zatím nezaloženou osobu.
 * @returns {Set<number>} Jedinečná ID existujících rodičů.
 */
function siblingParentIds(nPersonId){
 const aIds=new Set();
 for(const oRel of oState.relationships){
  if(oRel.type==='parent'&&Number(oRel.person2_id)===nPersonId&&byId(Number(oRel.person1_id)))aIds.add(Number(oRel.person1_id));
 }
 return aIds;
}
/**
 * @brief Společné pole obou dialogů; prázdná volba neukládá fiktivního rodiče.
 * @returns {string} HTML pro výběr až dvou skutečných rodičů.
 */
function siblingParentFields(){
 return `<fieldset data-ft-sibling-parents><legend>${fnEsc(fnTr('Shared parents'))}</legend>
 <label>${fnEsc(fnTr('Parent'))} 1<select name="shared_parent_1"></select></label>
 <label>${fnEsc(fnTr('Parent'))} 2<select name="shared_parent_2"></select></label>
 <p class="hc-familytree-hint">${fnEsc(fnTr('Select at least one known shared parent. Leave the other unknown or add later. Existing parent links are never removed.'))}</p>
 <p class="hc-familytree-hint">${fnEsc(fnTr('One known shared parent does not establish whether the siblings are full or half siblings.'))}</p>
 </fieldset>`;
}
/**
 * @brief Naplní oba seznamy rodiči obou osob a dalšími osobami v témže stromu.
 * Předvyplní pouze již společné rodiče, případně rodiče jediné osoby s evidovanými rodiči.
 * @param {HTMLFormElement} hForm Formulář vztahu nebo sourozence.
 * @param {object} oReference Výchozí osoba.
 * @param {number} nSiblingId Existující sourozenec, nebo 0 u nové osoby.
 * @returns {void} Přepočítá kandidáty při změně sourozence.
 */
function populateSiblingParents(hForm,oReference,nSiblingId){
 const nReferenceId=Number(oReference.id);
 const aReference=siblingParentIds(nReferenceId),aSibling=siblingParentIds(nSiblingId);
 const aKnown=new Set([...aReference,...aSibling]);
 const aDefaults=[];
 for(const nId of aKnown){
  if(nId!==nReferenceId&&nId!==nSiblingId&&((aReference.has(nId)&&aSibling.has(nId))||!aReference.size||!aSibling.size))aDefaults.push(nId);
 }
 let sKnown='',sOther='';
 for(const oPerson of oState.people){
  const nId=Number(oPerson.id);
  if(nId===nReferenceId||nId===nSiblingId)continue;
  const sName=(oPerson.given_name+' '+oPerson.surname).trim();
  const aSources=[];
  if(aReference.has(nId))aSources.push((oReference.given_name+' '+oReference.surname).trim());
  if(aSibling.has(nId)){
   const oSibling=byId(nSiblingId);
   if(oSibling)aSources.push((oSibling.given_name+' '+oSibling.surname).trim());
  }
  const sSource=aSources.length?' — '+fnTr('Parent of')+': '+aSources.join(' / '):'';
  const sOption=`<option value="${nId}">${fnEsc(sName+sSource)}</option>`;
  if(aKnown.has(nId))sKnown+=sOption;else sOther+=sOption;
 }
 const sOptions=`<option value="">${fnEsc(fnTr('Unknown / add later'))}</option>`+
  (sKnown?`<optgroup label="${fnEsc(fnTr('Already recorded parents'))}">${sKnown}</optgroup>`:'')+
  (sOther?`<optgroup label="${fnEsc(fnTr('Other people'))}">${sOther}</optgroup>`:'');
 const hFirst=hForm.querySelector('[name="shared_parent_1"]'),hSecond=hForm.querySelector('[name="shared_parent_2"]');
 hFirst.innerHTML=sOptions;hSecond.innerHTML=sOptions;
 hFirst.value=aDefaults.length<=2&&aDefaults[0]?String(aDefaults[0]):'';
 hSecond.value=aDefaults.length<=2&&aDefaults[1]?String(aDefaults[1]):'';
}
/**
 * @brief Převede vybrané společné rodiče a odmítne prázdný nebo duplicitní výběr.
 * @param {HTMLFormElement} hForm Zdroj dvou výběrových polí.
 * @returns {number[]|null} Jedno či dvě ID, nebo null při chybě.
 */
function selectedSiblingParents(hForm){
 const aIds=[];
 for(const sField of ['shared_parent_1','shared_parent_2']){
  const nId=Number(hForm.querySelector(`[name="${sField}"]`).value);
  if(nId)aIds.push(nId);
 }
 if(!aIds.length){fnToast(fnTr('Select one or two shared parents.'),'warning');return null;}
 if(new Set(aIds).size!==aIds.length){fnToast(fnTr('Choose one or two different parents.'),'warning');return null;}
 return aIds;
}
/**
 * @brief Odesílá jedinou transakční operaci pro existující nebo novou osobu.
 * @param {HTMLFormElement} hForm Formulář s tlačítkem uložení.
 * @param {object} oPayload Ověřené vstupní hodnoty.
 * @param {number} nFocusId Osoba, jejíž profil zůstane otevřen; 0 = nový sourozenec.
 * @returns {Promise<void>} Načte aktualizovaný strom nebo zobrazí chybu.
 */
async function saveSibling(hForm,oPayload,nFocusId=0){
 const hSave=hForm.querySelector('button.primary');hSave.disabled=true;
 try{
  const oResult=await fnApi('/api/trees/'+nCurrent+'/siblings',{method:'POST',body:JSON.stringify(oPayload)});
  await selectTree(nCurrent);
  personDetail(nFocusId||Number(oResult.id));
  if(oResult.alreadyExisted)fnToast(fnTr('These shared parent links already exist.'),'warning');
 }catch(oError){fnToast(fnTr('Could not add sibling: ')+oError.message,'error');hSave.disabled=false;}
}
/**
 * @brief Přidá existující či novou osobu jako sourozence a nabídne společné rodiče.
 * @param {object} oReference Výchozí osoba.
 * @param {number} nPreferredSibling Předvybraný sourozenec, pokud je znám.
 * @returns {void} Otevře společný dialog.
 */
function siblingForm(oReference,nPreferredSibling=0){
 const aOtherPeople=oState.people.filter(/** @h05-inline
  * @brief Vyloučí výchozí osobu ze seznamu sourozenců.
  * @param {object} oPerson Kandidát na sourozence.
  * @returns {boolean} True pro jinou existující osobu.
  */oPerson=>Number(oPerson.id)!==Number(oReference.id));
 const sOptions=aOtherPeople.map(/** @h05-inline
  * @brief Sestaví bezpečnou volbu existující osoby.
  * @param {object} oPerson Osoba ze stejného rodokmenu.
  * @returns {string} HTML volba.
  */oPerson=>`<option value="${Number(oPerson.id)}" ${Number(oPerson.id)===nPreferredSibling?'selected':''}>${fnEsc((oPerson.given_name+' '+oPerson.surname).trim())}</option>`).join('');
 openModal(fnTr('Add sibling'),`<form id="hc-familytree-sibling-form" class="hc-familytree-form">
 <p>${fnEsc(fnTr('Reference person:'))} <strong>${fnEsc((oReference.given_name+' '+oReference.surname).trim())}</strong></p>
 <label>${fnEsc(fnTr('Sibling record'))}<select name="mode">
 <option value="existing">${fnEsc(fnTr('Choose an existing person'))}</option>
 <option value="new">${fnEsc(fnTr('Create a new person'))}</option>
 </select></label>
 <div data-ft-sibling-existing><label>${fnEsc(fnTr('Person'))}<select name="sibling_id"><option value="">${fnEsc(fnTr('Choose an existing person'))}</option>${sOptions}</select></label></div>
 <div data-ft-sibling-new hidden><div class="hc-familytree-grid">
 <label>${fnEsc(fnTr('First name'))}<input name="given_name" maxlength="255" autocomplete="off"></label>
 <label>${fnEsc(fnTr('Last name'))}<input name="surname" maxlength="255" value="${fnEsc(oReference.surname||'')}" autocomplete="off"></label>
 <label>${fnEsc(fnTr('Gender'))}<select name="gender"><option value="other">${fnEsc(fnTr('Unspecified'))}</option><option value="female">${fnEsc(fnTr('Woman'))}</option><option value="male">${fnEsc(fnTr('Man'))}</option></select></label>
 <label>${fnEsc(fnTr('Date of birth'))}<input name="birth_date" maxlength="64"></label>
 </div><label><input type="checkbox" name="is_living" checked> ${fnEsc(fnTr('Living person'))}</label></div>
 ${siblingParentFields()}
 <div class="hc-familytree-form-actions"><button type="button" data-close>${fnEsc(fnTr('Cancel'))}</button><button type="submit" class="primary">${fnEsc(fnTr('Add sibling'))}</button></div>
 </form>`,{closeOnBackdrop:false});
 const hForm=fnValue('hc-familytree-sibling-form'),hMode=hForm.querySelector('[name="mode"]'),hPerson=hForm.querySelector('[name="sibling_id"]');
 if(!aOtherPeople.length)hMode.value='new';
 /**
  * @brief Aktualizuje viditelnost a kandidáty při každé změně cílové osoby.
  * @returns {void} Obnoví výběr rodičů.
  */
 const fnMode=()=>{
  const bExisting=hMode.value==='existing';
  hForm.querySelector('[data-ft-sibling-existing]').hidden=!bExisting;
  hForm.querySelector('[data-ft-sibling-new]').hidden=bExisting;
  populateSiblingParents(hForm,oReference,bExisting?Number(hPerson.value):0);
 };
 hMode.onchange=fnMode;hPerson.onchange=fnMode;fnMode();
 hForm.onsubmit=/** @h05-inline
  * @brief Ověří formulář a odešle vytvoření společných vazeb.
  * @param {Event} oEvent Událost odeslání formuláře.
  * @returns {Promise<void>} Výsledek uložení.
  */async oEvent=>{
  oEvent.preventDefault();
  const sMode=hMode.value;
  const oPayload={reference_person_id:Number(oReference.id),mode:sMode};
  if(sMode==='existing'){
   oPayload.sibling_id=Number(hPerson.value);
   if(!oPayload.sibling_id)return fnToast(fnTr('Choose an existing person.'),'warning');
  }else{
   oPayload.person={
    given_name:hForm.querySelector('input[name="given_name"]').value.trim(),
    surname:hForm.querySelector('input[name="surname"]').value.trim(),
    gender:hForm.querySelector('select[name="gender"]').value,
    birth_date:hForm.querySelector('input[name="birth_date"]').value.trim(),
    is_living:hForm.querySelector('input[name="is_living"]').checked,
   };
   if(!oPayload.person.given_name&&!oPayload.person.surname)return fnToast(fnTr('Enter a first or last name.'),'warning');
  }
  const aSelected=selectedSiblingParents(hForm);if(!aSelected)return;
  oPayload.shared_parent_ids=aSelected;
  await saveSibling(hForm,oPayload);
 };
}
//*****************************************************************************
/**
 * @brief Otevře formulář vztahu s přímo dostupnými společnými rodiči sourozence.
 * @param {object} oReference Výchozí osoba.
 * @returns {void} Otevře dialog a naváže odeslání podle typu vztahu.
 */
function relationForm(oReference){
 const aOthers=oState.people.filter(/** @h05-inline
  * @brief Vybere ostatní osoby rodokmenu.
  * @param {object} oPerson Záznam osoby.
  * @returns {boolean} True pro ostatní osoby.
  */oPerson=>Number(oPerson.id)!==Number(oReference.id));
 if(!aOthers.length)return fnToast(fnTr('Add another person first.'),'warning');
 const sOptions=aOthers.map(/** @h05-inline
  * @brief Vytvoří volbu osoby s bezpečným jménem.
  * @param {object} oPerson Záznam osoby.
  * @returns {string} HTML volba.
  */oPerson=>`<option value="${Number(oPerson.id)}">${fnEsc((oPerson.given_name+' '+oPerson.surname).trim())}</option>`).join('');
 openModal(fnTr('Add relationship'),`<form id="hc-familytree-rel-form" class="hc-familytree-form">
 <label>${fnEsc(fnTr('Type'))}<select name="type"><option value="parent">${fnEsc(fnTr('This person is the selected person’s parent'))}</option><option value="partner">${fnEsc(fnTr('Partner / spouse'))}</option><option value="sibling">${fnEsc(fnTr('Sibling of selected person'))}</option></select></label>
 <label>${fnEsc(fnTr('Person'))}<select name="person2_id">${sOptions}</select></label>
 <div data-ft-sibling-fields hidden>${siblingParentFields()}</div>
 <div data-ft-other-relation><label>${fnEsc(fnTr('From'))}<input name="start_date"></label><label>${fnEsc(fnTr('To'))}<input name="end_date"></label><label>${fnEsc(fnTr('Note'))}<textarea name="notes"></textarea></label></div>
 <div class="hc-familytree-form-actions"><button type="button" data-close>${fnEsc(fnTr('Cancel'))}</button><button type="submit" class="primary">${fnEsc(fnTr('Add'))}</button></div></form>`,{closeOnBackdrop:false});
 const hForm=fnValue('hc-familytree-rel-form'),hType=hForm.querySelector('[name="type"]'),hPerson=hForm.querySelector('[name="person2_id"]');
 /**
  * @brief Přepne pole podle typu vztahu a obnoví rodiče při změně osoby.
  * @returns {void} Aktualizuje formulář.
  */
 const fnRefresh=()=>{
  const bSibling=hType.value==='sibling';
  hForm.querySelector('[data-ft-sibling-fields]').hidden=!bSibling;
  hForm.querySelector('[data-ft-other-relation]').hidden=bSibling;
  if(bSibling)populateSiblingParents(hForm,oReference,Number(hPerson.value));
 };
 hType.onchange=fnRefresh;hPerson.onchange=fnRefresh;fnRefresh();
 hForm.onsubmit=/** @h05-inline
  * @brief Uloží příslušný druh vztahu bez změny ostatních dat.
  * @param {Event} oEvent Událost odeslání.
  * @returns {Promise<void>} Výsledek serverové operace.
  */async oEvent=>{
  oEvent.preventDefault();
  if(hType.value==='sibling'){
   const aSelected=selectedSiblingParents(hForm);if(!aSelected)return;
   await saveSibling(hForm,{reference_person_id:Number(oReference.id),mode:'existing',sibling_id:Number(hPerson.value),shared_parent_ids:aSelected},Number(oReference.id));
   return;
  }
  const hButton=hForm.querySelector('button.primary'),sOriginal=hButton.textContent,oData=fnFormData(hForm);
  delete oData.shared_parent_1;delete oData.shared_parent_2;
  oData.person1_id=oReference.id;hButton.disabled=true;hButton.textContent=fnTr('Saving…');
  try{
   const oResult=await fnApi('/api/trees/'+nCurrent+'/relationships',{method:'POST',body:JSON.stringify(oData)});
   await selectTree(nCurrent);personDetail(Number(oReference.id));
   if(oResult.alreadyExisted)fnToast(fnTr('This relationship already exists.'),'warning');
  }catch(oError){fnToast(fnTr('Could not add relationship: ')+oError.message,'error');hButton.disabled=false;hButton.textContent=sOriginal;}
 };
}
//*****************************************************************************
/**
 * @brief Zpracuje formulář v uživatelském rozhraní FamilyTree.
 * @param {unknown} oP36 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function eventForm(oP36){openModal(fnTr("New event"),
    fnHtml`<form id="hc-familytree-event-form" class="hc-familytree-form"><label>Type<select name="type"><option value="birth">Birth</option><option value="marriage">Marriage\
</option><option value="residence">Residence</option><option value="education">Education</option><option value="work">Employment</option><option value="other">Other</option>\
</select></label><label>Name<input name="title" required></label><label>Date<input name="event_date"></label><label>Place<input name="place"></label><label>Description\
<textarea name="description"></textarea></label><div class="hc-familytree-form-actions"><button class="primary">Add</button></div></form>`);
    fnValue('hc-familytree-event-form').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE25 Hodnota oE25 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE25=>{oE25.preventDefault();await fnApi('/api/people/'+oP36.id+'/events',{method:'POST',body:JSON.stringify(fnFormData(oE25.target))});await selectTree(nCurrent);personDetail(+oP36.id)}}
//*****************************************************************************
/**
 * @brief Zpracuje formulář v uživatelském rozhraní FamilyTree.
 * @param {unknown} oP37 Vstupní hodnota p; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oDoc3 Vstupní hodnota doc; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function docForm(oP37,oDoc3=null){oDoc3=oDoc3||{};const oLinked=new Set(oDoc3.id?docLinks(oDoc3.id).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX31 Hodnota nX31 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX31=>nX31.link_type+':'+nX31.target_id):['person:'+oP37.id]);
    const nDocumentTree=nCurrent;
    openModal(oDoc3.id?fnTr("Edit document"):fnTr("Attach document"),
    fnHtml`<form id="hc-familytree-doc-form" class="hc-familytree-form"><div class="hc-familytree-grid"><label>Name<input name="title" value="${fnEsc(oDoc3.title)
    }" required></label><label>Type<select name="document_type">${['Rodný list','Oddací list','Úmrtní list','Křestní list','Sčítání lidu','Matrika','Fotografie','Dopis',
    'Jiný dokument'].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sX2 Hodnota sX2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sX2=>fnHtml`<option value="${fnEsc(sX2)}" ${oDoc3.document_type===sX2?'selected':''}>${fnTr(sX2)}</option>`).join('')
    }</select></label><label>Document date<input name="document_date" value="${fnEsc(oDoc3.document_date)}"></label><label>Place<input name="place" value="${fnEsc(oDoc3.place)
    }"></label><label>Archive<input name="archive" value="${fnEsc(oDoc3.archive)}"></label><label>Archive reference<input name="signature" value="${fnEsc(oDoc3.signature)
    }"></label><label>Source / link<input name="source" value="${fnEsc(oDoc3.source)}"></label><label>MIME type<input name="mime_type" value="${fnEsc(oDoc3.mime_type)
    }" placeholder="application/pdf"></label></div>${oDoc3.id?'':`<label>${fnEsc(fnTr('File source'))}<select id="hc-familytree-doc-source"><option value="computer">${fnEsc(fnTr('Upload from computer'))}</option><option value="nextcloud">${fnEsc(fnTr('Choose from Files'))}</option></select></label><div id="hc-familytree-doc-local"><label>${fnEsc(fnTr('Upload from computer'))}<input type="file" id="hc-familytree-doc-upload"></label><p class="hc-familytree-hint">${fnEsc(fnTr('Maximum 48 MiB per file.'))}</p></div>`}<div id="hc-familytree-doc-remote"><label>File in Nextcloud<div class="hc-familytree-file-line"><input id="hc-familytree-file-path" name="file_path" value="${fnEsc(oDoc3.file_path)
    }" placeholder="/Rodokmen/Dokumenty/list.pdf" required><button type="button" id="hc-familytree-pick-file">Choose from Files</button></div></label></div><label>Description<textarea name="description">${
    fnEsc(oDoc3.description)}</textarea></label><fieldset class="hc-familytree-links"><legend>Link to people</legend>${
    oState.people.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX32 Hodnota nX32 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX32=>fnHtml`<label><input type="checkbox" data-link="person" value="${nX32.id}" ${oLinked.has('person:'+nX32.id)?'checked':''}> ${fnEsc(nX32.given_name+' '+nX32.surname)}</label>`).join('')
    }</fieldset><fieldset class="hc-familytree-links"><legend>Link to events</legend>${oState.events.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX33 Hodnota nX33 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX33=>fnHtml`<label><input type="checkbox" data-link="event" value="${nX33.id}" ${
    oLinked.has('event:'+nX33.id)?'checked':''}> ${fnEsc(fnEventTitle(nX33.title||nX33.type))} · ${fnEsc(nX33.event_date)}</label>`).join('')||fnLoc("<p>Create an event, such as a marriage, first.</p>")
    }</fieldset><fieldset class="hc-familytree-links"><legend>Link to relationships and unions</legend>${
    oState.relationships.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX34 Hodnota nX34 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX34=>fnHtml`<label><input type="checkbox" data-link="relation" value="${nX34.id}" ${oLinked.has('relation:'+nX34.id)?'checked':''}> ${
    nX34.type==='partner'?fnTr("Union"):fnTr("Parent-child relationship")}: ${fnEsc(relationName(nX34))}</label>`).join('')||fnLoc("<p>Create a partnership first.</p>")
    }</fieldset><p id="hc-familytree-doc-remote-hint" class="hc-familytree-hint">${fnEsc(fnTr("The selected file is copied to this family tree. The original remains in Nextcloud Files."))}</p>\
<div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button class="primary">Save document</button></div></form>`);
    const hForm=fnValue('hc-familytree-doc-form'),hSource=fnValue('hc-familytree-doc-source'),hUpload=fnValue('hc-familytree-doc-upload'),hPath=fnValue('hc-familytree-file-path'),hMime=hForm.elements.mime_type,hTitle=hForm.elements.title;
    /** @brief Přepne zdroj souboru, povinná pole a popisek typu. @returns {void} Stav formuláře. */
    const fnRefreshDocumentSource=()=>{
      const bLocal=hSource?.value==='computer';
      fnValue('hc-familytree-doc-remote').hidden=bLocal;
      fnValue('hc-familytree-doc-remote-hint').hidden=bLocal;
      hPath.required=!bLocal;hPath.disabled=bLocal;hMime.readOnly=bLocal;
      if(hUpload){fnValue('hc-familytree-doc-local').hidden=!bLocal;hUpload.required=bLocal;hUpload.disabled=!bLocal;}
      hMime.value=bLocal?(hUpload.files[0]?.type||''):'';
    };
    if(hSource){
      hSource.onchange=fnRefreshDocumentSource;
      /** @brief Doplní název a informativní MIME typ vybraného souboru. @returns {void} Stav formuláře. */
      hUpload.onchange=()=>{
        const oFile=hUpload.files[0];
        if(oFile&&oFile.size>48*1024*1024){hUpload.value='';fnToast(fnTr('Attachment exceeds the 48 MiB limit.'),'warning');}
        else if(oFile&&!hTitle.value.trim())hTitle.value=oFile.name;
        fnRefreshDocumentSource();
      };
      fnRefreshDocumentSource();
    }
    fnValue('hc-familytree-pick-file').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{if(OC.dialogs?.filepicker){OC.dialogs.filepicker(fnTr("Select document"),/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @param {string} sPath5 Hodnota sPath5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sPath5=>{if(sPath5&&hForm.isConnected&&(!hSource||hSource.value==='nextcloud'))hPath.value=Array.isArray(sPath5)?
    sPath5[0]:sPath5},false,null,true)}else fnToast(fnTr("File picker is unavailable; enter the path manually."),'error')};fnValue('hc-familytree-doc-form').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE26 Hodnota oE26 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE26=>{oE26.preventDefault();
    const oD7=fnFormData(oE26.target);oD7.links=[...oE26.target.querySelectorAll('[data-link]:checked')].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX35 Hodnota nX35 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX35=>({type:nX35.dataset.link,id:+nX35.value}));
    if(!oD7.links.length)return fnToast(fnTr("Link the document to at least one person, event, or union."),'error');
    if(nCurrent!==nDocumentTree)return;
    let oBody=JSON.stringify(oD7);
    if(hSource?.value==='computer'){
      const oFile=hUpload.files[0];
      if(!oFile)return fnToast(fnTr('Select files.'),'warning');
      if(oFile.size>48*1024*1024)return fnToast(fnTr('Attachment exceeds the 48 MiB limit.'),'warning');
      const oUpload=new FormData();delete oD7.file_path;delete oD7.mime_type;
      oUpload.append('document_data',JSON.stringify(oD7));oUpload.append('attachment',oFile,oFile.name);oBody=oUpload;
    }
    const hButton=hForm.querySelector('button.primary'),sOriginal=hButton.textContent;
    if(hButton.disabled)return;hButton.disabled=true;hButton.textContent=fnTr('Saving…');
    let bSaved=false;
    try{
      await fnApi(oDoc3.id?'/api/documents/'+oDoc3.id:'/api/trees/'+nDocumentTree+'/documents',{method:oDoc3.id?'PUT':'POST',body:oBody});
      bSaved=true;
      if(nCurrent===nDocumentTree&&hForm.isConnected){await selectTree(nDocumentTree);if(nCurrent===nDocumentTree)personDetail(+oP37.id);}
    }catch(oError){fnToast(oError.message,'error');}
    finally{hButton.disabled=bSaved;hButton.textContent=sOriginal;}
    }}
//*****************************************************************************
/**
 * @brief Zpracuje edit v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function treeEdit(){openModal(fnTr("Edit family tree"),fnHtml`<form id="hc-familytree-tree-edit" class="hc-familytree-form"><label>Name<input name="name" value="${fnEsc(oState.tree.name)
    }"></label><label>Description<textarea name="description">${fnEsc(oState.tree.description)}</textarea></label><label>Root person<select name="root_person_id">${
    oState.people.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP38 Hodnota oP38 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP38=>fnHtml`<option value="${oP38.id}" ${+oP38.id===+oState.tree.root_person_id?'selected':''}>${fnEsc(oP38.given_name+' '+oP38.surname)}</option>`).join('')
    }</select></label><div class="hc-familytree-form-actions"><button class="primary">Save</button></div></form>`);fnValue('hc-familytree-tree-edit').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE27 Hodnota oE27 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE27=>{oE27.preventDefault();
    await fnApi('/api/trees/'+nCurrent,{method:'PUT',body:JSON.stringify(fnFormData(oE27.target))});closeModal();await selectTree(nCurrent)}}
//*****************************************************************************
/**
 * @brief Odstraní rodokmen v uživatelském rozhraní FamilyTree.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function deleteTree(){if(oState.isOwner&&await fnConfirmDialog({title:fnTr("Delete entire family tree?"),
    message:fnTr("All people, relationships, events, and document links will be removed."),confirmLabel:fnTr("Delete family tree"),cancelLabel:fnTr("Cancel"),danger:true})){
    await fnApi('/api/trees/'+nCurrent,{method:'DELETE'});oLayoutHistory.delete(nCurrent);nCurrent=0;oState=null;fnValue('hc-familytree-stage').hidden=true;oRoot.classList.remove('has-active-tree');
    fnValue('hc-familytree-toolbar-status').hidden=true;await loadTrees()}}
//*****************************************************************************
/**
 * @brief Otevře dialog sdílení vybraného rodokmenu a zobrazí přístupová oprávnění.
 * @returns {void} Funkce nevrací hodnotu.
 */
/**
 * @brief Nabídne bezpečné a potvrzované předání celého rodokmenu jinému účtu.
 * @returns {void} Otevřený dialog předání vlastnictví.
 */
function transferTreeOwnership(){
 if(!oState?.isOwner || !nCurrent)return;
 const nTreeId=nCurrent;
 const sName=currentTreeName();
 openModal(fnTr('Transfer family tree ownership'),fnHtml`<section class="hc-familytree-transfer-dialog">
  <p>${fnTr('The selected user will become the new owner and administrator of this family tree, including all people, events, research, photographs and shares.')}</p>
  <p><strong>${fnTr('This cannot be undone by the previous owner.')}</strong> ${fnTr('Your direct ownership access will end. Existing group shares may still grant access.')}</p>
  <label>${fnTr('New owner')}<div id="hc-familytree-owner-picker"></div></label>
  <p id="hc-familytree-transfer-status" role="status" aria-live="polite"></p>
  <div class="hc-familytree-form-actions"><button type="button" id="hc-familytree-transfer-submit" class="danger">${fnTr('Transfer ownership')}</button></div>
 </section>`,{closeOnBackdrop:false,closeOnEscape:false});
 const hSubmit=fnValue('hc-familytree-transfer-submit');
 const hStatus=fnValue('hc-familytree-transfer-status');
 const oPicker=oCore.picker.create(fnValue('hc-familytree-owner-picker'),{
  endpoint:OC.generateUrl('/apps/hc_shared_app_core/api/v1/sharees'),types:['user'],multiple:false,
  placeholder:fnTr('Search for a user…')
 });
 fnModalCleanup=/** @h05-inline
 * @brief Uklidí výběr účtu po zavření dialogu.
 * @returns {void} Bez návratové hodnoty.
 */()=>oPicker.destroy();
 hSubmit.onclick=/** @h05-inline
 * @brief Po výslovném potvrzení provede transakční předání vlastnictví.
 * @returns {Promise<void>} Dokončený převod nebo chybová zpráva.
 */async()=>{
  const oSelected=oPicker.selected()[0];
  if(!oSelected || oSelected.type!=='user')return fnToast(fnTr('Select an existing Nextcloud user.'),'warning');
  const sRecipientName=String(oSelected.label||oSelected.id);
  const bConfirmed=await fnConfirmDialog({title:fnTr('Transfer ownership'),
   message:fnTr('Family tree')+': '+sName+'\n'+fnTr('New owner')+': '+sRecipientName+'\n'+fnTr('The new owner will have full administrative control. You will not be able to reverse this transfer.'),
   confirmLabel:fnTr('Transfer ownership'),cancelLabel:fnTr('Cancel'),danger:true});
  if(!bConfirmed)return;
  hSubmit.disabled=true;
  const hClose=oDialogController?.element.querySelector('.hc-shared-app-core-dialog__close');
  if(hClose)hClose.disabled=true;
  hStatus.textContent=fnTr('Preserving family tree attachments…');
  try {
   await fnApi('/api/trees/'+nTreeId+'/transfer',{method:'POST',body:JSON.stringify({
    recipient_uid:oSelected.id,confirm_transfer:true})});
   closeModal();nCurrent=0;oState=null;oSelectedIds.clear();
   fnValue('hc-familytree-stage').hidden=true;oRoot.classList.remove('has-active-tree');
   fnValue('hc-familytree-toolbar-status').hidden=true;
   await loadTrees();
   fnToast(fnTr('Family tree ownership transferred.'),'success');
  } catch(oError){hStatus.textContent=oError.message;fnToast(oError.message,'error');hSubmit.disabled=false;if(hClose)hClose.disabled=false;}
 };
}
//*****************************************************************************
function shares(){openModal(fnTr("Family tree sharing"),fnHtml`<div class="hc-familytree-share-list">${oState.shares.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oS6 Hodnota oS6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oS6=>fnHtml`<div class="hc-familytree-row"><span>${
    oS6.share_type==='group'?'👥':'👤'} <b>${fnEsc(oS6.share_with)}</b><small>${oS6.permission==='edit'?fnTr("Can edit"):fnTr("View only")}</small></span><button data-del-share="${oS6.id
    }">×</button></div>`).join('')||fnLoc("<p>This family tree is not shared yet.</p>")
    }</div><div id="hc-familytree-core-picker"></div><label>Permission<select id="hc-familytree-share-permission"><option value="view">View only</option>\
<option value="edit">Can edit</option></select></label><div class="hc-familytree-form-actions"><button id="hc-familytree-add-share" class="primary">Add selected user or group</button></div>`);
    const oPicker=oCore.picker.create(fnValue('hc-familytree-core-picker'),{endpoint:OC.generateUrl('/apps/hc_shared_app_core/api/v1/sharees'),types:['user','group'],multiple:false,
    placeholder:fnTr("Search for a user or group…")});fnModalCleanup=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>oPicker.destroy();fnValue('hc-familytree-add-share').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{const oSelected=oPicker.selected()[0];
    if(!oSelected)return fnToast(fnTr("Select a user or group first."),'warning');await fnApi('/api/trees/'+nCurrent+'/shares',{method:'POST',body:JSON.stringify({share_type:oSelected.type,
    share_with:oSelected.id,permission:fnValue('hc-familytree-share-permission').value})});closeModal();await selectTree(nCurrent);shares()};fnValue('hc-familytree-modal-body').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE28 Hodnota oE28 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE28=>{
    if(oE28.target.dataset.delShare){await fnApi('/api/shares/'+oE28.target.dataset.delShare,{method:'DELETE'});closeModal();await selectTree(nCurrent);shares()}}}
//*****************************************************************************
/**
 * @brief Zpracuje box v uživatelském rozhraní FamilyTree.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function viewportBox(){const oVv=window.visualViewport;return oVv?{left:oVv.offsetLeft,top:oVv.offsetTop,width:oVv.width,height:oVv.height}:{left:0,top:0,width:innerWidth,height:innerHeight}}
//*****************************************************************************
/**
 * @brief Umístí vyskakovací panel v uživatelském rozhraní FamilyTree.
 * @param {object} oPop Vstupní hodnota pop; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {object} oAnchor3 Vstupní hodnota anchor; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oPreferredWidth Vstupní hodnota preferredWidth; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function positionPopover(oPop,oAnchor3,oPreferredWidth){if(!oPop||!oAnchor3)return;const oVp=viewportBox(),nMargin=12,nWidth3=Math.min(oPreferredWidth,Math.max(240,oVp.width-nMargin*2)),
    hR7=oAnchor3.getBoundingClientRect();oPop.style.width=nWidth3+'px';const nHeight3=Math.min(oPop.offsetHeight||260,oVp.height-nMargin*2),nLeft6=Math.max(oVp.left+nMargin,Math.min(hR7.right-nWidth3,
    oVp.left+oVp.width-nWidth3-nMargin)),nTop5=Math.max(oVp.top+nMargin,Math.min(hR7.bottom+6,oVp.top+oVp.height-nHeight3-nMargin));oPop.style.left=nLeft6+'px';oPop.style.top=nTop5+'px'}
//*****************************************************************************
/**
 * @brief Stáhne archiv blob v uživatelském rozhraní FamilyTree.
 * @param {object} oBlob Vstupní hodnota blob; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {string} sFilename Vstupní hodnota filename; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
/**
 * @brief Sestaví název staženého rodokmenu podle jeho jména a místního času uživatele.
 * @param {string} sTreeName Název rodokmenu nebo skupiny rodokmenů.
 * @param {string} sExtension Přípona zip nebo ged.
 * @param {Date} oDate Čas vytvoření souboru ve výchozím časovém pásmu prohlížeče.
 * @returns {string} Bezpečný název ve tvaru Charles_IV_Family_Tree_17112026_1151.zip.
 */
function exportFileName(sTreeName,sExtension,oDate=new Date()){
 const sBase=String(sTreeName||'').trim().replace(/[<>:"/\\|?*\u0000-\u001f\u007f]/g,'_')
  .replace(/\s+/g,'_').replace(/_+/g,'_').replace(/^[._-]+|[._-]+$/g,'').slice(0,100)||'Rodokmen';
 const fnPad=/** @h05-inline
 * @brief Doplní dvouciferný údaj datumové značky nulou.
 * @param {number} nValue Měsíc, den, hodina nebo minuta.
 * @returns {string} Dvouciferný text.
 */nValue=>String(nValue).padStart(2,'0');
 const sStamp=fnPad(oDate.getDate())+fnPad(oDate.getMonth()+1)+oDate.getFullYear()+'_'+fnPad(oDate.getHours())+fnPad(oDate.getMinutes());
 if(!['zip','ged'].includes(sExtension))throw Error('Unsupported export extension');
 return sBase+'_'+sStamp+'.'+sExtension;
}
//*****************************************************************************
function downloadArchiveBlob(oBlob,sFilename){
 const sHref=URL.createObjectURL(oBlob);
 try{const hLink2=document.createElement('a');hLink2.href=sHref;hLink2.download=sFilename;document.body.appendChild(hLink2);hLink2.click();hLink2.remove()}
 finally{setTimeout(/** @h05-inline
 * @brief Provede odloženou akci po uplynutí požadovaného intervalu.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>URL.revokeObjectURL(sHref),60000)}
}
//*****************************************************************************
/**
 * @brief Zobrazí export choice v uživatelském rozhraní FamilyTree.
 * @param {unknown} oInitialScope Vstupní hodnota initialScope; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function showExportChoice(oInitialScope='all'){
 // Full native backup is also available before opening a tree; GEDCOM requires a selected one.
 const bTreeSelected=!!nCurrent&&!!oState,bOwnedTreeSelected=bTreeSelected&&!!oState.isOwner,oCurrentName=currentTreeName();
 openModal(fnTr("Export family trees"),fnHtml`<div class="hc-familytree-gedcom hc-familytree-transfer-dialog">
 <p>Choose an export format. A full FamilyTree backup allows you to restore all your own data later; GEDCOM 7 exchanges data with other genealogy programs.</p>
 ${bTreeSelected?fnHtml`<div class="hc-familytree-transfer-card"><strong>${fnTr("Currently open family tree:")}</strong><div>${fnEsc(oCurrentName)}</div></div>`:''}
 <div class="hc-familytree-transfer-choice">
 <label><input type="radio" name="hc-transfer-export-format" value="native" checked><strong> Full FamilyTree backup (ZIP)</strong>\
<small>All internal records of your family trees, research variants, sharing records, local files and their checksums.</small></label>
 <label><input type="radio" name="hc-transfer-export-format" value="gedcom" ${bTreeSelected?'':'disabled'
    }><strong> GEDCOM 7 (.ged)</strong><small>Currently open tree: people, relationships, events and notes. This is not a complete backup.</small></label></div>
 <label id="hc-transfer-scope-wrap">Full backup scope<select id="hc-transfer-export-scope"><option value="all">All my family trees</option>${
    bOwnedTreeSelected?`<option value="current">Pouze otevřený rodokmen: ${fnEsc(oCurrentName)}</option>`:''}</select></label>
 <p class="hc-familytree-hint">The backup is created without modifying the database. The current single-file format supports up to 48 MiB per attachment, 256 MiB of\
 attachments in total and 3,000 attachments. External website links are stored as references.</p>
 <p id="hc-transfer-export-status" class="hc-familytree-transfer-status" role="status" aria-live="polite"></p>
 <div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button type="button" class="primary" id="hc-transfer-export-start">Download file</button></div></div>`);
 const aButtons=[...document.querySelectorAll('input[name="hc-transfer-export-format"]')];
 const oScope=fnValue('hc-transfer-scope-wrap'),sStatus=fnValue('hc-transfer-export-status'),nStart3=fnValue('hc-transfer-export-start');
 if(oInitialScope==='current'&&bOwnedTreeSelected)fnValue('hc-transfer-export-scope').value='current';
 /**
 * @brief Zjistí aktuálně vybraný formát pro export.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnChosen=()=>aButtons.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {number} nX36 Hodnota nX36 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX36=>nX36.checked)?.value||'native';
 /**
 * @brief Aktualizuje související ovládací prvky formuláře.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnUpdate=()=>{oScope.hidden=fnChosen()!=='native';nStart3.textContent=fnChosen()==='gedcom'?fnTr("Download .ged"):fnTr("Download file")};
 aButtons.forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oB28 Hodnota oB28 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oB28=>oB28.addEventListener('change',fnUpdate));fnUpdate();
 nStart3.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  const sFormat=fnChosen();nStart3.disabled=true;sStatus.textContent=fnTr("Preparing export…");
  try{
   if(sFormat==='gedcom'){
    if(!bTreeSelected)throw Error(fnTr("Open the family tree that you want to export to GEDCOM first."));
    closeModal();exportGedcom();return;
   }
   const oScopeValue=fnValue('hc-transfer-export-scope').value;
   if(oScopeValue==='current'&&!bOwnedTreeSelected)throw Error(fnTr("Only the owner can create a complete backup of a particular family tree."));
   const sPath6='/api/backups/native'+(oScopeValue==='current'?'?treeId='+encodeURIComponent(nCurrent):'');
   const oResponse=await fetch(OC.generateUrl('/apps/'+sAPP+sPath6),{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/zip'}});
   if(!oResponse.ok){
    let oFailure={};try{oFailure=await oResponse.json()}catch(oValue11){}
    if(oResponse.status===409 && oFailure.code==='LEGACY_ATTACHMENTS'){
     // CZ: export čeká na výslovné rozhodnutí vlastníka; nikdy nic neschvaluje sám.
     await showLegacyApprovalDialog({treeId:oScopeValue==='current'?nCurrent:null,onDone:()=>{
      showExportChoice(oScopeValue);
      fnValue('hc-transfer-export-start')?.click();
     }});
     return;
    }
    throw Error(fnTrServer(oFailure.error||('HTTP '+oResponse.status)));
   }
   const oBlob2=await oResponse.blob();
   if(oBlob2.size<100||oBlob2.size>300*1024*1024)throw Error(fnTr("The server did not return a valid FamilyTree archive."));
   const oSignature2=new Uint8Array(await oBlob2.slice(0,4).arrayBuffer());
   if(oSignature2[0]!==80||oSignature2[1]!==75||oSignature2[2]!==3||oSignature2[3]!==4)throw Error(fnTr("The server did not return a ZIP archive."));
   // Pro uživatele má přednost místní čas a název exportovaného rodokmenu.
   const aOwnedTrees=aTrees.filter(/** @h05-inline
 * @brief Vybere pouze vlastní rodokmeny z aktuálního seznamu.
 * @param {object} oTree Rodokmen z přehledu.
 * @returns {boolean} True u vlastního rodokmenu.
 */oTree=>oTree.isOwner);
   const sExportTreeName=oScopeValue==='current'?oCurrentName:
    aOwnedTrees.length===1?aOwnedTrees[0].name:'Vsechny_rodokmeny';
   downloadArchiveBlob(oBlob2,exportFileName(sExportTreeName,'zip'));
   sStatus.textContent=fnTr("Backup is ready to download.");
  }catch(oError14){sStatus.textContent=oError14.message;fnToast(oError14.message,'error')}
  finally{nStart3.disabled=false}
 };
}
/**
 * @brief Zobrazí vlastníkovi k ověření starší dokumenty, které nejsou
 * zabezpečenou kopií rodokmenu. Nic se nepřenáší bez zaškrtnutí položek.
 * @param {object} oOptions Volitelný rodokmen a dokončovací akce exportu.
 * @returns {Promise<void>} Až po načtení náhledu a otevření dialogu.
 */
async function showLegacyApprovalDialog(oOptions={}){
 const nTreeId=Number(oOptions.treeId)||0;
 let oOverview;
 try{
  oOverview=await fnApi('/api/attachments/legacy'+(nTreeId?'?treeId='+encodeURIComponent(nTreeId):''));
 }catch(oError){fnToast(oError.message,'error');return;}
 const aPending=Array.isArray(oOverview.pending)?oOverview.pending:[];
 if(aPending.length===0){
  if(typeof oOptions.onDone==='function'){
   fnToast(fnTr('All historical attachments are approved.'),'success');
   oOptions.onDone();
   return;
  }
  openModal(fnTr('Historical attachment review'),fnHtml`<div class="hc-familytree-transfer-dialog">
   <p>${fnTr('All historical attachments are approved.')}</p>
   <div class="hc-familytree-form-actions"><button type="button" data-close>${fnTr('Close')}</button></div></div>`);
  return;
 }
 const aReady=aPending.filter(oDoc=>oDoc.status==='ready');
 const sIntro=fnTr('Only approve files that genuinely belong to the selected family tree. Another editor might have entered an unrelated private file path.');
 const sMissing=fnTr('Unavailable or invalid source. Correct this document manually before export.');
 const sReady=fnTr('Available in your Nextcloud Files');
 openModal(fnTr('Historical attachment review'),fnHtml`<div class="hc-familytree-transfer-dialog hc-ft-legacy-review">
  <p>${fnEsc(sIntro)}</p>
  <p class="hc-familytree-hint">${fnEsc(fnTr('Unapproved documents'))}: ${aPending.length}</p>
  <div class="hc-ft-legacy-list">${aPending.map(oDoc=>`<label class="hc-ft-legacy-item">
   <input type="checkbox" data-legacy-document-id="${Number(oDoc.documentId)}" ${oDoc.status==='ready'?'':'disabled'}>
   <span><strong>${fnEsc(oDoc.treeName)} – ${fnEsc(oDoc.title)}</strong><small>${fnEsc(oDoc.path)}</small>
   <small>${fnEsc(oDoc.status==='ready'?sReady+' · '+Math.ceil(Number(oDoc.size||0)/1024)+' KiB':sMissing)}</small></span>
  </label>`).join('')}</div>
  <p class="hc-familytree-hint">${fnEsc(fnTr('Files are copied to private FamilyTree storage only after your explicit approval. Your original files remain unchanged.'))}</p>
  <p id="hc-ft-legacy-status" role="status" aria-live="polite"></p>
  <div class="hc-familytree-form-actions"><button type="button" data-close>${fnTr('Cancel')}</button>
   <button id="hc-ft-legacy-approve" type="button" class="primary" ${aReady.length?'':'disabled'}>${fnTr('Approve selected attachments')}</button></div>
 </div>`);
 const hApprove=fnValue('hc-ft-legacy-approve');
 const hStatus=fnValue('hc-ft-legacy-status');
 hApprove.onclick=async()=>{
  const aChosen=[...fnValue('hc-familytree-modal-body').querySelectorAll('[data-legacy-document-id]:checked')];
  if(!aChosen.length){fnToast(fnTr('Select files to approve first.'),'warning');return;}
  hApprove.disabled=true;
  let nDone=0;
  const aErrors=[];
  for(const hCheckbox of aChosen){
   const nId=Number(hCheckbox.dataset.legacyDocumentId);
   const oDoc=aReady.find(oItem=>Number(oItem.documentId)===nId);
   if(!oDoc||typeof oDoc.fingerprint!=='string')continue;
   try{
    await fnApi('/api/attachments/legacy/approve',{method:'POST',body:JSON.stringify({documentId:nId,fingerprint:oDoc.fingerprint})});
    nDone++;
   }catch(oError){aErrors.push(oDoc.title+': '+oError.message);}
  }
  hStatus.textContent=fnTr('Approved attachments')+': '+nDone+'/'+aChosen.length;
  if(aErrors.length)fnToast(aErrors.join('; '),'error');
  else fnToast(fnTr('Approved attachments')+': '+nDone,'success');
  // CZ: nový náhled znovu prověří databázi, zdroje a zbývající blokace.
  await showLegacyApprovalDialog(oOptions);
 };
}

// CZ: Jediný vstup importu ze společné nabídky i z kontextu stromu.
// GEDCOM/GEDZIP je přenos genealogie; nativní ZIP je plná záloha FamilyTree.
//*****************************************************************************
/**
 * @brief Zobrazí import choice v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function showImportChoice(){
 openModal(fnTr("Import family tree or backup"),fnHtml`<div class="hc-familytree-gedcom hc-familytree-transfer-dialog">
 <p>Select the type of imported file. A ZIP extension alone does not identify the format.</p>
 <div class="hc-familytree-transfer-choice">
 <label><input name="hc-transfer-import-format" type="radio" value="gedcom" checked><strong> GEDCOM 7 / GEDZIP (.ged, .gedcom, .gdz, .zip)</strong>\
<small>Import genealogical records and attached images. Create a new family tree directly, or import into the currently open tree.</small></label>
 ${oState?.canEdit ? fnHtml`<label><input name="hc-transfer-import-format" type="radio" value="findings"><strong> Import findings into the existing family tree (.zip)</strong>\
<small>Preview matched people, new relatives, events, evidence images and research journal; no duplicates or overwriting.</small></label>` : ''}
 <label><input name="hc-transfer-import-format" type="radio" value="native"><strong> Complete FamilyTree backup (.zip)</strong>\
<small>Only archives created by the complete FamilyTree backup export. Restoration creates separate trees with new IDs and overwrites nothing.</small></label></div>
 <p class="hc-familytree-hint">An ordinary ZIP can be imported as GEDZIP if it contains GEDCOM 7 in a root-level gedcom.ged file. Arbitrary ZIP archives are not supported.</p>
 <div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button type="button" id="hc-transfer-import-next" class="primary">Continue</button></div></div>`);
 fnValue('hc-transfer-import-next').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{
  const sImportFormat=document.querySelector('input[name="hc-transfer-import-format"]:checked')?.value;
  if(sImportFormat==='findings')findingsImportDialog();else if(sImportFormat==='native')importNativeDialog();else gedcom();
 };
}
//*****************************************************************************
/**
 * @brief Otevře nedestruktivní import nálezů s kontrolou osob, vztahů, snímků a deníku.
 * @returns {void} Dialog bez změny dat před výslovným potvrzením uživatele.
 */
function findingsImportDialog() {
 if(!nCurrent||!oState?.canEdit){fnToast(fnTr('Select an editable family tree.'),'warning');return;}
 const nTargetTree=nCurrent;
 openModal(fnTr('Import findings into the existing family tree'),fnHtml`<div class="hc-familytree-gedcom hc-familytree-transfer-dialog">
 <p>The original family tree is preserved. Exact stable IDs match existing people; uncertain identities require manual matching. Other people are never removed or marked as missing.</p>
 <p><strong>${fnEsc(currentTreeName())}</strong></p>
 <label>Research findings ZIP<input id="hc-findings-file" type="file" accept=".zip,application/zip"></label>
 <button id="hc-findings-preview" type="button">Preview findings</button>
 <div id="hc-findings-plan" class="hc-familytree-transfer-status" role="status" aria-live="polite"></div>
 <label class="hc-familytree-transfer-checkbox"><input id="hc-findings-confirm" type="checkbox" disabled> I have reviewed the plan and backed up this family tree.</label>
 <p class="hc-familytree-hint">The importer adds people, verified relationships, events, research journal and images. Existing facts are not overwritten. Unverified partnerships and conflicting birth dates stay for manual review.</p>
 <div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button id="hc-findings-apply" type="button" class="primary" disabled>Import approved findings</button></div>
 </div>`);
 const hFile=fnValue('hc-findings-file'),hPreview=fnValue('hc-findings-preview'),hPlan=fnValue('hc-findings-plan'),hConfirm=fnValue('hc-findings-confirm'),hApply=fnValue('hc-findings-apply');
 let oApproved=null;
 const oMatches={};
 /**
  * @brief Zruší předchozí schválení při změně balíčku nebo ručního přiřazení.
  * @returns {void} Bez návratové hodnoty.
  */
 const fnReset=()=>{oApproved=null;hApply.disabled=true;hConfirm.disabled=true;hConfirm.checked=false};
 hFile.onchange=()=>{fnReset();hPlan.replaceChildren()};
 /**
  * @brief Připraví upload a předá ručně přiřazené stabilní identifikátory.
  * @param {string} sHash Otisk potvrzeného plánu, prázdný při preview.
  * @returns {FormData} Formulář pro serverovou kontrolu.
  */
 const fnBody=(sHash='')=>{const oForm=new FormData();
  if(hFile.files[0])oForm.append('findings',hFile.files[0]);
  oForm.append('manual_matches',JSON.stringify(oMatches));
  if(sHash){oForm.append('preview_sha256',sHash);oForm.append('confirm','yes')}
  return oForm;
 };
 hConfirm.onchange=()=>{hApply.disabled=!oApproved||!hConfirm.checked};
 hPreview.onclick=async()=>{
  if(!hFile.files.length)return fnToast(fnTr('Select a ZIP archive.'),'warning');
  fnReset();hPreview.disabled=true;hPlan.textContent=fnTr('Checking import…');
  try{
   const oReport=await fnApi('/api/trees/'+nTargetTree+'/findings/preview',{method:'POST',body:fnBody()});
   const oC=oReport.counts;
   const sHeading=`<p><strong>${fnTr('Preview findings')}</strong> ·
      ${fnTr('new people')}: ${+oC.persons_new}, ${fnTr('existing people')}: ${+oC.persons_existing},
      ${fnTr('new relationships')}: ${+oC.relations_new}, ${fnTr('new events')}: ${+oC.events_new},
      ${fnTr('images')}: ${+oC.pictures}, ${fnTr('journal records')}: ${+oC.journal_new}
      (${+oC.journal_existing} ${fnTr('existing')}).</p>`;
   const sOptions=(oState.people||[]).map(oPerson=>`<option value="${fnEsc(oPerson.stable_id||'')}">${fnEsc([oPerson.given_name,oPerson.surname].filter(Boolean).join(' ')+' · '+(oPerson.stable_id||''))}</option>`).join('');
   const sPeople=(oReport.people||[]).map(oPerson=>{
    const sValue=oMatches[oPerson.source_id]||'';
    return `<tr><td>${fnEsc(oPerson.name)}</td>
      <td>${oPerson.action==='existing'?fnTr('Matches existing person'):fnTr('Create person')}</td>
      <td><select data-findings-match="${fnEsc(oPerson.source_id)}">
        <option value="">${fnTr('Use automatic mapping')}</option>${sOptions}</select></td></tr>`;
   }).join('');
   const sConflicts=(oReport.conflicts||[]).map(sText=>`<li>${fnEsc(sText)}</li>`).join('');
   const sWarnings=(oReport.warnings||[]).map(sText=>`<li>${fnEsc(sText)}</li>`).join('');
   const sRelations=(oReport.relations||[]).map(oRelation=>`<li>${fnEsc(oRelation.names)} (${fnEsc(oRelation.action)})</li>`).join('');
   hPlan.innerHTML=sHeading+
    `<p><strong>${fnTr('People and matching')}</strong></p><div style="overflow:auto"><table><thead>
      <tr><th>${fnTr('Person')}</th><th>${fnTr('Action')}</th><th>${fnTr('Manual match')}</th></tr>
      </thead><tbody>${sPeople}</tbody></table></div>`+
    `<details><summary>${fnTr('Relationships for review')}</summary><ul>${sRelations}</ul></details>`+
    (sConflicts?`<p><strong>${fnTr('Conflicts – import blocked')}</strong></p><ul>${sConflicts}</ul>`:'')+
    (sWarnings?`<p><strong>${fnTr('Warnings')}</strong></p><ul>${sWarnings}</ul>`:'')+
    `<p>${fnTr('Existing persons and events will not be overwritten. A repeat import skips existing journal records and files.')}</p>`;
   for(const hSelect of hPlan.querySelectorAll('select[data-findings-match]')){
    const sSource=hSelect.dataset.findingsMatch;
    hSelect.value=oMatches[sSource]||'';
    hSelect.onchange=()=>{if(hSelect.value)oMatches[sSource]=hSelect.value;else delete oMatches[sSource];fnReset()};
   }
   if(!(oReport.conflicts||[]).length){oApproved={file:hFile.files[0],hash:oReport.plan_sha256};hConfirm.disabled=false;}
  }catch(oError){hPlan.textContent=oError.message;fnToast(oError.message,'error')}
  finally{hPreview.disabled=false}
 };
 hApply.onclick=async()=>{
  if(!oApproved||oApproved.file!==hFile.files[0]||!hConfirm.checked||nTargetTree!==nCurrent)return;
  hApply.disabled=true;hPlan.textContent=fnTr('Importing approved findings…');
  try{
   const oDone=await fnApi('/api/trees/'+nTargetTree+'/findings/apply',{method:'POST',body:fnBody(oApproved.hash)});
   closeModal();await loadTrees();await selectTree(nTargetTree);
   fnToast(fnTr('Findings imported')+`: ${+oDone.created_people} ${fnTr('new people')}, ${+oDone.created_relations} ${fnTr('new relationships')}, ${+oDone.documents} ${fnTr('images')}, ${+oDone.journal_new} ${fnTr('journal records')}.`);
  }catch(oError){hPlan.textContent=oError.message;fnToast(oError.message,'error');fnReset()}
 };
}

//*****************************************************************************
/**
 * @brief Importuje native dialog v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function importNativeDialog(){
 openModal(fnTr("Restore FamilyTree backup"),fnHtml`<div class="hc-familytree-gedcom hc-familytree-transfer-dialog">
 <p>Select the original FamilyTree ZIP. All trees, people and files are restored under new IDs. Existing data remains unchanged.</p>
 <label>Backup file<input id="hc-native-backup-file" type="file" accept=".zip,application/zip"></label>
 <button type="button" id="hc-native-backup-preview">Verify backup</button>
 <div id="hc-native-backup-summary" class="hc-familytree-transfer-status" role="status" aria-live="polite"></div>
 <label class="hc-familytree-transfer-checkbox"><input type="checkbox" id="hc-native-backup-shares"> Reactivate shares to existing users and groups (optional)</label>
 <p class="hc-familytree-hint">Share records are always included in the archive. They are not reactivated unless you opt in. External URLs are not fetched into the backup.</p>
 <div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button>\
<button type="button" class="primary" id="hc-native-backup-restore" disabled>Restore as new family trees</button></div></div>`);
 const oFile=fnValue('hc-native-backup-file'),oPreview=fnValue('hc-native-backup-preview'),oRestore=fnValue('hc-native-backup-restore'),oSummary=fnValue('hc-native-backup-summary'),oShares=fnValue('hc-native-backup-shares');
 let oApproved=null;
 oFile.onchange=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{oApproved=null;oRestore.disabled=true;oSummary.replaceChildren()};
 /**
 * @brief Připraví pole formuláře podle záznamu a jeho nastavení.
 * @param {string} sHash Textový parametr sHash předaný operaci.
 * @returns {FormData} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnForm=(sHash='')=>{const oF2=new FormData();if(oFile.files[0])oF2.append('backup',oFile.files[0]);if(sHash)oF2.append('preview_sha256',sHash);oF2.append('restore_shares',oShares.checked?'1':'0');return oF2};
 oPreview.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  if(!oFile.files.length)return fnToast(fnTr("Select a ZIP archive."),'warning');
  if(/\.(?:gdz|ged|gedcom)$/i.test(oFile.files[0].name)){oSummary.textContent=fnTr("This is GEDCOM/GEDZIP, not a complete FamilyTree backup. Go back and choose GEDCOM 7 / GEDZIP import.");return;}
  oPreview.disabled=true;oSummary.textContent=fnTr("Checking import…");
  try{const oResult2=await fnApi('/api/backups/native/preview',{method:'POST',body:fnForm()});
   oApproved={file:oFile.files[0],sha256:oResult2.sha256};oRestore.disabled=false;
   oSummary.innerHTML=fnHtml`<p><strong>Backup verified.</strong> ${fnTr("Trees:")} ${+oResult2.trees}, ${fnTr("people:")} ${+oResult2.people}, ${fnTr("total records:")} ${+oResult2.records}, ${
    fnTr("attached files:")} ${+oResult2.files}, ${fnTr("shares:")} ${+oResult2.shares}.</p><p>Restore creates new trees without overwriting existing records.</p>`;
  }catch(oError15){oApproved=null;oRestore.disabled=true;oSummary.textContent=oError15.message;fnToast(oError15.message,'error')}
  finally{oPreview.disabled=false}
 };
 oRestore.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  if(!oApproved||oApproved.file!==oFile.files[0])return;
  oRestore.disabled=true;oSummary.textContent=fnTr("Saving family tree…");
  try{
   const oResult3=await fnApi('/api/backups/native/import',{method:'POST',body:fnForm(oApproved.sha256)});
   closeModal();await loadTrees();
   if(oResult3.trees?.[0]?.id)await selectTree(+oResult3.trees[0].id);
   fnToast(fnTr("Restored family trees:")+' '+(oResult3.trees?.length||0)+' · '+fnTr("people:")+' '+oResult3.people);
  }catch(oError16){oSummary.textContent=oError16.message;fnToast(oError16.message,'error');oRestore.disabled=false}
 };
}

//*****************************************************************************
/**
 * @brief Exportuje gedcom v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function exportGedcom(){
 if(!oState||!nCurrent)return;
 openModal(fnTr("Export GEDCOM"),fnHtml`<div class="hc-familytree-gedcom">
 <p><strong>${fnTr("Currently open family tree:")}</strong> ${fnEsc(currentTreeName())
    }</p><p>Download the currently displayed family tree as GEDCOM 7 (.ged, UTF-8). The export includes people, parent and partner links, basic events, and text notes.</p>
 <p class="hc-familytree-hint">GEDCOM is not a complete backup. Research alternatives, citations, and Nextcloud Files attachments are not included. Export does not change the database.</p>
 <div id="hc-familytree-export-status" class="hc-familytree-transfer-status" role="status" aria-live="polite"></div>
 <div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button><button type="button" id="hc-familytree-export-download" class="primary">Download .ged</button></div></div>`);
 const hButton9=fnValue('hc-familytree-export-download'),sStatus2=fnValue('hc-familytree-export-status');
 hButton9.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  hButton9.disabled=true;sStatus2.textContent=fnTr("Preparing export…");
  try{
   const oResponse2=await fetch(OC.generateUrl('/apps/'+sAPP+'/api/trees/'+nCurrent+'/export/gedcom'),{cache:'no-store',credentials:'same-origin',headers:{Accept:'text/plain'}});
   if(!oResponse2.ok){let sMessage4='HTTP '+oResponse2.status;try{const oError17=await oResponse2.json();sMessage4=oError17.error||sMessage4}catch(oValue12){}throw Error(fnTrServer(sMessage4))}
   const oFile2=await oResponse2.blob();
   if(!oFile2.size||oFile2.size>5*1024*1024||!(await oFile2.slice(0,100).text()).startsWith('0 HEAD'))throw Error(fnTr("The server did not return a valid GEDCOM file."));
   downloadArchiveBlob(oFile2,exportFileName(currentTreeName(),'ged'));
   sStatus2.textContent=fnTr("The GEDCOM file is ready for download.");
  }catch(oError18){sStatus2.textContent=oError18.message;fnToast(oError18.message,'error')}
  finally{hButton9.disabled=false}
 };
}
// CZ: Přímý import .ged/.gdz/.zip do nového rodokmenu po předběžné kontrole
// nebo import do již otevřeného rodokmenu (nová sada / aktualizace podle UID).
//*****************************************************************************
/**
 * @brief Otevře dialog importu GEDCOM 7 nebo GEDZIP včetně náhledu a výběru cílového rodokmenu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function gedcom(){
 const bCanCurrent=!!nCurrent&&!!oState?.canEdit;
 openModal(fnTr("Import GEDCOM 7 / GEDZIP"),fnHtml`<div class="hc-familytree-gedcom hc-familytree-transfer-dialog">
 <p>Select GEDCOM 7 (.ged, .gedcom) or GEDZIP (.gdz or .zip containing gedcom.ged). A preview shows people, relationships and media counts. Existing trees are not overwritten automatically.</p>
 <label>File<input id="hc-familytree-research-file" type="file" accept=".ged,.gedcom,.gdz,.zip,text/plain,application/zip"></label>
 <label>Import destination<select id="hc-familytree-import-destination"><option value="new">Create a new family tree</option>${
    bCanCurrent?fnHtml`<option value="current">Importovat do otevřeného rodokmenu: ${fnEsc(currentTreeName())}</option>`:''}</select></label>
 <label id="hc-familytree-new-name-wrap">New family tree name<input id="hc-familytree-new-import-name" type="text" maxlength="200" placeholder="Family tree name"></label>
 <label>Dataset identifier<input id="hc-familytree-research-origin" value="genealogie" maxlength="64" pattern="[A-Za-z0-9_-]+"></label>
 <label id="hc-familytree-research-mode-wrap">Mode for the open family tree<select id="hc-familytree-research-mode"><option value="new">Import into an empty tree</option>\
<option value="update">Update this dataset by UID</option></select></label>
 <p class="hc-familytree-hint">A new tree is created only after the file passes validation and you confirm the import. Updates match records by UID and do not automatically delete missing records.</p>
 <button id="hc-familytree-research-preview" type="button">Preview file</button>
 <div id="hc-familytree-research-preview-result" class="hc-familytree-transfer-status" role="status" aria-live="polite"></div>
 <div class="hc-familytree-form-actions"><button type="button" data-close>Cancel</button>\
<button id="hc-familytree-research-import" class="primary" type="button" disabled>Import as a new family tree</button></div></div>`);
 const oFile3=fnValue('hc-familytree-research-file'),oDestination=fnValue('hc-familytree-import-destination'),oNewName=fnValue('hc-familytree-new-import-name'),oNameWrap=fnValue('hc-familytree-new-name-wrap'),
    sOrigin4=fnValue('hc-familytree-research-origin'),oMode=fnValue('hc-familytree-research-mode'),oModeWrap=fnValue('hc-familytree-research-mode-wrap'),hPreviewButton=fnValue('hc-familytree-research-preview'),
    hImportButton=fnValue('hc-familytree-research-import'),oResult4=fnValue('hc-familytree-research-preview-result');
 /**
 * @brief Ověří, zda aktuální datový záznam obsahuje informaci o původu.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnCurrentHasOrigin=()=>researchRows('package').some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oR60 Hodnota oR60 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oR60=>oR60.origin_key===sOrigin4.value.trim());
 let oApproved2=null,bNameAutofilled=false;
 /**
 * @brief Vrátí ovládací prvky dialogu na výchozí stav.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnReset=()=>{oApproved2=null;hImportButton.disabled=true;oResult4.replaceChildren()};
 /**
 * @brief Ověří, zda je jako cíl importu vybrán nový rodokmen.
 * @returns {boolean} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnIsNew=()=>oDestination.value==='new';
 /**
 * @brief Aktualizuje stav sync destination bez změny uložených genealogických dat.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnSyncDestination=()=>{oNameWrap.hidden=!fnIsNew();oModeWrap.hidden=fnIsNew();oMode.value=fnIsNew()?'new':fnCurrentHasOrigin()?'update':'new';
    hImportButton.textContent=fnIsNew()?fnTr("Import as a new family tree"):fnTr("Import into the open family tree");fnReset()};
 oDestination.onchange=fnSyncDestination;
 oFile3.onchange=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{
  if(oFile3.files[0]&&(!oNewName.value.trim()||bNameAutofilled)){
   oNewName.value=oFile3.files[0].name.replace(/\.(ged|gedcom|gdz|zip)$/i,'').replace(/[_-]+/g,' ').trim().slice(0,200)||fnTr("New family tree");bNameAutofilled=true;
  }
  fnReset();
 };
 oNewName.oninput=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{bNameAutofilled=false;fnReset()};sOrigin4.oninput=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{if(!fnIsNew())oMode.value=fnCurrentHasOrigin()?'update':'new';fnReset()};oMode.onchange=fnReset;
 fnSyncDestination();
 /**
 * @brief Vytvoří FormData pro odeslání importu a připojí kontrolní součet náhledu.
 * @param {string} sHash2 Textový parametr sHash2 předaný operaci.
 * @returns {FormData} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnBody=(sHash2='')=>{const oData4=new FormData();oData4.append('package',oFile3.files[0]);oData4.append('origin',sOrigin4.value.trim());oData4.append('mode',fnIsNew()?'new':oMode.value);
    if(sHash2)oData4.append('preview_sha256',sHash2);return oData4};
 hPreviewButton.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  if(!oFile3.files.length)return fnToast(fnTr("Select a .ged, .gdz, or .zip archive containing gedcom.ged."),'warning');
  if(fnIsNew()&&!oNewName.value.trim()){oResult4.textContent=fnTr("Enter a name for the new family tree.");return;}
  hPreviewButton.disabled=true;oResult4.textContent=fnTr("Checking import…");
  try{
   const nTargetId=nCurrent;
   if(!fnIsNew()&&(!bCanCurrent||!nTargetId))throw Error(fnTr("You do not have permission to edit this family tree."));
   const oData5=await fnApi(fnIsNew()?'/api/import/gedcom/preview':'/api/trees/'+nTargetId+'/research/preview',{method:'POST',body:fnBody()});
   oApproved2={file:oFile3.files[0],origin:sOrigin4.value.trim(),mode:fnIsNew()?'new':oMode.value,hash:oData5.sha256,destination:oDestination.value,name:oNewName.value.trim(),treeId:nTargetId};
   const oLabels={persons:fnTr("persons"),families:fnTr("families"),relationships:fnTr("relationships"),events:fnTr("events"),facts:fnTr("standard claims"),research_facts:fnTr("research claims"),
    sources:fnTr("sources"),citations:fnTr("citations"),media:fnTr("media"),places:fnTr("places"),research:fnTr("tasks"),notes:fnTr("notes"),note_links:fnTr("note links")};
   const sCounts=Object.entries(oData5.counts).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sKey12,nCount3] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sKey12,nCount3])=>`${oLabels[sKey12]||sKey12}: ${nCount3}`).join(' · ');
   const oChanged=Object.values(oData5.changed).reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum6 Hodnota oSum6 předaná callbacku.
 * @param {number} nN8 Hodnota nN8 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum6,nN8)=>oSum6+nN8,0),oRemoved=Object.values(oData5.removed||{}).reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum7 Hodnota oSum7 předaná callbacku.
 * @param {number} nN9 Hodnota nN9 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum7,nN9)=>oSum7+nN9,0);
   oResult4.innerHTML=fnHtml`<p><b>${fnTr("Format:")}</b> ${fnEsc(oData5.format)} · <b>${fnTr("Records:")}</b> ${fnEsc(sCounts)}</p><p>${fnTr("Attached images:")} ${oData5.available.length}; ${
    fnTr("remote links:")} ${oData5.remote?.length||0}; ${fnTr("missing:")} ${oData5.missing.length}.</p>
   <p>${fnTr("New:")} ${Object.values(oData5.new).reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum8 Hodnota oSum8 předaná callbacku.
 * @param {number} nN10 Hodnota nN10 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum8,nN10)=>oSum8+nN10,0)} · ${fnTr("Changed:")} ${oChanged} · ${fnTr("Unchanged:")} ${Object.values(oData5.unchanged).reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {unknown} oSum9 Hodnota oSum9 předaná callbacku.
 * @param {number} nN11 Hodnota nN11 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oSum9,nN11)=>oSum9+nN11,0)} · ${
    fnTr("Unknown notes:")} ${+oData5.unknownNotes||0} · ${fnTr("Conflicts:")} ${+oData5.variants||0}</p>
   ${Object.keys(oData5.changes||{}).length?fnHtml`<details><summary>${fnTr("Differences by record type")}</summary><ul>${Object.entries(oData5.changes).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sKey13,oC] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sKey13,oC])=>fnHtml`<li>${
    fnEsc(oLabels[sKey13]||sKey13)}: +${+oC.new||0}, Δ${+oC.changed||0}, ${+oC.absent_in_file||0} ${fnTr("absent from file")}</li>`).join('')}</ul></details>`:''}
   ${oData5.missing.length?fnHtml`<details><summary>${fnTr("Missing images")}</summary><ul>${oData5.missing.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sName5 Hodnota sName5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sName5=>fnHtml`<li>${fnEsc(sName5)}</li>`).join('')}</ul></details>`:''}
   ${Object.keys(oData5.parentConflicts||{}).length?fnHtml`<p class="hc-familytree-import-warning">${fnTr("More than two parent links:")} ${
    fnEsc(Object.entries(oData5.parentConflicts).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sId31,nN12] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sId31,nN12])=>`${sId31} (${nN12})`).join(', '))}.\
 ${fnTr("The two best-supported links appear in the tree; other alternatives remain in research records.")}</p>`:''}
   ${oRemoved?fnHtml`<p class="hc-familytree-import-warning">${oRemoved} ${fnTr("previous records are absent from the new file; they will be retained for manual review.")}</p>`:''}
   ${oData5.warnings?.length?fnHtml`<details><summary>${fnTr("Warnings")} (${oData5.warnings.length})</summary><ul>${oData5.warnings.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {number} nX37 Hodnota nX37 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
nX37=>fnHtml`<li>${fnEsc(fnTrServer(nX37))}</li>`).join('')}</ul></details>`:''}`;
   hImportButton.disabled=false;
  }catch(oError19){fnReset();oResult4.textContent=oError19.message;fnToast(oError19.message,'error')}
  finally{hPreviewButton.disabled=false}
 };
 hImportButton.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  if(!oApproved2||oFile3.files[0]!==oApproved2.file||sOrigin4.value.trim()!==oApproved2.origin||oApproved2.mode!==(fnIsNew()?'new':
    oMode.value)||oApproved2.destination!==oDestination.value||oApproved2.name!==oNewName.value.trim()||(!fnIsNew()&&oApproved2.treeId!==nCurrent))return fnReset();
  hImportButton.disabled=true;oResult4.textContent=fnTr("Saving family tree…");
  let nCreatedTree=0;
  try{
   let oImportTreeId=oApproved2.treeId;
   if(fnIsNew()){
    const oT5=await fnApi('/api/trees',{method:'POST',body:JSON.stringify({name:oApproved2.name,description:'GEDCOM 7 / GEDZIP import'})});
    nCreatedTree=+oT5.id;oImportTreeId=nCreatedTree;
   }
   const bDone2=await fnApi('/api/trees/'+oImportTreeId+'/research/import',{method:'POST',body:fnBody(oApproved2.hash)});
   oApproved2=null;closeModal();
   try{await selectTree(oImportTreeId)}catch(oError20){fnToast(fnTr("The import was saved, but the tree could not be refreshed: ")+oError20.message,'warning')}
   showImportReport(bDone2);
  }catch(oError21){
   if(nCreatedTree){
    oResult4.textContent=fnTr("The family tree was created, but the import could not be confirmed: ")+oError21.message+fnTr(" Check the new tree before retrying; the app does not delete it automatically.");
    try{await selectTree(nCreatedTree)}catch(oValue13){try{await loadTrees()}catch(oValue14){}}
   }else{oResult4.textContent=oError21.message}
   oApproved2=null;hImportButton.disabled=true;fnToast(oError21.message,'error');
  }
 };
}

// Výzkumný deník je oddělen od genealogických faktů. Kandidáti nikdy nemění rodokmen automaticky.
let sLastJournalTab='archive';
const oJournalTabNames={archive:'Archiv P/F/Q',media:'Matriky a fotografie',attachments:'Attachments',tasks:'Úkoly',searches:'Deník hledání',evidence:'Nálezy a důkazy',proposals:'Návrhy a rozpory',history:'Historie změn',statistics:'Statistiky'};
const oJournalStatusNames={planned:'Plánováno',in_progress:'Probíhá',waiting_verify:'Čeká na ověření',done:'Hotovo',rejected:'Zamítnuto',no_result:'Nenalezeno',unverified:'Neověřeno',
    candidate:'Kandidát',found:'Nalezeno',transcribed:'Přepsáno',verified:'Ověřeno',pending:'Čeká na schválení',approved:'Schváleno',postponed:'Odloženo'};
/**
 * @brief Vygeneruje možnosti stavů pro filtr výzkumného deníku.
 * @param {unknown[]} aValues6 Kolekce aValues6 se zpracovávanými záznamy.
 * @param {boolean} bSelected3 Přepínač bSelected3, který určuje chování.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnJournalOptions=(aValues6,bSelected3)=>aValues6.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sValue17 Hodnota sValue17 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sValue17=>fnHtml`<option value="${fnEsc(sValue17)}" ${sValue17===bSelected3?'selected':''}>${fnEsc(fnTr(oJournalStatusNames[sValue17]||sValue17))}</option>`).join('');
// CZ: Stavové filtry čtou skutečně uložené hodnoty. Původní zápisy Q mohou
// mít velká písmena (DONE) nebo nestandardní status a nesmějí se ztratit.
/**
 * @brief Převede stav deníku na normalizovaný vyhledávací klíč.
 * @param {string} sValue18 Textový parametr sValue18 předaný operaci.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnJournalNormalizeStatus=sValue18=>String(sValue18??'').trim().toLowerCase()||'__none__';
/**
 * @brief Vrátí lokalizovaný popisek konkrétního stavu výzkumného deníku.
 * @param {string} sValue19 Textový parametr sValue19 předaný operaci.
 * @returns {string} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnJournalStatusLabel=sValue19=>sValue19==='__none__'?fnTr("Unspecified status"):fnTr(oJournalStatusNames[sValue19]||sValue19);
//*****************************************************************************
/**
 * @brief Zpracuje deník stav filter options v uživatelském rozhraní FamilyTree.
 * @param {unknown} aValues7 Vstupní hodnota values; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} {includeAll: bIncludeAll=false} Vstupní hodnota {includeAll=false}; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalStatusFilterOptions(aValues7,{includeAll: bIncludeAll=false}={}){
 const oSet=new Set(aValues7.map(fnJournalNormalizeStatus));
 if(bIncludeAll)for(const sStatus3 of ['planned','in_progress','waiting_verify','done','rejected'])oSet.add(sStatus3);
 const aSorted2=[...oSet].sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown} oA28 Hodnota oA28 předaná callbacku.
 * @param {unknown} oB29 Hodnota oB29 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(oA28,oB29)=>fnJournalStatusLabel(oA28).localeCompare(fnJournalStatusLabel(oB29),sAppLanguage.startsWith('cs')?'cs':'en'));
 return fnHtml`<option value="">${fnTr("All statuses")}</option>`+aSorted2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sStatus4 Hodnota sStatus4 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sStatus4=>fnHtml`<option value="${fnEsc(sStatus4)}">${fnEsc(fnJournalStatusLabel(sStatus4))}</option>`).join('');
}
// CZ: Změna stromu nesmí přenést vybraný filtr do jiného rodokmenu.
let nJournalFilterTreeId=0;
const oJournalFilterState={};
//*****************************************************************************
/**
 * @brief Zpracuje deník saved filter v uživatelském rozhraní FamilyTree.
 * @param {unknown} oTab Vstupní hodnota tab; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalSavedFilter(oTab){
 if(nJournalFilterTreeId!==nCurrent){for(const sKey14 of Object.keys(oJournalFilterState))delete oJournalFilterState[sKey14];nJournalFilterTreeId=nCurrent}
 return oJournalFilterState[oTab]||(oJournalFilterState[oTab]={});
}
/**
 * @brief Sestaví HTML volby výzkumného úkolu.
 * @param {unknown[]} aTasks3 Kolekce aTasks3 se zpracovávanými záznamy.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnTaskChooser=(aTasks3)=>fnHtml`<option value="">${fnTr("No assigned task")}</option>`+aTasks3.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oTask2 Hodnota oTask2 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oTask2=>fnHtml`<option value="${fnEsc(oTask2.stable_id)}">${fnEsc(oTask2.title)}</option>`).join('');
//*****************************************************************************
/**
 * @brief Zpracuje deník formulář for v uživatelském rozhraní FamilyTree.
 * @param {unknown} oTab2 Vstupní hodnota tab; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oJournal Vstupní hodnota journal; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalFormFor(oTab2,oJournal){
 if(!oState?.canEdit)return '';
 if(oTab2==='tasks')return fnHtml`<form id="hc-familytree-journal-form" class="hc-familytree-journal-form" data-kind="tasks"><h3>${fnTr("New research task")}</h3><label>${fnTr("Name")
    }<input name="title" maxlength="255" required></label><div class="hc-familytree-grid"><label>${fnTr("Status")}<select name="status">${
    fnJournalOptions(['planned','in_progress','waiting_verify','done','rejected'],'planned')}</select></label><label>${fnTr("Priority")}<select name="priority"><option value="normal">${
    fnTr("Normal")}</option><option value="high">${fnTr("High")}</option><option value="low">${fnTr("Low")}</option></select></label></div><label>${fnTr("Hypothesis")
    }<textarea name="hypothesis" rows="2"></textarea></label><label>${fnTr("Next verifiable step")
    }<textarea name="next_action" rows="2"></textarea></label><button class="primary" type="submit">${fnTr("Add task")}</button></form>`;
 if(oTab2==='searches')return fnHtml`<form id="hc-familytree-journal-form" class="hc-familytree-journal-form" data-kind="searches"><h3>${fnTr("Record search")}</h3><label>${
    fnTr("What and where I searched")}<textarea name="query_text" required rows="2"></textarea></label><div class="hc-familytree-grid"><label>${fnTr("Task")}<select name="task_uid">${
    fnTaskChooser(oJournal.tasks)}</select></label><label>${fnTr("Outcome")}<select name="outcome">${fnJournalOptions(['unverified','no_result','candidate','found','rejected'],'unverified')
    }</select></label></div><label>${fnTr("Source URL")}<input name="source_url" type="url" placeholder="https://..."></label><label>${fnTr("Note")
    }<textarea name="notes" rows="2"></textarea></label><button class="primary" type="submit">${fnTr("Save search log")}</button></form>`;
 if(oTab2==='evidence')return fnHtml`<form id="hc-familytree-journal-form" class="hc-familytree-journal-form" data-kind="evidence"><h3>${fnTr("Add finding or evidence")
    }</h3><div class="hc-familytree-grid"><label>${fnTr("Task")}<select name="task_uid">${fnTaskChooser(oJournal.tasks)}</select></label><label>${fnTr("Verification status")}<select name="status">${
    fnJournalOptions(['candidate','transcribed','verified','rejected'],'candidate')}</select></label><label>${fnTr("Archive")}<input name="archive" maxlength="255"></label><label>${
    fnTr("Archive reference")}<input name="signature" maxlength="128"></label><label>${fnTr("Image number")}<input name="image_number" maxlength="64"></label><label>${
    fnTr("Confidence (text assessment)")}<input name="confidence_label" maxlength="32" placeholder="e.g. verified original"></label></div><label>${fnTr("Direct link")
    }<input name="source_url" type="url"></label><label>${fnTr("Record transcription")}<textarea name="transcription" rows="3"></textarea></label><label>${fnTr("Notes and conflicts")
    }<textarea name="notes" rows="2"></textarea></label><button class="primary" type="submit">${fnTr("Add evidence")}</button></form>`;
 if(oTab2==='proposals')return fnHtml`<form id="hc-familytree-journal-form" class="hc-familytree-journal-form" data-kind="proposals"><h3>${fnTr("Propose a person change")}</h3><label>${
    fnTr("Person")}<select name="target_uid" required><option value="">${fnTr("Select person")}</option>${(oState?.people||[]).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oP39 Hodnota oP39 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oP39=>fnHtml`<option value="${fnEsc(oP39.stable_id||'')}">${
    fnEsc((oP39.given_name+' '+oP39.surname).trim())}</option>`).join('')}</select></label><input type="hidden" name="target_type" value="person"><label>${fnTr("Field")}<select name="field">${
    ['given_name','surname','birth_surname','birth_date','death_date','birth_place','death_place','occupation','notes'].map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sX3 Hodnota sX3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sX3=>fnHtml`<option value="${sX3}">${
    fnEsc(fnTr(({given_name:'Jméno',surname:'Příjmení',birth_surname:'Rodné příjmení',birth_date:'Datum narození',death_date:'Datum úmrtí',birth_place:'Místo narození',death_place:'Místo úmrtí',
    occupation:'Povolání',notes:'Poznámky'})[sX3]||sX3))}</option>`).join('')}</select></label><label>${fnTr("Proposed value")}<textarea name="value" rows="2"></textarea></label><label>${
    fnTr("Linked evidence")}<select name="evidence_uid"><option value="">${fnTr("No evidence – draft only")}</option>${oJournal.evidence.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oE29 Hodnota oE29 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oE29=>fnHtml`<option value="${fnEsc(oE29.stable_id)}">${
    fnEsc(oE29.signature||oE29.archive||oE29.stable_id)} (${fnEsc(fnTr(oJournalStatusNames[oE29.status]||oE29.status))})</option>`).join('')}</select></label><label>${fnTr("Rationale")
    }<textarea name="reason" rows="2"></textarea></label><button class="primary" type="submit">${fnTr("Save proposal (do not change the tree)")}</button></form>`;
 return '';
}
const oStatisticsLabels={trees:'Rodokmeny',people:'Osoby',relations:'Vztahy',events:'Události',documents:'Dokumenty',document_links:'Vazby dokumentů',shares:'Sdílení',
    research_records:'Importované výzkumné záznamy',tasks:'Výzkumné úkoly',searches:'Záznamy hledání',evidence:'Nálezy a důkazy',proposals:'Návrhy změn',history:'Historie změn'};
/**
 * @brief Zformátuje statistickou hodnotu podle aktuálního jazyka.
 * @param {string} sValue20 Textový parametr sValue20 předaný operaci.
 * @returns {string} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnStatNumber=sValue20=>new Intl.NumberFormat(sAppLanguage.startsWith('cs')?'cs-CZ':sAppLanguage).format(Number(sValue20)||0);
// CZ: Technické kódy v databázi neměnit; pouze je srozumitelně pojmenovat v přehledu.
const oStatisticsTypeLabels={
 relations:{parent:'Rodič a dítě',partner:'Partnerství'},
 events:{birt:'Narození',birth:'Narození',bapm:'Křest',baptism:'Křest',chr:'Křest',chri:'Křest',marr:'Svatba',marriage:'Svatba',deat:'Úmrtí',death:'Úmrtí',buri:'Pohřeb',burial:'Pohřeb',
    even:'Jiná událost',other:'Jiná událost',resi:'Bydliště',residence:'Bydliště',occu:'Povolání',occupation:'Povolání',div:'Rozvod',divorce:'Rozvod'},
 research_records:{persons:'Osoby',person:'Osoby',families:'Rodiny',relationships:'Vztahy',events:'Události',media:'Média',sources:'Prameny',citations:'Citace',
    research_facts:'Výzkumná tvrzení',notes:'Poznámky',note_links:'Odkazy poznámek',places:'Místa',documents:'Dokumenty'},
 history:{create:'Vytvoření',insert:'Vytvoření',update:'Úprava',delete:'Smazání',restore:'Obnovení',revert:'Vrácení změny',import:'Import'}
};
/**
 * @brief Vrátí uživatelský popisek pro typ statistického záznamu.
 * @param {unknown} oGroup18 Kontextová hodnota oGroup18 potřebná pro daný výpočet.
 * @param {string} sValue21 Textový parametr sValue21 předaný operaci.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnStatisticsTypeLabel=(oGroup18,sValue21)=>{
 const sRaw2=String(sValue21??'').trim();
 if(!sRaw2||sRaw2==='(neuvedeno)'||sRaw2==='__none__')return fnTr("Unspecified type");
 const sCode2=sRaw2.toLocaleLowerCase('en');
 return fnTr(oStatisticsTypeLabels[oGroup18]?.[sCode2]||oJournalStatusNames[sCode2]||sRaw2.replaceAll('_',' '));
};
const oStatisticsIcons={relations:'♧',events:'◇',research_records:'▤',tasks:'✓',searches:'⌕',evidence:'✧',proposals:'↔',history:'↶'};
// CZ: Podrobnosti jsou čteny přímo ze statistik API; žádné počty se zde nesčítají do celkového součtu.
//*****************************************************************************
/**
 * @brief Zpracuje breakdown kartu v uživatelském rozhraní FamilyTree.
 * @param {unknown} sKey15 Vstupní hodnota key; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} aRows Vstupní hodnota rows; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function statisticsBreakdownCard(sKey15,aRows){
 const aEntries4=Object.entries(aRows||{}).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sName6,nCount4] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sName6,nCount4])=>({name: sName6,count:Math.max(0,Number(nCount4)||0)}));
 if(!aEntries4.length)return '';
 const nTotal2=aEntries4.reduce(/** @h05-inline
 * @brief Aktualizuje akumulátor podle dalšího prvku kolekce.
 * @param {number} nSum Hodnota nSum předaná callbacku.
 * @param {unknown} oRow8 Hodnota oRow8 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(nSum,oRow8)=>nSum+oRow8.count,0);
 return fnHtml`<article class="hc-familytree-stats-card">
  <header class="hc-familytree-stats-card-header"><span class="hc-familytree-stats-card-icon" aria-hidden="true">${oStatisticsIcons[sKey15]||'▥'}</span><h4>${fnTr(oStatisticsLabels[sKey15]||sKey15)
    }</h4><span class="hc-familytree-stats-card-total" title="${fnTr("Records in category")}">${fnStatNumber(nTotal2)}</span></header>
  <ul class="hc-familytree-stats-card-list">${aEntries4.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr {name: sName7,count: nCount5} se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
({name: sName7,count: nCount5})=>{
   const nPercentage=nTotal2>0?Math.min(100,100*nCount5/nTotal2):0;
   return fnHtml`<li class="hc-familytree-stats-card-row"><div class="hc-familytree-stats-card-line"><span class="hc-familytree-stats-card-label" title="${fnEsc(fnStatisticsTypeLabel(sKey15,sName7))
    }">${fnEsc(fnStatisticsTypeLabel(sKey15,sName7))}</span><span class="hc-familytree-stats-card-value">${fnStatNumber(nCount5)}<small>${Math.round(nPercentage)
    } %</small></span></div><div class="hc-familytree-stats-card-track" aria-hidden="true"><span style="width:${nPercentage.toFixed(2)}%"></span></div></li>`;
  }).join('')}</ul>
 </article>`;
}
//*****************************************************************************
/**
 * @brief Zpracuje content v uživatelském rozhraní FamilyTree.
 * @param {unknown} oStat Vstupní hodnota stat; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
/**
 * @brief Vypíše vlastníka, efektivní práva a dostupné typy sdílení aktuálního stromu.
 * @returns {string} Bezpečně escapované HTML pro kartu statistik; bez cizích ACL.
 */
function treeAccessCard(){
 if(!oState?.access)return '';
 const oAccess=oState.access;
 const sRole=oAccess.role==='owner'?fnTr('Owner (administrator)'):
   (oAccess.role==='editor'?fnTr('Editor'):fnTr('Viewer'));
 const sOwner=String(oAccess.ownerDisplayName||oAccess.ownerUid||'');
 const sOwnerUid=String(oAccess.ownerUid||'');
 const sOwnerText=sOwnerUid&&sOwnerUid!==sOwner?sOwner+' ('+sOwnerUid+')':sOwner;
 const aShares=Array.isArray(oAccess.sharedVia)?oAccess.sharedVia:[];
 const sVia=oAccess.role==='owner'?fnTr('Own family tree'):
   (aShares.length?aShares.map(oShare=>{
    const sSource=oShare.type==='group'?fnTr('Group share')+' ('+String(oShare.name||'')+')':fnTr('Direct user share');
    return fnEsc(sSource+' · '+fnTr(oShare.permission==='edit'?'Can edit':'View only'));
   }).join('<br>'):fnEsc(fnTr('Shared family tree')));
 return fnHtml`<section class="hc-familytree-access-card" aria-label="${fnTr('Access and ownership')}">
   <h3>${fnTr('Access and ownership')}</h3><dl>
   <div><dt>${fnTr('Owner')}</dt><dd>${fnEsc(sOwnerText)}</dd></div>
   <div><dt>${fnTr('Your role')}</dt><dd>${fnEsc(sRole)}</dd></div>
   <div><dt>${fnTr('Access granted through')}</dt><dd>${sVia}</dd></div>
   </dl></section>`;
}
//*****************************************************************************
function statisticsContent(oStat){
 const oCounts=oStat.counts||{},aGroups5=oStat.breakdowns||{};
 const sCards=Object.entries(aGroups5).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} arg0 Rozbalovaný parametr [,aRows2] se vstupními údaji.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
([,aRows2])=>Object.keys(aRows2||{}).length).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sKey16,aRows3] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sKey16,aRows3])=>statisticsBreakdownCard(sKey16,aRows3)).join('');
 return fnHtml`<section class="hc-familytree-statistics" aria-label="${fnTr("Tree statistics")}">
  ${oStat.scope==='tree'?treeAccessCard():''}
  <div class="hc-familytree-stats-heading"><h3>${fnTr("Statistics")}: ${fnEsc(oStat.title||'')}</h3><span>${fnTr("Current database record counts")}</span></div>
  <table class="hc-familytree-stats-table"><thead><tr><th scope="col">${fnTr("Record type")}</th><th scope="col">${fnTr("Count")}</th></tr></thead><tbody>
   ${Object.entries(oStatisticsLabels).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sKey17,sLabel8] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sKey17,sLabel8])=>fnHtml`<tr><th scope="row">${fnTr(sLabel8)}</th><td>${fnStatNumber(oCounts[sKey17])}</td></tr>`).join('')}
   <tr class="hc-familytree-stats-total"><th scope="row">${fnTr("Total records (simple sum)")}</th><td>${fnStatNumber(oStat.total)}</td></tr>
  </tbody></table>
  <p class="hc-familytree-hint">${fnTr("Each database row is counted exactly once. Each tree is counted as one record. The breakdown below does not add to the total. History includes all stored records, not just the latest 500 shown.")
    }</p>
  <details class="hc-familytree-stats-breakdown"><summary>${fnTr("Breakdown by type and status")}</summary>
   <div class="hc-familytree-stats-cards">${sCards||fnHtml`<p class="hc-familytree-hint">${fnTr("No detailed statistics are available yet.")}</p>`}</div>
  </details>
 </section>`;
}
//*****************************************************************************
/**
 * @brief Otevře owned statistics v uživatelském rozhraní FamilyTree.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function openOwnedStatistics(){
 try{const oData6=await fnApi('/api/statistics/owned');openModal(fnTr("Statistics for all my trees"),statisticsContent(oData6))}
 catch(oError22){fnToast(oError22.message,'error')}
}
//*****************************************************************************
/**
 * @brief Zpracuje deník úkol pramen id v uživatelském rozhraní FamilyTree.
 * @param {unknown} oTask3 Vstupní hodnota task; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalTaskSourceId(oTask3){
 // CZ: Importér úkolu ukládá původní Q do auditního reason; backend jej vrací jako source_id.
 return String(oTask3.source_id||'').trim().toUpperCase();
}
//*****************************************************************************
/**
 * @brief Zpracuje deník úkol osobu ids v uživatelském rozhraní FamilyTree.
 * @param {unknown} oTask4 Vstupní hodnota task; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalTaskPersonIds(oTask4){
 let aRefs=[];
 try{aRefs=JSON.parse(oTask4.person_refs_json||'[]')}catch(oValue15){}
 if(!Array.isArray(aRefs))return [];
 const aIds9=[];
 for(const oPerson15 of oState?.people||[]){
  const aNames=importedPersonIds(oPerson15.id);
  if(aRefs.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {unknown} oRef3 Hodnota oRef3 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRef3=>[...aNames].some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {string} sKey18 Hodnota sKey18 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sKey18=>sKey18.endsWith('/'+oRef3))))aIds9.push(+oPerson15.id);
 }
 return aIds9;
}
//*****************************************************************************
/**
 * @brief Zpracuje deník úkol items v uživatelském rozhraní FamilyTree.
 * @param {unknown} oJournal2 Vstupní hodnota journal; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalTaskItems(oJournal2){
 const oLegacy=legacyResearchTasks(),oUsed=new Set(),aItems=[];
 for(const oTask5 of oJournal2.tasks||[]){
  const oCode=journalTaskSourceId(oTask5),aPeople4=journalTaskPersonIds(oTask5);
  const aCandidates=oLegacy.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oRow9 Hodnota oRow9 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRow9=>String(legacyIdentity(oRow9)).trim().toUpperCase()===oCode);
  // CZ: stejné Q z různých sad je potenciální kolize. Slučujeme pouze
  // při jednoznačném kandidátu; pokud existuje více, požadujeme vazbu na osobu.
  const aOverlapping=aCandidates.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oRow10 Hodnota oRow10 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRow10=>oRow10.native_person_ids.some(/** @h05-inline
 * @brief Ověří, zda prvek kolekce vyhovuje požadované podmínce.
 * @param {string} sId32 Hodnota sId32 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sId32=>aPeople4.includes(sId32)));
  const oMatch4=aOverlapping.length===1?aOverlapping[0]:(aCandidates.length===1?aCandidates[0]:null);
  if(oMatch4)oUsed.add(oMatch4);
  const aPersonIds=[...new Set([...aPeople4,...(oMatch4?.native_person_ids||[])])];
  aItems.push({code:oCode||oTask5.stable_id?.slice(0,12)||'',title:oTask5.title,status:oTask5.status,details:oTask5.hypothesis||'',attempts:oMatch4?.data?.attempts||'',result:oMatch4?.data?.result||'',
    next:oTask5.next_action||oMatch4?.data?.next_step||'',checkpoint:oMatch4?.data?.checkpoint||'',origin:'journal',personIds: aPersonIds,taskId:oTask5.id,priority:oTask5.priority,source:oMatch4?.origin_key||''});
 }
 for(const oTask6 of oLegacy){
  if(oUsed.has(oTask6))continue;
  const oD8=oTask6.data||{};
  aItems.push({code:legacyIdentity(oTask6),title:oD8.title||oD8.question||'',status:oD8.status||'unknown',details:oD8.target_text||'',attempts:oD8.attempts||'',result:oD8.result||'',next:oD8.next_step||'',
    checkpoint:oD8.checkpoint||'',origin:'legacy',personIds:oTask6.native_person_ids||[],taskId:null,priority:'',source:oTask6.origin_key});
 }
 aItems.sort(/** @h05-inline
 * @brief Porovná dvě položky pro určení jejich pořadí.
 * @param {unknown[]} aA3 Hodnota aA3 předaná callbacku.
 * @param {unknown[]} aB3 Hodnota aB3 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
(aA3,aB3)=>String(aA3.code).localeCompare(String(aB3.code),'cs',{numeric:true})||String(aA3.source).localeCompare(String(aB3.source),'cs'));
 return aItems;
}
//*****************************************************************************
/**
 * @brief Zpracuje deník úkol browser v uživatelském rozhraní FamilyTree.
 * @param {unknown} oJournal3 Vstupní hodnota journal; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalTaskBrowser(oJournal3){
 const aItems2=journalTaskItems(oJournal3);
 const sRows=aItems2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oItem8 Hodnota oItem8 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oItem8=>fnHtml`<article class="hc-familytree-journal-item hc-familytree-task-card" data-task-person-ids="${fnEsc('|'+oItem8.personIds.join('|')+'|')}" data-task-status="${
    fnEsc(fnJournalNormalizeStatus(oItem8.status))}"><div class="hc-familytree-journal-item-head"><strong>${fnEsc(oItem8.code)} · ${fnEsc(oItem8.title)}</strong><span>${
    fnEsc(fnTr(oJournalStatusNames[oItem8.status]||oItem8.status))}</span></div><small>${oItem8.origin==='legacy'?fnTr("Legacy archive – read-only"):fnTr("Current journal")}${
    oItem8.source?' · '+fnEsc(oItem8.source):''}${oItem8.checkpoint?' · '+fnEsc(oItem8.checkpoint):''}</small>${oItem8.details?fnHtml`<p>${fnEsc(oItem8.details)}</p>`:''}${oItem8.attempts?fnHtml`<p><strong>${
    fnTr("Search attempts")}:</strong> ${fnEsc(oItem8.attempts)}</p>`:''}${oItem8.result?fnHtml`<p><strong>${fnTr("Outcome")}:</strong> ${fnEsc(oItem8.result)}</p>`:''}${oItem8.next?fnHtml`<p><strong>${
    fnTr("Next step")}:</strong> ${fnEsc(oItem8.next)}</p>`:''}${oItem8.personIds.length?fnHtml`<div class="hc-familytree-task-persons">${oItem8.personIds.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sId33 Hodnota sId33 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sId33=>{const oP40=byId(sId33);
    return oP40?fnHtml`<button type="button" data-task-open-person="${sId33}">${fnEsc((oP40.given_name+' '+oP40.surname).trim())}</button>`:''}).join('')}</div>`:''}${
    oItem8.taskId&&oState.canEdit?fnHtml`<div class="hc-familytree-journal-actions"><button type="button" data-journal-edit-task="${oItem8.taskId}">${fnTr("Edit status / next step")}\
</button></div>`:''}</article>`).join('');
 return fnHtml`<div data-journal-task-browser class="hc-familytree-journal-task-browser"><p class="hc-familytree-hint">${
    fnTr("Historical Q and current journal tasks are shown together. Original texts remain unchanged; matching tasks are linked for display only.")
    }</p><div class="hc-familytree-journal-task-filters"><label>${fnTr("Search task or Q ID")
    }<input type="search" data-journal-task-search placeholder="Q0002, marriage, register…"></label><label>${fnTr("Person")}<select data-journal-task-person><option value="">${fnTr("All persons")
    }</option>${legacyPersonOptions()}</select></label><label>${fnTr("Status")}<select data-journal-task-status>${journalStatusFilterOptions(aItems2.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oItem9 Hodnota oItem9 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oItem9=>oItem9.status),{includeAll:true})
    }</select></label></div><p data-journal-task-count class="hc-familytree-hint">${aItems2.length} ${fnTr("of tasks")}</p><div class="hc-familytree-journal-task-results">${sRows||fnHtml`<p>${
    fnTr("There are no tasks yet.")}</p>`}</div></div>`;
}
//*****************************************************************************
/**
 * @brief Zpracuje výzkumný deník úkol browser v uživatelském rozhraní FamilyTree.
 * @param {object} oBody3 Vstupní hodnota body; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nPersonId2 Vstupní hodnota personId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function activateJournalTaskBrowser(oBody3,nPersonId2=0){
 const hWidget2=oBody3.querySelector('[data-journal-task-browser]');if(!hWidget2)return;
 const hSearch2=hWidget2.querySelector('[data-journal-task-search]'),hPerson2=hWidget2.querySelector('[data-journal-task-person]'),hStatus2=hWidget2.querySelector('[data-journal-task-status]'),
    hCount2=hWidget2.querySelector('[data-journal-task-count]');
 const oSaved3=journalSavedFilter('tasks');if(oSaved3.search)hSearch2.value=oSaved3.search;if(oSaved3.person)hPerson2.value=oSaved3.person;if(oSaved3.status)hStatus2.value=oSaved3.status;
 /**
 * @brief Aktualizuje stav update2 bez změny uložených genealogických dat.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnUpdate2=()=>{const nId28=+hPerson2.value||0,oQ2=hSearch2.value.trim().toLocaleLowerCase('cs'),oSelectedStatus2=hStatus2.value;
  Object.assign(oSaved3,{search:hSearch2.value,person:hPerson2.value,status:oSelectedStatus2});
  let nVisible=0;
  hWidget2.querySelectorAll('.hc-familytree-task-card').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oCard5 Hodnota oCard5 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oCard5=>{const oMatchPerson=!nId28||oCard5.dataset.taskPersonIds.includes('|'+nId28+'|');
    const oMatchSearch=!oQ2||oCard5.textContent.toLocaleLowerCase('cs').includes(oQ2);oCard5.hidden=!(oMatchPerson&&oMatchSearch&&(!oSelectedStatus2||oCard5.dataset.taskStatus===oSelectedStatus2));if(!oCard5.hidden)nVisible++});
  hCount2.textContent=nVisible+' '+fnTr("visible tasks");
 };
 hSearch2.oninput=fnUpdate2;hPerson2.onchange=fnUpdate2;hStatus2.onchange=fnUpdate2;if(nPersonId2)hPerson2.value=String(nPersonId2);fnUpdate2();
 hWidget2.querySelectorAll('[data-task-open-person]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hButton10 Hodnota hButton10 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hButton10=>hButton10.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>personDetail(+hButton10.dataset.taskOpenPerson));
}
//*****************************************************************************
/**
 * @brief Zpracuje deník row markup v uživatelském rozhraní FamilyTree.
 * @param {unknown} oTab3 Vstupní hodnota tab; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} aRows4 Vstupní hodnota rows; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalRowMarkup(oTab3,aRows4){
 if(oTab3==='tasks')return journalTaskBrowser(journal);
 // CZ: Výsledky jsou už vyfiltrovány volajícím; žádný záznam se nemaže. 
 if(!aRows4.length)return fnHtml`<p class="hc-familytree-hint">${fnTr("No records yet.")}</p>`;
 return aRows4.slice(0,150).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oRow11 Hodnota oRow11 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oRow11=>{
  if(oTab3==='tasks')return fnHtml`<article class="hc-familytree-journal-item"><div class="hc-familytree-journal-item-head"><strong>${fnEsc(oRow11.title)}</strong><span>${
    fnEsc(fnTr(oJournalStatusNames[oRow11.status]||oRow11.status))}</span></div><p>${fnEsc(oRow11.hypothesis||'')}</p><small>${fnEsc(oRow11.next_action||'')} · ${fnEsc(oRow11.priority||'')}</small>${
    oState.canEdit?fnHtml`<div class="hc-familytree-journal-actions"><button type="button" data-journal-edit-task="${oRow11.id}">${fnTr("Edit status / next step")}</button></div>`:''}</article>`;
  if(oTab3==='searches')return fnHtml`<article class="hc-familytree-journal-item"><div class="hc-familytree-journal-item-head"><strong>${fnEsc(fnTr(oJournalStatusNames[oRow11.outcome]||oRow11.outcome))
    }</strong><small>${fnEsc(oRow11.actor_uid)} · ${new Date(Number(oRow11.created_at)*1000).toLocaleString()}</small></div><p>${fnEsc(oRow11.query_text)}</p>${oRow11.source_url?fnHtml`<a href="${
    fnEsc(oRow11.source_url)}" target="_blank" rel="noopener noreferrer">${fnTr("Open source")}</a>`:''}<small>${fnEsc(oRow11.notes||'')}</small></article>`;
  if(oTab3==='evidence')return fnHtml`<article class="hc-familytree-journal-item"><div class="hc-familytree-journal-item-head"><strong>${fnEsc(oRow11.archive||fnTr("Archive finding"))} · ${
    fnEsc(oRow11.signature||'')}</strong><span>${fnEsc(fnTr(oJournalStatusNames[oRow11.status]||oRow11.status))}</span></div><small>${fnTr("Image")}: ${fnEsc(oRow11.image_number||'—')}</small><p>${
    fnEsc(oRow11.transcription||'')}</p>${oRow11.source_url?fnHtml`<a href="${fnEsc(oRow11.source_url)}" target="_blank" rel="noopener noreferrer">${fnTr("Open original")}</a>`:''}\
<small>${fnEsc(oRow11.notes||'')}</small></article>`;
  if(oTab3==='proposals'){let oDiff={};try{oDiff=JSON.parse(oRow11.changes_json||'{}')}catch(oValue16){
    }return fnHtml`<article class="hc-familytree-journal-item"><div class="hc-familytree-journal-item-head"><strong>${fnTr("Person proposal")} ${fnEsc(oRow11.target_uid)}</strong><span>${
    fnEsc(fnTr(oJournalStatusNames[oRow11.status]||oRow11.status))}</span></div>${Object.entries(oDiff).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sField,oChange2] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sField,oChange2])=>fnHtml`<p><b>${fnEsc(sField)}</b>: <del>${fnEsc(oChange2.before||'—')
    }</del> → <strong>${fnEsc(oChange2.after||'—')}</strong></p>`).join('')}<small>${fnEsc(oRow11.reason||'')}</small>${
    oRow11.status==='pending'&&oState.canEdit?fnHtml`<div class="hc-familytree-journal-actions"><button data-journal-review="${oRow11.id}" data-journal-decision="approve" class="primary">${
    fnTr("Approve (verified evidence required)")}</button><button data-journal-review="${oRow11.id}" data-journal-decision="postpone">${fnTr("Postpone")}</button><button data-journal-review="${oRow11.id
    }" data-journal-decision="reject">${fnTr("Reject")}</button></div>`:''}</article>`;}
  let oBefore2={},oAfter2={};try{oBefore2=JSON.parse(oRow11.before_json||'{}');oAfter2=JSON.parse(oRow11.after_json||'{}')}catch(oValue17){}
  const aModified=Object.keys(oAfter2||{}).filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {string} sKey19 Hodnota sKey19 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
sKey19=>['given_name','surname','birth_surname','birth_date','death_date','birth_place','death_place','occupation','notes'].includes(sKey19)&&oBefore2?.[sKey19]!==oAfter2?.[sKey19]);
  return fnHtml`<article class="hc-familytree-journal-item"><div class="hc-familytree-journal-item-head"><strong>${fnEsc(fnTr(oRow11.action))} · ${fnEsc(fnTr(oRow11.entity_type))}</strong><small>${
    fnEsc(oRow11.actor_uid)} · ${new Date(Number(oRow11.created_at)*1000).toLocaleString()}</small></div>${aModified.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {string} sK Hodnota sK předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
sK=>fnHtml`<p><b>${fnEsc(sK)}</b>: ${fnEsc(String(oBefore2[sK]??'—').slice(0,130))} → ${
    fnEsc(String(oAfter2[sK]??'—').slice(0,130))}</p>`).join('')}<small>${fnEsc(oRow11.reason||'')} · ${fnEsc(oRow11.entity_uid)}</small>${
    oRow11.action==='update'&&oRow11.entity_type==='hc_familytree_people'&&oState.canEdit?fnHtml`<div class="hc-familytree-journal-actions"><button data-journal-revert="${oRow11.id}">${
    fnTr("Revert this change")}</button></div>`:''}</article>`;
 }).join('');
}
// CZ: Ostatní karty deníku jsou filtrovány PŘED limitem zobrazení;
// jinak by uživatel nemohl dohledat starší hledání či auditní události.
/**
 * @brief Připraví řádky pravidelného výpisu výzkumného deníku.
 * @param {unknown} oTab4 Kontextová hodnota oTab4 potřebná pro daný výpočet.
 * @param {unknown} oJournal4 Kontextová hodnota oJournal4 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnJournalRegularRows=(oTab4,oJournal4)=>oTab4==='searches'?oJournal4.searches:oTab4==='evidence'?oJournal4.evidence:oTab4==='proposals'?oJournal4.proposals:oJournal4.history;
/**
 * @brief Sestaví nebo ověří popis stavu položky výzkumného deníku.
 * @param {unknown} oTab5 Kontextová hodnota oTab5 potřebná pro daný výpočet.
 * @param {unknown} oRow12 Kontextová hodnota oRow12 potřebná pro daný výpočet.
 * @returns {unknown} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnJournalRegularStatus=(oTab5,oRow12)=>fnJournalNormalizeStatus(oTab5==='searches'?oRow12.outcome:oTab5==='history'?oRow12.action:oRow12.status);
//*****************************************************************************
/**
 * @brief Zpracuje deník rows v uživatelském rozhraní FamilyTree.
 * @param {unknown} oTab6 Vstupní hodnota tab; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oJournal5 Vstupní hodnota journal; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {unknown} Hodnota použitá volající částí rozhraní.
 */
function journalRows(oTab6,oJournal5){
 if(oTab6==='tasks')return journalTaskBrowser(oJournal5);
 const aRows5=fnJournalRegularRows(oTab6,oJournal5),aStates=aRows5.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oRow13 Hodnota oRow13 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oRow13=>fnJournalRegularStatus(oTab6,oRow13));
 const sLabel9=oTab6==='history'?fnTr("Action type"):oTab6==='searches'?fnTr("Search outcome"):fnTr("Status");
 return fnHtml`<div class="hc-familytree-journal-record-browser" data-journal-record-browser="${oTab6}"><div class="hc-familytree-journal-record-filters"><label>${fnTr("Search entries")
    }<input type="search" data-journal-record-search placeholder="${fnTr("Title, signature, text, person…")}"></label><label>${sLabel9}<select data-journal-record-status>${
    journalStatusFilterOptions(aStates)}</select></label></div><p class="hc-familytree-hint" data-journal-record-count role="status"></p>\
<div class="hc-familytree-journal-record-results" data-journal-record-results></div></div>`;
}
//*****************************************************************************
/**
 * @brief Zpracuje výzkumný deník records v uživatelském rozhraní FamilyTree.
 * @param {object} oBody4 Vstupní hodnota body; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oTab7 Vstupní hodnota tab; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oJournal6 Vstupní hodnota journal; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function activateJournalRecords(oBody4,oTab7,oJournal6){
 const hWidget3=oBody4.querySelector('[data-journal-record-browser]');if(!hWidget3)return;
 const hSearch3=hWidget3.querySelector('[data-journal-record-search]'),hStatus3=hWidget3.querySelector('[data-journal-record-status]'),
    hResults2=hWidget3.querySelector('[data-journal-record-results]'),hCount3=hWidget3.querySelector('[data-journal-record-count]');
 const aRows6=fnJournalRegularRows(oTab7,oJournal6),oSaved4=journalSavedFilter(oTab7);
 if(oSaved4.search)hSearch3.value=oSaved4.search;if(oSaved4.status)hStatus3.value=oSaved4.status;
 /**
 * @brief Vykreslí příslušnou část uživatelského rozhraní na základě dostupných dat.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
const fnRender2=()=>{
  const oNeedle2=hSearch3.value.trim().toLocaleLowerCase('cs'),bSelected4=hStatus3.value;
  Object.assign(oSaved4,{search:hSearch3.value,status:bSelected4});
  const aMatching2=aRows6.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oRow14 Hodnota oRow14 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oRow14=>(!bSelected4||fnJournalRegularStatus(oTab7,oRow14)===bSelected4)&&(!oNeedle2||JSON.stringify(oRow14).toLocaleLowerCase('cs').includes(oNeedle2)));
  const aShown2=aMatching2.slice(0,150);
  hCount3.textContent=fnTr("Found")+': '+aMatching2.length+' · '+fnTr("Shown")+': '+aShown2.length+' / '+aRows6.length;
  hResults2.innerHTML=journalRowMarkup(oTab7,aShown2);
  // CZ: Akční tlačítka návrhů a historie se po překreslení znovu naváží.
  attachJournalRowActions(oBody4,oTab7,oJournal6);
 };
 hSearch3.oninput=fnRender2;hStatus3.onchange=fnRender2;fnRender2();
}
//*****************************************************************************
/**
 * @brief Exportuje výzkum výzkumný deník soubor v uživatelském rozhraní FamilyTree.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function exportResearchJournalFile(){
 if(!nCurrent||!oState)return;
 const nTreeId10=nCurrent;
 try{
  const oResponse3=await fetch(OC.generateUrl('/apps/'+sAPP+'/api/trees/'+nTreeId10+'/journal/export'),{credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json'}});
  if(!oResponse3.ok){let sError='HTTP '+oResponse3.status;try{sError=(await oResponse3.json()).error||sError}catch(oValue18){}throw Error(sError)}
  const oBlob3=await oResponse3.blob();
  if(oBlob3.size>1024*1024)throw Error(fnTr("Journal export exceeded the 1 MiB limit."));
  const oDocumentData=JSON.parse(await oBlob3.text());
  if(oDocumentData.format!=='hc-familytree-research-journal'||oDocumentData.formatVersion!==1)throw Error(fnTr("Invalid journal export."));
  downloadArchiveBlob(new Blob([JSON.stringify(oDocumentData,null,2)],{type:'application/json;charset=utf-8'}),`hc-familytree-journal-${nTreeId10}-${new Date().toISOString().slice(0,10)}.json`);
  fnToast(fnTr("The journal is ready for download."),'success');
 }catch(oError23){fnToast(oError23.message,'error')}
}
//*****************************************************************************
/**
 * @brief Otevře společný import originálních příloh a strukturovaných JSON záznamů deníku.
 * @returns {Promise<void>} Vytvoří dialog; síťové zápisy probíhají až po potvrzení.
 */
async function importResearchJournalFile(){
 if(!nCurrent||!oState?.canEdit)return;
 const nTreeId=nCurrent,sTreeName=currentTreeName();
 const hBody=openModal(fnTr('Import research journal')+' · '+sTreeName,fnHtml`<div class="hc-familytree-journal-import hc-familytree-transfer-dialog">
 <label>${fnEsc(fnTr('Type'))}<select id="hc-familytree-journal-import-mode"><option value="files">${fnEsc(fnTr('Import files as attachments'))}</option><option value="json">${fnEsc(fnTr('Research journal file (JSON)'))}</option></select></label>
 <p id="hc-familytree-journal-import-intro"></p>
 <label><span id="hc-familytree-journal-import-label">${fnEsc(fnTr('Add files'))}</span><input id="hc-familytree-journal-import-file" type="file" multiple></label>
 <p id="hc-familytree-journal-import-hint" class="hc-familytree-hint"></p>
 <div id="hc-familytree-journal-import-status" class="hc-familytree-transfer-status" role="status" aria-live="polite"></div>
 <div class="hc-familytree-form-actions"><button type="button" data-close>${fnEsc(fnTr('Cancel'))}</button><button type="button" id="hc-familytree-journal-import-preview">${fnEsc(fnTr('Preview file'))}</button><button type="button" id="hc-familytree-journal-import-apply" class="primary" disabled>${fnEsc(fnTr('Import files'))}</button></div></div>`,{closeOnBackdrop:false,closeOnEscape:false});
 const hMode=hBody.querySelector('#hc-familytree-journal-import-mode'),hInput=hBody.querySelector('#hc-familytree-journal-import-file'),hStatus=hBody.querySelector('#hc-familytree-journal-import-status'),hPreview=hBody.querySelector('#hc-familytree-journal-import-preview'),hApply=hBody.querySelector('#hc-familytree-journal-import-apply');
 const hIntro=hBody.querySelector('#hc-familytree-journal-import-intro'),hLabel=hBody.querySelector('#hc-familytree-journal-import-label'),hHint=hBody.querySelector('#hc-familytree-journal-import-hint');
 let oApproved=null,bBusy=false;
 /** @brief Ověří, že dialog stále patří otevřenému rodokmenu. @returns {boolean} Platnost kontextu, bez vedlejších účinků. */
 function fnActive(){return hBody.isConnected&&nCurrent===nTreeId&&Boolean(oState?.canEdit);}
 /** @brief Změní dostupnost ovládání během požadavku. @param {boolean} bValue Probíhá síťová operace. @returns {void} Mění stav prvků. */
 function fnBusy(bValue){bBusy=bValue;hMode.disabled=bValue;hInput.disabled=bValue;hPreview.disabled=bValue;hApply.disabled=bValue||!oApproved;}
 /** @brief Zobrazí seznam souborů a jejich velikosti, bez zápisu na server. @returns {void} Mění náhled a schválenou dávku. */
 function fnPreviewFiles(){
  oApproved=null;hStatus.replaceChildren();hApply.disabled=true;
  const aFiles=Array.from(hInput.files||[]);if(!aFiles.length){hStatus.textContent=fnTr('Select files.');return;}
  const hList=document.createElement('ul');let bValid=true;
  for(const oFile of aFiles){const hItem=document.createElement('li');hItem.textContent=oFile.name+' · '+(oFile.size/1048576).toFixed(2)+' MiB';
   if(oFile.size>48*1048576){bValid=false;hItem.textContent+=' — '+fnTr('Attachment exceeds the 48 MiB limit.');}hList.append(hItem);}
  hStatus.append(hList);if(bValid){oApproved={mode:'files',files:aFiles};hApply.disabled=false;}
 }
 /** @brief Přepne typ importu a zruší předchozí výběr. @returns {void} Aktualizuje formulář. */
 function fnMode(){
  const bJson=hMode.value==='json';oApproved=null;hInput.value='';hInput.multiple=!bJson;
  if(bJson)hInput.accept='.json,application/json';else hInput.removeAttribute('accept');
  hLabel.textContent=fnTr(bJson?'Research journal file (JSON)':'Add files');
  hIntro.textContent=fnTr(bJson?'Imports only research tasks, searches, and candidate evidence. People, relationships, events, and existing assertions are not modified.':'Files are stored as attachments without changing research records.');
  hHint.textContent=fnTr(bJson?'Preview comes first. Re-importing the same source safely skips existing entries. Imported evidence cannot automatically become verified.':'Maximum 48 MiB per file.');
  hPreview.hidden=!bJson;hApply.textContent=fnTr(bJson?'Import reviewed records':'Import files');hStatus.replaceChildren();fnBusy(false);
 }
 /** @brief Zkontroluje JSON na serveru a uloží potvrzovací otisk. @returns {Promise<void>} Síťový náhled, bez importu. */
 async function fnPreviewJson(){
  if(bBusy||!fnActive()||hMode.value!=='json')return;
  oApproved=null;hApply.disabled=true;const oFile=hInput.files?.[0];
  if(!oFile){hStatus.textContent=fnTr('Select a JSON file.');return;}
  if(oFile.size>1048576||oFile.size<2){hStatus.textContent=fnTr('File must be at most 1 MiB.');return;}
  fnBusy(true);hStatus.textContent=fnTr('Checking research journal…');
  try{
   const oDocument=JSON.parse(await oFile.text());
   if(!oDocument||typeof oDocument!=='object'||Array.isArray(oDocument))throw Error(fnTr('File is not a valid JSON object.'));
   const oResult=await fnApi('/api/trees/'+nTreeId+'/journal/import/preview',{method:'POST',body:JSON.stringify({document:oDocument})});
   if(!fnActive())return;
   if(Number(oResult.total_new)>0)oApproved={mode:'json',document:oDocument,sha256:oResult.sha256,file:oFile};
   hStatus.innerHTML=fnHtml`<strong>${fnEsc(fnTr('Source collection'))}: ${fnEsc(oResult.source)}</strong><p>${fnEsc(fnTr('New'))}: ${Number(oResult.total_new)||0} · ${fnEsc(fnTr('Already present'))}: ${Number(oResult.total_existing)||0}</p><p>${fnEsc(fnTr('Tasks'))}: +${Number(oResult.counts.tasks.new)||0} / ${Number(oResult.counts.tasks.existing)||0} · ${fnEsc(fnTr('Searches'))}: +${Number(oResult.counts.searches.new)||0} / ${Number(oResult.counts.searches.existing)||0} · ${fnEsc(fnTr('Evidence'))}: +${Number(oResult.counts.evidence.new)||0} / ${Number(oResult.counts.evidence.existing)||0}</p><p>${fnEsc(oResult.warning)}</p>`;
  }catch(oError){oApproved=null;hStatus.textContent=oError.message||fnTr('The import file is invalid.');}finally{fnBusy(false);}
 }
 /** @brief Nahraje schválenou dávku jako samostatné originály a obnoví seznam příloh. @param {Array<File>} aFiles Vybrané soubory. @returns {Promise<void>} Síťové zápisy; chyby jednotlivých souborů zůstanou v dialogu. */
 async function fnImportFiles(aFiles){
  let nSaved=0;const aErrors=[];
  for(const oFile of aFiles){
   if(!fnActive())break;
   hStatus.textContent=fnTr('Import files')+' · '+(nSaved+aErrors.length+1)+' / '+aFiles.length;
   const oData=new FormData();oData.append('attachment',oFile,oFile.name);oData.append('target','');oData.append('description','');
   try{await fnApi('/api/trees/'+nTreeId+'/journal/attachments',{method:'POST',body:oData});nSaved++;}
   catch(oError){aErrors.push(oFile.name+': '+oError.message);}
  }
  // CZ: Obnoví data i po částečném úspěchu. Opakování dávky nikdy není automatické.
  if(nCurrent===nTreeId&&nSaved){try{const oFresh=await fnApi('/api/trees/'+nTreeId);if(nCurrent===nTreeId){oState.documents=oFresh.documents;oState.documentLinks=oFresh.documentLinks;}}
   catch(oError){aErrors.push(fnTr('The import was saved, but the tree could not be refreshed: ')+oError.message);}}
  if(!fnActive())return;
  hInput.value='';hStatus.textContent=fnTr('Saved.')+' · '+nSaved+' / '+aFiles.length;
  if(aErrors.length){const hList=document.createElement('ul');for(const sError of aErrors){const hItem=document.createElement('li');hItem.textContent=sError;hList.append(hItem);}hStatus.append(hList);return;}
  fnToast(fnTr('Saved.')+' · '+nSaved,'success');await openResearchJournal('attachments');
 }
 /** @brief Provede právě schválený import JSON nebo originálů. @returns {Promise<void>} Mění data výhradně přes autorizované API. */
 async function fnApply(){
  if(bBusy||!fnActive()||!oApproved||oApproved.mode!==hMode.value)return;
  const oImport=oApproved;
  if(oImport.mode==='json'&&hInput.files?.[0]!==oImport.file)return;
  if(oImport.mode==='files'&&(hInput.files.length!==oImport.files.length||oImport.files.some((oFile,nIndex)=>hInput.files[nIndex]!==oFile)))return;
  oApproved=null;fnBusy(true);
  try{
   if(oImport.mode==='files'){await fnImportFiles(oImport.files);return;}
   hStatus.textContent=fnTr('Importing reviewed research entries…');
   const oResult=await fnApi('/api/trees/'+nTreeId+'/journal/import/apply',{method:'POST',body:JSON.stringify({document:oImport.document,preview_sha256:oImport.sha256})});
   if(fnActive()){closeModal();fnToast(fnTr('New entries imported: ')+oResult.total_new,'success');await openResearchJournal('tasks');}
  }catch(oError){hStatus.textContent=oError.message||fnTr('Import failed.');}
  finally{fnBusy(false);}
 }
 /** @brief Při změně výběru zneplatní staré potvrzení a zobrazí seznam příloh. @returns {void} Aktualizuje dialog. */
 function fnSelection(){oApproved=null;hApply.disabled=true;hStatus.replaceChildren();if(hMode.value==='files')fnPreviewFiles();}
 hMode.onchange=fnMode;hInput.onchange=fnSelection;hPreview.onclick=fnPreviewJson;hApply.onclick=fnApply;fnMode();
}
//*****************************************************************************
/**
 * @brief Zpracuje výzkumný deník row actions v uživatelském rozhraní FamilyTree.
 * @param {object} oBody5 Vstupní hodnota body; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oTab8 Vstupní hodnota tab; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {unknown} oJournal7 Vstupní hodnota journal; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {void} Funkce nevrací hodnotu.
 */
function attachJournalRowActions(oBody5,oTab8,oJournal7){
 const nTreeId12=nCurrent,hErrorStatus=oBody5.querySelector('#hc-familytree-journal-status');
 oBody5.querySelectorAll('[data-journal-review]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hButton11 Hodnota hButton11 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hButton11=>hButton11.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  const nId29=+hButton11.dataset.journalReview,oDecision=hButton11.dataset.journalDecision;
  if(!(await fnConfirmDialog({title:fnTr("Review proposed change?"),message:oDecision==='approve'?fnTr("Approval will modify person data. Linked verified evidence is required."):
    fnTr("The family tree will remain unchanged."),confirmLabel:fnTr("Continue"),cancelLabel:fnTr("Cancel")})))return;
  try{await fnApi('/api/journal/proposals/'+nId29+'/review',{method:'POST',body:JSON.stringify({decision: oDecision})});if(oDecision==='approve')await selectTree(nTreeId12);
    await openResearchJournal('proposals')}catch(oError26){hErrorStatus.textContent=oError26.message;fnToast(oError26.message,'error')}
 });
 oBody5.querySelectorAll('[data-journal-revert]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hButton12 Hodnota hButton12 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hButton12=>hButton12.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async()=>{
  if(!(await fnConfirmDialog({title:fnTr("Revert person change?"),message:fnTr("Reverting creates a new audit entry without deleting the original history."),confirmLabel:fnTr("Revert"),cancelLabel:fnTr("Cancel")})))return;
  try{await fnApi('/api/journal/history/'+hButton12.dataset.journalRevert+'/revert',{method:'POST',body:'{}'});await selectTree(nTreeId12);await openResearchJournal('history')}catch(oError27){
    hErrorStatus.textContent=oError27.message;fnToast(oError27.message,'error')}
 });
}
//*****************************************************************************
/**
 * @brief Sestaví seznam cílů přílohy v daném deníku, bez změny stavu.
 * @param {object} oJournal Úkoly, hledání a nálezy. @returns {Array} Volby cíle.
 */
function journalAttachmentTargets(oJournal){
 const aTargets=[{value:'',label:fnTr('Unassigned')}];
 for(const oTask of oJournal.tasks)aTargets.push({value:'task:'+oTask.id,label:fnTr('Research tasks')+' · '+oTask.title});
 for(const oSearch of oJournal.searches)aTargets.push({value:'search:'+oSearch.id,label:fnTr('Search log')+' · '+String(oSearch.query_text||'').slice(0,100)});
 for(const oEvidence of oJournal.evidence)aTargets.push({value:'evidence:'+oEvidence.id,label:fnTr('Archive finding')+' · '+[oEvidence.archive,oEvidence.signature,oEvidence.image_number].filter(Boolean).join(' · ')+' #'+oEvidence.id});
 return aTargets;
}
/**
 * @brief Vykreslí přílohy s volbou záznamu, náhledem a formulářem pro hromadný výběr.
 * @param {object} oJournal Data deníku. @returns {string} HTML bez změny stavu.
 */
function journalAttachmentsView(oJournal){
 const aTargets=journalAttachmentTargets(oJournal),aDocs=(oState.documents||[]).filter(oDoc=>oDoc.document_type==='journal_attachment');
 const sOptions=aTargets.map(oTarget=>`<option value="${fnEsc(oTarget.value)}">${fnEsc(oTarget.label)}</option>`).join('');
 const aRows=[];
 for(const oDoc of aDocs){
  const oLink=(oState.documentLinks||[]).find(oLink=>+oLink.document_id===+oDoc.id&&['task','search','evidence'].includes(oLink.link_type));
  const sTarget=oLink?oLink.link_type+':'+oLink.target_id:'',sLabel=aTargets.find(oTarget=>oTarget.value===sTarget)?.label||fnTr('Unassigned');
  const sUrl=fnEsc(OC.generateUrl('/apps/'+sAPP+'/api/documents/'+Number(oDoc.id)+'/file')),bPreview=['image/jpeg','image/png','image/gif','image/webp','application/pdf'].includes(oDoc.mime_type);
  aRows.push(fnHtml`<article class="hc-familytree-journal-item"><div class="hc-familytree-journal-item-head"><strong>${fnEsc(oDoc.title)}</strong><small>${fnEsc(oDoc.mime_type||'')}</small></div><p>${fnEsc(oDoc.description||'')}</p><small>${fnEsc(sLabel)}</small>
   <div class="hc-familytree-journal-actions">${bPreview?`<a href="${sUrl}" target="_blank" rel="noopener noreferrer">${fnEsc(fnTr('Open'))}</a>`:''}<a href="${sUrl}?download=1">${fnEsc(fnTr('Download file'))}</a>
   ${oState.canEdit?`<button type="button" data-journal-attachment-edit="${Number(oDoc.id)}">${fnEsc(fnTr('Edit'))}</button><button type="button" data-journal-attachment-remove="${Number(oDoc.id)}">${fnEsc(fnTr('Remove'))}</button>`:''}</div></article>`);
 }
 return fnHtml`<div class="hc-familytree-journal-content"><div class="hc-familytree-journal-list">${aRows.join('')||`<p>${fnEsc(fnTr('No attachments yet.'))}</p>`}</div>
 ${oState.canEdit?fnHtml`<form data-journal-attachment-form class="hc-familytree-journal-form"><h3>${fnEsc(fnTr('Add files'))}</h3>
 <label>${fnEsc(fnTr('Add files'))}<input type="file" name="attachment" multiple required></label><p class="hc-familytree-hint">${fnEsc(fnTr('Maximum 48 MiB per file.'))}</p>
 <label>${fnEsc(fnTr('Link to journal entry'))}<select name="target">${sOptions}</select></label>
 <label>${fnEsc(fnTr('Description'))}<textarea name="description" maxlength="12000"></textarea></label>
 <button class="primary" type="submit">${fnEsc(fnTr('Add files'))}</button></form>`:''}</div>`;
}
/**
 * @brief Naváže akce příloh. Nahrává jednotlivé originály, při částečném neúspěchu obnoví seznam.
 * @param {HTMLElement} hBody Dialog. @param {object} oJournal Data deníku.
 * @param {number} nTreeId Zachycený rodokmen. @returns {void} Mění rozhraní a volá API.
 */
function activateJournalAttachments(hBody,oJournal,nTreeId){
 const hForm=hBody.querySelector('[data-journal-attachment-form]');
 const hStatus=hBody.querySelector('#hc-familytree-journal-status');
 /** @brief Obnoví data a dialog, pouze pokud je stále otevřen tentýž rodokmen. @returns {Promise<void>} Načtení stavu. */
 async function fnReload(){
  if(nCurrent!==nTreeId)return;
  const oFresh=await fnApi('/api/trees/'+nTreeId);
  if(nCurrent!==nTreeId)return;
  oState.documents=oFresh.documents;oState.documentLinks=oFresh.documentLinks;
  if(hBody.isConnected&&sLastJournalTab==='attachments')await openResearchJournal('attachments');
 }
 if(hForm)hForm.onsubmit=async function(oEvent){
  oEvent.preventDefault();const hButton=hForm.querySelector('button[type="submit"]');hButton.disabled=true;
  const aFiles=Array.from(hForm.elements.attachment.files),sTarget=hForm.elements.target.value,sDescription=hForm.elements.description.value;const aErrors=[];let nSaved=0;
  for(const oFile of aFiles){
   if(nCurrent!==nTreeId)break;
   if(oFile.size>48*1024*1024){aErrors.push(oFile.name+': '+fnTr('Attachment exceeds the 48 MiB limit.'));continue;}
   const oData=new FormData();oData.append('attachment',oFile,oFile.name);oData.append('target',sTarget);oData.append('description',sDescription);
   try{await fnApi('/api/trees/'+nTreeId+'/journal/attachments',{method:'POST',body:oData});nSaved++;}
   catch(oError){aErrors.push(oFile.name+': '+oError.message);}
  }
  try{await fnReload();if(nSaved)fnToast(fnTr('Saved.')+' · '+nSaved,'success');}
  catch(oError){aErrors.push(oError.message);}
  if(aErrors.length)fnToast(aErrors.join('\n'),'error');hButton.disabled=false;
 };
 for(const hButton of hBody.querySelectorAll('[data-journal-attachment-remove]'))hButton.onclick=async function(){
  if(!await fnConfirmDialog({title:fnTr('Remove document from the family tree?'),message:fnTr('Remove attachment from the journal?'),confirmLabel:fnTr('Remove'),cancelLabel:fnTr('Cancel'),danger:true}))return;
  hButton.disabled=true;try{await fnApi('/api/documents/'+Number(hButton.dataset.journalAttachmentRemove),{method:'DELETE'});await fnReload();}catch(oError){hStatus.textContent=oError.message;hButton.disabled=false;}
 };
 for(const hButton of hBody.querySelectorAll('[data-journal-attachment-edit]'))hButton.onclick=function(){
  const oDoc=(oState.documents||[]).find(oItem=>+oItem.id===+hButton.dataset.journalAttachmentEdit);if(!oDoc)return;
  const oLink=(oState.documentLinks||[]).find(oLink=>+oLink.document_id===+oDoc.id&&['task','search','evidence'].includes(oLink.link_type));
  const sTarget=oLink?oLink.link_type+':'+oLink.target_id:'';
  const sOptions=journalAttachmentTargets(oJournal).map(oTarget=>`<option value="${fnEsc(oTarget.value)}" ${oTarget.value===sTarget?'selected':''}>${fnEsc(oTarget.label)}</option>`).join('');
  const hEdit=openModal(fnTr('Edit'),fnHtml`<form data-journal-attachment-edit-form class="hc-familytree-journal-form"><label>${fnEsc(fnTr('Name'))}<input name="title" required maxlength="255" value="${fnEsc(oDoc.title)}"></label><label>${fnEsc(fnTr('Description'))}<textarea name="description" maxlength="12000">${fnEsc(oDoc.description||'')}</textarea></label><label>${fnEsc(fnTr('Link to journal entry'))}<select name="target">${sOptions}</select></label><div class="hc-familytree-form-actions"><button type="button" data-journal-attachment-back>${fnEsc(fnTr('Cancel'))}</button><button type="submit" class="primary">${fnEsc(fnTr('Save'))}</button></div><p role="status" data-journal-attachment-error></p></form>`);
  hEdit.querySelector('[data-journal-attachment-back]').onclick=()=>openResearchJournal('attachments');
  const hEditForm=hEdit.querySelector('[data-journal-attachment-edit-form]');
  hEditForm.onsubmit=async function(oEvent){oEvent.preventDefault();const hSave=hEditForm.querySelector('button[type="submit"]');hSave.disabled=true;
   try{await fnApi('/api/journal/attachments/'+oDoc.id,{method:'PUT',body:JSON.stringify(fnFormData(hEditForm))});await fnReload();if(nCurrent===nTreeId&&hEdit.isConnected)await openResearchJournal('attachments');}
   catch(oError){hEdit.querySelector('[data-journal-attachment-error]').textContent=oError.message;hSave.disabled=false;}
  };
 };
}

/**
 * @brief Otevře výzkum výzkumný deník v uživatelském rozhraní FamilyTree.
 * @param {unknown} oTab9 Vstupní hodnota tab; význam odpovídá zpracovávanému prvku nebo stavu.
 * @param {number} nPersonId3 Vstupní hodnota personId; význam odpovídá zpracovávanému prvku nebo stavu.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function openResearchJournal(oTab9=sLastJournalTab,nPersonId3=0){
 if(!nCurrent||!oState)return;
 const nTreeId13=nCurrent;
 sLastJournalTab=Object.hasOwn(oJournalTabNames,oTab9)?oTab9:'archive';
 const bIsLegacy=sLastJournalTab==='archive'||sLastJournalTab==='media';
 let oJournal8=null,oStat2=null;
 try{
  if(sLastJournalTab==='statistics')oStat2=await fnApi('/api/trees/'+nTreeId13+'/statistics');
  else if(!bIsLegacy)oJournal8=await fnApi('/api/trees/'+nTreeId13+'/journal');
 }catch(oError28){fnToast(oError28.message,'error');return}
 if(nCurrent!==nTreeId13)return;
 const oDisplay=sLastJournalTab==='attachments'?journalAttachmentsView(oJournal8):bIsLegacy?legacyJournalView(sLastJournalTab):(sLastJournalTab==='statistics'?statisticsContent(oStat2):
    fnHtml`<div class="hc-familytree-journal-content"><div class="hc-familytree-journal-list">${journalRows(sLastJournalTab,oJournal8)}</div>${journalFormFor(sLastJournalTab,oJournal8)}</div>`);
 const oBody6=openModal(fnTr("Research journal")+' · '+currentTreeName(),fnHtml`<div class="hc-familytree-journal"><div class="hc-familytree-journal-tabs" role="tablist">${
    Object.entries(oJournalTabNames).map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} arg0 Rozbalovaný parametr [sKey20,sLabel10] se vstupními údaji.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
([sKey20,sLabel10])=>fnHtml`<button type="button" role="tab" data-journal-tab="${sKey20}" aria-selected="${sKey20===sLastJournalTab?'true':'false'}" class="${
    sKey20===sLastJournalTab?'active':''}">${fnTr(sLabel10)}</button>`).join('')}</div><div class="hc-familytree-journal-import-control">${
    oState.canEdit?fnHtml`<button type="button" id="hc-familytree-journal-import-open">⬆ ${fnTr("Import research journal")}</button>`:''
    }<button type="button" id="hc-familytree-journal-export-open">⬇ ${fnTr("Export research journal (JSON)")}</button></div>${oDisplay
    }<div id="hc-familytree-journal-status" class="hc-familytree-transfer-status" role="status" aria-live="polite"></div></div>`,{closeOnBackdrop:false,closeOnEscape:false});
 if(bIsLegacy){activateLegacyJournal(oBody6,sLastJournalTab);if(nPersonId3){const hPicker=oBody6.querySelector('[data-legacy-person]');hPicker.value=String(nPersonId3);hPicker.dispatchEvent(new Event('change'))}}
 if(sLastJournalTab==='tasks')activateJournalTaskBrowser(oBody6,nPersonId3);
 if(sLastJournalTab==='attachments')activateJournalAttachments(oBody6,oJournal8,nTreeId13);
 if(!bIsLegacy&&sLastJournalTab!=='attachments'&&sLastJournalTab!=='tasks'&&sLastJournalTab!=='statistics')activateJournalRecords(oBody6,sLastJournalTab,oJournal8);
 const hErrorStatus2=oBody6.querySelector('#hc-familytree-journal-status');
 oBody6.querySelectorAll('[data-journal-tab]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hButton13 Hodnota hButton13 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hButton13=>hButton13.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>openResearchJournal(hButton13.dataset.journalTab));
 oBody6.querySelector('#hc-familytree-journal-import-open')?.addEventListener('click',importResearchJournalFile);
 oBody6.querySelector('#hc-familytree-journal-export-open')?.addEventListener('click',exportResearchJournalFile);
 const hForm=oBody6.querySelector('#hc-familytree-journal-form');
 if(hForm)hForm.onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oEvent8 Hodnota oEvent8 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oEvent8=>{
  oEvent8.preventDefault();const hButton14=hForm.querySelector('button[type="submit"]');hButton14.disabled=true;
  const oData7=fnFormData(hForm),sPath7={tasks:'tasks',searches:'searches',evidence:'evidence',proposals:'proposals'}[hForm.dataset.kind];
  try{await fnApi('/api/trees/'+nTreeId13+'/journal/'+sPath7,{method:'POST',body:JSON.stringify(oData7)});await openResearchJournal(sLastJournalTab)}
  catch(oError29){hErrorStatus2.textContent=oError29.message;fnToast(oError29.message,'error');hButton14.disabled=false}
 };
 attachJournalRowActions(oBody6,sLastJournalTab,oJournal8);
 oBody6.querySelectorAll('[data-journal-edit-task]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hButton15 Hodnota hButton15 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hButton15=>hButton15.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{
  const oTask7=oJournal8.tasks.find(/** @h05-inline
 * @brief Vyhledá první záznam splňující danou podmínku.
 * @param {unknown} oT6 Hodnota oT6 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oT6=>+oT6.id===+hButton15.dataset.journalEditTask);if(!oTask7)return;
  openModal(fnTr("Edit research task"),fnHtml`<form id="hc-familytree-edit-task" class="hc-familytree-journal-form"><label>${fnTr("Name")}<input name="title" value="${fnEsc(oTask7.title)
    }" required></label><label>${fnTr("Status")}<select name="status">${fnJournalOptions(['planned','in_progress','waiting_verify','done','rejected'],oTask7.status)}</select></label><label>${
    fnTr("Next step")}<textarea name="next_action">${fnEsc(oTask7.next_action||'')}</textarea></label><div class="hc-familytree-form-actions"><button type="button" data-close>${fnTr("Cancel")
    }</button><button class="primary">${fnTr("Save")}</button></div></form>`);
  fnValue('hc-familytree-edit-task').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oEvent9 Hodnota oEvent9 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oEvent9=>{oEvent9.preventDefault();try{await fnApi('/api/journal/tasks/'+oTask7.id,{method:'PUT',body:JSON.stringify(fnFormData(oEvent9.target))});
    await openResearchJournal('tasks')}catch(oError30){fnToast(oError30.message,'error')}};
 });
}

//*****************************************************************************
/**
 * @brief Otevře nastavení dialog v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
/**
 * @brief Připraví přístupné rodokmeny pro nastavení výchozího stromu a pořadí.
 * @returns {string} Lokalizované a bezpečně escapované HTML.
 */
function treeSettingsPanelHtml(){
 const nUser=Number(oTreePrefs.userStartTreeId)||0;
 const nAdmin=Number(oTreePrefs.adminStartTreeId)||0;
 const sInherited=nAdmin?(aTrees.find(oT=>+oT.id===nAdmin)?.name||fnTr('First available family tree')):fnTr('First available family tree');
 return `<div class="hc-familytree-settings-card"><h3>${fnTr('Family tree list')}</h3>
 <label class="hc-familytree-touch-option"><input id="hc-familytree-order-setting" type="checkbox" ${oTreePrefs.orderLocked?'':'checked'}> ${fnTr('Allow rearranging family trees')}</label>
 <p class="hc-familytree-hint">${fnTr('Unlock, drag a family tree by its handle, and lock again to keep the order. The order is saved for your account.')}</p>
 <h3>${fnTr('Family tree opened at startup')}</h3>
 <label>${fnTr('My startup family tree')}<select id="hc-familytree-user-start-tree">
 <option value="0" ${nUser===0?'selected':''}>${fnTr('Use administrator default')} (${fnEsc(sInherited)})</option>
 ${aTrees.map(oT=>`<option value="${Number(oT.id)}" ${Number(oT.id)===nUser?'selected':''}>${fnEsc(oT.name)}</option>`).join('')}</select></label>
 <p class="hc-familytree-hint">${fnTr('Your own choice overrides the administrator default. Only family trees you can access can be opened.')}</p>
 </div>${oTreePrefs.isAdmin?`<div class="hc-familytree-settings-card"><h3>${fnTr('Administrator default')}</h3>
 <label>${fnTr('Default family tree for users')}<select id="hc-familytree-admin-start-tree">
 <option value="0" ${nAdmin===0?'selected':''}>${fnTr('First available family tree')}</option>
 ${aTrees.map(oT=>`<option value="${Number(oT.id)}" ${Number(oT.id)===nAdmin?'selected':''}>${fnEsc(oT.name)}</option>`).join('')}</select></label>
 <p class="hc-familytree-hint">${fnTr('This default is used when users have not selected their own tree and have access to the chosen tree.')}</p></div>`:''}`;
}
//*****************************************************************************

/**
 * CZ: Připojí výhradně administrátorskou volbu viditelnosti About této aplikace.
 * @param {HTMLElement} hHost Cílová sekce nastavení (mimo formulář běžných voleb).
 * @param {object} oSharedCore Veřejné rozhraní Core 0.20.9+.
 * @param {string} sAppId Pevné ID této aplikace, nikoliv uživatelský vstup.
 * @param {Function} fnTranslate Lokalizuje anglický klíč.
 * @returns {Promise<void>} Načte politiku a případně vytvoří ovladač; změna ihned zapíše pouze konfiguraci této aplikace.
 */
async function fnMountAppAboutPreference(hHost, oSharedCore, sAppId, fnTranslate) {
    if (!hHost || hHost.querySelector('[data-hc-about-preference]') || hHost.dataset.hcAboutLoading === '1') return;
    hHost.dataset.hcAboutLoading = '1';
    try {
        const oPolicy = await oSharedCore.about.getPolicy(sAppId);
        if (!hHost.isConnected || !oPolicy.canManage || !oPolicy.visibility) return;
        const hSection = document.createElement('section');
        hSection.className = 'hc-app-settings-group hc-app-about-preference';
        hSection.dataset.hcAboutPreference = '1';
        const hHeading = document.createElement('h3');
        hHeading.textContent = fnTranslate('Administration');
        const hLabel = document.createElement('label');
        hLabel.className = 'hc-app-settings-check';
        const hToggle = document.createElement('input');
        hToggle.type = 'checkbox';
        hToggle.checked = oPolicy.visibility.about === 'admin';
        hLabel.append(hToggle, document.createTextNode(fnTranslate('Restrict About to administrators')));
        const hHint = document.createElement('small');
        hHint.textContent = fnTranslate('Saved immediately. Applies only to this application.');
        const hStatus = document.createElement('div');
        hStatus.className = 'hc-app-settings-status';
        hStatus.setAttribute('role', 'status');
        hSection.append(hHeading, hLabel, hHint, hStatus);
        hHost.append(hSection);
        /** CZ: Uloží požadovanou hodnotu přes vlastní admin endpoint; vstup: stav checkboxu; výstup: Promise<void>. Při odmítnutí vrátí checkbox, po zápisu obnoví politiku Core. */
        hToggle.addEventListener('change', async () => {
            const bRestricted = hToggle.checked;
            hToggle.disabled = true;
            hStatus.textContent = '';
            try {
                const oResponse = await fetch(OC.generateUrl('/apps/' + sAppId + '/api/about/visibility'), {
                    method: 'PUT', credentials: 'same-origin', cache: 'no-store',
                    headers: {'Content-Type': 'application/json', requesttoken: OC.requestToken},
                    body: JSON.stringify({visibility: bRestricted ? 'admin' : 'all'})
                });
                if (!oResponse.ok) throw new Error('About visibility write rejected');
                const oSaved = await oResponse.json();
                if (oSaved.visibility !== (bRestricted ? 'admin' : 'all')) throw new Error('Unexpected About visibility response');
            } catch (oError) {
                hToggle.checked = !bRestricted;
                hStatus.textContent = fnTranslate('Could not save About visibility.');
                hToggle.disabled = false;
                return;
            }
            try {
                const oRefreshed = await oSharedCore.about.refreshPolicy(sAppId);
                if (oRefreshed.canManage && oRefreshed.visibility) hToggle.checked = oRefreshed.visibility.about === 'admin';
                hStatus.textContent = fnTranslate('Saved.');
            } catch (oError) {
                hStatus.textContent = fnTranslate('Saved. Reload the page to refresh About.');
            } finally { hToggle.disabled = false; }
        });
    } catch (oError) {
        // CZ: Při chybě čtení politiky ovladač nezpřístupňujeme.
        console.warn('About policy unavailable', oError);
    } finally { delete hHost.dataset.hcAboutLoading; }
}

/** CZ: Otevře nastavení rodokmenu. Vstup: žádný. Výstup: void; vytváří dialog a váže existující volby. */
function openSettingsDialog(){openModal(fnTr("Application settings"),
    fnHtml`<div class="hc-familytree-settings-dialog"><div class="hc-familytree-settings-tabs" role="tablist" aria-label="${
    fnTr("Settings tabs")}"><button type="button" class="active" role="tab" aria-selected="true" data-settings-tab="display">${fnTr("Appearance")
    }</button><button type="button" role="tab" aria-selected="false" data-settings-tab="trees">${fnTr("Tree list and startup")}</button><button type="button" role="tab" aria-selected="false" data-settings-tab="attachments">${fnTr("Attachments")}</button><button type="button" role="tab" aria-selected="false" data-settings-tab="touch">${fnTr("Mobile and touch")
    }</button><button type="button" role="tab" aria-selected="false" data-settings-tab="about">${fnTr("About")
    }</button></div><section class="hc-familytree-settings-panel active" data-settings-panel="display"><div class="hc-familytree-settings-card"><h3>${fnTr("Tree appearance")
    }</h3><label class="hc-familytree-touch-option"><input id="hc-ft-guide-toggle" type="checkbox" ${oTreePrefs.showGuideShortcuts!==false?'checked':''}> ${fnTr('Open the full user guide in windows')}</label><p class="hc-familytree-hint">${fnTr('The global menu always offers the guide. Closing the guide returns to the original window without discarding unsaved changes.')}</p><label class="hc-familytree-touch-option"><input id="hc-familytree-evidence-toggle" type="checkbox" ${bShowEvidenceBadges?'checked':''}> ${
    fnTr("Show parent-link verification badges by names")}</label><label class="hc-familytree-touch-option"><input id="hc-familytree-toolbar-summary-toggle" type="checkbox" ${
    bShowToolbarSummary?'checked':''}> ${fnTr("Show people, relationships and branches summary in the top bar")}</label><p class="hc-familytree-hint">${
    fnTr("Off by default. Counts appear in the toolbar instead of on the family tree canvas.")
    }</p><label class="hc-familytree-touch-option"><input id="hc-familytree-legend-drag-toggle" type="checkbox" ${bAllowLegendDrag?'checked':''}> ${
    fnTr("Allow moving the legend anywhere in the workspace")}</label><p class="hc-familytree-hint">${
    fnTr("The legend can also be placed in unused sidebar or toolbar space. Its position is saved in this browser.")}</p><button id="hc-familytree-legend-reset" type="button">${
    fnTr("Reset legend position")}</button></div>${relationshipColorsPanel(oTreePrefs.relationshipColors)}${layoutModePanel()}${verificationColorsPanel()}<div class="hc-familytree-settings-card"><h3>${fnTr('Family navigation and person view')}</h3>
 <label>${fnTr('Default navigation')}<select id="hc-ft-default-navigation">
 <option value="classic" ${oTreePrefs.viewMode==='radial'?'':'selected'}>${fnTr('Classic tree')}</option>
 <option value="radial" ${oTreePrefs.viewMode==='radial'?'selected':''}>${fnTr('Circular ancestors')}</option></select></label>
 <label>${fnTr('Open application with')}<select id="hc-ft-startup-screen">
 <option value="navigator" ${sStartupScreen==='person'?'':'selected'}>${fnTr('Tree or circle navigation')}</option>
 <option value="person" ${sStartupScreen==='person'?'selected':''}>${fnTr('Person view')}</option></select></label>
 <label>${fnTr('Navigation ear side')}<select id="hc-ft-detail-side">
 <option value="left" ${sRadialDetailSide==='left'?'selected':''}>${fnTr('Left')}</option>
 <option value="right" ${sRadialDetailSide==='right'?'selected':''}>${fnTr('Right')}</option></select></label>

 </div><div class="hc-familytree-settings-card"><h3>${fnTr('Starting person for this family tree')}</h3>
 <label>${fnTr('Starting person for this family tree')}<select id="hc-ft-starting-person">
 <option value="0">${fnTr('Use root person')}</option>
 ${(oState?.people||[]).slice().sort((oA,oB)=>(String(oA.surname||'')+' '+String(oA.given_name||'')).localeCompare(String(oB.surname||'')+' '+String(oB.given_name||''))).map(oPerson=>`<option value="${Number(oPerson.id)}" ${Number(oTreePrefs.radialStartPeople?.[String(nCurrent)]||0)===Number(oPerson.id)?'selected':''}>${fnEsc((String(oPerson.given_name||'')+' '+String(oPerson.surname||'')).trim())}</option>`).join('')}</select></label>
 <p class="hc-familytree-hint">${fnTr('Choose a person in the tree or circle; the navigation closes and their profile opens. Use the side ear to return. The house icon restores the starting person.')}</p>
 </div><div class="hc-familytree-settings-card"><h3>${fnTr('Circular chart appearance')}</h3>
 <label>${fnTr('Ancestor generations')}<select id="hc-ft-generation-count">${[2,3,4,5,6].map(nGeneration=>`<option value="${nGeneration}" ${nRadialGenerations===nGeneration?'selected':''}>${nGeneration}</option>`).join('')}</select></label>
 <label>${fnTr('Ancestor sectors')}<select id="hc-ft-radial-sectors">
 <option value="all" ${oTreePrefs.radialSectors==='named'?'':'selected'}>${fnTr('All sectors, including unknown ancestors')}</option>
 <option value="named" ${oTreePrefs.radialSectors==='named'?'selected':''}>${fnTr('Only sectors with names')}</option></select></label>
 <label>${fnTr('Name label orientation')}<select id="hc-ft-radial-text-mode">
 <option value="horizontal" ${oTreePrefs.radialTextMode==='arc'?'':'selected'}>${fnTr('Horizontal names')}</option>
 <option value="arc" ${oTreePrefs.radialTextMode==='arc'?'selected':''}>${fnTr('Names following the arc')}</option></select></label>
 <p class="hc-familytree-hint">${fnTr('Names follow each generation ring. The central person stays horizontal.')}</p>
 <label>${fnTr('Generation colors')}<select id="hc-ft-radial-colors">
 <option value="original" ${!['pastel','custom'].includes(oTreePrefs.radialColorMode)?'selected':''}>${fnTr('Original appearance')}</option>
 <option value="pastel" ${oTreePrefs.radialColorMode==='pastel'?'selected':''}>${fnTr('Pastel color gradient')}</option>
 <option value="custom" ${oTreePrefs.radialColorMode==='custom'?'selected':''}>${fnTr('Custom color gradient')}</option></select></label>
 <div id="hc-ft-radial-custom-colors" class="hc-ft-radial-custom-colors" ${oTreePrefs.radialColorMode==='custom'?'':'hidden'}>
 <label>${fnTr('First generation color')}<input id="hc-ft-radial-first-color" type="color" value="${fnEsc(oTreePrefs.radialColorStart||'#dce8f8')}"></label>
 <label>${fnTr('Last generation color')}<input id="hc-ft-radial-last-color" type="color" value="${fnEsc(oTreePrefs.radialColorEnd||'#f6dfdf')}"></label></div>
 <p class="hc-familytree-hint">${fnTr('For best readability, choose pastel shades for custom colors.')}</p>
 </div></section><section class="hc-familytree-settings-panel" data-settings-panel="trees" hidden>${treeSettingsPanelHtml()}</section><section class="hc-familytree-settings-panel" data-settings-panel="attachments" hidden>
 <div class="hc-familytree-settings-card"><h3>${fnTr('Historical attachment review')}</h3>
 <p class="hc-familytree-hint">${fnTr('Check older document links in family trees you own and explicitly approve only those that belong to the tree. Other private Nextcloud files must remain private.')}</p>
 <button id="hc-ft-open-legacy-review" type="button">${fnTr('Review historical attachments')}</button>
 </div></section><section class="hc-familytree-settings-panel" data-settings-panel="touch" hidden><div class="hc-familytree-settings-card"><h3>${fnTr("Using the tree on mobile")
    }</h3><label class="hc-familytree-touch-option"><input id="hc-familytree-touch-drag" type="checkbox" ${bAllowTouchCardDrag?'checked':''}> ${fnTr("Unlock card movement on mobile")
    }</label><p class="hc-familytree-hint">${fnTr("When enabled, drag a card with one finger. Drag empty canvas to pan the tree.")
    }</p></div></section><section class="hc-familytree-settings-panel" data-settings-panel="about" hidden><div class="hc-familytree-settings-card">\
<div id="hc-familytree-about"></div></div></section></div>`);
    /**
 * @brief Aktivuje vybranou záložku rozhraní a aktualizuje její zobrazení.
 * @param {string} sName8 Textový parametr sName8 předaný operaci.
 * @returns {void} Výsledek uvedené operace nebo informace o jejím dokončení.
 */
/**
 * @brief Zapojí uložení uživatelských voleb navigace v nastavení aplikace.
 * @param {string} sId ID ovládacího prvku.
 * @param {Function} fnSave Asynchronní zápis validované preference.
 * @returns {void} Při chybě vrátí původní uživatelskou volbu.
 */
function bindFtViewSetting(sId,fnSave){
 const hSelect=fnValue(sId);
 if(!hSelect)return;
 hSelect.onchange=async()=>{
  const sRequested=hSelect.value;
  hSelect.disabled=true;
  try{await fnSave(sRequested);fnToast(fnTr('View preference saved.'),'success');}
  catch(oError){fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}
  finally{hSelect.disabled=false;if(sId==='hc-ft-startup-screen')hSelect.value=sStartupScreen;
   else if(sId==='hc-ft-default-navigation')hSelect.value=oTreePrefs.viewMode||'classic';
   else if(sId==='hc-ft-detail-side')hSelect.value=sRadialDetailSide;
   else if(sId==='hc-ft-generation-count')hSelect.value=String(nRadialGenerations);
   else if(sId==='hc-ft-starting-person')hSelect.value=String(oTreePrefs.radialStartPeople?.[String(nCurrent)]||0);}
 };
}
bindFtViewSetting('hc-ft-startup-screen',setStartupScreen);
bindFtViewSetting('hc-ft-default-navigation',setRadialDefaultMode);
bindFtViewSetting('hc-ft-detail-side',setRadialDetailSide);
bindFtViewSetting('hc-ft-generation-count',sCount=>setRadialGenerations(Number(sCount)));
bindFtViewSetting('hc-ft-starting-person',sId=>setRadialStartingPerson(Number(sId)));
// CZ: Nastavení kruhu se ukládá pro přihlášeného uživatele; změna režimu i barev obnoví jen vizualizaci.
for(const [sControlId,sProperty] of [['hc-ft-radial-sectors','radialSectors'],['hc-ft-radial-text-mode','radialTextMode'],['hc-ft-radial-colors','radialColorMode'],['hc-ft-radial-first-color','radialColorStart'],['hc-ft-radial-last-color','radialColorEnd']]){
 const hControl=fnValue(sControlId);
 if(!hControl)continue;
 hControl.onchange=async()=>{
  hControl.disabled=true;
  try{await setRadialAppearance({[sProperty]:hControl.value});fnToast(fnTr('View preference saved.'),'success');}
  catch(oError){fnToast(fnTr('Could not save view preference.')+' '+oError.message,'error');}
  finally{
   hControl.disabled=false;
   hControl.value=String(oTreePrefs[sProperty]);
   const hCustom=fnValue('hc-ft-radial-custom-colors');
   if(hCustom)hCustom.hidden=oTreePrefs.radialColorMode!=='custom';
  }
 };
}

bindRelationshipColors(fnValue('hc-ft-relationship-colors'));bindLayoutMode(fnValue('hc-ft-layout-mode'));bindVerificationColors(fnValue('hc-ft-verification-colors'));
const hLegacyReview=fnValue('hc-ft-open-legacy-review');
 if(hLegacyReview)hLegacyReview.onclick=()=>showLegacyApprovalDialog();
const hOrderSetting=fnValue('hc-familytree-order-setting');
 if(hOrderSetting)hOrderSetting.onchange=async oEvent=>{
  try{await setTreeOrderLock(!oEvent.target.checked)}catch(oError){oEvent.target.checked=!oTreePrefs.orderLocked;fnToast(oError.message,'error')}
 };
 const hUserStart=fnValue('hc-familytree-user-start-tree');
 if(hUserStart)hUserStart.onchange=async oEvent=>{
  try{oTreePrefs=await fnApi('/api/preferences',{method:'PUT',body:JSON.stringify({userStartTreeId:Number(oEvent.target.value)})});fnToast(fnTr('Startup family tree saved.'),'success')}
  catch(oError){oEvent.target.value=String(oTreePrefs.userStartTreeId||0);fnToast(oError.message,'error')}
 };
 const hAdminStart=fnValue('hc-familytree-admin-start-tree');
 if(hAdminStart)hAdminStart.onchange=async oEvent=>{
  try{oTreePrefs=await fnApi('/api/preferences/admin',{method:'PUT',body:JSON.stringify({adminStartTreeId:Number(oEvent.target.value)})});fnToast(fnTr('Administrator default saved.'),'success')}
  catch(oError){oEvent.target.value=String(oTreePrefs.adminStartTreeId||0);fnToast(oError.message,'error')}
 };
const fnSwitchTab=sName8=>{fnValue('hc-familytree-modal-body').querySelectorAll('[data-settings-tab]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oBtn3 Hodnota oBtn3 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oBtn3=>{const bActive4=oBtn3.dataset.settingsTab===sName8;
    oBtn3.classList.toggle('active',bActive4);oBtn3.setAttribute('aria-selected',String(bActive4))});fnValue('hc-familytree-modal-body').querySelectorAll('[data-settings-panel]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {HTMLElement} hPanel Hodnota hPanel předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
hPanel=>{
    const bActive5=hPanel.dataset.settingsPanel===sName8;hPanel.hidden=!bActive5;hPanel.classList.toggle('active',bActive5)})};fnValue('hc-ft-guide-toggle').onchange=/** @h05-inline @brief Uloží viditelnost zkratek příručky. @returns {void} */()=>{void saveGuideShortcuts(fnValue('hc-ft-guide-toggle'));};fnValue('hc-familytree-touch-drag').onchange=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE30 Hodnota oE30 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oE30=>{
    bAllowTouchCardDrag=oE30.target.checked;try{localStorage.setItem('hc_familytree:touch-card-drag',bAllowTouchCardDrag?'1':'0')}catch(oValue19){}};fnValue('hc-familytree-evidence-toggle').onchange=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE31 Hodnota oE31 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oE31=>{
    bShowEvidenceBadges=oE31.target.checked;hTreeCanvas.classList.toggle('hide-evidence-badges',!bShowEvidenceBadges);try{localStorage.setItem('hc_familytree:evidence-badges',bShowEvidenceBadges?'1':
    '0')}catch(oValue20){}};fnValue('hc-familytree-toolbar-summary-toggle').onchange=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE32 Hodnota oE32 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oE32=>{bShowToolbarSummary=oE32.target.checked;fnValue('hc-familytree-toolbar-status').hidden=!bShowToolbarSummary||!oState;
    try{localStorage.setItem('hc_familytree:toolbar-summary',bShowToolbarSummary?'1':'0')}catch(oValue21){}};fnValue('hc-familytree-legend-drag-toggle').onchange=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE33 Hodnota oE33 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oE33=>{bAllowLegendDrag=oE33.target.checked;
    syncLegendDragSetting();try{localStorage.setItem('hc_familytree:legend-draggable',bAllowLegendDrag?'1':'0')}catch(oValue22){}};fnValue('hc-familytree-legend-reset').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>legendResetPosition();
    fnValue('hc-familytree-modal-body').querySelectorAll('[data-settings-tab]').forEach(/** @h05-inline
 * @brief Zpracuje jeden prvek kolekce při průchodu záznamy.
 * @param {unknown} oBtn4 Hodnota oBtn4 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oBtn4=>oBtn4.onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>fnSwitchTab(oBtn4.dataset.settingsTab));
    void fnMountAppAboutPreference(fnValue('hc-familytree-modal-body').querySelector('[data-settings-panel="trees"]'),oCore,sAPP,fnTr);
    oAboutController=oCore.about.mount(fnValue('hc-familytree-about'),{app:{id:sAPP},heading:fnTr("About")})}
//*****************************************************************************
/**
 * @brief Odstraní all rodokmeny v uživatelském rozhraní FamilyTree.
 * @returns {Promise<unknown>} Hodnota použitá volající částí rozhraní.
 */
async function deleteAllTrees(){
 const aOwned=aTrees.filter(/** @h05-inline
 * @brief Rozhodne, zda záznam splňuje podmínku a má zůstat ve výsledku.
 * @param {unknown} oTree4 Hodnota oTree4 předaná callbacku.
 * @returns {boolean} Výsledná hodnota nebo dokončení callbacku.
 */
oTree4=>oTree4.isOwner);
 if(!aOwned.length)return fnToast(fnTr("You do not own any family trees to delete."),'warning');
 openModal(fnTr("Delete all my family trees?"),fnHtml`<form id="hc-familytree-delete-all-form" class="hc-familytree-form"><p>${
    fnTr("This permanently deletes all family trees you own, including people, relationships, document links and shares. Trees shared with you by other owners will remain.")
    }</p><p class="hc-familytree-danger-note"><strong>${aOwned.length} ${fnTr("family trees")}</strong> · ${aOwned.map(/** @h05-inline
 * @brief Převede prvek kolekce na hodnotu pro vykreslení či další zpracování.
 * @param {unknown} oTree5 Hodnota oTree5 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oTree5=>fnEsc(oTree5.name)).join(', ')}</p><label>${fnTr("Type SMAZAT to confirm")
    }<input type="text" id="hc-familytree-delete-all-confirm" autocomplete="off" spellcheck="false" required></label>\
<p id="hc-familytree-delete-all-status" class="hc-familytree-transfer-status" role="status" aria-live="polite"></p><div class="hc-familytree-form-actions"><button type="button" data-close>${
    fnTr("Cancel")}</button><button type="submit" id="hc-familytree-delete-all-submit" class="danger" disabled>${fnTr("Delete all my family trees")}</button></div></form>`);
 const hInput2=fnValue('hc-familytree-delete-all-confirm'),oSubmit=fnValue('hc-familytree-delete-all-submit'),sStatus6=fnValue('hc-familytree-delete-all-status');
 hInput2.addEventListener('input',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{oSubmit.disabled=hInput2.value.trim()!=='SMAZAT'});
 fnValue('hc-familytree-delete-all-form').onsubmit=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oEvent10 Hodnota oEvent10 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oEvent10=>{oEvent10.preventDefault();if(hInput2.value.trim()!=='SMAZAT')return;oSubmit.disabled=true;
    sStatus6.textContent=fnTr("Deleting family trees…");try{await fnApi('/api/trees',{method:'DELETE'});closeModal();oLayoutHistory.clear();nCurrent=0;oState=null;oSelectedIds.clear();
    fnValue('hc-familytree-stage').hidden=true;oRoot.classList.remove('has-active-tree');fnValue('hc-familytree-toolbar-status').hidden=true;await loadTrees()}catch(oError31){
    sStatus6.textContent=oError31.message;fnToast(oError31.message,'error');oSubmit.disabled=false}};
}
//*****************************************************************************
/**
 * @brief Přepne sidebar nabídku v uživatelském rozhraní FamilyTree.
 * @returns {void} Funkce nevrací hodnotu.
 */
function toggleSidebarMenu(){closeTreeActionMenu();const oMenu3=fnValue('hc-familytree-sidebar-menu'),oAnchor4=fnValue('hc-familytree-sidebar-more');oMenu3.hidden=!oMenu3.hidden;if(!oMenu3.hidden)positionPopover(oMenu3,oAnchor4,320)}
fnValue('hc-familytree-sidebar-more').onclick=toggleSidebarMenu;fnValue('hc-familytree-sidebar-menu').onclick=/** @h05-inline
 * @brief Zpracuje událost přiřazenou příslušnému ovládacímu prvku.
 * @param {unknown} oE34 Hodnota oE34 předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
async oE34=>{const sAction3=oE34.target.closest('[data-app-action]')?.dataset.appAction;
    fnValue('hc-familytree-sidebar-menu').hidden=true;if(sAction3==='settings')openSettingsDialog();if(sAction3==='help')openUserGuide();if(sAction3==='statistics')await openOwnedStatistics();if(sAction3==='import-all')showImportChoice();
    if(sAction3==='export-all')showExportChoice('all');if(sAction3==='delete-all')await deleteAllTrees()};document.addEventListener('click',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE35 Hodnota oE35 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE35=>{if(oE35.target.matches('[data-close]'))closeModal();
    const oMenu4=fnValue('hc-familytree-sidebar-menu');if(!oMenu4.hidden&&!oMenu4.contains(oE35.target)&&!oE35.target.closest('#hc-familytree-sidebar-more'))oMenu4.hidden=true;
    const oTreeMenu=fnValue('hc-familytree-tree-menu');if(!oTreeMenu.hidden&&!oTreeMenu.contains(oE35.target)&&!oE35.target.closest('[data-tree-menu-toggle]'))closeTreeActionMenu()});
    document.addEventListener('keydown',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @param {unknown} oE36 Hodnota oE36 předaná callbacku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
oE36=>{if(oE36.key==='Escape'&&!fnValue('hc-familytree-tree-menu').hidden){oE36.preventDefault();
    closeTreeActionMenu(true)}else if(oE36.key==='Escape'&&!fnValue('hc-familytree-sidebar-menu').hidden){oE36.preventDefault();fnValue('hc-familytree-sidebar-menu').hidden=true;fnValue('hc-familytree-sidebar-more')?.focus()}});
oToolbarController=oCore.toolbar.create(fnValue("hc-familytree-core-toolbar"),{ariaLabel:fnTr("Family tree tools"),actions:fnToolbarActions()});
// CZ: Výhradně dotykové rozložení. Desktopové lišty ani jejich obsluha se nemění.
// Vysouvací ouška jsou viditelná na telefonu na výšku i na šířku.
const oMobileMedia=window.matchMedia('(pointer: coarse) and (max-width: 1180px)');
const hMobileTabs=document.createElement('div');
hMobileTabs.id='hc-familytree-mobile-shell';
hMobileTabs.innerHTML=`<button type="button" id="hc-familytree-mobile-trees" aria-label="${fnEsc(fnTr('Open menu'))}" aria-controls="hc-familytree-sidebar" aria-expanded="false" title="${fnEsc(fnTr('Open menu'))}">❯</button>
<button type="button" id="hc-familytree-mobile-tools" aria-label="${fnEsc(fnTr('Family tree tools'))}" aria-controls="hc-familytree-mobile-tool-panel" aria-expanded="false" title="${fnEsc(fnTr('Family tree tools'))}">⋯</button>
<section id="hc-familytree-mobile-tool-panel" aria-label="${fnEsc(fnTr('Family tree tools'))}" hidden>
<div class="hc-familytree-mobile-tool-header"><strong>${fnEsc(fnTr('Family tree tools'))}</strong><button type="button" id="hc-familytree-mobile-tools-close" aria-label="${fnEsc(fnTr('Close'))}">×</button></div>
<div id="hc-familytree-mobile-tool-contents"></div></section>`;
oRoot.append(hMobileTabs);
const hMobileTreeTab=fnValue('hc-familytree-mobile-trees');
const hMobileToolsTab=fnValue('hc-familytree-mobile-tools');
const hMobileToolPanel=fnValue('hc-familytree-mobile-tool-panel');
const hMobileToolContents=fnValue('hc-familytree-mobile-tool-contents');
const hSidebarResize=document.createElement('div');
hSidebarResize.id='hc-familytree-mobile-sidebar-resize';
hSidebarResize.setAttribute('role','separator');
hSidebarResize.setAttribute('aria-orientation','vertical');
hSidebarResize.setAttribute('aria-label',fnTr('Family tree tools'));
hSidebarResize.setAttribute('tabindex','0');
oSidebar.append(hSidebarResize);
let nMobileSidebarWidth=286;
try { const nSavedWidth=Number(localStorage.getItem('hc_familytree:mobile-sidebar-width'));if(Number.isFinite(nSavedWidth)&&nSavedWidth>=220)nMobileSidebarWidth=nSavedWidth; } catch(oIgnore){}
/**
 * @brief Nastaví šířku mobilního výsuvného seznamu rodokmenů v bezpečných mezích.
 * @param {number} nRequestedWidth Požadovaná šířka panelu v CSS pixelech.
 * @returns {void} Nastavená šířka se ukládá do CSS proměnné.
 */
function setMobileSidebarWidth(nRequestedWidth){
 const nLimit=Math.max(220,Math.min(440,window.innerWidth-44));
 nMobileSidebarWidth=Math.min(nLimit,Math.max(220,Math.round(nRequestedWidth)));
 oRoot.style.setProperty('--hc-familytree-mobile-sidebar-width',nMobileSidebarWidth+'px');
}
setMobileSidebarWidth(nMobileSidebarWidth);
let oMobileResizeGesture=null;
hSidebarResize.addEventListener('pointerdown',/** @h05-inline
 * @brief Zahájí změnu šířky mobilního panelu dotykem.
 * @param {PointerEvent} oEvent Událost zahájení změny šířky.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
oEvent=>{
 if(!oMobileMedia.matches)return;
 oEvent.stopPropagation();oEvent.preventDefault();
 oMobileResizeGesture={id:oEvent.pointerId,x:oEvent.clientX,width:nMobileSidebarWidth};
 hSidebarResize.setPointerCapture?.(oEvent.pointerId);
});
hSidebarResize.addEventListener('pointermove',/** @h05-inline
 * @brief Upravuje šířku vysunutého postranního panelu při tažení.
 * @param {PointerEvent} oEvent Souřadnice tažení na dotykovém zařízení.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
oEvent=>{
 if(!oMobileResizeGesture||oMobileResizeGesture.id!==oEvent.pointerId)return;
 setMobileSidebarWidth(oMobileResizeGesture.width+oEvent.clientX-oMobileResizeGesture.x);
});
/**
 * @brief Ukončí změnu šířky vysunutého panelu a zapamatuje její poslední hodnotu.
 * @param {PointerEvent} oEvent Událost ukončení tažení.
 * @returns {void} Bez návratové hodnoty.
 */
function endMobileSidebarResize(oEvent){
 if(!oMobileResizeGesture||oMobileResizeGesture.id!==oEvent.pointerId)return;
 oMobileResizeGesture=null;
 try{localStorage.setItem('hc_familytree:mobile-sidebar-width',String(nMobileSidebarWidth))}catch(oIgnore){}
}
hSidebarResize.addEventListener('pointerup',endMobileSidebarResize);
hSidebarResize.addEventListener('pointercancel',endMobileSidebarResize);
hSidebarResize.addEventListener('keydown',/** @h05-inline
 * @brief Umožní změnu šířky panelu také z klávesnice.
 * @param {KeyboardEvent} oEvent Stisknutá směrová klávesa.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
oEvent=>{
 if(!oMobileMedia.matches||!['ArrowLeft','ArrowRight'].includes(oEvent.key))return;
 oEvent.preventDefault();setMobileSidebarWidth(nMobileSidebarWidth+(oEvent.key==='ArrowRight'?16:-16));
 try{localStorage.setItem('hc_familytree:mobile-sidebar-width',String(nMobileSidebarWidth))}catch(oIgnore){}
});
/**
 * @brief Zavře mobilní sadu nástrojů a vrátí pozornost k dostupnému oušku.
 * @returns {void} Nevytváří žádné nové operace ani oprávnění.
 */
function closeMobileToolPanel(){
 hMobileToolPanel.hidden=true;
 hMobileToolsTab.setAttribute('aria-expanded','false');
}
/**
 * @brief Naplní mobilní nabídku existujícími akcemi aplikace podle oprávnění ke stromu.
 * @returns {void} Všechny akce sdílejí původní obslužné funkce desktopové aplikace.
 */
function populateMobileTools(){
 hMobileToolContents.replaceChildren();
 const hSearch=document.createElement('input');hSearch.type='search';
 hSearch.placeholder=fnTr('Search for a person');
 hSearch.setAttribute('aria-label',fnTr('Search for a person'));
 hSearch.value=fnValue('hc-familytree-search').value;
 hSearch.addEventListener('input',/** @h05-inline
 * @brief Synchronizuje mobilní vyhledávání s původním filtrem osob.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>{
   const hOriginal=fnValue('hc-familytree-search');hOriginal.value=hSearch.value;
   hOriginal.dispatchEvent(new Event('input',{bubbles:true}));
 });
 hMobileToolContents.append(hSearch);
 const aActions=fnToolbarActions().filter(/** @h05-inline
 * @brief Vybere pouze nástroje dostupné podle oprávnění uživatele.
 * @param {object} oAction Definice původního nástroje.
 * @returns {boolean} Výsledek požadované operace.
 */
oAction=>!oAction.hidden);
 /** @brief Vytvoří sbalitelnou skupinu mobilních nástrojů. @param {string} sTitle Titulek. @param {boolean} bOpen Výchozí otevření. @returns {HTMLElement} Kontejner akcí. */
 function group(sTitle,bOpen=true){const hGroup=document.createElement('details');hGroup.className='hc-familytree-mobile-tool-group';hGroup.open=bOpen;
   const hTitle=document.createElement('summary');hTitle.textContent=sTitle;const hActions=document.createElement('div');hActions.className='hc-ft-mobile-tool-grid';hGroup.append(hTitle,hActions);hMobileToolContents.append(hGroup);return hActions;}
 /** @param {HTMLElement} hGroup Kontejner. @param {string} sLabel Text. @param {Function} fnAction Oprávněná akce. @returns {void} Vytvoří tlačítko. */
 function action(hGroup,sLabel,fnAction){const hButton=document.createElement('button');hButton.type='button';hButton.textContent=sLabel;
   hButton.addEventListener('click',/** @h05-inline
 * @brief Spustí původní akci po zavření mobilní nabídky.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>{closeMobileToolPanel();void fnAction()});hGroup.append(hButton);}
 const hView=group(fnTr('Family tree tools'));
 for(const oAction of aActions)action(hView,(oAction.icon||'')+' '+oAction.label,oAction.onClick);
 if(oState){
  const hTree=group(currentTreeName(),false);
  const oCurrentTree=aTrees.find(/** @h05-inline
 * @brief Vyhledá aktivní rodokmen v seznamu oprávněných stromů.
 * @param {object} oTree Položka stromu.
 * @returns {boolean} Výsledek požadované operace.
 */
oTree=>+oTree.id===+nCurrent)||{canEdit:!!oState.canEdit,isOwner:false};
  const hActions=document.createElement('div');hActions.innerHTML=treeActionMenu(oCurrentTree);
  for(const hSource of hActions.querySelectorAll('[data-tree-tool]')){
   const sOperation=hSource.dataset.treeTool;
   action(hTree,hSource.textContent,/** @h05-inline
 * @brief Otevře původní akci aktuálního rodokmenu podle oprávnění.
 * @returns {Promise<unknown>} Výsledek požadované operace.
 */
()=>runTreeAction(nCurrent,sOperation));
  }
 }
 const hGlobal=group(fnTr('Application menu'),false);
 action(hGlobal,'📖 '+fnTr('User guide'),openUserGuide);
 action(hGlobal,fnTr('Settings'),/** @h05-inline
 * @brief Otevře nastavení FamilyTree.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>openSettingsDialog());
 action(hGlobal,fnTr('Statistics for all my trees'),/** @h05-inline
 * @brief Otevře přehled statistik dostupných rodokmenů.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>openOwnedStatistics());
 action(hGlobal,fnTr('Import family tree / backup'),/** @h05-inline
 * @brief Otevře běžný import rodokmenu.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>showImportChoice());
 action(hGlobal,fnTr('Export all my family trees'),/** @h05-inline
 * @brief Otevře export dostupných rodokmenů.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>showExportChoice('all'));
 if(aTrees.some(/** @h05-inline
 * @brief Kontroluje vlastnictví alespoň jednoho rodokmenu.
 * @param {object} oTree Položka rodokmenu.
 * @returns {boolean} Výsledek požadované operace.
 */
oTree=>oTree.isOwner))action(hGlobal,fnTr('Delete all my family trees'),/** @h05-inline
 * @brief Otevře potvrzení nevratného smazání vlastních stromů.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>deleteAllTrees());
}
hMobileTreeTab.addEventListener('click',/** @h05-inline
 * @brief Přepne výsuvný seznam rodokmenů levým ouškem.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>{
 closeMobileToolPanel();setNavOpen(!oSidebar.classList.contains('is-open'));
});
hMobileToolsTab.addEventListener('click',/** @h05-inline
 * @brief Přepne kompletní sadu mobilních nástrojů pravým ouškem.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>{
 if(!hMobileToolPanel.hidden){closeMobileToolPanel();return}
 if(oSidebar.classList.contains('is-open'))setNavOpen(false);
 populateMobileTools();hMobileToolPanel.hidden=false;
 hMobileToolsTab.setAttribute('aria-expanded','true');
});
fnValue('hc-familytree-mobile-tools-close').addEventListener('click',closeMobileToolPanel);
document.addEventListener('pointerdown',/** @h05-inline
 * @brief Zavře nástroje při klepnutí mimo nabídku.
 * @param {PointerEvent} oEvent Prvek, na který se kleplo.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
oEvent=>{
 if(hMobileToolPanel.hidden||hMobileToolPanel.contains(oEvent.target)||hMobileToolsTab.contains(oEvent.target))return;
 closeMobileToolPanel();
});
document.addEventListener('keydown',/** @h05-inline
 * @brief Obslouží zavření mobilních nástrojů klávesou Escape.
 * @param {KeyboardEvent} oEvent Klávesová událost.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
oEvent=>{
 if(oEvent.key==='Escape'&&!hMobileToolPanel.hidden){oEvent.preventDefault();closeMobileToolPanel();hMobileToolsTab.focus();}
});
/**
 * @brief Reaguje na otočení telefonu a zobrazuje ouška jen při dotykovém rozložení.
 * @returns {void} Desktopové prvky zůstávají nedotčené.
 */
function syncMobileLayout(){
 const bMobile=oMobileMedia.matches;
 oRoot.classList.toggle('hc-familytree-touch-layout',bMobile);
 if(!bMobile){closeMobileToolPanel();if(oSidebar.classList.contains('is-open'))setNavOpen(false)}
 else setMobileSidebarWidth(nMobileSidebarWidth);
 hMobileTreeTab.setAttribute('aria-expanded',String(bMobile&&oSidebar.classList.contains('is-open')));
}
oMobileMedia.addEventListener?.('change',syncMobileLayout);
const oMobileSidebarObserver=new MutationObserver(/** @h05-inline
 * @brief Synchronizuje stav ouška s vysunutím seznamu rodokmenů.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>{
 hMobileTreeTab.setAttribute('aria-expanded',String(oSidebar.classList.contains('is-open')));
});
oMobileSidebarObserver.observe(oSidebar,{attributes:true,attributeFilter:['class']});
syncMobileLayout();
// CZ: Klepnutí na kartu otevře informace také na iOS/Android i při čtecích právech.
// Nativní click se po výslovném dotykovém otevření potlačí, aby dialog nevznikl dvakrát.
let oMobileCardTap=null;
oTreeView.addEventListener('pointerdown',/** @h05-inline
 * @brief Připraví rozlišení mobilního klepnutí na osobu a posunu plátna.
 * @param {PointerEvent} oEvent První bod dotyku.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
oEvent=>{
 if(!oMobileMedia.matches||oEvent.pointerType!=='touch')return;
 if(oEvent.isPrimary===false){if(oMobileCardTap)oMobileCardTap.multi=true;return;}
 const hCard=oEvent.target.closest?.('[data-person]');
 oMobileCardTap=hCard?{id:oEvent.pointerId,person:Number(hCard.dataset.person),x:oEvent.clientX,y:oEvent.clientY}:null;
 // Zachytit následující pohyby bez ohledu na to, zda gesto začalo nad kartou.
 if(!bAllowTouchCardDrag)try{oTreeView.setPointerCapture(oEvent.pointerId)}catch(oIgnore){}
},{capture:true});
oTreeView.addEventListener('pointerup',/** @h05-inline
 * @brief Otevře kartu osoby při krátkém klepnutí; tažení je ignorováno.
 * @param {PointerEvent} oEvent Koncový bod dotyku.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
oEvent=>{
 const oTap=oMobileCardTap;
 if(!oTap||oTap.id!==oEvent.pointerId||!oMobileMedia.matches)return;
 oMobileCardTap=null;
 if(Math.hypot(oEvent.clientX-oTap.x,oEvent.clientY-oTap.y)>10||oTap.multi||oTouches.size>1)return;
 if(!byId(oTap.person))return;
 // Desktop i práva zápisu nejsou dotčené; detail je vždy přístupný čtenáři.
 bSuppressCardClick=true;
 if(bSelectionMode){
   if(oSelectedIds.has(oTap.person))oSelectedIds.delete(oTap.person);else oSelectedIds.add(oTap.person);
   updateSelectionUI();
 }else openPersonScreen(oTap.person);
 setTimeout(/** @h05-inline
 * @brief Po otevření detailu povolí následující samostatné kliknutí.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>{bSuppressCardClick=false},380);
},{capture:true});
oTreeView.addEventListener('pointercancel',/** @h05-inline
 * @brief Zapomene zrušený dotyk a zabrání nechtěnému otevření osoby.
 * @returns {void} Událost nemá návratovou hodnotu.
 */
()=>{oMobileCardTap=null},{capture:true});
let oPreviousTouchMode=isTouchTree();
const oLayoutController=oCore.layout.observe(oRoot,{topOffset:50,onResize:/** @h05-inline
 * @brief Provede vloženou callback operaci ve zpracovávaném rodokmenu.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{
 const oMobile2=isTouchTree();syncViewControls();restoreLegendPosition();
 if(oMobile2!==oPreviousTouchMode){oPreviousTouchMode=oMobile2;applyTreeScale();if(oState)requestAnimationFrame(/** @h05-inline
 * @brief Aktualizuje vykreslení při následujícím obnovovacím snímku.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>oMobile2?focusMobileTree():fitTree())}
 scheduleConnections();
}});window.addEventListener('pagehide',/** @h05-inline
 * @brief Obslouží uživatelskou událost a aktualizuje příslušný stav.
 * @returns {void} Výsledná hodnota nebo dokončení callbacku.
 */
()=>{cleanupModal();oCore.dialogs.closeAll();oCore.notifications.clear();oLayoutController.destroy();oConnectionObserver?.disconnect();
    cancelAnimationFrame(nConnectionFrame);oToolbarController?.destroy()},{once:true});
loadTrees().catch(/** @h05-inline
 * @brief Ošetří chybu asynchronní operace.
 * @param {unknown} oError Hodnota oError předaná callbacku.
 * @returns {unknown} Výsledná hodnota nebo dokončení callbacku.
 */
oError=>{oLogger.error(fnTr("Could not load family trees."),oError);fnToast(oError.message,'error')});
})(); 

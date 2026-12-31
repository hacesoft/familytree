# Úplná záloha FamilyTree, GEDCOM a export/import výzkumného deníku

- #9 — GEDCOM 5.5.x: oprava neoznačených pokračování poznámek před validací UTF-8, ponechání původních U+FFFD s upozorněním, doplnění jednostranných FAMC s PEDI adopted/foster. Původní soubor zůstává archivován beze změny. Biologické rodiče vybíráme jen z jednoznačné rodiny; nezobrazené varianty zůstávají v badatelských záznamech s typem PEDI. Ostatní nekonzistentní odkazy i neplatné kódování zůstávají odmítány.


## GEDCOM 5.x

Import souborů GEDCOM 5.5 a 5.5.1 s volbou kódování a náhledem jmen. Pro verze 5.0 až 5.4 a 5.5.5 je k dispozici částečná podpora. Náhled ukazuje zdrojový program, možné duplicity a příklady identifikátorů u značek ke kontrole. Export zůstává beze změny.

Import GEDCOM 5.x automaticky opraví platné UTF-8 znaky rozdělené exportem MyHeritage mezi navazující řádky CONC před konečnou kontrolou kódování. V náhledu se zobrazí počet oprav. Originál se archivuje beze změny; jiné neplatné UTF-8 zůstává odmítnuté.

Import běžných archivů ZIP obsahujících právě jeden soubor .ged nebo .gedcom (i v podsložce); archivy s více soubory GEDCOM se odmítnou bez automatického výběru. Původní ZIP se archivuje beze změny. GEDZIP (.gdz) nadále vyžaduje gedcom.ged v kořeni a GEDCOM 7. Pro běžný ZIP lze ručně zvolit kódování.

U GEDCOM 7 v podsložce se relativní cesty místních médií vyhodnocují vůči této složce, ne vůči jiné části ZIPu. Pro místní média GEDCOM 5.x nadále platí dosavadní omezení staršího importu. Bezpečnostní a velikostní limity ZIPu zůstávají v platnosti.

Pro soubory `.ged`, `.gedcom` a běžný ZIP s jedním GEDCOMem použijte nejprve automatickou volbu. Pokud soubor uvádí jen ANSI nebo jména vypadají chybně, zvolte kódování ručně a zopakujte náhled. Pro český Windows zkuste Windows-1250, pro starší DOS CP852. Převod probíhá v paměti. Při importu se archivuje původní soubor.

V náhledu ověřte jména, počty osob a vazeb i nestandardní značky. Ukázkové identifikátory pocházejí ze souboru GEDCOM. Shodné jméno, příjmení a neprázdné datum narození tvoří skupinu možných duplicit pouze v tomto souboru. Zobrazí se nejvýše 50 skupin po deseti odkazech. Osoby se automaticky neslučují. Lokální odkazy na fotografie u starších verzí se vynechají. Volné popisy pramenů se nepřevedou na samostatné citace.

Limit textu GEDCOM je 10 MiB a 180 000 řádků, nejvýše 10 000 osob. Platí také dílčí limity pro další záznamy a omezení serveru. GEDCOM 7 a GEDZIP nadále vyžadují UTF-8.

UTF-8 · ASCII · UTF-16LE · UTF-16BE · ANSEL · Windows-1250 · Windows-1252 · ISO-8859-1 · ISO-8859-2 · CP852

**Název exportovaného souboru:** Při exportu jednoho rodokmenu se soubor jmenuje podle stromu, například `Charles_IV_Family_Tree_17112026_1151.zip` nebo `.ged` (DDMMRRRR_HHMM, čas v prohlížeči). Mezery jsou převedeny na podtržítka; při společné ZIP záloze více stromů se použije `Vsechny_rodokmeny_DDMMRRRR_HHMM.zip`. Jde pouze o název souboru, nikoli o změnu jeho formátu.

Kompletní normativní specifikaci obou formátů a bezpečný postup obnovy obsahuje **[FORMATY_IMPORT_EXPORT.md](FORMATY_IMPORT_EXPORT.md)**.

- **ZIP v2** (`hc-familytree-native-backup`): kompletní data 13 tabulek a dostupné soubory, vhodné pro zálohování; import vytváří **nové rodokmeny**.
- **Deník JSON v1** (`hc-familytree-research-journal`): pouze úkoly, hledání a důkazy; import do vybraného stromu s náhledem bez změny genealogických faktů. Nově je možný i samostatný export deníku.
- **GEDCOM 7 / GEDZIP:** genealogická výměna, nikoli úplná záloha soukromých dat FamilyTree.

V aktuálním UI už nejsou samostatná spodní tlačítka Import/Export: používají se plovoucí nabídky **⋯** v hlavičce aplikace a u každého rodokmenu.

Pro přípravu importního JSON v externích nástrojích použijte veřejnou [specifikaci formátu](FORMATY_IMPORT_EXPORT.md).

## Vzorový rodokmen Karla IV.

Ve složce **[examples/](../../examples/)** je návod pro práci s ukázkovým rodokmenem Karla IV. Samotné ukázkové `.ged` nebo `.gdz` soubory nejsou součástí tohoto zdrojového ani instalačního archivu. Pro vyzkoušení importu použijte vlastní GEDCOM nebo samostatně zveřejněnou ukázku; doporučujeme založit **nový rodokmen**.

Ukázkový GEDCOM/GEDZIP není úplná nativní záloha FamilyTree; vzorový soubor se zveřejňuje odděleně na GitHubu a **není součástí instalačního balíčku**. Viz [návod k ukázce](../../examples/README_CZ.md).

## Výběr způsobu importu

V nabídce aplikace **⋯ → Import rodokmenu / zálohy** i u jednotlivého stromu se otevře volba typu souboru:

1. **GEDCOM 5.x / 7 / GEDZIP:** `.ged`, `.gedcom`, `.gdz` a `.zip` s právě jedním souborem GEDCOM v kořeni nebo podsložce. Ze souboru lze **založit nový rodokmen přímo v importním dialogu**, bez předchozího vytvoření prázdného stromu. Existující rodokmen je možné aktualizovat podle UID samostatnou volbou. Import má kontrolní náhled.
2. **Úplná záloha FamilyTree:** pouze původní `.zip` vytvořený nativním exportem FamilyTree (`manifest.json`, `data.json`, `files/<SHA256>`). Obnoví rodokmeny pod novými ID. Nepřepisuje existující data.

Některé ZIPy mohou obsahovat obvyklé přílohy a tabulky nad rámec GEDCOMu; ty zůstávají součástí archivovaného originálu, ale do genealogických tabulek se importují **jen údaje, které skutečně zpracovává parser GEDCOM**. Libovolný ZIP bez GEDCOMu ani bez nativního manifestu není podporován.

Při importu do **nového** rodokmenu se nejprve ověří celý soubor a poté se založí strom. Pokud server během zápisu ohlásí chybu nebo přeruší spojení, vytvořený strom se preventivně nemaže, protože jeho data už mohla být částečně/úplně přijata; nejprve zkontrolujte výsledek.


## Schválení starších dokumentů před úplnou zálohou

Dříve uložený odkaz na soubor v osobním Nextcloud Files sám o sobě **nedokazuje**, že dokument smí být zpřístupněn členům rodokmenu. Vlastník každého rodokmenu proto najde v **Nastavení aplikace → Přílohy → Zkontrolovat starší přílohy** seznam těch dokumentů, které dosud nemají ověřenou kopii v soukromém úložišti FamilyTree.

U každé položky je uveden rodokmen, název dokumentu, původní cesta a dostupnost souboru v Nextcloudu vlastníka. Vlastník **ručně zaškrtne pouze položky, které skutečně patří do daného rodokmenu**, a potvrdí jejich schválení. Aplikace zkopíruje obsah do zabezpečeného prostoru rodokmenu. Původní soubor zůstane beze změny. Sdílení souborů z nesouvisejících soukromých složek není povoleno.

Pokud starý soubor chybí, je příliš velký nebo jej vlastník nemůže otevřít, položku nelze hromadně schválit. Je třeba opravit či nahradit přílohu přímo u dokumentu. Bezpečnostní schválení neprovádí čtenář ani editor sdíleného rodokmenu; přílohy schvaluje vlastník. Editor může k rodokmenu nadále připojit nový soubor, který má sám oprávněně dostupný.

Při **úplném exportu ZIP** se neověřené staré odkazy zkontrolují před vytvořením archivu. Pokud jsou nalezeny, otevře se stejná obrazovka s výběrem souborů. Jakmile jsou všechny relevantní přílohy schválené, export může pokračovat. Neplatné či chybějící přílohy se do úplné zálohy automaticky nevynechávají, aby záloha nepředstírala úplnost. Export GEDCOMu má jiný účel a nedává přístup k osobním souborům.

## Soukromí při exportu GEDCOM

Export `.ged` je textový výměnný soubor: obsahuje osoby, viditelné vztahy, životní události, jména, data, místa, povolání a poznámky. Neobsahuje binární rodné či oddací listy, fotografie, výzkumný deník ani úplnou historii ověřování. Údaje žijících osob a dětí nejsou automaticky anonymizovány; i poznámky mohou obsahovat citlivé údaje. Před sdílením export zkontrolujte. Pro úplnou zálohu použijte nativní ZIP a uchovávejte jej v zabezpečeném úložišti.

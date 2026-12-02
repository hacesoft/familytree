# Archiv osob, zdrojových tvrzení, skenů a fotografií

## Zásada: propojený pohled, nikoli duplicitní import

V **Výzkumném deníku** zobrazují přímo existující záznamy z `hc_familytree_research`, vedle nového deníku úkolů/hledání/důkazů. Ani tisíce starších tvrzení se nekopírují do `hc_familytree_research_tasks`. Jde o propojený, pouze čtecí pohled; změna v původní vrstvě se po opětovném načtení projeví. Nezakládat z informací ve výpisu automaticky nový prokázaný fakt.

### Identifikátory

- **P…**: osoba původního genealogického archivu; `external_id` se váže na `origin_key` a interní `native_id`. Původní P-ID není databázové SQL ID.
- **F…**: jednotlivé badatelské tvrzení (`research_facts`), jeho druh, původní hodnota, normalizovaná hodnota, stav ověření, pracovní jistota a lokátor. Je-li více tvrzení, zachovávají se odděleně; význam jistoty není statistická pravděpodobnost.
- **Q…**: historický výzkumný úkol (`research`), včetně checkpointu, průběhu, výsledku a dalšího kroku.
- **S…**: archivní pramen či matrika (`sources`) – název, archiv, signatura a odkaz.
- **C… / M…**: citace a mediální záznam. **R… / E…**: vztahy a události. Jde o typové vodítko, **skutečný význam určuje `entity_type` a původní importní sada**, nikoliv pouhé první písmeno. U všech položek je zachován `origin_key`.
- Nové úkoly/záznamy z deníku JSON v1 mají vlastní stabilní identifikátor `source` + `source_id` a oddělené tabulky. Nesměšovat ho s P/F/Q ID ze staršího původního archivu.

### Ovládání

Otevřít `⋯` u názvu rodokmenu → **Výzkumný deník** → **Archiv P/F/Q**. První otevření ukazuje existující původní informace automaticky. Lze hledat podle ID (`P0027`, `F00274`, `Q0003`), jména, lokátoru, signatury (`12437`), názvu knihy nebo části textu. Zúžení podle osoby a typu záznamu. Po kliknutí na **Otevřít osobu** se zobrazí její údaje a související zdroje. U každé osoby je také **Otevřít všechny výzkumné záznamy osoby v deníku**.

### Skeny a fotografie

**Matriky a fotografie** zobrazují média importovaná z GEDZIP jako kartičky s náhledem, názvem, zdrojem, právy a možností otevřít celý soubor. Zobrazení lokálního skenu používá chráněný endpoint `/api/research/media/{id}`. Backend nejprve ověří práva ke konkrétnímu rodokmenu, poté velikost i povolený obrázkový MIME; nenačítá soubor přes veřejnou cestu. Chybějící média se nevymýšlejí; externí zdroje zůstávají odkazy, nenačítají se automaticky jako vložené obrázky.

Karta **Fotografie osob a připojené dokumenty** umožňuje přístup k URL fotografií osob a dokumentům uloženým přes Nextcloud Files. U fotografií dostupných pouze z externího webu se náhled načte **až po výslovném kliknutí** na „Načíst náhled externí fotografie“; lokální URL stejné domény lze zobrazit přímo. Externí URL nemusí představovat lokální uložený soubor. Nové fotografie osob lze přidávat v **Upravit osobu → Fotografie osoby**; ukládají se soukromě v úložišti aplikace.

V **detailu osoby** jsou nyní u svázaných uložených skenů či portrétů přímo obrázkové náhledy; ostatní odkazy zůstávají pouze odkazy. Původní skeny ani fotografie se při prohlížení nekopírují, nemažou ani neposílají externí službě.

### Připojené dokumenty a přístupová práva

Dokument vybraný přes **Vybrat ze Souborů** se při uložení bezpečně zkopíruje do soukromého prostoru FamilyTree pro **konkrétní rodokmen**. Vybírající uživatel musí mít právo soubor otevřít ve svých Nextcloud Files. Původní soubor se nemaže. Čtenář rodokmenu může otevřít jeho připojené dokumenty bez ohledu na to, kdo je vložil; žádný účastník tím nezíská přístup k jiným osobním souborům vlastníka.

U starších odkazů na soubory mimo importní složku nebo galerii může být nutné **jednorázové schválení**: uživatel, který má k danému souboru přístup ve svých Nextcloud Files a právo upravovat rodokmen, otevře dokument ve FamilyTree, zvolí **Upravit** a **Uložit**. Tím se jeho dostupný soubor bezpečně připojí k rodokmenu. Do schválení zůstane starý soubor přístupný pouze přímo vlastníkovi jeho úložiště, nikoli ostatním čtenářům rodokmenu. Neschválené odkazy mohou zabránit úplnému exportu a předání vlastnictví; aplikace je do zálohy nevloží automaticky.

### Export a kompatibilita

**Kompletní ZIP v2** uchovává původní výzkumné řádky, jejich ID, přílohy a všech 13 tabulek. **JSON deníku v1** nadále přenáší pouze nové úkoly, hledání a důkazy; samotné P/F/Q záznamy ani binární skeny a fotografie neobsahuje. Podrobné struktury obou formátů najdete v `FORMATY_IMPORT_EXPORT.md`. Před přenosem rodokmenu je vhodné ověřit úplnou zálohu a dostupnost přiložených souborů.


## Sjednocené historické výzkumné úkoly Q

Starší úkoly se mohou nacházet v tabulce importovaných záznamů `hc_familytree_research`
(`entity_type=research`) nebo pouze v původních poznámkách osoby, kde je text jako
`Výzkumný úkol Q0002 — …`. Nové úkoly jsou v `hc_familytree_research_tasks`.
**Jde o různé reprezentace téhož badatelského cíle, ne automaticky o další úkoly.**

- Karta **Úkoly** sestavuje pouze čtecí společný pohled: nejprve původní Q a pak aktuální úkoly.
  Při jednoznačném společném původním označení Q je prezentuje jako **jeden logický úkol**.
  Součástí karty jsou historické pokusy, výsledek, checkpoint i další krok; původní data zůstanou neměnná.
- Původní označení Q importovaných úkolů se dohledává ze záznamu jejich vzniku v auditní historii.
  Interní `stable_id` a původní lidské ID `Q0002` **nejsou totéž**.
- Pokud více různých zdrojů používá stejné Q a nelze jednoznačně rozpoznat tentýž úkol,
  oba se zobrazí odděleně s označením původu. Nic se automaticky neslučuje podle samotného názvu.
- Původní Q bez aktivního protějšku má označení **Původní archiv – pouze ke čtení**;
  nevytváří se v databázi druhý úkol. Aktuální úkol lze upravit a změny se auditují.
- Archiv P/F/Q nabízí skutečný filtr **Q – výzkumné úkoly**. U detailu osoby je
  přímé otevření jejích úkolů na kartě Úkoly.
- Statistika **Výzkumné úkoly** vyjadřuje počet fyzických databázových záznamů v nové tabulce,
  nikoliv počet historických Q projektovaných z textů. Počet v pohledu Úkoly je **logický**.

Příklad: pokud se v původním archivu i novém deníku vyskytuje jednoznačně identifikovaný úkol `Q0002`, uvidíte jej jako jeden logický úkol. Jiný historický úkol zůstane dohledatelný i bez samostatného záznamu v JSON deníku. Propojení neznamená nové genealogické zjištění.


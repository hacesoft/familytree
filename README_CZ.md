# Hacesoft FamilyTree – Rodokmen pro Nextcloud

**Česky** · [English](README.md)

**FamilyTree (Rodokmen)** je genealogická aplikace pro Nextcloud. Umožňuje vytvářet a procházet rodokmeny, zaznamenávat rodinnou historii, spravovat fotografie a prameny a spolupracovat s dalšími uživateli Nextcloudu.

## Co aplikace umí

- Klasický strom barevně rozlišuje evidované pohlaví osob. Tlačítko + otevírá rychlé přidání rodičů, sourozenců, dětí a dalších partnerů. Lze vybrat existující osobu; nová osoba a vztah se ukládají transakčně. Stávající rodiče ani důkazy se nepřepisují.
- **Rodokmeny a osoby:** klasický, boční i kruhový rodokmen, rodiče, děti, sourozence a partnery, životní události a detaily osob.
- **Fotografie a dokumenty:** galerie fotografií osob, ořez a otočení portrétů, pramenné dokumenty a archivní materiály.
- **Genealogické bádání:** výzkumný deník, důkazy, citace, úkoly, vyhledávání a statistiky rodokmenů.
- **Import a zálohování:** import GEDCOM 5.0–5.5, 5.5.1, 5.5.5, GEDCOM 7 / GEDZIP, doplňování badatelských nálezů do existujících rodokmenů a úplná záloha s obnovou. Import GEDCOM 5.x automaticky opraví platné UTF-8 znaky rozdělené exportem MyHeritage mezi navazující řádky CONC před konečnou kontrolou kódování. V náhledu se zobrazí počet oprav. Originál se archivuje beze změny; jiné neplatné UTF-8 zůstává odmítnuté. Import běžných archivů ZIP obsahujících právě jeden soubor .ged nebo .gedcom (i v podsložce); archivy s více soubory GEDCOM se odmítnou bez automatického výběru. Původní ZIP se archivuje beze změny. GEDZIP (.gdz) nadále vyžaduje gedcom.ged v kořeni a GEDCOM 7. Pro běžný ZIP lze ručně zvolit kódování.
- **Sdílení a vlastnictví:** oprávnění uživatelů a skupin Nextcloudu včetně možnosti předat rodokmen novému vlastníkovi.
- **Osobní nastavení:** volba úvodního rodokmenu a osoby, barvy a natočení kruhu, widget na nástěnce s posledními změnami.
- **Pohodlné používání:** rozhraní pro počítače i mobilní zařízení a podpora více jazyků.
- **Tiskové sestavy:** vektorový tisk klasického i kruhového rodokmenu, A4–A0, barevně či černobíle, PDF přes prohlížeč. Viz [návod k tisku](docs/cz/ZOBRAZENI_LISTA_LEGENDA.md#tiskové-sestavy).

Rodičovské a partnerské vazby lze posoudit samostatně pomocí existujících dokumentů, citací nebo osobního svědectví. Doložení pramenem samo o sobě neznamená ověření vztahu; důkaz je nutné výslovně posoudit. Všechny značky a druhy důkazů popisuje [uživatelská příručka](docs/cz/UZIVATELSKA_PRIRUCKA.md).

Úplná příručka s vyhledáváním je součástí aplikace a funguje bez internetu, pokud je dostupný Nextcloud. Volitelné zkratky v záhlaví oken umožňují návrat k původnímu formuláři bez ztráty rozepsaných změn.

Osobní barvy vazeb, alternativní styly čar pro černobílý tisk a čtyři režimy křížení (klasické, mezery, obloučky a spojovací uzly) v nastavení zobrazení. Volby se ukládají pro přihlášeného uživatele a platí i v legendě a tisku. Výchozí nastavení lze obnovit.

Na hlavní liště klasického stromu klikněte na **Uspořádat strom**. Nabídka obsahuje čtyři možnosti:

| Algoritmus | Ruční posuny |
|---|---|
| Klasické rozložení (rychlé) | Zachovat |
| Klasické rozložení (rychlé) | Zrušit po potvrzení |
| Pokročilé rozložení (optimalizované) | Zachovat |
| Pokročilé rozložení (optimalizované) | Zrušit po potvrzení |

Na liště klasického stromu otevřete Uspořádat strom. U každého algoritmu lze zachovat ruční posuny nebo je po potvrzení zrušit. Posuny jsou relativní k automatickým polohám; jejich zachování nezaručuje stejnou polohu na obrazovce. Zrušení ovlivní sdílený rodokmen a lze je vrátit pomocí Ctrl+Z. Poslední zvolený algoritmus se uloží. Pokročilé rozložení běží v samostatném vlákně prohlížeče; panel ukazuje skutečné fáze a uplynulý čas. Zrušením výpočtu zobrazíte klasické rozložení. Zrušení výpočtu nevrátí potvrzené odstranění posunů ani nezmění uložený algoritmus. Pokročilý algoritmus seskupuje partnery a optimalizuje vazby; u velkých stromů může trvat velmi dlouho. Výpočet běží lokálně bez pevného časového limitu. Ukazatel představuje kroky, nikoli odhad zbývající doby. Při nepodporovaném workeru, neplatném výsledku nebo překročení strukturálních limitů zůstane klasické rozložení. V režimu pouze pro čtení jsou dostupné jen obě volby se zachováním ručních posunů; jejich zrušení vyžaduje oprávnění k úpravám. Výchozí režim je klasický; samostatná volba algoritmu v nastavení již není. Původní příspěvek: `pagingred`.

**Narovnání spojnic:** V **Nastavení aplikace → Vzhled → Vedení spojnic** zapněte volbu **Automaticky narovnávat bezpečné spojnice tohoto rodokmenu**. Je výchozí vypnutá a ukládá se pro přihlášeného uživatele a aktuální rodokmen na serveru. Po zapnutí se bezpečné spojnice automaticky narovnávají i po obnovení stránky, opětovném přihlášení či na jiném zařízení. Vypnutím se obnoví původní vedení spojnic.

V nabídce **Uspořádat strom → Vedení spojnic** se zobrazuje stav této předvolby. Je-li zapnutá, další narovnání není potřeba a tlačítko je neaktivní. Je-li vypnutá, můžete použít **Narovnat bezpečné spojnice** dočasně, bez změny uložené předvolby; po obnovení stránky se vrátí původní vedení. Dočasnou úpravu lze zrušit volbou **Obnovit původní vedení spojnic**. Zapnutí a následné vypnutí trvalé předvolby rovněž zruší dočasný režim.

Každá rodinná větev se posuzuje samostatně při překreslení. Karty a ruční posuny se nemění. Narovnání využívá společný prostor mezi větvemi, případně bezpečný okraj jednotlivých karet; při kolizi s kartou či nezávislou spojnicí nebo nedosažení bezpečné trasy se původní vedení zachová. Na rozsáhlém stromu může pracovní limit ponechat některé větve neprověřené. Při ručním spuštění z lišty hlášení ukáže počet narovnaných větví. Aktuální vedení spojnic se projeví i v tisku. Nejde o přesun osob ani změnu rodinných vztahů a volba je nezávislá na algoritmu rozmístění karet.

## Snímky obrazovky

![Přehled rodokmenu](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/01_1.png)

![Výzkumný deník](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/02.png)

![Matriky a fotografie](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/03.png)

![Další pohled na aplikaci](https://raw.githubusercontent.com/hacesoft/familytree/main/screenshot/20.png)

## Jak začít

FamilyTree nainstalujte z [katalogu aplikací Nextcloud](https://apps.nextcloud.com/apps/hc_familytree). Aplikace používá **Hacesoft Shared App Core**; podrobnosti najdete v [návodu k instalaci a požadavcích](docs/cz/01_INSTALACE.md).

## Podrobná dokumentace

- [Úplná uživatelská příručka](docs/cz/UZIVATELSKA_PRIRUCKA.md) · [Přehled API aplikace](docs/cz/API.md)

- [Kruhový rodokmen](docs/cz/KRUHOVY_RODOKMEN.md)
- [Ovládání a zobrazení rodokmenu](docs/cz/ZOBRAZENI_LISTA_LEGENDA.md) · [Mobilní rozhraní](docs/cz/MOBILNI_LAYOUT.md)
- [Fotografie osob](docs/cz/FOTOGRAFIE_OSOB.md) · [Archiv osob a médií](docs/cz/ARCHIV_OSOB_A_MEDII.md)
- [Výzkumný deník a statistiky](docs/cz/VYZKUMNY_DENIK_OVLADANI.md) · [Filtry deníku](docs/cz/FILTRY_VYZKUMNEHO_DENIKU.md)
- [Import, export, záloha a obnova](docs/cz/IMPORT_EXPORT_ZALOHA.md) · [Formáty importu a exportu](docs/cz/FORMATY_IMPORT_EXPORT.md)
- [Import badatelských nálezů do existujícího rodokmenu](docs/cz/IMPORT_NALEZU_DO_STAVAJICIHO_RODOKMENU.md)
- [Předání vlastnictví rodokmenu](docs/cz/PREDANI_VLASTNICTVI.md)

## Projekt

[Nextcloud App Store](https://apps.nextcloud.com/apps/hc_familytree) · [Historie změn](CHANGELOG.cs.md) · [Nahlásit chybu](https://github.com/hacesoft/familytree/issues) · [Licence (AGPL-3.0-or-later)](LICENSE)

### Nastavení aplikace

Volby jsou rozdělené do tematických skupin. Nastavení konkrétní aplikace si zachovává dosavadní hodnoty. Správce Nextcloudu může samostatně omezit plnou kartu O aplikaci; výchozí režim je přístupný všem. Toto ovládání vyžaduje HC Shared App Core 0.20.9 nebo novější.


### Přílohy výzkumného deníku

V záložce Přílohy můžete nahrát více souborů (max. 48 MiB na soubor), např. JPG, PDF nebo tabulky. Přiřazení k úkolu, hledání či nálezu je volitelné. Název a popis lze změnit bez úpravy originálu. Bezpečné obrázky a PDF lze otevřít; ostatní typy se stahují. Soubory jsou součástí úplné ZIP zálohy, nikoli samostatného JSON exportu deníku. Odstranění položky nezajišťuje fyzické vymazání uložené kopie.

Přímo v dialogu Import výzkumného deníku lze ve výchozím režimu nahrávat běžné soubory jako přílohy. Pro strukturované výzkumné záznamy zvolte režim JSON. Importované přílohy jsou zpočátku bez přiřazení a lze je přiřadit v záložce Přílohy.

### Ověření rodičovských a partnerských vazeb

V detailu osoby v části Vztahy klikněte na tlačítko stavu vedle rodiče, dítěte nebo partnera. Partnerství lze ověřit samostatně existujícím oddacím listem či svědectvím; tím se automaticky nepotvrzují rodičovské vazby. Ruční ověření vyžaduje zvolený důvod nebo vlastní odůvodnění a výslovné potvrzení. U osobní znalosti rodiny nebo svědectví vybrané osoby stejného rodokmenu není nutná příloha ani citace; u ostatních důvodů je nutný existující dokument rodokmenu, příloha deníku nebo citace pramene (bez opakovaného nahrávání). Ukládá se účet a datum; dřívější posouzení jsou dostupná v historii změn. Ukládá se totožnost i jméno svědka; odstranění jediného svědka změní stav na neověřený, pokud nezůstane jiný platný pramen. Svědectví o sourozencích lze využít při ověřování příslušných společných rodičovských vazeb, nové vazby nevznikají automaticky. Zelená hvězdička označuje úřední doklad, modrá osobní svědectví a neutrální smíšený nebo jiný důkaz. Každý účet může změnit barvy v nastavení zobrazení; paleta se uplatní v klasickém stromu, detailu vztahů, legendě a barevném tisku. Importovaná tvrzení se nepřepisují a evidované rozpory mají přednost. U dokumentárního ověření změní odebrání jediného odkazovaného dokladu bez jiné citace účinný stav na neověřený. Úplná ZIP záloha zachová posouzení i historii, samostatný JSON export deníku nikoliv.

Při připojení dokumentu v detailu osoby vyberte **Nahrát z počítače** nebo **Vybrat ze Souborů**. Nový místní soubor (nejvýše 48 MiB) se uloží přímo do soukromého úložiště rodokmenu a je součástí úplné ZIP zálohy.

Podrobný význam všech značek a jejich kombinací je v [legendě a návodu](docs/cz/ZOBRAZENI_LISTA_LEGENDA.md#značky-ověření-a-jejich-kombinace).

### Osobní pohled: zámky, místní optimalizace a skryté větve

V klasickém stromu vyberte jednu kartu nebo skupinu pravým tlačítkem myši či nástrojem **Vybrat skupinu** (funguje i dotykem). Poté otevřete **Vybrané karty a větve** v liště výběru nebo v nabídce **Uspořádat strom**.

- **Zamknout polohy vybraných karet** – zobrazí zámek a zachová absolutní polohu na ploše při přepočtu obou algoritmů, změně ručních posunů i obnovení stránky. Zamčené karty se nepřetahují. Odemknutí zachová osobní polohu, dokud ji nezrušíte.
- **Optimalizovat pouze vybrané karty** – omezený místní algoritmus zkracuje vodorovné vzdálenosti k příbuzným; generace, zamčené a nevybrané karty při operaci zůstávají na místě. Přesun se provede jen při zlepšení a bez kolize s jinou kartou. Změny vedení spojnic nejsou globálně zaručeny. Limit: 200 vybraných nezamčených osob, 10 000 viditelných osob a 100 000 vazeb.
- **Skrýt vybrané karty** – skryje právě vybrané osoby. **Skrýt potomky vybraných osob** skryje potomky po rodičovských vazbách, ale ponechá vybrané osoby viditelné. Partneři nejsou automaticky skryti; lze je vybrat samostatně. Kořenová osoba se neskrývá; alespoň jedna osoba musí zůstat viditelná.
- **Zobrazit všechny skryté osoby** nebo vyhledat a zaškrtnout konkrétní skryté osoby ve stejné nabídce. Počítadlo osobního pohledu na ploše je zároveň zkratkou k této nabídce. Skrytí a obnovení přepočítá zobrazení viditelných osob; zámky zůstanou na svém místě.
- **Odemknout všechny karty** a **Zrušit odemčené osobní polohy** umožní postupně obnovit automatické rozložení. Pokud se po změně šířky karet dvě zamčené karty překryjí, jejich absolutní polohy mají přednost; nabídka zobrazí upozornění.

Osobní pohled se ukládá do konfigurace Nextcloudu pro aktuální účet a rodokmen, nikoli do sdílených genealogických dat. Uložené změny platí po obnovení i přihlášení z jiného zařízení. Při aktivním osobním pohledu přetahování nezamčených karet (s oprávněním k úpravám) mění pouze osobní polohy a neposouvá ostatní karty. Původní sdílené ruční posuny a jejich historie zůstávají samostatné. Zrušení ručních posunů v nabídce Uspořádat strom zruší i odemčené osobní polohy, ale nezruší zámky ani skrytí; Ctrl+Z vrací jen sdílené ruční posuny. Osobní polohy mají jednotnou velikost karet a nijak nemění kruhovou navigaci, profily, export GEDCOM ani zálohy genealogických dat. Tisk klasického stromu používá momentálně viditelnou část. Osobní konfigurace není součástí přenosného genealogického ZIPu. Limit uloženého pohledu je 10 000 skrytých osob, 1 000 osobních poloh a 60 000 bajtů.


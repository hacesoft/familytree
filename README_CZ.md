# Hacesoft FamilyTree – Rodokmen pro Nextcloud

**Česky** · [English](README.md)

**FamilyTree (Rodokmen)** je genealogická aplikace pro Nextcloud. Umožňuje vytvářet a procházet rodokmeny, zaznamenávat rodinnou historii, spravovat fotografie a prameny a spolupracovat s dalšími uživateli Nextcloudu.

## Co aplikace umí

- **Rodokmeny a osoby:** klasický i kruhový rodokmen, rodiče, děti, sourozence a partnery, životní události a detaily osob.
- **Fotografie a dokumenty:** galerie fotografií osob, ořez a otočení portrétů, pramenné dokumenty a archivní materiály.
- **Genealogické bádání:** výzkumný deník, důkazy, citace, úkoly, vyhledávání a statistiky rodokmenů.
- **Import a zálohování:** import GEDCOM 7 / GEDZIP, doplňování badatelských nálezů do existujících rodokmenů a úplná záloha s obnovou.
- **Sdílení a vlastnictví:** oprávnění uživatelů a skupin Nextcloudu včetně možnosti předat rodokmen novému vlastníkovi.
- **Osobní nastavení:** volba úvodního rodokmenu a osoby, barvy a natočení kruhu, widget na nástěnce s posledními změnami.
- **Pohodlné používání:** rozhraní pro počítače i mobilní zařízení a podpora více jazyků.
- **Tiskové sestavy:** vektorový tisk klasického i kruhového rodokmenu, A4–A0, barevně či černobíle, PDF přes prohlížeč. Viz [návod k tisku](docs/cz/ZOBRAZENI_LISTA_LEGENDA.md#tiskové-sestavy).

Rodičovské a partnerské vazby lze posoudit samostatně pomocí existujících dokumentů, citací nebo osobního svědectví. Doložení pramenem samo o sobě neznamená ověření vztahu; důkaz je nutné výslovně posoudit. Všechny značky a druhy důkazů popisuje [uživatelská příručka](docs/cz/UZIVATELSKA_PRIRUCKA.md).

Úplná příručka s vyhledáváním je součástí aplikace a funguje bez internetu, pokud je dostupný Nextcloud. Volitelné zkratky v záhlaví oken umožňují návrat k původnímu formuláři bez ztráty rozepsaných změn.

Osobní barvy vazeb, alternativní styly čar pro černobílý tisk a čtyři režimy křížení (klasické, mezery, obloučky a spojovací uzly) v nastavení zobrazení. Volby se ukládají pro přihlášeného uživatele a platí i v legendě a tisku. Výchozí nastavení lze obnovit.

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


# Ovládací lišta, legenda a vztahy

Přímé vodorovné spojnice sourozenců jsou oranžové, rodičovské větve modré a partnerské spojnice zelené. Stejné barvy používá legenda i barevný tisk. Černobílý tisk barvy převádí na jednotnou tmavou barvu. Uložené pozice karet se nemění.

V nabídce aplikace ⋯ → **Nastavení → Zobrazení** lze nastavit:

- **Zobrazit přehled osob, vztahů a větví v horní liště**: výchozí stav vypnuto. V liště se po zapnutí objeví počty osob, zobrazených vztahů a větví a dostupné počty importních sad či výzkumných variant. Původní překryvné počítadlo v ploše stromu je skryto.
- **Povolit přesouvání legendy po celé pracovní oblasti**: výchozí stav zapnuto. Úchyt ⠿ přesouvá legendu i na volné místo v levém panelu nebo horní liště. Po vypnutí zůstává legenda na své pozici, ale úchyt zmizí.
- **Obnovit výchozí polohu legendy**: smaže uloženou polohu a vrátí legendu do pravého dolního rohu plochy rodokmenu.

Poloha legendy se ukládá pro daný prohlížeč. Při změně velikosti okna se pozice omezí na pracovní oblast aplikace, aby legenda nezmizela mimo obrazovku. 

Tyto volby nemění genealogické záznamy.

## Přiblížení a zobrazení celého rodokmenu

Celá pracovní plocha zůstává při všech úrovních oddálení stejně velká. Měřítko se mění pouze u vnitřní kresby stromu prostřednictvím transformace. Tlačítko **Celý strom** zachovává proporce a vystředí strom do dostupné plochy s okrajem 14 px. Podporována je myš, kolečko, dotykové posunutí a pinch zoom. Nejde o změnu dat ani vzhledu jednotlivých uzlů; platí stejně pro světlý a tmavý motiv.

## Přidání sourozence

V detailu osoby vyberte **＋ Přidat sourozence** nebo **Přidat vztah → Sourozenec vybrané osoby**. Lze použít existující osobu ze stejného rodokmenu nebo v dialogu Přidat sourozence vytvořit novou. Oba výběry společných rodičů nabízejí rodiče obou osob s uvedením, ke komu patří, a také ostatní existující osoby. Jeden rodič může zůstat **Neznámý / doplnit později**. Jeden známý společný rodič sám o sobě neurčuje, zda jsou sourozenci plnorodí nebo polorodí. Aplikace nepřepisuje existující rodičovské vazby, nevytváří fiktivní osoby a odmítne konflikty.

Pro uložení je potřeba alespoň jeden známý společný rodič. Pokud nejsou evidováni žádní rodiče, lze vybrat existující osobu jako společného rodiče, případně ji nejprve založit. Druhého rodiče lze doplnit později přes detail osoby. Sourozenecký vztah se ukládá jako společné rodičovské vazby a je zachovaný v GEDCOM i úplné ZIP záloze. Po uložení se sourozenci objeví v přehledu osoby i v genealogickém stromu. Při ručním uspořádání karet lze použít **Uspořádat strom**.

## Tiskové sestavy

Otevřete klasický nebo kruhový rodokmen a zvolte **Tiskové sestavy** v levé nabídce nástrojů rodokmenu (⋯ vedle názvu rodokmenu) nebo v sekci aktuálního rodokmenu v mobilní nabídce. Vyberte A4–A0, orientaci a barevnost. Náhled přizpůsobí celý aktuální graf jednomu listu bez ohledu na posun a zoom. Klasický strom ve výchozím stylu zachovává vzhled karet, fotografie a avatary, značky ověření i označení generací a větví. Tyto prvky lze vypnout a lze zvolit zjednodušený vzhled. Nedostupné nebo prohlížečem nepřístupné fotografie jsou nahrazeny avatary s upozorněním; kruh zachovává zvolené předky, počet generací, natočení, barvy a režim popisků včetně případně zkrácených jmen. U velmi rozsáhlého stromu vyberte větší papír; při příliš malém písmu se zobrazí upozornění.

Volba **Automaticky oříznout prázdné místo** je ve výchozím stavu vypnutá. Po zapnutí přizpůsobí výřez skutečnému obsahu grafu bez odstranění osob, spojů nebo zobrazených popisků. Vypnutím obnovíte původní rozložení. Okraje stránky lze nastavit od 0 do 40 mm a velikost grafu od 25 do 100 % dostupné plochy. Volby se projeví ihned v náhledu; platí pro aktuální tiskový dialog. Formát papíru se nemění. U fyzické tiskárny dodržte její minimální tisknutelné okraje.

Zvolte **Tisk / uložit PDF** a použijte tiskový dialog prohlížeče (pro soubor vyberte Uložit jako PDF). Nastavte stejný formát papíru, vypněte záhlaví/zápatí prohlížeče a použijte měřítko 100 %, pokud je k dispozici. Ovladač tiskárny může formát přepsat. Pokud se tiskové okno neotevře, povolte vyskakovací okna pro svůj Nextcloud. Pomocné tiskové okno se po ukončení nebo zrušení tisku automaticky zavře, pokud prohlížeč oznámí ukončení tisku. Pokud prohlížeč tuto událost nepodporuje, zavřete okno ručně. Data se neodesílají do žádné externí služby. Tato verze tiskne jeden list; vícelistový tisk, karty osob a rodinné sestavy dosud nejsou součástí.

## Barvy, styly vazeb a tisk

V Nastavení → Zobrazení → Barvy a styly vazeb lze pro každý typ vazby zvolit barvu a alternativní styl čáry pro černobílý tisk. Režimy křížení: klasický (výchozí), mezera, oblouček a spojovací uzly (tečky pouze na skutečných odbočkách). Obloučky a mezery rozlišují vnitřní kolmá křížení nezávislých tras, pokud je pro značku dostatek místa. Neřeší souběžné překrytí čar. Nastavení je osobní, obnovitelné a nemění uložené pozice ani data rodokmenu. V tiskovém dialogu zaškrtněte Černobíle; jinak se tisknou nastavené barvy. Legendu lze v tisku vypnout.

## Značky ověření a jejich kombinace

Legenda klasického rodokmenu vysvětluje všechny značky. Barvy hvězdiček jsou výchozí; po změně v **Nastavení → Zobrazení → Barvy značek ověření** se legenda i kresba přizpůsobí.

| Značka | Význam u jména osoby |
|---|---|
| ★ zelená | Všechny evidované rodičovské vazby jsou ověřené úředními doklady. |
| ★ modrá | Všechny evidované rodičovské vazby jsou ověřené osobní znalostí nebo svědectvím. |
| ★ neutrální (šedá) | Všechny evidované rodičovské vazby jsou ověřené, ale jde o smíšený nebo jiný důkaz (také importované ověření bez určeného typu). |
| ◇ modrý kosočtverec | Všechny evidované vazby mají zdroj nebo jsou ověřené, nejméně jedna je však pouze doložena pramenem. |
| ? | Nejméně jedna evidovaná rodičovská vazba není ověřená ani doložená pramenem. |
| ! | Nejméně jedna rodičovská vazba je zpochybněná; tento stav má přednost. |
| · | Osoba nemá evidovaného žádného rodiče. Není to chyba. |

Hvězdičky **u spojnic** se vztahují k jednotlivým vazbám: dvě nad dítětem označují dva samostatně ověřené rodiče, jedna označuje jednoho. Například zelená + modrá nad dítětem znamená úřední doklad u jednoho rodiče a osobní svědectví u druhého; souhrnná hvězdička u jména je neutrální. Jedna hvězdička a otazník u jména znamenají, že jiná evidovaná rodičovská vazba ještě není ověřena. Pokud je evidován pouze jediný rodič, souhrnná značka hodnotí pouze jeho vazbu. Souhrnnou značku u jména partnerství nemění. Hvězdička u partnerské spojnice znamená ověření tohoto partnerství. V detailu osoby → Vztahy klikněte na stav partnerství, vyberte například již připojený oddací list, nastavte stav Ověřeno a potvrďte kontrolu důkazu. Nevytváří se kopie dokumentu ani se nepotvrzují rodičovské vazby automaticky.

Plná tečka přímo na větvi je skutečný spoj čar v režimu Spojovací uzly; není to značka ověření. Symboly u jména mají při nájezdu myší popis. Při černobílém tisku hvězdičky nerozlišují druh důkazu barvou. Tisková legenda vysvětlí symboly i v tomto režimu.

**Narovnání spojnic:** V **Nastavení aplikace → Vzhled → Vedení spojnic** zapněte volbu **Automaticky narovnávat bezpečné spojnice tohoto rodokmenu**. Je výchozí vypnutá a ukládá se pro přihlášeného uživatele a aktuální rodokmen na serveru. Po zapnutí se bezpečné spojnice automaticky narovnávají i po obnovení stránky, opětovném přihlášení či na jiném zařízení. Vypnutím se obnoví původní vedení spojnic.

V nabídce **Uspořádat strom → Vedení spojnic** se zobrazuje stav této předvolby. Je-li zapnutá, další narovnání není potřeba a tlačítko je neaktivní. Je-li vypnutá, můžete použít **Narovnat bezpečné spojnice** dočasně, bez změny uložené předvolby; po obnovení stránky se vrátí původní vedení. Dočasnou úpravu lze zrušit volbou **Obnovit původní vedení spojnic**. Zapnutí a následné vypnutí trvalé předvolby rovněž zruší dočasný režim.

Každá rodinná větev se posuzuje samostatně při překreslení. Karty a ruční posuny se nemění. Narovnání využívá společný prostor mezi větvemi, případně bezpečný okraj jednotlivých karet; při kolizi s kartou či nezávislou spojnicí nebo nedosažení bezpečné trasy se původní vedení zachová. Na rozsáhlém stromu může pracovní limit ponechat některé větve neprověřené. Při ručním spuštění z lišty hlášení ukáže počet narovnaných větví. Aktuální vedení spojnic se projeví i v tisku. Nejde o přesun osob ani změnu rodinných vztahů a volba je nezávislá na algoritmu rozmístění karet.

### Osobní pohled: zámky, místní optimalizace a skryté větve

V klasickém stromu vyberte jednu kartu nebo skupinu pravým tlačítkem myši (na dotykovém zařízení v nabídce **Vybrané karty a větve**). Poté otevřete **Vybrané karty a větve** v liště výběru nebo v nabídce **Uspořádat strom**.

- **Zamknout polohy vybraných karet** – zobrazí zámek a zachová absolutní polohu na ploše při přepočtu obou algoritmů, změně ručních posunů i obnovení stránky. Zamčené karty se nepřetahují. Odemknutí zachová osobní polohu, dokud ji nezrušíte.
- **Optimalizovat pouze vybrané karty** – omezený místní algoritmus zkracuje vodorovné vzdálenosti k příbuzným; generace, zamčené a nevybrané karty při operaci zůstávají na místě. Přesun se provede jen při zlepšení a bez kolize s jinou kartou. Změny vedení spojnic nejsou globálně zaručeny. Limit: 200 vybraných nezamčených osob, 10 000 viditelných osob a 100 000 vazeb.
- **Skrýt vybrané karty** – skryje právě vybrané osoby. **Skrýt potomky vybraných osob** skryje potomky po rodičovských vazbách, ale ponechá vybrané osoby viditelné. Partneři nejsou automaticky skryti; lze je vybrat samostatně. Kořenová osoba se neskrývá; alespoň jedna osoba musí zůstat viditelná.
- **Zobrazit všechny skryté osoby** nebo vyhledat a zaškrtnout konkrétní skryté osoby ve stejné nabídce. Počítadlo osobního pohledu na ploše je zároveň zkratkou k této nabídce. Skrytí a obnovení přepočítá zobrazení viditelných osob; zámky zůstanou na svém místě.
- **Odemknout všechny karty** a **Zrušit odemčené osobní polohy** umožní postupně obnovit automatické rozložení. Pokud se po změně šířky karet dvě zamčené karty překryjí, jejich absolutní polohy mají přednost; nabídka zobrazí upozornění.

Osobní pohled se ukládá do konfigurace Nextcloudu pro aktuální účet a rodokmen, nikoli do sdílených genealogických dat. Uložené změny platí po obnovení i přihlášení z jiného zařízení. Při aktivním osobním pohledu přetahování nezamčených karet (s oprávněním k úpravám) mění pouze osobní polohy a neposouvá ostatní karty. Původní sdílené ruční posuny a jejich historie zůstávají samostatné. Zrušení ručních posunů v nabídce Uspořádat strom zruší i odemčené osobní polohy, ale nezruší zámky ani skrytí; Ctrl+Z vrací jen sdílené ruční posuny. Osobní polohy mají jednotnou velikost karet a nijak nemění kruhovou navigaci, profily, export GEDCOM ani zálohy genealogických dat. Tisk klasického stromu používá momentálně viditelnou část. Osobní konfigurace není součástí přenosného genealogického ZIPu. Limit uloženého pohledu je 10 000 skrytých osob, 1 000 osobních poloh a 60 000 bajtů.


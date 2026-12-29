# Uživatelská příručka – FamilyTree 1.7.2

## GEDCOM 5.x

Import souborů GEDCOM 5.5 a 5.5.1 s volbou kódování a náhledem jmen. Pro verze 5.0 až 5.4 a 5.5.5 je k dispozici částečná podpora. Náhled ukazuje zdrojový program, možné duplicity a příklady identifikátorů u značek ke kontrole. Export zůstává beze změny.

Import GEDCOM 5.x automaticky opraví platné UTF-8 znaky rozdělené exportem MyHeritage mezi navazující řádky CONC před konečnou kontrolou kódování. V náhledu se zobrazí počet oprav. Originál se archivuje beze změny; jiné neplatné UTF-8 zůstává odmítnuté.

Import běžných archivů ZIP obsahujících právě jeden soubor .ged nebo .gedcom (i v podsložce); archivy s více soubory GEDCOM se odmítnou bez automatického výběru. Původní ZIP se archivuje beze změny. GEDZIP (.gdz) nadále vyžaduje gedcom.ged v kořeni a GEDCOM 7. Pro běžný ZIP lze ručně zvolit kódování.

U GEDCOM 7 v podsložce se relativní cesty místních médií vyhodnocují vůči této složce, ne vůči jiné části ZIPu. Pro místní média GEDCOM 5.x nadále platí dosavadní omezení staršího importu. Bezpečnostní a velikostní limity ZIPu zůstávají v platnosti.

## Karta osoby

- U jména v údajích osoby, v detailu a při výběru vztahu se zobrazuje databázové ID. Zadejte například `ID 35` nebo `#35`.
- Na kartě osoby patří tlačítko Přidat vztah do oddílu Vztahy. Pro sourozence zůstává samostatná akce.
- Při přidání vztahu nebo výběru existujícího sourozence se hned zobrazí seznam seřazený podle příjmení a jména. Klikněte na osobu nebo seznam zúžte zadáním jména, příjmení či rodného příjmení i bez diakritiky. Jmenovce rozlišíte podle roku narození nebo ID. Vymazáním dotazu obnovíte celý seznam.
- V Nastavení aplikace → Zobrazení můžete zapnout volbu „U nových osob předem zaškrtnout Žijící osoba“. Výchozí stav je vypnuto. Platí také pro nové děti a sourozence. Úpravy stávajících osob ani import se nemění.

Příručka zůstává vždy dostupná v globální nabídce. Zavřením příručky se vrátíte do původního okna bez ztráty rozepsaných změn.

## První kroky a zaznamenávání údajů

V levé nabídce vytvořte rodokmen nebo importujte existující. Přidejte osobu a v jejím detailu přidejte děti, rodiče, sourozence nebo partnerství. Sourozenci jsou reprezentováni společnými rodiči; je nutný alespoň jeden známý společný rodič.

Začněte sebou nebo jinou dobře známou osobou. V seznamu rodokmenů zvolte Nový rodokmen, pojmenujte jej a přidejte první osobu. Zapište jméno, příjmení a rodné příjmení, známá data a místa a stav žijící osoby. Neznámé údaje nechte prázdné, nevymýšlejte je. V detailu osoby přidávejte životní události a poznámky. Každý formulář uložte; před založením další osoby ji vyhledejte, abyste předešli duplicitám. Nejdříve přidejte známé rodiče a následně rozšiřujte jednotlivé větve po generacích.

## Vytváření a kontrola vztahů

V detailu osoby použijte Přidat dítě, Nastavit rodiče, Přidat sourozence nebo Přidat vztah. Pokud už osoba existuje, vyberte ji místo vytvoření duplikátu. U sourozenců zvolte skutečně společné rodiče; stačí jeden, ale tím není prokázáno, že jsou společní oba. Partnerství přidávejte samostatně: samotný sňatek neprokazuje rodičovství. Po uložení zkontrolujte obě osoby. Odstranění vztahu není totéž jako smazání osoby; před potvrzením zkontrolujte vybranou akci. Graf odvozuje větve z evidovaných vztahů, nikoli z podobnosti příjmení nebo blízkosti karet.

## Nástroje rodokmenu

Zvolte klasický nebo kruhový rodokmen. Vyhledejte osobu, přibližujte a posouvejte graf nebo se domečkem vraťte na výchozí osobu. Na telefonu levé ouško otevře seznam rodokmenů a pravé nástroje. Klepnutím na osobu přejdete k jejím údajům.

V klasickém stromu přetáhněte kartu pro její uspořádání; tažením prázdné plochy posouváte pohled a tlačítky nebo kolečkem měníte měřítko. Celý strom přizpůsobí graf pracovní ploše. Na dotykovém zařízení přibližujte dvěma prsty; přesouvání karet povolte v Mobilní a dotykové ovládání jen tehdy, chcete-li karty přemisťovat. V kruhu zvolte dvě až šest generací předků a natočte graf; středová osoba je výchozím bodem zobrazených předků. Domeček vrací na nastavenou výchozí osobu. Tyto operace nemění příbuzenství.

## Práce s dokumenty a důkazy

Otevřete detail osoby a Připojit dokument. Vyberte soubor z počítače nebo Nextcloudu, zadejte srozumitelný název a typ a připojte jej k příslušné osobě, události nebo vztahu. Tentýž uložený dokument použijte při více ověřeních místo nahrávání kopií. Portrét osobu ilustruje, ale není dokladem pro ověření vztahu. U citace matriky zapište archiv, signaturu matriky, číslo snímku nebo odkaz, aby záznam mohl najít další badatel. Před potvrzením porovnejte jména, data, místa a skutečnou příbuzenskou vazbu.

## Značky ověření

Doloženo pramenem znamená, že je u vazby evidován zdroj, ale vazba nebyla výslovně potvrzena jako ověřená. Ověřeno znamená, že důkaz byl posouzen a vztah potvrzen. Samotné připojení dokumentu vztah neověří. Zpochybněná vazba má před ověřením přednost.

V detailu osoby v části Vztahy klikněte na stav příslušného rodiče, dítěte nebo partnerství. U rodného listu, oddacího listu nebo matriky zvolte Ověřeno, Primární pramen, existující doklad k ověření (nebo citaci) a odpovídající důvod ověření. Potvrďte kontrolu důkazu a uložte. Soubor není nutné znovu nahrávat.

Pro osobní svědectví zvolte Ověřeno a důvod Osobní svědectví osoby z rodokmenu, poté vyberte svědka. Dcera může například potvrdit své rodiče, bratr společné rodiče. Dokument ani citace nejsou nutné; potvrďte a uložte. Další možností je osobní znalost rodiny. Svědectví není úřední doklad.

Značka u jména hodnotí pouze evidované vazby této osoby k jejím rodičům. Partnerství má vlastní ověření. Jsou-li oba rodiče ověřeni, u jména je hvězdička; různé druhy důkazů dávají neutrální hvězdičku. Dvě hvězdičky u rodičovské větve značí dvě ověřené vazby. Je-li evidován pouze jeden rodič, stačí ověření jeho vazby. Tečka u jména znamená, že nejsou zadáni rodiče, nikoli chybu.

Příklad: rodný list uvádí rodiče dítěte. Připojte jej jednou k dítěti, potom otevřete každou rodičovskou vazbu zvlášť a zvolte tento doklad. Pokud jste zdroj pouze zapsali, ale neprověřili, ponechte Doloženo pramenem. Pokud jste jej zkontrolovali, vyberte Ověřeno, správný důvod, zaškrtněte potvrzení a uložte. Oddacím listem ověřte samostatně partnerství. U svědectví vyberte skutečnou osobu, která tvrzení poskytla. Pokud si důkazy odporují, nastavte zpochybněný stav a zaznamenejte důvod; neověřujte vazbu jen kvůli hvězdičce. Aplikace zaznamenává vaše posouzení; sama nedokáže prokázat pravost dokladu ani svědectví.

- ★ Ověřeno úředním dokladem
- ★ Ověřeno osobním svědectvím
- ★ Ověřeno smíšenými nebo jinými důkazy
- ◇ Rodičovské vazby mají zdroj, ale nejsou všechny ověřené
- ? Nejméně jedna evidovaná rodičovská vazba není ověřena
- ! Rodičovská vazba sporná
- · Rodiče nejsou ve stromu uvedeni

## Jak aplikace vyhodnocuje záznamy

Stav doložení a ověření je odlišný od počtu připojených souborů. Dokument připojený k osobě lze použít jako důkaz, i když je u vztahu uvedeno 0 přímo připojených dokumentů. Ověřená vazba může ztratit ověření, pokud je odstraněn její jediný důkaz. Importované ověření bez známého druhu důkazu používá neutrální hvězdičku. U osoby se dvěma evidovanými rodiči má přednost rozpor, potom neověřená vazba, potom vazba pouze doložená pramenem; hvězdička vyžaduje obě ověřené vazby. U jediného evidovaného rodiče značka hodnotí pouze tuto vazbu. Značka neověřuje všechny životopisné údaje osoby.

## Výzkumný deník

V detailu osoby připojte dokumenty, například úřední doklady a fotografie. Při ověřování vyberte existující dokument. Výzkumný deník uchovává hledání, úkoly, nálezy, návrhy, přílohy a historii změn. Nález ani svědek automaticky neověří další vztahy.

Ve výzkumném deníku nejdříve zaznamenejte otázku, poté kde jste hledali a jaký byl výsledek, připojte nález a naplánujte další úkoly. Nejisté nálezy držte odděleně od doložených rodinných údajů. Využívejte návrhy a importované nálezy před použitím u existujících osob zkontrolujte. Historie zaznamenává změny pro pozdější kontrolu. Statistiky počítají uložené záznamy podle typu a stavu, nikoli jistotu všech údajů; součet položek není počet osob. Globální statistiky zahrnují vlastní rodokmeny.

## Křížení a spojování čar

Vyberte jeden režim v Nastavení aplikace → Zobrazení → Barvy a styly vazeb a uložte. Mezery a obloučky rozlišují vnitřní kolmá křížení, pokud je na značku dostatek místa. Neřeší souběžné překrytí čar. Vybraný styl se používá na obrazovce i při tisku klasického stromu. Tečka u jména osoby má jiný význam: nejsou evidováni rodiče.

- Klasické zobrazení: čáry se kříží bez další značky. Samotné křížení neznamená příbuzenský vztah.
- Přerušení čáry: malá mezera odlišuje nezávislé křížení; skutečné spoje zůstávají propojené.
- Přemostění obloučkem: oblouček překlene jinou nezávislou čáru. Nejde o spoj.
- Spojovací uzly: plná tečka označuje skutečné spojení větví; nezávislá křížení tečku nemají. Tato tečka není značkou ověření.

## Nastavení aplikace

V Nastavení aplikace → Zobrazení můžete zobrazit či skrýt značky ověření, zapnout počty v liště, povolit přesun legendy nebo obnovit její polohu. Nastavte barvu každého typu vazby a alternativní černobílý styl, režim křížení a Uložit. Barvy značek ověření mají vlastní tlačítka Uložit a Obnovit. Zvolte klasickou nebo kruhovou navigaci, úvodní pohled, stranu ouška a výchozí osobu. Vzhled kruhu nastavuje generace, neznámé výseče, orientaci textu a barevný přechod generací. Seznam rodokmenů a spuštění ovládá pořadí, jeho zámek a úvodní strom. Přílohy nabízejí vlastníkovi revizi starších souborů; Mobilní a dotykové ovládání přesun karet. O aplikaci ukazuje verzi. V Zobrazení lze vypnout tlačítka celé příručky, globální nabídka zůstává.

Příručka zůstává vždy dostupná v globální nabídce. Zavřením příručky se vrátíte do původního okna bez ztráty rozepsaných změn.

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

## Tiskové sestavy

V Nastavení aplikace → Zobrazení vyberte barvy vazeb, černobílé styly čar, styl křížení a barvy značek ověření. Tiskové sestavy v nabídce rodokmenu otevřou náhled; zvolte papír A4–A0, orientaci, barevný či černobílý tisk a tiskněte nebo uložte PDF. Černobílé hvězdičky nerozlišují druh důkazu barvou.

V tiskovém náhledu vyberte papír a orientaci, podle potřeby vypněte či zapněte fotografie, značky ověření, popisky generací a legendu. Upravte okraje a měřítko; volitelný ořez odstraní prázdné místo bez smazání osob. Černobíle aktivuje nastavené alternativní styly čar. Zkontrolujte náhled a zvolte Tisk / uložit PDF. V tiskovém dialogu prohlížeče zvolte stejný papír a vypněte záhlaví a zápatí. Pokud je tiskové okno blokováno, povolte vyskakovací okna pro svůj Nextcloud. Tisk nemění data rodokmenu.

## Přenos a záloha rodokmenů

V nabídce rodokmenu jej sdílejte s uživateli nebo skupinami a nastavte jejich oprávnění. Pro úplnou zálohu použijte nativní ZIP export; GEDCOM je výměnný formát a neuchovává všechny důkazy, přílohy ani nastavení. Zálohu obnovte jako nový rodokmen a výsledek zkontrolujte. Chraňte exporty s osobními údaji.

Před velkým importem vytvořte nativní ZIP zálohu. GEDCOM slouží k výměně genealogie, nativní ZIP uchová dostupné uložené soubory a záznamy aplikace, import deníku doplňuje badatelské materiály. Zkontrolujte náhled importu a pro zkoušení použijte nový rodokmen. Aktualizace podle UID automaticky nemaže chybějící záznamy. Vlastník může potřebovat schválit starší odkazy na přílohy před úplným exportem. Oprávnění číst nebo upravovat udělujte pouze zamýšleným uživatelům či skupinám; sdílený strom může obsahovat citlivé údaje žijících osob. Nezveřejňujte soukromé zálohy. Zálohu obnovte a zkontrolujte, než se na ni spolehnete.

### Osobní pohled: zámky, místní optimalizace a skryté větve

V klasickém stromu vyberte jednu kartu nebo skupinu pravým tlačítkem myši či nástrojem **Vybrat skupinu** (funguje i dotykem). Poté otevřete **Vybrané karty a větve** v liště výběru nebo v nabídce **Uspořádat strom**.

- **Zamknout polohy vybraných karet** – zobrazí zámek a zachová absolutní polohu na ploše při přepočtu obou algoritmů, změně ručních posunů i obnovení stránky. Zamčené karty se nepřetahují. Odemknutí zachová osobní polohu, dokud ji nezrušíte.
- **Optimalizovat pouze vybrané karty** – omezený místní algoritmus zkracuje vodorovné vzdálenosti k příbuzným; generace, zamčené a nevybrané karty při operaci zůstávají na místě. Přesun se provede jen při zlepšení a bez kolize s jinou kartou. Změny vedení spojnic nejsou globálně zaručeny. Limit: 200 vybraných nezamčených osob, 10 000 viditelných osob a 100 000 vazeb.
- **Skrýt vybrané karty** – skryje právě vybrané osoby. **Skrýt potomky vybraných osob** skryje potomky po rodičovských vazbách, ale ponechá vybrané osoby viditelné. Partneři nejsou automaticky skryti; lze je vybrat samostatně. Kořenová osoba se neskrývá; alespoň jedna osoba musí zůstat viditelná.
- **Zobrazit všechny skryté osoby** nebo vyhledat a zaškrtnout konkrétní skryté osoby ve stejné nabídce. Počítadlo osobního pohledu na ploše je zároveň zkratkou k této nabídce. Skrytí a obnovení přepočítá zobrazení viditelných osob; zámky zůstanou na svém místě.
- **Odemknout všechny karty** a **Zrušit odemčené osobní polohy** umožní postupně obnovit automatické rozložení. Pokud se po změně šířky karet dvě zamčené karty překryjí, jejich absolutní polohy mají přednost; nabídka zobrazí upozornění.

Osobní pohled se ukládá do konfigurace Nextcloudu pro aktuální účet a rodokmen, nikoli do sdílených genealogických dat. Uložené změny platí po obnovení i přihlášení z jiného zařízení. Při aktivním osobním pohledu přetahování nezamčených karet (s oprávněním k úpravám) mění pouze osobní polohy a neposouvá ostatní karty. Původní sdílené ruční posuny a jejich historie zůstávají samostatné. Zrušení ručních posunů v nabídce Uspořádat strom zruší i odemčené osobní polohy, ale nezruší zámky ani skrytí; Ctrl+Z vrací jen sdílené ruční posuny. Osobní polohy mají jednotnou velikost karet a nijak nemění kruhovou navigaci, profily, export GEDCOM ani zálohy genealogických dat. Tisk klasického stromu používá momentálně viditelnou část. Osobní konfigurace není součástí přenosného genealogického ZIPu. Limit uloženého pohledu je 10 000 skrytých osob, 1 000 osobních poloh a 60 000 bajtů.


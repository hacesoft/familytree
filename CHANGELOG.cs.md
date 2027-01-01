## 1.7.39 (2027-01-01)

- Opravena shoda překladových katalogů JSON/JS; doplněny překlady pevných panelů ve všech 12 jazycích a povinná kontrola katalogů a názvů README.

## 1.7.38 (2027-01-01)

- Opravena čistá instalace: sloupec e-mailů používá TEXT; nedestruktivní migrace a regresní kontrola, limit importu 4096 znaků zachován.

## 1.7.37 (2027-01-01)

- Globální osobní volba pevných nástrojových panelů, výchozí zapnuto; sjednocené hlavičky oken a náhledy příloh na kartě osoby.

## 1.7.36 (2027-01-01)

- Lokální náhled první stránky PDF přes PDF.js bez iframe nebo externí služby.
- ZIP příloh obsahuje jméno rodokmenu, rozsah a místní čas stažení; uvnitř je stejně pojmenovaný adresář.

## 1.7.35 (2027-01-01)

- Náhled PDF v katalogu, archivu P/F/Q a editoru příloh; záložní rozpoznání podle skutečného MIME.
- Import GEDZIP rozezná obrázky a PDF podle bajtů, jednoznačnou chybějící příponu doplní a nesprávné FORM nepoužívá k odmítnutí platné přílohy.
- Starší obnovené soubory jsou dostupné v rámci vlastního stromu; chybějící médium lze najít v původním ZIPu nebo jiné kopii stejného stromu pouze při shodě SHA-256.
- Při stažení jsou přípony obrázků a PDF opraveny podle obsahu. Interní cesty a archivní vazby se nemění.
- Ovládání okna deníku vpravo (příručka, maximalizace/obnovení, zavření), import/export vlevo.

## 1.7.34 (2027-01-01)

- Archiv P/F/Q: místní obrázky, textové výřezy a PDF v pravém sloupci; vazby podle konkrétního záznamu nebo sdíleného pramene.
- Vlastník může stáhnout všechny místní neodebrané přílohy bez ohledu na filtr; upozornění na citlivé údaje.
- Čitelné názvy ZIP příloh a úplných záloh z původních metadat; kolize rozlišeny pořadovým číslem. Staré zálohy jsou podporované, nové čitelné ZIPy vyžadují 1.7.34 nebo novější.
- Nové importy a obnovené soubory v privátním AppData; původní importní archiv dostupný pouze vlastníkovi. Historické soubory ve Files zůstávají beze změny.

## 1.7.33 (2027-01-01)

- Pěstouni a děti v pěstounské péči jako oddělené směrové vazby v rychlé nabídce a detailu osoby; nepřidávají biologické rodiče.
- Přehled osoby: horní ikonová navigace a příručka, jedna řada hlavních akcí, nevyplněné základní údaje skryté.
- Další rodinné vztahy a přílohy se automaticky rozbalí, pokud obsahují údaje. Ruční stav je volitelně uložený pro účet, strom, osobu a sekci v prohlížeči.
- Nové regresní testy vztahů, přehledu a paměti sekcí.

## 1.7.32 (2027-01-01)

- Smuteční páska je v levém horním rohu fotografie nebo siluety, místo přes tvář. Volba zobrazení zůstává zachována.

## 1.7.31 (2027-01-01)

- GEDCOM 5.5.x: oprava neoznačeného pokračování ADR1–ADR3, samostatné upozornění a zobrazení úplné strukturované adresy; originál zůstává archivován.
- Data událostí až 255 znaků včetně slovního data; nedestruktivní rozšíření databáze.
- Tituly před/za jménem, e-maily, datum a místo křtu, náboženské vyznání v osobní kartě. Volba žijící osoby u fotografie. Siluety podle pohlaví a známého věku, i pro historické děti.
- Regresní testy issue #9 (dvě syntetické reprodukce, anonymizovaný export, převod a validace, dřívější rozsáhlý syntetický vzorek); kontrola před vývojovým sestavením.

## 1.7.30 (2026-12-31)

- Rozšíření výzkumného deníku a detailu přílohy na dostupnou velikost okna s místní pamětí volby; katalog bez vodorovného ořezu a rozbalovací formulář nahrávání.
- Vlastník může stáhnout skupinu zobrazených lokálních souborů (včetně nezařazených) jako ZIP. Při překročení stávajícího limitu 256 MiB nebo při chybě nedojde k vydání neúplného archivu.
- Detail souboru s náhledem obrázku, přiblížením, PDF, pracovním názvem, popisem, doplňujícími poznámkami a přidáváním či odebíráním osob podle jména nebo ID.
- Vratné odebrání z katalogu a seznamů osob, s filtrem Odebrané přílohy a obnovením; původní soubory a citace zůstávají zachovány, schválení výzkumného exportu se ruší.

## 1.7.29 (2026-12-31)

- Archiv, úkoly, deník hledání, důkazy, návrhy, historie a katalog souborů seskupují záznamy podle skutečných ID osob. Společný záznam je jednou ve skupině všech příslušných ID; filtrování kteréhokoliv ID jej dohledá.
- U úkolů, hledání, nálezů a vybraných archivních záznamů lze upravit přiřazení více osob nebo obnovit původní přiřazení. Původní tvrzení, citace, vazby a stav ověření se nepřepisují. Neurčené záznamy jsou samostatně.
- Ruční přiřazení se přenáší úplnou ZIP zálohou s přemapováním stabilních identifikátorů; výměnný JSON deníku nadále nepřenáší tato pracovní metadata.

## 1.7.28 (2026-12-31)

- Osobní volba smuteční pásky na ikonách nežijících osob v klasickém i bočním rodokmenu.
- Jednotný katalog **Dokumenty, matriky a fotografie**, filtry podle ID, osoby, typu a schválení; soupis všech osob včetně nezařazených souborů. Vlastník může uložit pracovní název a přesný seznam osob, bez změny originálu, původních citací či důkazů.
- Výzkumná kopie ZIP skrývá údaje žijících a osob bez roku úmrtí, zachovává identifikátory a zobrazené vazby. Vynechává poznámky, deník, historii, události a neschválené přílohy; umožňuje pouze ručně zkontrolované místní dokumenty přiřazené zemřelým s uvedeným rokem úmrtí. Kontrola SHA-256 na serveru. Úplná záloha zůstává samostatnou volbou.

## 1.7.27 (2026-12-30)

- V přehledu osoby se trvale zobrazují ID rodičů, sourozenců, partnerů, dětí, kmotrů a kmotřenců. ID se zobrazují také v detailu vztahů.
- Kmotrovství je samostatná směrová vazba. Lze připojit existující osobu nebo založit novou. Opačný přehled kmotřenců je automatický; vazba nemění rodičovství, generace ani spojnice rodokmenu. Kmotrovství je součástí nativní zálohy; stávající GEDCOM export tuto vazbu nepřenáší.

## 1.7.26 (2026-12-30)

- Opraveno odmítnutí platné přílohy při chybějící či pozměněné hlavičce Content-Disposition. ZIP se ověřuje podle obsahu, název lze odvodit z ID osoby; u jednotlivých souborů se používá název z metadat. Chybová odpověď HTML/JSON se neukládá jako soubor. Kontrola vlastnictví beze změny.

## 1.7.25 (2026-12-30)

- V rozbalovacím seznamu **Přílohy** na kartě osoby může vlastník rodokmenu stáhnout jednotlivé lokální dokumenty i importované skeny, nebo všechny v jednom ZIP. Server ověřuje vlastnictví a příslušnost souborů ke stromu. Náhledy pro sdílené uživatele zůstávají dostupné; externí odkazy nejsou součástí ZIP.

## 1.7.24 (2026-12-30)

- V nabídce **Nastavení → Navigace rodokmenu a zobrazení osoby** zapněte **Zobrazovat ID osob na kartách stromu**. Číslo odpovídá ID v detailu a ve vyhledávání. Osobní volba je ve výchozím stavu vypnutá a platí pro klasický i boční strom ve všech směrech.

## 1.7.23 (2026-12-30)

- Pole **Jméno nebo ID** rozpozná jméno i rodné příjmení bez ohledu na velikost písmen, diakritiku a pořadí slov. Zápisy 140, #140, ID 140, ID140 a id_140 vyhledají přesné ID. Hlavní nabídka zobrazí prvních 25 shod. Výběr otevřete kliknutím nebo šipkami a klávesou Enter. Při jediné shodě stačí Enter.

## 1.7.22 (2026-12-30)

- V nabídce **Uspořádat strom → Rozestupy generací → Podle poslední generace** se rozteč pro každou mladší generaci vývodu zdvojnásobí. Neznámí předci mají rezervovaná místa bez vytváření osob. Volba platí pro klasické i boční zobrazení a ukládá se pro účet a strom v tomto prohlížeči.

## 1.7.21 (2026-12-30)

- Strom přenáší rozestupy mezi generacemi včetně volných míst pro chybějící rodiče. Na každé straně nejširší řady zbývá prostor zhruba na dvě karty. Levým tlačítkem táhněte volnou plochu, pravým vyberte skupinu. Se Shiftem přesunete vybranou skupinu. Tlačítko výběru již není na horní liště.

## 1.7.20 (2026-12-30)

- V detailu osoby mají vztahy jednotné sloupce pro jméno, ověření a odebrání. V úzkém dialogu se stav zobrazí pod jménem.

## 1.7.19 (2026-12-30)

- Klasický i boční strom vychází z nejširší generace každé souvislé větve. Při shodě rozhodne starší generace. Chybějící protějšek samostatného rodiče má rezervované místo pouze ve výpočtu. Karty se řadí od středu na obě strany podle zvoleného pořadí partnerů.

## 1.7.18 (2026-12-30)

- Boční strom rozmisťuje větve podle jejich rozsahu. Spolehlivější posun myší, horní lišta profilu, rozbalovací přílohy a zobrazení použití dokladů v deníku.

## 1.7.17 (2026-12-30)

- Závěrečné řazení rodinných bloků po aplikaci pořadí partnerů zohledňuje jednotlivé rodičovské a dětské kotvy, křížení a souběhy tras. Oba algoritmy používají omezenou lokální optimalizaci pro souvislé větve do 400 osob; vodorovné kmeny mají nezávislé koleje. Zachovává generační úrovně i ruční posuny.

## 1.7.16 (2026-12-30)

- Samostatné klasické, kruhové a boční zobrazení v horní liště a ve výchozí navigaci. Nezávislé směry obou stromů, převod dosavadní boční předvolby bez změny dat.

## 1.7.15 (2026-12-30)

- Čtyři směry klasického stromu výhradně v nastavení vzhledu. Oba algoritmy používají orientaci při průchodu generacemi a v bočním režimu rozměry karet v prohozených osách. Samostatná volba pořadí muž/žena pro jednoznačné páry a dvojice spolu-rodičů v obou orientacích. Přepočet spojnic, značek, tisku a přesunů v příslušných osách; ruční posuny se při změně směru nepřepisují.

## 1.7.14 (2026-12-30)

- Záhlaví formulářů pro přidání vztahu, rodičů, dítěte, sourozence, rychlé přidávání příbuzného, úpravu osoby, události a dokumenty obsahuje jméno a ID výchozí osoby. Výběr druhé osoby titulek nemění.

## 1.7.13 (2026-12-30)

- Rychlý přehled příbuzných načítá uložené rodiče, sourozence, partnery a děti se značkami ověření vztahů, umožňuje přejít na další osobu a doplnit chybějící vazby. Skryté vazby se počítají zvlášť. Směr klasického stromu je přímo v liště i v nastavení vzhledu; osobní volba nemění data rodokmenu.

## 1.7.12 (2026-12-30)

- Rozlišení existujících, ale importním filtrem nezobrazených vazeb od běžných duplicit. Karta osoby ukazuje jejich seznam; po výslovném potvrzení lze existující vazbu zařadit do stromu se zachováním identity, dokladů, původních tvrzení a ověření. Zabrání třetímu zobrazenému rodiči a cyklům; při pozdější kolizi se skrytá vazba automaticky neprosadí. Samostatná volba se uloží do auditované databáze a úplné ZIP zálohy.

## 1.7.11 (2026-12-30)

- Osobní směr klasického stromu (předci nahoře nebo dole) v nabídce Uspořádat strom. Směr se ukládá do nastavení účtu, nemění vztahy ani uložené souřadnice. Oprava popisku vyhledávání a ukládání až 50 kroků sdílených ručních posunů v prohlížeči podle účtu a stromu. Starší neuložené kroky nelze obnovit; při neodpovídající struktuře nebo změně poloh se historie nezneužije.

## 1.7.10 (2026-12-30)

- Obnova smazaných rodičovských a partnerských vazeb z auditní historie se zachováním trvalého UID, kontrolou totožnosti osob, duplicit, cyklů a existujících rodičů. Obnoví bezpečně dohledatelné důkazy; starší přímo připojené dokumenty nemusí být dohledatelné. Oddělení rozpoznaného textu importu od vlastních poznámek; vyřízená tvrzení F zůstávají v archivu a lze je vrátit k prověření. Původní stav jistoty se nemění.

## 1.7.9 (2026-12-30)

- Značky jednotlivých rodičovských a partnerských vazeb v klasickém stromu a tisku: ★ ověřeno, ◇ doloženo pramenem, ! zpochybněno. Přehled osoby zobrazuje stav u konkrétního příbuzného; sourozenecký stav je odvozen jen z doložených vazeb ke společnému rodiči. Stav důkazů se nemění.

## 1.7.8 (2026-12-29)

- Adresy mají vlastní poznámku. Karta osoby eviduje opakovatelné údaje o stavu a věku při sňatku, datu a poznámce. V ověření partnerství je samostatný oddíl Sňatek (datum, obec, číslo domu, farnost a náboženství); vyplnění neznamená ověření vazby. Úplná ZIP záloha zachová všechna pole; GEDCOM export předává údaje osoby a rodinný MARR s doplňující poznámkou.

## 1.7.7 (2026-12-29)

- Osoba má novou sekci Adresy s více bydlišti a volitelným datem či obdobím. Zápis osoby a adres je transakční; stávající události a vazby zůstávají zachovány. Adresy jsou součástí úplné ZIP zálohy i GEDCOM exportu RESI/ADDR; import rozpozná RESI/PLAC a RESI/ADDR.

## 1.7.6 (2026-12-29)

- Karty v klasickém stromu zobrazují celé jméno na více řádcích bez výpustky; stav ověření, letopočty a rychlé přidání příbuzného jsou oddělené od jména. Šířka karet a funkce spojnic jsou zachovány.

## 1.7.5 (2026-12-29)

- Ruční přiřazení osob při importu badatelských nálezů: našeptávač podle jména, rodného příjmení, data narození, databázového nebo stabilního ID. Výběr je výslovný; změna vyžaduje novou kontrolu importu. Při výběru jiného ZIPu se předchozí ruční přiřazení zruší.

## 1.7.4 (2026-12-29)

- #9 — GEDCOM 5.5.x: oprava neoznačených pokračování poznámek před validací UTF-8, ponechání původních U+FFFD s upozorněním, doplnění jednostranných FAMC s PEDI adopted/foster. Původní soubor zůstává archivován beze změny. Biologické rodiče vybíráme jen z jednoznačné rodiny; nezobrazené varianty zůstávají v badatelských záznamech s typem PEDI. Ostatní nekonzistentní odkazy i neplatné kódování zůstávají odmítány.

## 1.7.3 (2026-12-29)

- Klasický strom barevně rozlišuje evidované pohlaví osob. Tlačítko + otevírá rychlé přidání rodičů, sourozenců, dětí a dalších partnerů. Lze vybrat existující osobu; nová osoba a vztah se ukládají transakčně. Stávající rodiče ani důkazy se nepřepisují.

## 1.7.2 (2026-12-29)

- #9 — Import běžných archivů ZIP obsahujících právě jeden soubor .ged nebo .gedcom (i v podsložce); archivy s více soubory GEDCOM se odmítnou bez automatického výběru. Původní ZIP se archivuje beze změny. GEDZIP (.gdz) nadále vyžaduje gedcom.ged v kořeni a GEDCOM 7. Pro běžný ZIP lze ručně zvolit kódování.
- Obsahuje i opravu rozdělených znaků UTF-8 mezi řádky CONC z verze 1.7.1, včetně počtu oprav v náhledu importu.
- Opraveno zobrazení neplatné hodnoty null v popisku vyhledávání a dalších lokalizovaných prvcích při chybějícím překladu; název rodokmenu ze souboru .ged.zip se tvoří bez obou přípon.

## 1.7.1 (2026-12-29)

- #9 — Import GEDCOM 5.x automaticky opraví platné UTF-8 znaky rozdělené exportem MyHeritage mezi navazující řádky CONC před konečnou kontrolou kódování. V náhledu se zobrazí počet oprav. Originál se archivuje beze změny; jiné neplatné UTF-8 zůstává odmítnuté.

## 1.7.0 (2026-12-28)

- Import souborů GEDCOM 5.5 a 5.5.1 s volbou kódování a náhledem jmen. Pro verze 5.0 až 5.4 a 5.5.5 je k dispozici částečná podpora. Náhled ukazuje zdrojový program, možné duplicity a příklady identifikátorů u značek ke kontrole. Export zůstává beze změny.

## 1.6.22 (2026-12-28)

- U jména v údajích osoby, v detailu a při výběru vztahu se zobrazuje databázové ID. Zadejte například `ID 35` nebo `#35`.
- #9 — GEDCOM 5.5.1 lze importovat přímo ze souboru `.ged` nebo `.gedcom` v UTF-8 do 5 MiB. V náhledu před potvrzením zkontrolujte počty osob a vazeb, značky s možným částečným přenosem a počet vynechaných odkazů na místní média. Samotný soubor GEDCOM nepřiloží fotografie z počítače. Volné popisy pramenů bez odkazu se nepřevedou na samostatné citace. Původní soubor se při importu archivuje. Export a GEDZIP zůstávají ve verzi 7.

## 1.6.21 (2026-12-27)

- Při přidání vztahu nebo výběru existujícího sourozence se hned zobrazí seznam seřazený podle příjmení a jména. Klikněte na osobu nebo seznam zúžte zadáním jména, příjmení či rodného příjmení i bez diakritiky. Jmenovce rozlišíte podle roku narození nebo #ID. Vymazáním dotazu obnovíte celý seznam.

## 1.6.20 (2026-12-27)

- Na kartě osoby patří tlačítko Přidat vztah do oddílu Vztahy. Pro sourozence zůstává samostatná akce.
- Při přidání vztahu nebo výběru existujícího sourozence napište část jména, příjmení či rodného příjmení i bez diakritiky. Jmenovce rozlišíte podle data narození a ID. Kliknutím potvrďte konkrétní osobu.
- V Nastavení aplikace → Zobrazení můžete zapnout volbu „U nových osob předem zaškrtnout Žijící osoba“. Výchozí stav je vypnuto. Platí také pro nové děti a sourozence. Úpravy stávajících osob ani import se nemění.

## 1.6.19 (2026-12-18)

- Osobní klasický pohled: absolutní zámky jednotlivých karet a skupin, lokální optimalizace výběru bez přesouvání okolních karet a skrývání/obnova vybraných osob i potomků.
- Uložení na serveru po uživatelích a rodokmenech; validace přístupu, ID osob a limitů. Bez úprav databázového schématu či kruhového vývodu; rozměry karet neměněny.
- Doplněna integrovaná nápověda, 12 katalogů, dokumentace a regresní testy.

## 1.6.18 (2026-12-16)

- Trvalá osobní předvolba automatického narovnávání pro každý rodokmen; výchozí vypnuto. Nabídka Uspořádat strom zobrazuje stav a při vypnuté předvolbě umožňuje dočasné narovnání i návrat k původnímu vedení.
- Aktualizována integrovaná nápověda, příručky a dokumentace CZ/EN. Algoritmy rozmístění beze změny.

## 1.6.17 (2026-12-15)

- Nová volba Vedení spojnic → Narovnat bezpečné spojnice: jednotlivé rodinné větve se narovnají pouze bez nových kolizí a bez změny karet či dat. Volba je vratná, osobní pro aktuální relaci a projeví se i v tisku.
- Ukázkový ZIP Karla IV. odstraněn ze zdrojového projektu; návody v examples zůstávají.

## 1.6.16 (2026-12-15)

- Volba algoritmu přesunuta do nabídky Uspořádat strom: čtyři kombinace klasického a pokročilého algoritmu se zachováním nebo potvrzeným zrušením ručních posunů. Poslední algoritmus se ukládá osobně; panel průběhu a zrušení workeru zachovány.

## 1.6.15 (2026-12-15)

- Přejmenovány režimy automatického rozložení na Klasické rozložení (rychlé) a Pokročilé rozložení (optimalizované). Nastavení a příručka vysvětlují rozdíl mezi změnou režimu (zachování ručních posunů) a tlačítkem Uspořádat strom (odstranění ručních posunů po potvrzení). Algoritmy i preference beze změny.

## 1.6.14 (2026-12-15)

- Partnerské rozložení běží v lokálním Web Workeru bez čtyřsekundového časového limitu. Stavový panel ukazuje fáze, větve a uplynulý čas; lze ručně přejít na klasické rozložení. Ověření vstupů a výsledku i výpočetní limity velikosti a počtu operací zůstávají.

## 1.6.13 (2026-12-15)

- Volitelné automatické rozložení klasického stromu podle párů (Nastavení aplikace > Zobrazení > Automatické rozložení): partneři vedle sebe, každý pár vystředěný nad svými dětmi, rodiny od sebe odsazené. Výchozí zůstává klasické rozložení beze změny. Syntetické testy a měření v `tests/layout/`.

- Příspěvek od `pagingred`: zachována osobní volba klasického a partnerského režimu; skuteční evidovaní rodiče určují střed rodiny, opraven odhad křížení a numerický krok optimalizace.
- Ověření vstupů a výsledku, omezení náročnosti, bezpečný návrat ke klasickému rozložení při nedokončení; žádné nové oprávnění ani změna dat. Hlavní JavaScript přehledně přeformátován.

## 1.6.12 (2026-12-13)

- Sjednocena veřejná dokumentace a lokalizované popisy v katalogu aplikací; doplněn přehled API a informace o ochraně soukromí při GEDCOM exportu. Aplikační logika beze změny.

## 1.6.11 (2026-12-13)

- Rozšířená místní příručka s obsahem, hledáním a přístupem ze záhlaví oken bez ztráty rozepsaných údajů. Osobní vypínání zkratek; samostatná legenda všech čtyř režimů křížení.

## 1.6.10 (2026-12-13)

- Místní uživatelská příručka ve všech jazycích, kontextová nápověda ověřování, kompaktní sbalitelné mobilní nástroje a hvězdička vedle textu stavu.

## 1.6.9 (2026-12-13)

- Kompaktní mobilní profil osoby: plná šířka, portrét vedle jména, údaje v řádcích, ovládací ouška nahoře; desktop beze změny.

## 1.6.8 (2026-12-12)

- Samostatné ověření partnerství již připojeným oddacím listem, citací nebo svědectvím; historie, barevné hvězdičky a záloha. Rodičovské vazby zůstávají nezměněny.
- Úplná živá a tisková legenda stavů, kombinací hvězdiček a významu uzlů; návod CZ/EN.

## 1.6.7 (2026-12-12)

- Ověření rodičovské vazby osobním svědectvím evidované osoby bez povinného dokumentu nebo citace; historie uchovává jméno svědka a záloha přemapuje jeho odkaz.
- Osobní barvy hvězdiček pro úřední doklady, osobní svědectví a ostatní nebo smíšené důkazy; detail vazby a legenda rozlišují druh pramene.

## 1.6.6 (2026-12-12)

- Ověření rodičovské vazby používá již připojené dokumenty osob a vztahů i přílohy deníku, bez duplikace souborů. Související doklady jsou nabídnuty přednostně; přibyla předvolba oddacího listu. Odkazy zachovává validace záloh.

## 1.6.5 (2026-12-12)

- Klasický rodokmen: vlastní rodičovská spojnice ke každému dítěti, skutečně sousedící sourozenci, samostatné zpochybněné vazby; zachování pozic osob. Čtyři osobní režimy křížení (klasický, mezera, oblouk, uzly). Vlastní alternativní styly čar pro černobílý tisk, přepínač v tiskovém dialogu a odpovídající legenda. Podněty: pagingred (#5–#7) a vlastní rozšíření.

## 1.6.4 (2026-12-12)

- Stejný barevný symbol stromu v záhlaví widgetu, výběru widgetů a odkazu na oblíbený rodokmen. Instalační ikona zůstává beze změny.

## 1.6.3 (2026-12-12)

- Podpora barevného symbolu stromu také v alternativních postranních nabídkách s obrazovou ikonou. About a instalační SVG beze změny.

## 1.6.2 (2026-12-12)

- Stejný barevný symbol stromu v levé liště, nabídce Nextcloudu a kartě O aplikaci. Instalační SVG, kredity a ostatní aplikace zůstávají beze změny.

## 1.6.1 (2026-12-12)

- Osobní barvy rodičovských, sourozeneckých, partnerských, společných a zpochybněných vazeb v nastavení zobrazení. Paleta se ukládá pro přihlášeného uživatele; platí také v legendě a barevném tisku. Výchozí barvy lze obnovit.

## 1.6.0 (2026-12-12)

- Stabilní pořadí osob a vztahů při načítání rodokmenu. Přímé sourozenecké spojnice jsou odlišeny oranžově v grafu, legendě i barevném tisku; rodičovské zůstávají modré. Uložené pozice ani genealogická data se nemění. Podněty: pagingred (#3, #7).

## 1.5.9 (2026-12-12)

- Dokumenty lze připojit přímo z počítače (do 48 MiB) nebo ze Souborů Nextcloudu. Originál se ukládá do soukromého úložiště rodokmenu a vazby zůstávají součástí úplné zálohy.

## 1.5.8 (2026-12-12)

- Opraveny typy serverových chybových odpovědí. Ověření rodičovské vazby nabízí přednastavené důvody, volitelnou poznámku a osobní znalost rodiny bez nutnosti přílohy či citace.

## 1.5.7 (2026-12-12)

- Ruční ověření rodičovské vazby s citací či přílohou deníku, potvrzením, odůvodněním a historií změn. Zachování importovaných tvrzení a úplné ZIP zálohy.

## 1.5.6 (2026-12-12)

- Import výzkumného deníku přijímá běžné soubory jako přílohy; původní import JSON je samostatný režim.

## 1.5.5 (2026-12-12)

- Výzkumný deník: přílohy libovolného typu do 48 MiB, volitelné přiřazení k úkolu, hledání nebo nálezu, editace popisu a úplná ZIP záloha.

## 1.5.4 (2026-12-12)

- Opraven popisek měřítka tisku ve všech jazycích, aby nedocházelo k nesprávnému rozpoznání formátovacích parametrů.
- Aktualizovány externí screenshoty App Storu a dokumentace, bez obrázků v balíčku.

## 1.5.3 (2026-12-04)

- Pomocná tisková karta se automaticky zavře po ukončení systémového dialogu tisku (i při zrušení); hlavní rodokmen a jeho náhled zůstávají otevřené. Vzhled tisku se nemění.

## 1.5.2 (2026-12-04)

- Tiskové sestavy přesunuty z horní lišty do levé nabídky nástrojů rodokmenu (⋯); dostupné i v mobilní nabídce.
- Klasický tisk zachovává vzhled karet, fotografie a avatary, značky ověření a označení generací a větví. Volitelný zjednodušený styl. Automatický ořez je ve výchozím stavu vypnutý.

## 1.5.1 (2026-12-04)

- Volitelný automatický ořez prázdného prostoru grafu, ruční okraje 0–40 mm a velikost 25–100 %; společný náhled i tisk, bez změny formátu papíru či dat.

## 1.5.0 (2026-12-04)

- Tiskové sestavy aktuálního klasického a kruhového rodokmenu: vektorový náhled, A4–A0, na výšku či šířku, barevně nebo černobíle.
- Tisk či uložení PDF přes prohlížeč; celý graf na jednom listu, upozornění na malé písmo. Bez odesílání dat na server a bez změn rodokmenu.
- První verze tisku klasického stromu používá jména a roky života bez fotografií; kruh zachovává aktuální generace, barvy a natočení.

## 1.4.12 (2026-12-03)

- Nastavení je rozdělené do přehledných responzivních skupin; stávající klíče a uložené hodnoty zůstávají.
- Vlastní administrátorská volba viditelnosti About této aplikace přes HC Shared App Core 0.20.9 nebo novější. Výchozí režim je plný.
- Stálé názvy runtime CSS/JS, invalidace cache prostředky Nextcloudu. Beze změny aplikačního databázového schématu.

## 1.4.11 (2026-11-29)
- Běžné přidávání rodičovského vztahu odmítne třetího rodiče i cyklus předků; zachovává existující vazby a neukládá duplicity.
- Výchozí osoba musí patřit do stejného rodokmenu. Při smazání výchozí osoby se odkaz vymaže.
- Doplňková kontrola přihlášení při ověřování přístupu k rodokmenu, sjednocení metadat a verzovaných zdrojů.
- Názvy exportů neobsahují zpětné lomítko.
- Při smazání osoby, vztahu nebo události se archivní badatelský záznam zachová a jeho neplatný odkaz se odpojí.
- Databázové schéma a funkce přidávání sourozenců zůstávají beze změny.

## 1.4.10 (2026-11-29)
- Přidávání sourozenců nabízí rodiče obou osob přímo v dialogu vztahu i v dialogu Přidat sourozence; lze vybrat také jinou existující osobu jako společného rodiče.
- Jeden rodič může zůstat neznámý a být doplněn později; jeden známý společný rodič sám o sobě neurčuje, zda jde o plnorodé nebo polorodé sourozence.
- Server ověřuje obě osoby, práva, počet rodičů a cykly; vazby se ukládají atomicky, bez přepisování rodičů nebo fiktivních osob.

## 1.4.9 (2026-11-29)
- V detailu osoby nové **Přidat sourozence** pro existující nebo novou osobu. Lze vybrat jednoho nebo dva známé společné rodiče.
- Bez přepsání existujících rodičů, bez duplicit a bez vytváření neznámých osob; zobrazení sourozenců v profilu.

## 1.4.8 (2026-11-29)

- Otočení kruhového rodokmenu podržením pravého tlačítka a kolečkem myši nebo otočením dvěma prsty; běžné kolečko dál přibližuje. Tlačítka ±15° a přesný úhel 0–360° potvrzený Enterem zůstávají.
- Osobní úhel pro každý rodokmen zůstává zachován při navigaci a návratu domů.

## 1.4.7 (2026-11-29)

- Volitelné vodorovné popisky osob nebo popisky podél oblouku kruhu; směr ve spodní polovině zachovává čitelnost.
- Domeček obnoví výchozí osobu, ale ponechá právě zvolený strom nebo kruh. Návrat přes ESC rovněž režim nemění.
- Nová volba se ukládá pro přihlášeného uživatele; data, práva a exporty se nemění.

## 1.4.6 (2026-11-29)

- Kruhový rodokmen: uživatel může zobrazit všechny výseče nebo pouze výseče s pojmenovanými předky.
- Barvy generací: původní vzhled, automatický pastelový přechod nebo vlastní gradient z první a poslední barvy.
- Volby se ukládají do osobních nastavení Nextcloudu; genealogická data, zálohy i oprávnění zůstávají beze změny.

## 1.4.5 (2026-11-28)

- Opraveno přetékání položek Dashboard widgetu za hranici karty: vlastní posouvání, správné zkracování titulů a dvouřádková metadata.
- Zachován přehled tří posledních osob a tří událostí; úplný text je dostupný při najetí myší a otevřením záznamu.
- Obnoveny cache názvy načítaných souborů; genealogická data, přístupová oprávnění a databázové schéma beze změny.

## 1.4.4 (2026-11-28)

- Sjednoceno přepínání strom/kruh do horní lišty; odstraněny duplicitní plovoucí ikony.
- Při procházení příbuzných a přechodu na kruh zůstává středem naposledy vybraná osoba.
- ESC zavírá profil do výchozího druhu navigace; domeček vrací na počáteční osobu a uložený režim.
- Zachovány opravy zabezpečení příloh, CSRF a databázového přehledu.

## 1.4.3 (2026-11-28)
- Běžné otevření kruhu začíná u nejmladší generace potomků kořene stromu, případně u uživatelsky zvolené výchozí osoby.
- Z profilu i detailu osoby lze přímo přejít do klasického stromu, kruhu, k předkům této osoby nebo do výzkumného deníku.
- Předchozí bezpečnostní opravy příloh a čtecích endpointů zůstávají zachovány.

## 1.4.2 (2026-11-28)
- Oprava přímého otevírání dokumentů a zdrojových importních souborů v Nextcloudu 35 (chyba CSRF). Kontrola přihlášení a přístupových práv ke konkrétnímu rodokmenu zůstává zachována.
- Zachováno zabezpečené AppData a schvalování neověřených historických cest vlastníkem; žádné automatické zpřístupnění jiných soukromých souborů.

## 1.4.1 (2026-11-27)
- Nové vydání 1.4.1 sjednocuje kruhovou navigaci a bezpečnostní opravy příloh, schvalování vlastníkem a opravu databázového dotazu přehledu.
- Názvy JS a CSS byly aktualizovány kvůli obnovení souborů v cache prohlížeče po instalaci. Databázové schéma ani formát záloh se nemění.
- Opraven počet osob v přehledu Nextcloudu 35: agregační funkce SQL se nyní sestavuje správně přes QueryBuilder, nikoliv jako název sloupce.
- Nastavení → Přílohy: vlastník rodokmenu výslovně schvaluje starší dokumenty; úplná ZIP záloha při potřebě schválení nabídne stejný postup. Původní soubory zůstávají nedotčeny.
- Bezpečnost: sdílení příloh vyžaduje ověřenou kopii pro konkrétní rodokmen; soubory se vybírají z Files přihlášeného editora. Staré odkazy je před sdílením, zálohou či předáním potřeba znovu uložit oprávněným uživatelem.
- Obnova úplné zálohy současně obnovuje ověřené kopie příloh bez změny formátu ZIP nebo schématu databáze.
- Navigační ouško strom/kruh → profil osoby; osobní nastavení úvodní obrazovky, strany ouška, rozsahu a výchozí osoby; mobilní ovládání.
- Kruhový vývod předků (2–6 generací), klikací osoby, pravý detail a osobní uložení nastavení.

## 1.3.2 (2026-11-21)
- Oprava nastavitelné šířky levého panelu, rozložení potvrzení převodu, ochrany deníku a převodu proti nechtěnému zavření. Statistiky zobrazují vlastníka, oprávnění a způsob sdílení.

## 1.3.1 (2026-11-21)
- Předání vlastnictví bez opisování názvu: výslovné potvrzení uživatele a oprávnění ověřené na serveru. Hesla se nezadávají.
- Nastavitelná šířka levého panelu tažením/klávesnicí, zapamatování v prohlížeči a zkracování dlouhých názvů výpustkou.

## 1.3.0 (2026-11-19)
- Bezpečné předání vlastnictví rodokmenu jinému aktivnímu uživateli, audit a nedestruktivní převod souborů do soukromého AppData.

## 1.2.2 (2026-11-18)
- Ukládání nových fotografií do soukromého AppData aplikace; starší fotografie u vlastníka zůstávají čitelné a při editaci se originál bezpečně zachová.
- Úplná záloha ZIP v2 obsahuje nové i původní fotografie, při obnově mapuje jejich cesty na nová ID bez změny formátu.
- Widget ukazuje úpravy libovolného oprávněného editora sdíleného rodokmenu, obnovuje údaje po návratu na stránku a po 20 sekundách.

## 1.2.1 (2026-11-18)
- Widget na nástěnce zobrazuje skutečné počty vlastních a sdílených rodokmenů, poslední změny osob a nově přidané události.
- Widget se automaticky obnovuje, odkazuje na příslušné osoby a nabízí otevření prvního uživatelem seřazeného rodokmenu.

## 1.2.0 – 2026-11-17
- Obě README: nahrazen původní obrázek třemi přímo zobrazenými screenshoty pomocí externích Markdown URL ze složky `screenshot/` na GitHubu; PNG se do balíčků nepřibalují.
- Metadata Nextcloud App Storu zachovávají všechny tři URL; verze a cache názvy JS/CSS sjednoceny na 1.2.0.
- Bez přidání PNG do archivů, změny schválené ikony, datových migrací či funkčních úprav.

## 1.1.10 (2026-11-17)
- Opraveno mizení portrétů po překreslení rodokmenu. Při chybějícím/zastaralém odkazu se použije fotografie evidovaná v galerii.
- Ochrana při současné editaci osoby, aby starší formulář nesmazal odkaz na hlavní místní portrét.
- Opraven fallback soukromého API pro obrázek osoby.

## 1.1.9 – 2026-11-17

- Ukládání vlastního pořadí rodokmenů na serveru pro každého uživatele; zámek/odemknutí přetahování a úchyty pro myš, dotyk i klávesnici.
- Úvodní rodokmen: osobní přepis volby správce, bezpečný přechod na první přístupný rodokmen, validace práv pro společný výchozí strom.
- Oddělená nastavení aplikace, beze změn genealogické databáze, formátů GEDCOM a úplné ZIP zálohy.

## 1.1.8 – 2026-11-17

- Soukromá galerie více fotografií u osoby: hlavní portrét, ořez, otočení, dodatečná úprava výřezu při zachování originálního snímku.
- Obrázky v soukromém Nextcloud Files vlastníka rodokmenu, tříděné podle stromu a stabilního ID osoby; autorizované URL funguje i u sdíleného stromu.
- Úplná nativní ZIP záloha v2 zahrnuje originály i výřezy a při obnově mapuje nové ID stromů a osob. Zachováno 13 tabulek a formatVersion 2.
- Ochrana fotografických dokumentů před úpravou přes obecné API dokumentů; externí odkazy na fotografie zůstávají kompatibilní.
- Kontrola nahrávaných JPEG/PNG/WebP (originál max. 12 MiB, čtvercový JPEG náhled max. 4 MiB), překlady ovládání a nové cache názvy.
- Beze změn GEDCOM 7/GEDZIP, schválené ikony a screenshotových URL.

## 1.1.7 – 2026-11-17

- Opraven import podle GitHub issue #1: explicitní návratové klíče v `ResearchImportService::validate()` místo neplatného `compact()`. Přidán spustitelný regresní test.
- App Store: jediný odkaz Domovská stránka, bez opakovaných dokumentačních odkazů. README nahoře jen jazyková volba Česky / English.

- Mobilní vylepšení z připravené vývojové větve: vysouvací panel rodokmenů a nástrojů, nastavitelné menu, gesta jedním/dvěma prsty, přístup čtenáře k deníku, úsporné rozložení na výšku i na šířku. Desktop beze změn.
- Zvýšení verze kvůli již vydané 1.1.6; sjednoceny názvy JS/CSS, XML, PHP a dokumentace.
- Ikona, screenshoty a odkazy pro Nextcloud App Store beze změny; obrázky nadále výhradně mimo distribuční archivy.

## 1.1.6 – 2026-11-11

- Mobilní zobrazení na výšku i na šířku používá dvě malá výsuvná ouška, úspornou nabídku všech nástrojů, nastavitelnou šířku postranního panelu a opravené dotykové ovládání osob a rodokmenu. Čtenáři mají přístup k deníku. PC rozložení zůstává beze změny.

- Screenshoty jsou nyní externě v kořenové složce `screenshot/` GitHubu a nejsou v běhové instalaci ani distribuovaných ZIPech. Metadata odkazují na veřejné screenshoty.
- Beze změn rodokmenu, deníku, importu nálezů a databázového schématu.

## 1.1.5 – 2026-11-10

- Nové názvy URL screenshotů (externí URL screenshotů) kvůli obnovení cache App Storu; obrazová data i schválené ikony jsou beze změny.
- Hlavní screenshot je také vlastním náhledem karty, bez malého loga.
- Bez změn ve slučovacím importu, datech a schématu.

## 1.1.4 – 2026-11-09

- Přidán nový náhledový a potvrzovaný import dílčích genealogických nálezů do stávajícího rodokmenu.
- Sloučení podle stabilních ID, bez mazání stávajících osob a bez přepisování konfliktních údajů.
- GEDZIP, výzkumný deník a archivní snímky ve společném ZIPu; důkazy s auditní historií.
- Při opakovaném importu deduplikace deníku a archivních souborů.

## 1.1.3 — 2026-11-09

- Karta App Storu a galerie nově používají skutečný schválený snímek rodokmenu bez náhrady logem, podle příkladu Nextcloud Talk.
- Doplněny bitově totožné kopie schválených snímků do `src/img/`, opraveny odkazy a přidáno samostatné online ověřování obrázků.
- Datový model, práva a migrace se nemění.

## 1.1.2 — 2026-11-08

- Opraveno propojení obrázků pro Nextcloud App Store: schválená grafika 512 × 512 je nyní náhled karty `small-thumbnail` prvního snímku, zatímco galerie začíná skutečným přehledem rodokmenu.
- Odstraněno používání malého 64 × 64 náhledu v metadatech; původní soubor i všechny schválené obrázky zůstávají beze změny.
- Beze změny funkcí, uložených rodokmenů, databáze a grafických originálů.

## 1.1.1 — 2026-11-08

- Opravné vydání po 1.1.0. Aktualizovaná metadata obrázků v Nextcloud App Storu musí být zveřejněna jako nová verze.
- V `info.xml` jsou přímé GitHub raw odkazy na schválenou grafiku `src/img/app-store.png` a její náhled `src/img/menu-preview.png`, společně se třemi původními snímky aplikace.
- Schválené ikony, obrázky, databázové schéma, genealogická data, formáty importu a exportu ani chování aplikace se nemění.
- Sjednoceny verze metadat, JS/CSS souborů, PHP odkazů, balíčků a veřejných instalačních příruček na 1.1.1.

## 1.1.0 — 2026-11-08
- Metadata pro Nextcloud App Store nově uvádějí také původní schválený `src/img/app-store.png` s náhledem `src/img/menu-preview.png`; původní tři screenshoty zůstávají zachovány. Odkazy jsou pevně svázané se skutečnými cestami na GitHubu.

- Sjednocena verze v metadatech, názvech JS/CSS souborů a odkazech v PHP.

## 1.0.0 — 2026-10-20

První veřejné vydání pro Nextcloud 35.

### Funkce
- Interaktivní genealogie, vztahy a události
- Badatelské záznamy, přílohy a import GEDCOM 7 / GEDZIP
- Sdílení s oprávněními

### Kompatibilita
- Nextcloud 35.
- Vyžaduje Hacesoft Shared App Core 0.18.8 nebo novější.

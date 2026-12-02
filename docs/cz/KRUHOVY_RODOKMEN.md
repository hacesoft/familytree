# Navigace rodokmenem a kruhový vývod předků

FamilyTree má dvě rovnocenné navigace: **klasický strom** (🌳) a **kruhový vývod předků** (◎). Přepínají se ikonami v horní liště (na dotykových zařízeních v nabídce nástrojů). Přepínání nemění uložené osoby ani vztahy.

## Jak vybrat osobu

1. Otevřete navigaci bočním **ouškem**.
2. Zvolte 🌳 nebo ◎ a klikněte či klepněte na osobu.
3. Navigace se skryje a zobrazí se **profil vybrané osoby** s fotografií, základními údaji a odkazy na příbuzné.
4. Kliknutím na ouško se z profilu vrátíte do navigace. Podrobný dialog otevřete tlačítkem **Otevřít podrobnosti osoby**.

V kruhovém pohledu je prostřední osoba **generace 0**. Vnější prstence představují postupně její rodiče, prarodiče a další předky. Vývod zobrazuje 2–6 generací. Ve výchozím zobrazení mají neznámí předci prázdné sektory. Při prvním otevření se jako střed použije výchozí osoba nebo automaticky určená nejmladší generace potomků. Při dalším procházení aplikace pamatuje naposledy zvolenou osobu, kterou ponechá uprostřed kruhu až do změny výběru nebo stisku domečku. V profilu lze také přímo přejít na **🌳 klasický strom** nebo do **📖 výzkumného deníku** s filtrem osoby. Ikona **domečku** v kruhu vás vrátí k výchozí osobě daného rodokmenu.

## Osobní nastavení

V **Nastavení → Vzhled → Navigace rodokmenu a zobrazení osoby** lze vybrat:

- výchozí navigaci (strom nebo kruh),
- úvodní obrazovku (navigace nebo profil osoby),
- stranu navigačního ouška (vlevo/vpravo),
- počet generací kruhu (2–6),
- výchozí osobu jednotlivého rodokmenu; bez výběru se použije nejnižší generace potomků vybrané větve, nikoli libovolné ID osoby.

Volby jsou osobní pro účet Nextcloud. Rychlé přepínání ikonami nemění nastavenou výchozí navigaci.

## Mobil a tablet

Navigace a profil se vzájemně nahrazují, takže malá obrazovka není trvale rozdělena do sloupců. Boční ouško je dostupné i dotykem. Samostatné ouško pro **seznam rodokmenů** a nabídka **nástrojů** fungují nadále stejně jako dříve. Strom i kruh lze posouvat a přibližovat gesty.

### Ovládání stromu, kruhu a profilu

Ikony **🌳 Strom** a **◎ Kruh** jsou společně v horní liště (na dotykových zařízeních v nabídce nástrojů). Po výběru osoby se otevře její profil. Z profilu lze přejít na klasický strom, kruhové předky vybrané osoby nebo její záznamy ve výzkumném deníku. Při procházení příbuzných zůstává poslední vybraná osoba středem kruhu. **ESC** z profilu vrátí do právě používaného stromu či kruhu bez změny vybrané osoby. **Domeček** vrátí na přednastavenou osobu (nebo automaticky zvolenou generaci 0), ale **nepřepíná** aktuální strom/kruh. Uložený výchozí režim se použije pouze při otevření aplikace.

### Výseče a barvy generací

V **Nastavení → Vzhled → Vzhled kruhového rodokmenu** si každý uživatel nastaví, zda chce vidět **všechny výseče** (včetně neznámých předků), nebo **jen výseče s vyplněnými jmény**. Prázdné pozice ve druhém režimu zůstávají nevybarvené a nepřekreslují pořadí ani úhly ostatních předků.

**Barvy generací** mají tři režimy: **Původní vzhled** (výchozí), **Pastelový barevný přechod** (přednastavené odstíny) a **Vlastní barevný přechod** (barvy pro generaci 0 a nejvzdálenější zvolenou generaci). Mezilehlé generace se vypočítají plynulou interpolací. Pro dobrou čitelnost doporučujeme volit pastelové odstíny; text se automaticky přizpůsobí kontrastu. Nastavení se ukládá pouze pro přihlášeného uživatele a nemění data rodokmenu.

### Orientace jmen

V **Nastavení → Vzhled → Vzhled kruhového rodokmenu → Směr popisků osob** lze vybrat **Vodorovně** (výchozí, původní zobrazení) nebo **Po oblouku**. Popisky sledují zakřivení prstence, ve spodní polovině zůstávají čitelné a v úzkých výsečích se zkracují. Úplné jméno je dostupné v detailu osoby a v popisku výseče. Osoba uprostřed zůstává zobrazena vodorovně. Volba je osobní a neovlivní údaje rodokmenu.

### Natočení kruhového rodokmenu

Na počítači podržte **pravé tlačítko myši** nad kruhem a otáčejte
**kolečkem**. Samotné kolečko bez pravého tlačítka dál slouží k přiblížení.
Na telefonu nebo tabletu lze kruh **otáčet dvěma prsty** (změnou úhlu
jejich spojnice). Současně zůstává funkční přiblížení roztažením dvou prstů.

V horním ovládání zůstávají šipky **↶** a **↷** pro otočení o 15°
a číselné pole **Úhel natočení** (0–360°). Ručně zadaný úhel se použije
stiskem **Enter**; hodnota **0** obnoví výchozí orientaci. Aktuální
úhel se průběžně zobrazuje v číselném poli.

Natočení se ukládá pro **každého přihlášeného uživatele a každý rodokmen zvlášť**.
Zůstane zachované při změně středové osoby, přechodu do profilu, přepnutí
na strom i po novém otevření aplikace. Domeček obnovuje výchozí osobu,
ale **nemění natočení** kruhu. Texty zůstávají čitelné i po otočení.

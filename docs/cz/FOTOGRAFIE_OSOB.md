# Fotografie osob

V dialogu **Upravit osobu** se zobrazuje **Fotografie osoby**. Pokud jde o novou osobu, nejprve ji uložte; fotografie lze připojit až k existující osobě.

1. Použijte **Vybrat fotografii (JPG, PNG, WebP)**. Původní snímek zůstává uložený bez úprav.
2. Čtvercový portrét posouvejte tažením, přibližte posuvníkem a otočte doleva/doprava o 90°. Výřez se ukládá zvlášť jako JPEG.
3. Zvolte **Použít jako hlavní portrét** a klikněte na **Uložit fotografii**. Portrét se zobrazí v kartě osoby, detailu i stromu.
4. Každá osoba může mít více fotografií. U každé lze **Nastavit jako hlavní**, **Oříznout / otočit** (znovu načítá nezměněný originál), **Originál** (otevřít) nebo **Odstranit**.

Nové fotografie jsou uložené v soukromém aplikačním úložišti **Nextcloud AppData**.  Starší fotografie uložené v Files vlastníka se nadále načítají; při další úpravě výřezu se originál zkopíruje do AppData a zůstane neporušený. Přístup stále ověřuje chráněné API aplikace podle oprávnění k rodokmenu. Nepotřebují veřejnou URL. Externí odkaz na fotografii zůstává dostupný jako starší volitelný způsob, ale externí obsah se nestahuje a není součástí úplné zálohy.

Fotografie jsou přiřazeny příslušné osobě a rodokmenu. Soubory ve spravovaném úložišti aplikace nepřesouvejte ručně; používejte nástroje FamilyTree.

**Úplná nativní ZIP záloha v2** zahrnuje **originály i výřezy** všech fotografií; jejich dostupnost a SHA-256 kontroluje validátor zálohy. Obnova zakládá nový rodokmen a přemapovává jejich cesty na ID obnoveného rodokmenu a osoby. Pro jistotu si pravidelně ověřujte, že zálohu lze otevřít a obnovit.

**GEDCOM 7 `.ged` neobsahuje binární obrázky** a GEDZIP výměnný export v této verzi nebyl rozšířen o nové fotografie galerie. Úplná přenosná záloha fotografií je tedy **pouze nativní ZIP v2**. Limity: 12 MiB na jednotlivý nahrávaný originál, 4 MiB na JPEG výřez, 48 MiB na soubor v záloze a 256 MiB souhrnně.

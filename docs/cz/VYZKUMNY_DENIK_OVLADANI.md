# Výzkumný deník a statistiky

- Jedním kliknutím na název rodokmenu v levém seznamu vyberete strom; dvojklikem myší otevřete jeho výzkumný deník na kartě Archiv P/F/Q.
- Klávesnicí vyberete strom klávesou Enter/mezerník; deník lze vždy otevřít i z nabídky `⋯` u stromu.
- V kartě **Statistiky** otevřete **Podrobné rozdělení podle typů a stavů**. Jednotlivé karty uvádějí počty a podíly uvnitř vlastní kategorie. Nejde o další záznamy přičítané k celkovému součtu.
- Technické kódy GEDCOM (například `birt`, `deat`, `marr`) se v přehledu zobrazují s českými názvy. Neznámé typy se zachovávají jako text, žádná data se nemění.

## Skupiny podle ID osoby (1.7.29)

Každá karta má rozbalitelné skupiny podle všech přiřazených osob. Skupina ID 10 / ID 20 / ID 40 obsahuje společné záznamy pouze jednou; výběr libovolného z těchto ID zobrazí i společnou skupinu. Karta **Nezařazeno** obsahuje záznamy bez jednoznačné vazby. U editovatelných záznamů tlačítko **Přiřadit osoby** otevře vícenásobný výběr s hledáním jménem a ID. **Obnovit původní přiřazení** odstraní pracovní výběr. Přiřazení nemění skutečné rodinné vztahy ani ověření návrhů. Pro uchování výběru použijte úplnou ZIP zálohu, nikoli výměnný JSON deníku.

## Detail přílohy a stahování skupin (1.7.30)

V titulku deníku i detailu přílohy lze zvolit **Rozšířit okno** nebo obnovit původní rozměr. V katalogu otevřete skupinu (např. Nezařazení) a zvolte **Stáhnout skupinu (ZIP)**. Počet u tlačítka označuje lokální soubory v právě zobrazené skupině; vzdálené odkazy se nestahují. Limit archivu je 256 MiB, souboru 48 MiB (importované snímky mají vlastní limit).

**Upravit** otevře náhled místního obrázku s přiblížením nebo PDF, pracovní název, popis a doplňující poznámky. Hledejte osoby podle jména nebo ID, kliknutím je přidejte a křížkem odeberte. Uložení zachová původní archivní metadata. **Odebrat přílohu** ji po potvrzení skryje z katalogu a seznamů osob, ale zachová původní soubor a důkaz. Pro návrat vyberte filtr **Stav přílohy → Odebrané přílohy**, otevřete detail a potvrďte obnovení. Schválení výzkumného exportu je po odebrání zrušeno; při obnovení či úpravě ho lze znovu výslovně potvrdit. Úplná ZIP záloha uchovává pracovní metadata i odebrané soubory.

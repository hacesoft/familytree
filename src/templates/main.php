<?php
/* 2026-12-03 / 1.4.12: Stálé názvy zdrojů a aktuální závislost Core. Maďarská notace: h = DOM prvek, o = objekt, s = řetězec, b = bool, a = pole, fn = funkce. */

// Historie změn: 2026-11-29 / 1.4.11 – aktualizace cache vydání.
// Historie změn: 2026-11-29 / 1.4.10 – nový klíč cache vydání.
// Historie změn: 2026-11-29 / 1.4.9 – aktualizace cache názvů při přidání sourozenců.

declare(strict_types=1);

use OCP\Util;

// Historie změn: 2026-11-29 / 1.4.8 – načítání nových JS/CSS assetů.
// Historie změn: 2026-11-29 / 1.4.7 – obnoveny cache názvy assetů.
// Historie změn: 2026-11-29 / 1.4.6 – nový cache název stylů.
// Historie změn: 2026-11-28 / 1.4.5 – obnovení cache názvu stylů.
// 2026-11-28 / 1.4.4 – aktualizace načítaných souborů.
// 2026-11-28 / 1.4.3 – aktualizace názvu assetu pro cache Nextcloudu.
// Historie změn: 2026-11-27 / 1.4.1 – nový cache název CSS FamilyTree.
// Historie změn: 2026-11-23 / 1.4.0 – aktualizace názvu CSS.
// Maďarská notace: $l a $_ jsou veřejné proměnné Nextcloud templatingu.
// Výjimka H05: $l a $_ jsou pevné proměnné poskytované šablonovým rozhraním Nextcloudu; nepřejmenovávat.
// Záměrně pouze nezávislý Guard a CSS aplikace. Core ani hlavní JS se zde nenačítají.
Util::addScript('hc_familytree', 'core-guard');
Util::addStyle('hc_familytree', 'style');
?>
<div
    id="hc_familytree"
    data-hc-shared-app-core-guard
    data-app-name="<?php p($l->t('FamilyTree')); ?>"
    data-app-version="<?php p($_['appVersion']); ?>"
    data-app-language="<?php p($l->getLanguageCode()); ?>"
    data-required-core-version="<?php p($_['requiredCoreVersion']); ?>"
    data-required-core-api-version="<?php p($_['requiredCoreApiVersion']); ?>"
    data-core-loading-delay-ms="600"
    data-core-stale-version-attempts="30"
    data-core-stale-version-retry-delay-ms="2000"
    data-core-status-url="<?php p($_['coreStatusUrl']); ?>"
    data-core-style-url="<?php p($_['coreStyleUrl']); ?>"
    data-core-script-url="<?php p($_['coreScriptUrl']); ?>"
    data-app-script-url="<?php p($_['appScriptUrl']); ?>"
    data-core-download-url="<?php p($_['coreDownloadUrl']); ?>"
></div>

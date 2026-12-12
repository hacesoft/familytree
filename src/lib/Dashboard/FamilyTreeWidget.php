<?php
/* 2026-12-12 / 1.6.4: Webové záhlaví používá barevný symbol; URL ikony pro klienty API zůstává zachována. */
/* 2026-12-03 / 1.4.12: Stálé názvy zdrojů a aktuální závislost Core. Maďarská notace: h = DOM prvek, o = objekt, s = řetězec, b = bool, a = pole, fn = funkce. */

// Historie změn: 2026-11-29 / 1.4.11 – aktualizace cache vydání.
// Historie změn: 2026-11-29 / 1.4.10 – nový klíč cache vydání.
// Historie změn: 2026-11-29 / 1.4.9 – aktualizace cache názvů při přidání sourozenců.
declare(strict_types=1);
/**
 * @file Registrace dashboardového widgetu FamilyTree pro Nextcloud 35.
 * Historie změn: 2026-11-29 / 1.4.8 – obnoveny cache názvy assetů.
 * Historie změn: 2026-11-29 / 1.4.7 – obnoveny cache názvy assetů.
 * Historie změn: 2026-11-29 / 1.4.6 – aktualizace cache názvů.
 * Historie změn: 2026-11-28 / 1.4.5 – nové soubory opraveného widgetu.
 * 2026-11-28 / 1.4.4 – aktualizace načítaných souborů.
 * 2026-11-28 / 1.4.3 – aktualizace assetů po úpravě navigace.
 * Historie změn: 2026-11-27 / 1.4.1 – nový cache název JS/CSS dashboardového widgetu.
 * Maďarská notace: s = string, n = int, b = bool, a = array, o = objekt/mixed.
 */
namespace OCA\HcFamilyTree\Dashboard;

use OCA\HcFamilyTree\AppInfo\Application;
use OCP\Dashboard\IIconWidget;
use OCP\Dashboard\IWidget;
use OCP\IL10N;
use OCP\IURLGenerator;
use OCP\Util;

final class FamilyTreeWidget implements IWidget, IIconWidget {
    /**
     * @brief Získá služby pro generování interních odkazů a překladů.
     * @param IURLGenerator $oUrl Generátor URL Nextcloudu.
     * @param IL10N $oL10n Překladové katalogy aplikace.
     * @return void
     */
    public function __construct(
        private IURLGenerator $oUrl,
        private IL10N $oL10n,
    ) {}

    /** @brief Vrátí registrovaný identifikátor widgetu. @return string */
    public function getId(): string { return Application::APP_ID; }

    /** @brief Vrátí lokalizovaný název widgetu. @return string */
    public function getTitle(): string { return $this->oL10n->t('FamilyTree'); }

    /** @brief Nastaví výchozí pozici widgetu v Dashboardu. @return int */
    public function getOrder(): int { return 20; }

    /** @brief Vrátí CSS třídu barevného symbolu stromu ve webovém widgetu. @return string */
    public function getIconClass(): string { return 'icon-hc-familytree'; }

    /**
     * @brief Poskytne přímo URL originální ikony také klientům Dashboard API.
     * @return string Absolutní URL schválené ikony img/app.svg.
     */
    public function getIconUrl(): string {
        return $this->oUrl->getAbsoluteURL(
            $this->oUrl->imagePath(Application::APP_ID, 'app.svg')
        );
    }

    /** @brief Vrátí odkaz na hlavní stránku aplikace. @return ?string */
    public function getUrl(): ?string {
        return $this->oUrl->linkToRoute('hc_familytree.page.index');
    }

    /**
     * @brief Načte potřebné soubory widgetu, ale ne hlavní JavaScript aplikace.
     * @return void
     */
    public function load(): void {
        Util::addStyle(Application::APP_ID, 'dashboard');
        Util::addScript(Application::APP_ID, 'dashboard');
    }
}

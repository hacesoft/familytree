<?php
/* 2026-12-03 / 1.4.12: Stálé názvy zdrojů a aktuální závislost Core. Maďarská notace: h = DOM prvek, o = objekt, s = řetězec, b = bool, a = pole, fn = funkce. */

// Historie změn: 2026-11-29 / 1.4.11 – aktualizace cache vydání.
// Historie změn: 2026-11-29 / 1.4.10 – nový klíč cache vydání.
// Historie změn: 2026-11-29 / 1.4.9 – aktualizace cache názvů při přidání sourozenců.
declare(strict_types=1);
/**
 * @file Kód aplikace FamilyTree pro Nextcloud.
 * Historie změn: 2026-11-29 / 1.4.8 – obnoveny cache názvy assetů.
 * Historie změn: 2026-11-29 / 1.4.7 – obnoveny cache názvy assetů.
 * Historie změn: 2026-11-29 / 1.4.6 – aktualizace cache názvů.
 * Historie změn: 2026-11-28 / 1.4.5 – nový cache název klientského skriptu.
 * 2026-11-28 / 1.4.4 – aktualizace načítaných souborů.
 * 2026-11-28 / 1.4.3 – aktualizace assetů po úpravě navigace.
 * Historie změn: 2026-11-27 / 1.4.1 – aktualizace URL hlavního skriptu po vydání oprav.
 * Historie změn: 2026-11-23 / 1.4.0 – aktualizace verzovaných zdrojů; funkční API beze změny.
 * Maďarská notace proměnných: s = string, n = int/float,
 * b = bool, a = array, o = objekt nebo hodnota mixed,
 * fn = funkce/callback, h = reference na element (převážně v JavaScriptu).
 * Prefixed identifiers are internal; wire-format keys, route names and public
 * Nextcloud API names are stable contractual identifiers.
 */
namespace OCA\HcFamilyTree\Controller;
use OCA\HcFamilyTree\AppInfo\Application;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\IRequest;
use OCP\App\IAppManager;
use OCP\IURLGenerator;
final class PageController extends Controller {
    /**
 * @brief Inicializuje instanci a propojí předané závislosti.
 * @param IRequest $oRequest Objekt HTTP požadavku.
 * @param IURLGenerator $oUrlGenerator Vstupní parametr „urlGenerator“ pro operaci __construct.
 * @param IAppManager $oAppManager Vstupní parametr „appManager“ pro operaci __construct.
 * @return void Konstruktor nevrací návratovou hodnotu.
 */
public function __construct(IRequest $oRequest, private IURLGenerator $oUrlGenerator, private IAppManager $oAppManager) { parent::__construct(Application::APP_ID, $oRequest); }
    /**
 * @brief Připraví úvodní stránku aplikace FamilyTree pro vykreslení v Nextcloudu.
 * @return TemplateResponse HTTP odpověď s vykreslenou šablonou stránky.
 */
    #[NoAdminRequired]
    #[NoCSRFRequired]
    public function index(): TemplateResponse {
        $aContract = json_decode((string)file_get_contents(__DIR__ . '/../../appinfo/hc_shared_app_core.json'), true, 512, JSON_THROW_ON_ERROR);
        return new TemplateResponse(Application::APP_ID, 'main', [
            'appVersion' => $this->oAppManager->getAppVersion(Application::APP_ID),
            'requiredCoreVersion' => (string)$aContract['requiredVersion'],
            'requiredCoreApiVersion' => (int)$aContract['requiredApiVersion'],
            'coreDownloadUrl' => (string)$aContract['downloadUrl'],
            'coreStatusUrl' => $this->oUrlGenerator->linkTo('', 'index.php/apps/hc_shared_app_core/api/v1/status'),
            'coreStyleUrl' => $this->oUrlGenerator->linkTo('hc_shared_app_core', 'css/workspace.css'),
            'coreScriptUrl' => $this->oUrlGenerator->linkTo('hc_shared_app_core', 'js/hc_shared_app_core.js'),
            'appScriptUrl' => $this->oUrlGenerator->linkTo(Application::APP_ID, 'js/app.js'),
        ]);
    }
}

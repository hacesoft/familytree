<?php
/* 2026-12-31 / 1.7.29 – předání přiřazení osob; n číslo. */
/* 2026-12-31 / 1.7.28 – správa příloh; a pole, n číslo. */
/* 2026-12-30 / 1.7.25 – stažení souborů a ZIP vlastníkem. n číslo. */
/* 2026-12-30 / 1.7.10 – obnova a stav tvrzení; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-29 / 1.7.3 – transakční přidání osoby a vazby; n číslo, o objekt. */
/* 2026-12-18 / 1.6.19 – uložení osobního klasického pohledu; n číslo, o objekt. */
declare(strict_types=1);
/* 2026-12-12 / 1.6.8 – rozšíření stávajícího API ověření; s text, n číslo, a pole, o objekt, b bool, h DOM, fn funkce. */
/* 2026-12-12 / 1.5.7 – ruční ověření rodičovské vazby; s text, n číslo, a pole, o objekt, b bool, h DOM, fn funkce. */
/**
 * 2026-12-12 / 1.5.5 – nahrávání a úprava příloh deníku.
 * @file Kód aplikace FamilyTree pro Nextcloud.
 * Maďarská notace proměnných: s = string, n = int/float,
 * b = bool, a = array, o = objekt nebo hodnota mixed,
 * fn = funkce/callback, h = reference na element (převážně v JavaScriptu).
 * Prefixed identifiers are internal; wire-format keys, route names and public
 * Nextcloud API names are stable contractual identifiers.
 * Historie změn: 2026-11-29 / 1.4.9 – zabezpečený endpoint pro sourozence.
 * Historie změn: 2026-11-28 / 1.4.2 – oprava přímého GET otevření dokumentu a původního importu bez CSRF odmítnutí; kontrola přihlášení a práv zachována.
 */
namespace OCA\HcFamilyTree\Controller;
use OCA\HcFamilyTree\AppInfo\Application;
use OCA\HcFamilyTree\Service\GenealogyService;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\AppFramework\Http\Response;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\IRequest;
/** Parametry $treeId, $id a $personId jsou názvy proměnných navázané na
 * Nextcloud route placeholders. Jde o veřejný kontrakt; povinná výjimka H05.
 */
final class GenealogyController extends Controller {
    /**
 * @brief Inicializuje API kontroler a předá mu službu genealogických dat.
 * @param IRequest $oRequest Objekt HTTP požadavku.
 * @param GenealogyService $oService Služba pro přístup ke genealogickým datům a ověřování oprávnění.
 * @return void Konstruktor nevrací návratovou hodnotu.
 */
public function __construct(IRequest $oRequest, private GenealogyService $oService) { parent::__construct(Application::APP_ID, $oRequest); }
    /**
 * @brief Vrátí statistiky jednoho přístupného rodokmenu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function treeStatistics(int $treeId): DataResponse { return $this->oService->treeStatistics($treeId); }
    /**
 * @brief Vrátí souhrnné statistiky rodokmenů vlastněných aktuálním uživatelem.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function ownedStatistics(): DataResponse { return $this->oService->ownedStatistics(); }
    /**
 * @brief Vrátí agregované údaje pro přehledový widget.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function dashboard(): DataResponse { return $this->oService->dashboard(); }
    /**
 * @brief Vrátí seznam rodokmenů, ke kterým má uživatel přístup.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function trees(): DataResponse { return $this->oService->trees(); }
    /** @brief Seznam neověřených historických příloh pouze vlastněných rodokmenů.
     * @return Response Soukromý přehled pro vlastníka.
     */
    #[NoAdminRequired] public function legacyAttachments(): Response { return $this->oService->legacyAttachments(); }
    /** @brief Výslovné potvrzení původního souboru vlastníkem rodokmenu.
     * @return Response Výsledek autorizovaného kopírování do AppData.
     */
    #[NoAdminRequired] public function approveLegacyAttachment(): Response { return $this->oService->approveLegacyAttachment(); }

    /** @brief Načte osobní pořadí a výchozí rodokmen. @return DataResponse Nastavení uživatele. */
    #[NoAdminRequired] public function treePreferences(): DataResponse { return $this->oService->treePreferences(); }
    /** @brief Uloží pořadí, zámek a osobní úvodní strom. @return DataResponse Aktualizované nastavení. */
    #[NoAdminRequired] public function updateTreePreferences(): DataResponse { return $this->oService->updateTreePreferences(); }
    /** @brief Uloží administrátorský výchozí rodokmen. @return DataResponse Aktualizované nastavení. */
    #[NoAdminRequired] public function updateAdminStartTree(): DataResponse { return $this->oService->updateAdminStartTree(); }

    /**
 * @brief Spustí odstranění rodokmenů vlastněných aktuálním uživatelem.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function deleteAllTrees(): DataResponse { return $this->oService->deleteAllTrees(); }
    /**
 * @brief Založí rodokmen podle dat aktuálního požadavku.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function createTree(): DataResponse { return $this->oService->createTree(); }
    /**
 * @brief Načte osoby, vazby a výzkumné údaje vybraného rodokmenu.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function tree(int $id): DataResponse { return $this->oService->tree($id); }

    //** -------------------------------------------------------------------
    /**
     * @brief Předá uložení osobních zámků a skrytých osob autorizované službě.
     * @param int $id ID rodokmenu z cesty API.
     * @return DataResponse Výsledek validace a uložení osobního pohledu.
     */
    #[NoAdminRequired]
    public function updateClassicView(int $id): DataResponse {
        return $this->oService->updateClassicView($id);
    }


    /**
 * @brief Upraví základní nastavení vybraného rodokmenu.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function updateTree(int $id): DataResponse { return $this->oService->updateTree($id); }
    /**
 * @brief Odstraní vybraný rodokmen po kontrole vlastnictví.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function deleteTree(int $id): DataResponse { return $this->oService->deleteTree($id); }
    /** @brief Bezpečně předá úplný rodokmen novému vlastníkovi v Nextcloudu.
     * @param int $id ID rodokmenu.
     * @return DataResponse Výsledek převodu.
     */
    #[NoAdminRequired] public function transferTree(int $id): DataResponse { return $this->oService->transferTree($id); }
    /**
     * @brief Stáhne vybrané přílohy rodokmenu po kontrole vlastnictví v objektové službě.
     * @param int $treeId ID rodokmenu z cesty.
     * @return Response Soubor, ZIP nebo chyba.
     */
    #[NoAdminRequired] public function downloadPersonFiles(int $treeId): Response {
        return $this->oService->downloadPersonFiles($treeId);
    }
    /** @brief Vrátí přístupnému uživateli přílohu záznamu rodokmenu.
     * @param int $id ID dokumentu.
     * @return Response Ověřená příloha.
     */
    #[NoAdminRequired] #[NoCSRFRequired] public function documentFile(int $id): Response { return $this->oService->documentFile($id); }
    /** @brief Vrátí původní GEDCOM/GEDZIP pouze oprávněnému uživateli stromu.
     * @param int $id ID rodokmenu.
     * @return Response Ověřený soubor.
     */
    #[NoAdminRequired] #[NoCSRFRequired] public function importSourceFile(int $id): Response { return $this->oService->importSourceFile($id); }
    /**
 * @brief Načte úkoly, hledání, důkazy a historii výzkumného deníku.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function journal(int $treeId): DataResponse { return $this->oService->journal($treeId); }
    /**
 * @brief Vrátí deník jako JSON bez změn databáze.
 * @param int $treeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] #[NoCSRFRequired] public function exportJournal(int $treeId): Response { return $this->oService->exportJournal($treeId); }
    /**
 * @brief Zkontroluje JSON deníku bez provedení zápisu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] public function importJournalPreview(int $treeId): Response { return $this->oService->importJournalPreview($treeId); }
    /**
 * @brief Potvrdí a provede import dříve prověřeného výzkumného deníku.
 * @param int $treeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] public function importJournalApply(int $treeId): Response { return $this->oService->importJournalApply($treeId); }
    /**
 * @brief Vytvoří úkol výzkumu v určeném rodokmenu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function createJournalTask(int $treeId): DataResponse { return $this->oService->createJournalTask($treeId); }
    /**
 * @brief Aktualizuje existující výzkumný úkol.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function updateJournalTask(int $id): DataResponse { return $this->oService->updateJournalTask($id); }
    /**
 * @brief Přidá záznam o provedeném hledání.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function addSearchLog(int $treeId): DataResponse { return $this->oService->addSearchLog($treeId); }
    /**
 * @brief Přidá nový badatelský důkaz.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function addEvidence(int $treeId): DataResponse { return $this->oService->addEvidence($treeId); }
    /**
 * @brief Uloží návrh změny genealogického údaje.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function addProposal(int $treeId): DataResponse { return $this->oService->addProposal($treeId); }
    /**
 * @brief Provede rozhodnutí o navržené změně.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function reviewProposal(int $id): DataResponse { return $this->oService->reviewProposal($id); }
    /** @brief Uloží stav vyřízení archivovaného tvrzení. @param int $id ID tvrzení. @return DataResponse Výsledek. */
    #[NoAdminRequired] public function reviewResearchClaim(int $id): DataResponse { return $this->oService->reviewResearchClaim($id); }
    /**
 * @brief Vytvoří kompenzační změnu při vrácení historické úpravy.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function revertHistory(int $id): DataResponse { return $this->oService->revertHistory($id); }
    /**
 * @brief Založí osobu ve vybraném rodokmenu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function createPerson(int $treeId): DataResponse { return $this->oService->createPerson($treeId); }
    /**
 * @brief Založí dítě a jeho rodinné vazby.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function createChild(int $treeId): DataResponse { return $this->oService->createChild($treeId); }
    /**
     * @brief Přidá existujícího nebo nového sourozence pouze přes ověřené společné rodiče.
     * @param int $treeId Identifikátor rodokmenu, k němuž má uživatel právo zápisu.
     * @return DataResponse Vytvořená osoba a navázané rodičovské vztahy.
     */
    /** @brief Vytvoří příbuzného a vazbu v jediné transakci. @param int $treeId ID rodokmenu. @return DataResponse Výsledek. */
    #[NoAdminRequired] public function createRelative(int $treeId): DataResponse { return $this->oService->createRelative($treeId); }
    #[NoAdminRequired] public function createSibling(int $treeId): DataResponse { return $this->oService->createSibling($treeId); }
    /**
 * @brief Nastaví rodiče osoby s ověřením oprávnění.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function setParents(int $id): DataResponse { return $this->oService->setParents($id); }
    /**
 * @brief Aktualizuje údaje osoby.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function updatePerson(int $id): DataResponse { return $this->oService->updatePerson($id); }
    /**
 * @brief Uloží novou polohu osoby v grafu.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function movePerson(int $id): DataResponse { return $this->oService->movePerson($id); }
    /**
 * @brief Přesune skupinu osob v grafu atomicky.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function movePeople(int $treeId): DataResponse { return $this->oService->movePeople($treeId); }
    /**
 * @brief Obnoví výchozí rozložení osob v rodokmenu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function resetLayout(int $treeId): DataResponse { return $this->oService->resetLayout($treeId); }
    /**
 * @brief Odstraní osobu za podmínek genealogické služby.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function deletePerson(int $id): DataResponse { return $this->oService->deletePerson($id); }
    /**
 * @brief Založí příbuzenský nebo partnerský vztah.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function createRelation(int $treeId): DataResponse { return $this->oService->createRelation($treeId); }
    /**
 * @brief Odstraní zvolený příbuzenský vztah.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    /** @brief Načte historii ověření rodičovské nebo partnerské vazby.
     * @param int $id ID vazby podle API. @return DataResponse Auditní záznamy.
     */
    #[NoAdminRequired] public function parentLinkHistory(int $id): DataResponse { return $this->oService->parentLinkHistory($id); }
    /** @brief Uloží ruční ověření konkrétní rodičovské nebo partnerské vazby.
     * @param int $id ID vazby podle API. @return DataResponse Stav uložení.
     */
    #[NoAdminRequired] public function verifyParentLink(int $id): DataResponse { return $this->oService->verifyParentLink($id); }
    #[NoAdminRequired] public function deleteRelation(int $id): DataResponse { return $this->oService->deleteRelation($id); }
    /**
 * @brief Přidá životní událost k osobě.
 * @param int $personId Identifikátor osoby.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function createEvent(int $personId): DataResponse { return $this->oService->createEvent($personId); }
    /**
 * @brief Odstraní životní událost.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function deleteEvent(int $id): DataResponse { return $this->oService->deleteEvent($id); }
    /**
 * @brief Připojí nový dokument k rodokmenu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    /** @brief Nahraje přílohu deníku z formuláře; zapisuje pouze při právu editace.
     * @param int $treeId ID rodokmenu. @return DataResponse Výsledek uložení.
     */
    #[NoAdminRequired] public function uploadJournalAttachment(int $treeId): DataResponse { return $this->oService->uploadJournalAttachment($treeId); }
    /** @brief Upraví popis a přiřazení přílohy; nemění její bajty.
     * @param int $id ID dokumentu. @return DataResponse Výsledek zápisu.
     */
    #[NoAdminRequired] public function editJournalAttachment(int $id): DataResponse { return $this->oService->editJournalAttachment($id); }
    #[NoAdminRequired] public function createTreeDocument(int $treeId): DataResponse { return $this->oService->createTreeDocument($treeId); }
    /**
 * @brief Upraví metadata a vazby existujícího dokumentu.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function updateDocument(int $id): DataResponse { return $this->oService->updateDocument($id); }
    /**
 * @brief Odstraní evidenci dokumentu podle oprávnění.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function deleteDocument(int $id): DataResponse { return $this->oService->deleteDocument($id); }
    /**
 * @brief Uloží oprávnění sdílení rodokmenu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function saveShare(int $treeId): DataResponse { return $this->oService->saveShare($treeId); }
    /**
 * @brief Zruší zvolené sdílení.
 * @param int $id Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
    #[NoAdminRequired] public function deleteShare(int $id): DataResponse { return $this->oService->deleteShare($id); }
    /**
 * @brief Zkontroluje import GEDCOM/GEDZIP určený pro nový strom.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] public function previewResearchNew(): Response { return $this->oService->previewResearchNew(); }
    /**
 * @brief Připraví náhled importu výzkumných dat do existujícího stromu.
 * @param int $treeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] public function previewResearch(int $treeId): Response { return $this->oService->previewResearch($treeId); }
    /**
 * @brief Provede potvrzený import GEDCOM/GEDZIP.
 * @param int $treeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] public function importResearch(int $treeId): Response { return $this->oService->importResearch($treeId); }
    /**
     * @brief Zobrazí bezpečný náhled nálezů pro existující rodokmen.
     * @param int $treeId Identifikátor stromu odpovídající Nextcloud route.
     * @return Response Návrh bez databázových změn.
     */
    #[NoAdminRequired] public function previewFindings(int $treeId): Response { return $this->oService->previewFindings($treeId); }
    /**
     * @brief Aplikuje uživatelem schválený import nálezů do existujícího stromu.
     * @param int $treeId Identifikátor stromu odpovídající Nextcloud route.
     * @return Response Výsledek atomického importu.
     */
    #[NoAdminRequired] public function applyFindings(int $treeId): Response { return $this->oService->applyFindings($treeId); }

    /**
 * @brief Vygeneruje úplnou nativní ZIP zálohu bez změny dat.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] #[NoCSRFRequired] public function exportNative(): Response { return $this->oService->exportNative(); }
    /**
 * @brief Předběžně ověří nativní ZIP zálohu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    /** @brief Uloží pracovní metadata souboru, oprávnění kontroluje služba. */
    /** @brief Předá kontrolované přiřazení osob služby deníku. */
    #[NoAdminRequired] public function setJournalPersons(int $treeId): DataResponse { return $this->oService->setJournalPersons($treeId); }
    #[NoAdminRequired] public function curateFile(int $treeId): DataResponse { return $this->oService->curateFile($treeId); }
    #[NoAdminRequired] public function previewNative(): Response { return $this->oService->previewNative(); }
    /**
 * @brief Obnoví zálohu jako nové kopie rodokmenů.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] public function importNative(): Response { return $this->oService->importNative(); }
    /**
 * @brief Vygeneruje GEDCOM 7 pro vybraný rodokmen.
 * @param int $treeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] #[NoCSRFRequired] public function exportGedcom(int $treeId): Response { return $this->oService->exportGedcom($treeId); }
    /**
 * @brief Vrátí médium výzkumu pouze oprávněnému uživateli.
 * @param int $id Identifikátor cílového záznamu.
 * @return Response HTTP odpověď předaná klientovi.
 */
    #[NoAdminRequired] #[NoCSRFRequired] public function researchMedia(int $id): Response { return $this->oService->researchMedia($id); }
}

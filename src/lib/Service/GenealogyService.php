<?php
/* 2027-01-01 / 1.7.37 – globální osobní volba pevných nástrojových panelů; a pole, b bool, n číslo, o objekt, s text. */
/* 2027-01-01 / 1.7.36 – jméno ZIPu podle stromu a shodný kořenový adresář; a pole, b bool, n číslo, o objekt, s text. */
/* 2027-01-01 / 1.7.35 – skutečný MIME, bezpečné přípony a historické soubory; a pole, b bool, n číslo, o objekt, s text. */
/* 2027-01-01 / 1.7.34 – privátní přílohy a čitelné názvy exportu; a pole, b bool, n číslo, o objekt, s text. */
/* 2027-01-01 / 1.7.33 – pěstounské vztahy a osobní předvolba sekcí; a pole, b bool, n číslo, o objekt, s text. */
/* 2027-01-01 / 1.7.31 – uložení rozšířených údajů; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-31 / 1.7.30 – řízené stažení skupin a pracovní metadata příloh; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-31 / 1.7.29 – ruční přiřazení deníku; a pole, n číslo, s text, o objekt. */
/* 2026-12-31 / 1.7.28 – osobní smuteční páska, soupis příloh a výzkumný export; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-30 / 1.7.27 – samostatné směrové kmotrovství v existující tabulce vztahů. a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-30 / 1.7.26 – samostatný název stažení jako náhrada HTTP Content-Disposition. s text. */
/* 2026-12-30 / 1.7.25 – autorizace a export příloh. a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-30 / 1.7.24 – osobní volba ID na kartách. b bool, a pole, s text. */
/* 2026-12-30 / 1.7.16 – samostatný boční režim a převod osobních předvoleb; b bool, s text. */
/* 2026-12-30 / 1.7.15 – osobní orientace a pořadí párů; a pole, s text. */
/* 2026-12-30 / 1.7.12 – rozlišení skrytých vazeb a bezpečná obnova zobrazení; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-30 / 1.7.11 – osobní směr klasického stromu; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-30 / 1.7.10 – bezpečná obnova vazeb a lokální posouzení tvrzení; a pole, b bool, n číslo, o objekt, s text. */
declare(strict_types=1);
/* 2026-12-29 / 1.7.8 – poznámky bydliště a údaje při sňatku; a pole, n číslo, s text, o objekt. */
/* 2026-12-29 / 1.7.7 – bydliště v kartě osoby a společná transakce; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-29 / 1.7.3 – transakční přidání příbuzného; a pole, n číslo, s text, o objekt, b bool. */
/* 2026-12-27 / 1.6.20 – osobní předvolba pro přidávání osob. b bool, a pole, s text, o objekt. */
/* 2026-12-18 / 1.6.19 – osobní pohled klasického stromu; a pole, b bool, n číslo, o objekt, s text. */
/* 2026-12-16 / 1.6.18 – osobní narovnání spojnic pro každý rodokmen; a pole, b bool, n číslo, s text. */
/* 2026-12-15 / 1.6.13 – osobní volba algoritmu; s text, n číslo, a pole, o objekt, b bool. */
/* 2026-12-13 / 1.6.11 – osobní volba tlačítek příručky; b bool. */
/* 2026-12-12 / 1.6.8 – samostatné ověření partnerství; s text, n číslo, a pole, o objekt, b bool, h DOM, fn funkce. */
/* 2026-12-12 / 1.6.7 – ověření svědka ve stejném rodokmenu; a pole, n číslo. */
/* 2026-12-12 / 1.6.6 – existující doklady jako důkaz; a pole, s text, n číslo, b bool, o objekt. */
/* 2026-12-12 / 1.6.5 – osobní styly a křížení; a pole, s text, o hodnota. */
/* 2026-12-12 / 1.6.1 – osobní barvy vazeb; a pole, s text, o objekt/hodnota. */
/* 2026-12-12 / 1.6.0 – stabilní pořadí osob a vztahů při načtení stromu; s text, a pole, b bool, o objekt/hodnota. */
/* 2026-12-12 / 1.5.9 – přímé nahrávání dokumentů; a pole, s text, n číslo, o objekt, b bool. */
/* 2026-12-12 / 1.5.8 – jednotné datové odpovědi včetně chyb; s text, n číslo, a pole, o objekt, b bool. */
/* 2026-12-12 / 1.5.7 – ruční ověření rodičovské vazby; s text, n číslo, a pole, o objekt, b bool, h DOM, fn funkce. */
/**
 * 2026-12-12 / 1.5.5 – bezpečné originály a vazby příloh deníku.
 * @file Kód aplikace FamilyTree pro Nextcloud.
 * Historie změn: 2026-11-29 / 1.4.11 – ochrana běžných rodičovských vazeb, výchozí osoby a odpojení odstraněných projekcí.
 * Historie změn: 2026-11-29 / 1.4.10 – obousměrné sdílení rodičů sourozenců, volitelný druhý rodič.
 * Historie změn: 2026-11-29 / 1.4.9 – atomické vytváření sourozenců přes ověřené společné rodiče.
 * Historie změn: 2026-11-29 / 1.4.9 – bezpečně validované a per rodokmen uložené natočení kruhu.
 * Historie změn: 2026-11-29 / 1.4.7 – validované osobní směrování popisků po oblouku.
 * Historie změn: 2026-11-29 / 1.4.6 – osobní volba obsazených výsečí a pastelových/generovaných barev.
 * Historie změn: 2026-11-27 / oprava SQL COUNT pro Nextcloud 35 (dashboard).
 * Historie změn: 2026-11-26 / bezpečnostní oprava soukromých příloh.
 * Historie změn: 2026-11-23 / 1.4.0 test R3 – osobní výchozí obrazovka navigace/profil.
 * Historie změn: 2026-11-23 / 1.4.0 test R2 – výchozí režim, poloha detailu a výchozí osoba zvlášť pro každý strom.
 * Historie změn: 2026-11-23 / 1.4.0 – osobní preference kruhového pohledu.
 * Maďarská notace proměnných: s = string, n = int/float,
 * b = bool, a = array, o = objekt nebo hodnota mixed,
 * fn = funkce/callback, h = reference na element (převážně v JavaScriptu).
 * Prefixed identifiers are internal; wire-format keys, route names and public
 * Nextcloud API names are stable contractual identifiers.
 */
namespace OCA\HcFamilyTree\Service;
use OCP\IConfig; use OCP\AppFramework\Http\DataResponse; use OCP\AppFramework\Http\JSONResponse; use OCP\AppFramework\Http\DataDisplayResponse; use OCP\AppFramework\Http\Response; use OCP\IDBConnection; use OCP\IGroupManager; use OCP\IL10N; use OCP\IRequest; use OCP\IUserManager; use OCP\IUserSession;
class GenealogyService {
 private string $sUid;
 /**
 * @brief Inicializuje instanci a propojí předané závislosti.
 * @param IRequest $oRequest Objekt HTTP požadavku.
 * @param IDBConnection $oDb Databázové připojení.
 * @param IUserSession $oUs Vstupní parametr „us“ pro operaci __construct.
 * @param IGroupManager $oGroups Správce uživatelských skupin Nextcloudu.
 * @param IUserManager $oUsers Správce uživatelských účtů Nextcloudu.
 * @param IL10N $oL10n Překladová služba Nextcloudu.
 * @param ResearchImportService $oResearch Vstupní parametr „research“ pro operaci __construct.
 * @param NativeArchiveService $oNative Vstupní parametr „native“ pro operaci __construct.
 * @param ResearchJournalService $oJournal Služba výzkumného deníku.
 * @param FamilyTreeStatisticsService $oStatistics Vstupní parametr „statistics“ pro operaci __construct.
 * @param ResearchJournalImportService $oJournalImport Import strukturovaného deníku.
 * @param FindingsMergeService $oFindingsMerge Nedestruktivní slučování nálezů.
 * @param PersonPhotoService $oPhotos Služba soukromé galerie fotografií osoby.
 * @return void Konstruktor nevrací návratovou hodnotu.
 */
public function __construct(private IRequest $oRequest,private IDBConnection $oDb,IUserSession $oUs,private IGroupManager $oGroups,private IUserManager $oUsers,private IConfig $oConfig,private IL10N $oL10n,private ResearchImportService $oResearch,private NativeArchiveService $oNative,private ResearchJournalService $oJournal,private FamilyTreeStatisticsService $oStatistics,private ResearchJournalImportService $oJournalImport,private FindingsMergeService $oFindingsMerge,private PersonPhotoService $oPhotos,private TreeMediaStorage $oTreeMedia,private PhotoBinaryStorage $oPhotoFiles){$this->sUid=$oUs->getUser()?->getUID()??'';}
 /**
 * @brief Načte řádky podle sloupcových podmínek; volitelně stabilně podle ID (pouze tabulky s ID).
 * @param string $sTable Název interní databázové tabulky.
 * @param array $aWhere Podmínky rovnosti pro výběr.
 * @param bool $bOrderById Řadit vzestupně podle primárního ID, výchozí stav false.
 * @return array Načtené řádky. Pouze čtení, žádné změny databáze.
 */
 private function rows(string $sTable,array $aWhere=[],bool $bOrderById=false):array {
  $oQ=$this->oDb->getQueryBuilder();
  $oQ->select('*')->from($sTable);
  foreach($aWhere as $sColumn=>$oValue)$oQ->andWhere($oQ->expr()->eq($sColumn,$oQ->createNamedParameter($oValue)));
  if($bOrderById)$oQ->orderBy('id','ASC');
  return $oQ->executeQuery()->fetchAllAssociative();
 }
 /**
 * @brief Vyhledá jeden záznam podle číselného ID a vrátí null, pokud neexistuje.
 * @param string $sTable Název databázové tabulky.
 * @param int $nId Identifikátor cílového záznamu.
 * @return ?array Strukturované výsledky operace; u volitelného návratu může být null.
 */
 private function row(string $sTable,int $nId):?array{$oR=$this->rows($sTable,['id'=>$nId]);return $oR[0]??null;}
 /**
 * @brief Ověří, zda má aktuální uživatel potřebné oprávnění ke stromu.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @param bool $bEdit Příznak, zda je pro operaci vyžadováno oprávnění zápisu.
 * @return bool True při splnění podmínky, jinak false.
 */
 private function can(int $nTreeId,bool $bEdit=false):bool{if($this->sUid==='')return false;$oTree=$this->row('hc_familytree_trees',$nTreeId);if(!$oTree)return false;if($oTree['owner_uid']===$this->sUid)return true;$sUser=$this->oUsers->get($this->sUid);foreach($this->rows('hc_familytree_shares',['tree_id'=>$nTreeId]) as $oS){$bMatch=$oS['share_type']==='user'&&$oS['share_with']===$this->sUid;if($oS['share_type']==='group'&&$sUser){$oG=$this->oGroups->get($oS['share_with']);$bMatch=$oG?->inGroup($sUser)??false;}if($bMatch&&(!$bEdit||$oS['permission']==='edit'))return true;}return false;}
 /**
 * @brief Vloží záznam s trvalým ID a do append-only historie zaznamená vytvoření.
 * @param string $sTable Název databázové tabulky.
 * @param array $aData Zpracovávaná data.
 * @return int Vypočtená číselná hodnota nebo identifikátor dle významu operace.
 */
 private function insert(string $sTable,array $aData):int{
  if($sTable!=='hc_familytree_history' && !isset($aData['stable_id']))$aData['stable_id']=ResearchJournalService::uid();
  $oQ=$this->oDb->getQueryBuilder();$oQ->insert($sTable);foreach($aData as $nK=>$oV)$oQ->setValue($nK,$oQ->createNamedParameter($oV));$oQ->executeStatement();
  $nId=(int)$this->oDb->lastInsertId($sTable);
  $oRow=$this->row($sTable,$nId);
  if($oRow && isset($oRow['tree_id']) && $sTable!=='hc_familytree_history')$this->oJournal->audit((int)$oRow['tree_id'],$sTable,(string)$oRow['stable_id'],'create',$this->sUid,null,$oRow);
  if($oRow && $sTable==='hc_familytree_trees')$this->oJournal->audit($nId,$sTable,(string)$oRow['stable_id'],'create',$this->sUid,null,$oRow);
  return $nId;
 }
 /**
 * @brief Aktualizuje záznam a při skutečné změně přidá auditní záznam předchozího i nového stavu.
 * @param string $sTable Název databázové tabulky.
 * @param int $nId Identifikátor cílového záznamu.
 * @param array $aData Zpracovávaná data.
 * @return void Bez návratové hodnoty; případné změny jsou popsány účelem metody.
 */
 private function update(string $sTable,int $nId,array $aData):void{
  $oBefore=$this->row($sTable,$nId);
  $oQ=$this->oDb->getQueryBuilder();$oQ->update($sTable);foreach($aData as $nK=>$oV)$oQ->set($nK,$oQ->createNamedParameter($oV));$oQ->where($oQ->expr()->eq('id',$oQ->createNamedParameter($nId)));$oQ->executeStatement();
  $oAfter=$this->row($sTable,$nId);
  if($oBefore&&$oAfter&&$oBefore!=$oAfter)$this->oJournal->audit((int)($oAfter['tree_id']??$nId),$sTable,(string)($oBefore['stable_id']??''),'update',$this->sUid,$oBefore,$oAfter,(string)$this->oRequest->getParam('change_reason',''));
 }
 /**
 * @brief Odstraní určený záznam a uloží auditní událost mazání.
 * @param string $sTable Název databázové tabulky.
 * @param int $nId Identifikátor cílového záznamu.
 * @return void Bez návratové hodnoty; případné změny jsou popsány účelem metody.
 */
 private function delete(string $sTable,int $nId):void{
  $oBefore=$this->row($sTable,$nId);
  if($oBefore && $sTable==='hc_familytree_relations'){
   // Uložit identitu konců a skutečně připojených dokladů ještě před odpojením.
   $aDocuments=[];
   foreach($this->rows('hc_familytree_doc_links',['tree_id'=>(int)$oBefore['tree_id'],'link_type'=>'relation','target_id'=>$nId]) as $aLink){
    $aDocument=$this->row('hc_familytree_documents',(int)$aLink['document_id']);
    if($aDocument && (int)$aDocument['tree_id']===(int)$oBefore['tree_id'])
     $aDocuments[]=(string)$aDocument['stable_id'];
   }
   $oBefore['_restore']=[
    'person1_uid'=>(string)($this->row('hc_familytree_people',(int)$oBefore['person1_id'])['stable_id']??''),
    'person2_uid'=>(string)($this->row('hc_familytree_people',(int)$oBefore['person2_id'])['stable_id']??''),
    'documents'=>$aDocuments,
   ];
   $this->deleteLinksFor('relation',$nId);
  }
  $oQ=$this->oDb->getQueryBuilder();$oQ->delete($sTable)->where($oQ->expr()->eq('id',$oQ->createNamedParameter($nId)))->executeStatement();
  if($oBefore && $sTable!=='hc_familytree_history')$this->oJournal->audit((int)($oBefore['tree_id']??$nId),$sTable,(string)($oBefore['stable_id']??''),'delete',$this->sUid,$oBefore,null,(string)$this->oRequest->getParam('change_reason',''));
  // CZ: Při odstranění promítnutého záznamu zachovat původní badatelská data,
  // ale odstranit neplatný SQL odkaz. Tím zůstává archiv obnovitelný.
  $sKind=['hc_familytree_people'=>'persons','hc_familytree_relations'=>'relationships','hc_familytree_events'=>'events'][$sTable]??null;
  if($oBefore&&$sKind!==null){
   foreach($this->rows('hc_familytree_research',['tree_id'=>(int)$oBefore['tree_id'],'native_id'=>$nId]) as $aResearch)
    if($aResearch['entity_type']===$sKind||($sKind==='relationships'&&in_array($aResearch['entity_type'],['parent_verification','partner_verification','relationship_display'],true)))
     $this->update('hc_familytree_research',(int)$aResearch['id'],['native_id'=>null]);
  }
 }
 /**
 * @brief Načte parametry aktuálního HTTP požadavku.
 * @return array Strukturované výsledky operace; u volitelného návratu může být null.
 */
 private function body():array{return $this->oRequest->getParams();}
 /**
 * @brief Vrátí odpověď se zamítnutím přístupu bez zpřístupnění cizích dat.
 * @return DataResponse HTTP odpověď s výsledkem ve formátu JSON.
 */
 private function deny():DataResponse{return new DataResponse(['error'=>$this->oL10n->t('Access denied.')],403);}
  /**
 * @brief Spočítá statistiky osob, vazeb a záznamů pro vybraný rodokmen.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return DataResponse HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function treeStatistics(int $nTreeId):DataResponse{
   if(!$this->can($nTreeId))return $this->deny();
   $oTree=$this->row('hc_familytree_trees',$nTreeId);
   return new DataResponse($this->oStatistics->report([$nTreeId],'tree',(string)$oTree['name']));
  }
  /**
 * @brief Připraví agregované statistiky rodokmenů vlastněných přihlášeným uživatelem.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function ownedStatistics():DataResponse{
   if($this->sUid==='')return $this->deny();
   $aIds=array_map(static /**
 * @brief Zpracuje anonymní callback při importu, kontrole nebo převodu dat FamilyTree; vstupní data nepřepisuje bez volající operace.
 * @param mixed $oTree Vstupní hodnota $oTree použitá v callbacku.
 * @return mixed Výsledek callbacku pro volající operaci.
 */
fn($oTree)=>(int)$oTree['id'],$this->rows('hc_familytree_trees',['owner_uid'=>$this->sUid]));
   return new DataResponse($this->oStatistics->report($aIds,'owned','All my family trees'));
  }
  /**
 * @brief Vrátí souhrnná data pro přehledový widget FamilyTree.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function dashboard(): DataResponse {
   if ($this->sUid === '') return $this->deny();

   // CZ: Widget musí pracovat se stejnými právy jako seznam rodokmenů:
   // vlastní i sdílené stromy, nikoli pouze owner_uid aktuálního uživatele.
   $aTrees = [];
   foreach ($this->rows('hc_familytree_trees') as $aTree) {
    $nTreeId = (int)$aTree['id'];
    if ($this->can($nTreeId)) $aTrees[$nTreeId] = $aTree;
   }
   if ($aTrees === []) {
    return new DataResponse(['trees'=>0,'people'=>0,'favorite'=>null,
     'recent'=>[],'recentEvents'=>[]],200,['Cache-Control'=>'private, no-store']);
   }
   $aAllowed = array_keys($aTrees);
   $nPeople = $this->dashboardCountPeople($aAllowed);

   // CZ: Horní položka uloženého seznamu je oblíbený rodokmen pro widget.
   // Pokud pořadí ještě není nastavené, použij osobní/admin úvodní strom.
   $aPrefs = $this->treePreferences()->getData();
   $aOrder = (array)($aPrefs['treeOrder'] ?? []);
   $nFavorite = 0;
   foreach ($aOrder as $nId) {
    if (isset($aTrees[(int)$nId])) { $nFavorite = (int)$nId; break; }
   }
   if (!$nFavorite && isset($aTrees[(int)($aPrefs['startTreeId'] ?? 0)])) {
    $nFavorite = (int)$aPrefs['startTreeId'];
   }
   if (!$nFavorite) {
    // Starý výchozí způsob třídění: podle naposledy změněného stromu.
    uasort($aTrees, static fn(array $a, array $b): int =>
     ((int)$b['updated_at'] <=> (int)$a['updated_at']) ?: ((int)$b['id'] <=> (int)$a['id']));
    $nFavorite = (int)array_key_first($aTrees);
   }

   $aRecentPeople = []; $aRecentEvents = [];
   $aSeenPeople = []; $aSeenEvents = [];
   $oQuery = $this->oDb->getQueryBuilder();
   $aTreeParams = array_map(fn(int $nId) => $oQuery->createNamedParameter($nId), $aAllowed);
   $oQuery->select('id','tree_id','entity_type','entity_uid','actor_uid','action',
     'before_json','after_json','created_at')
    ->from('hc_familytree_history')
    ->where($oQuery->expr()->in('tree_id', $aTreeParams))
    ->andWhere($oQuery->expr()->in('entity_type', [
     $oQuery->createNamedParameter('hc_familytree_people'),
     $oQuery->createNamedParameter('hc_familytree_events'),
     $oQuery->createNamedParameter('hc_familytree_documents')]))
    ->andWhere($oQuery->expr()->in('action', [
     $oQuery->createNamedParameter('create'),$oQuery->createNamedParameter('update')]))
    ->orderBy('created_at','DESC')->addOrderBy('id','DESC')->setMaxResults(1200);

   foreach ($oQuery->executeQuery()->fetchAllAssociative() as $aAudit) {
    if (count($aRecentPeople) >= 3 && count($aRecentEvents) >= 3) break;
    $nTreeId = (int)$aAudit['tree_id'];
    $aAfter = json_decode((string)($aAudit['after_json'] ?? ''), true);
    if (!is_array($aAfter) || empty($aAfter['id'])) continue;
    $nId = (int)$aAfter['id'];
    $nTime = (int)$aAudit['created_at'];
    // CZ: Připojení nebo úprava fotografie je také změna osoby. Audit dokumentu
    // se smí promítnout do přehledu jen při ověřené vazbě na aktuální fotografii.
    $bPhotoChange = $aAudit['entity_type'] === 'hc_familytree_documents'
     && ($aAfter['document_type'] ?? '') === 'person_photo';
    if ($bPhotoChange) {
     $aDoc = $this->row('hc_familytree_documents', $nId);
     if (!$aDoc || (int)$aDoc['tree_id'] !== $nTreeId
      || (string)$aDoc['stable_id'] !== (string)$aAudit['entity_uid']
      || (string)$aDoc['document_type'] !== 'person_photo'
      || (int)$aDoc['person_id'] <= 0) continue;
     $nId = (int)$aDoc['person_id'];
    }
    if (($aAudit['entity_type'] === 'hc_familytree_people' || $bPhotoChange)
     && count($aRecentPeople) < 3) {
     if (isset($aSeenPeople[$nId])) continue;
     // Pouhé přemístění karty není úpravou genealogických údajů osoby.
     if (!$bPhotoChange && $aAudit['action'] === 'update') {
      $aBefore = json_decode((string)($aAudit['before_json'] ?? ''),true);
      if (is_array($aBefore)) {
       foreach (['updated_at','layout_x','layout_y'] as $sIgnore) {
        unset($aBefore[$sIgnore], $aAfter[$sIgnore]);
       }
       if ($aBefore == $aAfter) continue;
      }
     }
     $aPerson = $this->row('hc_familytree_people', $nId);
     if (!$aPerson || (int)$aPerson['tree_id'] !== $nTreeId ||
      (!$bPhotoChange && (string)$aPerson['stable_id'] !== (string)$aAudit['entity_uid'])) continue;
     $aSeenPeople[$nId] = true;
     $aRecentPeople[] = [
      'kind'=>'person','id'=>$nId,'treeId'=>$nTreeId,
      'treeName'=>(string)$aTrees[$nTreeId]['name'],
      'name'=>trim((string)$aPerson['given_name'].' '.(string)$aPerson['surname']),
      'timestamp'=>$nTime,
      // CZ: Audit zaznamenává autora změny, nezávisle na vlastníkovi rodokmenu.
      'actor'=>(string)($aAudit['actor_uid'] ?? ''),
     ];
    } elseif ($aAudit['entity_type'] === 'hc_familytree_events' &&
     $aAudit['action'] === 'create' && count($aRecentEvents) < 3) {
     if (isset($aSeenEvents[$nId])) continue;
     $aEvent = $this->row('hc_familytree_events',$nId);
     if (!$aEvent || (int)$aEvent['tree_id'] !== $nTreeId ||
      (string)$aEvent['stable_id'] !== (string)$aAudit['entity_uid']) continue;
     $aPerson = $this->row('hc_familytree_people', (int)$aEvent['person_id']);
     if (!$aPerson || (int)$aPerson['tree_id'] !== $nTreeId) continue;
     $aSeenEvents[$nId] = true;
     $aRecentEvents[] = [
      'kind'=>'event','id'=>$nId,'treeId'=>$nTreeId,
      'personId'=>(int)$aPerson['id'],
      'treeName'=>(string)$aTrees[$nTreeId]['name'],
      'personName'=>trim((string)$aPerson['given_name'].' '.(string)$aPerson['surname']),
      'title'=>(string)$aEvent['title'],
      'eventDate'=>(string)$aEvent['event_date'],
      'timestamp'=>$nTime,
      'actor'=>(string)($aAudit['actor_uid'] ?? ''),
     ];
    }
   }
   // Starší databáze nemusí mít historii všech osob: doplň z aktuálních záznamů.
   if (count($aRecentPeople) < 3) {
    $oQuery = $this->oDb->getQueryBuilder();
    $aTreeParams = array_map(fn(int $nId) => $oQuery->createNamedParameter($nId), $aAllowed);
    $oQuery->select('id','tree_id','given_name','surname','updated_at')
     ->from('hc_familytree_people')
     ->where($oQuery->expr()->in('tree_id',$aTreeParams))
     ->orderBy('updated_at','DESC')->addOrderBy('id','DESC')->setMaxResults(12);
    foreach ($oQuery->executeQuery()->fetchAllAssociative() as $aPerson) {
     if (count($aRecentPeople) >= 3) break;
     $nId = (int)$aPerson['id'];
     if (isset($aSeenPeople[$nId])) continue;
     $nTreeId = (int)$aPerson['tree_id'];
     $aRecentPeople[] = ['kind'=>'person','id'=>$nId,'treeId'=>$nTreeId,
      'treeName'=>(string)$aTrees[$nTreeId]['name'],
      'name'=>trim((string)$aPerson['given_name'].' '.(string)$aPerson['surname']),
      'timestamp'=>(int)$aPerson['updated_at'], 'actor'=>''];
    }
   }
   // Historické záznamy bez auditu jsou pouze doplněk, nikdy nesmějí
   // předběhnout ověřenou změnu (například po pouhém přesunu karty).
   return new DataResponse([
    'trees'=>count($aTrees), 'people'=>$nPeople,
    'favorite'=>['id'=>$nFavorite,'name'=>(string)$aTrees[$nFavorite]['name']],
    'recent'=>$aRecentPeople,'recentEvents'=>$aRecentEvents,
   ],200,['Cache-Control'=>'private, no-store']);
  }

  /**
   * @brief Spočítá osoby v povolených rodokmenech bez čtení celých řádků.
   * @param array $aTreeIds Číselná ID rodokmenů přístupných uživateli.
   * @return int Aktuální počet osob.
   */
  private function dashboardCountPeople(array $aTreeIds): int {
   if ($aTreeIds === []) return 0;
   $oQuery = $this->oDb->getQueryBuilder();
   $aParams = array_map(fn(int $nId) => $oQuery->createNamedParameter($nId),$aTreeIds);
   // CZ: Nextcloud QueryBuilder musi COUNT(*) predat jako SQL funkci;
   // prosty retezec by byl chybne ocitovan jako nazev sloupce.
   $oQuery->selectAlias($oQuery->func()->count('*'), 'total')
    ->from('hc_familytree_people')
    ->where($oQuery->expr()->in('tree_id',$aParams));
   return (int)$oQuery->executeQuery()->fetchOne();
  }
  /**
 * @brief Vrátí rodokmeny přístupné aktuálnímu uživateli podle oprávnění.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  /**
   * @brief Popíše efektivní oprávnění přihlášeného uživatele a skutečného vlastníka stromu.
   * Vrací jen sdílení, které opravňuje právě tohoto uživatele, ne kompletní ACL.
   * @param array $aTree Strom po kontrole přístupových práv.
   * @return array Role, vlastník a zdroje oprávnění uživatele.
   */
  private function treeAccessInfo(array $aTree):array {
   $nTreeId=(int)$aTree['id'];
   $sOwnerUid=(string)$aTree['owner_uid'];
   $oOwner=$this->oUsers->get($sOwnerUid);
   $bOwner=$sOwnerUid===$this->sUid;
   $aVia=[];$bEdit=$bOwner;
   if(!$bOwner) {
    $oUser=$this->oUsers->get($this->sUid);
    foreach($this->rows('hc_familytree_shares',['tree_id'=>$nTreeId]) as $aShare) {
     $sType=(string)$aShare['share_type'];
     $sName=(string)$aShare['share_with'];
     $bMatch=$sType==='user' && $sName===$this->sUid;
     if($sType==='group' && $oUser) {
      $oGroup=$this->oGroups->get($sName);
      $bMatch=$oGroup?->inGroup($oUser)??false;
     }
     if(!$bMatch)continue;
     $sPermission=($aShare['permission']??'view')==='edit'?'edit':'view';
     if($sPermission==='edit')$bEdit=true;
     $aVia[]=['type'=>$sType,'name'=>$sType==='user'?$this->sUid:$sName,'permission'=>$sPermission];
    }
   }
   return [
    'role'=>$bOwner?'owner':($bEdit?'editor':'viewer'),
    'ownerUid'=>$sOwnerUid,
    'ownerDisplayName'=>$oOwner?->getDisplayName()??$sOwnerUid,
    'sharedVia'=>$aVia,
   ];
  }

  public function trees():DataResponse{$bVisible=[];foreach($this->rows('hc_familytree_trees') as $oTree){$nTreeId=(int)$oTree['id'];if(!$this->can($nTreeId))continue;$oTree['access']=$this->treeAccessInfo($oTree);$oTree['canEdit']=$this->can($nTreeId,true);$oTree['isOwner']=$oTree['owner_uid']===$this->sUid;$oTree['people_count']=count($this->rows('hc_familytree_people',['tree_id'=>$nTreeId]));$bVisible[]=$oTree;}usort($bVisible,/**
 * @brief Zpracuje anonymní callback při importu, kontrole nebo převodu dat FamilyTree; vstupní data nepřepisuje bez volající operace.
 * @param mixed $nA Vstupní hodnota $nA použitá v callbacku.
 * @param mixed $aB Vstupní hodnota $aB použitá v callbacku.
 * @return mixed Výsledek callbacku pro volající operaci.
 */
fn($nA,$aB)=>(int)$aB['updated_at']<=>(int)$nA['updated_at']);return new DataResponse($bVisible);}
  /**
   * @brief Vrátí ID rodokmenů dostupných aktuálnímu uživateli.
   * @return array Pole číselných identifikátorů; neobsahuje nepřístupné stromy.
   */
  private function visibleTreeIds():array {
   $aIds=[];
   foreach($this->rows('hc_familytree_trees') as $oTree){
    $nTree=(int)$oTree['id'];
    if($this->can($nTree))$aIds[]=$nTree;
   }
   return $aIds;
  }

  /**
   * Vrátí ověřenou paletu vazeb aktuálního uživatele; poškozené hodnoty nahradí výchozími.
   * @return array<string,string> Pět barev ve formátu #rrggbb. Pouze čtení konfigurace.
   */
  private function relationshipColors(): array {
   $aDefaults=self::RELATIONSHIP_COLORS;
   $oSaved=json_decode($this->oConfig->getUserValue($this->sUid,'hc_familytree','relationship_colors','{}'),true);
   if(!is_array($oSaved))return $aDefaults;
   foreach($aDefaults as $sKind=>$sDefault){
    $oColor=$oSaved[$sKind]??null;
    if(is_string($oColor)&&preg_match('/^#[a-fA-F0-9]{6}$/D',$oColor))$aDefaults[$sKind]=strtolower($oColor);
   }
   return $aDefaults;
  }

  private const VERIFICATION_COLORS=['official'=>'#207247','testimony'=>'#2563b8','other'=>'#646b75'];
  /** Vrátí osobní barvy ověření. @return array<string,string> Bezpečné barvy. */
  private function verificationColors():array {
   $aResult=self::VERIFICATION_COLORS;
   $oSaved=json_decode($this->oConfig->getUserValue($this->sUid,'hc_familytree','verification_colors','{}'),true);
   if(is_array($oSaved))foreach($aResult as $sKind=>$sDefault){
    $oColor=$oSaved[$sKind]??null;
    if(is_string($oColor)&&preg_match('/^#[a-fA-F0-9]{6}$/D',$oColor))$aResult[$sKind]=strtolower($oColor);
   }
   return $aResult;
  }
  private const RELATIONSHIP_MONO=['parent'=>'solid','branch'=>'solid','siblings'=>'dash','partner'=>'dashdot','challenged'=>'dot'];
  private const RELATIONSHIP_STYLES=['solid','dash','dot','dashdot','dashdotdot'];
  private const RELATIONSHIP_CROSSINGS=['classic','gap','arc','dot'];
  private const LAYOUT_MODES=['classic','couples'];

  /** Vrátí osobní styly čar pro tisk; neplatná data nahradí výchozími. @return array<string,string> Styly. */
  private function relationshipMono(): array {
   $aResult=self::RELATIONSHIP_MONO;
   $oSaved=json_decode($this->oConfig->getUserValue($this->sUid,'hc_familytree','relationship_mono','{}'),true);
   if(is_array($oSaved))foreach($aResult as $sKind=>$sDefault){
    if(in_array($oSaved[$sKind]??null,self::RELATIONSHIP_STYLES,true))$aResult[$sKind]=$oSaved[$sKind];
   }
   return $aResult;
  }

  /** Vrátí bezpečný režim křížení aktuálního účtu. @return string Režim. */
  private function relationshipCrossing(): string {
   $sMode=$this->oConfig->getUserValue($this->sUid,'hc_familytree','relationship_crossing','classic');
   return in_array($sMode,self::RELATIONSHIP_CROSSINGS,true)?$sMode:'classic';
  }

  //** -------------------------------------------------------------------
  /**
   * @brief Načte osobní režim automatického rozložení klasického rodokmenu.
   * @return string Režim classic nebo couples; při neplatné hodnotě classic.
   */
  private function layoutMode(): string {
      $sMode = $this->oConfig->getUserValue($this->sUid, 'hc_familytree', 'layout_mode', 'classic');
      return in_array($sMode, self::LAYOUT_MODES, true) ? $sMode : 'classic';
  }

  private const RELATIONSHIP_COLORS=['parent'=>'#537bc9','branch'=>'#537bc9','siblings'=>'#c1802b','partner'=>'#37a574','challenged'=>'#537bc9'];

  //** -------------------------------------------------------------------
  /**
   * @brief Vrátí osobní režim rozložení, pořadí, barvy vazeb a pravidla pro úvodní rodokmen (omezeno na dostupné stromy). Pouze čtení konfigurace.
   * @return DataResponse Uživatelská nastavení a případná nastavení administrátora.
   */
  public function treePreferences():DataResponse {
   if($this->sUid==='')return $this->deny();
   $aAllowed=$this->visibleTreeIds();
   $aRaw=json_decode($this->oConfig->getUserValue($this->sUid,'hc_familytree','tree_order','[]'),true);
   if(!is_array($aRaw))$aRaw=[];
   $aOrder=[];
   foreach($aRaw as $oId){
    if(!is_int($oId)&&!is_string($oId))continue;
    if(!preg_match('/^[0-9]{1,12}$/',(string)$oId))continue;
    $nId=(int)$oId;
    if(in_array($nId,$aAllowed,true)&&!in_array($nId,$aOrder,true))$aOrder[]=$nId;
   }
   $nUser=(int)$this->oConfig->getUserValue($this->sUid,'hc_familytree','start_tree_id','0');
   $nGlobal=(int)$this->oConfig->getAppValue('hc_familytree','admin_start_tree_id','0');
   // Do not expose inaccessible tree identifiers to other users.
   $nUser=in_array($nUser,$aAllowed,true)?$nUser:0;
   $nGlobal=in_array($nGlobal,$aAllowed,true)?$nGlobal:0;
   // CZ: Osobní preference smí klient vidět pouze z přístupných rodokmenů.
   $aRadialRotationAngles=[];
   // CZ: Natočení je soukromá preference uživatele a zpřístupňuje se jen pro jeho viditelné rodokmeny.
   foreach($aAllowed as $nAllowedTreeId){
    $sSavedAngle=$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_rotation_'.$nAllowedTreeId,'0');
    if(preg_match('/^(?:0|[1-9][0-9]{0,2})$/D',$sSavedAngle)&&(int)$sSavedAngle<=360)
     $aRadialRotationAngles[(string)$nAllowedTreeId]=(int)$sSavedAngle;
   }
   // Osobní režim spojnic čteme výhradně pro dostupné rodokmeny.
   $aStraightenedTrees=[];
   foreach ($aAllowed as $nAllowedTreeId) {
    if ($this->oConfig->getUserValue($this->sUid, 'hc_familytree', 'straighten_connections_'.$nAllowedTreeId, '0') === '1') {
     $aStraightenedTrees[(string)$nAllowedTreeId]=true;
    }
   }
   $aRadialStartPeople=[];
   foreach($aAllowed as $nAllowedTreeId){
    $nSavedPersonId=(int)$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_start_person_'.$nAllowedTreeId,'0');
    if($nSavedPersonId<=0)continue;
    $oSavedPerson=$this->row('hc_familytree_people',$nSavedPersonId);
    if($oSavedPerson&&(int)$oSavedPerson['tree_id']===$nAllowedTreeId)
     $aRadialStartPeople[(string)$nAllowedTreeId]=$nSavedPersonId;
   }
   // CZ: Rozdělí původní společnou předvolbu směru bez ztráty bočního zobrazení.
   $sRawDirection=$this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_direction','ancestors-bottom');
   $sRawSide=$this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_side_direction','');
   $sRawMode=$this->oConfig->getUserValue($this->sUid,'hc_familytree','view_mode','classic');
   $bLegacySide=in_array($sRawDirection,['ancestors-left','ancestors-right'],true)&&$sRawSide==='';
   $sViewMode=in_array($sRawMode,['classic','radial','side'],true)?$sRawMode:'classic';
   if($bLegacySide&&$sViewMode==='classic')$sViewMode='side';
   return new DataResponse([
    'treeOrder'=>$aOrder,
    'orderLocked'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','tree_order_locked','1')!=='0',
    'userStartTreeId'=>$nUser,
    'adminStartTreeId'=>$nGlobal,
    'startTreeId'=>$nUser?:$nGlobal,
    'viewMode'=>$sViewMode,
    'radialGenerations'=>max(2,min(6,(int)$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_generations','4'))),
    'radialDetailSide'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_detail_side','right')==='left'?'left':'right',
    'radialSectors'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_sectors','all')==='named'?'named':'all',
    'radialTextMode'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_text_mode','horizontal')==='arc'?'arc':'horizontal',
    'radialColorMode'=>in_array($this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_color_mode','original'),['original','pastel','custom'],true)?$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_color_mode','original'):'original',
    'radialColorStart'=>preg_match('/^#[a-fA-F0-9]{6}$/D',$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_color_start','#dce8f8'))?$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_color_start','#dce8f8'):'#dce8f8',
    'radialColorEnd'=>preg_match('/^#[a-fA-F0-9]{6}$/D',$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_color_end','#f6dfdf'))?$this->oConfig->getUserValue($this->sUid,'hc_familytree','radial_color_end','#f6dfdf'):'#f6dfdf',
    'startupScreen'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','startup_screen','navigator')==='person'?'person':'navigator',
    'radialRotationAngles'=>$aRadialRotationAngles,
    'radialStartPeople'=>$aRadialStartPeople,
    'relationshipColors'=>$this->relationshipColors(),
    'verificationColors'=>$this->verificationColors(),
    'relationshipMono'=>$this->relationshipMono(),
    'relationshipCrossing'=>$this->relationshipCrossing(),
    'layoutMode'=>$this->layoutMode(),
    'classicDirection'=>$sRawDirection==='ancestors-top'?'ancestors-top':'ancestors-bottom',
    'classicSideDirection'=>in_array($sRawSide,['ancestors-left','ancestors-right'],true)?$sRawSide:($bLegacySide?$sRawDirection:'ancestors-right'),
    'classicPairOrder'=>in_array($this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_pair_order','male-first'),['male-first','female-first','auto'],true)?$this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_pair_order','male-first'):'male-first',
    'classicSidePairOrder'=>in_array($this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_side_pair_order','male-first'),['male-first','female-first','auto'],true)?$this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_side_pair_order','male-first'):'male-first',
    'straightenedTrees'=>(object)$aStraightenedTrees,
    'defaultLiving' => $this->oConfig->getUserValue($this->sUid, 'hc_familytree', 'default_living', '0') === '1',
    'fixedToolbars'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','fixed_toolbars','1')==='1',
    'rememberPersonSections'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','remember_person_sections','1')==='1',
    'showDeceasedRibbon'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','show_deceased_ribbon','0')==='1',
    'showTreePersonIds'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','show_tree_person_ids','0')==='1',
    'showGuideShortcuts'=>$this->oConfig->getUserValue($this->sUid,'hc_familytree','show_guide_shortcuts','1')!=='0',
    'isAdmin'=>$this->oGroups->isAdmin($this->sUid),
   ]);
  }

  //** -------------------------------------------------------------------
  /**
   * @brief Uloží validované osobní preference včetně režimu rozložení a barev vazeb aktuálního uživatele. Vstup: parametry HTTP požadavku; vedlejší účinek: zápis do jeho konfigurace.
   * @return DataResponse Nová platná uživatelská nastavení nebo chybová odpověď.
   */
  public function updateTreePreferences():DataResponse {
   if($this->sUid==='')return $this->deny();
   $aBody=$this->body();
   $aAllowed=$this->visibleTreeIds();
   $aOrder=null;$bLocked=null;$nUser=null;$sViewMode=null;$nRadialGenerations=null;$sRadialDetailSide=null;$nRadialStartTree=null;$nRadialStartPerson=null;$sStartupScreen=null;
   $sRadialSectors=null;$sRadialTextMode=null;$sRadialColorMode=null;$sRadialColorStart=null;$sRadialColorEnd=null;
   $nRadialRotationTree=null;$nRadialRotationAngle=null;
   $nStraightenTreeId = null;
   $bStraightenConnections = null;
   $bHasStraightenTree = array_key_exists('straightenTreeId', $aBody);
   $bHasStraightenValue = array_key_exists('straightenConnections', $aBody);
   if ($bHasStraightenTree !== $bHasStraightenValue) {
    return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')], 400);
   }
   if ($bHasStraightenTree) {
    if (!is_int($aBody['straightenTreeId']) || $aBody['straightenTreeId'] < 1 || !is_bool($aBody['straightenConnections'])) {
     return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')], 400);
    }
    if (!in_array($aBody['straightenTreeId'], $aAllowed, true)) {
     return $this->deny();
    }
    $nStraightenTreeId = $aBody['straightenTreeId'];
    $bStraightenConnections = $aBody['straightenConnections'];
   }
   $bDefaultLiving = null;
   if (array_key_exists('defaultLiving', $aBody)) {
    if (!is_bool($aBody['defaultLiving'])) {
     return new DataResponse(['error' => $this->oL10n->t('Invalid view preference.')], 400);
    }
    $bDefaultLiving = $aBody['defaultLiving'];
   }
   $bFixedToolbars=null;
   if(array_key_exists('fixedToolbars',$aBody)){
    if(!is_bool($aBody['fixedToolbars']))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $bFixedToolbars=$aBody['fixedToolbars'];
   }
   $bRememberPersonSections=null;
   if(array_key_exists('rememberPersonSections',$aBody)){
    if(!is_bool($aBody['rememberPersonSections']))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $bRememberPersonSections=$aBody['rememberPersonSections'];
   }
   $bShowDeceasedRibbon=null;
   if(array_key_exists('showDeceasedRibbon',$aBody)){
    if(!is_bool($aBody['showDeceasedRibbon']))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $bShowDeceasedRibbon=$aBody['showDeceasedRibbon'];
   }
   $bShowTreePersonIds=null;
   if(array_key_exists('showTreePersonIds',$aBody)){
    if(!is_bool($aBody['showTreePersonIds']))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $bShowTreePersonIds=$aBody['showTreePersonIds'];
   }
   $bShowGuideShortcuts=null;
   if(array_key_exists('showGuideShortcuts',$aBody)){
    if(!is_bool($aBody['showGuideShortcuts']))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $bShowGuideShortcuts=$aBody['showGuideShortcuts'];
   }
   $aVerificationColors=null;
   if(array_key_exists('verificationColors',$aBody)){
    $oColors=$aBody['verificationColors'];
    if(!is_array($oColors)||count($oColors)!==count(self::VERIFICATION_COLORS))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $aVerificationColors=[];
    foreach(self::VERIFICATION_COLORS as $sKind=>$sDefault){
     $oColor=$oColors[$sKind]??null;
     if(!is_string($oColor)||!preg_match('/^#[a-fA-F0-9]{6}$/D',$oColor))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
     $aVerificationColors[$sKind]=strtolower($oColor);
    }
   }
   $aRelationshipColors=null;
   if(array_key_exists('relationshipColors',$aBody)){
    $oColors=$aBody['relationshipColors'];
    if(!is_array($oColors)||count($oColors)!==count(self::RELATIONSHIP_COLORS))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $aRelationshipColors=[];
    foreach(self::RELATIONSHIP_COLORS as $sKind=>$sDefault){
     $oColor=$oColors[$sKind]??null;
     if(!is_string($oColor)||!preg_match('/^#[a-fA-F0-9]{6}$/D',$oColor))
      return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
     $aRelationshipColors[$sKind]=strtolower($oColor);
    }
   }
   $aRelationshipMono=null;$sRelationshipCrossing=null;$sLayoutMode=null;
   if(array_key_exists('relationshipMono',$aBody)){
    $oMono=$aBody['relationshipMono'];
    if(!is_array($oMono)||count($oMono)!==count(self::RELATIONSHIP_MONO))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $aRelationshipMono=[];
    foreach(self::RELATIONSHIP_MONO as $sKind=>$sDefault){
     $oStyle=$oMono[$sKind]??null;
     if(!in_array($oStyle,self::RELATIONSHIP_STYLES,true))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
     $aRelationshipMono[$sKind]=$oStyle;
    }
   }
   if(array_key_exists('relationshipCrossing',$aBody)){
    if(!in_array($aBody['relationshipCrossing'],self::RELATIONSHIP_CROSSINGS,true))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sRelationshipCrossing=$aBody['relationshipCrossing'];
   }
   if(array_key_exists('layoutMode',$aBody)){
    if(!in_array($aBody['layoutMode'],self::LAYOUT_MODES,true))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sLayoutMode=$aBody['layoutMode'];
   }
   $sClassicDirection=null;$sClassicSideDirection=null;
   if(array_key_exists('classicDirection',$aBody)){
    if(!in_array($aBody['classicDirection'],['ancestors-top','ancestors-bottom'],true))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sClassicDirection=$aBody['classicDirection'];
   }
   if(array_key_exists('classicSideDirection',$aBody)){
    if(!in_array($aBody['classicSideDirection'],['ancestors-left','ancestors-right'],true))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sClassicSideDirection=$aBody['classicSideDirection'];
   }
   $aPairOrders=[];
   foreach(['classicPairOrder'=>'classic_pair_order','classicSidePairOrder'=>'classic_side_pair_order'] as $sKey=>$sConfigKey){
    if(array_key_exists($sKey,$aBody)){
     if(!in_array($aBody[$sKey],['male-first','female-first','auto'],true))return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
     $aPairOrders[$sConfigKey]=$aBody[$sKey];
    }
   }
   // Validate every supplied setting before any write (no partially applied preference updates).
   if(array_key_exists('treeOrder',$aBody)){
    if($this->oConfig->getUserValue($this->sUid,'hc_familytree','tree_order_locked','1')!=='0')
     return new DataResponse(['error'=>$this->oL10n->t('Unlock tree ordering before moving family trees.')],409);
    if(!is_array($aBody['treeOrder'])||count($aBody['treeOrder'])>500)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid family tree order.')],400);
    $aOrder=[];
    foreach($aBody['treeOrder'] as $oId){
     if(!(is_int($oId)||is_string($oId))||!preg_match('/^[1-9][0-9]{0,11}$/',(string)$oId))
      return new DataResponse(['error'=>$this->oL10n->t('Invalid family tree order.')],400);
     $nId=(int)$oId;
     if(!in_array($nId,$aAllowed,true)||in_array($nId,$aOrder,true))
      return new DataResponse(['error'=>$this->oL10n->t('Invalid family tree order.')],400);
     $aOrder[]=$nId;
    }
   }
   if(array_key_exists('orderLocked',$aBody)){
    if(!is_bool($aBody['orderLocked']))return new DataResponse(['error'=>$this->oL10n->t('Invalid ordering lock setting.')],400);
    $bLocked=$aBody['orderLocked'];
   }
   if(array_key_exists('userStartTreeId',$aBody)){
    $oId=$aBody['userStartTreeId'];
    if(!(is_int($oId)||is_string($oId))||!preg_match('/^(0|[1-9][0-9]{0,11})$/',(string)$oId))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid startup family tree.')],400);
    $nUser=(int)$oId;
    if($nUser!==0&&!in_array($nUser,$aAllowed,true))return $this->deny();
   }
   if(array_key_exists('viewMode',$aBody)){
    if(!is_string($aBody['viewMode'])||!in_array($aBody['viewMode'],['classic','radial','side'],true))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sViewMode=$aBody['viewMode'];
   }
   if(array_key_exists('radialGenerations',$aBody)){
    if(!is_int($aBody['radialGenerations'])||$aBody['radialGenerations']<2||$aBody['radialGenerations']>6)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid generation count.')],400);
    $nRadialGenerations=$aBody['radialGenerations'];
   }
   if(array_key_exists('startupScreen',$aBody)){
    if(!is_string($aBody['startupScreen'])||!in_array($aBody['startupScreen'],['navigator','person'],true))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid startup screen.')],400);
    $sStartupScreen=$aBody['startupScreen'];
   }
   if(array_key_exists('radialDetailSide',$aBody)){
    if(!is_string($aBody['radialDetailSide'])||!in_array($aBody['radialDetailSide'],['left','right'],true))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid detail panel side.')],400);
    $sRadialDetailSide=$aBody['radialDetailSide'];
   }
   // CZ: Všechny barvy a režimy ověřujeme PŘED zápisem; podvržené CSS/SVG hodnoty se neukládají.
   if(array_key_exists('radialSectors',$aBody)){
    if(!is_string($aBody['radialSectors'])||!in_array($aBody['radialSectors'],['all','named'],true))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sRadialSectors=$aBody['radialSectors'];
   }
   if(array_key_exists('radialTextMode',$aBody)){
    if(!is_string($aBody['radialTextMode'])||!in_array($aBody['radialTextMode'],['horizontal','arc'],true))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sRadialTextMode=$aBody['radialTextMode'];
   }
   if(array_key_exists('radialColorMode',$aBody)){
    if(!is_string($aBody['radialColorMode'])||!in_array($aBody['radialColorMode'],['original','pastel','custom'],true))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    $sRadialColorMode=$aBody['radialColorMode'];
   }
   foreach(['radialColorStart','radialColorEnd'] as $sColorField){
    if(!array_key_exists($sColorField,$aBody))continue;
    if(!is_string($aBody[$sColorField])||!preg_match('/^#[a-fA-F0-9]{6}$/D',$aBody[$sColorField]))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid view preference.')],400);
    if($sColorField==='radialColorStart')$sRadialColorStart=strtolower($aBody[$sColorField]);
    else $sRadialColorEnd=strtolower($aBody[$sColorField]);
   }
   // CZ: ID rodokmenu a úhel ukládáme společně až po úplné kontrole přístupových práv.
   $bHasRotationTree=array_key_exists('radialRotationTreeId',$aBody);
   $bHasRotationAngle=array_key_exists('radialRotationAngle',$aBody);
   if($bHasRotationTree!==$bHasRotationAngle)
    return new DataResponse(['error'=>$this->oL10n->t('Invalid rotation angle.')],400);
   if($bHasRotationTree){
    $oRotationTree=$aBody['radialRotationTreeId'];$oRotationAngle=$aBody['radialRotationAngle'];
    if(!is_int($oRotationTree)||$oRotationTree<1||!in_array($oRotationTree,$aAllowed,true)
       ||!is_int($oRotationAngle)||$oRotationAngle<0||$oRotationAngle>360)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid rotation angle.')],400);
    $nRadialRotationTree=$oRotationTree;$nRadialRotationAngle=$oRotationAngle;
   }
   // CZ: Uložení preferované osoby je atomické: strom i osoba musí být dodány spolu.
   $bHasRadialTree=array_key_exists('radialStartTreeId',$aBody);
   $bHasRadialPerson=array_key_exists('radialStartPersonId',$aBody);
   if($bHasRadialTree!==$bHasRadialPerson)
    return new DataResponse(['error'=>$this->oL10n->t('Invalid starting person.')],400);
   if($bHasRadialTree){
    $oTreeId=$aBody['radialStartTreeId'];$oPersonId=$aBody['radialStartPersonId'];
    if(!is_int($oTreeId)||$oTreeId<1||!in_array($oTreeId,$aAllowed,true)
       ||!is_int($oPersonId)||$oPersonId<0)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid starting person.')],400);
    if($oPersonId>0){
     $oStartPerson=$this->row('hc_familytree_people',$oPersonId);
     if(!$oStartPerson||(int)$oStartPerson['tree_id']!==$oTreeId)
      return new DataResponse(['error'=>$this->oL10n->t('Invalid starting person.')],400);
    }
    $nRadialStartTree=$oTreeId;$nRadialStartPerson=$oPersonId;
   }
   if ($nStraightenTreeId !== null) {
    $this->oConfig->setUserValue($this->sUid, 'hc_familytree', 'straighten_connections_'.$nStraightenTreeId, $bStraightenConnections ? '1' : '0');
   }
   if ($bDefaultLiving !== null) {
    $this->oConfig->setUserValue($this->sUid, 'hc_familytree', 'default_living', $bDefaultLiving ? '1' : '0');
   }
   if($bFixedToolbars!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','fixed_toolbars',$bFixedToolbars?'1':'0');
   if($bRememberPersonSections!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','remember_person_sections',$bRememberPersonSections?'1':'0');
   if($bShowDeceasedRibbon!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','show_deceased_ribbon',$bShowDeceasedRibbon?'1':'0');
   if($bShowTreePersonIds!==null){
    $this->oConfig->setUserValue($this->sUid,'hc_familytree','show_tree_person_ids',$bShowTreePersonIds?'1':'0');
   }
   if($bShowGuideShortcuts!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','show_guide_shortcuts',$bShowGuideShortcuts?'1':'0');
   if($aRelationshipMono!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','relationship_mono',json_encode($aRelationshipMono,JSON_THROW_ON_ERROR));
   if($sRelationshipCrossing!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','relationship_crossing',$sRelationshipCrossing);
   if($sLayoutMode!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','layout_mode',$sLayoutMode);
   // CZ: Při prvním zápisu navigačních předvoleb zachová původní boční směr i režim.
   if($sClassicDirection!==null||$sClassicSideDirection!==null||$sViewMode!==null){
    $sLegacyDirection=$this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_direction','ancestors-bottom');
    $sSavedSide=$this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_side_direction','');
    if($sSavedSide===''&&in_array($sLegacyDirection,['ancestors-left','ancestors-right'],true)){
     $sClassicDirection??='ancestors-bottom';
     $sClassicSideDirection??=$sLegacyDirection;
     if($sViewMode===null&&$this->oConfig->getUserValue($this->sUid,'hc_familytree','view_mode','classic')==='classic')$sViewMode='side';
    }
   }
   if($sClassicDirection!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','classic_direction',$sClassicDirection);
   if($sClassicSideDirection!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','classic_side_direction',$sClassicSideDirection);
   foreach($aPairOrders as $sConfigKey=>$sPairOrder)$this->oConfig->setUserValue($this->sUid,'hc_familytree',$sConfigKey,$sPairOrder);
   if($aVerificationColors!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','verification_colors',json_encode($aVerificationColors,JSON_THROW_ON_ERROR));
   if($aRelationshipColors!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','relationship_colors',json_encode($aRelationshipColors,JSON_THROW_ON_ERROR));
   if($aOrder!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','tree_order',json_encode($aOrder,JSON_THROW_ON_ERROR));
   if($bLocked!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','tree_order_locked',$bLocked?'1':'0');
   if($nUser!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','start_tree_id',(string)$nUser);
   if($sViewMode!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','view_mode',$sViewMode);
   if($nRadialGenerations!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_generations',(string)$nRadialGenerations);
   if($sRadialDetailSide!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_detail_side',$sRadialDetailSide);
   if($sStartupScreen!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','startup_screen',$sStartupScreen);
   if($sRadialSectors!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_sectors',$sRadialSectors);
   if($sRadialTextMode!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_text_mode',$sRadialTextMode);
   if($sRadialColorMode!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_color_mode',$sRadialColorMode);
   if($sRadialColorStart!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_color_start',$sRadialColorStart);
   if($sRadialColorEnd!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_color_end',$sRadialColorEnd);
   if($nRadialStartTree!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_start_person_'.$nRadialStartTree,(string)$nRadialStartPerson);
   if($nRadialRotationTree!==null)$this->oConfig->setUserValue($this->sUid,'hc_familytree','radial_rotation_'.$nRadialRotationTree,(string)$nRadialRotationAngle);
   return $this->treePreferences();
  }

  /**
   * @brief Uloží globální výchozí rodokmen; změnu smí provést jen administrátor Nextcloudu.
   * @return DataResponse Ověřená nastavení po změně nebo zakázaný požadavek.
   */
  public function updateAdminStartTree():DataResponse {
   if($this->sUid===''||!$this->oGroups->isAdmin($this->sUid))return $this->deny();
   $aBody=$this->body();
   $oId=$aBody['adminStartTreeId']??null;
   if(!(is_int($oId)||is_string($oId))||!preg_match('/^(0|[1-9][0-9]{0,11})$/',(string)$oId))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid startup family tree.')],400);
   $nId=(int)$oId;
   if($nId!==0&&!in_array($nId,$this->visibleTreeIds(),true))return $this->deny();
   $this->oConfig->setAppValue('hc_familytree','admin_start_tree_id',(string)$nId);
   return $this->treePreferences();
  }

  /**
 * @brief Vytvoří tree pro oprávněně přístupný rodokmen.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function createTree():DataResponse{$aB=$this->body();$sName=trim((string)($aB['name']??''));if($sName==='')return new DataResponse(['error'=>$this->oL10n->t('A name is required.')],400);$nNow=time();$nId=$this->insert('hc_familytree_trees',['owner_uid'=>$this->sUid,'name'=>$sName,'description'=>(string)($aB['description']??''),'root_person_id'=>null,'created_at'=>$nNow,'updated_at'=>$nNow]);return new DataResponse($this->row('hc_familytree_trees',$nId));}
  //** -------------------------------------------------------------------
  /**
   * @brief Načte úplná data dostupného rodokmenu a oddělený osobní klasický pohled.
   * @param int $nId ID rodokmenu.
   * @return DataResponse Genealogická data a validované preference, nebo 403; pouze čtení.
   */
  public function tree(int $nId):DataResponse{
   if(!$this->can($nId))return $this->deny();
   $oTree=$this->row('hc_familytree_trees',$nId);
   $oResearch=$this->oResearch->records($nId);
   $aNativeRelations=$this->rows('hc_familytree_relations',['tree_id'=>$nId],true);
   $aRelations=$this->oResearch->visibleRelations($aNativeRelations,$oResearch);
   $aShown=array_fill_keys(array_map('intval',array_column($aRelations,'id')),true);
   $aHiddenRelations=array_values(array_filter($aNativeRelations,static fn(array $aRow):bool=>!isset($aShown[(int)$aRow['id']])));
   $aPeople=$this->rows('hc_familytree_people',['tree_id'=>$nId],true);
   $sView=$this->oConfig->getUserValue($this->sUid,'hc_familytree','classic_view_'.$nId,'');
   $aView=ClassicViewPreferences::normalize(strlen($sView)<=ClassicViewPreferences::MAX_BYTES?json_decode($sView,true):null,$aPeople,(int)($oTree['root_person_id']??0),false);
   return new DataResponse(['tree'=>$oTree,'people'=>$aPeople,
    'classicView'=>$aView??['hidden'=>[],'positions'=>[]],
    'relationships'=>$aRelations,'hiddenRelationships'=>$aHiddenRelations,'events'=>$this->rows('hc_familytree_events',['tree_id'=>$nId]),
    'documents'=>$this->rows('hc_familytree_documents',['tree_id'=>$nId]),
    'documentLinks'=>$this->rows('hc_familytree_doc_links',['tree_id'=>$nId]),'research'=>$oResearch,
    'shares'=>$oTree['owner_uid']===$this->sUid?$this->rows('hc_familytree_shares',['tree_id'=>$nId]):[],
    'access'=>$this->treeAccessInfo($oTree),
    'canEdit'=>$this->can($nId,true),'isOwner'=>$oTree['owner_uid']===$this->sUid]);
  }

  //** -------------------------------------------------------------------
  /**
   * @brief Uloží osobní pohled aktuálního uživatele bez zápisu do genealogických tabulek.
   * @param int $nId ID dostupného rodokmenu.
   * @return DataResponse Validovaná konfigurace nebo 400/403.
   * Vedlejší účinek: zápis do soukromé uživatelské konfigurace Nextcloudu.
   */
  public function updateClassicView(int $nId):DataResponse {
   if (!$this->can($nId)) {
    return $this->deny();
   }
   $oTree = $this->row('hc_familytree_trees', $nId);
   $aPeople = $this->rows('hc_familytree_people', ['tree_id' => $nId]);
   $aView = ClassicViewPreferences::normalize(
    $this->body()['classicView'] ?? null, $aPeople, (int)($oTree['root_person_id'] ?? 0), true
   );
   if ($aView === null) {
    return new DataResponse(['error' => $this->oL10n->t('Invalid view preference.')], 400);
   }
   $this->oConfig->setUserValue($this->sUid, 'hc_familytree', 'classic_view_'.$nId, json_encode($aView, JSON_THROW_ON_ERROR));
   return new DataResponse(['classicView' => $aView]);
  }


  /**
 * @brief Aktualizuje tree pro oprávněně přístupný rodokmen.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function updateTree(int $nId):DataResponse {
   if(!$this->can($nId,true))return $this->deny();
   $aBody=$this->body();
   $aData=['updated_at'=>time()];
   foreach(['name','description'] as $sKey)if(array_key_exists($sKey,$aBody))$aData[$sKey]=$aBody[$sKey];
   if(array_key_exists('root_person_id',$aBody)){
    $oRaw=$aBody['root_person_id'];
    // CZ: prázdná volba je přípustná i u prázdného rodokmenu.
    if(in_array($oRaw,[null,'',0,'0'],true))$aData['root_person_id']=null;
    else{
     $nRoot=(is_int($oRaw)||is_string($oRaw))?filter_var($oRaw,FILTER_VALIDATE_INT):false;
     $aRoot=$nRoot!==false&&$nRoot>0?$this->row('hc_familytree_people',$nRoot):null;
     if(!$aRoot||(int)$aRoot['tree_id']!==$nId)
      return new DataResponse(['error'=>$this->oL10n->t('Person does not belong to this family tree.')],400);
     $aData['root_person_id']=$nRoot;
    }
   }
   $this->update('hc_familytree_trees',$nId,$aData);
   return new DataResponse($this->row('hc_familytree_trees',$nId));
  }
  /**
   * @brief Předá vlastnictví celého rodokmenu konkrétnímu existujícímu uživateli Nextcloudu.
   * Před změnou databáze nedestruktivně zajistí všechny přílohy ve společném AppData.
   * Změna vlastníka, vyřazení redundantního sdílení a audit tvoří jedinou SQL transakci.
   * @param int $nId Identifikátor převáděného rodokmenu.
   * @return DataResponse Stav převodu; nepřístupné rodokmeny vrací 403.
   */
  public function transferTree(int $nId):DataResponse {
   $aTree=$this->row('hc_familytree_trees',$nId);
   if(!$aTree || $this->sUid==='' || (string)$aTree['owner_uid']!==$this->sUid) return $this->deny();
   $sRecipient=trim((string)($this->body()['recipient_uid']??''));
   if($sRecipient==='' || strlen($sRecipient)>255 || preg_match('/[\x00-\x1f\x7f]/',$sRecipient))
    return new DataResponse(['error'=>$this->oL10n->t('Select an existing Nextcloud user.')],400);
   if($sRecipient===$this->sUid) return new DataResponse(['error'=>$this->oL10n->t('The new owner must be another user.')],400);
   $oRecipient=$this->oUsers->get($sRecipient);
   if(!$oRecipient || !$oRecipient->isEnabled())
    return new DataResponse(['error'=>$this->oL10n->t('Select an active Nextcloud user.')],400);
   // CZ: Dvojí potvrzení ve formuláři + explicitní boolean v autentizovaném POST.
   // Heslo účtu ani uživatelský text rodokmenu po uživateli nikdy nevyžadovat.
   if(($this->body()['confirm_transfer']??false)!==true)
    return new DataResponse(['error'=>$this->oL10n->t('Confirm ownership transfer before continuing.')],400);

   // CZ: žádné soubory z osobních Files neodstraňovat ani nepřesouvat.
   // Při chybě čtení se SQL vlastnictví nemění; AppData kopie jsou nedestruktivní.
   try {
    $aPaths=$this->oTreeMedia->listPaths($nId,[
     'documents'=>$this->rows('hc_familytree_documents',['tree_id'=>$nId]),
     'people'=>$this->rows('hc_familytree_people',['tree_id'=>$nId]),
     'research'=>$this->rows('hc_familytree_research',['tree_id'=>$nId]),
    ],$this->sUid);
    $nCopied=$this->oTreeMedia->preserve($nId,$this->sUid,$aPaths,$this->oPhotoFiles);
   } catch(\Throwable $oError) {
    return new DataResponse(['error'=>$this->oL10n->t('Ownership was not transferred: a linked file could not be preserved safely.')],409);
   }

   $this->oDb->beginTransaction();
   try {
    // CZ: druhá ochrana proti souběžnému převodu – vlastník musí zůstat stejný.
    $oQ=$this->oDb->getQueryBuilder();
    $nChanged=$oQ->update('hc_familytree_trees')
     ->set('owner_uid',$oQ->createNamedParameter($sRecipient))
     ->set('updated_at',$oQ->createNamedParameter(time()))
     ->where($oQ->expr()->eq('id',$oQ->createNamedParameter($nId)))
     ->andWhere($oQ->expr()->eq('owner_uid',$oQ->createNamedParameter($this->sUid)))
     ->executeStatement();
    if($nChanged!==1) throw new \RuntimeException('Tree owner changed during transfer.');
    foreach($this->rows('hc_familytree_shares',['tree_id'=>$nId]) as $aShare) {
     // CZ: nový vlastník už má plná práva; redundantní explicitní share odstranit.
     if($aShare['share_type']==='user' && (string)$aShare['share_with']===$sRecipient)
      $this->delete('hc_familytree_shares',(int)$aShare['id']);
    }
    $aAfter=$this->row('hc_familytree_trees',$nId);
    $this->oJournal->audit($nId,'hc_familytree_trees',(string)$aTree['stable_id'],
      'transfer',$this->sUid,$aTree,$aAfter,'Ownership transfer to '.$sRecipient);
    $this->oDb->commit();
    return new DataResponse(['ok'=>true,'treeId'=>$nId,'newOwner'=>$sRecipient,'preservedFiles'=>$nCopied]);
   } catch(\Throwable $oError) {
    $this->oDb->rollBack();
    return new DataResponse(['error'=>$this->oL10n->t('Ownership transfer failed. No ownership change was saved.')],409);
   }
  }

  /**
 * @brief Odstraní tree pro oprávněně přístupný rodokmen.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function deleteTree(int $nId):DataResponse{$oT=$this->row('hc_familytree_trees',$nId);if(!$oT||$oT['owner_uid']!==$this->sUid)return $this->deny();foreach(['hc_familytree_proposals','hc_familytree_evidence','hc_familytree_search_log','hc_familytree_research_tasks','hc_familytree_history','hc_familytree_research','hc_familytree_doc_links','hc_familytree_relations','hc_familytree_events','hc_familytree_documents','hc_familytree_shares','hc_familytree_people'] as $sTable){$oQ=$this->oDb->getQueryBuilder();$oQ->delete($sTable)->where($oQ->expr()->eq('tree_id',$oQ->createNamedParameter($nId)))->executeStatement();}{ $oQ=$this->oDb->getQueryBuilder();$oQ->delete('hc_familytree_trees')->where($oQ->expr()->eq('id',$oQ->createNamedParameter($nId)))->executeStatement(); }return new DataResponse(['ok'=>true]);}
  /**
 * @brief Odstraní all trees pro oprávněně přístupný rodokmen.
 * @return DataResponse HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function deleteAllTrees():DataResponse{
    if($this->sUid==='')return $this->deny();
    $aIds=[];foreach($this->rows('hc_familytree_trees',['owner_uid'=>$this->sUid]) as $oTree)$aIds[]=(int)$oTree['id'];
    $this->oDb->beginTransaction();
    try{foreach($aIds as $nId){$oResult=$this->deleteTree($nId);if($oResult->getStatus()!==200)throw new \RuntimeException('One of the family trees could not be deleted.');}$this->oDb->commit();}
    catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
    return new DataResponse(['ok'=>true,'count'=>count($aIds)]);
  }
  /**
 * @brief Připraví náhled research new výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @return Response HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function previewResearchNew():Response{
   if($this->sUid==='')return $this->deny();
   if((string)$this->oRequest->getParam('mode','new')!=='new')return new JSONResponse(['error'=>'Creating a new family tree requires new mode.'],400);
   try{return new DataResponse($this->oResearch->preview(0));}
   catch(\InvalidArgumentException $oError){return new JSONResponse(['error'=>$oError->getMessage()],400);}
  }
  /**
 * @brief Připraví náhled research výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
  public function previewResearch(int $nTreeId):Response{if(!$this->can($nTreeId,true))return $this->deny();try{return new DataResponse($this->oResearch->preview($nTreeId));}catch(\InvalidArgumentException $oE){return new JSONResponse(['error'=>$oE->getMessage()],400);}}
  /**
 * @brief Exportuje gedcom pro přenos genealogických dat GEDCOM 7.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return Response HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function exportGedcom(int $nTreeId):Response{
   if(!$this->can($nTreeId))return $this->deny();
   $oResearch=$this->oResearch->records($nTreeId);
   $aRelations=$this->oResearch->visibleRelations($this->rows('hc_familytree_relations',['tree_id'=>$nTreeId]),$oResearch);
   $aWeddings=[];
   foreach($oResearch as $oRow){
    if(($oRow['entity_type']??'')==='partner_verification'&&($oRow['origin_key']??'')==='local_partner_verification'&&is_array($oRow['data']['marriage']??null))
     $aWeddings[(int)$oRow['native_id']]=$oRow['data']['marriage'];
   }
   try{
    $aData=Gedcom7Exporter::render(
     $this->rows('hc_familytree_people',['tree_id'=>$nTreeId]),
     $aRelations,
     $this->rows('hc_familytree_events',['tree_id'=>$nTreeId]),$aWeddings
    );
   }catch(\InvalidArgumentException $oError){return new JSONResponse(['error'=>$oError->getMessage()],422);}
   return new \OCP\AppFramework\Http\DataDisplayResponse($aData,200,[
    'Content-Type'=>'text/plain; charset=utf-8',
    'Content-Disposition'=>ExportFilename::contentDisposition(ExportFilename::build((string)($this->rows('hc_familytree_trees', ['id'=>$nTreeId])[0]['name'] ?? ''), 'ged')),
    'X-Content-Type-Options'=>'nosniff','Cache-Control'=>'private, no-store',
   ]);
  }
  /**
   * @brief Vrátí jen dosud neschválené lokální dokumenty rodokmenů,
   * které aktuálnímu uživateli skutečně patří. Pouhý odkaz neautorizuje sdílení.
   * @param ?int $nSelectedTreeId Volitelné omezení na vlastní rodokmen.
   * @return array Položky včetně bezpečného stavu dostupnosti zdroje.
   */
  private function legacyAttachmentRows(?int $nSelectedTreeId):array {
   $aOwned=$this->rows('hc_familytree_trees',['owner_uid'=>$this->sUid]);
   if($nSelectedTreeId!==null){
    $aOwned=array_values(array_filter($aOwned,static fn(array $aTree):bool=>(int)$aTree['id']===$nSelectedTreeId));
    if(!$aOwned)throw new \InvalidArgumentException('Access denied.');
   }
   $aPending=[];
   foreach($aOwned as $aTree){
    $nTreeId=(int)$aTree['id'];
    foreach($this->rows('hc_familytree_documents',['tree_id'=>$nTreeId]) as $aDoc){
     $sPath=trim((string)($aDoc['file_path']??''));
     if($sPath==='' || filter_var($sPath,FILTER_VALIDATE_URL)
      || ($aDoc['document_type']??'')==='person_photo'
      || $this->oTreeMedia->isTreeBound($nTreeId,$sPath))continue;
     // CZ: Nikdy nepřevádět schémata URL ani galerijní cesty přes starý File picker.
     $aProbe=$this->oTreeMedia->inspectUserSource($this->sUid,$sPath);
     $aPending[]=[
      'documentId'=>(int)$aDoc['id'],'treeId'=>$nTreeId,
      'treeName'=>(string)$aTree['name'],'title'=>(string)($aDoc['title']??''),
      'path'=>$sPath,'status'=>$aProbe['status'],
      'size'=>$aProbe['size'],'fingerprint'=>$aProbe['fingerprint'],
     ];
     if(count($aPending)>1000)throw new \RuntimeException('Too many legacy attachments.');
    }
   }
   return $aPending;
  }

  /**
   * @brief V nastavení nebo před zálohou zobrazí vlastníkovi neověřené přílohy.
   * @return Response Výhradně soukromý seznam vlastních rodokmenů.
   */
  public function legacyAttachments():Response {
   if($this->sUid==='')return $this->deny();
   $sRaw=$this->oRequest->getParam('treeId',null);
   if($sRaw!==null && (!ctype_digit((string)$sRaw) || (int)$sRaw<1))
    return new JSONResponse(['error'=>$this->oL10n->t('Invalid family tree.')],400);
   try{$aPending=$this->legacyAttachmentRows($sRaw===null?null:(int)$sRaw);}
   catch(\InvalidArgumentException){return $this->deny();}
   catch(\Throwable){return new JSONResponse(['error'=>$this->oL10n->t('Cannot check historical attachments.')],409);}
   return new DataResponse(['pending'=>$aPending,'count'=>count($aPending)],200,['Cache-Control'=>'private, no-store']);
  }

  /**
   * @brief Vlastník výslovně schválí JEDEN existující dokument po kontrole
   * jeho cesty a otisku ve vlastních Nextcloud Files. Editor nesmí schvalovat.
   * @return Response Ověřená kopie nebo zamítnutí bez zpřístupnění soukromých Files.
   */
  public function approveLegacyAttachment():Response {
   if($this->sUid==='')return $this->deny();
   $sId=(string)$this->oRequest->getParam('documentId','');
   $sFingerprint=(string)$this->oRequest->getParam('fingerprint','');
   if(!ctype_digit($sId) || (int)$sId<1 || !preg_match('/^[a-f0-9]{64}$/D',$sFingerprint))
    return new JSONResponse(['error'=>$this->oL10n->t('Invalid attachment approval.')],400);
   $nId=(int)$sId;
   $aDoc=$this->row('hc_familytree_documents',$nId);
   if(!$aDoc)return new JSONResponse(['error'=>$this->oL10n->t('Document not found.')],404);
   $nTreeId=(int)$aDoc['tree_id'];
   $aTree=$this->row('hc_familytree_trees',$nTreeId);
   if(!$aTree || (string)$aTree['owner_uid']!==$this->sUid)return $this->deny();
   $sPath=trim((string)($aDoc['file_path']??''));
   if($sPath==='' || filter_var($sPath,FILTER_VALIDATE_URL)
    || ($aDoc['document_type']??'')==='person_photo'
    || $this->oTreeMedia->isTreeBound($nTreeId,$sPath))
    return new JSONResponse(['error'=>$this->oL10n->t('This attachment is already approved or cannot be approved here.')],409);
   $aProbe=$this->oTreeMedia->inspectUserSource($this->sUid,$sPath);
   if($aProbe['status']!=='ready' || !hash_equals((string)$aProbe['fingerprint'],$sFingerprint))
    return new JSONResponse(['error'=>$this->oL10n->t('The attachment has changed or is no longer available. Review it again.')],409);
   try{
    $this->oTreeMedia->approveLegacyFromUser($nTreeId,$this->sUid,$sPath,$sFingerprint);
    $this->oJournal->audit($nTreeId,'hc_familytree_documents',
     (string)($aDoc['stable_id']??$nId),'approve_attachment',$this->sUid,
     ['document_id'=>$nId],['document_id'=>$nId,'approved'=>true],
     'Owner explicitly approved historical attachment for sharing and backup.');
   }catch(\Throwable){return new JSONResponse(['error'=>$this->oL10n->t('The selected file is not accessible in your Nextcloud Files or cannot be approved.')],409);}
   return new DataResponse(['ok'=>true,'documentId'=>$nId,'treeId'=>$nTreeId],200,['Cache-Control'=>'private, no-store']);
  }

  /**
 * @brief Exportuje native nativního archivu FamilyTree se zachováním identifikátorů a kontrol integrity.
 * @return Response HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function exportNative():Response{
   if($this->sUid==='')return $this->deny();
   $sRaw=$this->oRequest->getParam('treeId',null);
   if($sRaw!==null && (!ctype_digit((string)$sRaw) || (int)$sRaw<1))return new JSONResponse(['error'=>'Invalid family tree.'],400);
   $sMode=$this->oRequest->getParam('privacy','full');
   if(!in_array($sMode,['full','research'],true))return new JSONResponse(['error'=>'Invalid export privacy mode.'],400);
   $aPending=[];
   if($sMode==='full'){
    try{$aPending=$this->legacyAttachmentRows($sRaw===null?null:(int)$sRaw);}
    catch(\InvalidArgumentException){return $this->deny();}
    catch(\Throwable){return new JSONResponse(['error'=>$this->oL10n->t('Cannot check historical attachments.')],409);}
   }
   if($aPending!==[])
    return new JSONResponse(['error'=>$this->oL10n->t('Review historical attachments before exporting the family tree.'),
     'code'=>'LEGACY_ATTACHMENTS','count'=>count($aPending)],409);
   $aVisible=[];
   if($sMode==='research'){
    foreach($this->rows('hc_familytree_trees',['owner_uid'=>$this->sUid]) as $aTree){
     $nTreeId=(int)$aTree['id'];
     if($sRaw!==null&&$nTreeId!==(int)$sRaw)continue;
     foreach($this->oResearch->visibleRelations($this->rows('hc_familytree_relations',['tree_id'=>$nTreeId]),$this->oResearch->records($nTreeId)) as $aRel)$aVisible[(int)$aRel['id']]=true;
    }
   }
   try{$oResult=$this->oNative->export($this->sUid,$sRaw===null?null:(int)$sRaw,$sMode==='research',$aVisible);}
   catch(\InvalidArgumentException $oError){return new JSONResponse(['error'=>$this->oL10n->t($oError->getMessage())],422);}
   return new \OCP\AppFramework\Http\DataDisplayResponse($oResult['archive'],200,[
    'Content-Type'=>'application/zip','Content-Disposition'=>ExportFilename::contentDisposition($oResult['filename']),
    'X-Content-Type-Options'=>'nosniff','Cache-Control'=>'private, no-store'
   ]);
  }
  /**
 * @brief Připraví náhled native nativního archivu FamilyTree se zachováním identifikátorů a kontrol integrity.
 * @return Response HTTP odpověď předaná klientovi.
 */
  public function previewNative():Response{
   if($this->sUid==='')return $this->deny();
   try{return new DataResponse($this->oNative->preview());}
   catch(\InvalidArgumentException|\JsonException $oError){return new JSONResponse(['error'=>$oError->getMessage()],422);}
  }
  /**
 * @brief Importuje native nativního archivu FamilyTree se zachováním identifikátorů a kontrol integrity.
 * @return Response HTTP odpověď předaná klientovi.
 */
  public function importNative():Response{
   if($this->sUid==='')return $this->deny();
   try{return new DataResponse($this->oNative->restore($this->sUid,(string)$this->oRequest->getParam('restore_shares','0')==='1'));}
   catch(\InvalidArgumentException|\JsonException $oError){return new JSONResponse(['error'=>$oError->getMessage()],422);}
  }
  /**
 * @brief Importuje research výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return Response HTTP odpověď předaná klientovi.
 */
  /**
   * @brief Připraví náhled propojení osob, vztahů, důkazů a deníku bez zápisu.
   * @param int $nTreeId Identifikátor existujícího rodokmenu.
   * @return Response JSON náhled se seznamem změn, konfliktů a kontrolním hashem.
   */
  public function previewFindings(int $nTreeId):Response {
   if(!$this->can($nTreeId,true))return $this->deny();
   try{return new DataResponse($this->oFindingsMerge->preview($nTreeId));}
   catch(\InvalidArgumentException|\JsonException $oError){return new JSONResponse(['error'=>$oError->getMessage()],400);}
  }
  /**
   * @brief Provede výslovně schválené nedestruktivní sloučení do stejného rodokmenu.
   * @param int $nTreeId Identifikátor existujícího rodokmenu.
   * @return Response JSON přehled uložených změn a aktualizovaného deníku.
   */
  public function applyFindings(int $nTreeId):Response {
   if(!$this->can($nTreeId,true))return $this->deny();
   try{return new DataResponse($this->oFindingsMerge->apply($nTreeId,(string)$this->row('hc_familytree_trees',$nTreeId)['owner_uid'],$this->sUid));}
   catch(\InvalidArgumentException|\JsonException $oError){return new JSONResponse(['error'=>$oError->getMessage()],409);}
  }
  public function importResearch(int $nTreeId):Response{
   if(!$this->can($nTreeId,true))return $this->deny();
   $aTables=['hc_familytree_people','hc_familytree_relations','hc_familytree_events','hc_familytree_research'];$oPrevious=[];
   foreach($aTables as $sTable)foreach($this->rows($sTable,['tree_id'=>$nTreeId]) as $oRow)$oPrevious[$sTable][(int)$oRow['id']]=$oRow;
   try{$oResult=$this->oResearch->import($nTreeId,(string)$this->row('hc_familytree_trees',$nTreeId)['owner_uid']);
    foreach($aTables as $sTable)foreach($this->rows($sTable,['tree_id'=>$nTreeId]) as $oRow){
     $oBefore=$oPrevious[$sTable][(int)$oRow['id']]??null;
     if($oBefore===$oRow)continue;
     $this->oJournal->audit($nTreeId,$sTable,(string)($oRow['stable_id']??''),$oBefore===null?'create':'update',$this->sUid,$oBefore,$oRow,'GEDCOM import');
    }
    $this->oJournal->audit($nTreeId,'gedcom_import',ResearchJournalService::uid(),'import',$this->sUid,null,['summary'=>$oResult]);
    return new DataResponse($oResult);
   }catch(\InvalidArgumentException $oE){return new JSONResponse(['error'=>$oE->getMessage()],400);}
  }
  /**
 * @brief Zprostředkuje chráněné načtení média přiřazeného k výzkumnému záznamu.
 * @param int $nId Identifikátor cílového záznamu.
 * @return Response HTTP odpověď předaná klientovi.
 */
  public function researchMedia(int $nId):Response{$oR=$this->row('hc_familytree_research',$nId);if(!$oR||!$this->can((int)$oR['tree_id']))return $this->deny();$oTree=$this->row('hc_familytree_trees',(int)$oR['tree_id']);return $this->oResearch->displayMedia($oR,(string)$oTree['owner_uid']);}
 /** 
  * @brief Vlastník upraví pracovní název a přesné přiřazení souboru bez přepsání archivního originálu.
  * Schválení pro výzkumný export je vázáno na bajty právě zkontrolované přílohy.
  * @param int $nTreeId ID rodokmenu.
  * @return DataResponse Stav uložení.
  */
 public function curateFile(int $nTreeId):DataResponse{
  $aTree=$this->row('hc_familytree_trees',$nTreeId);
  if(!$aTree||$this->sUid===''||$aTree['owner_uid']!==$this->sUid)return $this->deny();
  $aBody=$this->body();$sType=$aBody['type']??'';$aIds=$aBody['person_ids']??null;
  $sTitle=$aBody['title']??null;$bShare=$aBody['share']??null;$bRemoved=$aBody['removed']??false;
  $sDescription=$aBody['description']??null;$sNotes=$aBody['notes']??null;
  if(!in_array($sType,['document','media'],true)||!NativeArchiveFormat::validId($aBody['id']??null)||
     !is_array($aIds)||!array_is_list($aIds)||count($aIds)>10000||!is_string($sTitle)||
     trim($sTitle)===''||mb_strlen($sTitle)>255||!is_bool($bShare)||!is_bool($bRemoved)||
     ($sDescription!==null&&(!is_string($sDescription)||mb_strlen($sDescription)>12000))||
     ($sNotes!==null&&(!is_string($sNotes)||mb_strlen($sNotes)>12000)))
   return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment selection.')],400);
  $aFile=$this->row($sType==='document'?'hc_familytree_documents':'hc_familytree_research',(int)$aBody['id']);
  if(!$aFile||(int)$aFile['tree_id']!==$nTreeId||($sType==='media'&&$aFile['entity_type']!=='media'))return $this->deny();
  if($sType==='document'&&($aFile['document_type']??'')==='person_photo'&&PhotoBinaryStorage::parts(ltrim((string)($aFile['file_path']??''),'/'))!==null)
   return new DataResponse(['error'=>$this->oL10n->t('Use the person photo gallery to remove photographs.')],409);
  $sUid=(string)($aFile['stable_id']??'');
  if(!preg_match('/^[a-f0-9]{32}$/D',$sUid))return new DataResponse(['error'=>'Invalid file identity.'],409);
  $aPersonUids=[];$bDeceased=true;
  foreach($aIds as $nId){
   if(!NativeArchiveFormat::validId($nId))return new DataResponse(['error'=>'Invalid person ID.'],400);
   $aPerson=$this->row('hc_familytree_people',(int)$nId);
   if(!$aPerson||(int)$aPerson['tree_id']!==$nTreeId||!preg_match('/^[a-f0-9]{32}$/D',(string)($aPerson['stable_id']??'')))return $this->deny();
   $aPersonUids[]=$aPerson['stable_id'];
   if(!NativeArchiveService::confirmedDeceased($aPerson))$bDeceased=false;
  }
  $sHash='';
  if($bShare&&!$bRemoved){
   if(!$aPersonUids||!$bDeceased)return new DataResponse(['error'=>$this->oL10n->t('Research export requires assigned persons with a recorded death date.')],400);
   $sPath=(string)($aFile[$sType==='media'?'media_path':'file_path']??'');
   if(!$sPath||!$this->oTreeMedia->isTreeBound($nTreeId,$sPath)||PhotoBinaryStorage::parts(ltrim($sPath,'/'))!==null)
    return new DataResponse(['error'=>$this->oL10n->t('Only locally stored files are included in ZIP.')],400);
   try{$sBytes=$this->oTreeMedia->read($nTreeId,$this->sUid,$sPath);}
   catch(\Throwable){return new DataResponse(['error'=>$this->oL10n->t('Attachment file is missing.')],404);}
   if(strlen($sBytes)>NativeArchiveFormat::MAX_FILE_BYTES)return new DataResponse(['error'=>$this->oL10n->t('Attachment exceeds the 48 MiB limit.')],413);
   $sHash=hash('sha256',$sBytes);
  }
  $aKey=['tree_id'=>$nTreeId,'origin_key'=>'local_file_curation','entity_type'=>'file_curation','external_id'=>$sType.':'.$sUid];
  $this->oDb->beginTransaction();
  try{
   $aExisting=$this->rows('hc_familytree_research',$aKey);
   $aOld=$aExisting?json_decode((string)$aExisting[0]['payload_json'],true):[];
   $aPayload=['title'=>trim($sTitle),'person_uids'=>array_values(array_unique($aPersonUids)),
    'share_hash'=>$sHash,'removed'=>$bRemoved];
   if($sDescription!==null||isset($aOld['description']))$aPayload['description']=$sDescription??$aOld['description'];
   if($sNotes!==null||isset($aOld['notes']))$aPayload['notes']=$sNotes??$aOld['notes'];
   $aData=['native_id'=>null,'media_path'=>'','payload_json'=>ResearchJournalService::json($aPayload)];
   if($aExisting)$this->update('hc_familytree_research',(int)$aExisting[0]['id'],$aData);
   else $this->insert('hc_familytree_research',$aKey+$aData);
   $this->oDb->commit();
  }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
  return new DataResponse(['ok'=>true]);
 }
 /**
 * @brief Získá výzkumný deník a související úkoly, hledání a důkazy rodokmenu.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return DataResponse HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */

 /**
  * @brief Uloží pracovní přiřazení osob k existujícímu záznamu deníku bez změny původního obsahu.
  * @param int $nTreeId ID rodokmenu.
  * @return DataResponse Stav operace; null v person_ids obnoví původní vazby.
  */
 public function setJournalPersons(int $nTreeId):DataResponse{
  if(!$this->can($nTreeId,true))return $this->deny();
  $aBody=$this->body();
  $sKind=$aBody['kind']??'';
  $aTables=['archive'=>'hc_familytree_research','tasks'=>'hc_familytree_research_tasks','searches'=>'hc_familytree_search_log','evidence'=>'hc_familytree_evidence'];
  if(!is_string($sKind)||!isset($aTables[$sKind])||!NativeArchiveFormat::validId($aBody['id']??null)||!array_key_exists('person_ids',$aBody))
   return new DataResponse(['error'=>'Invalid journal selection.'],400);
  $aIds=$aBody['person_ids'];
  if($aIds!==null&&(!is_array($aIds)||!array_is_list($aIds)||count($aIds)>10000))
   return new DataResponse(['error'=>'Invalid person selection.'],400);
  $aRow=$this->row($aTables[$sKind],(int)$aBody['id']);
  if(!$aRow||(int)$aRow['tree_id']!==$nTreeId)return $this->deny();
  if($sKind==='archive'&&in_array($aRow['entity_type'],['import_report','package','claim_review','file_curation','journal_person_links','persons','media','relationship_display','parent_verification','partner_verification'],true))
   return new DataResponse(['error'=>'This record cannot be reassigned.'],400);
  $sUid=(string)($aRow['stable_id']??'');
  if(!preg_match('/^[a-f0-9]{32}$/D',$sUid))return new DataResponse(['error'=>'Invalid record identity.'],409);
  $aUids=[];
  foreach($aIds??[] as $nId){
   if(!NativeArchiveFormat::validId($nId))return new DataResponse(['error'=>'Invalid person ID.'],400);
   $aPerson=$this->row('hc_familytree_people',(int)$nId);
   if(!$aPerson||(int)$aPerson['tree_id']!==$nTreeId||!preg_match('/^[a-f0-9]{32}$/D',(string)($aPerson['stable_id']??'')))return $this->deny();
   $aUids[]=$aPerson['stable_id'];
  }
  $aKey=['tree_id'=>$nTreeId,'origin_key'=>'local_journal_person_links','entity_type'=>'journal_person_links','external_id'=>$sKind.':'.$sUid];
  $aData=['native_id'=>null,'media_path'=>'','payload_json'=>ResearchJournalService::json(['person_uids'=>array_values(array_unique($aUids))])];
  $this->oDb->beginTransaction();
  try{
   $aExisting=$this->rows('hc_familytree_research',$aKey);
   if($aIds===null){foreach($aExisting as $aLink)$this->delete('hc_familytree_research',(int)$aLink['id']);}
   elseif($aExisting)$this->update('hc_familytree_research',(int)$aExisting[0]['id'],$aData);
   else $this->insert('hc_familytree_research',$aKey+$aData);
   $this->oDb->commit();
  }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
  return new DataResponse(['ok'=>true]);
 }
 public function journal(int $nTreeId):DataResponse{if(!$this->can($nTreeId))return $this->deny();return new DataResponse($this->oJournal->journal($nTreeId));}
 /**
 * @brief Exportuje journal výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return Response HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
 public function exportJournal(int $nTreeId):Response {
  if(!$this->can($nTreeId))return $this->deny();
  $oTree=$this->row('hc_familytree_trees',$nTreeId);
  try{
   $oDocument=ResearchJournalInterchange::export(
    (string)$oTree['stable_id'],
    $this->oJournal->rows('hc_familytree_research_tasks',$nTreeId),
    $this->oJournal->rows('hc_familytree_search_log',$nTreeId),
    $this->oJournal->rows('hc_familytree_evidence',$nTreeId)
   );
   $sJson=json_encode($oDocument,JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
   return new \OCP\AppFramework\Http\DataDisplayResponse($sJson,200,[
    'Content-Type'=>'application/json; charset=utf-8',
    'Content-Disposition'=>'attachment; filename="hc-familytree-journal-'.$nTreeId.'-'.gmdate('Ymd-His').'.json"',
    'Cache-Control'=>'private, no-store','X-Content-Type-Options'=>'nosniff'
   ]);
  }catch(\InvalidArgumentException|\JsonException $oError){return new JSONResponse(['error'=>$oError->getMessage()],422);}
 }
 /**
 * @brief Importuje journal preview výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return Response HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
 public function importJournalPreview(int $nTreeId):Response {
  if(!$this->can($nTreeId,true))return $this->deny();
  $oDocument=$this->oRequest->getParam('document',null);
  if(!is_array($oDocument))return new JSONResponse(['error'=>'Valid journal JSON is missing.'],400);
  try{
   $oReport=$this->oJournalImport->inspect($nTreeId,$oDocument);
   unset($oReport['items']);
   $oReport['sha256']=hash('sha256',ResearchJournalService::json($oDocument));
   return new DataResponse($oReport);
  }catch(\InvalidArgumentException $oError){return new JSONResponse(['error'=>$oError->getMessage()],400);}
 }
 /**
 * @brief Importuje journal apply výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return Response HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
 public function importJournalApply(int $nTreeId):Response {
  if(!$this->can($nTreeId,true))return $this->deny();
  $oDocument=$this->oRequest->getParam('document',null);
  $sSha=(string)$this->oRequest->getParam('preview_sha256','');
  if(!is_array($oDocument)||!preg_match('/^[0-9a-f]{64}$/D',$sSha)||!hash_equals(hash('sha256',ResearchJournalService::json($oDocument)),$sSha))
   return new JSONResponse(['error'=>'File was not validated or has changed since preview.'],409);
  try{return new DataResponse($this->oJournalImport->apply($nTreeId,$oDocument,$this->sUid));}
  catch(\InvalidArgumentException $oError){return new JSONResponse(['error'=>$oError->getMessage()],400);}
 }

 /**
 * @brief Vytvoří textovou reprezentaci výzkumného deníku pro zobrazení nebo export.
 * @param array $aBody Vstupní parametr „body“ pro operaci journalText.
 * @param string $sKey Vstupní parametr „key“ pro operaci journalText.
 * @param int $nMax Vstupní parametr „max“ pro operaci journalText.
 * @return string Výsledný text nebo přenosová reprezentace dat.
 */
 private function journalText(array $aBody,string $sKey,int $nMax=2000):string{return mb_substr(trim((string)($aBody[$sKey]??'')),0,$nMax);}
 /**
 * @brief Prověří, zda adresa použitá ve výzkumném deníku splňuje pravidla bezpečného odkazu.
 * @param string $sUrl Vstupní parametr „url“ pro operaci validJournalUrl.
 * @return bool True při splnění podmínky, jinak false.
 */
 private function validJournalUrl(string $sUrl):bool{return $sUrl===''||(strlen($sUrl)<=1024&&filter_var($sUrl,FILTER_VALIDATE_URL)!==false&&in_array(strtolower(parse_url($sUrl,PHP_URL_SCHEME)??''),['https','http'],true));}
 /**
 * @brief Vytvoří journal task výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
 public function createJournalTask(int $nTreeId):DataResponse{
  if(!$this->can($nTreeId,true))return $this->deny();$aB=$this->body();$sTitle=$this->journalText($aB,'title',255);
  if($sTitle==='')return new DataResponse(['error'=>'Research task title is required.'],400);
  $sStatus=(string)($aB['status']??'planned');if(!in_array($sStatus,['planned','in_progress','waiting_verify','done','rejected'],true))return new DataResponse(['error'=>'Invalid task status.'],400);
  $oPriority=(string)($aB['priority']??'normal');if(!in_array($oPriority,['low','normal','high'],true))return new DataResponse(['error'=>'Invalid priority.'],400);
  $nNow=time();$sUid=ResearchJournalService::uid();$nId=$this->oJournal->insert('hc_familytree_research_tasks',[
   'tree_id'=>$nTreeId,'stable_id'=>$sUid,'title'=>$sTitle,'status'=>$sStatus,'priority'=>$oPriority,
   'hypothesis'=>$this->journalText($aB,'hypothesis',12000),'next_action'=>$this->journalText($aB,'next_action',12000),
   'person_refs_json'=>'[]','created_by'=>$this->sUid,'updated_by'=>$this->sUid,'created_at'=>$nNow,'updated_at'=>$nNow]);
  $oRow=$this->oJournal->row('hc_familytree_research_tasks',$nId);$this->oJournal->audit($nTreeId,'research_task',$sUid,'create',$this->sUid,null,$oRow);return new DataResponse($oRow);
 }
 /**
 * @brief Aktualizuje journal task výzkumného deníku se zachováním původních tvrzení a auditní historie.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
 public function updateJournalTask(int $nId):DataResponse{
  $oOld=$this->oJournal->row('hc_familytree_research_tasks',$nId);if(!$oOld||!$this->can((int)$oOld['tree_id'],true))return $this->deny();$aB=$this->body();
  $aFields=[];foreach(['title','hypothesis','next_action'] as $oF)if(array_key_exists($oF,$aB))$aFields[$oF]=$this->journalText($aB,$oF,$oF==='title'?255:12000);
  if(isset($aFields['title'])&&$aFields['title']==='')return new DataResponse(['error'=>'Empty task title.'],400);
  foreach(['status'=>['planned','in_progress','waiting_verify','done','rejected'],'priority'=>['low','normal','high']] as $oF=>$bAllowed)if(array_key_exists($oF,$aB)){if(!in_array($aB[$oF],$bAllowed,true))return new DataResponse(['error'=>'Invalid value: '.$oF],400);$aFields[$oF]=$aB[$oF];}
  $aFields['updated_by']=$this->sUid;$aFields['updated_at']=time();$this->oJournal->update('hc_familytree_research_tasks',$nId,$aFields);
  $oRow=$this->oJournal->row('hc_familytree_research_tasks',$nId);$this->oJournal->audit((int)$oOld['tree_id'],'research_task',(string)$oOld['stable_id'],'update',$this->sUid,$oOld,$oRow);return new DataResponse($oRow);
 }
 /**
 * @brief Přidá search log používané v GenealogyService.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
 public function addSearchLog(int $nTreeId):DataResponse{
  if(!$this->can($nTreeId,true))return $this->deny();$aB=$this->body();$oQuery=$this->journalText($aB,'query_text',16000);
  if($oQuery==='')return new DataResponse(['error'=>'Search description is required.'],400);
  $oOutcome=(string)($aB['outcome']??'unverified');if(!in_array($oOutcome,['unverified','no_result','candidate','found','rejected'],true))return new DataResponse(['error'=>'Invalid search outcome.'],400);
  $sUrl=$this->journalText($aB,'source_url',1024);if(!$this->validJournalUrl($sUrl))return new DataResponse(['error'=>'Invalid source URL.'],400);
  $sTaskUid=$this->journalText($aB,'task_uid',64);
  if($sTaskUid!==''&&!$this->journalUidExists('hc_familytree_research_tasks',$nTreeId,$sTaskUid))return new DataResponse(['error'=>'Task does not belong to this family tree.'],400);
  $sUid=ResearchJournalService::uid();$nId=$this->oJournal->insert('hc_familytree_search_log',[
   'tree_id'=>$nTreeId,'stable_id'=>$sUid,'task_uid'=>$sTaskUid,'query_text'=>$oQuery,'source_url'=>$sUrl,
   'outcome'=>$oOutcome,'notes'=>$this->journalText($aB,'notes',16000),'actor_uid'=>$this->sUid,'created_at'=>time()]);
  $oRow=$this->oJournal->row('hc_familytree_search_log',$nId);$this->oJournal->audit($nTreeId,'search_log',$sUid,'create',$this->sUid,null,$oRow);return new DataResponse($oRow);
 }
 /**
 * @brief Zjistí, zda identifikátor položky výzkumného deníku již existuje.
 * @param string $sTable Název databázové tabulky.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @param string $sUid Stabilní identifikátor uživatele nebo záznamu.
 * @return bool True při splnění podmínky, jinak false.
 */
 private function journalUidExists(string $sTable,int $nTreeId,string $sUid):bool{
  foreach($this->oJournal->rows($sTable,$nTreeId) as $oR)if(($oR['stable_id']??'')===$sUid)return true;return false;
 }
 /**
 * @brief Přidá evidence používané v GenealogyService.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
 public function addEvidence(int $nTreeId):DataResponse{
  if(!$this->can($nTreeId,true))return $this->deny();$aB=$this->body();$sStatus=(string)($aB['status']??'candidate');
  if(!in_array($sStatus,['candidate','transcribed','verified','rejected'],true))return new DataResponse(['error'=>'Invalid evidence status.'],400);
  $sUrl=$this->journalText($aB,'source_url',1024);if(!$this->validJournalUrl($sUrl))return new DataResponse(['error'=>'Invalid archive URL.'],400);
  $sTaskUid=$this->journalText($aB,'task_uid',64);if($sTaskUid!==''&&!$this->journalUidExists('hc_familytree_research_tasks',$nTreeId,$sTaskUid))return new DataResponse(['error'=>'Task is not in this family tree.'],400);
  $sUid=ResearchJournalService::uid();$nId=$this->oJournal->insert('hc_familytree_evidence',[
   'tree_id'=>$nTreeId,'stable_id'=>$sUid,'task_uid'=>$sTaskUid,'status'=>$sStatus,
   'archive'=>$this->journalText($aB,'archive',255),'signature'=>$this->journalText($aB,'signature',128),
   'source_url'=>$sUrl,'image_number'=>$this->journalText($aB,'image_number',64),
   'transcription'=>$this->journalText($aB,'transcription',20000),'notes'=>$this->journalText($aB,'notes',16000),
   'confidence_label'=>$this->journalText($aB,'confidence_label',32),'metadata_json'=>'{}',
   'created_by'=>$this->sUid,'created_at'=>time(),'updated_at'=>time()]);
  $oRow=$this->oJournal->row('hc_familytree_evidence',$nId);$this->oJournal->audit($nTreeId,'evidence',$sUid,'create',$this->sUid,null,$oRow);return new DataResponse($oRow);
 }
 /**
 * @brief Přidá proposal používané v GenealogyService.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
 public function addProposal(int $nTreeId):DataResponse{
  if(!$this->can($nTreeId,true))return $this->deny();$aB=$this->body();
  if(($aB['target_type']??'')!=='person')return new DataResponse(['error'=>'Only person-detail changes can be proposed at present.'],400);
  $sUid=$this->journalText($aB,'target_uid',64);$oPerson=null;
  foreach($this->rows('hc_familytree_people',['tree_id'=>$nTreeId]) as $oRow)if((string)$oRow['stable_id']===$sUid){$oPerson=$oRow;break;}
  if(!$oPerson)return new DataResponse(['error'=>'Target person does not exist.'],400);
  $sField=(string)($aB['field']??'');$bAllowed=['given_name','surname','birth_surname','birth_date','death_date','birth_place','death_place','occupation','notes'];
  if(!in_array($sField,$bAllowed,true))return new DataResponse(['error'=>'Disallowed proposal field.'],400);
  $oAfter=$this->journalText($aB,'value',$sField==='notes'?16000:255);
  $sEvidenceUid=$this->journalText($aB,'evidence_uid',64);
  if($sEvidenceUid!==''&&!$this->journalUidExists('hc_familytree_evidence',$nTreeId,$sEvidenceUid))return new DataResponse(['error'=>'Evidence does not belong to this family tree.'],400);
  $oChange=[$sField=>['before'=>(string)($oPerson[$sField]??''),'after'=>$oAfter]];
  $sNewUid=ResearchJournalService::uid();$nId=$this->oJournal->insert('hc_familytree_proposals',[
   'tree_id'=>$nTreeId,'stable_id'=>$sNewUid,'target_type'=>'person','target_uid'=>$sUid,
   'changes_json'=>ResearchJournalService::json($oChange),'evidence_uid'=>$sEvidenceUid,'status'=>'pending',
   'reason'=>$this->journalText($aB,'reason',3000),'created_by'=>$this->sUid,'reviewer_uid'=>'',
   'created_at'=>time(),'reviewed_at'=>0]);
  $oRow=$this->oJournal->row('hc_familytree_proposals',$nId);$this->oJournal->audit($nTreeId,'proposal',$sNewUid,'create',$this->sUid,null,$oRow);return new DataResponse($oRow);
 }
 /**
 * @brief Provede kontrolované vyhodnocení návrhu změny genealogického tvrzení.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
 public function reviewProposal(int $nId):DataResponse{
  $oProposal=$this->oJournal->row('hc_familytree_proposals',$nId);if(!$oProposal||!$this->can((int)$oProposal['tree_id'],true))return $this->deny();
  $oDecision=(string)$this->oRequest->getParam('decision','');if(!in_array($oDecision,['approve','postpone','reject'],true))return new DataResponse(['error'=>'Invalid decision.'],400);
  if($oProposal['status']!=='pending')return new DataResponse(['error'=>'Proposal has already been resolved.'],409);
  $nTreeId=(int)$oProposal['tree_id'];$aChanges=json_decode((string)$oProposal['changes_json'],true);
  $oPerson=null;foreach($this->rows('hc_familytree_people',['tree_id'=>$nTreeId]) as $oRow)if((string)$oRow['stable_id']===(string)$oProposal['target_uid']){$oPerson=$oRow;break;}
  if(!$oPerson)return new DataResponse(['error'=>'Person no longer exists.'],409);
  $oNewData=[];
  foreach($aChanges as $sField=>$oDiff){if(!in_array($sField,['given_name','surname','birth_surname','birth_date','death_date','birth_place','death_place','occupation','notes'],true)||!is_array($oDiff)||!array_key_exists('after',$oDiff))return new DataResponse(['error'=>'Invalid proposal.'],400);
   if((string)($oPerson[$sField]??'')!==(string)$oDiff['before'])return new DataResponse(['error'=>'Person has changed since the proposal. Create a new proposal.'],409);
   $oNewData[$sField]=(string)$oDiff['after'];
  }
  if($oDecision==='approve'){
   $sEvidenceUid=(string)($oProposal['evidence_uid']??'');$bVerified=false;
   foreach($this->oJournal->rows('hc_familytree_evidence',$nTreeId) as $oEv)if($oEv['stable_id']===$sEvidenceUid && $oEv['status']==='verified')$bVerified=true;
   if(!$bVerified)return new DataResponse(['error'=>'Approval requires linked verified evidence.'],422);
  }
  $this->oDb->beginTransaction();
  try{
   if($oDecision==='approve')$this->update('hc_familytree_people',(int)$oPerson['id'],$oNewData);
   $this->oJournal->update('hc_familytree_proposals',$nId,['status'=>['approve'=>'approved','postpone'=>'postponed','reject'=>'rejected'][$oDecision],'reviewer_uid'=>$this->sUid,'reviewed_at'=>time()]);
   $oAfter=$this->oJournal->row('hc_familytree_proposals',$nId);
   $this->oJournal->audit($nTreeId,'proposal',(string)$oProposal['stable_id'],'review',$this->sUid,$oProposal,$oAfter,$oDecision);
   $this->oDb->commit();
  }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
  return new DataResponse($oAfter);
 }
 /**
 * @brief Vrátí zpět history používané v GenealogyService.
 * @param int $nId Identifikátor konkrétního záznamu v databázi.
 * @return DataResponse HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
 public function revertHistory(int $nId):DataResponse{
  $oEvent=$this->oJournal->row('hc_familytree_history',$nId);if(!$oEvent||!$this->can((int)$oEvent['tree_id'],true))return $this->deny();
  if($oEvent['action']==='delete'&&$oEvent['entity_type']==='hc_familytree_relations')return $this->restoreDeletedRelation($oEvent);
  if($oEvent['action']!=='update'||$oEvent['entity_type']!=='hc_familytree_people')return new DataResponse(['error'=>'Only updates to person details can be reverted.'],422);
  $oBefore=json_decode((string)$oEvent['before_json'],true);$oAfter=json_decode((string)$oEvent['after_json'],true);
  if(!is_array($oBefore)||!is_array($oAfter))return new DataResponse(['error'=>'History record does not contain complete values.'],422);
  $nTarget=null;foreach($this->rows('hc_familytree_people',['tree_id'=>$oEvent['tree_id']]) as $oRow)if((string)$oRow['stable_id']===(string)$oEvent['entity_uid']){$nTarget=$oRow;break;}
  if(!$nTarget)return new DataResponse(['error'=>'Original person no longer exists.'],409);
  $aFields=['given_name','surname','birth_surname','birth_date','death_date','birth_place','death_place','occupation','notes','gender','is_living'];$aChanges=[];
  foreach($aFields as $sField)if(($oBefore[$sField]??null)!==($oAfter[$sField]??null)){
   if((string)($nTarget[$sField]??'')!==(string)($oAfter[$sField]??''))return new DataResponse(['error'=>'Person values have changed; automatic reversal would be unsafe.'],409);
   $aChanges[$sField]=$oBefore[$sField];
  }
  if(!$aChanges)return new DataResponse(['error'=>'Record has no reversible values.'],422);
  $this->oDb->beginTransaction();try{$this->update('hc_familytree_people',(int)$nTarget['id'],$aChanges);$this->oJournal->audit((int)$oEvent['tree_id'],'hc_familytree_people',(string)$oEvent['entity_uid'],'revert',$this->sUid,$nTarget,$this->row('hc_familytree_people',(int)$nTarget['id']),'Revert history #'.$nId);$this->oDb->commit();}catch(\Throwable $oE){$this->oDb->rollBack();throw $oE;}
  return new DataResponse(['ok'=>true]);
 }
 /**
  * @brief Obnoví konkrétní odstraněnou vazbu z neměnného auditu, nikdy nepřepíše jinou vazbu.
  * @param array $aEvent Audit odstranění v oprávněném stromu.
  * @return DataResponse Výsledek, případně konflikt a počty obnovitelných důkazů.
  */
 private function restoreDeletedRelation(array $aEvent):DataResponse{
  $nTreeId=(int)$aEvent['tree_id'];$nAuditId=(int)$aEvent['id'];
  $aBefore=json_decode((string)($aEvent['before_json']??''),true);
  $sUid=(string)$aEvent['entity_uid'];
  if(!is_array($aBefore)||(int)($aBefore['tree_id']??0)!==$nTreeId||($aBefore['stable_id']??'')!==$sUid||!preg_match('/^[a-f0-9]{32}$/D',$sUid)||
     !in_array($aBefore['type']??'',['parent','partner','godparent','foster'],true))
   return new DataResponse(['error'=>$this->oL10n->t('Original relationship identity cannot be verified.')],409);
  $nOld=(int)($aBefore['id']??0);$nFirst=(int)($aBefore['person1_id']??0);$nSecond=(int)($aBefore['person2_id']??0);$sType=$aBefore['type'];
  $aSnapshot=$aBefore['_restore']??null;
  $this->oDb->beginTransaction();
  try{
   $aHistory=$this->rows('hc_familytree_history',['tree_id'=>$nTreeId],true);
   $aLatest=[];$aPersonIdentity=[];$aDetach=[];
   foreach($aHistory as $aAudit){
    $nEventId=(int)$aAudit['id'];
    $sEntity=(string)$aAudit['entity_type'];$sEntityUid=(string)$aAudit['entity_uid'];
    $aLatest[$sEntity.'/'.$sEntityUid]=$nEventId;
    if($sEntity==='hc_familytree_relations'&&$sEntityUid===$sUid&&$nEventId>$nAuditId)
     throw new \InvalidArgumentException('This relationship has already changed since its deletion.');
    if($sEntity==='hc_familytree_people'&&$nEventId<$nAuditId){
     $aOldPerson=json_decode((string)($aAudit['after_json']??$aAudit['before_json']??''),true);
     if(is_array($aOldPerson)&&(int)($aOldPerson['tree_id']??0)===$nTreeId&&($aOldPerson['stable_id']??'')===$sEntityUid)
      $aPersonIdentity[(int)$aOldPerson['id']]=$aAudit['action']==='delete'?'':$sEntityUid;
    }
    if($sEntity==='hc_familytree_research'&&$nEventId>$nAuditId&&$aAudit['action']==='update'){
     $aOld=json_decode((string)($aAudit['before_json']??''),true);$aNew=json_decode((string)($aAudit['after_json']??''),true);
     if(is_array($aOld)&&is_array($aNew)&&(int)($aOld['tree_id']??0)===$nTreeId&&(int)($aOld['native_id']??0)===$nOld&&
        ($aNew['native_id']??null)===null&&($aOld['payload_json']??null)===($aNew['payload_json']??null)&&
        in_array($aOld['entity_type']??'',['relationships','parent_verification','partner_verification','relationship_display'],true))
      $aDetach[$sEntityUid]=['audit'=>$nEventId,'row'=>$aNew];
    }
   }
   $aFirst=$this->row('hc_familytree_people',$nFirst);$aSecond=$this->row('hc_familytree_people',$nSecond);
   if(!$aFirst||!$aSecond||$nFirst===$nSecond||(int)$aFirst['tree_id']!==$nTreeId||(int)$aSecond['tree_id']!==$nTreeId||
      ($aFirst['stable_id']??'')!==($aSnapshot['person1_uid']??$aPersonIdentity[$nFirst]??null)||
      ($aSecond['stable_id']??'')!==($aSnapshot['person2_uid']??$aPersonIdentity[$nSecond]??null))
    throw new \InvalidArgumentException('Original relationship people no longer exist or their identity cannot be verified.');
   $aParents=[];$aChildren=[];
   foreach($this->rows('hc_familytree_relations',['tree_id'=>$nTreeId]) as $aRelation){
    $nA=(int)$aRelation['person1_id'];$nB=(int)$aRelation['person2_id'];
    if(($aRelation['stable_id']??'')===$sUid||($aRelation['type']===$sType&&(($nA===$nFirst&&$nB===$nSecond)||($sType==='partner'&&$nA===$nSecond&&$nB===$nFirst))))
     throw new \InvalidArgumentException('This relationship already exists. No data was replaced.');
    if($aRelation['type']==='parent'){
     if($nB===$nSecond)$aParents[$nA]=true;
     $aChildren[$nA][]=$nB;
    }
   }
   if($sType==='parent'){
    if(count($aParents)>=2)throw new \InvalidArgumentException('The person already has two other parents. No existing parent was replaced.');
    $aQueue=[$nSecond];$aVisited=[$nSecond=>true];
    for($nIndex=0;$nIndex<count($aQueue);$nIndex++)foreach($aChildren[$aQueue[$nIndex]]??[] as $nChild)
     if(!isset($aVisited[$nChild])){$aVisited[$nChild]=true;$aQueue[]=$nChild;}
    if(isset($aVisited[$nFirst]))throw new \InvalidArgumentException('A parent cannot be this person’s descendant.');
   }
   // Číselné ID je nové, trvalé UID zůstává stejné.
   $nNew=$this->insert('hc_familytree_relations',['tree_id'=>$nTreeId,'person1_id'=>$nFirst,'person2_id'=>$nSecond,'type'=>$sType,
    'stable_id'=>$sUid,'start_date'=>(string)($aBefore['start_date']??''),'end_date'=>(string)($aBefore['end_date']??''),'notes'=>$aBefore['notes']??'']);
   $nResearch=0;$nDocuments=0;$nSkipped=0;
   foreach($this->rows('hc_familytree_research',['tree_id'=>$nTreeId]) as $aRow){
    $sResearchUid=(string)$aRow['stable_id'];$aDetached=$aDetach[$sResearchUid]??null;
    if(!$aDetached)continue;
    if(($aLatest['hc_familytree_research/'.$sResearchUid]??0)!==$aDetached['audit']||$aRow!=$aDetached['row']||!empty($aRow['native_id'])){$nSkipped++;continue;}
    if($aRow['entity_type']!=='relationships'&&(!in_array($aRow['entity_type'],[$sType==='partner'?'partner_verification':'parent_verification','relationship_display'],true)||$aRow['external_id']!==$sUid)){$nSkipped++;continue;}
    $this->update('hc_familytree_research',(int)$aRow['id'],['native_id'=>$nNew]);$nResearch++;
   }
   foreach(array_unique(is_array($aSnapshot['documents']??null)?$aSnapshot['documents']:[]) as $sDocumentUid){
    $aDocuments=$this->rows('hc_familytree_documents',['tree_id'=>$nTreeId,'stable_id'=>$sDocumentUid]);
    if(count($aDocuments)!==1){$nSkipped++;continue;}
    $this->insert('hc_familytree_doc_links',['tree_id'=>$nTreeId,'document_id'=>(int)$aDocuments[0]['id'],'link_type'=>'relation','target_id'=>$nNew]);$nDocuments++;
   }
   $this->oJournal->audit($nTreeId,'hc_familytree_relations',$sUid,'restore',$this->sUid,$aBefore,$this->row('hc_familytree_relations',$nNew),'Restore history #'.$nAuditId);
   $this->oDb->commit();
   return new DataResponse(['ok'=>true,'relationship_id'=>$nNew,'research_restored'=>$nResearch,'documents_restored'=>$nDocuments,'skipped'=>$nSkipped,'legacy_documents_unknown'=>!is_array($aSnapshot)]);
  }catch(\InvalidArgumentException $oError){$this->oDb->rollBack();return new DataResponse(['error'=>$this->oL10n->t($oError->getMessage())],409);}
  catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
 }

 /**
  * @brief Uloží pracovní vyřízení badatelského tvrzení bez změny jeho původního obsahu nebo jistoty.
  * @param int $nId ID archivovaného tvrzení.
  * @return DataResponse Výsledek posouzení.
  */
 public function reviewResearchClaim(int $nId):DataResponse{
  $aFact=$this->row('hc_familytree_research',$nId);
  if(!$aFact||$aFact['entity_type']!=='research_facts'||!$this->can((int)$aFact['tree_id'],true))return $this->deny();
  $aBody=$this->body();$sStatus=$aBody['status']??'';
  if(!in_array($sStatus,['pending','resolved'],true))return new DataResponse(['error'=>'Invalid claim review status.'],400);
  $nTreeId=(int)$aFact['tree_id'];
  $aFactData=json_decode((string)$aFact['payload_json'],true);
  if(!is_array($aFactData))return new DataResponse(['error'=>'Invalid research claim.'],422);
  if(!is_array($aBody['fact']??null)||$aBody['fact']!==$aFactData)return new DataResponse(['error'=>$this->oL10n->t('Research claim changed. Reload the person.')],409);
  $aKey=['tree_id'=>$nTreeId,'origin_key'=>$aFact['origin_key'],'entity_type'=>'claim_review','external_id'=>$aFact['external_id']];
  $aData=['native_id'=>null,'payload_json'=>ResearchJournalService::json(['status'=>$sStatus,'fact'=>$aFactData,'reviewed_by'=>$this->sUid,'reviewed_at'=>time()]),'media_path'=>''];
  $this->oDb->beginTransaction();
  try{
   $aExisting=$this->rows('hc_familytree_research',$aKey);
   if($aExisting)$this->update('hc_familytree_research',(int)$aExisting[0]['id'],$aData);
   else $this->insert('hc_familytree_research',$aKey+$aData);
   $this->oDb->commit();
  }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
  return new DataResponse(['ok'=>true,'status'=>$sStatus]);
 }

 /**
 * @brief Načte nebo sestaví údaje osoby pro genealogické operace.
 * @param array $aB Vstupní parametr „b“ pro operaci personData.
 * @return array Strukturované výsledky operace; u volitelného návratu může být null.
 */
 private function personData(array $aB):array{$oD=[];foreach(['given_name','surname','birth_surname','gender','birth_date','death_date','birth_place','death_place','occupation','photo_url','notes','title_prefix','title_suffix','baptism_date','baptism_place','religion','emails'] as $nK)$oD[$nK]=(string)($aB[$nK]??'');$oD['is_living']=!empty($aB['is_living'])?1:0;return $oD;}
 /**
  * @brief Ověří změny bydlišť, včetně příslušnosti existující události ke konkrétní osobě a stromu.
  * @param array $aBody Údaje z formuláře; starší klient bez pole residences nic nemění.
  * @param int $nTreeId ID stromu.
  * @param int $nPersonId ID osoby; nula při zakládání.
  * @return array Ověřené nové a upravované adresy bez odstranění stávajících událostí.
  */
 private function residenceChanges(array $aBody, int $nTreeId, int $nPersonId = 0): array {
  if(!array_key_exists('residences',$aBody))return [];
  $aRows=$aBody['residences'];
  if(!is_array($aRows)||!array_is_list($aRows)||count($aRows)>250)throw new \InvalidArgumentException('Invalid residence data.');
  $aChanges=[];$aSeen=[];
  foreach($aRows as $oRow){
   if(!is_array($oRow)||!is_string($oRow['place']??null)||!is_string($oRow['event_date']??null))
    throw new \InvalidArgumentException('Invalid residence data.');
   $nId=filter_var($oRow['id']??0,FILTER_VALIDATE_INT,['options'=>['min_range'=>0]]);
   $sPlace=trim($oRow['place']);$sDate=trim($oRow['event_date']);
   if($nId===false||$sPlace===''||mb_strlen($sPlace,'UTF-8')>255||mb_strlen($sDate,'UTF-8')>255)
    throw new \InvalidArgumentException('Invalid residence data.');
   if($nId){
    $oEvent=$this->row('hc_familytree_events',$nId);
    if(!$nPersonId||isset($aSeen[$nId])||!$oEvent||(int)$oEvent['person_id']!==$nPersonId
     ||(int)$oEvent['tree_id']!==$nTreeId||!in_array($oEvent['type'],['resi','residence'],true))
     throw new \InvalidArgumentException('Invalid residence data.');
    $aSeen[$nId]=true;
   }
   $aChange=['id'=>$nId,'place'=>$sPlace,'event_date'=>$sDate];
   if(array_key_exists('description',$oRow)){
    if(!is_string($oRow['description'])||mb_strlen($oRow['description'],'UTF-8')>8192)
     throw new \InvalidArgumentException('Invalid residence data.');
    $aChange['description']=$oRow['description'];
   }
   $aChanges[]=$aChange;
  }
  return $aChanges;
 }

 /**
  * @brief Zapíše změny bydlišť ve stejné transakci jako osobu, zachová ID, dokumenty a zdroje.
  * @param array $aChanges Ověřené změny adres.
  * @param int $nTreeId ID stromu.
  * @param int $nPersonId ID osoby.
  * @return void
  */
 private function saveResidences(array $aChanges,int $nTreeId,int $nPersonId):void {
  foreach($aChanges as $oChange){
   $aFields=['place'=>$oChange['place'],'event_date'=>$oChange['event_date']];
   if(array_key_exists('description',$oChange))$aFields['description']=$oChange['description'];
   if($oChange['id'])$this->update('hc_familytree_events',$oChange['id'],$aFields);
   else $this->insert('hc_familytree_events',$aFields+['tree_id'=>$nTreeId,'person_id'=>$nPersonId,
    'type'=>'residence','title'=>'Residence','description'=>'']);
  }
 }

 /**
  * @brief Validuje samostatné historické údaje při sňatku; nemění skutečné rodinné vazby.
  * @param array $aBody Údaje z formuláře osoby.
  * @param int $nTreeId ID stromu.
  * @param int $nPersonId ID osoby; nula při zakládání.
  * @return array Ověřené změny.
  */
 private function marriageDetailChanges(array $aBody,int $nTreeId,int $nPersonId=0):array {
  if(!array_key_exists('marriage_details',$aBody))return [];
  $aRows=$aBody['marriage_details'];
  if(!is_array($aRows)||!array_is_list($aRows)||count($aRows)>250)
   throw new \InvalidArgumentException('Invalid marriage details.');
  $aChanges=[];$aSeen=[];
  foreach($aRows as $oRow){
   if(!is_array($oRow)||!is_string($oRow['status_age']??null)||!is_string($oRow['event_date']??null)||!is_string($oRow['notes']??null))
    throw new \InvalidArgumentException('Invalid marriage details.');
   $nId=filter_var($oRow['id']??0,FILTER_VALIDATE_INT,['options'=>['min_range'=>0]]);
   $sStatus=trim($oRow['status_age']);$sDate=trim($oRow['event_date']);$sNotes=trim($oRow['notes']);
   if($nId===false||$sStatus===''||preg_match('/[\r\n]/',$sStatus)||mb_strlen($sStatus,'UTF-8')>255||mb_strlen($sDate,'UTF-8')>255||mb_strlen($sNotes,'UTF-8')>8192)
    throw new \InvalidArgumentException('Invalid marriage details.');
   if($nId){
    $oEvent=$this->row('hc_familytree_events',$nId);
    if(!$nPersonId||isset($aSeen[$nId])||!$oEvent||(int)$oEvent['person_id']!==$nPersonId||(int)$oEvent['tree_id']!==$nTreeId||$oEvent['type']!=='marriage_details')
     throw new \InvalidArgumentException('Invalid marriage details.');
    $aSeen[$nId]=true;
   }
   $aChanges[]=['id'=>$nId,'event_date'=>$sDate,'description'=>$sStatus.($sNotes!==''?"\n".$sNotes:'')];
  }
  return $aChanges;
 }

 /**
  * @brief Zapíše historické údaje ve společné transakci; zachovává identifikátor a odkazy.
  * @param array $aChanges Ověřené změny.
  * @param int $nTreeId ID stromu.
  * @param int $nPersonId ID osoby.
  * @return void
  */
 private function saveMarriageDetails(array $aChanges,int $nTreeId,int $nPersonId):void {
  foreach($aChanges as $oChange){
   $aFields=['event_date'=>$oChange['event_date'],'description'=>$oChange['description']];
   if($oChange['id'])$this->update('hc_familytree_events',$oChange['id'],$aFields);
   else $this->insert('hc_familytree_events',$aFields+['tree_id'=>$nTreeId,'person_id'=>$nPersonId,
    'type'=>'marriage_details','title'=>'Marriage details','place'=>'']);
  }
 }

  /**
 * @brief Vytvoří person používané v GenealogyService.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function createPerson(int $nTreeId):DataResponse{
   if(!$this->can($nTreeId,true))return $this->deny();
   $aBody=$this->body();
   if(trim((string)($aBody['given_name']??''))===''&&trim((string)($aBody['surname']??''))==='')
    return new DataResponse(['error'=>$this->oL10n->t('Enter a first or last name.')],400);
   try{$aResidences=$this->residenceChanges($aBody,$nTreeId);$aMarriages=$this->marriageDetailChanges($aBody,$nTreeId);}
   catch(\InvalidArgumentException $oError){return new DataResponse(['error'=>$this->oL10n->t($oError->getMessage())],400);}
   $oD=$this->personData($aBody)+['tree_id'=>$nTreeId,'created_at'=>time(),'updated_at'=>time()];
   $this->oDb->beginTransaction();
   try{
    $nId=$this->insert('hc_familytree_people',$oD);
    $this->saveResidences($aResidences,$nTreeId,$nId);
    $this->saveMarriageDetails($aMarriages,$nTreeId,$nId);
    $oTree=$this->row('hc_familytree_trees',$nTreeId);
    if(empty($oTree['root_person_id']))$this->update('hc_familytree_trees',$nTreeId,['root_person_id'=>$nId,'updated_at'=>time()]);
    $this->oDb->commit();
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   return new DataResponse($this->row('hc_familytree_people',$nId));
  }
  /**
 * @brief Aktualizuje person používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function updatePerson(int $nId):DataResponse{
   $oP=$this->row('hc_familytree_people',$nId);
   if(!$oP||!$this->can((int)$oP['tree_id'],true))return $this->deny();
   $aBody=$this->body();
   $oD=$this->personData($aBody);
   foreach(['title_prefix','title_suffix','baptism_date','baptism_place','religion','emails'] as $sField) if (!array_key_exists($sField,$aBody)) unset($oD[$sField]);
   if(trim($oD['given_name'])===''&&trim($oD['surname'])==='')
    return new DataResponse(['error'=>$this->oL10n->t('Enter a first or last name.')],400);
   // CZ: Uložený hlavní portrét spravuje výhradně PhotoController. Starý otevřený
   // formulář nesmí po změně fotografie smazat nebo vrátit původní lokální cestu.
   $sCurrentPhoto=(string)($oP['photo_url']??'');
   if(str_starts_with($sCurrentPhoto,'Rodokmen/'))$oD['photo_url']=$sCurrentPhoto;
   // CZ: Lokální cestu nelze nasadit běžným JSON formulářem; pouze bezpečným
   // uploadem, volbou hlavní fotografie nebo interní obnovou archivu.
   elseif(str_starts_with($oD['photo_url'],'Rodokmen/'))$oD['photo_url']=$sCurrentPhoto;
   $oD['updated_at']=time();
   $this->oDb->beginTransaction();
   try{
    $aResidences=$this->residenceChanges($aBody,(int)$oP['tree_id'],$nId);
    $aMarriages=$this->marriageDetailChanges($aBody,(int)$oP['tree_id'],$nId);
    $this->update('hc_familytree_people',$nId,$oD);
    $this->saveResidences($aResidences,(int)$oP['tree_id'],$nId);
    $this->saveMarriageDetails($aMarriages,(int)$oP['tree_id'],$nId);
    $this->oDb->commit();
   }catch(\InvalidArgumentException $oError){
    $this->oDb->rollBack();
    return new DataResponse(['error'=>$this->oL10n->t($oError->getMessage())],400);
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   return new DataResponse($this->row('hc_familytree_people',$nId));
  }

  /**
 * @brief Vytvoří child používané v GenealogyService.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return DataResponse HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function createChild(int $nTreeId):DataResponse{
   if(!$this->can($nTreeId,true))return $this->deny();
   $aB=$this->body();$oFirst=(int)($aB['parent1_id']??0);$oSecond=(int)($aB['parent2_id']??0);
   $oParent=$this->row('hc_familytree_people',$oFirst);
   if(!$oParent||(int)$oParent['tree_id']!==$nTreeId||$oSecond===$oFirst)return new DataResponse(['error'=>$this->oL10n->t('Invalid parent.')],400);
   if($oSecond){$oOther=$this->row('hc_familytree_people',$oSecond);if(!$oOther||(int)$oOther['tree_id']!==$nTreeId)return new DataResponse(['error'=>$this->oL10n->t('Invalid parent.')],400);}
   $aData=$this->personData($aB);
   if(trim($aData['given_name'])===''&&trim($aData['surname'])==='')return new DataResponse(['error'=>$this->oL10n->t('Enter a first or last name.')],400);
   $nNow=time();$aData+=['tree_id'=>$nTreeId,'created_at'=>$nNow,'updated_at'=>$nNow];
   $this->oDb->beginTransaction();
   try{
    $sChildId=$this->insert('hc_familytree_people',$aData);
    foreach(array_filter([$oFirst,$oSecond]) as $nParentId){
     $this->insert('hc_familytree_relations',['tree_id'=>$nTreeId,'person1_id'=>$nParentId,'person2_id'=>$sChildId,'type'=>'parent','start_date'=>'','end_date'=>'','notes'=>'']);
    }
    $this->oDb->commit();
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   return new DataResponse($this->row('hc_familytree_people',$sChildId));
  }
  /**
   * @brief Vytvoří nového rodiče, potomka nebo partnera v jediné transakci.
   * @param int $nTreeId Identifikátor rodokmenu.
   * @return DataResponse ID nové osoby nebo chyba; žádné přepsání vazeb.
   */
  public function createRelative(int $nTreeId): DataResponse {
   if(!$this->can($nTreeId,true))return $this->deny();
   $aBody=$this->body();
   $nReference=filter_var($aBody['reference_person_id']??null,FILTER_VALIDATE_INT);
   $sKind=$aBody['kind']??'';
   $aInput=$aBody['person']??null;
   $oReference=$nReference?$this->row('hc_familytree_people',$nReference):null;
   if(!$oReference||(int)$oReference['tree_id']!==$nTreeId||!in_array($sKind,['parent','child','partner','godparent','godchild','fosterparent','fosterchild'],true)||!is_array($aInput))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid relationship.')],400);
   foreach(['given_name'=>255,'surname'=>255,'birth_date'=>64,'birth_place'=>255,'gender'=>32] as $sField=>$nLimit){
    if(isset($aInput[$sField])&&(!is_string($aInput[$sField])||strlen($aInput[$sField])>$nLimit))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid relationship.')],400);
   }
   if(!in_array($aInput['gender']??'other',['male','female','other'],true))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid relationship.')],400);
   $aPersonData=$this->personData([
    'given_name'=>trim($aInput['given_name']??''),'surname'=>trim($aInput['surname']??''),
    'birth_date'=>trim($aInput['birth_date']??''),'birth_place'=>trim($aInput['birth_place']??''),
    'gender'=>$aInput['gender']??'other','is_living'=>!empty($aInput['is_living']),
   ]);
   if($aPersonData['given_name']===''&&$aPersonData['surname']==='')
    return new DataResponse(['error'=>$this->oL10n->t('Enter a first or last name.')],400);
   $this->oDb->beginTransaction();
   try{
    if($sKind==='parent'){
     $aParents=[];
     foreach($this->rows('hc_familytree_relations',['tree_id'=>$nTreeId,'type'=>'parent']) as $oRelation){
      if((int)$oRelation['person2_id']===$nReference)$aParents[(int)$oRelation['person1_id']]=true;
     }
     if(count($aParents)>=2){
      $this->oDb->rollBack();
      return new DataResponse(['error'=>$this->oL10n->t('The person already has two other parents. No existing parent was replaced.')],409);
     }
    }
    $nNow=time();
    $nId=$this->insert('hc_familytree_people',$aPersonData+['tree_id'=>$nTreeId,'created_at'=>$nNow,'updated_at'=>$nNow]);
    $bIncoming=in_array($sKind,['parent','godparent','fosterparent'],true);
    $this->insert('hc_familytree_relations',[
     'tree_id'=>$nTreeId,'person1_id'=>$bIncoming?$nId:$nReference,
     'person2_id'=>$bIncoming?$nReference:$nId,'type'=>in_array($sKind,['fosterparent','fosterchild'],true)?'foster':(in_array($sKind,['godparent','godchild'],true)?'godparent':($sKind==='partner'?'partner':'parent')),
     'start_date'=>'','end_date'=>'','notes'=>'',
    ]);
    $this->oDb->commit();
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   return new DataResponse(['id'=>$nId]);
  }

  /**
   * @brief Bezpečně propojí dva sourozence přes jednoho či dva společné rodiče.
   * Nový záznam osoby a všechny rodičovské vazby vzniknou v jedné transakci.
   * Neznámí rodiče se nikdy nedoplňují domněnkou, existující rodiče se nemažou.
   * @param int $nTreeId Identifikátor rodokmenu s oprávněním editora.
   * @return DataResponse Identifikátor sourozence a informace o nových vazbách.
   */
  public function createSibling(int $nTreeId): DataResponse {
   if(!$this->can($nTreeId,true))return $this->deny();
   $aBody=$this->body();
   $nReference=filter_var($aBody['reference_person_id']??null,FILTER_VALIDATE_INT);
   $oReference=$nReference!==false?$this->row('hc_familytree_people',(int)$nReference):null;
   if(!$oReference||(int)$oReference['tree_id']!==$nTreeId)
    return new DataResponse(['error'=>$this->oL10n->t('Person does not belong to this family tree.')],400);
   $aRequested=$aBody['shared_parent_ids']??null;
   if(!is_array($aRequested)||!array_is_list($aRequested)||count($aRequested)<1||count($aRequested)>2)
    return new DataResponse(['error'=>$this->oL10n->t('Select one or two shared parents.')],400);
   $aShared=[];
   foreach($aRequested as $oRawId){
    $nParent=filter_var($oRawId,FILTER_VALIDATE_INT);
    if($nParent===false||$nParent<1||isset($aShared[$nParent]))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid parent.')],400);
    $oParent=$this->row('hc_familytree_people',$nParent);
    if(!$oParent||(int)$oParent['tree_id']!==$nTreeId||$nParent===(int)$nReference)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid parent.')],400);
    $aShared[$nParent]=true;
   }
   $bCreate=($aBody['mode']??'existing')==='new';
   if(!in_array($aBody['mode']??'existing',['new','existing'],true))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid sibling selection.')],400);
   $nSiblingId=0;
   $aPersonData=[];
   if($bCreate){
    $aInput=$aBody['person']??null;
    if(!is_array($aInput))return new DataResponse(['error'=>$this->oL10n->t('Invalid sibling selection.')],400);
    foreach(['given_name'=>255,'surname'=>255,'birth_date'=>64,'gender'=>32] as $sField=>$nLimit){
     if(isset($aInput[$sField])&&(!is_string($aInput[$sField])||strlen($aInput[$sField])>$nLimit))
      return new DataResponse(['error'=>$this->oL10n->t('Invalid sibling selection.')],400);
    }
    if(!in_array($aInput['gender']??'other',['male','female','other'],true))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid sibling selection.')],400);
    $aPersonData=$this->personData([
     'given_name'=>trim($aInput['given_name']??''),
     'surname'=>trim($aInput['surname']??''),
     'birth_date'=>trim($aInput['birth_date']??''),
     'gender'=>$aInput['gender']??'other',
     'is_living'=>!empty($aInput['is_living']),
    ]);
    if($aPersonData['given_name']===''&&$aPersonData['surname']==='')
     return new DataResponse(['error'=>$this->oL10n->t('Enter a first or last name.')],400);
   }else{
    $nExisting=filter_var($aBody['sibling_id']??null,FILTER_VALIDATE_INT);
    $oSibling=$nExisting!==false?$this->row('hc_familytree_people',(int)$nExisting):null;
    if(!$oSibling||(int)$oSibling['tree_id']!==$nTreeId||(int)$nExisting===(int)$nReference)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid sibling selection.')],400);
    $nSiblingId=(int)$nExisting;
    if(isset($aShared[$nSiblingId]))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid parent.')],400);
   }
   // CZ: Obě osoby jsou rovnocenné. Kontrola se provádí před zápisem všech vazeb.
   $aParentRows=$this->rows('hc_familytree_relations',['tree_id'=>$nTreeId,'type'=>'parent']);
   $aTargets=[(int)$nReference];
   if(!$bCreate)$aTargets[]=$nSiblingId;
   foreach($aTargets as $nTargetId){
    $aCurrentParents=[];
    foreach($aParentRows as $oRelation){
     if((int)$oRelation['person2_id']===$nTargetId)$aCurrentParents[(int)$oRelation['person1_id']]=true;
    }
    if(count($aCurrentParents+$aShared)>2)
     return new DataResponse(['error'=>$this->oL10n->t('The person already has two other parents. No existing parent was replaced.')],409);
    // CZ: Nový rodič nesmí být cílovou osobou ani jejím potomkem.
    $aDescendants=[$nTargetId];
    $aVisited=[$nTargetId=>true];
    for($nIndex=0;$nIndex<count($aDescendants);$nIndex++){
     foreach($aParentRows as $oRelation){
      if((int)$oRelation['person1_id']!==$aDescendants[$nIndex])continue;
      $nChild=(int)$oRelation['person2_id'];
      if(!isset($aVisited[$nChild])){$aVisited[$nChild]=true;$aDescendants[]=$nChild;}
     }
    }
    foreach($aShared as $nParentId=>$bPresent){
     if(isset($aVisited[$nParentId]))
      return new DataResponse(['error'=>$this->oL10n->t('A parent cannot be this person’s descendant.')],409);
    }
   }
   $this->oDb->beginTransaction();
   try{
    if($bCreate){
     $nNow=time();
     $aPersonData+=['tree_id'=>$nTreeId,'created_at'=>$nNow,'updated_at'=>$nNow];
     $nSiblingId=$this->insert('hc_familytree_people',$aPersonData);
    }
    $aAdded=[];
    foreach([(int)$nReference,$nSiblingId] as $nTargetId){
     foreach($aShared as $nParentId=>$bPresent){
      $bFound=false;
      foreach($aParentRows as $oRelation){
       if((int)$oRelation['person1_id']===$nParentId&&(int)$oRelation['person2_id']===$nTargetId){$bFound=true;break;}
      }
      if($bFound)continue;
      $this->insert('hc_familytree_relations',[
       'tree_id'=>$nTreeId,'person1_id'=>$nParentId,'person2_id'=>$nTargetId,
       'type'=>'parent','start_date'=>'','end_date'=>'','notes'=>'',
      ]);
      $aAdded[]=$nParentId;
     }
    }
    $this->oDb->commit();
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   return new DataResponse(['id'=>$nSiblingId,'created'=>$bCreate,'added_parent_ids'=>array_values(array_unique($aAdded)),'alreadyExisted'=>!$bCreate&&$aAdded===[]]);
  }
  /**
 * @brief Nastaví parents používané v GenealogyService.
 * @param int $nId Identifikátor konkrétního záznamu v databázi.
 * @return DataResponse HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function setParents(int $nId):DataResponse{
   $oChild=$this->row('hc_familytree_people',$nId);
   if(!$oChild||!$this->can((int)$oChild['tree_id'],true))return $this->deny();
   $nTreeId=(int)$oChild['tree_id'];$aBody=$this->body();
   $oFirst=(int)($aBody['parent1_id']??0);$oSecond=(int)($aBody['parent2_id']??0);
   if($oFirst===0||$oFirst===$oSecond)return new DataResponse(['error'=>$this->oL10n->t('Choose one or two different parents.')],400);
   foreach([$oFirst,$oSecond] as $nParentId){
    if(!$nParentId)continue;
    $oParent=$this->row('hc_familytree_people',$nParentId);
    if($nParentId===$nId||!$oParent||(int)$oParent['tree_id']!==$nTreeId)return new DataResponse(['error'=>$this->oL10n->t('Invalid parent.')],400);
   }
   $aRelations=$this->rows('hc_familytree_relations',['tree_id'=>$nTreeId,'type'=>'parent']);
   $aDescendants=[$nId];
   for($nI=0;$nI<count($aDescendants);$nI++){
    foreach($aRelations as $oRelation){
     if((int)$oRelation['person1_id']!==$aDescendants[$nI])continue;
     $oNext=(int)$oRelation['person2_id'];
     if(!in_array($oNext,$aDescendants,true))$aDescendants[]=$oNext;
    }
   }
   if(in_array($oFirst,$aDescendants,true)||($oSecond&&in_array($oSecond,$aDescendants,true)))return new DataResponse(['error'=>$this->oL10n->t('A parent cannot be this person’s descendant.')],400);
   $oWanted=array_filter([$oFirst,$oSecond]);
   $this->oDb->beginTransaction();
   try{
    foreach($aRelations as $oRelation){
     if((int)$oRelation['person2_id']!==$nId||in_array((int)$oRelation['person1_id'],$oWanted,true))continue;
     $this->delete('hc_familytree_relations',(int)$oRelation['id']);
    }
    foreach($oWanted as $nParentId){
     $bExists=false;
     foreach($aRelations as $oRelation)if((int)$oRelation['person1_id']===$nParentId&&(int)$oRelation['person2_id']===$nId){$bExists=true;break;}
     if(!$bExists)$this->insert('hc_familytree_relations',['tree_id'=>$nTreeId,'person1_id'=>$nParentId,'person2_id'=>$nId,'type'=>'parent','start_date'=>'','end_date'=>'','notes'=>'']);
    }
    $this->oDb->commit();
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   return new DataResponse(['ok'=>true,'person'=>$this->row('hc_familytree_people',$nId)]);
  }
  /**
 * @brief Přesune person používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function movePerson(int $nId):DataResponse{$oP=$this->row('hc_familytree_people',$nId);if(!$oP||!$this->can((int)$oP['tree_id'],true))return $this->deny();$aB=$this->body();$nX=max(-100000,min(100000,(int)($aB['x']??0)));$nY=max(-100000,min(100000,(int)($aB['y']??0)));$this->update('hc_familytree_people',$nId,['layout_x'=>$nX,'layout_y'=>$nY,'updated_at'=>time()]);return new DataResponse($this->row('hc_familytree_people',$nId));}
  /**
 * @brief Přesune people používané v GenealogyService.
 * @param int $nTreeId Jednoznačný identifikátor rodokmenu, k němuž se vztahuje operace.
 * @return DataResponse HTTP odpověď Nextcloudu s daty nebo oznámením chyby.
 */
  public function movePeople(int $nTreeId):DataResponse{
   if(!$this->can($nTreeId,true))return $this->deny();
   $aPositions=$this->body()['positions']??null;
   if(!is_array($aPositions)||!array_is_list($aPositions)||count($aPositions)<2||count($aPositions)>5000)return new DataResponse(['error'=>$this->oL10n->t('Invalid person selection.')],400);
   $bValid=[];
   foreach($aPositions as $oItem){
    if(!is_array($oItem)||!isset($oItem['id'],$oItem['x'],$oItem['y']))return new DataResponse(['error'=>$this->oL10n->t('Invalid person position.')],400);
    $nId=filter_var($oItem['id']??null,FILTER_VALIDATE_INT);
    $nX=filter_var($oItem['x']??null,FILTER_VALIDATE_INT);
    $nY=filter_var($oItem['y']??null,FILTER_VALIDATE_INT);
    if($nId===false||$nId<1||$nX===false||$nY===false||abs($nX)>100000||abs($nY)>100000||isset($bValid[$nId]))return new DataResponse(['error'=>$this->oL10n->t('Invalid person position.')],400);
    $oPerson=$this->row('hc_familytree_people',$nId);
    if(!$oPerson||(int)$oPerson['tree_id']!==$nTreeId)return new DataResponse(['error'=>$this->oL10n->t('Person does not belong to this family tree.')],400);
    $bValid[$nId]=['x'=>$nX,'y'=>$nY];
   }
   $this->oDb->beginTransaction();
   try{foreach($bValid as $nId=>$oPoint)$this->update('hc_familytree_people',$nId,['layout_x'=>$oPoint['x'],'layout_y'=>$oPoint['y'],'updated_at'=>time()]);$this->oDb->commit();}
   catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   return new DataResponse(['ok'=>true,'moved'=>count($bValid)]);
  }
  /**
 * @brief Obnoví layout používané v GenealogyService.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function resetLayout(int $nTreeId):DataResponse{if(!$this->can($nTreeId,true))return $this->deny();$this->oDb->beginTransaction();try{foreach($this->rows('hc_familytree_people',['tree_id'=>$nTreeId]) as $oPerson)if($oPerson['layout_x']!==null||$oPerson['layout_y']!==null)$this->update('hc_familytree_people',(int)$oPerson['id'],['layout_x'=>null,'layout_y'=>null]);$this->oDb->commit();}catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}return new DataResponse(['ok'=>true]);}
  /**
 * @brief Odstraní person používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function deletePerson(int $nId):DataResponse{$oP=$this->row('hc_familytree_people',$nId);if(!$oP||!$this->can((int)$oP['tree_id'],true))return $this->deny();$this->deleteLinksFor('person',$nId);foreach($this->rows('hc_familytree_events',['person_id'=>$nId]) as $oE)$this->deleteLinksFor('event',(int)$oE['id']);foreach($this->rows('hc_familytree_events',['person_id'=>$nId]) as $oEvent)$this->delete('hc_familytree_events',(int)$oEvent['id']);foreach($this->rows('hc_familytree_relations',['tree_id'=>$oP['tree_id']]) as $oRelation)if((int)$oRelation['person1_id']===$nId||(int)$oRelation['person2_id']===$nId)$this->delete('hc_familytree_relations',(int)$oRelation['id']);$this->oPhotos->removeForPerson($oP);foreach($this->rows('hc_familytree_documents',['tree_id'=>(int)$oP['tree_id'],'person_id'=>$nId]) as $aDocument)$this->update('hc_familytree_documents',(int)$aDocument['id'],['person_id'=>null,'updated_at'=>time()]);$aTree=$this->row('hc_familytree_trees',(int)$oP['tree_id']);if((int)($aTree['root_person_id']??0)===$nId)$this->update('hc_familytree_trees',(int)$oP['tree_id'],['root_person_id'=>null,'updated_at'=>time()]);$this->delete('hc_familytree_people',$nId);return new DataResponse(['ok'=>true]);}
  /**
 * @brief Vytvoří relation používané v GenealogyService.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function createRelation(int $nTreeId):DataResponse {
   if(!$this->can($nTreeId,true))return $this->deny();
   $aBody=$this->body();
   $nFirst=(is_int($aBody['person1_id']??null)||is_string($aBody['person1_id']??null))?filter_var($aBody['person1_id'],FILTER_VALIDATE_INT):false;
   $nSecond=(is_int($aBody['person2_id']??null)||is_string($aBody['person2_id']??null))?filter_var($aBody['person2_id'],FILTER_VALIDATE_INT):false;
   $sType=$aBody['type']??'';
   if(!$nFirst||!$nSecond||$nFirst<1||$nSecond<1||$nFirst===$nSecond||!in_array($sType,['parent','partner','godparent','foster'],true))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid relationship.')],400);
   $aFirst=$this->row('hc_familytree_people',$nFirst);
   $aSecond=$this->row('hc_familytree_people',$nSecond);
   if(!$aFirst||!$aSecond||(int)$aFirst['tree_id']!==$nTreeId||(int)$aSecond['tree_id']!==$nTreeId)
    return new DataResponse(['error'=>$this->oL10n->t('Invalid relationship.')],400);
   if(array_key_exists('show_hidden',$aBody)&&!is_bool($aBody['show_hidden']))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid relationship.')],400);
   $aNative=$this->rows('hc_familytree_relations',['tree_id'=>$nTreeId],true);
   $aVisible=$this->oResearch->visibleRelations($aNative,$this->oResearch->records($nTreeId));
   $aVisibleIds=array_fill_keys(array_map('intval',array_column($aVisible,'id')),true);
   foreach($aNative as $aExisting){
    if($aExisting['type']!==$sType)continue;
    $bSame=(int)$aExisting['person1_id']===$nFirst&&(int)$aExisting['person2_id']===$nSecond;
    $bReverse=$sType==='partner'&&(int)$aExisting['person1_id']===$nSecond&&(int)$aExisting['person2_id']===$nFirst;
    if(!$bSame&&!$bReverse)continue;
    $aExisting['alreadyExisted']=true;
    if(isset($aVisibleIds[(int)$aExisting['id']]))return new DataResponse($aExisting);
    if(($aBody['show_hidden']??false)!==true){
     $aExisting['hiddenRelationship']=true;
     return new DataResponse($aExisting);
    }
    if(!NativeArchiveFormat::validId($aBody['hidden_id']??null)||(int)$aBody['hidden_id']!==(int)$aExisting['id']||($aBody['hidden_uid']??null)!==($aExisting['stable_id']??null))
     return new DataResponse(['error'=>$this->oL10n->t('The hidden relationship has changed. Reload the tree.')],409);
    $sConflict=ResearchImportService::displayConflict($aExisting,$aVisible);
    if($sConflict!==null)return new DataResponse(['error'=>$this->oL10n->t($sConflict)],409);
    return $this->showHiddenRelation($nTreeId,$aExisting);
   }
   // Potvrzení se týká pouze existující skryté vazby, nikoli nového záznamu při souběžné změně.
   if(($aBody['show_hidden']??false)===true)
    return new DataResponse(['error'=>$this->oL10n->t('The hidden relationship has changed. Reload the tree.')],409);
   $sConflict=ResearchImportService::displayConflict(['type'=>$sType,'person1_id'=>$nFirst,'person2_id'=>$nSecond],$aNative);
   if($sConflict!==null)return new DataResponse(['error'=>$this->oL10n->t($sConflict)],409);
   $this->oDb->beginTransaction();
   try{
    $nId=$this->insert('hc_familytree_relations',['tree_id'=>$nTreeId,'person1_id'=>$nFirst,'person2_id'=>$nSecond,'type'=>$sType,'start_date'=>(string)($aBody['start_date']??''),'end_date'=>(string)($aBody['end_date']??''),'notes'=>(string)($aBody['notes']??'')]);
    $aCreated=$this->row('hc_familytree_relations',$nId);
    $this->oDb->commit();
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
   $aCreated['alreadyExisted']=false;
   return new DataResponse($aCreated);
  }
  /**
   * @brief Uloží výslovný výběr existující vazby bez změny jejích dat nebo důkazů.
   * @param int $nTreeId ID rodokmenu.
   * @param array $aRelation Existující vazba.
   * @return DataResponse Výsledek, případně konflikt identity či zobrazení.
   */
  private function showHiddenRelation(int $nTreeId,array $aRelation):DataResponse{
   $nId=(int)$aRelation['id'];$sUid=(string)($aRelation['stable_id']??'');
   if(!preg_match('/^[a-f0-9]{32}$/D',$sUid))
    return new DataResponse(['error'=>$this->oL10n->t('Original relationship identity cannot be verified.')],409);
   $aKey=['tree_id'=>$nTreeId,'origin_key'=>'local_relationship_display','entity_type'=>'relationship_display','external_id'=>$sUid];
   $this->oDb->beginTransaction();
   try{
    $aCurrent=$this->row('hc_familytree_relations',$nId);
    if(!$aCurrent||(int)$aCurrent['tree_id']!==$nTreeId||$aCurrent['stable_id']!==$sUid||
       $aCurrent['type']!==$aRelation['type']||(int)$aCurrent['person1_id']!==(int)$aRelation['person1_id']||(int)$aCurrent['person2_id']!==(int)$aRelation['person2_id'])
     throw new \InvalidArgumentException('The hidden relationship has changed. Reload the tree.');
    $aNative=$this->rows('hc_familytree_relations',['tree_id'=>$nTreeId],true);
    $aVisible=$this->oResearch->visibleRelations($aNative,$this->oResearch->records($nTreeId));
    $sConflict=ResearchImportService::displayConflict($aCurrent,$aVisible);
    if($sConflict!==null)throw new \InvalidArgumentException($sConflict);
    $aExisting=$this->rows('hc_familytree_research',$aKey);
    if(count($aExisting)>1||($aExisting&&(!empty($aExisting[0]['native_id'])&&(int)$aExisting[0]['native_id']!==$nId)))
     throw new \InvalidArgumentException('Original relationship identity cannot be verified.');
    $aData=['native_id'=>$nId,'payload_json'=>ResearchJournalService::json(['show'=>true]),'media_path'=>''];
    if($aExisting)$this->update('hc_familytree_research',(int)$aExisting[0]['id'],$aData);
    else $this->insert('hc_familytree_research',$aKey+$aData);
    $aFinal=$this->oResearch->visibleRelations($aNative,$this->oResearch->records($nTreeId));
    if(!in_array($nId,array_map('intval',array_column($aFinal,'id')),true))
     throw new \InvalidArgumentException('The hidden relationship cannot be displayed safely.');
    $this->oDb->commit();
    return new DataResponse($aCurrent+['alreadyExisted'=>true,'visibilityRestored'=>true]);
   }catch(\InvalidArgumentException $oError){
    $this->oDb->rollBack();return new DataResponse(['error'=>$this->oL10n->t($oError->getMessage())],409);
   }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
  }
  /** @brief Načte auditní historii ověření rodičovské nebo partnerské vazby i pro režim pouze ke čtení.
  * @param int $nId ID rodičovské vazby. @return DataResponse Chronologická historie posouzení.
  */
 public function parentLinkHistory(int $nId):DataResponse {
  $aRelation=$this->row('hc_familytree_relations',$nId);
  if(!$aRelation||!in_array($aRelation['type'],['parent','partner'],true)||!$this->can((int)$aRelation['tree_id']))return $this->deny();
  $nTreeId=(int)$aRelation['tree_id'];
  $sKind=$aRelation['type']==='partner'?'partner_verification':'parent_verification';
  $aRows=$this->rows('hc_familytree_research',['tree_id'=>$nTreeId,'origin_key'=>'local_'.$sKind,'entity_type'=>$sKind,'native_id'=>$nId]);
  if(!$aRows)return new DataResponse([]);
  $aHistory=[];
  foreach($this->rows('hc_familytree_history',['tree_id'=>$nTreeId,'entity_type'=>'hc_familytree_research','entity_uid'=>$aRows[0]['stable_id']]) as $aRow){
   $aAfter=json_decode((string)($aRow['after_json']??''),true);
   $aPayload=json_decode((string)($aAfter['payload_json']??''),true);
   if(is_array($aPayload))$aHistory[]=['id'=>(int)$aRow['id'],'actor_uid'=>$aRow['actor_uid'],'created_at'=>(int)$aRow['created_at'],'verification'=>$aPayload];
  }
  // Audit je v původním pořadí databázových ID, i když několik změn proběhlo ve stejné sekundě.
  usort($aHistory,static /** @brief Seřadí události od nejnovější. @return int Pořadí. */ fn(array $aLeft,array $aRight):int=>$aRight['id']<=>$aLeft['id']);
  return new DataResponse($aHistory);
 }
 /** @brief Uloží ruční ověření rodičovské nebo partnerské vazby s důkazem a auditní historií, bez změny importovaných tvrzení.
  * @param int $nId ID rodičovské vazby. @return DataResponse Výsledek nebo lokalizovaná chyba.
  */
 public function verifyParentLink(int $nId):DataResponse {
  $aRelation=$this->row('hc_familytree_relations',$nId);
  if(!$aRelation||!$this->can((int)$aRelation['tree_id'],true))return $this->deny();
  $nTreeId=(int)$aRelation['tree_id'];
  if(!in_array($aRelation['type'],['parent','partner'],true)||!preg_match('/^[a-f0-9]{32}$/D',(string)($aRelation['stable_id']??'')))return new DataResponse(['error'=>$this->oL10n->t('Invalid relationship.')],400);
  $aBody=$this->body();
  $nDocumentId=$aBody['document_id']??null;
  $aDocument=null;
  if(!in_array($nDocumentId,[null,'',0,'0'],true)){
   if(!NativeArchiveFormat::validId($nDocumentId))return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
   $aDocument=$this->row('hc_familytree_documents',(int)$nDocumentId);
   if(!$aDocument||(int)$aDocument['tree_id']!==$nTreeId||($aDocument['document_type']??'')==='person_photo')
    return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
   // CZ: již připojený dokument lze použít bez kopírování do deníku. Pouze schválená kopie nebo platný webový zdroj.
   $sPath=(string)($aDocument['file_path']??'');
   $bRemote=filter_var($sPath,FILTER_VALIDATE_URL)!==false&&in_array(strtolower(parse_url($sPath,PHP_URL_SCHEME)??''),['http','https'],true);
   if(!$bRemote&&(!NativeArchiveFormat::safePath(ltrim($sPath,'/'))||!$this->oTreeMedia->has($nTreeId,$sPath)))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
  }
  $aWitness=null;
  if(($aBody['reason_code']??'')==='person_testimony'){
   $nWitnessId=$aBody['witness_person_id']??null;
   if(NativeArchiveFormat::validId($nWitnessId))$aWitness=$this->row('hc_familytree_people',(int)$nWitnessId);
   if(!$aWitness||(int)$aWitness['tree_id']!==$nTreeId)return new DataResponse(['error'=>$this->oL10n->t('Select a witness from this family tree.')],400);
  }
  try {$aData=ParentLinkVerification::prepare($aBody,$aDocument,$this->sUid,time(),$aWitness);}
  catch(\InvalidArgumentException $oError){return new DataResponse(['error'=>$this->oL10n->t($oError->getMessage())],400);}
  // Původní tvrzení z importu jsou oddělená; aktuální ruční posouzení má vlastní unikátní klíč.
  $sKind=$aRelation['type']==='partner'?'partner_verification':'parent_verification';
  $aKey=['tree_id'=>$nTreeId,'origin_key'=>'local_'.$sKind,'entity_type'=>$sKind,'external_id'=>(string)$aRelation['stable_id']];
  $this->oDb->beginTransaction();
  try {
   $aExisting=$this->rows('hc_familytree_research',$aKey);
   $aRow=$aExisting[0]??null;
   if($aRow&&((int)$aRow['native_id']!==$nId))throw new \RuntimeException('Verification identity mismatch');
   if($sKind==='partner_verification'){
    $aPrevious=$aRow?json_decode((string)$aRow['payload_json'],true):[];
    $aData['marriage']=ParentLinkVerification::marriageFields($aBody,is_array($aPrevious['marriage']??null)?$aPrevious['marriage']:[]);
   }
   $aChange=['native_id'=>$nId,'payload_json'=>ResearchJournalService::json($aData)];
   if($aRow){$this->update('hc_familytree_research',(int)$aRow['id'],$aChange);}
   else {$this->insert('hc_familytree_research',$aKey+$aChange+['media_path'=>'']);}
   $this->oDb->commit();
  }catch(\InvalidArgumentException $oError){
   $this->oDb->rollBack();
   return new DataResponse(['error'=>$this->oL10n->t($oError->getMessage())],400);
  }catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}
  return new DataResponse(['ok'=>true,'verification'=>$aData]);
 }
 /**
 * @brief Odstraní relation používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function deleteRelation(int $nId):DataResponse{$oR=$this->row('hc_familytree_relations',$nId);if(!$oR||!$this->can((int)$oR['tree_id'],true))return $this->deny();$this->oDb->beginTransaction();try{$this->delete('hc_familytree_relations',$nId);$this->oDb->commit();}catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}return new DataResponse(['ok'=>true]);}
  /**
 * @brief Vytvoří event používané v GenealogyService.
 * @param int $nPersonId Identifikátor osoby.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function createEvent(int $nPersonId):DataResponse{$oP=$this->row('hc_familytree_people',$nPersonId);if(!$oP||!$this->can((int)$oP['tree_id'],true))return $this->deny();$aB=$this->body();$nId=$this->insert('hc_familytree_events',['tree_id'=>$oP['tree_id'],'person_id'=>$nPersonId,'type'=>(string)($aB['type']??'other'),'title'=>(string)($aB['title']??''),'event_date'=>(string)($aB['event_date']??''),'place'=>(string)($aB['place']??''),'description'=>(string)($aB['description']??'')]);return new DataResponse($this->row('hc_familytree_events',$nId));}
  /**
 * @brief Odstraní event používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function deleteEvent(int $nId):DataResponse{$oE=$this->row('hc_familytree_events',$nId);if(!$oE||!$this->can((int)$oE['tree_id'],true))return $this->deny();$this->oDb->beginTransaction();try{$this->deleteLinksFor('event',$nId);$this->delete('hc_familytree_events',$nId);$this->oDb->commit();}catch(\Throwable $oError){$this->oDb->rollBack();throw $oError;}return new DataResponse(['ok'=>true]);}
 /**
 * @brief Odstraní links for používané v GenealogyService.
 * @param string $sType Vstupní parametr „type“ pro operaci deleteLinksFor.
 * @param int $nTarget Vstupní parametr „target“ pro operaci deleteLinksFor.
 * @return void Bez návratové hodnoty; případné změny jsou popsány účelem metody.
 */
 private function deleteLinksFor(string $sType,int $nTarget):void{$oQ=$this->oDb->getQueryBuilder();$oQ->delete('hc_familytree_doc_links')->where($oQ->expr()->eq('link_type',$oQ->createNamedParameter($sType)))->andWhere($oQ->expr()->eq('target_id',$oQ->createNamedParameter($nTarget)))->executeStatement();}
 /**
 * @brief Načte nebo sestaví údaje připojeného dokumentu pro genealogické operace.
 * @param array $aB Vstupní parametr „b“ pro operaci documentData.
 * @return array Strukturované výsledky operace; u volitelného návratu může být null.
 */
 private function documentData(array $aB):array{$oD=[];foreach(['title','document_type','document_date','place','archive','signature','source','file_path','mime_type','description'] as $nK)$oD[$nK]=trim((string)($aB[$nK]??''));return $oD;}
 /**
 * @brief Uloží document links používané v GenealogyService.
 * @param int $nDocumentId Identifikátor příslušného záznamu.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @param array $aLinks Seznam vazeb dokumentu.
 * @param bool $bJournal Povolí pouze typy vazeb deníku.
 * @return void Bez návratové hodnoty; případné změny jsou popsány účelem metody.
 */
 private function saveDocumentLinks(int $nDocumentId,int $nTreeId,array $aLinks,bool $bJournal=false):void{$oQ=$this->oDb->getQueryBuilder();$oQ->delete('hc_familytree_doc_links')->where($oQ->expr()->eq('document_id',$oQ->createNamedParameter($nDocumentId)))->executeStatement();foreach($aLinks as $oLink){$sType=(string)($oLink['type']??'');if($bJournal!==in_array($sType,['task','search','evidence'],true))continue;$nTarget=(int)($oLink['id']??0);$sTable=['person'=>'hc_familytree_people','event'=>'hc_familytree_events','relation'=>'hc_familytree_relations','task'=>'hc_familytree_research_tasks','search'=>'hc_familytree_search_log','evidence'=>'hc_familytree_evidence'][$sType]??'';$oRow=$sTable?$this->row($sTable,$nTarget):null;if(!$oRow||(int)$oRow['tree_id']!==$nTreeId)continue;$this->insert('hc_familytree_doc_links',['document_id'=>$nDocumentId,'tree_id'=>$nTreeId,'link_type'=>$sType,'target_id'=>$nTarget]);}}
  /** @brief Ověří volitelnou vazbu přílohy na existující záznam stejného rodokmenu.
   * @param int $nTreeId ID rodokmenu. @param array $aBody Vstup formuláře.
   * @return array|null Seznam platných vazeb, nebo null pro neplatnou vazbu; bez zápisu.
   */
  private function journalAttachmentLinks(int $nTreeId,array $aBody):?array {
   $sTarget=(string)($aBody['target']??'');
   if($sTarget==='')return [];
   if(!preg_match('/^(task|search|evidence):([1-9][0-9]{0,17})$/D',$sTarget,$aMatch))return null;
   $sTable=['task'=>'hc_familytree_research_tasks','search'=>'hc_familytree_search_log','evidence'=>'hc_familytree_evidence'][$aMatch[1]];
   $nTarget=(int)$aMatch[2];$aRow=$this->row($sTable,$nTarget);
   return $aRow && (int)$aRow['tree_id']===$nTreeId ? [['type'=>$aMatch[1],'id'=>$nTarget]] : null;
  }
  /** @brief Přijme originál souboru do soukromých AppData a zapíše dokument a vazbu atomicky.
   * @param int $nTreeId ID rodokmenu. @return DataResponse Nový dokument nebo chyba.
   */
  public function uploadJournalAttachment(int $nTreeId):DataResponse {
   if(!$this->can($nTreeId,true))return $this->deny();
   $aBody=$this->body();$aLinks=$this->journalAttachmentLinks($nTreeId,$aBody);
   if($aLinks===null)return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
   $aUpload=$this->oRequest->getUploadedFile('attachment');
   if(!is_array($aUpload)||($aUpload['error']??-1)!==UPLOAD_ERR_OK||!is_uploaded_file((string)($aUpload['tmp_name']??'')))
    return new DataResponse(['error'=>$this->oL10n->t('Attachment upload failed.')],400);
   $sName=basename(str_replace(chr(92),'/',(string)($aUpload['name']??'')));
   $sName=preg_replace('/[\x00-\x1f\x7f]/u','',$sName)??'';
   if($sName===''||$sName==='.'||$sName==='..'||strlen($sName)>240)
    return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment filename.')],400);
   $nLimit=48*1024*1024;
   if((int)($aUpload['size']??0)>$nLimit)return new DataResponse(['error'=>$this->oL10n->t('Attachment exceeds the 48 MiB limit.')],413);
   $sBytes=file_get_contents($aUpload['tmp_name'],false,null,0,$nLimit+1);
   if($sBytes===false||strlen($sBytes)>$nLimit)return new DataResponse(['error'=>$this->oL10n->t('Attachment exceeds the 48 MiB limit.')],413);
   $sPath='Rodokmen/Denik/'.bin2hex(random_bytes(16)).'/'.$sName;
   $bTransaction=false;
   try {
    $this->oTreeMedia->storeCopy($nTreeId,$sPath,$sBytes);
    $this->oDb->beginTransaction();$bTransaction=true;
    $nId=$this->insert('hc_familytree_documents',[
     'tree_id'=>$nTreeId,'person_id'=>null,'title'=>mb_substr($sName,0,255),'document_type'=>'journal_attachment',
     'file_path'=>$sPath,'mime_type'=>(new \finfo(FILEINFO_MIME_TYPE))->buffer($sBytes)?:'application/octet-stream',
     'description'=>$this->journalText($aBody,'description',12000),'created_at'=>time(),'updated_at'=>time()]);
    $this->saveDocumentLinks($nId,$nTreeId,$aLinks,true);
    $this->oDb->commit();$bTransaction=false;
    return new DataResponse(['id'=>$nId],201);
   }catch(\Throwable){
    if($bTransaction)$this->oDb->rollBack();
    try{$this->oTreeMedia->removeCopy($nTreeId,$sPath);}catch(\Throwable){}
    return new DataResponse(['error'=>$this->oL10n->t('Attachment upload failed.')],500);
   }
  }
  /** @brief Změní název, popis a vazbu přílohy bez přepisování souboru.
   * @param int $nId ID dokumentu. @return DataResponse Výsledek transakce.
   */
  public function editJournalAttachment(int $nId):DataResponse {
   $aOld=$this->row('hc_familytree_documents',$nId);
   if(!$aOld||$aOld['document_type']!=='journal_attachment'||!$this->can((int)$aOld['tree_id'],true))return $this->deny();
   $nTreeId=(int)$aOld['tree_id'];$aBody=$this->body();$aLinks=$this->journalAttachmentLinks($nTreeId,$aBody);
   if($aLinks===null)return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
   $sTitle=$this->journalText($aBody,'title',255);
   if($sTitle==='')return new DataResponse(['error'=>$this->oL10n->t('A name is required.')],400);
   $this->oDb->beginTransaction();
   try {
    $this->update('hc_familytree_documents',$nId,['title'=>$sTitle,'description'=>$this->journalText($aBody,'description',12000),'updated_at'=>time()]);
    $this->saveDocumentLinks($nId,$nTreeId,$aLinks,true);$this->oDb->commit();
    return new DataResponse(['ok'=>true]);
   }catch(\Throwable){$this->oDb->rollBack();return new DataResponse(['error'=>$this->oL10n->t('Cannot save attachment.')],500);}
  }
  /**
 * @brief Vytvoří tree document pro oprávněně přístupný rodokmen.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function createTreeDocument(int $nTreeId):DataResponse{
   if(!$this->can($nTreeId,true))return $this->deny();
   $aB=$this->body();
   if(array_key_exists('document_data',$aB))
    return $this->createUploadedDocument($nTreeId,$aB);
   $oD=$this->documentData($aB);
   if($oD['title']===''||$oD['file_path']==='')return new DataResponse(['error'=>$this->oL10n->t('A title and a file are required.')],400);
   if($oD['document_type']==='journal_attachment')return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
   if($oD['document_type']==='person_photo')return new DataResponse(['error'=>$this->oL10n->t('Managed photographs may only be added through the photo gallery.')],400);
   $oFailure=$this->approveDocumentSource($nTreeId,$oD,null);
   if($oFailure!==null)return $oFailure;
   $nNow=time();$oD+=['tree_id'=>$nTreeId,'person_id'=>null,'created_at'=>$nNow,'updated_at'=>$nNow];
   $nId=$this->insert('hc_familytree_documents',$oD);
   $this->saveDocumentLinks($nId,$nTreeId,(array)($aB['links']??[]));
   return new DataResponse(['document'=>$this->row('hc_familytree_documents',$nId),'links'=>$this->rows('hc_familytree_doc_links',['document_id'=>$nId])]);
  }
  /**
   * @brief Uloží nový dokument nahraný z počítače přímo do soukromého úložiště rodokmenu.
   * @param int $nTreeId Rodokmen s již ověřeným právem editace.
   * @param array $aBody Multipart parametry; document_data obsahuje JSON metadat a vazeb.
   * @return DataResponse Vytvořený dokument nebo lokalizovaná chyba bez částečného zápisu.
   */
  private function createUploadedDocument(int $nTreeId,array $aBody):DataResponse {
   $sMetadata=$aBody['document_data']??null;
   if(!is_string($sMetadata)||strlen($sMetadata)>262144)
    return new DataResponse(['error'=>$this->oL10n->t('Invalid document data.')],400);
   try{$aData=json_decode($sMetadata,true,32,JSON_THROW_ON_ERROR);}catch(\JsonException){$aData=null;}
   if(!is_array($aData)||!empty($aData['file_path'])||!is_array($aData['links']??null)||!$aData['links'])
    return new DataResponse(['error'=>$this->oL10n->t('Invalid document data.')],400);
   foreach(['title'=>255,'document_type'=>64,'document_date'=>32,'place'=>255,'archive'=>255,'signature'=>255,'source'=>1024,'description'=>12000] as $sField=>$nMax){
    $sValue=$aData[$sField]??'';
    if(!is_string($sValue)||preg_match_all('/./us',$sValue)>$nMax)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid document data.')],400);
   }
   unset($aData['mime_type'],$aData['file_path']);
   $aData['file_path']='';$aData['mime_type']='';
   $aDocument=$this->documentData($aData);
   if($aDocument['title']===''||in_array($aDocument['document_type'],['journal_attachment','person_photo'],true))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid document data.')],400);
   $aLinks=[];
   foreach($aData['links'] as $aLink){
    if(!is_array($aLink)||!is_string($aLink['type']??null)||!NativeArchiveFormat::validId($aLink['id']??null))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
    $sType=$aLink['type'];$nTarget=(int)$aLink['id'];
    $sTable=['person'=>'hc_familytree_people','event'=>'hc_familytree_events','relation'=>'hc_familytree_relations'][$sType]??null;
    $aTarget=$sTable===null?null:$this->row($sTable,$nTarget);
    if(!$aTarget||(int)$aTarget['tree_id']!==$nTreeId)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
    $aLinks[$sType.':'.$nTarget]=['type'=>$sType,'id'=>$nTarget];
   }
   $aUpload=$this->oRequest->getUploadedFile('attachment');
   if(is_array($aUpload)&&in_array($aUpload['error']??null,[UPLOAD_ERR_INI_SIZE,UPLOAD_ERR_FORM_SIZE],true))
    return new DataResponse(['error'=>$this->oL10n->t('Attachment exceeds the 48 MiB limit.')],413);
   if(!is_array($aUpload)||($aUpload['error']??-1)!==UPLOAD_ERR_OK||!is_uploaded_file((string)($aUpload['tmp_name']??'')))
    return new DataResponse(['error'=>$this->oL10n->t('Attachment upload failed.')],400);
   $sName=basename(str_replace(chr(92),'/',(string)($aUpload['name']??'')));
   $sName=preg_replace('/[\x00-\x1f\x7f]/u','',$sName)??'';
   if($sName===''||$sName==='.'||$sName==='..'||strlen($sName)>240)
    return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment filename.')],400);
   $nLimit=48*1024*1024;
   if((int)($aUpload['size']??0)>$nLimit)return new DataResponse(['error'=>$this->oL10n->t('Attachment exceeds the 48 MiB limit.')],413);
   $sBytes=file_get_contents($aUpload['tmp_name'],false,null,0,$nLimit+1);
   if($sBytes===false||$sBytes==='')return new DataResponse(['error'=>$this->oL10n->t('Attachment upload failed.')],400);
   if(strlen($sBytes)>$nLimit)return new DataResponse(['error'=>$this->oL10n->t('Attachment exceeds the 48 MiB limit.')],413);
   $sPath='Rodokmen/Dokumenty/'.bin2hex(random_bytes(16)).'/'.$sName;
   if(!NativeArchiveFormat::safePath($sPath))return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment filename.')],400);
   $aDocument['file_path']=$sPath;
   $aDocument['mime_type']=(new \finfo(FILEINFO_MIME_TYPE))->buffer($sBytes)?:'application/octet-stream';
   $bTransaction=false;
   try{
    $this->oTreeMedia->storeCopy($nTreeId,$sPath,$sBytes);
    $this->oDb->beginTransaction();$bTransaction=true;
    $aDocument+=['tree_id'=>$nTreeId,'person_id'=>null,'created_at'=>time(),'updated_at'=>time()];
    $nId=$this->insert('hc_familytree_documents',$aDocument);
    $this->saveDocumentLinks($nId,$nTreeId,array_values($aLinks));
    $aResult=['document'=>$this->row('hc_familytree_documents',$nId),'links'=>$this->rows('hc_familytree_doc_links',['document_id'=>$nId])];
    if(!$aResult['document']||count($aResult['links'])!==count($aLinks))throw new \RuntimeException('Document links changed during upload.');
    $this->oDb->commit();$bTransaction=false;
    return new DataResponse($aResult,201);
   }catch(\Throwable){
    if($bTransaction)$this->oDb->rollBack();
    try{$this->oTreeMedia->removeCopy($nTreeId,$sPath);}catch(\Throwable){}
    return new DataResponse(['error'=>$this->oL10n->t('Attachment upload failed.')],500);
   }
  }
  /**
 * @brief Aktualizuje document používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function updateDocument(int $nId):DataResponse{
   $oOld=$this->row('hc_familytree_documents',$nId);
   if(!$oOld||!$this->can((int)$oOld['tree_id'],true))return $this->deny();
   $aB=$this->body();
   if(($oOld['document_type']??'')==='journal_attachment')return $this->deny();
   if(($oOld['document_type']??'')==='person_photo'&&str_starts_with((string)($oOld['source']??''),'Rodokmen/'))return new DataResponse(['error'=>'Use the person photo gallery to manage photographs.'],409);
   $oD=$this->documentData($aB);
   if($oD['title']===''||$oD['file_path']==='')return new DataResponse(['error'=>$this->oL10n->t('A title and a file are required.')],400);
   if($oD['document_type']==='journal_attachment')return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment target.')],400);
   if($oD['document_type']==='person_photo')return new DataResponse(['error'=>$this->oL10n->t('Managed photographs may only be added through the photo gallery.')],400);
   $oFailure=$this->approveDocumentSource((int)$oOld['tree_id'],$oD,$oOld);
   if($oFailure!==null)return $oFailure;
   $oD['updated_at']=time();$this->update('hc_familytree_documents',$nId,$oD);
   $this->saveDocumentLinks($nId,(int)$oOld['tree_id'],(array)($aB['links']??[]));
   return new DataResponse(['document'=>$this->row('hc_familytree_documents',$nId),'links'=>$this->rows('hc_familytree_doc_links',['document_id'=>$nId])]);
  }
  /**
 * @brief Odstraní document používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function deleteDocument(int $nId):DataResponse{$oD=$this->row('hc_familytree_documents',$nId);if(!$oD||!$this->can((int)$oD['tree_id'],true))return $this->deny();if(($oD['document_type']??'')==='person_photo'&&str_starts_with((string)($oD['source']??''),'Rodokmen/'))return new DataResponse(['error'=>'Use the person photo gallery to remove photographs.'],409);$oQ=$this->oDb->getQueryBuilder();$oQ->delete('hc_familytree_doc_links')->where($oQ->expr()->eq('document_id',$oQ->createNamedParameter($nId)))->executeStatement();$this->delete('hc_familytree_documents',$nId);return new DataResponse(['ok'=>true]);}
  /**
   * @brief Povolí sdílení pouze kopie skutečně dostupné přihlášenému editorovi.
   * Staré odkazy schválí jejich opětovné explicitní uložení v editoru; pouhý
   * klientský file_path není oprávněním číst osobní Files vlastníka.
   * @param int $nTreeId Identifikátor rodokmenu s již ověřeným právem editace.
   * @param array $aDocument Data dokumentu, jejichž cesta bude normalizována.
   * @param ?array $aOld Původní záznam při úpravě; null při novém dokumentu.
   * @return ?DataResponse Chyba vstupu nebo null při úspěšném ověření.
   */
  private function approveDocumentSource(int $nTreeId,array &$aDocument,?array $aOld):?DataResponse {
   $sPath=(string)$aDocument['file_path'];
   if(preg_match('~^https?://~i',$sPath)===1){
    if(!filter_var($sPath,FILTER_VALIDATE_URL))return new DataResponse(['error'=>$this->oL10n->t('Invalid document URL.')],400);
    return null;
   }
   if(preg_match('~^[a-z][a-z0-9+.-]*:~i',$sPath)===1)
    return new DataResponse(['error'=>$this->oL10n->t('Unsupported document URL scheme.')],400);
   try{
    $sPath=ltrim($sPath,'/');
    if(!NativeArchiveFormat::safePath($sPath) || PhotoBinaryStorage::parts($sPath)!==null)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid or reserved document path.')],400);
    $bAlreadyAttached=false;
    if($aOld!==null && ltrim((string)($aOld['file_path']??''),'/')===$sPath)
     $bAlreadyAttached=true;
    else foreach($this->rows('hc_familytree_documents',['tree_id'=>$nTreeId]) as $aKnown){
     if(ltrim((string)($aKnown['file_path']??''),'/')===$sPath){$bAlreadyAttached=true;break;}
    }
    if(!$bAlreadyAttached || !$this->oTreeMedia->has($nTreeId,$sPath)){
     // CZ: neověřenou cestu nebo nové připojení číst jen z Files editora.
     // Pouhá znalost hashe/cesty staré AppData kopie nestačí k připojení.
     $this->oTreeMedia->attachFromUser($nTreeId,$this->sUid,$sPath);
    }
    $aDocument['file_path']=$sPath;
    return null;
   }catch(\Throwable){return new DataResponse(['error'=>$this->oL10n->t('The selected file is not accessible in your Nextcloud Files or cannot be approved.')],409);}
  }

  /**
   * @brief Bezpečně stáhne záznamem doloženou lokální přílohu sdíleného rodokmenu.
   * @param int $nId ID dokumentu, které současně dokládá povolenou cestu.
   * @return Response Ověřený soubor nebo 404/403.
   */
  public function documentFile(int $nId):Response {
   $aDocument=$this->row('hc_familytree_documents',$nId);
   if(!$aDocument || !$this->can((int)$aDocument['tree_id']))return $this->deny();
   $sPath=(string)($aDocument['file_path']??'');
   if($sPath===''||filter_var($sPath,FILTER_VALIDATE_URL))return new JSONResponse(['error'=>'Local file not found.'],404);
   $aTree=$this->row('hc_familytree_trees',(int)$aDocument['tree_id']);
   if(!$aTree)return new JSONResponse(['error'=>'Local file not found.'],404);
   if((string)$this->oRequest->getParam('download','')==='1' && (string)$aTree['owner_uid']!==$this->sUid)
    return $this->deny();
   try {
    $aPhoto=PhotoBinaryStorage::parts($sPath);
    if($aPhoto!==null){
     if($aPhoto['tree']!==(int)$aTree['id'] || ($aDocument['document_type']??'')!=='person_photo')
      return new JSONResponse(['error'=>'Local file not found.'],404);
     $sBytes=$this->oPhotoFiles->read((string)$aTree['owner_uid'],$sPath);
    }elseif($this->oTreeMedia->has((int)$aTree['id'],$sPath)){
     // CZ: čtenáři/editory sdíleného stromu přistupují JEN k ověřené kopii.
     $sBytes=$this->oTreeMedia->readApproved((int)$aTree['id'],$sPath);
    }elseif(($aDocument['document_type']??'')==='journal_attachment'){
     return new JSONResponse(['error'=>$this->oL10n->t('Attachment file is missing.')],404);
    }elseif(str_starts_with(ltrim($sPath,'/'),'Rodokmen/Import/'.(int)$aTree['id'].'/')
     && NativeArchiveFormat::safePath(ltrim($sPath,'/'))){
     // CZ: historický import má vlastní adresář s ID rodokmenu.
     $sBytes=$this->oTreeMedia->read((int)$aTree['id'],(string)$aTree['owner_uid'],$sPath);
    }elseif((string)$aTree['owner_uid']===$this->sUid){
     // CZ: vlastník stále může osobně číst vlastní staré odkazy, nikoli je
     // tím zpřístupnit sdíleným uživatelům. Schválení = editace a uložení.
     $sBytes=$this->oTreeMedia->read((int)$aTree['id'],$this->sUid,$sPath);
    }else return new JSONResponse(['error'=>$this->oL10n->t('This historical attachment must first be approved by the tree owner.')],404);
   }catch(\Throwable){return new JSONResponse(['error'=>'Local file not found.'],404);}
   return $this->downloadAttachment($sBytes,ExportFilename::attachment($sPath,'',(string)($aDocument['title']??'attachment')),(string)$this->oRequest->getParam('download','')==='1');
  }
  /**
   * @brief Vlastník stáhne lokální přílohy z jednoho stromu; cesty z klienta se nepřijímají.
   * @param int $nTreeId ID rodokmenu.
   * @return Response Ověřený soubor nebo úplný ZIP; při chybě se nevydá neúplný archiv.
   */
  public function downloadPersonFiles(int $nTreeId):Response {
   $aTree=$this->row('hc_familytree_trees',$nTreeId);
   if($this->sUid===''||!$aTree||(string)$aTree['owner_uid']!==$this->sUid)return $this->deny();
   $aBody=$this->body();$aItems=$aBody['items']??null;$bZip=$aBody['zip']??null;
   $sScope=$aBody['scope']??'person';$bCatalog=$sScope==='catalog';$sGroup=$bCatalog?($aBody['group']??'unassigned'):'unassigned';
   if(!is_bool($bZip)||!is_array($aItems)||!array_is_list($aItems)||!$aItems||
      count($aItems)>NativeArchiveFormat::MAX_FILES||(!$bZip&&count($aItems)!==1)||
      !in_array($sScope,['person','catalog'],true)||(!$bCatalog&&!NativeArchiveFormat::validId($aBody['personId']??null))||
      ($bCatalog&&(!is_string($sGroup)||strlen($sGroup)>4096||!preg_match('/^(?:all|unassigned|[1-9][0-9]*(?:,[1-9][0-9]*)*)$/D',$sGroup))))
    return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment selection.')],400);
   $nPersonId=$bCatalog?0:(int)$aBody['personId'];$aPerson=$bCatalog?null:$this->row('hc_familytree_people',$nPersonId);
   if(!$bCatalog&&(!$aPerson||(int)$aPerson['tree_id']!==$nTreeId))return $this->deny();
   $aRemoved=[];
   foreach($this->rows('hc_familytree_research',['tree_id'=>$nTreeId,'origin_key'=>'local_file_curation','entity_type'=>'file_curation']) as $aReview){
    $aPayload=json_decode((string)$aReview['payload_json'],true);
    if(!empty($aPayload['removed']))$aRemoved[$aReview['external_id']]=true;
   }

   // CZ: Úplný katalog stanoví server z aktuálního stromu, nikoli filtr nebo seznam klienta.
   if($bCatalog&&$sGroup==='all'){
    if(!$bZip)return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment selection.')],400);
    $aItems=[];
    foreach(['document'=>'hc_familytree_documents','media'=>'hc_familytree_research'] as $sType=>$sTable){
     foreach($this->rows($sTable,['tree_id'=>$nTreeId]) as $aRow){
      if($sType==='media'&&($aRow['entity_type']??'')!=='media')continue;
      if(isset($aRemoved[$sType.':'.($aRow['stable_id']??'')]))continue;
      $sPath=(string)($aRow[$sType==='document'?'file_path':'media_path']??'');
      if($sPath!==''&&!filter_var($sPath,FILTER_VALIDATE_URL))$aItems[]=['type'=>$sType,'id'=>(int)$aRow['id']];
     }
    }
    if(!$aItems||count($aItems)>NativeArchiveFormat::MAX_FILES)
     return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment selection.')],400);
   }

   // CZ: autorizace všech záznamů před čtením jediného souboru; pouze ID a typ.
   $aFiles=[];
   foreach($aItems as $aItem){
    if(!is_array($aItem)||!in_array($aItem['type']??null,['document','media'],true)||
       !NativeArchiveFormat::validId($aItem['id']??null))
     return new DataResponse(['error'=>$this->oL10n->t('Invalid attachment selection.')],400);
    $sType=$aItem['type'];$nId=(int)$aItem['id'];
    $aRow=$this->row($sType==='document'?'hc_familytree_documents':'hc_familytree_research',$nId);
    if(!$aRow||(int)$aRow['tree_id']!==$nTreeId||($sType==='media'&&($aRow['entity_type']??'')!=='media'))
     return $this->deny();
    if(isset($aRemoved[$sType.':'.($aRow['stable_id']??'')]))return new DataResponse(['error'=>$this->oL10n->t('Restore the attachment before downloading.')],409);
    $sPath=(string)($aRow[$sType==='document'?'file_path':'media_path']??'');
    if($sPath===''||filter_var($sPath,FILTER_VALIDATE_URL))
     return new DataResponse(['error'=>$this->oL10n->t('Only locally stored files are included in ZIP.')],400);
    $aPayload=$sType==='media'?json_decode((string)($aRow['payload_json']??''),true):[];
    $sName=ExportFilename::attachment($sPath,(string)($aPayload['file_name']??''),(string)($aRow['title']??$aPayload['title']??('attachment_ID_'.$nId)));
    $aFiles[$sType.':'.$nId]=['type'=>$sType,'id'=>$nId,'path'=>$sPath,'name'=>$sName];
   }
   if($bZip&&!class_exists(\ZipArchive::class))
    return new DataResponse(['error'=>$this->oL10n->t('Attachment ZIP could not be created.')],500);
   // CZ: název i adresář vzniknou z jedné časové značky a skutečného názvu stromu.
   $sGroupName=in_array($sGroup,['all','unassigned'],true)?$sGroup:('ID_'.str_replace(',','_',$sGroup));
   if(strlen($sGroupName)>100)$sGroupName='group_'.substr(hash('sha256',$sGroupName),0,12);
   $sScopeName=$bCatalog?$sGroupName:'ID_'.$nPersonId;
   $sZone=$aBody['timezone']??'UTC';
   if(!is_string($sZone)||strlen($sZone)>80||!in_array($sZone,\DateTimeZone::listIdentifiers(\DateTimeZone::ALL_WITH_BC),true))$sZone='UTC';
   $sArchiveName=ExportFilename::build((string)($aTree['name']??'Rodokmen').'_attachments_'.$sScopeName,'zip',new \DateTimeImmutable('now',new \DateTimeZone($sZone)));
   $sArchiveFolder=substr($sArchiveName,0,-4);
   $sTmp=null;$oZip=null;$bOpen=false;$nTotal=0;$aNames=[];
   try {
    if($bZip){
     $sTmp=tempnam(sys_get_temp_dir(),'hc_ft_files_');
     if($sTmp===false)throw new \RuntimeException();
     $oZip=new \ZipArchive();
     if($oZip->open($sTmp,\ZipArchive::CREATE|\ZipArchive::OVERWRITE)!==true)throw new \RuntimeException();
     $bOpen=true;
     if(!$oZip->addEmptyDir($sArchiveFolder))throw new \RuntimeException();
    }
    foreach($aFiles as $aFile){
     // CZ: stejná bezpečná čtecí cesta a limity jako náhledy jednotlivých souborů.
     $oFile=$aFile['type']==='document'?$this->documentFile($aFile['id']):$this->researchMedia($aFile['id']);
     $sName=$aFile['name'];
     if(!$oFile instanceof DataDisplayResponse || $oFile->getStatus()!==200){
      $nStatus=in_array($oFile->getStatus(),[413,415],true)?$oFile->getStatus():404;
      return new DataResponse(['error'=>$this->oL10n->t($nStatus===413?'Attachment exceeds the 48 MiB limit.':($nStatus===415?'Unsupported media format.':'Attachment file is missing.')).' '.$sName],$nStatus);
     }
     $sBytes=$oFile->render();
     if(!is_string($sBytes)||strlen($sBytes)>NativeArchiveFormat::MAX_FILE_BYTES)
      return new DataResponse(['error'=>$this->oL10n->t('Attachment exceeds the 48 MiB limit.')],413);
     $sName=ExportFilename::withMime($sName,(new \finfo(FILEINFO_MIME_TYPE))->buffer($sBytes)?:'application/octet-stream');
     if(!$bZip)return $this->downloadAttachment($sBytes,$sName,true);
     $nTotal+=strlen($sBytes);
     if($nTotal>NativeArchiveFormat::MAX_TOTAL_BYTES)
      return new DataResponse(['error'=>$this->oL10n->t('Attachment ZIP exceeds 256 MiB.')],413);
     $sName=ExportFilename::uniqueAttachment($sName,$aNames);
     if(!$oZip->addFromString($sArchiveFolder.'/'.$sName,$sBytes))throw new \RuntimeException();
    }
    if(!$oZip->close())throw new \RuntimeException();
    $bOpen=false;
    $sArchive=file_get_contents($sTmp);
    if($sArchive===false)throw new \RuntimeException();
    $sName=$sArchiveName;
    return new DataDisplayResponse($sArchive,200,[
     'Content-Type'=>'application/zip','Content-Disposition'=>ExportFilename::contentDisposition($sName),
     'X-HC-Familytree-Filename'=>rawurlencode($sName),
     'X-Content-Type-Options'=>'nosniff','Cache-Control'=>'private, no-store'
    ]);
   }catch(\Throwable){
    return new DataResponse(['error'=>$this->oL10n->t('Attachment ZIP could not be created.')],500);
   }finally{
    if($bOpen){try{$oZip->close();}catch(\Throwable){}}
    if(is_string($sTmp))@unlink($sTmp);
   }
  }

  /**
   * @brief Poskytne původní importní archiv jen oprávněnému uživateli daného rodokmenu.
   * @param int $nId ID rodokmenu.
   * @return Response Stažení zdrojového souboru nebo zamítnutí.
   */
  public function importSourceFile(int $nId):Response {
   $aTree=$this->row('hc_familytree_trees',$nId);
   if(!$aTree||$this->sUid===''||(string)$aTree['owner_uid']!==$this->sUid)return $this->deny();
   $sPath=(string)$this->oRequest->getParam('path','');
   if(!str_starts_with($sPath,'Rodokmen/Import/'.$nId.'/') || !NativeArchiveFormat::safePath($sPath))
    return new JSONResponse(['error'=>'Invalid source archive path.'],400);
   try { $sBytes=$this->oTreeMedia->read($nId,(string)$aTree['owner_uid'],$sPath); }
   catch(\Throwable){return new JSONResponse(['error'=>'Original import archive not found.'],404);}
   $sOriginal='';
   foreach($this->rows('hc_familytree_research',['tree_id'=>$nId,'entity_type'=>'import_report']) as $aReport){
    $aPayload=json_decode((string)($aReport['payload_json']??''),true);
    if(($aPayload['backup_path']??'')===$sPath){$sOriginal=(string)($aPayload['original_filename']??'');break;}
   }
   return $this->downloadAttachment($sBytes,ExportFilename::attachment($sPath,$sOriginal,'import-source'),true);
  }

  /**
   * @brief Stáhne pouze omezený soubor; HTML a aktivní obsah se nikdy nezobrazují inline.
   * @param string $sBytes Ověřené bajty přílohy.
   * @param string $sPath Původní název souboru.
   * @param bool $bForceDownload Vynutí stažení místo náhledu.
   * @return Response Datová odpověď s bezpečnými hlavičkami.
   */
  private function downloadAttachment(string $sBytes,string $sPath,bool $bForceDownload=false):Response {
   if(strlen($sBytes)>48*1024*1024)return new JSONResponse(['error'=>'File exceeds the supported limit.'],413);
   $sMime=(new \finfo(FILEINFO_MIME_TYPE))->buffer($sBytes)?:'application/octet-stream';
   $aInline=['image/jpeg','image/png','image/gif','image/webp','application/pdf'];
   $bInline=!$bForceDownload&&in_array($sMime,$aInline,true);
   $sFile=ExportFilename::withMime(basename($sPath),$sMime);
   $aHeaders=[
    'Content-Type'=>$bInline?$sMime:'application/octet-stream',
    'Content-Disposition'=>$bInline?'inline; filename="attachment"; filename*=UTF-8\'\''.rawurlencode($sFile):ExportFilename::contentDisposition($sFile),
    'X-Content-Type-Options'=>'nosniff',
    'Cache-Control'=>'private, no-store',
   ];
   if($bForceDownload)$aHeaders['X-HC-Familytree-Filename']=rawurlencode($sFile);
   return new DataDisplayResponse($sBytes,200,$aHeaders);
  }

  /**
 * @brief Uloží share používané v GenealogyService.
 * @param int $nTreeId Identifikátor rodokmenu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function saveShare(int $nTreeId):DataResponse{$oT=$this->row('hc_familytree_trees',$nTreeId);if(!$oT||$oT['owner_uid']!==$this->sUid)return $this->deny();$aB=$this->body();$sType=(string)($aB['share_type']??'user');$oWith=(string)($aB['share_with']??'');$bValid=$sType==='user'?$this->oUsers->userExists($oWith):($sType==='group'&&$this->oGroups->groupExists($oWith));if($oWith===''||!$bValid)return new DataResponse(['error'=>$this->oL10n->t('Invalid user or group.')],400);$oPermission=($aB['permission']??'view')==='edit'?'edit':'view';foreach($this->rows('hc_familytree_shares',['tree_id'=>$nTreeId]) as $oShare)if($oShare['share_type']===$sType&&$oShare['share_with']===$oWith){$this->update('hc_familytree_shares',(int)$oShare['id'],['permission'=>$oPermission]);return new DataResponse($this->row('hc_familytree_shares',(int)$oShare['id']));}$nId=$this->insert('hc_familytree_shares',['tree_id'=>$nTreeId,'share_type'=>$sType,'share_with'=>$oWith,'permission'=>$oPermission]);return new DataResponse($this->row('hc_familytree_shares',$nId));}
  /**
 * @brief Odstraní share používané v GenealogyService.
 * @param int $nId Identifikátor cílového záznamu.
 * @return DataResponse HTTP odpověď s výslednými daty nebo chybovou zprávou ve formátu JSON.
 */
  public function deleteShare(int $nId):DataResponse{$oS=$this->row('hc_familytree_shares',$nId);$oT=$oS?$this->row('hc_familytree_trees',(int)$oS['tree_id']):null;if(!$oT||$oT['owner_uid']!==$this->sUid)return $this->deny();$this->delete('hc_familytree_shares',$nId);return new DataResponse(['ok'=>true]);}
}

<?php
declare(strict_types=1);
/* 2026-12-12 / 1.6.6 – ověření existujícími doklady; a pole, s text, n číslo, o objekt. */
/* 2026-12-12 / 1.6.1 – osobní barvy, validace, izolace a obnova; a pole, s text, o objekt. */
/* 2026-12-12 / 1.6.0 – kontrola stabilního načítání osob a vztahů; s text, n číslo, a pole, o objekt. */
/** 2026-12-12 / 1.5.8 – regresní test HTTP návratových typů a zápisu ověření.
 * Maďarská notace: a pole, s text, n číslo, o objekt, b bool, fn funkce.
 * Izolované dvojníky Nextcloudu a DB; DataResponse a JSONResponse jsou sourozenci, nikoliv podtřídy.
 */
namespace OCP { interface IRequest {} interface IDBConnection {} interface IL10N {} interface IUserManager {} interface IConfig {} interface IGroupManager {} }
namespace OCP\AppFramework { class Controller {} }
namespace OCP\AppFramework\Http {
 class Response {public function __construct(public mixed $data=[],public int $status=200){}}
 class DataResponse extends Response {} class JSONResponse extends Response {}
}
namespace OCA\HcFamilyTree\Service {
 class TreeMediaStorage {public function has(int $nTreeId,string $sPath):bool{return $sPath==='valid.jpg';}}
 /** Izolovaný dvojník badatelského filtru; vstup ID stromu, výstup prázdné pole. */
 class ResearchImportService {
  /** Vrací prázdné badatelské záznamy pro test. @param int $nTreeId ID stromu. @return array Prázdný seznam. */
  public function records(int $nTreeId):array{return [];}
  /** Zachová pořadí vstupních vztahů. @param array $aRows Vztahy. @param array $aResearch Důkazy. @return array Vstupní vztahy. */
  public function visibleRelations(array $aRows,array $aResearch):array{return $aRows;}
 }
 class ResearchJournalService {
  public array $aAudit=[];
  public static function uid():string{return bin2hex(random_bytes(16));}
  public static function json(mixed $oValue):string{return json_encode($oValue,JSON_THROW_ON_ERROR);}
  public function audit(int $nTreeId,string $sTable,string $sUid,string $sAction,string $sActor,?array $aBefore,?array $aAfter,string $sReason=''):void{$this->aAudit[]=$aAfter;}
 }
}
namespace {
 use OCA\HcFamilyTree\Service\GenealogyService;
 use OCA\HcFamilyTree\Service\ResearchJournalService;
 use OCA\HcFamilyTree\Controller\GenealogyController;
 use OCP\AppFramework\Http\DataResponse;
 require __DIR__.'/../src/lib/Service/NativeArchiveFormat.php';
 require __DIR__.'/../src/lib/Service/ParentLinkVerification.php';
 require __DIR__.'/../src/lib/Service/GenealogyService.php';
 require __DIR__.'/../src/lib/Controller/GenealogyController.php';
 /** @brief Izolované parametry požadavku. Výstup pole či výchozí hodnota. */
 class RequestFixture implements \OCP\IRequest {public array $aData=[];public function getParams():array{return $this->aData;}public function getParam(string $sKey,mixed $oDefault=null):mixed{return $this->aData[$sKey]??$oDefault;}}
 /** @brief Izolovaný překladač. */
 class L10nFixture implements \OCP\IL10N {public function t(string $sKey):string{return $sKey;}}
 /** @brief Izolovaný správce uživatelů bez skupin. */
 class UsersFixture implements \OCP\IUserManager {public function get(string $sUid):mixed{return null;}}
 /** Izolovaná osobní konfigurace, vstup UID a klíč, výstup uložená hodnota. */
 class ConfigFixture implements \OCP\IConfig {
  public array $aValues=[];
  /** Čte osobní hodnotu. @return string Hodnota či výchozí. */
  public function getUserValue(string $sUid,string $sApp,string $sKey,string $sDefault=''):string{return $this->aValues[$sUid][$sApp][$sKey]??$sDefault;}
  /** Zapíše osobní hodnotu do izolované konfigurace. @return void */
  public function setUserValue(string $sUid,string $sApp,string $sKey,string $sValue):void{$this->aValues[$sUid][$sApp][$sKey]=$sValue;}
  /** Vrátí výchozí globální hodnotu, bez zápisu. @return string */
  public function getAppValue(string $sApp,string $sKey,string $sDefault=''):string{return $sDefault;}
 }
 /** Dvojník skupin pro běžného uživatele. */
 class GroupsFixture implements \OCP\IGroupManager {
  /** Vrací false pro libovolné UID. @return bool */
  public function isAdmin(string $sUid):bool{return false;}
 }
 /** @brief Minimální paměťová databáze; transakce pouze pro účely testu. */
 class DbFixture implements \OCP\IDBConnection {
  public array $aTables=['hc_familytree_trees'=>[['id'=>1,'owner_uid'=>'owner'],['id'=>2,'owner_uid'=>'other']], 'hc_familytree_relations'=>[['id'=>219,'tree_id'=>1,'type'=>'parent','stable_id'=>'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'],['id'=>220,'tree_id'=>1,'type'=>'partner','stable_id'=>'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'],['id'=>221,'tree_id'=>2,'type'=>'parent','stable_id'=>'cccccccccccccccccccccccccccccccc']], 'hc_familytree_documents'=>[['id'=>30,'tree_id'=>1,'document_type'=>'journal_attachment','file_path'=>'valid.jpg','title'=>'Birth.jpg'],['id'=>31,'tree_id'=>2,'document_type'=>'journal_attachment','file_path'=>'valid.jpg','title'=>'Other.jpg']], 'hc_familytree_research'=>[], 'hc_familytree_shares'=>[], 'hc_familytree_history'=>[]];
  public int $nLast=1000;public function getQueryBuilder():QueryFixture{return new QueryFixture($this);}public function lastInsertId(string $sTable):int{return $this->nLast;}public function beginTransaction():void{}public function commit():void{}public function rollBack():void{}
 }
 /** @brief Dvojník operací select, insert a update použitých službou; vstup podmínky, výstup řádky. */
 class QueryFixture {
  private string $sTable='',$sMode='',$sOrder='';private array $aWhere=[],$aData=[],$aResult=[];
  public function __construct(private DbFixture $oDb){}
  public function select(string $sFields):self{$this->sMode='select';return $this;}public function from(string $sTable):self{$this->sTable=$sTable;return $this;}
  public function expr():self{return $this;}public function createNamedParameter(mixed $oValue):mixed{return $oValue;}public function eq(string $sKey,mixed $oValue):array{return [$sKey,$oValue];}
  public function andWhere(array $aCondition):self{$this->aWhere[]=$aCondition;return $this;}public function where(array $aCondition):self{return $this->andWhere($aCondition);}
  public function insert(string $sTable):self{$this->sTable=$sTable;$this->sMode='insert';return $this;}public function update(string $sTable):self{$this->sTable=$sTable;$this->sMode='update';return $this;}
  public function setValue(string $sKey,mixed $oValue):self{$this->aData[$sKey]=$oValue;return $this;}public function set(string $sKey,mixed $oValue):self{return $this->setValue($sKey,$oValue);}
  private function matches(array $aRow):bool{foreach($this->aWhere as [$sKey,$oValue])if(($aRow[$sKey]??null)!=$oValue)return false;return true;}
  /** Ověří pevné řazení ID. @param string $sColumn Sloupec. @param string $sDirection Směr. @return self Dvojník dotazu. */
  public function orderBy(string $sColumn,string $sDirection):self{if($sColumn!=='id'||$sDirection!=='ASC')throw new RuntimeException('Unexpected sort');$this->sOrder=$sColumn;return $this;}
  /** Simuluje SELECT s filtrem a případným řazením; bez zápisu. @return self Výsledek dotazu. */
  public function executeQuery():self{$this->aResult=array_values(array_filter($this->oDb->aTables[$this->sTable]??[],fn(array $aRow):bool=>$this->matches($aRow)));if($this->sOrder==='id'){
   /** Porovná číselná ID. @param array $aLeft První řádek. @param array $aRight Druhý řádek. @return int Pořadí. */
   usort($this->aResult,fn(array $aLeft,array $aRight):int=>(int)$aLeft['id']<=>(int)$aRight['id']);}return $this;}public function fetchAllAssociative():array{return $this->aResult;}
  public function executeStatement():int{if($this->sMode==='insert'){$this->oDb->aTables[$this->sTable][]=['id'=>++$this->oDb->nLast]+$this->aData;return 1;}foreach($this->oDb->aTables[$this->sTable] as &$aRow)if($this->matches($aRow))$aRow=array_replace($aRow,$this->aData);unset($aRow);return 1;}
 }
 /** @brief Vloží izolované závislosti do skutečné služby. */
 function inject(object $oObject,string $sProperty,mixed $oValue):void{(new ReflectionProperty($oObject,$sProperty))->setValue($oObject,$oValue);}
 /** @brief Ověří typ, HTTP stav a tělo skutečné metody kontroleru. */
 function expectResponse(DataResponse $oResponse,int $nStatus,string $sLabel):void{if($oResponse->status!==$nStatus||($nStatus>=400&&!isset($oResponse->data['error'])))throw new RuntimeException($sLabel);echo "PASS $sLabel\n";}
 $oRequest=new RequestFixture();$oDb=new DbFixture();$oJournal=new ResearchJournalService();
 $oService=(new ReflectionClass(GenealogyService::class))->newInstanceWithoutConstructor();
 foreach(['oRequest'=>$oRequest,'oDb'=>$oDb,'oL10n'=>new L10nFixture(),'oUsers'=>new UsersFixture(),'oJournal'=>$oJournal,'oTreeMedia'=>new \OCA\HcFamilyTree\Service\TreeMediaStorage(),'sUid'=>'owner'] as $sProp=>$oValue)inject($oService,$sProp,$oValue);
 $oController=(new ReflectionClass(GenealogyController::class))->newInstanceWithoutConstructor();inject($oController,'oService',$oService);
 $aBase=['status'=>'verified','source_type'=>'primary','reason'=>'Test','confirmed'=>true];$oRequest->aData=$aBase;
 expectResponse($oController->verifyParentLink(219),400,'Missing evidence returns HTTP 400, not TypeError');
 expectResponse($oController->verifyParentLink(220),400,'Partner link without evidence rejected with HTTP 400');
 expectResponse($oController->verifyParentLink(221),403,'Foreign tree rejected with HTTP 403');
 expectResponse($oController->parentLinkHistory(999),403,'Missing history target returns HTTP 403');
 $oRequest->aData=$aBase+['document_id'=>31];expectResponse($oController->verifyParentLink(219),400,'Foreign document rejected with HTTP 400');
 $oRequest->aData=array_replace($aBase,['reason'=>'','reason_code'=>'personal_knowledge','confirmed'=>false]);expectResponse($oController->verifyParentLink(219),400,'Missing confirmation returns HTTP 400');
 if(count($oDb->aTables['hc_familytree_research'])!==0)throw new RuntimeException('Invalid input wrote data');
 $oRequest->aData['confirmed']=true;expectResponse($oController->verifyParentLink(219),200,'Personal knowledge saved through controller');
 $oRequest->aData=array_replace($aBase,['reason'=>'','reason_code'=>'birth_certificate','document_id'=>30]);expectResponse($oController->verifyParentLink(219),200,'Document preset updates through controller');
 $aRows=$oDb->aTables['hc_familytree_research'];if(count($aRows)!==1||count($oJournal->aAudit)!==2||json_decode($aRows[0]['payload_json'],true)['reason_code']!=='birth_certificate')throw new RuntimeException('Review not correctly persisted or audited');echo "PASS Review updated, history preserved\n";
 // CZ: stejné API přijímá již připojené dokumenty bez vytváření dalších příloh.
 foreach([[32,1,'Rodný list','valid.jpg'],[33,1,'Oddací list','valid.jpg'],[34,1,'person_photo','valid.jpg'],[35,1,'Rodný list','missing.pdf'],[36,2,'Rodný list','valid.jpg'],[37,1,'Matrika','https://example.org/register'],[38,1,'Rodný list','../private.pdf']] as [$nId,$nTree,$sType,$sPath]){
  $oDb->aTables['hc_familytree_documents'][]=['id'=>$nId,'tree_id'=>$nTree,'document_type'=>$sType,'file_path'=>$sPath,'title'=>$sType];
 }
 $aOriginalDocuments=$oDb->aTables['hc_familytree_documents'];
 foreach([32=>'birth_certificate',33=>'marriage_certificate',37=>'register_record'] as $nId=>$sReason){
  $oRequest->aData=array_replace($aBase,['reason'=>'','reason_code'=>$sReason,'document_id'=>$nId]);
  expectResponse($oController->verifyParentLink(219),200,'Existing document used: '.$sReason);
  $aSaved=json_decode($oDb->aTables['hc_familytree_research'][0]['payload_json'],true);
  if($aSaved['document_id']!==$nId||$aSaved['reason_code']!==$sReason)throw new RuntimeException('Wrong document reference');
 }
 $aBeforeReview=$oDb->aTables['hc_familytree_research'];$nAudit=count($oJournal->aAudit);
 foreach([34,35,36,38,999] as $nId){$oRequest->aData=array_replace($aBase,['document_id'=>$nId]);expectResponse($oController->verifyParentLink(219),400,'Invalid evidence rejected: '.$nId);}
 if($aBeforeReview!==$oDb->aTables['hc_familytree_research']||$nAudit!==count($oJournal->aAudit)||$aOriginalDocuments!==$oDb->aTables['hc_familytree_documents'])throw new RuntimeException('Rejected evidence changed data or created duplicate documents');
 echo "PASS Existing evidence is referenced, not duplicated; invalid evidence does not mutate data\n";
 $oDb->aTables['hc_familytree_people']=[['id'=>10,'tree_id'=>1,'stable_id'=>str_repeat('d',32),'given_name'=>'Eva','surname'=>'Test'],['id'=>11,'tree_id'=>2,'stable_id'=>str_repeat('e',32)]];
 $aTestimony=['status'=>'verified','source_type'=>'family','reason_code'=>'person_testimony','confirmed'=>true,'witness_person_id'=>10];
 $oRequest->aData=$aTestimony;expectResponse($oController->verifyParentLink(219),200,'Witness without document');
 $aSaved=json_decode($oDb->aTables['hc_familytree_research'][0]['payload_json'],true);
 if($aSaved['witness_name']!=='Eva Test'||$aSaved['witness_person_id']!==10||$aSaved['document_id']!==null)throw new RuntimeException('Wrong witness');
 $aBeforeReview=$oDb->aTables['hc_familytree_research'];$nAudit=count($oJournal->aAudit);
 foreach([11,999,null] as $nId){$oRequest->aData=array_replace($aTestimony,['witness_person_id'=>$nId]);expectResponse($oController->verifyParentLink(219),400,'Foreign or missing witness rejected');}
 if($aBeforeReview!==$oDb->aTables['hc_familytree_research']||$nAudit!==count($oJournal->aAudit))throw new RuntimeException('Invalid witness wrote data');
 // 2026-12-12 / 1.6.8 – partnerství má samostatné posouzení a nesmí změnit rodičovství.
 $aParentBefore=$oDb->aTables['hc_familytree_research'][0];
 $oRequest->aData=array_replace($aBase,['reason'=>'','reason_code'=>'marriage_certificate','document_id'=>33]);expectResponse($oController->verifyParentLink(220),200,'Partnership verified with existing marriage certificate');
 $aPartner=$oDb->aTables['hc_familytree_research'][1];
 if($aPartner['entity_type']!=='partner_verification'||$aPartner['origin_key']!=='local_partner_verification'||$aPartner['native_id']!==220||json_decode($aPartner['payload_json'],true)['document_id']!==33||$aParentBefore!==$oDb->aTables['hc_familytree_research'][0])throw new RuntimeException('Partnership review corrupted parent review');
 $oRequest->aData=$aTestimony;expectResponse($oController->verifyParentLink(220),200,'Partnership verified by witness without document');
 $oRequest->aData=array_replace($aTestimony,['witness_person_id'=>11]);expectResponse($oController->verifyParentLink(220),400,'Partnership refuses foreign witness');
 $oRequest->aData=array_replace($aBase,['document_id'=>36]);expectResponse($oController->verifyParentLink(220),400,'Partnership refuses foreign document');
 if($aParentBefore!==$oDb->aTables['hc_familytree_research'][0])throw new RuntimeException('Parent review changed');
 expectResponse($oController->parentLinkHistory(220),200,'Partnership history endpoint available');
 $oRequest->aData=[];expectResponse($oController->createRelation(1),400,'Ordinary relationship validation returns HTTP 400');
 expectResponse($oController->createRelation(2),403,'Ordinary relationship permission failure returns HTTP 403');
 inject($oService,'oResearch',new \OCA\HcFamilyTree\Service\ResearchImportService());
 $oDb->aTables['hc_familytree_people']=[['id'=>10,'tree_id'=>1,'position_x'=>42],['id'=>3,'tree_id'=>2],['id'=>2,'tree_id'=>1,'position_x'=>99]];
 $oDb->aTables['hc_familytree_relations']=array_reverse($oDb->aTables['hc_familytree_relations']);
 $aBefore=$oDb->aTables;$oTreeResponse=$oService->tree(1);$aTree=$oTreeResponse->data;
 if(array_column($aTree['people'],'id')!==[2,10]||array_column($aTree['relationships'],'id')!==[219,220])throw new RuntimeException('Tree ordering/filtering failed');
 if(array_column($aTree['people'],'position_x')!==[99,42]||$aBefore!==$oDb->aTables)throw new RuntimeException('Tree read mutated data');
 $oDb->aTables['hc_familytree_people']=array_reverse($oDb->aTables['hc_familytree_people']);$oDb->aTables['hc_familytree_relations']=array_reverse($oDb->aTables['hc_familytree_relations']);
 if($aTree!==$oService->tree(1)->data)throw new RuntimeException('Tree ordering not stable');
 echo "PASS Tree people and relations ordered, foreign rows excluded, positions preserved, repeated reads stable\n";
 expectResponse($oService->tree(2),403,'Tree access unchanged');
 $oConfig=new ConfigFixture();inject($oService,'oConfig',$oConfig);inject($oService,'oGroups',new GroupsFixture());
 $aDefaults=['parent'=>'#537bc9','branch'=>'#537bc9','siblings'=>'#c1802b','partner'=>'#37a574','challenged'=>'#537bc9'];
 if($oController->treePreferences()->data['relationshipColors']!==$aDefaults)throw new RuntimeException('Default colors');echo "PASS Default palette\n";
 $aCustom=['parent'=>'#AABBCC','branch'=>'#112233','siblings'=>'#223344','partner'=>'#334455','challenged'=>'#445566'];
 $oRequest->aData=['relationshipColors'=>$aCustom];$oResponse=$oController->updateTreePreferences();expectResponse($oResponse,200,'Custom colors saved through controller');
 $aCustom['parent']='#aabbcc';if($oResponse->data['relationshipColors']!==$aCustom||$oController->treePreferences()->data['relationshipColors']!==$aCustom)throw new RuntimeException('Persisted palette');echo "PASS Normalized palette persists\n";
 $aConfigBefore=$oConfig->aValues;
 foreach([null,[],['parent'=>'#112233'],array_replace($aCustom,['parent'=>'url(javascript:bad)']),array_replace($aCustom,['parent'=>['#ffffff']]),$aCustom+['unknown'=>'#123456']] as $oInvalid){
  $oRequest->aData=['relationshipColors'=>$oInvalid,'orderLocked'=>false];expectResponse($oController->updateTreePreferences(),400,'Invalid palette rejected');
  if($oConfig->aValues!==$aConfigBefore)throw new RuntimeException('Invalid palette wrote config');
 }
 inject($oService,'sUid','other');if($oController->treePreferences()->data['relationshipColors']!==$aDefaults)throw new RuntimeException('Palette leaked between users');echo "PASS Other account has own palette\n";
 inject($oService,'sUid','');expectResponse($oController->updateTreePreferences(),403,'Anonymous palette rejected');
 inject($oService,'sUid','owner');$oRequest->aData=['relationshipColors'=>$aDefaults];expectResponse($oController->updateTreePreferences(),200,'Reset colors');
 if($oController->treePreferences()->data['relationshipColors']!==$aDefaults)throw new RuntimeException('Reset not persistent');
 $oConfig->setUserValue('owner','hc_familytree','relationship_colors','{"parent":"#AABBCC","branch":"invalid"}');$aExpected=$aDefaults;$aExpected['parent']='#aabbcc';
 if($oController->treePreferences()->data['relationshipColors']!==$aExpected)throw new RuntimeException('Corrupt stored color fallback');echo "PASS Invalid stored colors fallback safely\n";

 $aMonoDefault=['parent'=>'solid','branch'=>'solid','siblings'=>'dash','partner'=>'dashdot','challenged'=>'dot'];
 $aMonoCustom=['parent'=>'dashdotdot','branch'=>'dot','siblings'=>'solid','partner'=>'dash','challenged'=>'dashdot'];
 if($oController->treePreferences()->data['relationshipMono']!==$aMonoDefault||$oController->treePreferences()->data['relationshipCrossing']!=='classic')throw new RuntimeException('Default style preferences');
 foreach(['gap','arc','dot','classic'] as $sMode){
  $oRequest->aData=['relationshipMono'=>$aMonoCustom,'relationshipCrossing'=>$sMode];$oResponse=$oController->updateTreePreferences();expectResponse($oResponse,200,'Style mode '.$sMode);
  if($oResponse->data['relationshipMono']!==$aMonoCustom||$oController->treePreferences()->data['relationshipCrossing']!==$sMode)throw new RuntimeException('Style not persisted');
 }
 $aConfigBefore=$oConfig->aValues;
 foreach([['relationshipMono'=>null],['relationshipMono'=>['parent'=>'dot']],['relationshipMono'=>array_replace($aMonoCustom,['parent'=>'url(bad)'])],['relationshipMono'=>$aMonoCustom+['unknown'=>'dot']],['relationshipCrossing'=>['dot']],['relationshipCrossing'=>'unknown']] as $aInvalid){
  $oRequest->aData=$aInvalid+['relationshipColors'=>$aCustom,'orderLocked'=>false];expectResponse($oController->updateTreePreferences(),400,'Invalid style preference');
  if($oConfig->aValues!==$aConfigBefore)throw new RuntimeException('Invalid style wrote config');
 }
 inject($oService,'sUid','other');$aOther=$oController->treePreferences()->data;
 if($aOther['relationshipMono']!==$aMonoDefault||$aOther['relationshipCrossing']!=='classic')throw new RuntimeException('Style leaked between users');
 inject($oService,'sUid','owner');$oRequest->aData=['relationshipMono'=>$aMonoDefault,'relationshipCrossing'=>'classic'];expectResponse($oController->updateTreePreferences(),200,'Reset styles');
 $oConfig->setUserValue('owner','hc_familytree','relationship_mono','{"parent":"dot","branch":"invalid"}');$oConfig->setUserValue('owner','hc_familytree','relationship_crossing','invalid');$aRecovered=$oController->treePreferences()->data;
 if($aRecovered['relationshipMono']!==array_replace($aMonoDefault,['parent'=>'dot'])||$aRecovered['relationshipCrossing']!=='classic')throw new RuntimeException('Corrupt style fallback');echo "PASS personal styles, reset and corrupt values\n";

 $aVerificationDefault=['official'=>'#207247','testimony'=>'#2563b8','other'=>'#646b75'];
 if($oController->treePreferences()->data['verificationColors']!==$aVerificationDefault)throw new RuntimeException('Default verification palette');
 $aVerificationCustom=['official'=>'#abcdef','testimony'=>'#123456','other'=>'#654321'];$oRequest->aData=['verificationColors'=>$aVerificationCustom];expectResponse($oController->updateTreePreferences(),200,'Custom verification colors');
 if($oController->treePreferences()->data['verificationColors']!==$aVerificationCustom)throw new RuntimeException('Verification palette persistence');
 $aConfigBefore=$oConfig->aValues;$oRequest->aData=['verificationColors'=>array_replace($aVerificationCustom,['official'=>'bad']),'orderLocked'=>false];expectResponse($oController->updateTreePreferences(),400,'Invalid verification palette');
 if($aConfigBefore!==$oConfig->aValues)throw new RuntimeException('Invalid palette wrote config');
 inject($oService,'sUid','other');if($oController->treePreferences()->data['verificationColors']!==$aVerificationDefault)throw new RuntimeException('Verification palette leaked');
 inject($oService,'sUid','owner');$oRequest->aData=['verificationColors'=>$aVerificationDefault];expectResponse($oController->updateTreePreferences(),200,'Reset verification colors');
 echo "PASS Verification palette persistence, account isolation and reset\n";

 // 1.6.11 – osobní volba příručky, striktní boolean, izolace účtů a bez zápisu při chybě.
 if($oController->treePreferences()->data['showGuideShortcuts']!==true)throw new RuntimeException('Default guide shortcuts');
 $oRequest->aData=['showGuideShortcuts'=>false];expectResponse($oController->updateTreePreferences(),200,'Disable guide shortcuts');
 if($oController->treePreferences()->data['showGuideShortcuts']!==false)throw new RuntimeException('Guide visibility not persisted');
 $aConfigBefore=$oConfig->aValues;
 foreach(['false',0,null,[]] as $oInvalid){$oRequest->aData=['showGuideShortcuts'=>$oInvalid,'orderLocked'=>false];expectResponse($oController->updateTreePreferences(),400,'Invalid guide shortcut preference');if($oConfig->aValues!==$aConfigBefore)throw new RuntimeException('Invalid guide preference wrote config');}
 inject($oService,'sUid','other');if($oController->treePreferences()->data['showGuideShortcuts']!==true)throw new RuntimeException('Guide preference leaked');
 inject($oService,'sUid','owner');$oRequest->aData=['showGuideShortcuts'=>true];expectResponse($oController->updateTreePreferences(),200,'Enable guide shortcuts');
 if($oController->treePreferences()->data['showGuideShortcuts']!==true)throw new RuntimeException('Guide preference not restored');
 echo "PASS Guide account isolation and restore\n";

}

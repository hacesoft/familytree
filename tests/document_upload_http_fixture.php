<?php
declare(strict_types=1);
/** 2026-12-12 / 1.5.9 – HTTP fixture pro skutečný multipart upload, izolované DB a AppData.
 * Maďarská notace: a pole, s text, n číslo, o objekt, b bool, fn funkce.
 * Izolované dvojníky Nextcloudu a DB; DataResponse a JSONResponse jsou sourozenci, nikoliv podtřídy.
 */
namespace OCP { interface IRequest {} interface IDBConnection {} interface IL10N {} interface IUserManager {} }
namespace OCP\AppFramework { class Controller {} }
namespace OCP\AppFramework\Http {
 class Response {public function __construct(public mixed $data=[],public int $status=200){}}
 class DataResponse extends Response {} class JSONResponse extends Response {}
}
namespace OCA\HcFamilyTree\Service {
 class TreeMediaStorage {
  public array $aFiles=[];
  public function storeCopy(int $nTreeId,string $sPath,string $sBytes):void{$this->aFiles[$nTreeId.':'.$sPath]=base64_encode($sBytes);}
  public function removeCopy(int $nTreeId,string $sPath):void{unset($this->aFiles[$nTreeId.':'.$sPath]);}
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
 class RequestFixture implements \OCP\IRequest {public array $aData=[];public function getUploadedFile(string $sKey):mixed{return $_FILES[$sKey]??null;}public function getParams():array{return $this->aData;}public function getParam(string $sKey,mixed $oDefault=null):mixed{return $this->aData[$sKey]??$oDefault;}}
 /** @brief Izolovaný překladač. */
 class L10nFixture implements \OCP\IL10N {public function t(string $sKey):string{return $sKey;}}
 /** @brief Izolovaný správce uživatelů bez skupin. */
 class UsersFixture implements \OCP\IUserManager {public function get(string $sUid):mixed{return null;}}
 /** @brief Minimální paměťová databáze; transakce pouze pro účely testu. */
 class DbFixture implements \OCP\IDBConnection {
  public array $aTables=['hc_familytree_trees'=>[['id'=>1,'owner_uid'=>'owner'],['id'=>2,'owner_uid'=>'other']], 'hc_familytree_relations'=>[['id'=>219,'tree_id'=>1,'type'=>'parent','stable_id'=>'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'],['id'=>220,'tree_id'=>1,'type'=>'partner','stable_id'=>'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb'],['id'=>221,'tree_id'=>2,'type'=>'parent','stable_id'=>'cccccccccccccccccccccccccccccccc']], 'hc_familytree_documents'=>[['id'=>30,'tree_id'=>1,'document_type'=>'journal_attachment','file_path'=>'valid.jpg','title'=>'Birth.jpg'],['id'=>31,'tree_id'=>2,'document_type'=>'journal_attachment','file_path'=>'valid.jpg','title'=>'Other.jpg']], 'hc_familytree_research'=>[], 'hc_familytree_shares'=>[], 'hc_familytree_history'=>[]];
  public int $nLast=1000;public function getQueryBuilder():QueryFixture{return new QueryFixture($this);}public function lastInsertId(string $sTable):int{return $this->nLast;}private array $aBackup=[];public function beginTransaction():void{$this->aBackup=$this->aTables;}public function commit():void{}public function rollBack():void{$this->aTables=$this->aBackup;}
 }
 /** @brief Dvojník operací select, insert a update použitých službou; vstup podmínky, výstup řádky. */
 class QueryFixture {
  private string $sTable='',$sMode='';private array $aWhere=[],$aData=[],$aResult=[];
  public function __construct(private DbFixture $oDb){}
  public function select(string $sFields):self{$this->sMode='select';return $this;}public function from(string $sTable):self{$this->sTable=$sTable;return $this;}
  public function expr():self{return $this;}public function createNamedParameter(mixed $oValue):mixed{return $oValue;}public function eq(string $sKey,mixed $oValue):array{return [$sKey,$oValue];}
  public function andWhere(array $aCondition):self{$this->aWhere[]=$aCondition;return $this;}public function where(array $aCondition):self{return $this->andWhere($aCondition);}
  public function delete(string $sTable):self{$this->sTable=$sTable;$this->sMode='delete';return $this;}public function insert(string $sTable):self{$this->sTable=$sTable;$this->sMode='insert';return $this;}public function update(string $sTable):self{$this->sTable=$sTable;$this->sMode='update';return $this;}
  public function setValue(string $sKey,mixed $oValue):self{$this->aData[$sKey]=$oValue;return $this;}public function set(string $sKey,mixed $oValue):self{return $this->setValue($sKey,$oValue);}
  private function matches(array $aRow):bool{foreach($this->aWhere as [$sKey,$oValue])if(($aRow[$sKey]??null)!=$oValue)return false;return true;}
  public function executeQuery():self{$this->aResult=array_values(array_filter($this->oDb->aTables[$this->sTable]??[],fn(array $aRow):bool=>$this->matches($aRow)));return $this;}public function fetchAllAssociative():array{return $this->aResult;}
  public function executeStatement():int{if($this->sMode==='delete'){$this->oDb->aTables[$this->sTable]=array_values(array_filter($this->oDb->aTables[$this->sTable]??[],fn($aRow)=>!$this->matches($aRow)));return 1;}if($this->sMode==='insert'){if($this->sTable==='hc_familytree_doc_links'&&isset($_GET['fail']))throw new RuntimeException('fixture DB failure');$this->oDb->aTables[$this->sTable][]=['id'=>++$this->oDb->nLast]+$this->aData;return 1;}foreach($this->oDb->aTables[$this->sTable] as &$aRow)if($this->matches($aRow))$aRow=array_replace($aRow,$this->aData);unset($aRow);return 1;}
 }
 /** @brief Vloží izolované závislosti do skutečné služby. */
 function inject(object $oObject,string $sProperty,mixed $oValue):void{(new ReflectionProperty($oObject,$sProperty))->setValue($oObject,$oValue);}
 /** @brief Ověří typ, HTTP stav a tělo skutečné metody kontroleru. */
 function expectResponse(DataResponse $oResponse,int $nStatus,string $sLabel):void{if($oResponse->status!==$nStatus||($nStatus>=400&&!isset($oResponse->data['error'])))throw new RuntimeException($sLabel);echo "PASS $sLabel\n";}
 $oRequest=new RequestFixture();$oDb=new DbFixture();$oJournal=new ResearchJournalService();
 $oMedia=new \OCA\HcFamilyTree\Service\TreeMediaStorage();
 $oService=(new ReflectionClass(GenealogyService::class))->newInstanceWithoutConstructor();
 foreach(['oRequest'=>$oRequest,'oDb'=>$oDb,'oL10n'=>new L10nFixture(),'oUsers'=>new UsersFixture(),'oJournal'=>$oJournal,'oTreeMedia'=>$oMedia,'sUid'=>'owner'] as $sProp=>$oValue)inject($oService,$sProp,$oValue);
 $oController=(new ReflectionClass(GenealogyController::class))->newInstanceWithoutConstructor();inject($oController,'oService',$oService);
 $oRequest->aData=$_POST;
 $oDb->aTables['hc_familytree_people']=[['id'=>1,'tree_id'=>1],['id'=>2,'tree_id'=>2]];
 $oDb->aTables['hc_familytree_documents']=[];$oDb->aTables['hc_familytree_doc_links']=[];
 $oResponse=$oController->createTreeDocument((int)($_GET['tree']??1));
 http_response_code($oResponse->status);header('Content-Type: application/json');echo json_encode(['response'=>$oResponse->data,'files'=>$oMedia->aFiles,'documents'=>$oDb->aTables['hc_familytree_documents'],'links'=>$oDb->aTables['hc_familytree_doc_links']],JSON_THROW_ON_ERROR);
}

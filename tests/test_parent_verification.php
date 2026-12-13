<?php
declare(strict_types=1);
/* 2026-12-12 / 1.6.6 – validace zálohy běžných dokladů; a pole, s text. */
/** 2026-12-12 / 1.5.8 – testy předvoleb a osobní znalosti. */
/** 2026-12-12 / 1.5.7 – syntetické ověření validace a nativního archivu; a pole, n číslo, s text, b bool. */
require __DIR__.'/../src/lib/Service/ParentLinkVerification.php';
require __DIR__.'/../src/lib/Service/NativeArchiveFormat.php';
use OCA\HcFamilyTree\Service\ParentLinkVerification as V;
use OCA\HcFamilyTree\Service\NativeArchiveFormat as F;
/** @brief Zastaví test při nesplněném očekávání. @param bool $bOk Výsledek. @param string $sName Scénář. @return void */
function check(bool $bOk,string $sName):void {if(!$bOk)throw new RuntimeException($sName);echo "PASS $sName\n";}
/** @brief Očekává odmítnutí neplatného vstupu. @param callable $fnAction Testovaná akce. @return bool Odmítnutí. */
function rejected(callable $fnAction):bool {try{$fnAction();return false;}catch(InvalidArgumentException){return true;}}
/** @brief Vytvoří syntetický řádek archivu. @return array Řádek. */
function row(int $nId,int $nTree,int $nStable,array $aData=[]):array{return ['id'=>$nId,'tree_id'=>$nTree,'stable_id'=>str_pad(dechex($nStable),32,'0',STR_PAD_LEFT)]+$aData;}
$aBase=['status'=>'verified','source_type'=>'primary','reason'=>'Names match the original register','confirmed'=>true];
$aDoc=['id'=>30,'title'=>'Register.jpg'];
$aV=V::prepare($aBase,$aDoc,'real-user',123);
check($aV['status']==='verified'&&$aV['document_id']===30&&$aV['reviewed_by']==='real-user'&&$aV['reviewed_at']===123,'Attachment, explicit confirmation, server identity');
check(rejected(fn()=>V::prepare($aBase,null,'user',123)),'No source cannot verify');
check(rejected(fn()=>V::prepare(array_replace($aBase,['confirmed'=>false]),$aDoc,'user',123)),'Confirmation required');
check(rejected(fn()=>V::prepare(array_replace($aBase,['confirmed'=>'true']),$aDoc,'user',123)),'Confirmation must be boolean');
check(rejected(fn()=>V::prepare(array_replace($aBase,['reason'=>'  ']),$aDoc,'user',123)),'Reason required');
check(rejected(fn()=>V::prepare($aBase+['source_url'=>'javascript:alert(1)'],$aDoc,'user',123)),'Unsafe source rejected');
check(V::prepare($aBase+['source_url'=>'https://example.org/register'],null,'user',123)['status']==='verified','URL citation');
check(V::prepare($aBase+['archive'=>'A','signature'=>'B','image_number'=>'42'],null,'user',123)['status']==='verified','Archive signature and page citation');
check(rejected(fn()=>V::prepare($aBase+['archive'=>'A','signature'=>'B'],null,'user',123)),'Incomplete archive citation');
check(V::prepare(['status'=>'unverified','source_type'=>'other'],null,'user',123)['status']==='unverified','Revoke without proof');
check(V::prepare(['status'=>'challenged','source_type'=>'other'],null,'user',123)['status']==='challenged','Dispute without proof');
check(rejected(fn()=>V::prepare(['status'=>'cited','source_type'=>'primary'],null,'user',123)),'Cited without proof rejected');
check(rejected(fn()=>V::prepare(array_replace($aBase,['status'=>[]]),$aDoc,'user',123)),'Malformed input rejected');
check(V::restoreDocument($aV,[30=>130])['document_id']===130,'Restore attachment mapping');
check(V::restoreDocument($aV,[])['document_id']===null,'Missing attachment detached on restore');
$aTables=array_fill_keys(F::TABLES,[]);$aTables['hc_familytree_trees']=[['id'=>1,'stable_id'=>str_repeat('a',32)],['id'=>2,'stable_id'=>str_repeat('b',32)]];
$aTables['hc_familytree_people']=[row(10,1,1),row(11,1,2),row(20,2,3),row(21,2,4)];
$aTables['hc_familytree_relations']=[row(15,1,5,['person1_id'=>10,'person2_id'=>11,'type'=>'parent']),row(25,2,6,['person1_id'=>20,'person2_id'=>21,'type'=>'parent'])];
$sPath='Rodokmen/Denik/abc/register.jpg';$aTables['hc_familytree_documents']=[row(30,1,7,['document_type'=>'journal_attachment','file_path'=>$sPath]),row(40,2,8,['document_type'=>'journal_attachment','file_path'=>$sPath])];
$aTables['hc_familytree_research']=[row(50,1,9,['entity_type'=>'parent_verification','origin_key'=>'local_parent_verification','external_id'=>$aTables['hc_familytree_relations'][0]['stable_id'],'native_id'=>15,'payload_json'=>json_encode($aV),'media_path'=>''])];
$aManifest=['format'=>F::ID,'formatVersion'=>F::VERSION,'appId'=>'hc_familytree','files'=>[['zipPath'=>'files/'.str_repeat('f',64),'treeId'=>1,'sourcePath'=>$sPath,'size'=>20,'sha256'=>str_repeat('c',64)],['zipPath'=>'files/'.str_repeat('e',64),'treeId'=>2,'sourcePath'=>$sPath,'size'=>20,'sha256'=>str_repeat('d',64)]]];
F::validate(['tables'=>$aTables],$aManifest);check(true,'Valid native archive with review');
$aBad=$aTables;$aBad['hc_familytree_research'][0]['native_id']=25;check(rejected(fn()=>F::validate(['tables'=>$aBad],$aManifest)),'Cross-tree relationship refused');
$aBad=$aTables;$aBad['hc_familytree_research'][0]['payload_json']=json_encode(array_replace($aV,['document_id'=>40]));check(rejected(fn()=>F::validate(['tables'=>$aBad],$aManifest)),'Cross-tree attachment refused');
$aBad=$aTables;$aBad['hc_familytree_relations'][0]['type']='partner';check(rejected(fn()=>F::validate(['tables'=>$aBad],$aManifest)),'Non-parent projection refused');
$aBad=$aTables;$aBad['hc_familytree_research'][0]['external_id']=str_repeat('f',32);check(rejected(fn()=>F::validate(['tables'=>$aBad],$aManifest)),'Mismatched relationship stable ID refused');
$aBad=$aTables;$aBad['hc_familytree_research'][0]['native_id']=null;F::validate(['tables'=>$aBad],$aManifest);check(true,'Detached historic review allowed');
$aBad=$aTables;$aBad['hc_familytree_research'][0]['payload_json']=json_encode(array_replace($aV,['document_id'=>99]));F::validate(['tables'=>$aBad],$aManifest);check(true,'Removed attachment does not invalidate historical backup');

$aPersonal=array_replace($aBase,['reason_code'=>'personal_knowledge','reason'=>'']);
$aResult=V::prepare($aPersonal,null,'tester',123);
check($aResult['status']==='verified'&&$aResult['source_type']==='family'&&$aResult['reason_code']==='personal_knowledge','Personal knowledge without document');
check(rejected(fn()=>V::prepare(array_replace($aPersonal,['confirmed'=>false]),null,'tester',123)),'Personal knowledge still requires explicit confirmation');
foreach(['birth_certificate','marriage_certificate','register_record','other_document'] as $sCode){
 $aPreset=array_replace($aBase,['reason_code'=>$sCode,'reason'=>'']);
 check(V::prepare($aPreset,$aDoc,'tester',123)['reason_code']===$sCode,'Preset without extra note: '.$sCode);
 check(rejected(fn()=>V::prepare($aPreset,null,'tester',123)),'Document preset requires citation or attachment: '.$sCode);
}
check(rejected(fn()=>V::prepare(array_replace($aPersonal,['reason_code'=>'bogus']),null,'tester',123)),'Unknown preset rejected');
check(rejected(fn()=>V::prepare(array_replace($aPersonal,['status'=>'cited']),null,'tester',123)),'Personal knowledge without citation is not a cited status');
$aNew=$aTables;$aNew['hc_familytree_research'][0]['payload_json']=json_encode($aResult);F::validate(['tables'=>$aNew],$aManifest);check(true,'Personal knowledge backup accepted');
$aNew['hc_familytree_research'][0]['payload_json']=json_encode(array_replace($aResult,['source_type'=>'primary']));check(rejected(fn()=>F::validate(['tables'=>$aNew],$aManifest)),'Inconsistent personal knowledge backup rejected');

$aPersonDoc=$aTables;$aPersonDoc['hc_familytree_documents'][0]['document_type']='Rodný list';
F::validate(['tables'=>$aPersonDoc],$aManifest);check(true,'Existing birth certificate backup accepted');
$aPersonDoc['hc_familytree_documents'][0]['document_type']='Oddací list';
$aPersonDoc['hc_familytree_research'][0]['payload_json']=json_encode(array_replace($aV,['reason_code'=>'marriage_certificate']));
F::validate(['tables'=>$aPersonDoc],$aManifest);check(true,'Marriage certificate backup accepted');
$aPersonDoc['hc_familytree_documents'][0]['document_type']='person_photo';check(rejected(fn()=>F::validate(['tables'=>$aPersonDoc],$aManifest)),'Managed portrait is not evidence');

/* 2026-12-12 / 1.6.7 – svědectví a obnovení odkazu. */
$aWitness=row(11,1,2,['given_name'=>'Eva','surname'=>'Test']);
$aTestimony=array_replace($aBase,['reason_code'=>'person_testimony','reason'=>'']);
$aTest=V::prepare($aTestimony,null,'tester',123,$aWitness);
check($aTest['status']==='verified'&&$aTest['source_type']==='family'&&$aTest['witness_person_id']===11&&$aTest['witness_name']==='Eva Test','Witness verifies without file or citation');
check(rejected(fn()=>V::prepare($aTestimony,null,'tester',123)),'Missing witness refused');
check(rejected(fn()=>V::prepare(array_replace($aTestimony,['confirmed'=>false]),null,'tester',123,$aWitness)),'Witness still requires confirmation');
$aNew=$aTables;$aNew['hc_familytree_research'][0]['payload_json']=json_encode($aTest);F::validate(['tables'=>$aNew],$aManifest);check(true,'Witness backup valid');
$aNew['hc_familytree_research'][0]['payload_json']=json_encode(array_replace($aTest,['witness_person_id'=>20,'witness_stable_id'=>$aTables['hc_familytree_people'][2]['stable_id']]));check(rejected(fn()=>F::validate(['tables'=>$aNew],$aManifest)),'Foreign witness rejected in backup');
$aNew['hc_familytree_research'][0]['payload_json']=json_encode(array_replace($aTest,['witness_stable_id'=>str_repeat('f',32)]));check(rejected(fn()=>F::validate(['tables'=>$aNew],$aManifest)),'Wrong witness identity rejected');
$aRestored=V::restoreWitness($aTest,[11=>111],[$aWitness['stable_id']=>str_repeat('f',32)]);
check($aRestored['witness_person_id']===111&&$aRestored['witness_stable_id']===str_repeat('f',32)&&$aRestored['witness_name']==='Eva Test','Witness restored with new IDs');
check(V::restoreWitness($aTest,[],[])['witness_person_id']===null,'Deleted witness not restored');

/* 2026-12-12 / 1.6.8 – nativní archiv ověření partnerství. */
$aPartner=$aTables;$aPartner['hc_familytree_relations'][0]['type']='partner';
$aPartner['hc_familytree_research'][0]['entity_type']='partner_verification';$aPartner['hc_familytree_research'][0]['origin_key']='local_partner_verification';
$aPartner['hc_familytree_documents'][0]['document_type']='Oddací list';
$aPartner['hc_familytree_research'][0]['payload_json']=json_encode(array_replace($aV,['reason_code'=>'marriage_certificate']));
F::validate(['tables'=>$aPartner],$aManifest);check(true,'Partnership evidence archive accepted');
$aPartner['hc_familytree_research'][0]['payload_json']=json_encode($aTest);F::validate(['tables'=>$aPartner],$aManifest);check(true,'Partnership witness archive accepted');
$aPartner['hc_familytree_relations'][0]['type']='parent';check(rejected(fn()=>F::validate(['tables'=>$aPartner],$aManifest)),'Partner review cannot project to parent link');

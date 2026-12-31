<?php
declare(strict_types=1);
/* 2026-12-29 / 1.7.8 – údaje sňatku oddělené od stavu ověření; a pole, s text, n číslo. */
/* 2026-12-12 / 1.6.7 – osobní svědectví; a pole, s text, n číslo, b bool. */
/* 2026-12-12 / 1.6.6 – důkaz z dokumentů rodokmenu; a pole, s text, n číslo, b bool, o objekt. */
/**
 * 2026-12-12 / 1.5.8 – předvolby odůvodnění a osobní svědectví.
 * 2026-12-12 / 1.5.7 – ruční posouzení rodičovské vazby.
 * Maďarská notace: s = text, n = číslo, a = pole, b = bool, o = objekt.
 */
namespace OCA\HcFamilyTree\Service;

final class ParentLinkVerification {
    /** @brief Načte omezený text bez tichého převodu objektů a polí.
     * @param array $aBody Vstup. @param string $sKey Klíč. @param int $nLimit Limit znaků.
     * @return string Normalizovaný text.
     */
    private static function text(array $aBody,string $sKey,int $nLimit):string {
        $oValue=$aBody[$sKey]??'';
        if(!is_string($oValue)||strlen($oValue)>4*$nLimit||($nLength=preg_match_all('/./us',$oValue))===false||$nLength>$nLimit)throw new \InvalidArgumentException('Invalid verification data.');
        return trim($oValue);
    }

    /** @brief Ověří stav, citaci a výslovné potvrzení; přílohu již ověřila služba včetně oprávnění.
     * @param array $aBody Vstup. @param ?array $aDocument Ověřený dokument rodokmenu nebo příloha deníku.
     * @param string $sActor Přihlášený uživatel. @param int $nNow Serverový čas.
     * @param ?array $aWitness Serverem ověřená osoba stejného rodokmenu.
     * @return array Údaje nového posouzení.
     */
    public static function prepare(array $aBody,?array $aDocument,string $sActor,int $nNow,?array $aWitness=null):array {
        $sStatus=self::text($aBody,'status',32);
        $sType=self::text($aBody,'source_type',32);
        if(!in_array($sStatus,['unverified','cited','verified','challenged'],true)||!in_array($sType,['primary','secondary','family','other'],true)||$sActor==='')
            throw new \InvalidArgumentException('Invalid verification data.');
        $sUrl=self::text($aBody,'source_url',1024);
        if($sUrl!==''&&(filter_var($sUrl,FILTER_VALIDATE_URL)===false||!in_array(strtolower(parse_url($sUrl,PHP_URL_SCHEME)??''),['http','https'],true)))
            throw new \InvalidArgumentException('Invalid archive URL.');
        $sArchive=self::text($aBody,'archive',255);$sSignature=self::text($aBody,'signature',128);$sPage=self::text($aBody,'image_number',64);
        $sReason=self::text($aBody,'reason',4000);
        // Stabilní kód předvolby je nezávislý na jazyce; starší klient bez kódu použije vlastní text.
        $sReasonCode=self::text($aBody,'reason_code',32);
        if($sReasonCode==='')$sReasonCode='custom';
        if(!in_array($sReasonCode,['custom','birth_certificate','marriage_certificate','register_record','official_document','other_document','personal_knowledge','person_testimony'],true))
            throw new \InvalidArgumentException('Invalid verification data.');
        $bPersonal=$sReasonCode==='personal_knowledge';
        $bTestimony=$sReasonCode==='person_testimony';
        if($bPersonal||$bTestimony)$sType='family';
        if($bTestimony&&($aWitness===null||!preg_match('/^[a-f0-9]{32}$/D',(string)($aWitness['stable_id']??''))))
            throw new \InvalidArgumentException('Select a witness from this family tree.');
        if(!$bTestimony)$aWitness=null;
        $bCitation=$sUrl!==''||($sArchive!==''&&$sSignature!==''&&$sPage!=='');
        if(in_array($sStatus,['verified','cited'],true)&&!$bCitation&&$aDocument===null&&!($sStatus==='verified'&&$bPersonal)&&!$bTestimony)
            throw new \InvalidArgumentException('A source citation or attached document is required.');
        if($sStatus==='verified'&&(($aBody['confirmed']??false)!==true||($sReasonCode==='custom'&&$sReason==='')))
            throw new \InvalidArgumentException('Explicit confirmation and a reason are required to verify a link.');
        return ['status'=>$sStatus,'source_type'=>$sType,'source_url'=>$sUrl,'archive'=>$sArchive,'signature'=>$sSignature,
            'image_number'=>$sPage,'reason_code'=>$sReasonCode,'reason'=>$sReason,'document_id'=>$aDocument===null?null:(int)$aDocument['id'],
            'document_title'=>$aDocument===null?'':(string)$aDocument['title'],
            'witness_person_id'=>$aWitness===null?null:(int)$aWitness['id'],
            'witness_stable_id'=>$aWitness===null?'':(string)$aWitness['stable_id'],
            'witness_name'=>$aWitness===null?'':trim((string)($aWitness['given_name']??'').' '.(string)($aWitness['surname']??'')),'reviewed_by'=>$sActor,'reviewed_at'=>$nNow];
    }

    /**
     * @brief Načte historické údaje o sňatku bez ovlivnění ověření; chybějící pole staršího klienta zachová.
     * @param array $aBody Vstup ověřovacího formuláře.
     * @param array $aPrevious Dříve uložené údaje o sňatku.
     * @return array Ověřené údaje, nezávislé na stavu a prameni.
     */
    public static function marriageFields(array $aBody,array $aPrevious=[]):array {
        $aFields=['wedding_date'=>32,'wedding_place'=>255,'wedding_house'=>255,'wedding_parish'=>255,'wedding_religion'=>255];
        $aResult=[];
        foreach($aFields as $sKey=>$nLimit){
            if(array_key_exists($sKey,$aBody)&&!is_string($aBody[$sKey]))
                throw new \InvalidArgumentException('Invalid verification data.');
            $aResult[$sKey]=self::text(array_key_exists($sKey,$aBody)?$aBody:$aPrevious,$sKey,$nLimit);
        }
        return $aResult;
    }

    /** @brief Přemapuje aktivní přílohu při obnově; odstraněný soubor zůstane pouze v textové historii.
     * @param array $aData Původní ověření. @param array $aDocuments Mapa starých a nových ID.
     * @return array Obnovené ověření.
     */
    public static function restoreDocument(array $aData,array $aDocuments):array {
        $nOld=$aData['document_id']??null;
        $aData['document_id']=is_int($nOld)||is_string($nOld)?($aDocuments[$nOld]??null):null;
        return $aData;
    }

    /** @brief Přemapuje svědka do obnoveného rodokmenu, bez oživení odstraněných odkazů.
     * @param array $aData Posouzení. @param array $aPeople Mapa ID osob. @param array $aStable Mapa stabilních ID.
     * @return array Posouzení s aktualizovaným odkazem a původním jménem svědka.
     */
    public static function restoreWitness(array $aData,array $aPeople,array $aStable):array {
        if(($aData['reason_code']??'')!=='person_testimony')return $aData;
        $nOld=$aData['witness_person_id']??null;
        $sOld=(string)($aData['witness_stable_id']??'');
        $aData['witness_person_id']=$nOld!==null&&isset($aPeople[$nOld],$aStable[$sOld])?$aPeople[$nOld]:null;
        if($aData['witness_person_id']!==null)$aData['witness_stable_id']=$aStable[$sOld];
        return $aData;
    }
}

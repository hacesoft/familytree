<?php
declare(strict_types=1);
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
     * @param array $aBody Vstup. @param ?array $aDocument Ověřená příloha deníku.
     * @param string $sActor Přihlášený uživatel. @param int $nNow Serverový čas.
     * @return array Údaje nového posouzení.
     */
    public static function prepare(array $aBody,?array $aDocument,string $sActor,int $nNow):array {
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
        if(!in_array($sReasonCode,['custom','birth_certificate','register_record','other_document','personal_knowledge'],true))
            throw new \InvalidArgumentException('Invalid verification data.');
        $bPersonal=$sReasonCode==='personal_knowledge';
        if($bPersonal)$sType='family';
        $bCitation=$sUrl!==''||($sArchive!==''&&$sSignature!==''&&$sPage!=='');
        if(in_array($sStatus,['verified','cited'],true)&&!$bCitation&&$aDocument===null&&!($sStatus==='verified'&&$bPersonal))
            throw new \InvalidArgumentException('A source citation or journal attachment is required.');
        if($sStatus==='verified'&&(($aBody['confirmed']??false)!==true||($sReasonCode==='custom'&&$sReason==='')))
            throw new \InvalidArgumentException('Explicit confirmation and a reason are required to verify a link.');
        return ['status'=>$sStatus,'source_type'=>$sType,'source_url'=>$sUrl,'archive'=>$sArchive,'signature'=>$sSignature,
            'image_number'=>$sPage,'reason_code'=>$sReasonCode,'reason'=>$sReason,'document_id'=>$aDocument===null?null:(int)$aDocument['id'],
            'document_title'=>$aDocument===null?'':(string)$aDocument['title'],'reviewed_by'=>$sActor,'reviewed_at'=>$nNow];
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
}

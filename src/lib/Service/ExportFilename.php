<?php
/* 2027-01-01 / 1.7.35 – skutečný MIME, bezpečné přípony a historické soubory; a pole, b bool, n číslo, o objekt, s text. */
/* 2027-01-01 / 1.7.34 – privátní přílohy a čitelné názvy exportu; a pole, b bool, n číslo, o objekt, s text. */
declare(strict_types=1);
/**
 * @file Bezpečné názvy souborů exportovaných rodokmenů FamilyTree.
 * Historie změn: 2026-11-29 / 1.4.11 – odstranění zpětného lomítka z názvu exportu.
 * Maďarská notace: s = string, o = objekt, n = číslo.
 * Nemění obsah zálohy ani její formát; výhradně jméno souboru ke stažení.
 */
namespace OCA\HcFamilyTree\Service;

final class ExportFilename {
    /**
     * @brief Sestaví jméno ze skutečného názvu stromu a časové značky DDMMRRRR_HHMM.
     * @param string $sTreeName Název rodokmenu nebo skupiny rodokmenů.
     * @param string $sExtension Povolená přípona zip nebo ged.
     * @param ?\DateTimeImmutable $oDate Datum exportu, pro testy lze dodat pevné datum.
     * @return string Bezpečný název souboru (bez cesty).
     */
    public static function build(string $sTreeName, string $sExtension, ?\DateTimeImmutable $oDate = null): string {
        if (!in_array($sExtension, ['zip', 'ged'], true)) {
            throw new \InvalidArgumentException('Unsupported genealogy export extension.');
        }
        // Původní jméno (včetně české diakritiky) zachovat; mezery nahradit podtržítky.
        $sName = preg_replace('~[<>:"/\\|?*\x00-\x1F\x7F]~u', '_', str_replace(chr(92), '_', trim($sTreeName)));
        $sName = preg_replace('~\s+~u', '_', $sName ?? '');
        $sName = preg_replace('~_+~u', '_', $sName ?? '');
        $sName = trim((string)$sName, " ._-");
        $sName = preg_match('~^.{0,100}~us', $sName, $aMatches) ? $aMatches[0] : 'Rodokmen';
        if ($sName === '') $sName = 'Rodokmen';
        $oDate ??= new \DateTimeImmutable('now', new \DateTimeZone('UTC'));
        return $sName . '_' . $oDate->format('dmY_Hi') . '.' . $sExtension;
    }

    /**
     * @brief Název přílohy pro čtenáře, nikoli cesta fyzického úložiště.
     * @param string $sPath Logická cesta, včetně historických hash prefixů.
     * @param string $sOriginal Původní jméno z importních metadat.
     * @param string $sFallback Čitelný popis, pokud původní jméno chybí.
     * @return string Bezpečné jméno s původní příponou.
     */
    public static function attachment(string $sPath, string $sOriginal='', string $sFallback='attachment'): string {
        $sStored=basename(str_replace(chr(92),'/', $sPath));
        $sName=basename(str_replace(chr(92),'/', $sOriginal!==''?$sOriginal:$sStored));
        if($sOriginal==='')$sName=preg_replace('/^(?:(?:[a-f0-9]{64}|[a-f0-9]{32})-)+/i','',$sName)??$sName;
        if($sOriginal===''&&preg_match('/-[a-f0-9]{64}\.(ged|gedcom|gdz|zip)$/i',$sName,$aMatch))$sName='import-source.'.$aMatch[1];
        $sExtension=pathinfo($sName,PATHINFO_EXTENSION);
        if(preg_match('/^[a-f0-9]{32,64}(?:\.[a-z0-9]+)?$/i',$sName)||$sName===''){
            $sName=basename(str_replace(chr(92),'/', $sFallback));
            if($sExtension!==''&&strcasecmp(pathinfo($sName,PATHINFO_EXTENSION),$sExtension)!==0)$sName.='.'.$sExtension;
        }
        $sName=trim(preg_replace('/[<>:"|?*\x00-\x1f\x7f]/u','_',$sName)??''," .");
        if($sName==='')$sName='attachment';
        if(preg_match('/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i',$sName))$sName='_'.$sName;
        $sExtension=pathinfo($sName,PATHINFO_EXTENSION);
        $sSuffix=$sExtension!==''?'.'.mb_strcut($sExtension,0,20,'UTF-8'):'';
        if(strlen($sName)>200)$sName=rtrim(mb_strcut(pathinfo($sName,PATHINFO_FILENAME),0,200-strlen($sSuffix),'UTF-8')," .").$sSuffix;
        return $sName;
    }

    /** @brief Doplní nebo opraví příponu podle bezpečně zjištěného MIME; originální jméno v DB nemění. */
    public static function withMime(string $sName,string $sMime):string {
        $aTypes=['image/jpeg'=>['jpg','jpeg'],'image/png'=>['png'],'image/gif'=>['gif'],'image/webp'=>['webp'],'application/pdf'=>['pdf']];
        $aExt=$aTypes[$sMime]??null;
        if($aExt===null)return $sName;
        $sExt=strtolower(pathinfo($sName,PATHINFO_EXTENSION));
        if(in_array($sExt,$aExt,true))return $sName;
        $aKnown=array_merge(...array_values($aTypes));
        $sStem=in_array($sExt,$aKnown,true)?pathinfo($sName,PATHINFO_FILENAME):$sName;
        return mb_strcut($sStem,0,200-strlen($aExt[0])-1,'UTF-8').'.'.$aExt[0];
    }

    /** @brief Rozliší shodná jména v ZIPu i na souborových systémech bez ohledu na velikost písmen. */
    public static function uniqueAttachment(string $sName, array &$aNames): string {
        $sBase=$sName;$nSuffix=2;
        while(isset($aNames[mb_strtolower($sName,'UTF-8')])){
            $sExt=pathinfo($sBase,PATHINFO_EXTENSION);
            $sName=pathinfo($sBase,PATHINFO_FILENAME).'_'.$nSuffix++.($sExt!==''?'.'.$sExt:'');
        }
        $aNames[mb_strtolower($sName,'UTF-8')]=true;
        return $sName;
    }

    /**
     * @brief Vrátí bezpečnou HTTP hlavičku pro Unicode název souboru.
     * @param string $sFilename Již ověřený název bez cesty.
     * @return string HTTP Content-Disposition s ASCII náhradou a UTF-8 filename*.
     */
    public static function contentDisposition(string $sFilename): string {
        $sAscii = @iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $sFilename);
        $sAscii = preg_replace('~[^A-Za-z0-9_.-]+~', '_', is_string($sAscii) ? $sAscii : $sFilename);
        $sAscii = trim((string)$sAscii, '._-');
        if ($sAscii === '') $sAscii = 'Rodokmen';
        return 'attachment; filename="' . $sAscii . '"; filename*=UTF-8\'\'' . rawurlencode($sFilename);
    }
}

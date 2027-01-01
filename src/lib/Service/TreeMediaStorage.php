<?php
/* 2027-01-01 / 1.7.34 – privátní přílohy a čitelné názvy exportu; a pole, b bool, n číslo, o objekt, s text. */
declare(strict_types=1);
/**
 * @file Soukromé AppData pro přílohy předaných rodokmenů, nezávislé na vlastníkovi.
 * Maďarská notace: s = string, n = int, a = array, o = objekt, b = bool.
 * Předání nikdy nemaže původní soubory a nevyvolává Files Versions cizího účtu.
 * Historie změn: 2026-11-26 – vlastnický náhled před schválením historických příloh.
 * Historie změn: 2026-11-26 – bezpečně schválené přílohy v AppData, oddělení osobních Files od sdíleného rodokmenu.
 */
namespace OCA\HcFamilyTree\Service;

use OCP\Files\File;
use OCP\Files\Folder;
use OCP\Files\IAppData;
use OCP\Files\IRootFolder;
use OCP\Files\NotFoundException;

final class TreeMediaStorage {
    private const MAX_FILE = 48 * 1024 * 1024;
    private const MAX_TOTAL = 256 * 1024 * 1024;
    private const MAX_FILES = 3000;

    /** @brief Inicializuje uložiště souborů nezávislé na osobním Files vlastníka.
     * @param IAppData $oAppData Soukromé AppData FamilyTree.
     * @param IRootFolder $oRoot Kořen uživatelských souborů pro čtení před převodem.
     */
    public function __construct(private IAppData $oAppData, private IRootFolder $oRoot) {}

    /** @brief Zajistí bezpečnou relativní cestu a vyloučí URL a cestování adresáři.
     * @param string $sPath Cesta původní přílohy.
     * @return string Ověřená relativní cesta.
     */
    private static function safe(string $sPath): string {
        $sPath = ltrim($sPath, '/');
        if (!NativeArchiveFormat::safePath($sPath) || filter_var($sPath, FILTER_VALIDATE_URL)) {
            throw new \InvalidArgumentException('Unsafe tree attachment path.');
        }
        return $sPath;
    }

    /** @brief Vytvoří deterministický bezpečný klíč podkladové složky.
     * @param int $nTreeId ID rodokmenu.
     * @param string $sPath Relativní cesta.
     * @return string Název ploché složky v AppData.
     */
    private static function key(int $nTreeId, string $sPath): string {
        if ($nTreeId < 1) throw new \InvalidArgumentException('Invalid tree ID.');
        return 'tree-file-' . $nTreeId . '-' . hash('sha256', self::safe($sPath));
    }

    /** @brief Ověří přítomnost kopie přílohy bez přístupu k Files uživatele.
     * @param int $nTreeId ID rodokmenu.
     * @param string $sPath Původní relativní cesta.
     * @return bool Příloha je bezpečně zkopírována.
     */
    public function has(int $nTreeId, string $sPath): bool {
        try { return $this->oAppData->getFolder(self::key($nTreeId, $sPath))->fileExists('content'); }
        catch (NotFoundException) { return false; }
    }

    /**
     * @brief Připojí soubor výhradně z Files právě přihlášeného uživatele a uloží
     * ověřenou kopii pod identifikátorem daného rodokmenu do soukromého AppData.
     * Nikdy nečte cestu z Files vlastníka jiného účtu podle údaje z klienta.
     * @param int $nTreeId Identifikátor rodokmenu ověřeného v GenealogyService.
     * @param string $sActorUid Uživatel skutečně přihlášený k Nextcloudu.
     * @param string $sPath Relativní cesta vybraná ve vlastních dostupných Files.
     * @return string Normalizovaná relativní cesta uložená u dokumentu.
     */
    public function attachFromUser(int $nTreeId, string $sActorUid, string $sPath): string {
        $sPath = self::safe($sPath);
        if ($sActorUid === '' || PhotoBinaryStorage::parts($sPath) !== null) {
            throw new \InvalidArgumentException('Invalid document attachment source.');
        }
        $oFile = $this->oRoot->getUserFolder($sActorUid)->get($sPath);
        if (!$oFile instanceof File || $oFile->getSize() < 0 || $oFile->getSize() > self::MAX_FILE) {
            throw new \InvalidArgumentException('File is not accessible or is too large.');
        }
        $sBytes = (string)$oFile->getContent();
        if (strlen($sBytes) > self::MAX_FILE) {
            throw new \InvalidArgumentException('Document exceeds the attachment limit.');
        }
        $this->storeCopy($nTreeId, $sPath, $sBytes);
        return $sPath;
    }

    /**
     * @brief Ověří, že cesta patří do ověřeného úložiště nebo importního
     * prostoru daného rodokmenu, a ne do náhodných soukromých Files vlastníka.
     * @param int $nTreeId Identifikátor rodokmenu.
     * @param string $sPath Historická cesta osoby, výzkumu nebo fotografie.
     * @return bool True pro prokazatelně rodokmenem spravovanou cestu.
     */
    public function isTreeBound(int $nTreeId, string $sPath): bool {
        try {
            $sPath = self::safe($sPath);
            $aPhoto = PhotoBinaryStorage::parts($sPath);
            if ($aPhoto !== null) return $aPhoto['tree'] === $nTreeId;
            if ($this->has($nTreeId, $sPath)) return true;
            // CZ: importní adresář obsahuje jen soubory tohoto stromu;
            // nevytváří se zde přístup k ostatním osobním složkám Files.
            return str_starts_with($sPath, 'Rodokmen/Import/' . $nTreeId . '/');
        } catch (\Throwable) { return false; }
    }

    /**
     * @brief Bez zpřístupnění obsahu prověří starý odkaz na soubor ve Files
     * právě přihlášeného vlastníka. Cesta v databázi není důkaz souhlasu.
     * @param string $sOwnerUid Vlastník konkrétního rodokmenu.
     * @param string $sPath Historická cesta z databáze.
     * @return array Stav, velikost a kontrolní otisk zdroje pro potvrzení.
     */
    public function inspectUserSource(string $sOwnerUid, string $sPath): array {
        try {
            $sPath = self::safe($sPath);
            if ($sOwnerUid === '' || PhotoBinaryStorage::parts($sPath) !== null) {
                return ['status' => 'invalid', 'size' => null, 'fingerprint' => null];
            }
            $oFile = $this->oRoot->getUserFolder($sOwnerUid)->get($sPath);
            if (!$oFile instanceof File) return ['status' => 'invalid', 'size' => null, 'fingerprint' => null];
            $nSize = $oFile->getSize();
            if ($nSize < 0 || $nSize > self::MAX_FILE) {
                return ['status' => 'oversized', 'size' => $nSize, 'fingerprint' => null];
            }
            // CZ: Otisk váže potvrzení ke konkrétní cestě i stavu souboru při náhledu.
            $sFingerprint = hash('sha256', $sPath . "\0" . $nSize . "\0" . (string)$oFile->getEtag());
            return ['status' => 'ready', 'size' => $nSize, 'fingerprint' => $sFingerprint];
        } catch (\Throwable) {
            return ['status' => 'missing', 'size' => null, 'fingerprint' => null];
        }
    }

    /**
     * @brief Zkopíruje historickou přílohu teprve PO ověření, že se původní
     * soubor při čtení nezměnil. Neověřený obsah nesmí ani dočasně uniknout.
     * @param int $nTreeId Vlastněný rodokmen ověřený volající službou.
     * @param string $sOwnerUid Právě přihlášený vlastník.
     * @param string $sPath Cesta historického dokumentu.
     * @param string $sExpectedFingerprint Schválený otisk ze zobrazeného náhledu.
     * @return void Vytvoří schválenou kopii pouze po úspěšné kontrole.
     */
    public function approveLegacyFromUser(int $nTreeId, string $sOwnerUid, string $sPath, string $sExpectedFingerprint): void {
        $sPath = self::safe($sPath);
        $aBefore = $this->inspectUserSource($sOwnerUid, $sPath);
        if ($aBefore['status'] !== 'ready' || !hash_equals((string)$aBefore['fingerprint'], $sExpectedFingerprint)) {
            throw new \RuntimeException('Historical source changed before approval.');
        }
        $oFile = $this->oRoot->getUserFolder($sOwnerUid)->get($sPath);
        if (!$oFile instanceof File || $oFile->getSize() > self::MAX_FILE) {
            throw new \RuntimeException('Historical source is not an allowed file.');
        }
        $sBytes = (string)$oFile->getContent();
        if (strlen($sBytes) > self::MAX_FILE) throw new \RuntimeException('Historical source is too large.');
        // CZ: nejprve validovat původ, až potom zviditelnit ověřenou kopii.
        $aAfter = $this->inspectUserSource($sOwnerUid, $sPath);
        if ($aAfter['status'] !== 'ready' || !hash_equals((string)$aAfter['fingerprint'], $sExpectedFingerprint)) {
            throw new \RuntimeException('Historical source changed during approval.');
        }
        $this->storeCopy($nTreeId, $sPath, $sBytes);
    }

    /**
     * @brief Vrátí pouze schválený obsah soukromého AppData pro daný rodokmen.
     * Historický fallback do osobních Files se zde ZÁMĚRNĚ nepoužívá.
     * @param int $nTreeId Identifikátor oprávněného rodokmenu.
     * @param string $sPath Identifikátor souboru uvedený v jeho dokumentu.
     * @return string Obsah ověřené přílohy.
     */
    public function readApproved(int $nTreeId, string $sPath): string {
        $oFolder = $this->oAppData->getFolder(self::key($nTreeId, $sPath));
        $oFile = $oFolder->getFile('content');
        if ($oFile->getSize() > self::MAX_FILE) {
            throw new \RuntimeException('Approved attachment exceeds size limit.');
        }
        $sBytes = (string)$oFile->getContent();
        if (strlen($sBytes) > self::MAX_FILE) {
            throw new \RuntimeException('Approved attachment exceeds size limit.');
        }
        return $sBytes;
    }

    /**
     * @brief Uloží ověřené bajty do jmenného prostoru jednoho rodokmenu.
     * Stejný identifikátor nelze přepsat jiným souborem ani druhým editorem.
     * @param int $nTreeId Identifikátor rodokmenu.
     * @param string $sPath Bezpečná relativní cesta přílohy.
     * @param string $sBytes Obsah dodaný oprávněným uživatelem nebo ověřeným archivem.
     * @return void
     */
    public function storeCopy(int $nTreeId, string $sPath, string $sBytes, bool $bImportSource=false): void {
        if (strlen($sBytes) > ($bImportSource?64*1024*1024:self::MAX_FILE)) throw new \InvalidArgumentException('Attachment is too large.');
        $sKey = self::key($nTreeId, $sPath);
        try { $oFolder = $this->oAppData->getFolder($sKey); }
        catch (NotFoundException) { $oFolder = $this->oAppData->newFolder($sKey); }
        if ($oFolder->fileExists('content')) {
            if (!hash_equals(hash('sha256', (string)$oFolder->getFile('content')->getContent()), hash('sha256', $sBytes))) {
                throw new \RuntimeException('Attachment path already belongs to a different file.');
            }
            return;
        }
        $oFolder->newFile('content', $sBytes);
    }

    /**
     * @brief Vrátí zpět novou kopii, pokud transakce obnovy archivních dat selže.
     * @param int $nTreeId Identifikátor nově vytvářeného rodokmenu.
     * @param string $sPath Cesta archivovaného souboru.
     * @return void
     */
    public function removeCopy(int $nTreeId, string $sPath): void {
        try { $this->oAppData->getFolder(self::key($nTreeId, $sPath))->delete(); }
        catch (NotFoundException) { /* Zatím nebyla vytvořena žádná kopie. */ }
    }

    /** @brief Vrátí původní přílohu z AppData, nebo před převodem z Files vlastníka.
     * @param int $nTreeId ID rodokmenu, nikoli ID uživatele.
     * @param string $sOwnerUid Vlastník potřebný výhradně pro historické soubory.
     * @param string $sPath Původní relativní cesta.
     * @return string Bajty souboru.
     */
    public function read(int $nTreeId, string $sOwnerUid, string $sPath): string {
        $sPath = self::safe($sPath);
        try {
            $oFolder = $this->oAppData->getFolder(self::key($nTreeId, $sPath));
            if ($oFolder->fileExists('content')) return (string)$oFolder->getFile('content')->getContent();
        } catch (NotFoundException) { /* Historický soubor dosud není v AppData. */ }
        $oFile = $this->oRoot->getUserFolder($sOwnerUid)->get($sPath);
        if (!$oFile instanceof File || $oFile->getSize() > self::MAX_FILE) throw new \RuntimeException('Missing or oversized family tree attachment.');
        return (string)$oFile->getContent();
    }

    /** @brief Vrátí i soubory zachované při předchozích předáních pro další úplný export.
     * @param int $nTreeId ID rodokmenu.
     * @return array Seznam bezpečných původních relativních cest.
     */
    public function cachedPaths(int $nTreeId): array {
        try {
            $oFolder = $this->oAppData->getFolder('tree-transfer-manifest-' . $nTreeId);
            if (!$oFolder->fileExists('paths.json')) return [];
            $aPaths = json_decode((string)$oFolder->getFile('paths.json')->getContent(), true);
            if (!is_array($aPaths) || count($aPaths) > self::MAX_FILES) throw new \RuntimeException('Invalid transfer manifest.');
            return array_values(array_unique(array_map(static fn($sPath) => self::safe((string)$sPath), $aPaths)));
        } catch (NotFoundException) { return []; }
    }

    /** @brief Uloží seznam všech již uchovaných souborů bez databázových změn.
     * @param int $nTreeId ID rodokmenu.
     * @param array $aPaths Soubory, které lze načíst z AppData.
     * @return void
     */
    /** @brief Uchová odkaz na privátní soubor i pro úplnou zálohu. */
    public function rememberPath(int $nTreeId, string $sPath): void {
        $this->saveManifest($nTreeId,[self::safe($sPath)]);
    }

    /** @brief Hromadně zapíše cesty ověřených příloh obnoveného stromu. */
    public function rememberPaths(int $nTreeId,array $aPaths):void {
        $this->saveManifest($nTreeId,array_map(static fn($sPath)=>self::safe((string)$sPath),$aPaths));
    }

    /** @brief Odstraní jen pomocný manifest neúspěšně obnoveného nového stromu. */
    public function forgetRestoredPaths(int $nTreeId):void {
        try{$this->oAppData->getFolder('tree-transfer-manifest-'.$nTreeId)->delete();}catch(NotFoundException){}
    }

    private function saveManifest(int $nTreeId, array $aPaths): void {
        $aAll = array_values(array_unique(array_merge($this->cachedPaths($nTreeId), $aPaths)));
        if (count($aAll) > self::MAX_FILES) throw new \RuntimeException('Too many transfer attachments.');
        $sJson = json_encode($aAll, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
        try { $oFolder = $this->oAppData->getFolder('tree-transfer-manifest-' . $nTreeId); }
        catch (NotFoundException) { $oFolder = $this->oAppData->newFolder('tree-transfer-manifest-' . $nTreeId); }
        if ($oFolder->fileExists('paths.json')) $oFolder->getFile('paths.json')->putContent($sJson);
        else $oFolder->newFile('paths.json', $sJson);
    }

    /** @brief Sestaví seznam příloh stromu včetně původních importovaných zdrojů.
     * @param int $nTreeId ID rodokmenu.
     * @param array $aRows Tabulky databáze omezené na daný strom.
     * @param string $sOwnerUid Původní vlastník.
     * @return array Bezpečné cesty bez duplicit.
     */
    public function listPaths(int $nTreeId, array $aRows, string $sOwnerUid): array {
        $aPaths = array_fill_keys($this->cachedPaths($nTreeId), true);
        foreach ($aRows['documents'] ?? [] as $aDocument) {
            $sPath = (string)($aDocument['file_path'] ?? '');
            if ($sPath !== '' && !filter_var($sPath, FILTER_VALIDATE_URL)) {
                $sNormalPath = self::safe($sPath);
                $aPhotoParts = PhotoBinaryStorage::parts($sNormalPath);
                if ($aPhotoParts !== null && $aPhotoParts['tree'] !== $nTreeId) {
                    throw new \RuntimeException('Photograph belongs to another family tree.');
                }
                if ($aPhotoParts === null && !$this->isTreeBound($nTreeId, $sNormalPath)) {
                    // CZ: historický záznam cesty není důkazem sdílení souboru.
                    // Vlastník jej musí nejprve explicitně znovu uložit v editoru dokumentu.
                    throw new \RuntimeException('A legacy document must be explicitly approved before ownership transfer.');
                }
                $aPaths[$sNormalPath] = true;
            }
            if (($aDocument['document_type'] ?? '') === 'person_photo') {
                $sPortrait = (string)($aDocument['source'] ?? '');
                if (str_starts_with($sPortrait, 'Rodokmen/Fotografie/') || str_starts_with($sPortrait, 'Rodokmen/Obnova/')) {
                    if (!$this->isTreeBound($nTreeId, $sPortrait)) {
                        throw new \RuntimeException('Photograph preview is not associated with this family tree.');
                    }
                    $aPaths[self::safe($sPortrait)] = true;
                }
            }
        }
        foreach ($aRows['research'] ?? [] as $aResearch) {
            $sPath = (string)($aResearch['media_path'] ?? '');
            if ($sPath !== '') {
                if (!$this->isTreeBound($nTreeId, $sPath))
                    throw new \RuntimeException('Research attachment is not associated with this family tree.');
                $aPaths[self::safe($sPath)] = true;
            }
        }
        foreach ($aRows['people'] ?? [] as $aPerson) {
            $sPath = (string)($aPerson['photo_url'] ?? '');
            if (str_starts_with($sPath, 'Rodokmen/') || str_starts_with($sPath, '/Rodokmen/')) {
                if (!$this->isTreeBound($nTreeId, $sPath))
                    throw new \RuntimeException('Person photograph is not associated with this family tree.');
                $aPaths[self::safe($sPath)] = true;
            }
        }
        // Zachovat rovněž importní GEDCOM/GEDZIP originály, které jsou součástí úplné zálohy.
        $sBase = 'Rodokmen/Import/' . $nTreeId;
        try {
            $oFolder = $this->oRoot->getUserFolder($sOwnerUid)->get($sBase);
            if ($oFolder instanceof Folder) $this->walk($oFolder, $sBase, $aPaths);
        } catch (NotFoundException) { /* Bez historických importních souborů. */ }
        if (count($aPaths) > self::MAX_FILES) throw new \RuntimeException('Too many tree attachments for safe ownership transfer.');
        return array_keys($aPaths);
    }

    /** @brief Projde vnořenou složku importu pouze v rámci daného rodokmenu.
     * @param Folder $oFolder Složka původního importu.
     * @param string $sParent Relativní cesta.
     * @param array $aPaths Výstupní seznam cest.
     * @return void
     */
    private function walk(Folder $oFolder, string $sParent, array &$aPaths): void {
        if (count($aPaths) > self::MAX_FILES) throw new \RuntimeException('Too many transfer attachments.');
        foreach ($oFolder->getDirectoryListing() as $oNode) {
            $sName = $oNode->getName();
            $sPath = self::safe($sParent . '/' . $sName);
            if ($oNode instanceof Folder) $this->walk($oNode, $sPath, $aPaths);
            elseif ($oNode instanceof File) $aPaths[$sPath] = true;
            else throw new \RuntimeException('Unsupported source attachment node.');
        }
    }

    /** @brief Před změnou vlastníka nedestruktivně přenese potřebné soubory do AppData.
     * @param int $nTreeId ID rodokmenu.
     * @param string $sOwnerUid Původní vlastník.
     * @param array $aPaths Ověřené cesty příloh.
     * @param PhotoBinaryStorage $oPhotos Úložiště spravovaných fotografií.
     * @return int Počet zajištěných souborů.
     */
    public function preserve(int $nTreeId, string $sOwnerUid, array $aPaths, PhotoBinaryStorage $oPhotos): int {
        if (count($aPaths) > self::MAX_FILES) throw new \RuntimeException('Too many transfer attachments.');
        $nTotal = 0;
        $nSaved = 0;
        foreach ($aPaths as $sPath) {
            $sPath = self::safe((string)$sPath);
            $aPhoto = PhotoBinaryStorage::parts($sPath);
            if ($aPhoto && $aPhoto['tree'] === $nTreeId) {
                // Existující AppData fotografie je již bezpečná; historický soubor neporušit.
                if ($oPhotos->exists($sPath)) continue;
                $sBytes = $oPhotos->read($sOwnerUid, $sPath);
                $nTotal += strlen($sBytes);
                if (strlen($sBytes) > self::MAX_FILE || $nTotal > self::MAX_TOTAL) throw new \RuntimeException('Transfer attachment size limit exceeded.');
                $oPhotos->create($sPath, $sBytes);
                $nSaved++;
                continue;
            }
            if ($this->has($nTreeId, $sPath)) continue;
            $sBytes = $this->read($nTreeId, $sOwnerUid, $sPath);
            $nTotal += strlen($sBytes);
            if (strlen($sBytes) > self::MAX_FILE || $nTotal > self::MAX_TOTAL) throw new \RuntimeException('Transfer attachment size limit exceeded.');
            try { $oFolder = $this->oAppData->getFolder(self::key($nTreeId, $sPath)); }
            catch (NotFoundException) { $oFolder = $this->oAppData->newFolder(self::key($nTreeId, $sPath)); }
            if (!$oFolder->fileExists('content')) $oFolder->newFile('content', $sBytes);
            $nSaved++;
        }
        // CZ: neztratit historické importy při dalším předání nebo nativním exportu.
        $this->saveManifest($nTreeId, array_values($aPaths));
        return $nSaved;
    }
}

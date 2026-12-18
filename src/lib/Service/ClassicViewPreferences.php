<?php
declare(strict_types=1);

namespace OCA\HcFamilyTree\Service;

/**
 * Validace osobního pohledu klasického rodokmenu.
 * 2026-12-18 / 1.6.19 – skryté osoby, absolutní polohy a zámky.
 * Legenda: a pole, b bool, n číslo, o hodnota, s řetězec.
 */
final class ClassicViewPreferences {
    public const MAX_BYTES = 60000;
    public const MAX_HIDDEN = 10000;
    public const MAX_POSITIONS = 1000;
    public const MAX_COORDINATE = 10000000;


    //** -------------------------------------------------------------------
    /**
     * @brief Normalizuje osobní pohled výhradně podle osob aktuálního rodokmenu.
     * @param mixed $oInput Dekódovaná konfigurace nebo tělo požadavku.
     * @param array $aPeople Seznam osob autorizovaného rodokmenu.
     * @param int $nRoot ID kořenové osoby (0 bez kořene).
     * @param bool $bStrict Při zápisu odmítne neplatný záznam, při čtení odstraní zaniklé osoby.
     * @return ?array Validovaný pohled, nebo null při neplatné struktuře nebo překročení limitu.
     */
    public static function normalize(mixed $oInput, array $aPeople, int $nRoot, bool $bStrict): ?array {
        if (!is_array($oInput) || !isset($oInput['hidden'], $oInput['positions'])
            || !is_array($oInput['hidden']) || !array_is_list($oInput['hidden'])
            || !is_array($oInput['positions']) || !array_is_list($oInput['positions'])
            || count($oInput['hidden']) > self::MAX_HIDDEN
            || count($oInput['positions']) > self::MAX_POSITIONS) {
            return null;
        }
        $aAllowed = [];
        foreach ($aPeople as $aPerson) {
            $aAllowed[(int)$aPerson['id']] = true;
        }

        $aHidden = [];
        foreach ($oInput['hidden'] as $nId) {
            if (!is_int($nId) || !isset($aAllowed[$nId]) || $nId === $nRoot || isset($aHidden[$nId])) {
                if ($bStrict) {
                    return null;
                }
                continue;
            }
            $aHidden[$nId] = $nId;
        }
        // I rodokmen bez nastaveného kořene musí mít alespoň jednu viditelnou osobu.
        if ($aAllowed && count($aHidden) >= count($aAllowed)) {
            if ($bStrict) {
                return null;
            }
            array_pop($aHidden);
        }

        $aPositions = [];
        foreach ($oInput['positions'] as $aPoint) {
            if (!is_array($aPoint) || !isset($aPoint['id'], $aPoint['x'], $aPoint['y'], $aPoint['locked'])
                || !is_int($aPoint['id']) || !isset($aAllowed[$aPoint['id']])
                || isset($aPositions[$aPoint['id']]) || !is_bool($aPoint['locked'])
                || !is_int($aPoint['x']) || !is_int($aPoint['y'])
                || $aPoint['x'] < 0 || $aPoint['y'] < 0
                || $aPoint['x'] > self::MAX_COORDINATE || $aPoint['y'] > self::MAX_COORDINATE) {
                if ($bStrict) {
                    return null;
                }
                continue;
            }
            $aPositions[$aPoint['id']] = [
                'id' => $aPoint['id'],
                'x' => $aPoint['x'],
                'y' => $aPoint['y'],
                'locked' => $aPoint['locked'],
            ];
        }
        $aResult = ['hidden' => array_values($aHidden), 'positions' => array_values($aPositions)];
        $sJson = json_encode($aResult);
        return is_string($sJson) && strlen($sJson) <= self::MAX_BYTES ? $aResult : null;
    }
}

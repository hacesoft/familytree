<?php
/* 2027-01-01 / 1.7.31 – oprava pokračování adres; a pole, b bool, n číslo, o objekt, s text. */
declare(strict_types=1);

namespace OCA\HcFamilyTree\Service;

/**
 * 2026-12-29 / 1.7.4 – oprava volných řádků poznámek a zachování existujících U+FFFD.
 * 2026-12-29 / 1.7.1 – oprava UTF-8 znaků rozdělených exportem MyHeritage (#9).
 * 2026-12-28 / 1.7.0 – bezpečný převod textu starších rodokmenů.
 * s text, n číslo, a pole, b logická hodnota, o objekt.
 */
final class GedcomEncoding {
    private const ERROR = 'Check the file encoding and select it manually.';
    private const TABLES = [
        'WINDOWS-1250' => '€�‚�„…†‡�‰Š‹ŚŤŽŹ�‘’“”•–—�™š›śťžź'
            . ' ˇ˘Ł¤Ą¦§¨©Ş«¬­®Ż°±˛ł´µ¶·¸ąş»Ľ˝ľż'
            . 'ŔÁÂĂÄĹĆÇČÉĘËĚÍÎĎĐŃŇÓÔŐÖ×ŘŮÚŰÜÝŢß'
            . 'ŕáâăäĺćçčéęëěíîďđńňóôőö÷řůúűüýţ˙',
        'WINDOWS-1252' => '€�‚ƒ„…†‡ˆ‰Š‹Œ�Ž��‘’“”•–—˜™š›œ�žŸ'
            . ' ¡¢£¤¥¦§¨©ª«¬­®¯°±²³´µ¶·¸¹º»¼½¾¿'
            . 'ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞß'
            . 'àáâãäåæçèéêëìíîïðñòóôõö÷øùúûüýþÿ',
        'CP852' => 'ÇüéâäůćçłëŐőîŹÄĆÉĹĺôöĽľŚśÖÜŤťŁ×č'
            . 'áíóúĄąŽžĘę¬źČş«»░▒▓│┤ÁÂĚŞ╣║╗╝Żż┐'
            . '└┴┬├─┼Ăă╚╔╩╦╠═╬¤đĐĎËďŇÍÎě┘┌█▄ŢŮ▀'
            . 'ÓßÔŃńňŠšŔÚŕŰýÝţ´­˝˛ˇ˘§÷¸°¨˙űŘř■ ',
    ];

    /**
     * @brief Zjistí kódování z BOM a hlavičky, při nejasnosti vyžádá ruční volbu.
     * @param string $sInput Původní bajty GEDCOM.
     * @param string $sChoice Ruční volba kódování nebo AUTO.
     * @param bool $bLegacyRepair Povolení opravy samostatného GEDCOM 5.x.
     * @return array Text v UTF-8, použité kódování a počet opravených znaků.
     */
    public static function decode(string $sInput, string $sChoice, bool $bLegacyRepair = false): array {
        if (strlen($sInput) > 10 * 1024 * 1024) {
            throw new \InvalidArgumentException('GEDCOM > 10 MiB');
        }
        $sBom = match (true) {
            str_starts_with($sInput, "\xFF\xFE") => 'UTF-16LE',
            str_starts_with($sInput, "\xFE\xFF") => 'UTF-16BE',
            str_starts_with($sInput, "\xEF\xBB\xBF") => 'UTF-8',
            default => '',
        };
        if ($sBom !== '') {
            $sInput = substr($sInput, $sBom === 'UTF-8' ? 3 : 2);
        }
        $sEncoding = strtoupper(trim($sChoice));
        if ($sEncoding === 'AUTO') {
            $sEncoding = $sBom;
            if ($sEncoding === '') {
                $sEncoding = match (true) {
                    str_starts_with($sInput, "0\0 \0") => 'UTF-16LE',
                    str_starts_with($sInput, "\x00\x30\x00\x20") => 'UTF-16BE',
                    default => self::declared($sInput),
                };
            }
        } elseif ($sBom !== '' && $sEncoding !== $sBom) {
            throw new \InvalidArgumentException(self::ERROR);
        }

        $nRepaired = 0;
        $nRawNotes = 0;
        $nRawAddresses = 0;
        // Před opravou UTF-8 musí mít i neoznačený řádek poznámky správnou úroveň CONT.
        if ($bLegacyRepair && $sEncoding === 'UTF-8' && self::hasLegacyHeader($sInput, true)) {
            [$sInput, $nRawNotes, $nRawAddresses] = self::repairRawNoteLines($sInput);
        }
        if ($bLegacyRepair && $sEncoding === 'UTF-8' && !mb_check_encoding($sInput, 'UTF-8')
            && self::hasLegacyHeader($sInput)) {
            [$sInput, $nRepaired] = self::repairSplitUtf8($sInput);
        }

        if (isset(self::TABLES[$sEncoding])) {
            $aMap = array_combine(range(128, 255), mb_str_split(self::TABLES[$sEncoding], 1, 'UTF-8'));
            $aBytes = [];
            foreach ($aMap as $nByte => $sChar) {
                $aBytes[chr($nByte)] = $sChar;
            }
            $sText = strtr($sInput, $aBytes);
        } elseif ($sEncoding === 'ANSEL') {
            $sText = self::ansel($sInput);
        } elseif (in_array($sEncoding, ['UTF-8', 'ASCII', 'UTF-16LE', 'UTF-16BE',
            'ISO-8859-1', 'ISO-8859-2'], true) && mb_check_encoding($sInput, $sEncoding)) {
            $sText = mb_convert_encoding($sInput, 'UTF-8', $sEncoding);
        } else {
            throw new \InvalidArgumentException(self::ERROR);
        }
        $nReplacement = substr_count($sText, "\u{FFFD}");
        // Přijmeme výhradně skutečný U+FFFD z validního zdroje, nikoli náhradu
        // vzniklou převodem nepřiřazeného bajtu v historické kódové stránce.
        $bLiteralReplacement = $bLegacyRepair && self::hasLegacyHeader($sText, true)
            && in_array($sEncoding, ['UTF-8', 'UTF-16LE', 'UTF-16BE'], true);
        if (str_contains($sText, "\0") || ($nReplacement && !$bLiteralReplacement) || !preg_match('//u', $sText)) {
            throw new \InvalidArgumentException(self::ERROR);
        }
        if ($bLegacyRepair && $sEncoding !== 'UTF-8' && self::hasLegacyHeader($sText, true)) {
            [$sText, $nRawNotes, $nRawAddresses] = self::repairRawNoteLines($sText);
        }
        return [$sText, $sEncoding, $nRepaired, $nRawNotes, $nReplacement, $nRawAddresses];
    }

    /**
     * @brief Ověří verzi přímo v části HEAD.GEDC; verze zdrojového programu nestačí.
     * @param string $sInput Bajty ještě před dekódováním.
     * @return bool Zda jde o podporovanou starší verzi GEDCOM.
     */
    private static function hasLegacyHeader(string $sInput, bool $b55Only = false): bool {
        $aLines = preg_split('/\r\n|\n|\r/', substr($sInput, 0, 65536));
        if (($aLines[0] ?? '') !== '0 HEAD') {
            return false;
        }

        $bGedc = false;
        foreach (array_slice($aLines, 1) as $sLine) {
            if (str_starts_with($sLine, '0 ')) {
                break;
            }
            if (str_starts_with($sLine, '1 ')) {
                $bGedc = $sLine === '1 GEDC' || str_starts_with($sLine, '1 GEDC ');
            }
            if ($bGedc && preg_match($b55Only ? '/^2 VERS 5\.5(?:\.[15])?$/D' : '/^2 VERS (5\.(?:[0-4]|5(?:\.[15])?))$/D', $sLine)) {
                return true;
            }
        }

        return false;
    }


    /**
     * @brief Převádí neoznačené neprázdné řádky uvnitř NOTE nebo ADR1–ADR3 na CONT.
     * Nepřijímá poškozené úrovně, značky ani volný text mimo poznámku.
     * @param string $sInput Pracovní kopie 5.5.x (může mít rozdělený UTF-8 znak).
     * @return array Pracovní kopie a počet vložených CONT.
     */
    private static function repairRawNoteLines(string $sInput): array {
        if (substr_count($sInput, "\n") + substr_count($sInput, "\r") - substr_count($sInput, "\r\n") > 180000) {
            throw new \InvalidArgumentException('GEDCOM > 180 000 lines');
        }
        $aLines = preg_split('/(\r\n|\n|\r)/', $sInput, -1, PREG_SPLIT_DELIM_CAPTURE);
        $nNoteLevel = -1;
        $nCount = 0;
        $nAddressCount = 0;
        $bAddress = false;
        $aTags = [];
        for ($nIndex = 0; $nIndex < count($aLines); $nIndex += 2) {
            $sLine = $aLines[$nIndex];
            if (preg_match('/^(\d+) (?:@[^@\s]+@ )?([A-Za-z0-9_]+)(?: (.*))?$/D', $sLine, $aMatch)) {
                $nLevel = (int)$aMatch[1];
                $sTag = $aMatch[2];
                $sValue = $aMatch[3] ?? '';
                foreach (array_keys($aTags) as $nOld) if ($nOld >= $nLevel) unset($aTags[$nOld]);
                $aTags[$nLevel] = $sTag;
                if (in_array($sTag, ['ADR1','ADR2','ADR3'], true) && ($aTags[$nLevel - 1] ?? '') === 'ADDR' && $nLevel < 100) {
                    $nNoteLevel = $nLevel;
                    $bAddress = true;
                } elseif ($sTag === 'NOTE' && $nLevel < 100 && !preg_match('/^@[^@\s]+@$/D', $sValue)) {
                    $nNoteLevel = $nLevel;
                    $bAddress = false;
                } elseif ($nNoteLevel < 0 || $nLevel !== $nNoteLevel + 1 || !in_array($sTag, ['CONT','CONC'], true)) {
                    $nNoteLevel = -1;
                }
            } elseif ($sLine !== '' && $nNoteLevel >= 0 && !preg_match('/^\s*\d+(?:\s|$)/D', $sLine)) {
                $aLines[$nIndex] = ($nNoteLevel + 1) . ' CONT ' . $sLine;
                if ($bAddress) $nAddressCount++; else $nCount++;
            } elseif ($sLine !== '') {
                $nNoteLevel = -1;
            }
        }
        return [implode('', $aLines), $nCount, $nAddressCount];
    }

    /**
     * @brief Přesune pouze chybějící bajty jednoho UTF-8 znaku z navazujícího CONC.
     * Zachová úrovně, značky, konce řádků i veškeré textové bajty.
     * Již platné znaky, CONT a jiné poškození nemění; celý výsledek se znovu validuje.
     * @param string $sInput Nevalidní UTF-8 v podporovaném samostatném GEDCOM 5.x.
     * @return array Opravená pracovní kopie a počet opravených znaků.
     */
    private static function repairSplitUtf8(string $sInput): array {
        if (substr_count($sInput, "\n") + substr_count($sInput, "\r")
            - substr_count($sInput, "\r\n") > 180000) {
            throw new \InvalidArgumentException('GEDCOM > 180 000 lines');
        }

        $aLines = preg_split('/(\r\n|\n|\r)/', $sInput, -1, PREG_SPLIT_DELIM_CAPTURE);
        $nRepaired = 0;
        $nLines = count($aLines);
        for ($nIndex = 2; $nIndex < $nLines; $nIndex += 2) {
            $sCurrent = $aLines[$nIndex];
            if (!preg_match('/^(\d{1,3}) CONC ([\x80-\xbf]{1,3})/', $sCurrent, $aCurrent)) {
                continue;
            }

            $sPrevious = $aLines[$nIndex - 2];
            if (!preg_match('/^(\d{1,3}) (?:@[^@\s]+@ )?([A-Za-z0-9_]+) /', $sPrevious, $aPrevious)
                || !preg_match('/([\xc2-\xf4][\x80-\xbf]{0,2})$/D', $sPrevious, $aTail)) {
                continue;
            }

            $nLevel = (int)$aCurrent[1];
            $nPreviousLevel = (int)$aPrevious[1];
            $bPreviousContinuation = in_array($aPrevious[2], ['CONC', 'CONT'], true);
            if ($nLevel < 1 || $nLevel > 100
                || $nLevel !== $nPreviousLevel + ($bPreviousContinuation ? 0 : 1)) {
                continue;
            }

            $sTail = $aTail[1];
            $nLead = ord($sTail[0]);
            $nLength = $nLead <= 0xdf ? 2 : ($nLead <= 0xef ? 3 : 4);
            $nMissing = $nLength - strlen($sTail);
            if ($nMissing < 1 || strlen($aCurrent[2]) < $nMissing) {
                continue;
            }

            $sBytes = substr($aCurrent[2], 0, $nMissing);
            // Přesná validace vylučuje i přebytečné, nadbytečné, surrogate a mimo rozsah.
            if (!mb_check_encoding($sTail . $sBytes, 'UTF-8')) {
                continue;
            }

            $nOffset = strlen($aCurrent[0]) - strlen($aCurrent[2]);
            $aLines[$nIndex - 2] .= $sBytes;
            $aLines[$nIndex] = substr_replace($sCurrent, '', $nOffset, $nMissing);
            $nRepaired++;
        }

        return [implode('', $aLines), $nRepaired];
    }


    /** @brief Čte jen CHAR v záznamu HEAD. Neurčité ANSI neodhaduje. */
    private static function declared(string $sInput): string {
        $sHead = preg_split('/[\r\n]0 /', substr($sInput, 0, 65536), 2)[0];
        preg_match('/[\r\n]1 CHAR ([^\r\n]+)/', $sHead, $aMatch);
        $sLabel = strtoupper(trim($aMatch[1] ?? ''));
        return match ($sLabel) {
            '', 'UTF8' => 'UTF-8',
            'CP1250', 'WINDOWS1250' => 'WINDOWS-1250',
            'CP1252', 'WINDOWS1252' => 'WINDOWS-1252',
            'IBM852', '852' => 'CP852',
            'ANSI' => preg_match('/[\x80-\xff]/', $sInput) ? '' : 'ASCII',
            default => $sLabel,
        };
    }

    /** @brief Převede ANSEL podle přílohy GEDCOM 5.5.1, diakritiku přesune za písmeno. */
    private static function ansel(string $sInput): string {
        $aMarks = [
            0xe1 => 0x300, 0xe2 => 0x301, 0xe3 => 0x302, 0xe4 => 0x303, 0xe5 => 0x304,
            0xe6 => 0x306, 0xe7 => 0x307, 0xe8 => 0x308, 0xe9 => 0x30c, 0xea => 0x30a,
            0xed => 0x315, 0xee => 0x30b, 0xf0 => 0x327, 0xf1 => 0x328,
            0xf6 => 0x332, 0xfe => 0x313,
        ];
        $aLetters = [
            0xa1 => 'Ł', 0xa2 => 'Ø', 0xa3 => 'Đ', 0xa4 => 'Þ', 0xa5 => 'Æ', 0xa6 => 'Œ',
            0xa8 => '·', 0xa9 => '♭', 0xaa => '®', 0xab => '±', 0xae => 'ʼ', 0xb0 => 'ʻ',
            0xb1 => 'ł', 0xb2 => 'ø', 0xb3 => 'đ', 0xb4 => 'þ', 0xb5 => 'æ', 0xb6 => 'œ',
            0xb7 => 'ʹ', 0xb8 => 'ı', 0xb9 => '£', 0xba => 'ð', 0xc3 => '©',
            0xc5 => '¿', 0xc6 => '¡', 0xcf => 'ß',
        ];
        $sText = '';
        $sMarks = '';
        $nLength = strlen($sInput);
        for ($nI = 0; $nI < $nLength; $nI++) {
            $nCode = ord($sInput[$nI]);
            if (isset($aMarks[$nCode]) && strlen($sMarks) < 12) {
                $sMarks = mb_chr($aMarks[$nCode], 'UTF-8') . $sMarks;
                continue;
            }
            if (($nCode >= 128 && !isset($aLetters[$nCode])) || ($sMarks !== '' && $nCode <= 32)) {
                throw new \InvalidArgumentException(self::ERROR);
            }
            $sText .= ($aLetters[$nCode] ?? $sInput[$nI]) . $sMarks;
            $sMarks = '';
        }
        if ($sMarks !== '') {
            throw new \InvalidArgumentException(self::ERROR);
        }
        return class_exists(\Normalizer::class) ? \Normalizer::normalize($sText) : $sText;
    }
}

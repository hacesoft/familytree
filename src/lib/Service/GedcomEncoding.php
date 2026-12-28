<?php
declare(strict_types=1);

namespace OCA\HcFamilyTree\Service;

/**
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
     * @return array Dvojice textu v UTF-8 a použitého kódování.
     */
    public static function decode(string $sInput, string $sChoice): array {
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
        if (str_contains($sText, "\0") || str_contains($sText, "\u{FFFD}") || !preg_match('//u', $sText)) {
            throw new \InvalidArgumentException(self::ERROR);
        }
        return [$sText, $sEncoding];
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

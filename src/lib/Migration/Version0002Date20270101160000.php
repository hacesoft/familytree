<?php
declare(strict_types=1);
/** 2027-01-01 / 1.7.38 – kompatibilní typ TEXT pro e-maily. */
/** 2027-01-01 / 1.7.31 – nedestruktivní migrace; a pole, s text, o objekt, fn funkce. */
namespace OCA\HcFamilyTree\Migration;
use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

final class Version0002Date20270101160000 extends SimpleMigrationStep {
    /** @brief Rozšíří údaje osob a datum události bez změny existujících hodnot. */
    public function changeSchema(IOutput $oOutput, Closure $fnSchemaClosure, array $aOptions): ?ISchemaWrapper {
        $oSchema = $fnSchemaClosure();
        $oPeople = $oSchema->getTable('hc_familytree_people');
        foreach (['title_prefix','title_suffix','baptism_date','baptism_place','religion'] as $sName) {
            if (!$oPeople->hasColumn($sName)) $oPeople->addColumn($sName, Types::STRING,
                ['length' => 255, 'default' => '']);
        }
        if (!$oPeople->hasColumn('emails')) {
            $oPeople->addColumn('emails', Types::TEXT, ['notnull' => false]);
        }
        $oEmails = $oPeople->getColumn('emails');
        if (!($oEmails->getType() instanceof \Doctrine\DBAL\Types\TextType)) {
            $oEmails->setType(\Doctrine\DBAL\Types\Type::getType(Types::TEXT));
            $oEmails->setLength(null);
            $oEmails->setDefault(null);
            $oEmails->setNotnull(false);
        }
        $oDate = $oSchema->getTable('hc_familytree_events')->getColumn('event_date');
        if ($oDate->getLength() < 255) $oDate->setLength(255);
        return $oSchema;
    }
}

<?php
declare(strict_types=1);

/**
 * 2027-01-01 / 1.7.38 – oprava schématu e-mailů; o objekt, a pole, fn callback.
 */
namespace OCA\HcFamilyTree\Migration;

use Closure;
use Doctrine\DBAL\Types\TextType;
use Doctrine\DBAL\Types\Type;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

final class Version0003Date20270101193000 extends SimpleMigrationStep {
    /**
     * @brief Změní původní VARCHAR na TEXT bez mazání nebo krácení hodnot.
     * @param IOutput $oOutput Výstup migrace.
     * @param Closure $fnSchemaClosure Poskytovatel schématu.
     * @param array $aOptions Nastavení migrace.
     * @return ?ISchemaWrapper Upravené schéma nebo null, je-li již správné.
     */
    public function changeSchema(IOutput $oOutput, Closure $fnSchemaClosure, array $aOptions): ?ISchemaWrapper {
        $oSchema = $fnSchemaClosure();
        $oPeople = $oSchema->getTable('hc_familytree_people');

        if (!$oPeople->hasColumn('emails')) {
            $oPeople->addColumn('emails', Types::TEXT, ['notnull' => false]);
            return $oSchema;
        }

        $oEmails = $oPeople->getColumn('emails');
        if ($oEmails->getType() instanceof TextType) {
            return null;
        }

        $oEmails->setType(Type::getType(Types::TEXT));
        $oEmails->setLength(null);
        $oEmails->setDefault(null);
        $oEmails->setNotnull(false);
        return $oSchema;
    }
}

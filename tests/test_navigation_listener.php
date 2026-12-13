<?php
declare(strict_types=1);
/** 2026-12-12 / 1.6.2 – test registrace a izolace stylu; o objekt, a pole, b bool, s text. */
namespace OCP\EventDispatcher {
    class Event {}
    interface IEventListener { public function handle(Event $oEvent): void; }
}
namespace OCP\AppFramework\Http\Events {
    class BeforeTemplateRenderedEvent extends \OCP\EventDispatcher\Event {
        /** Dvojník události; vstup stav přihlášení. */
        public function __construct(private bool $bLoggedIn) {}
        /** Vrátí stav přihlášení. @return bool Stav přihlášení. */
        public function isLoggedIn(): bool { return $this->bLoggedIn; }
    }
}
namespace OCP {
    class Util {
        public static array $aStyles = [];
        /** Eviduje požadovaný styl; vstup ID aplikace a název stylu, bez výstupu. */
        public static function addStyle(string $sApp, string $sStyle): void { self::$aStyles[] = [$sApp, $sStyle]; }
    }
}
namespace OCA\HcFamilyTree\AppInfo { class Application { public const APP_ID = 'hc_familytree'; } }
namespace {
    require __DIR__ . '/../src/lib/Listener/NavigationStyleListener.php';
    $oListener = new \OCA\HcFamilyTree\Listener\NavigationStyleListener();
    $oListener->handle(new \OCP\EventDispatcher\Event());
    $oListener->handle(new \OCP\AppFramework\Http\Events\BeforeTemplateRenderedEvent(false));
    if (\OCP\Util::$aStyles !== []) { throw new \RuntimeException('Unexpected stylesheet for guest or unrelated event'); }
    $oListener->handle(new \OCP\AppFramework\Http\Events\BeforeTemplateRenderedEvent(true));
    if (\OCP\Util::$aStyles !== [['hc_familytree', 'navigation']]) { throw new \RuntimeException('Missing stylesheet'); }
    echo "PASS authenticated navigation stylesheet; guest and unrelated event ignored\n";
}

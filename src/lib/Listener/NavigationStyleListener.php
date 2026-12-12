<?php
declare(strict_types=1);
/**
 * @file Zobrazení barevné navigační ikony FamilyTree na přihlášených stránkách.
 * Historie změn: 2026-12-12 / 1.6.2 – první implementace.
 * Maďarská notace: o = objekt.
 */
namespace OCA\HcFamilyTree\Listener;

use OCA\HcFamilyTree\AppInfo\Application;
use OCP\AppFramework\Http\Events\BeforeTemplateRenderedEvent;
use OCP\EventDispatcher\Event;
use OCP\EventDispatcher\IEventListener;
use OCP\Util;

/** @implements IEventListener<BeforeTemplateRenderedEvent> */
final class NavigationStyleListener implements IEventListener {
    /**
     * Načte malý styl pouze do přihlášeného rozhraní; nezasahuje do šablon Nextcloudu.
     * @param Event $oEvent Událost před vykreslením stránky.
     * @return void Bez návratové hodnoty; přidá styl navigace.
     */
    public function handle(Event $oEvent): void {
        if (!$oEvent instanceof BeforeTemplateRenderedEvent || !$oEvent->isLoggedIn()) {
            return;
        }
        Util::addStyle(Application::APP_ID, 'navigation');
    }
}

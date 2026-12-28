<?php
declare(strict_types=1);

/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 *  @license    GPLv3
 */

namespace Devqon\Bundle\AdminBundle\EventListener;

use Devqon\Bundle\AdminBundle\Security\CsrfProtectionHandler;
use Devqon\Bundle\CoreBundle\EventListener\Traits\DevqonContextAwareTrait;
use Devqon\Http\Request\Resolver\DevqonContextResolver;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpKernel\Event\RequestEvent;
use Symfony\Component\HttpKernel\KernelEvents;
use Twig\Environment;

/**
 * @internal
 */
class CsrfProtectionListener implements EventSubscriberInterface
{
    use DevqonContextAwareTrait;

    protected Environment $twig;

    protected CsrfProtectionHandler $csrfProtectionHandler;

    public function __construct(CsrfProtectionHandler $csrfProtectionHandler)
    {
        $this->csrfProtectionHandler = $csrfProtectionHandler;
    }

    public static function getSubscribedEvents(): array
    {
        return [
            KernelEvents::REQUEST => ['handleRequest', 11],
        ];
    }

    public function handleRequest(RequestEvent $event): void
    {
        $request = $event->getRequest();
        if (!$this->matchesDevqonContext($request, DevqonContextResolver::CONTEXT_ADMIN)) {
            return;
        }

        if ($event->getRequest()->hasSession()) {
            $this->csrfProtectionHandler->generateCsrfToken($event->getRequest()->getSession());
        }

        if ($request->isMethodCacheable()) {
            return;
        }

        $exludedRoutes = [
            // WebDAV
            'devqon_admin_webdav',

            // external applications
            'devqon_bundle_systeminfo_opcache_index',
        ];

        $route = $request->attributes->get('_route');
        if (in_array($route, $exludedRoutes) || in_array($route, $this->csrfProtectionHandler->getExcludedRoutes())) {
            return;
        }

        $this->csrfProtectionHandler->checkCsrfToken($request);
    }
}

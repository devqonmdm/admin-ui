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

use Devqon\Bundle\CoreBundle\EventListener\Traits\DevqonContextAwareTrait;
use Devqon\Http\Request\Resolver\DevqonContextResolver;
use Devqon\Http\RequestHelper;
use Devqon\Http\ResponseHelper;
use Symfony\Component\EventDispatcher\EventSubscriberInterface;
use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpKernel\KernelEvents;

/**
 * @internal
 */
class HttpCacheListener implements EventSubscriberInterface
{
    use DevqonContextAwareTrait;

    protected RequestHelper $requestHelper;

    protected ResponseHelper $responseHelper;

    public function __construct(RequestHelper $requestHelper, ResponseHelper $responseHelper)
    {
        $this->requestHelper = $requestHelper;
        $this->responseHelper = $responseHelper;
    }

    public static function getSubscribedEvents(): array
    {
        return [
            KernelEvents::RESPONSE => 'onKernelResponse',
        ];
    }

    public function onKernelResponse(ResponseEvent $event): void
    {
        $request = $event->getRequest();

        if (!$event->isMainRequest()) {
            return;
        }

        $disable = false;
        if ($this->matchesDevqonContext($request, DevqonContextResolver::CONTEXT_ADMIN)) {
            $disable = true;
        } else {
            if ($this->requestHelper->isFrontendRequestByAdmin($request)) {
                $disable = true;
            }

            if (\Devqon::inDebugMode()) {
                $disable = true;
            }
        }

        $response = $event->getResponse();

        if ($disable) {
            // set headers to avoid problems with proxies, ...
            $this->responseHelper->disableCache($response, false);
        }
    }
}

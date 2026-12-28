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

namespace Devqon\Bundle\AdminBundle\Controller\GDPR;

use Devqon\Bundle\AdminBundle\Controller\AdminAbstractController;
use Devqon\Bundle\AdminBundle\GDPR\DataProvider\DevqonUsers;
use Devqon\Controller\KernelControllerEventInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpKernel\Event\ControllerEvent;
use Symfony\Component\Routing\Annotation\Route;

/**
 * Class DevqonUsersController
 *
 * @Route("/devqon-users")
 *
 * @internal
 */
class DevqonUsersController extends AdminAbstractController implements KernelControllerEventInterface
{
    public function onKernelControllerEvent(ControllerEvent $event): void
    {
        if (!$event->isMainRequest()) {
            return;
        }

        $this->checkActionPermission($event, 'gdpr_data_extractor');
    }

    /**
     * @Route("/search-users", name="devqon_admin_gdpr_devqonusers_searchusers", methods={"GET"})
     */
    public function searchUsersAction(Request $request, DevqonUsers $devqonUsers): JsonResponse
    {
        $allParams = array_merge($request->request->all(), $request->query->all());

        $result = $devqonUsers->searchData(
            (int)$allParams['id'],
            strip_tags($allParams['firstname']),
            strip_tags($allParams['lastname']),
            strip_tags($allParams['email']),
            (int)$allParams['start'],
            (int)$allParams['limit'],
            $allParams['sort'] ?? null
        );

        return $this->adminJson($result);
    }

    /**
     * @Route("/export-user-data", name="devqon_admin_gdpr_devqonusers_exportuserdata", methods={"GET"})
     */
    public function exportUserDataAction(Request $request, DevqonUsers $devqonUsers): JsonResponse
    {
        $this->checkPermission('users');
        $userData = $devqonUsers->getExportData((int)$request->get('id'));

        $json = $this->encodeJson($userData, [], JsonResponse::DEFAULT_ENCODING_OPTIONS | JSON_PRETTY_PRINT);
        $jsonResponse = new JsonResponse($json, 200, [
            'Content-Disposition' => 'attachment; filename="export-userdata-' . $userData['id'] . '.json"',
        ], true);

        return $jsonResponse;
    }
}

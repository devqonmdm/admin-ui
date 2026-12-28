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

namespace Devqon\Bundle\AdminBundle\Tests\Model\Controller;

use Codeception\Stub;
use Devqon\Bundle\AdminBundle\Service\ElementService;
use Devqon\Config;
use Devqon\Model\User;
use Devqon\Security\User\UserLoader;
use Devqon\Tests\Support\Helper\Devqon;
use Devqon\Tests\Support\Test\ModelTestCase;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

abstract class AbstractPermissionTest extends ModelTestCase
{
    protected function buildController(string $classname, User $user): mixed
    {
        $devqonModule = $this->getModule('\\'.Devqon::class);
        $config = $devqonModule->grabService(Config::class);
        $elementService = Stub::construct(
            ElementService::class,
            [
                Stub::makeEmpty(UrlGeneratorInterface::class),
                $config,
                Stub::makeEmpty(UserLoader::class, [
                    'getUser' => function () use ($user) {
                        return $user;
                    },
                ]),
            ]
        );

        return Stub::construct($classname, [$elementService], [
            'getAdminUser' => function () use ($user) {
                return $user;
            },
            'getDevqonUser' => function () use ($user) {
                return $user;
            },
            'adminJson' => function ($data) {
                return new JsonResponse($data);
            },
            'getThumbnailUrl' => function ($asset) {
                return '';
            },
        ]);
    }

    abstract public function testTreeGetChildrenById(): void;
}

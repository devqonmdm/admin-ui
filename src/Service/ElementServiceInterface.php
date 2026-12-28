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

namespace Devqon\Bundle\AdminBundle\Service;

use Devqon\Model\Asset;
use Devqon\Model\Element\ElementInterface;

interface ElementServiceInterface
{
    public function getCustomViewById(string $id): ?array;

    /**
     * @throws \Exception
     */
    public function getElementTreeNodeConfig(ElementInterface $element): array;

    public function getThumbnailUrl(Asset $asset, array $params = []): ?string;
}

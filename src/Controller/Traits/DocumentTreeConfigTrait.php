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

namespace Devqon\Bundle\AdminBundle\Controller\Traits;

use Devqon\Bundle\AdminBundle\Service\ElementServiceInterface;
use Devqon\Model\Element\ElementInterface;
use Symfony\Contracts\Service\Attribute\Required;

/**
 * @internal
 *
 * @deprecated Use elementService instead.
 */
trait DocumentTreeConfigTrait
{
    use AdminStyleTrait;

    protected ElementServiceInterface $elementService;

    #[Required]
    public function setElementService(ElementServiceInterface $elementService): void
    {
        $this->elementService = $elementService;
    }

    /**
     * @throws \Exception
     */
    public function getTreeNodeConfig(ElementInterface $element): array
    {
        return $this->elementService->getElementTreeNodeConfig($element);
    }
}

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

namespace Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig;

use Devqon\Model\Element\ElementInterface;

interface ConfigElementInterface
{
    public function getLabel(): string;

    /**
     * @param ElementInterface|ElementInterface[] $element
     */
    public function getLabeledValue(array|ElementInterface $element): ResultContainer|\stdClass|null;

    public function getRenderer(): ?string;
}

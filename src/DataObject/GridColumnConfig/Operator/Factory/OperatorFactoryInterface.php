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

namespace Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Operator\Factory;

use Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Operator\OperatorInterface;

interface OperatorFactoryInterface
{
    public function build(\stdClass $configElement, array $context = []): ?OperatorInterface;
}

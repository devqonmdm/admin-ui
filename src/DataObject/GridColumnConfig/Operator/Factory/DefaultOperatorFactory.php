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
use Devqon\Logger;

class DefaultOperatorFactory implements OperatorFactoryInterface
{
    private string $className;

    public function __construct(string $className)
    {
        $this->className = $className;
    }

    public function build(\stdClass $configElement, array $context = []): ?OperatorInterface
    {
        if (class_exists($this->className)) {
            return new $this->className($configElement, $context);
        }

        Logger::warn('operator ' . $this->className . ' does not exist');

        return null;
    }
}

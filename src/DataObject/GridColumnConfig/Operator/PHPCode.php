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

namespace Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Operator;

use Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\ResultContainer;
use Devqon\Model\Element\ElementInterface;

/**
 * @internal
 */
final class PHPCode extends AbstractOperator
{
    private \stdClass $config;

    private string $phpClass;

    private ?OperatorInterface $instance = null;

    public function __construct(\stdClass $config, array $context = [])
    {
        parent::__construct($config, $context);

        $this->config = $config;
        $this->phpClass = $config->phpClass ?? '';
    }

    public function getPhpClass(): string
    {
        return $this->phpClass;
    }

    public function setPhpClass(string $phpClass): void
    {
        $this->phpClass = $phpClass;
        $this->instance = null;
    }

    public function getLabel(): string
    {
        return $this->getInstance()->getLabel();
    }

    public function getLabeledValue(array|ElementInterface $element): ResultContainer|\stdClass|null
    {
        try {
            return $this->getInstance()->getLabeledValue($element);
        } catch (\Exception $e) {
            return null;
        }
    }

    /**
     * @throws \Exception
     */
    private function getInstance(): OperatorInterface
    {
        if (null === $this->instance) {
            $this->instance = $this->buildInstance();
        }

        return $this->instance;
    }

    /**
     * @throws \Exception
     */
    private function buildInstance(): OperatorInterface
    {
        $phpClass = $this->getPhpClass();

        if ($phpClass && class_exists($phpClass)) {
            $operatorInstance = new $phpClass($this->config, $this->context);

            return $operatorInstance;
        }

        throw new \Exception('PHPCode operator class does not exist: ' . $phpClass);
    }
}

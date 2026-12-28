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

namespace Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Value;

abstract class AbstractValue implements ValueInterface
{
    protected string $attribute;

    protected string $label;

    protected mixed $context;

    public function __construct(\stdClass $config, mixed $context = null)
    {
        $this->attribute = $config->attribute;
        $this->label = $config->label;
        $this->context = $context;
    }

    public function getLabel(): string
    {
        return $this->label;
    }

    public function getRenderer(): ?string
    {
        return null;
    }
}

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

/**
 * @internal
 */
final class ResultContainer
{
    public string $label;

    public mixed $value = null;

    public bool $isEmpty = false;

    public function getLabel(): string
    {
        return $this->label;
    }

    public function setLabel(string $label): void
    {
        $this->label = $label;
    }

    public function getValue(): mixed
    {
        return $this->value;
    }

    public function setValue(mixed $value): void
    {
        $this->value = $value;
    }

    public function getIsEmpty(): bool
    {
        return $this->isEmpty;
    }

    public function setIsEmpty(bool $isEmpty): void
    {
        $this->isEmpty = $isEmpty;
    }
}

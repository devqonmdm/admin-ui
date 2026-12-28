<?php

/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 *  @license    GPLv3
 */

namespace Devqon\Bundle\AdminBundle\Event\Model;

use Devqon\Event\Model\ElementEventInterface;

interface ElementDeleteInfoEventInterface extends ElementEventInterface
{
    public function getDeletionAllowed(): bool;

    public function setDeletionAllowed(bool $deletionAllowed): void;

    public function getReason(): string;

    public function setReason(string $reason): void;
}

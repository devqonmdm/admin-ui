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

namespace Devqon\Bundle\AdminBundle\GDPR\DataProvider;

interface DataProviderInterface
{
    /**
     * Returns sort priority - higher is sorted first
     */
    public function getSortPriority(): int;

    /**
     * Returns name of DataProvider
     */
    public function getName(): string;

    /**
     * Returns JavaScript class name of frontend implementation
     */
    public function getJsClassName(): string;
}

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

/**
 * @internal
 */
class SentMail implements DataProviderInterface
{
    public function getName(): string
    {
        return 'sentMail';
    }

    public function getJsClassName(): string
    {
        return 'devqon.settings.gdpr.dataproviders.sentMail';
    }

    public function getSortPriority(): int
    {
        return 20;
    }
}

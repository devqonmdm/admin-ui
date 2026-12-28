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

use Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Operator\LocaleSwitcher;
use Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Operator\OperatorInterface;
use Devqon\Localization\LocaleServiceInterface;

/**
 * @internal
 */
final class LocaleSwitcherFactory implements OperatorFactoryInterface
{
    private LocaleServiceInterface $localeService;

    public function __construct(LocaleServiceInterface $localeService)
    {
        $this->localeService = $localeService;
    }

    public function build(\stdClass $configElement, array $context = []): OperatorInterface
    {
        return new LocaleSwitcher($this->localeService, $configElement, $context);
    }
}

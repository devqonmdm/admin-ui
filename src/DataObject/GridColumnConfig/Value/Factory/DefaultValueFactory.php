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

namespace Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Value\Factory;

use Devqon\Bundle\AdminBundle\DataObject\GridColumnConfig\Value\ValueInterface;
use Devqon\Localization\LocaleServiceInterface;

final class DefaultValueFactory implements ValueFactoryInterface
{
    private string $className;

    private LocaleServiceInterface $localeService;

    public function __construct(string $className, LocaleServiceInterface $localeService)
    {
        $this->className = $className;
        $this->localeService = $localeService;
    }

    public function build(\stdClass $configElement, mixed $context = null): ValueInterface
    {
        $value = new $this->className($configElement, $context);

        if (method_exists($value, 'setLocaleService')) {
            $value->setLocaleService($this->localeService);
        }

        return $value;
    }
}

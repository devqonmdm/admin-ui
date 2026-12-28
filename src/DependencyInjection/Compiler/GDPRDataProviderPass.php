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

namespace Devqon\Bundle\AdminBundle\DependencyInjection\Compiler;

use Devqon\Bundle\AdminBundle\GDPR\DataProvider\Manager;
use Devqon\DependencyInjection\CollectionServiceLocator;
use Symfony\Component\DependencyInjection\Compiler\CompilerPassInterface;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Definition;
use Symfony\Component\DependencyInjection\Reference;

/**
 * @internal
 */
final class GDPRDataProviderPass implements CompilerPassInterface
{
    /**
     * Registers each service with tag devqon.gdpr.data-provider as dataprovider for gdpr data extractor
     */
    public function process(ContainerBuilder $container): void
    {
        $providers = $container->findTaggedServiceIds('devqon.gdpr.data-provider');

        $mapping = [];
        foreach ($providers as $id => $tags) {
            $mapping[$id] = new Reference($id);
        }

        $collectionLocator = new Definition(CollectionServiceLocator::class, [$mapping]);
        $collectionLocator->setPublic(false);
        $collectionLocator->addTag('container.service_locator');

        $manager = $container->getDefinition(Manager::class);
        $manager->setArgument('$services', $collectionLocator);
    }
}

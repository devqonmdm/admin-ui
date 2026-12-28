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

use Devqon\Translation\Translator;
use Symfony\Component\DependencyInjection\Compiler\CompilerPassInterface;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Reference;

/**
 * @internal
 */
final class TranslatorPass implements CompilerPassInterface
{
    public function process(ContainerBuilder $container): void
    {
        $translationPath = $container->getParameter('devqon_admin.translations.path');
        $translationMapping = $container->getParameter('devqon.translations.admin_translation_mapping');
        $container
            ->getDefinition(Translator::class)
            ->addMethodCall('setAdminPath', [$translationPath])
            ->addMethodCall('setAdminTranslationMapping', [$translationMapping]);

        $editableHandlerDefinition = $container->getDefinition('Devqon\\Document\\Editable\\EditableHandler');
        $adminUserTranslatorReference = new Reference('Devqon\\Bundle\\AdminBundle\\Translation\\AdminUserTranslator');
        $editableHandlerDefinition->setArgument('$translator', $adminUserTranslatorReference);
    }
}

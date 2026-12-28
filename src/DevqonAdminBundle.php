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

namespace Devqon\Bundle\AdminBundle;

use Devqon\Bundle\AdminBundle\DependencyInjection\Compiler\ContentSecurityPolicyUrlsPass;
use Devqon\Bundle\AdminBundle\DependencyInjection\Compiler\GDPRDataProviderPass;
use Devqon\Bundle\AdminBundle\DependencyInjection\Compiler\ImportExportLocatorsPass;
use Devqon\Bundle\AdminBundle\DependencyInjection\Compiler\SerializerPass;
use Devqon\Bundle\AdminBundle\DependencyInjection\Compiler\TranslatorPass;
use Devqon\Bundle\AdminBundle\GDPR\DataProvider\DataProviderInterface;
use Devqon\Extension\Bundle\AbstractDevqonBundle;
use Devqon\Extension\Bundle\Traits\PackageVersionTrait;
use Devqon\HttpKernel\Bundle\DependentBundleInterface;
use Devqon\HttpKernel\BundleCollection\BundleCollection;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\WebpackEncoreBundle\WebpackEncoreBundle;

class DevqonAdminBundle extends AbstractDevqonBundle implements DependentBundleInterface
{
    use PackageVersionTrait;

    public function getComposerPackageName(): string
    {
        return 'devqon/admin-ui';
    }

    public function build(ContainerBuilder $container): void
    {
        // auto-tag GDPR data providers
        $container
            ->registerForAutoconfiguration(DataProviderInterface::class)
            ->addTag('devqon.gdpr.data-provider');

        $container->addCompilerPass(new SerializerPass());
        $container->addCompilerPass(new GDPRDataProviderPass());
        $container->addCompilerPass(new ImportExportLocatorsPass());
        $container->addCompilerPass(new TranslatorPass());
        $container->addCompilerPass(new ContentSecurityPolicyUrlsPass());
    }

    public function getPath(): string
    {
        return \dirname(__DIR__);
    }

    public static function registerDependentBundles(BundleCollection $collection): void
    {
        $collection->addBundle(new WebpackEncoreBundle());
    }

    public function getInstaller(): ?Installer
    {
        return $this->container->get(Installer::class);
    }
}

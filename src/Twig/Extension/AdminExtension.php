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

namespace Devqon\Bundle\AdminBundle\Twig\Extension;

use Exception;
use Devqon\Bundle\AdminBundle\System\AdminConfig;
use Devqon\Bundle\AdminBundle\Tool;
use Devqon\Config;
use Devqon\Http\Request\Resolver\EditmodeResolver;
use Devqon\Security\User\UserLoader;
use Devqon\Tool\Admin;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Twig\Extension\AbstractExtension;
use Twig\TwigFilter;
use Twig\TwigFunction;

/**
 * @internal
 */
class AdminExtension extends AbstractExtension
{
    public function __construct(
        private UrlGeneratorInterface $generator,
        private EditmodeResolver $editmodeResolver,
        private UserLoader $userLoader
    ) {
    }

    public function getFunctions(): array
    {
        return [
            new TwigFunction('devqon_language_flag', [Tool::class, 'getLanguageFlagFile']),
            new TwigFunction('devqon_minimize_scripts', [$this, 'minimize']),
            new TwigFunction('devqon_editmode_admin_language', [$this, 'getAdminLanguage']),
            new TwigFunction('devqon_login_background_image', [$this, 'getLoginBackgroundImage']),
        ];
    }

    public function getFilters(): array
    {
        return [
            new TwigFilter('devqon_inline_icon', [$this, 'inlineIcon']),
            new TwigFilter('devqon_lazy_icon', [$this, 'lazyIcon']),
            new TwigFilter('devqon_twemoji_variant_icon', [$this, 'twemojiVariantIcon']),
        ];
    }

    public function getAdminLanguage(): ?string
    {
        $devqonUser = null;
        if ($this->editmodeResolver->isEditmode()) {
            $devqonUser = $this->userLoader->getUser();
        }

        return $devqonUser?->getLanguage();
    }

    public function minimize(array $paths): string
    {
        $returnHtml = '';
        $scriptContents = '';
        foreach ($paths as $path) {
            $found = false;
            foreach ([
                DEVQON_WEB_ROOT . '/bundles/devqonadmin/js/' . $path,
                DEVQON_WEB_ROOT . $path,
            ] as $fullPath) {
                if (is_file($fullPath)) {
                    $scriptContents .= file_get_contents($fullPath) . "\n\n\n";
                    $found = true;
                }
            }

            if (!$found) {
                $returnHtml .= $this->getScriptTag($path);
            }
        }

        $parameters = Admin::getMinimizedScriptPath($scriptContents);
        $url = $this->generator->generate('devqon_admin_misc_scriptproxy', $parameters, UrlGeneratorInterface::ABSOLUTE_PATH);

        $returnHtml .= $this->getScriptTag($url);

        return $returnHtml;
    }

    private function getScriptTag(string $url): string
    {
        return '<script src="' . $url . '"></script>' . "\n";
    }

    public function getLoginBackgroundImage(string $overwrite = ''): string
    {
        $backgroundImageUrl = '/bundles/devqonadmin/img/login/background.svg';

        if (empty($overwrite) === false) {
            $backgroundImageUrl = $overwrite;
        }

        $customImage = AdminConfig::get()['branding']['login_screen_custom_image'];

        if (empty($customImage) === true) {
            return $backgroundImageUrl;
        }

        if (
            preg_match('@^https?://@', $customImage) === 1
            || is_file(DEVQON_WEB_ROOT . '/var/assets' . $customImage) === true
            || is_file(DEVQON_WEB_ROOT . $customImage) === true
        ) {
            return $customImage;
        }

        $assetSource = Config::getSystemConfiguration('assets')['frontend_prefixes']['source'];

        if (empty($assetSource) === false) {
            $url = sprintf('%s/%s', $assetSource, $customImage);

            try {
                // Check if the image exists
                getimagesize($url);

                return $url;
            } catch (Exception) {
                return $backgroundImageUrl;
            }
        }

        return $backgroundImageUrl;
    }

    public function inlineIcon(string $icon): string
    {
        $content = file_get_contents($icon);

        return sprintf(
            '<img src="data:%s;base64,%s" title="%s" data-imgpath="%s" />',
            mime_content_type($icon),
            base64_encode($content),
            basename($icon),
            str_replace(DEVQON_WEB_ROOT, '', $icon)
        );
    }

    public function lazyIcon(string $icon): string
    {
        return sprintf(
            '<img src="%s" loading="lazy" class="lazy-load" title="%s" data-imgpath="%s" />',
            str_replace(DEVQON_WEB_ROOT, '', $icon),
            basename($icon),
            str_replace(DEVQON_WEB_ROOT, '', $icon)
        );
    }

    public function twemojiVariantIcon(string $icon): string
    {
        return sprintf(
            '<img title="%s" data-imgpath="%s" />',
            basename($icon),
            str_replace(DEVQON_WEB_ROOT, '', $icon)
        );
    }
}

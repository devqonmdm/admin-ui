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

use Devqon\Tests\Support\Util\Autoloader;

if (file_exists(__DIR__ . '/../vendor/autoload.php')) {
    include __DIR__ . '/../vendor/autoload.php';
    $devqonTestDir = __DIR__ . '/../vendor/devqon/core/tests';
} elseif (file_exists(__DIR__ . '/../../../../vendor/autoload.php')) {
    include __DIR__ . '/../../../../vendor/autoload.php';
    $devqonTestDir = __DIR__ . '/../../../../vendor/devqon/core/tests';
} elseif (getenv('DEVQON_PROJECT_ROOT') != '' && file_exists(getenv('DEVQON_PROJECT_ROOT') . '/vendor/autoload.php')) {
    include getenv('DEVQON_PROJECT_ROOT') . '/vendor/autoload.php';
    $devqonTestDir = getenv('DEVQON_PROJECT_ROOT') . '/vendor/devqon/core/tests';
} elseif (getenv('DEVQON_PROJECT_ROOT') != '') {
    throw new \Exception('Invalid DevQon project root "' . getenv('DEVQON_PROJECT_ROOT') . '"');
} else {
    throw new \Exception('Unknown configuration! DevQon project root not found, please set env variable DEVQON_PROJECT_ROOT.');
}

$devqonTestsSupportDir = $devqonTestDir . '/Support';

include $devqonTestsSupportDir . '/Util/Autoloader.php';

\Devqon\Bootstrap::setProjectRoot();
\Devqon\Bootstrap::bootstrap();

//error_reporting(E_ALL & ~E_NOTICE & ~E_STRICT & ~E_WARNING);
Autoloader::addNamespace('Devqon\Tests\Support', $devqonTestsSupportDir);
Autoloader::addNamespace('Devqon\Model\DataObject', DEVQON_CLASS_DIRECTORY . '/DataObject');
Autoloader::addNamespace('Devqon\Bundle\AdminBundle\Tests', __DIR__);

echo __DIR__ . '/_support';

if (!defined('TESTS_PATH')) {
    define('TESTS_PATH', __DIR__);
}

if (!defined('DEVQON_TEST')) {
    define('DEVQON_TEST', true);
}

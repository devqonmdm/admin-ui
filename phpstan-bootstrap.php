<?php

if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    define('DEVQON_PROJECT_ROOT', __DIR__);
} elseif (file_exists(__DIR__ . '/../../../vendor/autoload.php')) {
    define('DEVQON_PROJECT_ROOT', __DIR__ . '/../../..');
} elseif (getenv('DEVQON_PROJECT_ROOT')) {
    define('DEVQON_PROJECT_ROOT', getenv('DEVQON_PROJECT_ROOT'));
} else {
    throw new \Exception('Unknown configuration! DevQon project root not found, please set env variable DEVQON_PROJECT_ROOT.');
}

include DEVQON_PROJECT_ROOT . '/vendor/autoload.php';
\Devqon\Bootstrap::setProjectRoot();
\Devqon\Bootstrap::bootstrap();

if (!defined('DEVQON_TEST')) {
    define('DEVQON_TEST', true);
}

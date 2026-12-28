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

namespace Devqon\Bundle\AdminBundle\Tests\Support\Helper;

// here you can define custom actions
// all public methods declared in helper class will be available in $I

class Model extends \Devqon\Tests\Support\Helper\Model
{
    public function initializeDefinitions(): void
    {
        $this->setupDevqonClass_Unittest();
        $this->setupDevqonClass_Inheritance();
    }
}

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

namespace Devqon\Bundle\AdminBundle\Event\Model;

use Devqon\Bundle\AdminBundle\Event\Traits\ElementDeleteInfoEventTrait;
use Devqon\Event\Model\DocumentEvent;

/**
 * Class DocumentDeleteInfoEvent
 *
 * @package Devqon\Event\Model
 */
class DocumentDeleteInfoEvent extends DocumentEvent implements ElementDeleteInfoEventInterface
{
    use ElementDeleteInfoEventTrait;
}

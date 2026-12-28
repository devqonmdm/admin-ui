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

namespace Devqon\Bundle\AdminBundle\Model\GridConfig;

use Devqon\Bundle\AdminBundle\Model\GridConfig;
use Devqon\Model;

/**
 * @method GridConfig\Listing\Dao getDao()
 * @method GridConfig[] load()
 * @method GridConfig|false current()
 *
 * @internal
 */
class Listing extends Model\Listing\AbstractListing
{
    /**
     * @return GridConfig[]
     */
    public function getGridConfigs(): array
    {
        return $this->getData();
    }

    /**
     * @param GridConfig[]|null $gridConfigs
     *
     * @return $this
     */
    public function setGridConfigs(?array $gridConfigs): static
    {
        return $this->setData($gridConfigs);
    }
}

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

namespace Devqon\Bundle\AdminBundle\Model\GridConfigFavourite;

use Devqon\Bundle\AdminBundle\Model\GridConfigFavourite;
use Devqon\Model;

/**
 * @method GridConfigFavourite\Listing\Dao getDao()
 * @method GridConfigFavourite[] load()
 * @method GridConfigFavourite|false current()
 *
 * @internal
 */
class Listing extends Model\Listing\AbstractListing
{
    /**
     * @return GridConfigFavourite[]
     */
    public function getGridconfigFavourites(): array
    {
        return $this->getData();
    }

    /**
     * @param GridConfigFavourite[]|null $gridconfigFavourites
     *
     * @return $this
     */
    public function setGridconfigFavourites(?array $gridconfigFavourites): static
    {
        return $this->setData($gridconfigFavourites);
    }
}

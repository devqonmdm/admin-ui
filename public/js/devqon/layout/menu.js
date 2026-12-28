/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

/**
 * @private
 * Adding a priority sorting function for menus
 */
Ext.define('devqon.menu.menu', {
    extend: 'Ext.menu.Menu',

    initComponent: function() {

        let me = this;
        let items = me.items;

        if(items) {
            me.items = Ext.Array.sort(items, devqon.helpers.priorityCompare);
        }

        me.callParent();
    }
});


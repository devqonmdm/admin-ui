/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code. 
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.object.abstract");
/**
 * @private
 */
devqon.object.abstract = Class.create(devqon.element.abstract, {

    selectInTree: function (type, button) {

        if(type != "variant" || this.data.general.showVariants) {
            try {
                devqon.treenodelocator.showInTree(this.id, "object", button)
            } catch (e) {
                console.log(e);
            }
        }
    }
});
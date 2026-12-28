/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.asset.metadata.data.select");
/**
 * @private
 */
devqon.asset.metadata.data.select = Class.create(devqon.asset.metadata.data.data, {

    type: "select",

    allowIn: {
        predefined: true,
        custom: false
    }
});

/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.asset.metadata.tags.asset");
/**
 * @private
 */
devqon.asset.metadata.tags.asset = Class.create(devqon.asset.metadata.tags.manyToOneRelation, {

    type: "asset",
    dataChanged: false,
    dataObjectFolderAllowed: false,

    initialize: function (data, fieldConfig) {

        this.type = "asset";
        this.data = null;

        if (data) {
            this.data = data;
        }
        this.fieldConfig = fieldConfig;
    }
});

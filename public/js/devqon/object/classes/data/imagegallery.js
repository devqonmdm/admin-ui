/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.object.classes.data.imageGallery");
/**
 * @private
 */
devqon.object.classes.data.imageGallery = Class.create(devqon.object.classes.data.hotspotimage, {

    type: "imageGallery",
    /**
     * define where this datatype is allowed
     */
    allowIn: {
        object: true,
        objectbrick: true,
        fieldcollection: true,
        localizedfield: true,
        classificationstore : false,
        block: true
    },

    initialize: function (treeNode, initData) {
        this.type = "imageGallery";

        this.initData(initData);

        // overwrite default settings
        this.availableSettingsFields = ["name","title","tooltip","mandatory","noteditable","invisible",
                                        "visibleGridView","visibleSearch","style"];

        this.treeNode = treeNode;
    },

    getTypeName: function () {
        return t("imageGallery");
    },

    getIconClass: function () {
        return "devqon_icon_imageGallery";
    },

    getGroup: function () {
        return "media";
    },

    getLayout: function ($super) {

        $super();

        return this.layout;
    }
});

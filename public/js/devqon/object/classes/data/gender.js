/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.object.classes.data.gender");
/**
 * @private
 */
devqon.object.classes.data.gender = Class.create(devqon.object.classes.data.data, {

    type: "gender",
    /**
     * define where this datatype is allowed
     */
    allowIn: {
        object: true,
        objectbrick: true,
        fieldcollection: true,
        localizedfield: false,
        classificationstore : false,
        block: true,
        encryptedField: true
    },

    initialize: function (treeNode, initData) {
        this.type = "gender";

        if(!initData["name"]) {
            initData = {
                title: t("gender")
            };
        }

        initData.fieldtype = "gender";
        initData.datatype = "data";
        initData.name = "gender";
        treeNode.set("text", "gender");

        this.initData(initData);

        this.treeNode = treeNode;
    },

    getTypeName: function () {
        return t("gender");
    },

    getGroup: function () {
        return "crm";
    },

    getIconClass: function () {
        return "devqon_icon_gender";
    },

    getLayout: function ($super) {

        $super();

        let nameField = this.layout.getComponent("standardSettings").getComponent("name");
        nameField.disable();

        if(this.mandatoryCheckbox.checked != true) {
            this.mandatoryCheckbox.disable();
        }

        this.mandatoryCheckbox.on('change', function (checkbox) {
            if(checkbox.checked != true) {
                checkbox.disable();
            }
        });

        this.specificPanel.removeAll();
        return this.layout;
    }
});

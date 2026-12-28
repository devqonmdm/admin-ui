/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.object.classes.data.consent");
/**
 * @private
 */
devqon.object.classes.data.consent = Class.create(devqon.object.classes.data.data, {

    type: "consent",

    /**
     * define where this datatype is allowed
     */
    allowIn: {
        object: true,
        objectbrick: false,
        fieldcollection: false,
        localizedfield: false,
        classificationstore : false,
        block: false,
        encryptedField: false
    },

    initialize: function (treeNode, initData) {
        this.type = "consent";

        this.initData(initData);

        this.treeNode = treeNode;
    },

    getTypeName: function () {
        return t("consent");
    },

    getIconClass: function () {
        return "devqon_icon_consent";
    },

    getGroup: function () {
        return "crm";
    },

    getLayout: function ($super) {

        $super();

        this.specificPanel.removeAll();
        var specificItems = this.getSpecificPanelItems(this.datax);
        this.specificPanel.add(specificItems);

        return this.layout;
    },

    getSpecificPanelItems: function (datax, inEncryptedField) {
        return [
            {
                xtype: "textfield",
                fieldLabel: t("width"),
                name: "width",
                value: datax.width
            },
            {
                xtype: "displayfield",
                hideLabel: true,
                value: t('width_explanation')
            }
        ];
    },

    applySpecialData: function(source) {
        if (source.datax) {
            if (!this.datax) {
                this.datax =  {};
            }

            Ext.apply(this.datax, {
                width: source.datax.width
            });
        }
    }

});

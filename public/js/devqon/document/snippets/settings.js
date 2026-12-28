/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.document.snippets.settings");
/**
 * @private
 */
devqon.document.snippets.settings = Class.create(devqon.document.settings_abstract, {

    getLayout: function () {

        if (this.layout == null) {

            this.layout = new Ext.FormPanel({
                title: t('settings'),
                border: false,
                autoScroll: true,
                bodyStyle:'padding:0 10px 0 10px;',
                iconCls: "devqon_material_icon_settings devqon_material_icon",
                items: [
                    this.getControllerViewFields(),
                    this.getPathAndKeyFields(),
                    this.getContentMainFields()
                ]
            });
        }

        return this.layout;
    }

});

/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.asset.gridexport.xlsx");
/**
 * @private
 */
devqon.asset.gridexport.xlsx = Class.create(devqon.element.gridexport.abstract, {
    name: "xlsx",
    text: t("export_xlsx"),
    warningText: t('asset_export_warning'),

    getDownloadUrl: function(fileHandle) {
         return Routing.generate('devqon_admin_asset_assethelper_downloadxlsxfile', {fileHandle: fileHandle});
    },

    getExportSettingsContainer: function () {
        return new Ext.form.FieldSet({
            title: t('export_xlsx'),
            items: [
                new Ext.form.ComboBox({
                    fieldLabel: t('header'),
                    name: 'header',
                    store: [
                        ['name', t('system_key')],
                        ['title', t('label')],
                        ['no_header', t('no_header')]
                    ],
                    labelWidth: 200,
                    value: 'title',
                    forceSelection: true,
                })
            ]
        });
    }
});

devqon.globalmanager.get("devqon.asset.gridexport").push(new devqon.asset.gridexport.xlsx());

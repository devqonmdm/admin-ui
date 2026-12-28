/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.asset.audio");
/**
 * @private
 */
devqon.asset.audio = Class.create(devqon.asset.asset, {

    initialize: function(id, options) {

        this.options = options;
        this.id = intval(id);
        this.setType("audio");
        this.addLoadingPanel();

        const preOpenAssetAudio = new CustomEvent(devqon.events.preOpenAsset, {
            detail: {
                object: this,
                type: "audio"
            },
            cancelable: true
        });

        const isAllowed = document.dispatchEvent(preOpenAssetAudio);
        if (!isAllowed) {
            this.removeLoadingPanel();
            return;
        }

        var user = devqon.globalmanager.get("user");

        this.properties = new devqon.element.properties(this, "asset");
        this.versions = new devqon.asset.versions(this);
        this.scheduler = new devqon.element.scheduler(this, "asset");

        if (devqon.settings.dependency) {
            this.dependencies = new devqon.element.dependencies(this, "asset");
        }

        if (user.isAllowed("notes_events")) {
            this.notes = new devqon.element.notes(this, "asset");
        }

        this.tagAssignment = new devqon.element.tag.assignment(this, "asset");
        this.metadata = new devqon.asset.metadata.editor(this);
        this.workflows = new devqon.element.workflows(this, "asset");

        this.getData();
    },

    getTabPanel: function () {

        var items = [];
        var user = devqon.globalmanager.get("user");

        items.push(this.getEditPanel());

        if (this.isAllowed("view") || this.isAllowed("publish")) {
            items.push(this.metadata.getLayout());
        }
        if (this.isAllowed("properties")) {
            items.push(this.properties.getLayout());
        }

        if (this.isAllowed("versions")) {
            items.push(this.versions.getLayout());
        }
        if (this.isAllowed("settings")) {
            items.push(this.scheduler.getLayout());
        }

        if (typeof this.dependencies !== "undefined") {
            items.push(this.dependencies.getLayout());
        }

        if (user.isAllowed("notes_events")) {
            items.push(this.notes.getLayout());
        }

        if (user.isAllowed("tags_assignment")) {
            items.push(this.tagAssignment.getLayout());
        }

        if (user.isAllowed("workflow_details") && this.data.workflowManagement && this.data.workflowManagement.hasWorkflowManagement === true) {
            items.push(this.workflows.getLayout());
        }

        this.tabbar = devqon.helpers.getTabBar({items: items});
        return this.tabbar;
    },

    getEditPanel: function () {
        if (!this.editPanel) {
            let html = t('preview_not_available');

            if (document.createElement('audio').canPlayType(this.data.mimetype)) {
                html = '<audio controls><source src="' + this.data.path + this.data.filename + '" type="' + this.data.mimetype + '"></audio>';
            }

            this.editPanel = new Ext.Panel({
                title: t("preview"),
                html: html,
                bodyCls: "devqon_panel_body_centered",
                iconCls: "devqon_material_icon_devices devqon_material_icon"
            });
        }

        return this.editPanel;
    }
});


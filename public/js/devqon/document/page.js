/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.document.page");
/**
 * @private
 */
devqon.document.page = Class.create(devqon.document.page_snippet, {

    initialize: function(id, options) {

        this.options = options;
        this.id = intval(id);
        this.setType("page");
        this.addLoadingPanel();

        const preOpenDocumentPage = new CustomEvent(devqon.events.preOpenDocument, {
            detail: {
                document: this,
                type: "page"
            },
            cancelable: true
        });

        const isAllowed = document.dispatchEvent(preOpenDocumentPage);
        if (!isAllowed) {
            this.removeLoadingPanel();
            return;
        }

        this.getData();

    },

    init: function () {
        var user = devqon.globalmanager.get("user");

        if (this.isAllowed("save") || this.isAllowed("publish")) {
            this.edit = new devqon.document.edit(this);
        }
        if (this.isAllowed("settings")) {
            this.settings = new devqon.document.pages.settings(this);
            this.scheduler = new devqon.element.scheduler(this, "document");
        }

        if (user.isAllowed("notes_events")) {
            this.notes = new devqon.element.notes(this, "document");
        }

        if (this.isAllowed("properties")) {
            this.properties = new devqon.document.properties(this, "document", true);
        }
        if (this.isAllowed("versions")) {
            this.versions = new devqon.document.versions(this);
        }

        if (devqon.settings.dependency) {
            this.dependencies = new devqon.element.dependencies(this, "document");
        }

        this.preview = new devqon.document.pages.preview(this);
        if(devqon.globalmanager.get('customReportsPanelImplementationFactory').hasImplementation()) {
            this.reports = devqon.globalmanager.get('customReportsPanelImplementationFactory').getNewReportInstance("document_page");
        }
        this.tagAssignment = new devqon.element.tag.assignment(this, "document");
        this.workflows = new devqon.element.workflows(this, "document");
    },

    getTabPanel: function () {

        var user = devqon.globalmanager.get("user");
        var items = [];

        if (this.isAllowed("save") || this.isAllowed("publish")) {
            items.push(this.edit.getLayout());
        }
        items.push(this.preview.getLayout());

        if (this.isAllowed("settings")) {
            items.push(this.settings.getLayout());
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

        if(this.reports) {
            var reportLayout = this.reports.getLayout();
            if (reportLayout) {
                items.push(reportLayout);
            }
        }

        if (user.isAllowed("notes_events")) {
            items.push(this.notes.getLayout());
        }

        if (user.isAllowed("workflow_details") && this.data.workflowManagement && this.data.workflowManagement.hasWorkflowManagement === true) {
            items.push(this.workflows.getLayout());
        }

        if (user.isAllowed("tags_assignment")) {
            items.push(this.tagAssignment.getLayout());
        }

        this.tabbar = devqon.helpers.getTabBar({items: items, tabBar: {tabConfig: {margin: 0}}});
        return this.tabbar;
    },

    getSaveData : function (only) {

        var parameters = {};
        parameters.id = this.id;

        // get only scheduled tasks
        if (only == "scheduler") {
            try {
                parameters.scheduler = Ext.encode(this.scheduler.getValues());
                return parameters;
            }
            catch (e) {
                console.log("scheduler not available");
                return;
            }
        }


        // save all data allowed

        // data
        try {
            parameters.data = Ext.encode(this.edit.getValues());

            if(this.edit.areaToolBar && this.edit.areaToolBar.targetGroup && this.edit.areaToolBar.targetGroup.getValue()) {
                parameters.appendEditables = "true";
            }
        }
        catch (e2) {
            //console.log(e2);
        }

        if (this.isAllowed("properties")) {
            // properties
            try {
                parameters.properties = Ext.encode(this.properties.getValues());
            }
            catch (e3) {
                //console.log(e3);
            }
        }

        var settings = null;

        if (this.isAllowed("settings")) {
            // settings
            try {
                settings = this.settings.getValues();
                settings.published = this.data.published;
            }
            catch (e4) {
                //console.log(e4);
            }

            // scheduler
            try {
                parameters.scheduler = Ext.encode(this.scheduler.getValues());
            }
            catch (e5) {
                //console.log(e5);
            }
        }

        if(settings) {
            parameters.settings = Ext.encode(settings);
        }

        return parameters;
    }

});


/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.document.snippet");
/**
 * @private
 */
devqon.document.snippet = Class.create(devqon.document.page_snippet, {

    initialize: function(id, options) {

        this.options = options;
        this.id = intval(id);
        this.setType("snippet");
        this.addLoadingPanel();

        const preOpenDocumentSnippet = new CustomEvent(devqon.events.preOpenDocument, {
            detail: {
                document: this,
                type: "snippet"
            },
            cancelable: true
        });

        const isAllowed = document.dispatchEvent(preOpenDocumentSnippet);
        if (!isAllowed) {
            this.removeLoadingPanel();
            return;
        }

        this.getData();
    },

    init: function () {

        var user = devqon.globalmanager.get("user");

        this.edit = new devqon.document.edit(this);

        if (this.isAllowed("settings")) {
            this.settings = new devqon.document.snippets.settings(this);
            this.scheduler = new devqon.element.scheduler(this, "document");
        }

        if (user.isAllowed("notes_events")) {
            this.notes = new devqon.element.notes(this, "document");
        }

        if (this.isAllowed("properties")) {
            this.properties = new devqon.document.properties(this, "document");
        }
        if (this.isAllowed("versions")) {
            this.versions = new devqon.document.versions(this);
        }

        if (devqon.settings.dependency) {
            this.dependencies = new devqon.element.dependencies(this, "document");
        }

        if(devqon.globalmanager.get('customReportsPanelImplementationFactory').hasImplementation()) {
            this.reports = devqon.globalmanager.get('customReportsPanelImplementationFactory').getNewReportInstance("document_snippet");
        }
        this.tagAssignment = new devqon.element.tag.assignment(this, "document");
        this.workflows = new devqon.element.workflows(this, "document");
    },


    getTabPanel: function () {

        var items = [];
        var user = devqon.globalmanager.get("user");

        items.push(this.edit.getLayout());

        if (this.isAllowed("settings")) {
            items.push(this.settings.getLayout());
        }
        if (this.isAllowed("properties") && this.properties) {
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

        if (user.isAllowed("tags_assignment")) {
            items.push(this.tagAssignment.getLayout());
        }

        if (user.isAllowed("workflow_details") && this.data.workflowManagement && this.data.workflowManagement.hasWorkflowManagement === true) {
            items.push(this.workflows.getLayout());
        }

        this.tabbar = devqon.helpers.getTabBar({items: items});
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
        if (this.isAllowed("properties")) {
            // properties
            try {
                parameters.properties = Ext.encode(this.properties.getValues());
            }
            catch (e2) {
                //console.log(e2);
            }
        }

        if (this.isAllowed("settings")) {
            // settings
            try {
                parameters.settings = Ext.encode(this.settings.getValues());
            }
            catch (e3) {
                //console.log(e3);
            }

            // scheduler
            try {
                parameters.scheduler = Ext.encode(this.scheduler.getValues());
            }
            catch (e4) {
                //console.log(e4);
            }
        }

        // data
        try {
            parameters.data = Ext.encode(this.edit.getValues());
            if(this.edit.areaToolBar && this.edit.areaToolBar.targetGroup && this.edit.areaToolBar.targetGroup.getValue()) {
                parameters.appendEditables = "true";
            }
        }
        catch (e5) {
            //console.log(e5);
        }

        return parameters;
    }

});


/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

/**
 * @private
 */

// debug
if (typeof console == "undefined") {
    console = {
        log: function (v) {
        },
        dir: function (v) {
        },
        debug: function (v) {
        },
        info: function (v) {
        },
        warn: function (v) {
        },
        error: function (v) {
        },
        trace: function (v) {
        },
        group: function (v) {
        },
        groupEnd: function (v) {
        },
        time: function (v) {
        },
        timeEnd: function (v) {
        },
        profile: function (v) {
        },
        profileEnd: function (v) {
        }
    };
}

var xhrActive = 0; // number of active xhr requests

Ext.Loader.setConfig({
    enabled: true
});
Ext.enableAriaButtons = false;

Ext.Loader.setPath('Ext.ux', '/bundles/devqonadmin/extjs/ext-ux/src/classic/src');

Ext.require([
    'Ext.ux.colorpick.Field',
    'Ext.ux.colorpick.SliderAlpha',
    'Ext.ux.form.MultiSelect',
    'Ext.ux.TabCloseMenu',
    'Ext.ux.TabReorderer',
    'Ext.ux.grid.SubTable',
    'Ext.window.Toast',
    'Ext.slider.Single',
    'Ext.form.field.Tag',
    'Ext.ux.TabMiddleButtonClose'
]);

Ext.ariaWarn = Ext.emptyFn;

Ext.onReady(function () {

    devqon.helpers.colorpicker.initOverrides();

    var StateFullProvider = Ext.extend(Ext.state.Provider, {
        namespace: "default",

        constructor: function (config) {
            StateFullProvider.superclass.constructor.call(this);
            Ext.apply(this, config);

            var data = localStorage.getItem(this.namespace);
            if (!data) {
                this.state = {};
            } else {
                data = JSON.parse(data);
                if (data.state && data.user == devqon.currentuser.id) {
                    this.state = data.state;
                } else {
                    this.state = {};
                }
            }
        },

        get: function (name, defaultValue) {
            try {
                if (typeof this.state[name] == "undefined") {
                    return defaultValue
                } else {
                    return this.decodeValue(this.state[name])
                }
            } catch (e) {
                this.clear(name);
                return defaultValue;
            }
        },
        set: function (name, value) {
            try {
                if (typeof value == "undefined" || value === null) {
                    this.clear(name);
                    return;
                }
                this.state[name] = this.encodeValue(value)

                var data = {
                    state: this.state,
                    user: devqon.currentuser.id
                };
                var json = JSON.stringify(data);

                localStorage.setItem(this.namespace, json);
            } catch (e) {
                this.clear(name);
            }

            this.fireEvent("statechange", this, name, value);
        }
    });


    var provider = new StateFullProvider({
        namespace: "devqon_ui_states_6"
    });

    Ext.state.Manager.setProvider(provider);

    // confirmation to close DevQon
    window.addEventListener('beforeunload', function () {
        // set this here as a global so that eg. the editmode can access this (edit::iframeOnbeforeunload()),
        // to prevent multiple warning messages to be shown
        devqon.globalmanager.add("devqon_reload_in_progress", true);

        if (!devqon.settings.devmode) {
            // check for opened tabs and if the user has configured the warnings
            var tabPanel = Ext.getCmp("devqon_panel_tabs");
            var user = devqon.globalmanager.get("user");
            if (devqon.settings.showCloseConfirmation && tabPanel.items.getCount() > 0 && user["closeWarning"]) {
                return t("do_you_really_want_to_close_devqon");
            }
        }

        var openTabs = devqon.helpers.getOpenTab();
        if(openTabs.length > 0) {
            var elementsToBeUnlocked = [];
            for (var i = 0; i < openTabs.length; i++) {
                var elementIdentifier = openTabs[i].split("_");
                if(['object', 'asset', 'document'].indexOf(elementIdentifier[0]) > -1) {
                    elementsToBeUnlocked.push({ id: elementIdentifier[1], type: elementIdentifier[0] });
                }
            }

            if(elementsToBeUnlocked.length > 0) {
                navigator.sendBeacon(Routing.generate('devqon_admin_element_unlockelements')+'?csrfToken='+ devqon.settings['csrfToken'], JSON.stringify({ elements: elementsToBeUnlocked }));
            }
        }
    });

    Ext.QuickTips.init();
    Ext.MessageBox.minPromptWidth = 500;

    Ext.Ajax.setDisableCaching(true);
    Ext.Ajax.setTimeout(900000);
    Ext.Ajax.setMethod("GET");
    Ext.Ajax.setDefaultHeaders({
        'X-devqon-csrf-token': devqon.settings["csrfToken"],
        'X-devqon-extjs-version-major': Ext.getVersion().getMajor(),
        'X-devqon-extjs-version-minor': Ext.getVersion().getMinor()
    });
    Ext.Ajax.on('requestexception', function (conn, response, options) {
        if(response.aborted){
            console.log("xhr request to " + options.url + " aborted");
        }else{
            console.error("xhr request to " + options.url + " failed");
        }

        var jsonData = response.responseJson;
        if (!jsonData) {
            try {
                jsonData = JSON.parse(response.responseText);
            } catch (e) {

            }
        }

        var date = new Date();
        var errorMessage = "Timestamp: " + date.toString() + "\n";
        var errorDetailMessage = "\n" + response.responseText;

        try {
            errorMessage += "Status: " + response.status + " | " + response.statusText + "\n";
            errorMessage += "URL: " + options.url + "\n";

            if (options["params"] && options["params"].length > 0) {
                errorMessage += "Params:\n";
                Ext.iterate(options.params, function (key, value) {
                    errorMessage += ("-> " + key + ": " + value.substr(0, 500) + "\n");
                });
            }

            if (options["method"]) {
                errorMessage += "Method: " + options.method + "\n";
            }

            if(jsonData) {
                if (jsonData['message']) {
                    errorDetailMessage = jsonData['message'];
                }

                if(jsonData['traceString']) {
                    errorDetailMessage += "\nTrace: \n" + jsonData['traceString'];
                }
            }

            errorMessage += "Message: " + errorDetailMessage;
        } catch (e) {
            errorMessage += "\n\n";
            errorMessage += response.responseText;
        }

        if (!response.aborted && options["ignoreErrors"] !== true) {
            if (response.status === 503) {
                //show wait info
                if (!devqon.maintenanceWindow) {
                    devqon.maintenanceWindow = new Ext.Window({
                        closable: false,
                        title: t("please_wait"),
                        bodyStyle: "padding: 20px;",
                        html: t("the_system_is_in_maintenance_mode_please_wait"),
                        closeAction: "close",
                        modal: true,
                        listeners: {
                            show: function () {
                                window.setInterval(function () {
                                    Ext.Ajax.request({
                                        url: Routing.generate('devqon_admin_misc_ping'),
                                        success: function (response) {
                                            if (devqon.maintenanceWindow) {
                                                devqon.maintenanceWindow.close();
                                                window.setTimeout(function () {
                                                    delete devqon.maintenanceWindow;
                                                }, 2000);
                                                devqon.viewport.updateLayout();
                                            }
                                        }
                                    });
                                }, 30000);
                            }
                        }

                    });
                    devqon.viewport.add(devqon.maintenanceWindow);
                    devqon.maintenanceWindow.show();
                }
            } else if(jsonData && jsonData['type'] === 'ValidationException') {
                devqon.helpers.showNotification(t("validation_failed"), jsonData['message'], "error", errorMessage);
            } else if(jsonData && jsonData['type'] === 'ConfigWriteException') {
                devqon.helpers.showNotification(t("error"), t("config_not_writeable"), "error", errorMessage);
            } else if (response.status === 403) {
                devqon.helpers.showNotification(t("access_denied"), t("access_denied_description"), "error");
            } else if (response.status === 500) {
                devqon.helpers.showNotification(t("error"), t("error_general"), "error", errorMessage);
            } else {
                let message = t("error");
                if (jsonData && jsonData['message']) {
                    message = jsonData['message'];
                }

                devqon.helpers.showNotification(t("error"), message, "error", errorMessage);
            }
        }

        xhrActive--;
        if (xhrActive < 1) {
            Ext.get("devqon_loading").hide();
        }

    });
    Ext.Ajax.on("beforerequest", function () {
        if (xhrActive < 1) {
            Ext.get("devqon_loading").show();
        }
        xhrActive++;
    });
    Ext.Ajax.on("requestcomplete", function (conn, response, options) {
        xhrActive--;
        if (xhrActive < 1) {
            Ext.get("devqon_loading").hide();
        }
    });

    let user = new devqon.user(devqon.currentuser);
    devqon.globalmanager.add("user", user);

    // set the default date time format according to user locale settings
    let localeDateTime = devqon.localeDateTime;
    devqon.globalmanager.add("localeDateTime", localeDateTime);
    localeDateTime.setDefaultDateTime(user.datetimeLocale);

    // document types
    Ext.define('devqon.model.doctypes', {
        extend: 'Ext.data.Model',
        fields: [
            'id',
            {name: 'name', allowBlank: false},
            {
                name: "translatedName",
                convert: function (v, rec) {
                    return t(rec.data.name);
                },
                depends : ['name']
            },
            'group',
            {
                name: "translatedGroup",
                convert: function (v, rec) {
                    if (rec.data.group) {
                        return t(rec.data.group);
                    }
                    return '';
                },
                depends : ['group']
            },
            'controller',
            'template',
            {name: 'type', allowBlank: false},
            'priority',
            'creationDate',
            'modificationDate'
        ],
        autoSync: false,
        proxy: {
            type: 'ajax',
            reader: {
                type: 'json',
                totalProperty: 'total',
                successProperty: 'success',
                rootProperty: 'data'
            },
            writer: {
                type: 'json',
                writeAllFields: true,
                rootProperty: 'data',
                encode: 'true',
                // DocumentController's method expects single items, ExtJs amy batch them without this setting
                batchActions: false
            },
            api: {
                create: Routing.generate('devqon_admin_document_document_doctypesget', {xaction: "create"}),
                read: Routing.generate('devqon_admin_document_document_doctypesget', {xaction: "read"}),
                update: Routing.generate('devqon_admin_document_document_doctypesget', {xaction: "update"}),
                destroy: Routing.generate('devqon_admin_document_document_doctypesget', {xaction: "destroy"}),
            }
        }
    });

    if (user.isAllowed("documents") || user.isAllowed("users")) {
        var store = new Ext.data.Store({
            id: 'doctypes',
            model: 'devqon.model.doctypes',
            remoteSort: false,
            autoSync: true,
            autoLoad: true
        });

        devqon.globalmanager.add("document_types_store", store);
        devqon.globalmanager.add("document_valid_types", devqon.settings.document_valid_types);
    }

    //search element types
    devqon.globalmanager.add("document_search_types", devqon.settings.document_search_types);
    devqon.globalmanager.add("asset_search_types", devqon.settings.asset_search_types);
    devqon.globalmanager.add("object_search_types", ["object", "folder", "variant"]);

    //translation admin keys
    devqon.globalmanager.add("translations_admin_missing", []);
    devqon.globalmanager.add("translations_admin_added", []);
    devqon.globalmanager.add("translations_admin_translated_values", []);


    var objectClassFields = [
        {name: 'id'},
        {name: 'text', allowBlank: false},
        {
            name: "translatedText",
            convert: function (v, rec) {
                return t(rec.data.text);
            },
            depends : ['text']
        },
        {name: 'icon'},
        {name: 'group'},
        {
            name: "translatedGroup",
            convert: function (v, rec) {
                if (rec.data.group) {
                    return t(rec.data.group);
                }
                return '';
            },
            depends : ['group']
        },
        {name: "propertyVisibility"}
    ];

    Ext.define('devqon.model.objecttypes', {
        extend: 'Ext.data.Model',
        fields: objectClassFields,
        proxy: {
            type: 'ajax',
            url: Routing.generate('devqon_admin_dataobject_class_gettree'),
            reader: {
                type: 'json'
            }
        }
    });

    var storeo = new Ext.data.Store({
        model: 'devqon.model.objecttypes',
        id: 'object_types'
    });
    storeo.load();

    devqon.globalmanager.add("object_types_store", storeo);


    // a store for filtered classes that can be created by the user
    Ext.define('devqon.model.objecttypes.create', {
        extend: 'Ext.data.Model',
        fields: objectClassFields,
        proxy: {
            type: 'ajax',
            url: Routing.generate('devqon_admin_dataobject_class_gettree', {createAllowed: true}),
            reader: {
                type: 'json'
            }
        }
    });

    var storeoc = new Ext.data.Store({
        model: 'devqon.model.objecttypes.create',
        id: 'object_types'
    });
    storeoc.load();

    devqon.globalmanager.add("object_types_store_create", storeoc);

    devqon.globalmanager.add("perspective", new devqon.perspective(devqon.settings.perspective));


    //devqon languages
    Ext.define('devqon.model.languages', {
        extend: 'Ext.data.Model',
        fields: [
            {name: 'language'},
            {name: 'display'}
        ],
        proxy: {
            type: 'ajax',
            url: Routing.generate('devqon_admin_settings_getavailableadminlanguages'),
            reader: {
                type: 'json'
            }
        }
    });


    var languageStore = new Ext.data.Store({
        model: "devqon.model.languages"
    });
    languageStore.load();
    devqon.globalmanager.add("devqonlanguages", languageStore);

    Ext.define('devqon.model.sites', {
        extend: 'Ext.data.Model',
        fields: ["id", "domains", "rootId", "rootPath", "domain"],
        proxy: {
            type: 'ajax',
            url: Routing.generate('devqon_admin_settings_getavailablesites'),
            reader: {
                type: 'json'
            }
        }
    });

    var sitesStore = new Ext.data.Store({
        model: "devqon.model.sites"
        //restful:false,
        //proxy:sitesProxy,
        //reader:sitesReader
    });
    sitesStore.load();
    devqon.globalmanager.add("sites", sitesStore);

    Ext.get("devqon_logout")?.on('click', function () {
        document.getElementById('devqon_logout_form').submit();
    })

    // remove loading
    Ext.get("devqon_loading").addCls("loaded");
    Ext.get("devqon_loading").hide();
    Ext.get("devqon_signet").show();

    // init general layout
    try {
        devqon.viewport = Ext.create('Ext.container.Viewport', {
            id: "devqon_viewport",
            layout: 'fit',
            items: [
                {
                    xtype: "panel",
                    id: "devqon_body",
                    cls: "devqon_body",
                    layout: "border",
                    border: false,
                    items: [
                        Ext.create('Ext.panel.Panel',
                            {
                                region: 'west',
                                id: 'devqon_panel_tree_left',
                                cls: 'devqon_main_accordion',
                                split: {
                                    cls: 'devqon_main_splitter'
                                },
                                width: 300,
                                minSize: 175,
                                collapsible: true,
                                collapseMode: 'header',
                                defaults: {
                                    margin: '0'
                                },
                                layout: {
                                    type: 'accordion',
                                    hideCollapseTool: true,
                                    animate: false
                                },
                                header: false,
                                hidden: true,
                                forceLayout: true,
                                hideMode: "offsets",
                                items: []
                            }
                        )
                        ,
                        Ext.create('Ext.tab.Panel', {
                            region: 'center',
                            deferredRender: false,
                            id: "devqon_panel_tabs",
                            enableTabScroll: true,
                            hideMode: "offsets",
                            cls: "tab_panel",
                            plugins:
                                [
                                    Ext.create('Ext.ux.TabCloseMenu', {
                                        pluginId: 'tabclosemenu',
                                        showCloseAll: false,
                                        closeTabText: t("close_tab"),
                                        showCloseOthers: false,
                                        extraItemsTail: devqon.helpers.getMainTabMenuItems()
                                    }),
                                    Ext.create('Ext.ux.TabReorderer', {}),
                                    Ext.create('Ext.ux.TabMiddleButtonClose', {})
                                ]
                        })
                        ,
                        {
                            region: 'east',
                            id: 'devqon_panel_tree_right',
                            cls: "devqon_main_accordion",
                            split: {
                                cls: 'devqon_main_splitter'
                            },
                            width: 300,
                            minSize: 175,
                            collapsible: true,
                            collapseMode: 'header',
                            defaults: {
                                margin: '0'
                            },
                            layout: {
                                type: 'accordion',
                                hideCollapseTool: true,
                                animate: false
                            },
                            header: false,
                            hidden: true,
                            forceLayout: true,
                            hideMode: "offsets",
                            items: []
                        }
                    ]
                }
            ],
            listeners: {
                "afterrender": function (el) {
                    Ext.get("devqon_navigation").show();
                    Ext.get("devqon_avatar")?.show();
                    Ext.get("devqon_logout")?.show();

                    devqon.helpers.initMenuTooltips();

                    var loadMask = new Ext.LoadMask(
                        {
                            target: Ext.getCmp("devqon_viewport"),
                            msg: t("please_wait")
                        });
                    loadMask.enable();
                    devqon.globalmanager.add("loadingmask", loadMask);


                    // prevent dropping files / folder outside the asset tree
                    var fn = function (e) {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'none';
                    };

                    el.getEl().dom.addEventListener("dragenter", fn, true);
                    el.getEl().dom.addEventListener("dragover", fn, true);

                    // open "My Profile" when clicking on avatar
                    Ext.get("devqon_avatar")?.on("click", function (ev) {
                        devqon.helpers.openProfile();
                    });
                }
            }
        });

        // add sidebar panels

        if (user.memorizeTabs || devqon.helpers.forceOpenMemorizedTabsOnce()) {
            // open previous opened tabs after the trees are ready
            devqon.layout.treepanelmanager.addOnReadyCallback(function () {
                window.setTimeout(function () {
                    devqon.helpers.openMemorizedTabs();
                }, 500);
            });
        }

        var perspective = devqon.globalmanager.get("perspective");
        var elementTree = perspective.getElementTree();
        var locateConfigs = {
            document: [],
            asset: [],
            object: []
        };

        let customPerspectiveElementTrees = [];
        for (var i = 0; i < elementTree.length; i++) {

            var treeConfig = elementTree[i];
            var type = treeConfig["type"];
            var side = treeConfig["position"] ? treeConfig["position"] : "left";
            var treepanel = null;
            var tree = null;
            var treetype = null;

            var locateKey = "layout_" + type + "_locateintree_tree";

            switch (type) {
                case "documents":
                    if (user.isAllowed("documents") && !treeConfig.hidden) {
                        treetype = "document";
                        tree = new devqon.document.tree(null, treeConfig);
                        devqon.globalmanager.add("layout_document_tree", tree);
                        treepanel = Ext.getCmp("devqon_panel_tree_" + side);
                        treepanel.setHidden(false);
                    }
                    break;
                case "assets":
                    if (user.isAllowed("assets") && !treeConfig.hidden) {
                        treetype = "asset";
                        tree = new devqon.asset.tree(null, treeConfig);
                        devqon.globalmanager.add("layout_asset_tree", tree);
                        treepanel = Ext.getCmp("devqon_panel_tree_" + side);
                        treepanel.setHidden(false);
                    }
                    break;
                case "objects":
                    if (user.isAllowed("objects")) {
                        treetype = "object";
                        if (!treeConfig.hidden) {
                            treepanel = Ext.getCmp("devqon_panel_tree_" + side);
                            tree = new devqon.object.tree(null, treeConfig);
                            devqon.globalmanager.add("layout_object_tree", tree);
                            treepanel.setHidden(false);
                        }
                    }
                    break;
                case "customview":
                    if (!treeConfig.hidden) {
                        treetype = treeConfig.treetype ? treeConfig.treetype : "object";
                        locateKey = "layout_" + treetype + "s_locateintree_tree";

                        if (user.isAllowed(treetype + "s")) {
                            treepanel = Ext.getCmp("devqon_panel_tree_" + side);

                            // Do not add devqon_icon_material class to non-material icons
                            let iconTypeClass = '';
                            if (treeConfig.icon && treeConfig.icon.match('flat-white')) {
                                iconTypeClass += 'devqon_icon_material';
                            }

                            var treeCls = window.devqon[treetype].customviews.tree;

                            tree = new treeCls({
                                isCustomView: true,
                                customViewId: treeConfig.id,
                                allowedClasses: treeConfig.allowedClasses,
                                rootId: treeConfig.rootId,
                                rootVisible: treeConfig.showroot,
                                treeId: "devqon_panel_tree_" + treetype + "_" + treeConfig.id,
                                treeIconCls: "devqon_" + treetype + "_customview_icon_" + treeConfig.id + " " + iconTypeClass,
                                treeTitle: t(treeConfig.name),
                                parentPanel: treepanel,
                                loaderBaseParams: {}
                            }, treeConfig);
                            devqon.globalmanager.add("layout_" + treetype + "_tree_" + treeConfig.id, tree);

                            treepanel.setHidden(false);
                        }
                    }
                    break;
                default:
                    if (!treeConfig.hidden) {
                        customPerspectiveElementTrees.push(treeConfig);
                    }
            }


            if (tree && treetype) {
                locateConfigs[treetype].push({
                    key: locateKey,
                    side: side,
                    tree: tree
                });
            }

        }
        devqon.globalmanager.add("tree_locate_configs", locateConfigs);

        const postBuildPerspectiveElementTree = new CustomEvent(devqon.events.postBuildPerspectiveElementTree, {
            detail: {
                customPerspectiveElementTrees: customPerspectiveElementTrees
            }
        });
        document.dispatchEvent(postBuildPerspectiveElementTree);

    }
    catch (e) {
        console.log(e);
    }

    layoutToolbar = new devqon.layout.toolbar();
    devqon.globalmanager.add("layout_toolbar", layoutToolbar);


    // check for activated maintenance-mode with this session-id
    if (devqon.settings.maintenance_mode) {
        devqon.helpers.showMaintenanceDisableButton();
    }


    if (user.isAllowed("dashboards") && devqon.globalmanager.get("user").welcomescreen) {
        window.setTimeout(function () {
            layoutPortal = new devqon.layout.portal();
            devqon.globalmanager.add("layout_portal_welcome", layoutPortal);
        }, 1000);
    }

    devqon.viewport.updateLayout();

    // NOTE: the event devqonReady is fired in devqon.layout.treepanelmanager
    devqon.layout.treepanelmanager.startup();

    devqon.helpers.registerKeyBindings(document);

    if(devqon.currentuser.isPasswordReset) {
        devqon.helpers.openProfile();
    }
});


devqon["intervals"] = {};

//add missing translation keys
devqon["intervals"]["translations_admin_missing"] = window.setInterval(function () {
    var missingTranslations = devqon.globalmanager.get("translations_admin_missing");
    var addedTranslations = devqon.globalmanager.get("translations_admin_added");
    if (missingTranslations.length > 0) {
        var thresholdIndex = 500;
        var arraySurpassing = missingTranslations.length > thresholdIndex;
        var sentTranslations = arraySurpassing ? missingTranslations.slice(0, thresholdIndex) : missingTranslations;
        var params = Ext.encode(sentTranslations);
        for (var i = 0; i < sentTranslations.length; i++) {
            var translation = sentTranslations[i];
            addedTranslations.push(translation);
        }
        var restMissingTranslations = missingTranslations.slice(thresholdIndex);
        devqon.globalmanager.add("translations_admin_missing", restMissingTranslations);
        Ext.Ajax.request({
            method: "POST",
            url: Routing.generate('devqon_admin_translation_addadmintranslationkeys'),
            params: {keys: params}
        });
    }
}, 30000);

// session renew
devqon["intervals"]["ping"] = window.setInterval(function () {
    Ext.Ajax.request({
        url: Routing.generate('devqon_admin_misc_ping'),
        success: function (response) {

            var data;

            try {
                data = Ext.decode(response.responseText);

                if (data.success != true) {
                    throw "session seems to be expired";
                }
            } catch (e) {
                data = false;
                devqon.settings.showCloseConfirmation = false;
                window.location.href = Routing.generate('devqon_admin_login', {session_expired: true});
            }

            if (devqon.maintenanceWindow) {
                devqon.maintenanceWindow.close();
                window.setTimeout(function () {
                    delete devqon.maintenanceWindow;
                }, 2000);
                devqon.viewport.updateLayout();
            }

            if (data) {
                // here comes the check for maintenance mode, ...
            }
        },
        failure: function (response) {
            if (response.status != 503) {
                devqon.settings.showCloseConfirmation = false;
                window.location.href = Routing.generate('devqon_admin_login', {session_expired: true, server_error: true});

            }
        }
    });
}, (devqon.settings.session_gc_maxlifetime - 60) * 1000);


if (devqon.settings.checknewnotification_enabled) {
    devqon["intervals"]["checkNewNotification"] = window.setInterval(function (elt) {
        devqon.notification.helper.updateFromServer();
    }, devqon.settings.checknewnotification_interval);
}

// refreshes the layout
devqon.registerNS("devqon.layout.refresh");
devqon.layout.refresh = function () {
    try {
        devqon.viewport.updateLayout();
    }
    catch (e) {
    }
};

// garbage collector
devqon.helpers.unload = function () {

};

if (!devqon.wysiwyg) {
    devqon.wysiwyg = {};
    devqon.wysiwyg.editors = [];
}

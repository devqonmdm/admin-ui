/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

devqon.registerNS("devqon.layout.toolbar");
/**
 * @private
 */
devqon.layout.toolbar = Class.create({

     initialize: function() {
 
         var user = devqon.globalmanager.get("user");
         this.toolbar = Ext.getCmp("devqon_panel_toolbar");
 
         var perspectiveCfg = devqon.globalmanager.get("perspective");

         var menu = {};

         if (perspectiveCfg.inToolbar("file")) {
             var fileItems = [];
 
             if (perspectiveCfg.inToolbar("file.perspectives")) {

                 if (devqon.settings.availablePerspectives.length > 1) {

                     var items = [];
                     for (var i = 0; i < devqon.settings.availablePerspectives.length; i++) {
                         var perspective = devqon.settings.availablePerspectives[i];
                         var itemCfg = {
                             text: t(perspective.name),
                             disabled: perspective.active,
                             itemId: 'devqon_menu_file_perspective_' + perspective.name.replace(/[^a-z0-9\-_]+/ig, '-'),
                             handler: this.openPerspective.bind(this, perspective.name)
                         };
 
                         if (perspective.icon) {
                             itemCfg.icon = perspective.icon;
                         } else if (perspective.iconCls) {
                             itemCfg.iconCls = perspective.iconCls;
                         }
 
                         items.push(itemCfg);
                     }
 
                     this.perspectivesMenu = {
                         text: t("perspectives"),
                         iconCls: "devqon_nav_icon_perspective",
                         itemId: 'devqon_menu_file_perspective',
                         hideOnClick: false,
                         menu: {
                             cls: "devqon_navigation_flyout",
                             shadow: false,
                             items: items
                         }
                     };
                     fileItems.push(this.perspectivesMenu);
                 }
             }
 
 
             if (user.isAllowed("dashboards") && perspectiveCfg.inToolbar("file.dashboards")) {
                 this.dashboardMenu = {
                     text: t("dashboards"),
                     iconCls: "devqon_nav_icon_dashboards",
                     itemId: 'devqon_menu_file_dashboards',
                     hideOnClick: false,
                     menu: {
                         cls: "devqon_navigation_flyout",
                         shadow: false,
                         items: [{
                             text: t("welcome"),
                             iconCls: "devqon_nav_icon_dashboards",
                             itemId: 'devqon_menu_file_dashboards_welcome',
                             handler: devqon.helpers.openWelcomePage.bind(this)
                         }]
                     }
                 };
 
                 Ext.Ajax.request({
                     url: Routing.generate('devqon_admin_portal_dashboardlist'),
                     success: function (response) {
                         var data = Ext.decode(response.responseText);
                         for (var i = 0; i < data.length; i++) {
                             this.dashboardMenu.menu.add({
                                 text: t(data[i]),
                                 iconCls: "devqon_nav_icon_dashboards",
                                 itemId: 'devqon_menu_file_dashboards_custom_' + data[i],
                                 handler: function (key) {
                                     try {
                                         devqon.globalmanager.get("layout_portal_" + key).activate();
                                     }
                                     catch (e) {
                                         devqon.globalmanager.add("layout_portal_" + key, new devqon.layout.portal(key));
                                     }
                                 }.bind(this, data[i])
                             });
                         }
 
                         this.dashboardMenu.menu.add(new Ext.menu.Separator({}));
                         this.dashboardMenu.menu.add({
                             text: t("add"),
                             iconCls: "devqon_nav_icon_add",
                             itemId: 'devqon_menu_file_dashboards_add',
                             handler: function () {
                                 var prompt = Ext.MessageBox.prompt(' ', t('enter_the_name_of_the_new_item'),
                                     function (button, value, object) {
                                         if (button == "ok") {
                                             Ext.Ajax.request({
                                                 url: Routing.generate('devqon_admin_portal_createdashboard'),
                                                 method: 'POST',
                                                 params: {
                                                     key: value
                                                 },
                                                 success: function (response) {
                                                     var response = Ext.decode(response.responseText);
                                                     if (response.success) {
                                                         Ext.MessageBox.confirm(t("info"), t("reload_devqon_changes"), function (buttonValue) {
                                                             if (buttonValue == "yes") {
                                                                 window.location.reload();
                                                             }
                                                         });
                                                         try {
                                                             devqon.globalmanager.get("layout_portal_" + value).activate();
                                                         }
                                                         catch (e) {
                                                             devqon.globalmanager.add("layout_portal_" + value, new devqon.layout.portal(value));
                                                         }
                                                     } else {
                                                         Ext.Msg.show({
                                                             title: t("error"),
                                                             msg: t(response.message),
                                                             buttons: Ext.Msg.OK,
                                                             animEl: 'elId',
                                                             icon: Ext.MessageBox.ERROR
                                                         });
                                                     }
                                                 }
                                             });
                                         }
                                     }
                                 );
                                 prompt.textField.on('keyUp', function(el){
                                     el.setValue(el.getValue().replace(/\W/g, ''));
                                 }, this);
                             }.bind(this)
                         });
                     }.bind(this)
                 });
 
                 fileItems.push(this.dashboardMenu);
             }
 
 
             if (user.isAllowed("documents") && perspectiveCfg.inToolbar("file.openDocument")) {
                 fileItems.push({
                     text: t("open_document_by_id"),
                     iconCls: "devqon_nav_icon_document devqon_icon_overlay_go",
                     itemId: 'devqon_menu_file_open_document_by_id',
                     handler: devqon.helpers.openElementByIdDialog.bind(this, "document")
                 });
             }
 
             if (user.isAllowed("assets") && perspectiveCfg.inToolbar("file.openAsset")) {
                 fileItems.push({
                     text: t("open_asset_by_id"),
                     iconCls: "devqon_nav_icon_asset devqon_icon_overlay_go",
                     itemId: 'devqon_menu_file_open_asset_by_id',
                     handler: devqon.helpers.openElementByIdDialog.bind(this, "asset")
                 });
             }
 
             if (user.isAllowed("objects") && perspectiveCfg.inToolbar("file.openObject")) {
                 fileItems.push({
                     text: t("open_data_object"),
                     iconCls: "devqon_nav_icon_object devqon_icon_overlay_go",
                     itemId: 'devqon_menu_file_open_data_object',
                     handler: devqon.helpers.openElementByIdDialog.bind(this, "object")
                 });
             }
 
             if (perspectiveCfg.inToolbar("file.searchReplace") && (user.isAllowed("objects") || user.isAllowed("documents") || user.isAllowed("assets"))) {
                 fileItems.push({
                     text: t("search_replace_assignments"),
                     iconCls: "devqon_nav_icon_search devqon_icon_overlay_go",
                     itemId: 'devqon_menu_file_search_replace_assigments',
                     handler: function () {
                         new devqon.element.replace_assignments();
                     }
                 });
             }
 
             if (perspectiveCfg.inToolbar("file.schedule") && (user.isAllowed("objects") || user.isAllowed("documents") || user.isAllowed("assets"))) {
                 fileItems.push({
                     text: t('element_history'),
                     iconCls: "devqon_nav_icon_history",
                     itemId: 'devqon_menu_file_element_history',
                     cls: "devqon_main_menu",
                     handler: this.showElementHistory.bind(this)
                 });
             }
 
             if (user.isAllowed("seemode") && perspectiveCfg.inToolbar("file.seemode")) {
                 fileItems.push({
                     text: t("seemode"),
                     iconCls: "devqon_nav_icon_seemode",
                     itemId: 'devqon_menu_file_seemode',
                     cls: "devqon_main_menu",
                     handler: devqon.helpers.openSeemode
                 });
             }
 
             if (perspectiveCfg.inToolbar("file.closeAll")) {
                 fileItems.push({
                     text: t("close_all_tabs"),
                     iconCls: "devqon_nav_icon_close_all",
                     itemId: 'devqon_menu_file_close_all_tabs',
                     handler: this.closeAllTabs
                 });
             }
 
             if (perspectiveCfg.inToolbar("file.help")) {
                 fileItems.push({
                     text: t('help'),
                     iconCls: "devqon_nav_icon_help",
                     itemId: 'devqon_menu_file_help',
                     cls: "devqon_main_menu",
                     hideOnClick: false,
                     menu: {
                         cls: "devqon_navigation_flyout",
                         shadow: false,
                         items: [{
                             text: t("documentation"),
                             iconCls: "devqon_nav_icon_documentation",
                             itemId: 'devqon_menu_file_help_documentation',
                             handler: function () {
                                 window.open("https://github.com/devqonmdm/devqonmdm/tree/main/packages/core/doc");
                             }
                         },
                             {
                                 text: t("report_bugs"),
                                 iconCls: "devqon_nav_icon_github",
                                 itemId: 'devqon_menu_file_help_report_bugs',
                                 handler: function () {
                                     window.open("https://github.com/devqonmdm/devqonmdm/issues");
                                 }
                             }
                         ]
                     }
                 });
             }
 
 
             if (perspectiveCfg.inToolbar("file.about")) {
                 fileItems.push({
                     text: t("about_devqon"),
                     iconCls: "devqon_nav_icon_devqon",
                     itemId: 'devqon_menu_file_about_devqon',
                     handler: function () {
                         devqon.helpers.showAbout();
                     }
                 });
             }

             menu.file = {
                 label: t('file'),
                 iconCls: 'devqon_main_nav_icon_file',
                 items: fileItems,
                 shadow: false,
                 cls: "devqon_navigation_flyout"
             };
         }
 
         if (perspectiveCfg.inToolbar("extras")) {
 
             var extrasItems = [];

             let translationItems = [];

             if (user.isAllowed("translations") && perspectiveCfg.inToolbar("extras.translations")) {
                 translationItems = [{
                     text: t("translations"),
                     iconCls: "devqon_nav_icon_translations",
                     itemId: 'devqon_menu_extras_translations_shared_translations',
                     handler: this.editTranslations.bind(this, 'messages'),
                     priority: 10
                 }];

                 extrasItems.push({
                     text: t("translations"),
                     iconCls: "devqon_nav_icon_translations",
                     itemId: 'devqon_menu_extras_translations',
                     hideOnClick: false,
                     menu: {
                         cls: "devqon_navigation_flyout",
                         shadow: false,
                         items: translationItems
                     }
                 });
             }
 
             if (user.isAllowed("recyclebin") && perspectiveCfg.inToolbar("extras.recyclebin")) {
                 extrasItems.push({
                     text: t("recyclebin"),
                     iconCls: "devqon_nav_icon_recyclebin",
                     itemId: 'devqon_menu_extras_recyclebin',
                     handler: this.recyclebin
                 });
             }
 
             if (user.isAllowed("notes_events") && perspectiveCfg.inToolbar("extras.notesEvents")) {
                 extrasItems.push({
                     text: t('notes_events'),
                     iconCls: "devqon_nav_icon_notes",
                     itemId: 'devqon_menu_extras_notes',
                     handler: this.notes
                 });
             }

             if(user.isAllowed("gdpr_data_extractor")&& perspectiveCfg.inToolbar("extras.gdpr_data_extractor")) {
                 extrasItems.push({
                     text: t("gdpr_data_extractor"),
                     iconCls: "devqon_nav_icon_gdpr",
                     itemId: 'devqon_menu_extras_gdpr',
                     handler: function() {
                         new devqon.settings.gdpr.gdprPanel();
                     }
                 });
             }
 
             if (extrasItems.length > 0) {
                 extrasItems.push("-");
             }
 
             if (user.isAllowed("emails") && perspectiveCfg.inToolbar("extras.emails")) {
                 extrasItems.push({
                     text: t("email"),
                     iconCls: "devqon_nav_icon_email",
                     itemId: 'devqon_menu_extras_email',
                     hideOnClick: false,
                     menu: {
                         cls: "devqon_navigation_flyout",
                         shadow: false,
                         items: [{
                             text: t("email_logs"),
                             iconCls: "devqon_nav_icon_email",
                             itemId: 'devqon_menu_extras_email_logs',
                             handler: this.sentEmailsLog
                         }, {
                             text: t("email_blocklist"),
                             iconCls: "devqon_nav_icon_email",
                             itemId: 'devqon_menu_extras_email_blocklist',
                             handler: this.emailBlocklist
                         }, {
                             text: t("send_test_email"),
                             iconCls: "devqon_nav_icon_email",
                             itemId: 'devqon_menu_extras_mail_send_test_mail',
                             handler: this.sendTestEmail
                         }]
                     }
                 });
             }
 
             if (user.admin) {
                 if (perspectiveCfg.inToolbar("extras.maintenance")) {
                     extrasItems.push({
                         text: t("maintenance_mode"),
                         iconCls: "devqon_nav_icon_maintenance",
                         itemId: 'devqon_menu_extras_maintenance_mode',
                         handler: this.showMaintenance
                     });
                 }

                 var systemItems = [];

                 if (perspectiveCfg.inToolbar("extras.systemtools.requirements")) {
                     systemItems.push(
                         {
                             text: t("system_requirements_check"),
                             iconCls: "devqon_nav_icon_systemrequirements",
                             itemId: 'devqon_menu_extras_system_info_system_requirements_check',
                             handler: this.showSystemRequirementsCheck,
                             priority: 30
                         }
                     );
                 }

                 extrasItems.push({
                     text: t("system_infos_and_tools"),
                     iconCls: "devqon_nav_icon_info",
                     hideOnClick: false,
                     itemId: 'devqon_menu_extras_system_info',
                     menu: {
                         cls: "devqon_navigation_flyout",
                         shadow: false,
                         items: systemItems
                     }
                 });
             }

             // adding menu even though extraItems can be empty
             // items can be added via event later
             menu.extras = {
                 label: t('tools'),
                 iconCls: 'devqon_main_nav_icon_build',
                 items: extrasItems,
                 shadow: false,
                 cls: "devqon_navigation_flyout"
             };
         }

         if (perspectiveCfg.inToolbar("marketing")) {
             // marketing menu
             var marketingItems = [];

             menu.marketing = {
                 label: t('marketing'),
                 iconCls: 'devqon_main_nav_icon_marketing',
                 items: marketingItems,
                 shadow: false,
                 cls: "devqon_navigation_flyout"
             };
         }
 
         if (perspectiveCfg.inToolbar("settings")) {
             // settings menu
             var settingsItems = [];
 
             if (user.isAllowed("document_types") && perspectiveCfg.inToolbar("settings.documentTypes")) {
                 settingsItems.push({
                     text: t("document_types"),
                     iconCls: "devqon_nav_icon_doctypes",
                     itemId: 'devqon_menu_settings_document_types',
                     handler: this.editDocumentTypes
                 });
             }
             if (user.isAllowed("predefined_properties") && perspectiveCfg.inToolbar("settings.predefinedProperties")) {
                 settingsItems.push({
                     text: t("predefined_properties"),
                     iconCls: "devqon_nav_icon_properties",
                     itemId: 'devqon_menu_settings_predefined_properties',
                     handler: this.editProperties
                 });
             }
 
             if (user.isAllowed("predefined_properties") && perspectiveCfg.inToolbar("settings.predefinedMetadata")) {
                 settingsItems.push({
                     text: t("predefined_asset_metadata"),
                     iconCls: "devqon_nav_icon_metadata",
                     itemId: 'devqon_menu_settings_predefined_asset_metadata',
                     handler: this.editPredefinedMetadata
                 });
             }
 
             if (user.isAllowed("system_settings") && perspectiveCfg.inToolbar("settings.system")) {
                 settingsItems.push({
                     text: t("system_settings"),
                     iconCls: "devqon_nav_icon_system_settings",
                     itemId: 'devqon_menu_settings_system_settings',
                     handler: this.systemSettings
                 });
             }

             if (user.isAllowed("system_appearance_settings") && perspectiveCfg.inToolbar("settings.appearance")) {
                 settingsItems.push({
                     text: t("appearance_and_branding"),
                     iconCls: "devqon_nav_icon_frame",
                     itemId: 'devqon_menu_settings_system_appearance',
                     handler: this.systemAppearanceSettings
                 });
             }
 
             if (user.isAllowed("website_settings") && perspectiveCfg.inToolbar("settings.website")) {
                 settingsItems.push({
                     text: t("website_settings"),
                     iconCls: "devqon_nav_icon_website_settings",
                     itemId: 'devqon_menu_settings_website_settings',
                     handler: this.websiteSettings
                 });
             }

             if (user.isAllowed("users") && perspectiveCfg.inToolbar("settings.users")) {
                 var userItems = [];
 
                 if (perspectiveCfg.inToolbar("settings.users.users")) {
                     userItems.push(
                         {
                             text: t("users"),
                             handler: this.editUsers,
                             iconCls: "devqon_nav_icon_users",
                             itemId: 'devqon_menu_settings_users_users',
                         }
                     );
                 }
 
                 if (perspectiveCfg.inToolbar("settings.users.roles")) {
                     userItems.push(
                         {
                             text: t("roles"),
                             handler: this.editRoles,
                             iconCls: "devqon_nav_icon_roles",
                             itemId: 'devqon_menu_settings_users_roles',
                         }
                     );
                 }
 
                 if (user.isAllowed("users")) {
                     userItems.push(
                         {
                             text: t("analyze_permissions"),
                             handler: function() {
                                 var checker = new devqon.element.permissionchecker();
                                 checker.show();
                             }.bind(this),
                             iconCls: "devqon_nav_icon_analyze_permissions",
                             itemId: 'devqon_menu_settings_users_analyse_permissions',
                         }
                     );
                 }
 
                 if (userItems.length > 0) {
                     settingsItems.push({
                         text: t("users") + " / " + t("roles"),
                         iconCls: "devqon_nav_icon_users",
                         itemId: 'devqon_menu_settings_users',
                         hideOnClick: false,
                         menu: {
                             cls: "devqon_navigation_flyout",
                             shadow: false,
                             items: userItems
                         }
                     });
                 }
             }
 
             if (user.isAllowed("thumbnails") && perspectiveCfg.inToolbar("settings.thumbnails")) {
                 settingsItems.push({
                     text: t("thumbnails"),
                     iconCls: "devqon_nav_icon_thumbnails",
                     itemId: 'devqon_menu_settings_thumbnails',
                     hideOnClick: false,
                     menu: {
                         cls: "devqon_navigation_flyout",
                         shadow: false,
                         items: [{
                             text: t("image_thumbnails"),
                             iconCls: "devqon_nav_icon_thumbnails",
                             itemId: 'devqon_menu_settings_thumbnails_image',
                             handler: this.editThumbnails
                         }, {
                             text: t("video_thumbnails"),
                             iconCls: "devqon_nav_icon_videothumbnails",
                             itemId: 'devqon_menu_settings_thumbnails_video',
                             handler: this.editVideoThumbnails
                         }]
                     }
                 });
             }
 
             if (user.isAllowed("objects") && perspectiveCfg.inToolbar("settings.objects")) {
 
                 var objectMenu = {
                     text: t("data_objects"),
                     iconCls: "devqon_nav_icon_object",
                     itemId: 'devqon_menu_settings_data_objects',
                     hideOnClick: false,
                     menu: {
                         cls: "devqon_navigation_flyout",
                         shadow: false,
                         items: []
                     }
                 };

                 if (perspectiveCfg.inToolbar("settings.objects.classes") && user.isAllowed("classes")) {
                     objectMenu.menu.items.push({
                         text: t("classes"),
                         iconCls: "devqon_nav_icon_class",
                         itemId: 'devqon_menu_settings_data_objects_classes',
                         handler: this.editClasses
                     });
                 }

                 if (perspectiveCfg.inToolbar("settings.objects.fieldcollections") && user.isAllowed("fieldcollections")) {
                     objectMenu.menu.items.push({
                         text: t("field_collections"),
                         iconCls: "devqon_nav_icon_fieldcollection",
                         itemId: 'devqon_menu_settings_data_objects_fieldcollections',
                         handler: this.editFieldcollections
                     });
                 }

                 if (perspectiveCfg.inToolbar("settings.objects.objectbricks") && user.isAllowed("objectbricks")) {
                     objectMenu.menu.items.push({
                         text: t("objectbricks"),
                         iconCls: "devqon_nav_icon_objectbricks",
                         itemId: 'devqon_menu_settings_data_objects_objectbricks',
                         handler: this.editObjectBricks
                     });
                 }

                 if (perspectiveCfg.inToolbar('settings.objects.selectoptions') && user.isAllowed('selectoptions')) {
                     objectMenu.menu.items.push({
                         text: t('selectoptions'),
                         iconCls: 'devqon_nav_icon_selectoptions',
                         itemId: 'devqon_menu_settings_data_objects_selectoptions',
                         handler: this.editSelectOptions
                     });
                 }

                 if (perspectiveCfg.inToolbar("settings.objects.quantityValue") && user.isAllowed("quantityValueUnits")) {
                     objectMenu.menu.items.push({
                         text: t("quantityValue_field"),
                         iconCls: "devqon_nav_icon_quantityValue",
                         itemId: 'devqon_menu_settings_data_objects_quantity_value',
                         cls: "devqon_main_menu",
                         handler: function () {
                             try {
                                 devqon.globalmanager.get("quantityValue_units").activate();
                             }
                             catch (e) {
                                 devqon.globalmanager.add("quantityValue_units", new devqon.object.quantityValue.unitsettings());
                             }
                         }
                     });
                 }

                 if (perspectiveCfg.inToolbar("settings.objects.classificationstore") && user.isAllowed("classificationstore")) {
                     objectMenu.menu.items.push({
                         text: t("classification_store"),
                         iconCls: "devqon_nav_icon_classificationstore",
                         itemId: 'devqon_menu_settings_data_objects_classificationstore',
                         handler: this.editClassificationStoreConfig
                     });
                 }

                 if (perspectiveCfg.inToolbar("settings.objects.bulkExport") && user.isAllowed("classes")) {
                     objectMenu.menu.items.push({
                         text: t("bulk_export"),
                         iconCls: "devqon_nav_icon_export",
                         itemId: 'devqon_menu_settings_data_objects_bulk_export',
                         handler: this.bulkExport
                     });
                 }

                 if (perspectiveCfg.inToolbar("settings.objects.bulkImport") && user.isAllowed("classes")) {
                     objectMenu.menu.items.push({
                         text: t("bulk_import"),
                         iconCls: "devqon_nav_icon_import",
                         itemId: 'devqon_menu_settings_data_objects_bulk_import',
                         handler: this.bulkImport.bind(this)
                     });
                 }


                 if (objectMenu.menu.items.length > 0) {
                     settingsItems.push(objectMenu);
                 }
             }

             if (perspectiveCfg.inToolbar("settings.cache") && (user.isAllowed("clear_cache") || user.isAllowed("clear_temp_files") || user.isAllowed("clear_fullpage_cache"))) {
 
                 var cacheItems = [];
                 var cacheSubItems = [];
 
                 if (user.isAllowed("clear_cache")) {
 
                     if (perspectiveCfg.inToolbar("settings.cache.clearAll")) {
                         cacheSubItems.push({
                             text: t("all_caches") + ' (Symfony + Data)',
                             iconCls: "devqon_nav_icon_clear_cache",
                             itemId: 'devqon_menu_settings_cache_all_caches',
                             handler: this.clearCache.bind(this, {'env[]': devqon.settings['cached_environments']})
                         });
                     }
 
                     if (perspectiveCfg.inToolbar("settings.cache.clearData")) {
                         cacheSubItems.push({
                             text: t("data_cache"),
                             iconCls: "devqon_nav_icon_clear_cache",
                             itemId: 'devqon_menu_settings_cache_data_cache',
                             handler: this.clearCache.bind(this, {'only_devqon_cache': true})
                         });
                     }
 
                     if (perspectiveCfg.inToolbar("settings.cache.clearSymfony")) {
 
                         devqon.settings['cached_environments'].forEach(function(environment) {
                             cacheSubItems.push({
                                 text: 'Symfony ' + t('environment') + ": " + environment  + ' (' + t('deprecated') + ')',
                                 iconCls: "devqon_nav_icon_clear_cache",
                                 itemId: 'devqon_menu_settings_cache_symfony_' + environment,
                                 handler: this.clearCache.bind(this, {
                                     'only_symfony_cache': true,
                                     'env[]': environment
                                 })
                             });
                         }.bind(this));
 
                         cacheSubItems.push({
                             text: 'Symfony ' + t('environment') + ": " + t('all')  + ' (' + t('deprecated') + ')',
                             iconCls: "devqon_nav_icon_clear_cache",
                             itemId: 'devqon_menu_settings_cache_symfony',
                             handler: this.clearCache.bind(this, {'only_symfony_cache': true, 'env[]': devqon.settings['cached_environments']})
                         });
                     }
 
                     cacheItems.push({
                         text: t("clear_cache"),
                         iconCls: "devqon_nav_icon_clear_cache",
                         itemId: 'devqon_menu_settings_cache_clear_cache',
                         hideOnClick: false,
                         menu: {
                             cls: "devqon_navigation_flyout",
                             shadow: false,
                             items: cacheSubItems
                         }
                     });
                 }
 
                 if (perspectiveCfg.inToolbar("settings.cache.clearOutput")) {
                     if (user.isAllowed("clear_fullpage_cache")) {
                         cacheItems.push({
                             text: t("clear_full_page_cache"),
                             iconCls: "devqon_nav_icon_clear_cache",
                             itemId: 'devqon_menu_settings_cache_clear_full_page_cache',
                             handler: this.clearOutputCache
                         });
                     }
                 }
 
                 if (perspectiveCfg.inToolbar("settings.cache.clearTemp")) {
                     if (user.isAllowed("clear_temp_files")) {
                         cacheItems.push({
                             text: t("clear_temporary_files"),
                             iconCls: "devqon_nav_icon_clear_cache",
                             itemId: 'devqon_menu_settings_cache_clear_temporary_files',
                             handler: this.clearTemporaryFiles
                         });
                     }
                 }
 
                 if (perspectiveCfg.inToolbar("settings.cache.generatePreviews")) {
                     if (devqon.settings.document_generatepreviews && (devqon.settings.chromium || devqon.settings.gotenberg)) {
                         cacheItems.push({
                             text: t("generate_page_previews"),
                             iconCls: "devqon_nav_icon_page_previews",
                             itemId: 'devqon_menu_settings_cache_generate_page_previews',
                             handler: this.generatePagePreviews
                         });
                     }
                 }
 
 
                 if (cacheItems.length > 0) {
                     var cacheMenu = {
                         text: t("cache"),
                         iconCls: "devqon_nav_icon_clear_cache",
                         itemId: 'devqon_menu_settings_cache',
                         hideOnClick: false,
                         menu: {
                             cls: "devqon_navigation_flyout",
                             shadow: false,
                             items: cacheItems
                         }
                     };
 
                     settingsItems.push(cacheMenu);
                 }
             }
 
             // admin translations only for admins
             if (user.isAllowed('admin_translations')) {
                 if (perspectiveCfg.inToolbar("settings.adminTranslations")) {
                     settingsItems.push({
                         text: t("admin_translations"),
                         iconCls: "devqon_nav_icon_translations",
                         itemId: 'devqon_menu_settings_admin_translations',
                         handler: this.editTranslations.bind(this, 'admin')
                     });
                 }
             }
 
             // tags for elements
             if (user.isAllowed("tags_configuration") && perspectiveCfg.inToolbar("settings.tagConfiguration")) {
                 settingsItems.push({
                     text: t("element_tag_configuration"),
                     iconCls: "devqon_nav_icon_element_tags",
                     itemId: 'devqon_menu_settings_element_tag_configuration',
                     handler: this.showTagConfiguration
                 });
             }
 
             if (user.admin) {
                 settingsItems.push({
                     iconCls: "devqon_nav_icon_icons",
                     itemId: 'devqon_menu_settings_icon_library',
                     text: t('icon_library'),
                     handler: this.showIconLibrary.bind(this)
                 });
             }
 
             // help menu
            menu.settings = {
                label: t('settings'),
                iconCls: 'devqon_main_nav_icon_settings',
                items: settingsItems,
                shadow: false,
                cls: "devqon_navigation_flyout"
            };
         }

         // profile
         let profileItems = [
            {
                text: t("my_profile"),
                iconCls: 'devqon_icon_profile',
                handler: () => {
                    devqon.helpers.openProfile();
                }
            },

            {
                text: t('logout'),
                iconCls: 'devqon_material_icon_logout',
                handler: () => {
                    document.getElementById('devqon_logout_form').submit();
                }
            }
         ]

         // notifications
         if (user.isAllowed("notifications")) {
             var notificationItems = [{
                 text: t("notifications"),
                 iconCls: "devqon_nav_icon_notifications",
                 itemId: 'devqon_menu_notifications_notifications',
                 handler: this.showNotificationTab.bind(this)
             }];
 
             if(user.isAllowed('notifications_send')) {
                 notificationItems.push({
                     text: t("notifications_send"),
                     iconCls: "devqon_nav_icon_notifications_sent",
                     itemId: 'devqon_menu_notifications_notifications_send',
                     id: "notifications_new",
                     handler: this.showNotificationModal.bind(this)
                 });
             }
 
             notificationItems.push('-');
 
             // check for devmode
             if (devqon.settings.devmode) {
                 notificationItems.push({
                     text: t("DEV MODE"),
                     iconCls: "devqon_nav_icon_dev_mode",
                     itemId: 'devqon_menu_notifications_dev_mode',
                 });
                 devqon.notification.helper.incrementCount();
             }
 
             // check for debug
             if (devqon.settings.debug) {
                 notificationItems.push({
                     text: t("debug_mode_on"),
                     iconCls: "devqon_nav_icon_debug_mode",
                     itemId: 'devqon_menu_notifications_debug_mode',
                 });
                 devqon.notification.helper.incrementCount();
             }
 
             // check for maintenance
             if (!devqon.settings.maintenance_active) {
                 notificationItems.push({
                     text: t("maintenance_not_active"),
                     iconCls: "devqon_nav_icon_maintenance",
                     itemId: 'devqon_menu_notifications_maintenance',
                     handler: function () {
                         window.open('https://github.com/devqonmdm/devqonmdm/blob/main/packages/core/doc/01_Getting_Started/00_Installation/01_Webserver_Installation.md');
                     }
                 });

                 devqon.notification.helper.incrementCount();
             }
 
             //check for mail settings
             if (!devqon.settings.mail) {
                 notificationItems.push({
                     text: t("mail_settings_incomplete"),
                     iconCls: "devqon_nav_icon_email",
                     itemId: 'devqon_menu_notifications_email',
                     handler: function () {
                         window.open('https://github.com/devqonmdm/devqonmdm/blob/main/packages/core/doc/19_Development_Tools_and_Details/25_Email_Framework/README.md');
                     }
                 });

                 devqon.notification.helper.incrementCount();
             }

             profileItems = [
                ...notificationItems,
                '-',
                ...profileItems,
             ]
         }

         menu.notification = {
            items: profileItems,
            shadow: false,
            cls: "devqon_navigation_flyout",
            exclude: true,
        };

         // Additional menu items can be added via this event
         const preMenuBuild = new CustomEvent(devqon.events.preMenuBuild, {
             detail: {
                 menu: menu,
             }
         });

         document.dispatchEvent(preMenuBuild);

         // building the html markup for the main navigation
         devqon.helpers.buildMainNavigationMarkup(menu);

         if(Object.keys(menu).length !== 0) {
             Object.keys(menu).filter(key => {
                 return (menu[key].items && menu[key].items.length > 0) || menu[key]['noSubmenus'];
             }).forEach(key => {
                 // Building all submenus
                 // menu[key].items can be empty
                 // menu items can be added via event after the inital setup
                 // if items are empty do not build submenus or main menu item
                 if(!menu[key]['noSubmenus']) {
                     devqon.helpers.buildMenu(menu[key].items);
                 }

                 let menuItem = {
                     shadow: menu[key].shadow,
                     cls: "devqon_navigation_flyout",
                 }

                 if(menu[key].listeners) {
                     menuItem.listeners = menu[key].listeners
                 }

                 if(menu[key].items) {
                     menuItem.items = menu[key].items;

                     if(!menu[key]['exclude'] && !menu[key]['noSubmenus']) {
                         menuItem.listeners =
                             {
                                 ...menuItem.listeners, ...{
                                     "show": function (e) {
                                         Ext.get('devqon_menu_' + key).addCls('active');
                                     },
                                     "hide": function (e) {
                                         Ext.get('devqon_menu_' + key).removeCls('active');
                                     }
                                 }
                             }
                     }
                 }

                 // Adding single main menu item
                 let menuKey = key + 'Menu';
                 this[menuKey] = Ext.create('devqon.menu.menu', menuItem);

                 // if the main menu has its own handler use it
                 if(menu[key]['handler']) {
                     Ext.get("devqon_menu_" + key).on("mousedown", menu[key]['handler']);
                 }

                 // only add the default show sub menu if there are items
                 if(menu[key]['items'] && !menu[key]['exclude'] && !menu[key]['handler']) {
                     // make sure the elements are clickable
                     Ext.get("devqon_menu_" + key).on("mousedown", this.showSubMenu.bind(this[menuKey]));
                 }
             });
         }

         if (devqon.settings.notifications_enabled && this.notificationMenu) {
             Ext.get('devqon_notification').show();
             Ext.get("devqon_notification").on("mousedown", this.showSubMenu.bind(this.notificationMenu));
             devqon.notification.helper.updateFromServer();
         }
 
         Ext.each(Ext.query(".devqon_menu_item"), function (el) {
             el = Ext.get(el);
 
             if (el) {
                 var menuVariable = el.id.replace(/devqon_menu_/, "") + "Menu";
                 if (el.hasCls("devqon_menu_needs_children")) {
                     if (!this[menuVariable]) {
                         el.setStyle("display", "none");
                     }
                 }
 
                 el.on("mouseenter", function () {
                     if (Ext.menu.MenuMgr.hideAll()) {
                         var offsets = el.getOffsetsTo(Ext.getBody());
                         offsets[0] = 60;
                         var menu = this[menuVariable];
                         if (menu) {
                             menu.showAt(offsets);
                         }
                     }
                 }.bind(this));
             } else {
                 console.error("no devqon_menu_item");
             }
         }.bind(this));

         // Full menu can be checked here
         const postMenuBuild = new CustomEvent(devqon.events.postMenuBuild, {
             detail: {
                 menu: menu,
             }
         });

         document.dispatchEvent(postMenuBuild);
 
         return;
     },
 
     showSubMenu: function (e) {
         if(this.hidden) {
             e.stopEvent();
             var el = Ext.get(e.currentTarget);
             var offsets = el.getOffsetsTo(Ext.getBody());
             offsets[0] = 60;
             this.showAt(offsets);
         } else {
             this.hide();
         }
     },
 
     closeAllTabs: function () {
         devqon.helpers.closeAllTabs();
     },
 
     editDocumentTypes: function () {
 
         try {
             devqon.globalmanager.get("document_types").activate();
         }
         catch (e) {
             devqon.globalmanager.add("document_types", new devqon.settings.document.doctypes());
         }
     },
 
     editProperties: function () {
 
         try {
             devqon.globalmanager.get("predefined_properties").activate();
         }
         catch (e) {
             devqon.globalmanager.add("predefined_properties", new devqon.settings.properties.predefined());
         }
     },
 
 
     editPredefinedMetadata: function () {
 
         try {
             devqon.globalmanager.get("predefined_metadata").activate();
         }
         catch (e) {
             devqon.globalmanager.add("predefined_metadata", new devqon.settings.metadata.predefined());
         }
     },
 
     recyclebin: function () {
         try {
             devqon.globalmanager.get("recyclebin").activate();
         }
         catch (e) {
             devqon.globalmanager.add("recyclebin", new devqon.settings.recyclebin());
         }
     },
 
     editUsers: function () {
         devqon.helpers.showUser();
     },
 
     editRoles: function () {
 
         try {
             devqon.globalmanager.get("roles").activate();
         }
         catch (e) {
             devqon.globalmanager.add("roles", new devqon.settings.user.role.panel());
         }
     },
 
     editThumbnails: function () {
         try {
             devqon.globalmanager.get("thumbnails").activate();
         }
         catch (e) {
             devqon.globalmanager.add("thumbnails", new devqon.settings.thumbnail.panel());
         }
     },
 
     editVideoThumbnails: function () {
         try {
             devqon.globalmanager.get("videothumbnails").activate();
         }
         catch (e) {
             devqon.globalmanager.add("videothumbnails", new devqon.settings.videothumbnail.panel());
         }
     },
 
     editTranslations: function (domain) {
         const preEditTranslations = new CustomEvent(devqon.events.preEditTranslations, {
             detail: {
                 translation: this,
                 domain: domain ?? "website"
             },
             cancelable: true
         });
 
         const isAllowed = document.dispatchEvent(preEditTranslations);
         if (!isAllowed){
             return;
         }
 
         try {
             devqon.globalmanager.get("translationdomainmanager").activate();
         }
         catch (e) {
             devqon.globalmanager.add("translationdomainmanager", new devqon.settings.translation.domain(domain));
         }
     },
 
     openPerspective: function(name) {
         location.href = Routing.generate('devqon_admin_index', {perspective: name});
     },
 
     generatePagePreviews: function ()  {
         Ext.Ajax.request({
             url: Routing.generate('devqon_admin_document_page_generatepreviews'),
             success: function (res) {
                 var data = Ext.decode(res.responseText);
                 if(data && data.success) {
                     devqon.helpers.showNotification(t("success"), t("success_generating_previews"), "success");
                 }
             },
             failure: function (message) {
                 devqon.helpers.showNotification(t("error"), t("error_generating_previews"), "error", t(message));
             }
         });
     },
 
     sendTestEmail: function () {
         devqon.helpers.sendTestEmail(devqon.settings.mailDefaultAddress);
     },

     notes: function () {
         try {
             devqon.globalmanager.get("notes").activate();
         }
         catch (e) {
             devqon.globalmanager.add("notes", new devqon.element.notes());
         }
     },

     systemSettings: function () {
 
         try {
             devqon.globalmanager.get("settings_system").activate();
         }
         catch (e) {
             devqon.globalmanager.add("settings_system", new devqon.settings.system());
         }
     },

     systemAppearanceSettings: function () {
         try {
             devqon.globalmanager.get("settings_system_appearance").activate();
         }
         catch (e) {
             devqon.globalmanager.add("settings_system_appearance", new devqon.settings.appearance());
         }
     },
 
     websiteSettings: function () {
 
         try {
             devqon.globalmanager.get("settings_website").activate();
         }
         catch (e) {
             devqon.globalmanager.add("settings_website", new devqon.settings.website());
         }
     },
     editClassificationStoreConfig: function () {
         try {
             devqon.globalmanager.get("classificationstore_config").activate();
         }
         catch (e) {
             devqon.globalmanager.add("classificationstore_config", new devqon.object.classificationstore.storeTree());
         }
     },
 
     editClasses: function () {
         try {
             devqon.globalmanager.get("classes").activate();
         }
         catch (e) {
             devqon.globalmanager.add("classes", new devqon.object.klass());
         }
     },
 
     editFieldcollections: function () {
         try {
             devqon.globalmanager.get("fieldcollections").activate();
         }
         catch (e) {
             devqon.globalmanager.add("fieldcollections", new devqon.object.fieldcollection());
         }
     },
 
     editObjectBricks: function () {
         try {
             devqon.globalmanager.get("objectbricks").activate();
         }
         catch (e) {
             devqon.globalmanager.add("objectbricks", new devqon.object.objectbrick());
         }
     },

    editSelectOptions: function () {
        try {
            devqon.globalmanager.get('selectoptions').activate();
        } catch (e) {
            devqon.globalmanager.add('selectoptions', new devqon.object.selectoptions());
        }
    },

     clearCache: function (params) {
         Ext.Msg.confirm(t('warning'), t('system_performance_stability_warning'), function(btn){
             if (btn == 'yes'){
                 Ext.Ajax.request({
                     url: Routing.generate('devqon_admin_settings_clearcache'),
                     method: "DELETE",
                     params: params
                 });
             }
         });
     },
 
     clearOutputCache: function () {
         Ext.Ajax.request({
             url: Routing.generate('devqon_admin_settings_clearoutputcache'),
             method: 'DELETE'
         });
     },
 
     clearTemporaryFiles: function () {
         Ext.Msg.confirm(t('warning'), t('system_performance_stability_warning'), function(btn){
             if (btn == 'yes'){
                 Ext.Ajax.request({
                     url: Routing.generate('devqon_admin_settings_cleartemporaryfiles'),
                     method: "DELETE"
                 });
             }
         });
     },

     showMaintenance: function () {
         new devqon.settings.maintenance();
     },

    showSystemRequirementsCheck: function () {
        devqon.helpers.openGenericIframeWindow("systemrequirementscheck", Routing.generate('devqon_admin_install_check'), "devqon_icon_systemrequirements", "System-Requirements Check");
    },

     showElementHistory: function() {
         try {
             devqon.globalmanager.get("element_history").activate();
         }
         catch (e) {
             devqon.globalmanager.add("element_history", new devqon.element.history());
         }
     },
 
     sentEmailsLog: function () {
         try {
             devqon.globalmanager.get("sent_emails").activate();
         }
         catch (e) {
             devqon.globalmanager.add("sent_emails", new devqon.settings.email.log());
         }
     },
 
     emailBlocklist: function () {
         try {
             devqon.globalmanager.get("email_blocklist").activate();
         }
         catch (e) {
             devqon.globalmanager.add("email_blocklist", new devqon.settings.email.blocklist());
         }
     },
 
     showTagConfiguration: function() {
         try {
             devqon.globalmanager.get("element_tag_configuration").activate();
         }
         catch (e) {
             devqon.globalmanager.add("element_tag_configuration", new devqon.element.tag.configuration());
         }
     },
 
 
     bulkImport: function() {
 
         Ext.Msg.confirm(t('warning'), t('warning_bulk_import'), function(btn){
             if (btn == 'yes'){
                 this.doBulkImport();
             }
         }.bind(this));
     },
 
 
     doBulkImport: function() {
         var importer = new devqon.object.bulkimport;
         importer.upload();
     },
 
     bulkExport: function() {
         var exporter = new devqon.object.bulkexport();
         exporter.export();
     },
 
     showNotificationTab: function () {
         try {
             devqon.globalmanager.get("notifications").activate();
         }
         catch (e) {
             devqon.globalmanager.add("notifications", new devqon.notification.panel());
         }
     },
 
     showNotificationModal: function () {
         if (devqon.globalmanager.get("new_notifications")) {
             devqon.globalmanager.get("new_notifications").getWindow().destroy();
         }
 
         devqon.globalmanager.add("new_notifications", new devqon.notification.modal());
     },

    showIconLibrary: function () {
        try {
            devqon.globalmanager.get("iconlibrary").activate();
        }
        catch (e) {
            devqon.globalmanager.add("iconlibrary", new devqon.iconlibrary.panel());
            devqon.globalmanager.get("iconlibrary").activate();
        }
    }
 });
 

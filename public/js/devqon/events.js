/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 * @license    GPLv3
 */

 devqon.registerNS("devqon.events.x");

 /**
  * is called when the corresponding plugin is uninstalled via DevQon backend UI
  */
 devqon.events.uninstall = "devqon.uninstall";
 
 /**
  * DevQon backend UI is loaded
  * viewport is passed as parameter
  */
 devqon.events.devqonReady = "devqon.ready";

 /**
  * before asset is opened
  * asset and type are passed as parameters
  */
 devqon.events.preOpenAsset = "devqon.asset.preOpen";
 
 /**
  * after asset is opened
  * asset and type are passed as parameters
  */
 devqon.events.postOpenAsset = "devqon.asset.postOpen";
 
 /**
  * before asset is saved
  * asset id and task is passed as parameter
  */
 devqon.events.preSaveAsset = "devqon.asset.preSave";
 
 /**
  * after asset is saved
  * asset id is passed as parameter
  */
 devqon.events.postSaveAsset = "devqon.asset.postSave";
 
 /**
  * before asset is deleted
  * asset id is passed as parameter
  */
 devqon.events.preDeleteAsset = "devqon.asset.preDelete";
 
 /**
  * after asset is deleted
  * asset id is passed as parameter
  */
 devqon.events.postDeleteAsset = "devqon.asset.postDelete";
 
 /**
  * before document is opened
  * document and type are passed as parameters
  */
 devqon.events.preOpenDocument = "devqon.document.preOpen";
 
 /**
  * after document is opened
  * document and type are passed as parameters
  */
 devqon.events.postOpenDocument = "devqon.document.postOpen";
 
 /**
  * before document is saved
  * document, type, task and onlySaveVersion are passed as parameters
  */
 devqon.events.preSaveDocument = "devqon.document.preSave";
 
 /**
  * after document is saved
  * document, type, task and onlySaveVersion are passed as parameters
  */
 devqon.events.postSaveDocument = "devqon.document.postSave";
 
 /**
  * before document is deleted
  * document id is passed as parameter
  */
 devqon.events.preDeleteDocument = "devqon.document.preDelete";
 
 /**
  * after document is deleted
  * document id is passed as parameter
  */
 devqon.events.postDeleteDocument = "devqon.document.postDelete";
 
 /**
  * after the document is successfully created in the tree
  * document id is passed as parameter
  */
 devqon.events.postAddDocumentTree = "devqon.documentTree.postAdd";
 
 /**
  * before object is opened
  * object and type are passed as parameters
  */
 devqon.events.preOpenObject = "devqon.object.preOpen";
 
 /**
  * after object is opened
  * object and type are passed as parameters
  */
 devqon.events.postOpenObject = "devqon.object.postOpen";
 
 /**
  * before object is saved
  * object and type are passed as parameters
  */
 devqon.events.preSaveObject = "devqon.object.preSave";
 
 /**
  * after object is saved
  * object is passed as parameter
  */
 devqon.events.postSaveObject = "devqon.object.postSave";
 
 /**
  * before object is deleted
  * object id is passed as parameter
  */
 devqon.events.preDeleteObject = "devqon.object.preDelete";
 
 /**
  * after object is deleted
  * object id is passed as parameter
  */
 devqon.events.postDeleteObject = "devqon.object.postDelete";
 
 /**
  * after the object is successfully created in the tree
  * object id is passed as parameter
  */
 devqon.events.postAddObjectTree = "devqon.objectTree.postAdd";
 
 /**
  * called before navigation menu is created
  */
 devqon.events.preCreateMenuOption = "devqon.menuOption.preCreate";
 
 /**
  * @internal
  *
  * fired when asset metadata editor tab is created
  * editor and eventParams are passed as parameter
  */
 devqon.events.preCreateAssetMetadataEditor = "devqon.assetMetadataEditor.preCreate";
 
 /**
  * before opening the grid config dialog
  * url returning the metadata definitions is passed as parameter
  */
 devqon.events.prepareAssetMetadataGridConfigurator = "devqon.gridConfigurator.assetMetadata.prepare";
 
 /**
  * before context menu is opened
  * menu, tree and asset are passed as parameters
  */
 devqon.events.prepareAssetTreeContextMenu = "devqon.assetTreeContextMenu.prepare";
 
 /**
  * before context menu is opened
  * menu, tree and object are passed as parameters
  */
 devqon.events.prepareObjectTreeContextMenu = "devqon.objectTreeContextMenu.prepare";
 
 /**
  * before context menu is opened
  * menu, tree and document are passed as parameters
  */
 devqon.events.prepareDocumentTreeContextMenu = "devqon.documentTreeContextMenu.prepare";
 
 /**
  * before context menu is opened
  * allowedTypes array and source is passed as parameters
  */
 devqon.events.prepareClassLayoutContextMenu = "devqon.classLayoutContextMenu.prepare";
 
 /**
  * before context menu is opened on object folder
  * menu, grid and selectedRows are passed as parameters
  */
 devqon.events.prepareOnRowContextmenu = "devqon.onRowContextMenu.prepare";
 
 /**
  * before the data object is opened, after a tree node has been clicked
  * node item is passed as parameter
  */
 devqon.events.prepareOnObjectTreeNodeClick = "devqon.objectTreeNode.onClick";

/**
 * extends the affected nodes array on devqon.elementservice.getAffectedNodes()
 */
devqon.events.prepareAffectedNodes = "devqon.treeNode.prepareAffectedNodes";

/**
  * before the data object grid folder configuration is loaded from the server.
  * request configuration is passed as parameter
  */
 devqon.events.preGetObjectFolder = "devqon.objectFolder.preGet";
 
 /**
  * before the data object grid items are loaded from the server
  * request configuration are passed as parameter
  */
 devqon.events.preCreateObjectGrid = "devqon.objectGrid.preCreate";
 
 /**
  * fired when a report has been opened
  * report grid panel gets passed as parameters
  */
 devqon.events.postOpenReport = "devqon.report.postOpen";
 
 /**
  *  before translations is edited
  *  translation and domain are passed as parameters
  */
 devqon.events.preEditTranslations = "devqon.translations.preEdit";
 
 /**
  * before document types grid loaded
  * grid and object are passed as parameters
  */
 devqon.events.prepareDocumentTypesGrid = "devqon.documentTypesGrid.prepare";

/**
 * before key bindings are registered
 * enable registering outside of core
 */
 devqon.events.preRegisterKeyBindings = "devqon.keyBindings.preRegister";

/**
 * before building menu
 * for adding menu entries with priorities to be sorted
 */
 devqon.events.preMenuBuild = "devqon.menu.preBuild";

/**
 * post building menu
 * for having full menu
 */
devqon.events.postMenuBuild = "devqon.menu.postBuild";

/**
 *  event for manipulating the wysiwyg config
 *  use it to change the final config that is passed
 *  the config and the editor context are passed as parameters
 */
devqon.events.createWysiwygConfig = "devqon.wysiwyg.createConfig";

/**
 *  start event for the editor to create the config
 *  config and context are passed as parameters
 */
devqon.events.initializeWysiwyg = "devqon.wysiwyg.initialize";

/**
 *  event for binding the editor to a field
 *  change event is registered here
 *  textarea and context are passed as parameters
 */
devqon.events.createWysiwyg = "devqon.wysiwyg.create";

/**
 *  change event needs to be fired by the editor implementation
 *  e, data and context are passed as parameters
 */
devqon.events.changeWysiwyg = "devqon.wysiwyg.change";

/**
 *  fired when an element is dropped
 *  create a link for documents, objects and assets
 *  target, dd, e, data and context are passed as parameters
 */
devqon.events.onDropWysiwyg = "devqon.wysiwyg.onDrop";

/**
 *  before the field of the editor is destroyed
 *  editor is destroyed here
 *  context is passed as parameters
 */
devqon.events.beforeDestroyWysiwyg = "devqon.wysiwyg.beforeDestroy";

/**
 * after settings tab of page is opened
 * layout and document are passed as parameter
 */
devqon.events.prepareDocumentPageSettingsLayout = "devqon.documentPageSettingsLayout.prepare";

/**
 * fired when global language is changed
 * layout and document are passed as parameter
 */
devqon.events.globalLanguageChanged = "devqon.globalLanguage.changed";

/**
 * fired when object key is edited
 * object and key are passed as parameter
 */
devqon.events.postEditObjectKey = "devqon.objectKey.postEdit";

/**
 * fired when asset key is edited
 * asset and key are passed as parameter
 */
devqon.events.postEditAssetKey = "devqon.assetKey.postEdit";

/**
 * fired when document key is edited
 * document and key are passed as parameter
 */
devqon.events.postEditDocumentKey = "devqon.documentKey.postEdit";

/**
 * fired after basic perspective element trees were  built
 *  array of custom perspective element trees  are passed as parameter
 */
devqon.events.postBuildPerspectiveElementTree = "devqon.elementTree.perspective.postBuild";

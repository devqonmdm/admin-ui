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
 *
 * some global helper functions
 */
devqon.registerNS("devqon.helpers.quantityValue.x");

devqon.helpers.quantityValue.storeLoaded = false;
devqon.helpers.quantityValue.store = null;

devqon.helpers.quantityValue.initUnitStore = function(callback, filters, data) {
    if (data && data.unit && devqon.helpers.quantityValue.storeLoaded) {
        let rec = devqon.helpers.quantityValue.store.getById(data.unit);
        if (rec == null) {
            devqon.helpers.quantityValue.storeLoaded = false;
            devqon.helpers.quantityValue.store = null;
        }
    }


    if (!devqon.helpers.quantityValue.storeLoaded) {
        var newListener = function () {
            devqon.helpers.quantityValue.storeLoaded = true;
            devqon.helpers.quantityValue.storeLoading = false;
            devqon.helpers.quantityValue.getData(callback, filters);
        }.bind(this);

        if (!devqon.helpers.quantityValue.store) {
            devqon.helpers.quantityValue.store = new Ext.data.JsonStore({
                autoLoad: true,
                proxy: {
                    type: 'ajax',
                    url: Routing.generate('devqon_admin_dataobject_quantityvalue_unitlist'),
                    reader: {
                        type: 'json',
                        rootProperty: 'data'
                    },
                    writer: {
                        type: 'json'
                    }
                },
                fields: ['id', 'abbreviation'],
                listeners: {
                    load: newListener
                }
            });
        } else {
            devqon.helpers.quantityValue.store.addListener("load", newListener);
        }

    } else {
        devqon.helpers.quantityValue.getData(callback, filters);
    }

}

devqon.helpers.quantityValue.getData = function(callback, filterArray) {
    if(callback) {
        devqon.helpers.quantityValue.store.clearFilter();
        //var filterArray = filters.split(',');

        var data = [];
        if (filterArray) {
            for (var i = 0; i < filterArray.length; i++) {
                var rec = devqon.helpers.quantityValue.store.getById(filterArray[i]);
                if (rec) {
                    data.push(rec.data);
                }
            }
        }
        callback({data: data});
    }
}

devqon.helpers.quantityValue.classDefinitionStore = null;
devqon.helpers.quantityValue.getClassDefinitionStore = function() {
    if(!devqon.helpers.quantityValue.classDefinitionStore) {
        devqon.helpers.quantityValue.classDefinitionStore = new Ext.data.JsonStore({
            //autoDestroy: true,
            autoLoad: true,
            proxy: {
                type: 'ajax',
                url: Routing.generate('devqon_admin_dataobject_quantityvalue_unitlist'),
                reader: {
                    type: 'json',
                    rootProperty: 'data'
                }
            },
            fields: ['id', 'abbreviation']
        });
    }
    return devqon.helpers.quantityValue.classDefinitionStore;
}

devqon.registerNS('devqon.element.applicationLoggerPanelFacade');

devqon.element.applicationLoggerPanelFacade = new Class.create({
    name: 'applicationLoggerPanelImplementationFactory',
    className: null,

    initialize: function () {
        if(!devqon.globalmanager.get(this.name)) {
            devqon.globalmanager.add(this.name, this);
        }
    },

    getRegistry: function () {
        return devqon.globalmanager.get(this.name);
    },

    getImplementation: function () {
        return this.getRegistry().className
    },

    hasImplementation: function () {
        return this.getImplementation() !== null;
    },

    registerImplementation: function (className) {
        this.getRegistry().className = className;
    },

    getNewLoggerInstance: function (config) {
        if(this.hasImplementation()){
            //call implementation
            try {
                appLoggerClass = stringToFunction(this.className);
                return new appLoggerClass(config);
            }
            catch (e) {
                console.log(e);
            }
        }
    }
});

const applicationLoggerPanelFacade = new devqon.element.applicationLoggerPanelFacade();
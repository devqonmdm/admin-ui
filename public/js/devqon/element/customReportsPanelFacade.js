devqon.registerNS('devqon.element.customReportsPanelFacade');

devqon.element.customReportsPanelFacade = new Class.create({
    name: 'customReportsPanelImplementationFactory',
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

    getNewReportInstance: function (type = null) {
        if(this.hasImplementation()){
            //call implementation
            try {
                reportClass = stringToFunction(this.className);
                return new reportClass(type);
            }
            catch (e) {
                console.log(e);
            }
        }
    }
});

const customReportsPanelFacade = new devqon.element.customReportsPanelFacade();
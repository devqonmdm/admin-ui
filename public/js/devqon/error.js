devqon.registerNS("devqon.error.ValidationException");

/**
 * @private
 */
devqon.error.ValidationException = function (message) {
    this.message = message;
    if ("captureStackTrace" in Error) { // V8's native method, fallback otherwise
        Error.captureStackTrace(this, devqon.error.ValidationException);
    } else {
        this.stack = (new Error()).stack;
    }
}

devqon.error.ValidationException.prototype = Object.create(Error.prototype);
devqon.error.ValidationException.prototype.name = "ValidationException";
devqon.error.ValidationException.prototype.constructor = devqon.error.ValidationException;

/**
 * @private
 */
devqon.error.ActionCancelledException = function (message) {
    this.message = message;
    if ("captureStackTrace" in Error) { // V8's native method, fallback otherwise
        Error.captureStackTrace(this, devqon.error.ActionCancelledException);
    } else {
        this.stack = (new Error()).stack;
    }
}
devqon.error.ActionCancelledException.prototype = Object.create(Error.prototype);
devqon.error.ActionCancelledException.prototype.name = "ActionCancelledException";
devqon.error.ActionCancelledException.prototype.constructor = devqon.error.ActionCancelledException;

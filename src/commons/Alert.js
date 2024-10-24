import EventBus from "../commons/EventBus";
class Alert {

    success(message, showClose) {
        var close = false;
        if (showClose) {
            close = showClose;
        }
        var alert = {
            message: message,
            type: "success",
            showClose: close,
            dismiss: 4000,
            top: false,
            bottom: false,
            left: false,
            right: false
        };
        EventBus.emit("alert", alert);
    }

    info(message, showClose) {
        var close = false;
        if (showClose) {
            close = showClose;
        }
        var alert = {
            message: message,
            type: "info",
            showClose: close,
            dismiss: 4000,
            top: true,
            bottom: false,
            left: false,
            right: true
        };
        EventBus.emit("alert", alert);
    }
    warning(message, showClose) {
        var close = false;
        if (showClose) {
            close = showClose;
        }
        var alert = {
            message: message,
            type: "warning",
            showClose: close,
            dismiss: 8000,
            top: false,
            bottom: true,
            left: false,
            right: true
        };
        EventBus.emit("alert", alert);
    }

    error(message, showClose) {
        var close = false;
        if (showClose) {
            close = showClose;
        }
        var alert = {
            message: message,
            type: "error",
            showClose: close,
            dismiss: 80000,
            top: false,
            bottom: true,
            left: false,
            right: true
        };
        EventBus.emit("alert", alert);
    }

}

export default new Alert();
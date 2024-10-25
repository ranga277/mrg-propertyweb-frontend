import CALLERS from "./callers.js";

const Methods = Object.freeze({
    POST: "POST",
    GET: "GET",
    DELETE: "DELETE",
    PUT: "PUT",
});

class APIService {
    login(options, callback, errorCallback) {
        options.url = `/users/login`;
        options.method = Methods.POST;
        CALLERS.callerWithoutToken(options, callback, errorCallback);
    }
    
}

export default new APIService();

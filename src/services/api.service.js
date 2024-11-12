import CALLERS from "./callers.js";

const Methods = Object.freeze({
    POST: "POST",
    GET: "GET",
    DELETE: "DELETE",
    PUT: "PUT",
});

class APIService {
    login(options, callback, errorCallback) {
        options.url = `/accounts/login`;
        options.method = Methods.POST;
        CALLERS.callerWithoutToken(options, callback, errorCallback);
    }

    // Sellers
    getSellersCount(options, callback, errorCallback) {
        options.url = `/sellers/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getSellersList(options, callback, errorCallback) {
        options.url = `/sellers/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getSeller(options, callback, errorCallback) {
        options.url = `/sellers/${options.sellerId}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createSeller(options, callback, errorCallback) {
        options.url = `/sellers/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateSeller(options, callback, errorCallback) {
        options.url = `/sellers/${options.sellerId}`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }


    // Buyers

    getBuyersCount(options, callback, errorCallback) {
        options.url = `/buyers/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBuyersList(options, callback, errorCallback) {
        options.url = `/buyers/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBuyer(options, callback, errorCallback) {
        options.url = `/buyers/${options.buyerId}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createBuyer(options, callback, errorCallback) {
        options.url = `/buyers/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateBuyer(options, callback, errorCallback) {
        options.url = `/buyers/${options.buyerId}`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    // Agents

    getAgentsCount(options, callback, errorCallback) {
        options.url = `/agents/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getAgentsList(options, callback, errorCallback) {
        options.url = `/agents/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getAgent(options, callback, errorCallback) {
        options.url = `/agents/${options.agentId}`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createAgent(options, callback, errorCallback) {
        options.url = `/agents/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateAgent(options, callback, errorCallback) {
        options.url = `/agents/${options.agentId}`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    createApartmentProject(options, callback, errorCallback) {
        options.url = `/apartment_projects/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createApartment(options, callback, errorCallback) {
        options.url = `/apartment_units/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    
    getApartmentProject(options, callback, errorCallback) {
        options.url = `/apartment_projects/${options.projectId}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateApartmentProject(options, callback, errorCallback) {
        options.url = `/apartment_projects/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getApartment(options, callback, errorCallback) {
        options.url = `/apartment_units/${options.apartmentId}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateApartment(options, callback, errorCallback) {
        options.url = `/apartment_units/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    
}

export default new APIService();

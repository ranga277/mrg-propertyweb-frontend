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
    getMyNumberList(options, callback, errorCallback) {
        options.url = `/number_list/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getMyNumberListCount(options, callback, errorCallback) {
        options.url = `/number_list/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getMyNumberListData(options, callback, errorCallback) {
        options.url = `/number_list/${options.numberListId}/number/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Campaign API
    createCampaign(options, callback, errorCallback) {
        options.url = `/campaign/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCampaign(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateCampaign(options, callback, errorCallback) {
        options.url = `/campaign/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Number Masks API
    getNumberMasks(options, callback, errorCallback) {
        options.url = `/number_mask/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Ad Group API
    createAdGroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateCampaignAdGroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Overview API
    getOverview(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/overview`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createTargetGroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/${options.adGroupId}/target_group/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getTargetGroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/${options.adGroupId}/target_group/`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateTargetGroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/${options.adGroupId}/target_group/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCampaignViewList(options, callback, errorCallback) {
        options.url = `/campaign/view_list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCampaignViewListCount(options, callback, errorCallback) {
        options.url = `/campaign/view_count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    addNewNumberList(options, callback, errorCallback) {
        options.url = `/number_list/`;
        options.method = Methods.POST;
        CALLERS.callerWithFormData(options, callback, errorCallback);
    }
    uploadNewNumberList(options, callback, errorCallback) {
        options.url = `/number_list/` + options.data.id;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getTemplateList(options, callback, errorCallback) {
        options.url = `/template/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getTemplateListCount(options, callback, errorCallback) {
        options.url = `/template/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    createTemplate(options, callback, errorCallback) {
        options.url = `/template/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getUserList(options, callback, errorCallback) {
        options.url = `/users/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getUserCount(options, callback, errorCallback) {
        options.url = `/users/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getNumberMask(options, callback, errorCallback) {
        options.url = `/number_mask/`+options.id;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    getTemplate(options, callback, errorCallback) {
        options.url = `/template/`+options.id;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    numberListNumbersCount(options, callback, errorCallback) {
        options.url = `/number_list/`+options.id+`/number/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    numberListNumbers(options, callback, errorCallback) {
        options.url = `/number_list/`+options.id+`/number/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    

    approveAdGroup(options, callback, errorCallback) {
        options.url = `/campaign/`+options.cid+`/ad_group/`+options.aid+`/approve`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }
    rejectAdGroup(options, callback, errorCallback) {
        options.url = `/campaign/`+options.cid+`/ad_group/`+options.aid+`/reject`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getAdGroup(options, callback, errorCallback) {
        options.url = `/campaign/`+options.cid+`/ad_group/`+options.aid+`/`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    resumeAdgroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/${options.adGroupId}/resume`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    pauseAdgroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/${options.adGroupId}/pause`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    terminateAdgroup(options, callback, errorCallback) {
        options.url = `/campaign/${options.id}/ad_group/${options.adGroupId}/terminate`;
        options.method = Methods.DELETE;
        CALLERS.caller(options, callback, errorCallback);
    }
    
    getRevenueReport(options, callback, errorCallback) {
        options.url = `/report/revenue_report`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    createUser(options, callback, errorCallback) {
        options.url = `/users/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    updateUser(options, callback, errorCallback) {
        options.url = `/users/`+options.id;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }
    getUserDetails(options, callback, errorCallback) {
        options.url = `/users/`+options.id;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCampaignViewListItemData(options, callback, errorCallback) {
        options.url = `/campaign/view_list/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createSystemAdmin(options, callback, errorCallback) {
        options.url = `/client/${options.id}/user/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateSystemAdmin(options, callback, errorCallback) {
        options.url = `/client/${options.id}/user/`+options.userId;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getSystemAdmin(options, callback, errorCallback) {
        options.url = `/client/${options.id}/user/`+options.userId;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    deleteSystemAdmin(options, callback, errorCallback) {
        options.url = `/client/${options.id}/user/`+options.userId;
        options.method = Methods.DELETE;
        CALLERS.caller(options, callback, errorCallback);
    }

    getSystemAdminList(options, callback, errorCallback) {
        options.url = `/client/${options.id}/user/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getSystemAdminCount(options, callback, errorCallback) {
        options.url = `/client/${options.id}/user/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createBusinessAcount(options, callback, errorCallback) {
        options.url = `/client/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateBusinessAcount(options, callback, errorCallback) {
        options.url = `/client/`+ options.id;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBusinessAccount(options, callback, errorCallback) {
        options.url = `/client/`+ options.id;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBusinessAccountList(options, callback, errorCallback) {
        options.url = `/client/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBusinessAccountCount(options, callback, errorCallback) {
        options.url = `/client/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    
}

export default new APIService();

import CALLERS from "./callers.js";
import globals from "@/globals";
import { gapi } from "gapi-script";
import gauth_config from "@/auth/google_auth_config.json";
import { PropertyTypeEnums } from "@/commons/enums";
// import axios from 'axios';
const Methods = Object.freeze({
    POST: "POST",
    GET: "GET",
    DELETE: "DELETE",
    PUT: "PUT",
});

class Service {
    constructor() {
        // this.CLIENT_ID = "657511132973-s82jpsvmrbb7jmc7ivkvt8b9bvsaa2rm.apps.googleusercontent.com"; // Replace with your OAuth 2.0 Client ID
        // this.API_KEY = "AIzaSyD-jiXQIeSp4ynTxrujukPDQDVau_lAy_o"; // Replace with your API Key
        // this.SCOPES = "https://www.googleapis.com/auth/calendar";
        this.initialized = false;
    }

    login(options, callback, errorCallback) {
        options.url = `/accounts/login`;
        options.method = Methods.POST;
        CALLERS.callerWithoutToken(options, callback, errorCallback);
    }

    //Accounts
    createAccount(options, callback, errorCallback) {
        options.url = `/accounts/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getAccount(options, callback, errorCallback) {
        options.url = `/accounts/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }
    changePassword(options, callback, errorCallback) {
        options.url = `/accounts/change_password`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }
    getAccountList(options, callback, errorCallback) {
        options.url = `/accounts/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getAccountListCount(options, callback, errorCallback) {
        options.url = `/accounts/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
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
        options.url = `/sellers/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createSeller(options, callback, errorCallback) {
        options.url = `/sellers/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateSeller(options, callback, errorCallback) {
        options.url = `/sellers/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getSellerPermissionStatuses(options, callback, errorCallback) {
        options.url = `/sellers/${options.id}/get_status`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    setSellerStatus(options, callback, errorCallback) {
        options.url = `/sellers/${options.id}/set_status`;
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
        options.url = `/buyers/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createBuyer(options, callback, errorCallback) {
        options.url = `/buyers/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateBuyer(options, callback, errorCallback) {
        options.url = `/buyers/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBuyerPermissionStatuses(options, callback, errorCallback) {
        options.url = `/buyers/${options.id}/get_status`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    setBuyerStatus(options, callback, errorCallback) {
        options.url = `/buyers/${options.id}/set_status`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }
    getPopertiBuyerList(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/buyer_list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    //buyer requirement

    createBuyerRequirement(options, callback, errorCallback) {
        options.url = `/buyer_requirement/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateBuyerRequirement(options, callback, errorCallback) {
        options.url = `/buyer_requirement/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBuyerRequirementList(options, callback, errorCallback) {
        options.url = `/buyer_requirement/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    searchBuyerRequirement(options, callback, errorCallback) {
        options.url = `/buyer_requirement/${options.id}/search`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBuyerRequirement(options, callback, errorCallback) {
        options.url = `/buyer_requirement/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    getBuyerRequirementShareList(options, callback, errorCallback) {
        options.url = `/buyer_requirement/${options.id}/share/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    shareBuyerRequirement(options, callback, errorCallback) {
        options.url = `/buyer_requirement/${options.id}/share`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    setSharePropertyInterest(options, callback, errorCallback) {
        options.url = `/buyer_requirement/${options.id}/share/${options.pid}`;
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
        options.url = `/agents/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createAgent(options, callback, errorCallback) {
        options.url = `/agents/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateAgent(options, callback, errorCallback) {
        options.url = `/agents/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getAgentPermissionStatuses(options, callback, errorCallback) {
        options.url = `/agents/${options.id}/get_status`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    setAgentStatus(options, callback, errorCallback) {
        options.url = `/agents/${options.id}/set_status`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    // Staff

    getStaffCount(options, callback, errorCallback) {
        options.url = `/staffs/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getStaffList(options, callback, errorCallback) {
        options.url = `/staffs/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getStaff(options, callback, errorCallback) {
        options.url = `/staffs/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createStaff(options, callback, errorCallback) {
        options.url = `/staffs/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateStaff(options, callback, errorCallback) {
        options.url = `/staffs/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getStaffPermissionStatuses(options, callback, errorCallback) {
        options.url = `/staffs/${options.id}/get_status`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    setStaffStatus(options, callback, errorCallback) {
        options.url = `/staffs/${options.id}/set_status`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Apartment Projects

    getApartmentProjectCount(options, callback, errorCallback) {
        options.url = `/apartment_projects/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getApartmentProjectList(options, callback, errorCallback) {
        options.url = `/apartment_projects/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getApartmentProject(options, callback, errorCallback) {
        options.url = `/apartment_projects/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createApartmentProject(options, callback, errorCallback) {
        options.url = `/apartment_projects/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateApartmentProject(options, callback, errorCallback) {
        options.url = `/apartment_projects/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Apartment units

    getApartmentsCount(options, callback, errorCallback) {
        options.url = `/apartment_units/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getApartmentsList(options, callback, errorCallback) {
        options.url = `/apartment_units/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createApartment(options, callback, errorCallback) {
        options.url = `/apartment_units/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getApartment(options, callback, errorCallback) {
        options.url = `/apartment_units/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateApartment(options, callback, errorCallback) {
        options.url = `/apartment_units/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Houses

    getHousesCount(options, callback, errorCallback) {
        options.url = `/houses/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getHousesList(options, callback, errorCallback) {
        options.url = `/houses/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createHouse(options, callback, errorCallback) {
        options.url = `/houses/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getHouse(options, callback, errorCallback) {
        options.url = `/houses/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateHouse(options, callback, errorCallback) {
        options.url = `/houses/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Lands

    getLandsCount(options, callback, errorCallback) {
        options.url = `/lands/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getLandsList(options, callback, errorCallback) {
        options.url = `/lands/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createLand(options, callback, errorCallback) {
        options.url = `/lands/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getLand(options, callback, errorCallback) {
        options.url = `/lands/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateLand(options, callback, errorCallback) {
        options.url = `/lands/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    // Documents
    getDocumentsCount(options, callback, errorCallback) {
        options.url = `/documents/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getDocumentsList(options, callback, errorCallback) {
        options.url = `/documents/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getDocument(options, callback, errorCallback) {
        options.url = `/documents/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    createDocument(options, callback, errorCallback) {
        options.url = `/documents/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateDocument(options, callback, errorCallback) {
        options.url = `/documents/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    acceptDocument(options, callback, errorCallback) {
        options.url = `/documents/${options.id}/accept`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    rejectDocument(options, callback, errorCallback) {
        options.url = `/documents/${options.id}/reject`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    clearDocument(options, callback, errorCallback) {
        options.url = `/documents/${options.id}/clear`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    deleteDocument(options, callback, errorCallback) {
        options.url = `/documents/${options.id}`;
        options.method = Methods.DELETE;
        CALLERS.caller(options, callback, errorCallback);
    }

    uploadForExistDocument(options, callback, errorCallback) {
        options.url = `/documents/${options.id}/upload`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getClosestAgent(options, callback, errorCallback) {
        options.url = `/properties/get_closest_agent`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getMedia(options) {
        return (
            globals.API_URL + `/media?thumb=${options.isThumb}&mediaId=${options.id}`
        );
    }

    getPdfData(options, callback, errorCallback) {
        options.url = `/media?thumb=${options.isThumb}&mediaId=${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    getVideoData(options, callback, errorCallback) {
        options.url = `/media?thumb=${options.isThumb}&mediaId=${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    //properties

    getPropertiesCount(options, callback, errorCallback) {
        options.url = `/properties/count`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getPropertiesList(options, callback, errorCallback) {
        options.url = `/properties/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getPropertyPredefinedList(options, callback, errorCallback) {
        options.url = `/properties/preferred_document/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getPropertyPermissionStatuses(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/get_status`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    setPropertyStatus(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/set_status`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getProperty(options, callback, errorCallback) {
        options.url = `/properties/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Communication Trail

    createCommunicationTrail(options, callback, errorCallback) {
        options.url = "/communication_trails/";
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCommunicationTrailsList(options, callback, errorCallback) {
        options.url = "/communication_trails/list";
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCommunicationTrailsCount(options, callback, errorCallback) {
        options.url = "/communication_trails/count";
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    updateCommunicationTrail(options, callback, errorCallback) {
        options.url = "/communication_trails/";
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    //public

    getPublicBuyerRequirementShareList(options, callback, errorCallback) {
        options.url = `/public/buyer_requirement/${options.id}/share/list`;
        options.method = Methods.POST;
        CALLERS.callerWithFixedToken(options, callback, errorCallback);
    }

    getPublicPropertyDetails(options, callback, errorCallback) {
        options.url = `/public/properties/${options.id}`;
        options.method = Methods.GET;
        CALLERS.callerWithFixedToken(options, callback, errorCallback);
    }

    getPublicApartmentProject(options, callback, errorCallback) {
        options.url = `/public/apartment_projects/${options.id}`;
        options.method = Methods.GET;
        CALLERS.callerWithFixedToken(options, callback, errorCallback);
    }

    getPublicBuyerRequirement(options, callback, errorCallback) {
        options.url = `/public/buyer_requirement/${options.id}`;
        options.method = Methods.GET;
        CALLERS.callerWithFixedToken(options, callback, errorCallback);
    }

    //Common
    createCommon(options, callback, errorCallback) {
        options.url = `/common/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCommon(options, callback, errorCallback) {
        options.url = `/common/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createCommonWithGated(options, callback, errorCallback) {
        options.url = `/common/object/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCommonWithGated(options, callback, errorCallback) {
        options.url = `/common/object/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    deleteCommon(options, callback, errorCallback) {
        options.url = `/common/`;
        options.method = Methods.DELETE;
        CALLERS.caller(options, callback, errorCallback);
    }

    //Google calendar
    createEvent(options, callback, errorCallback) {
        options.url =
            "/calendars/" + options.calendarId + "/events?sendUpdates=all";
        options.method = Methods.POST;
        options.headers = {
            Authorization: `Bearer ${gapi.auth.getToken().access_token}`, // Attach OAuth 2.0 token
        };

        CALLERS.googleAPICaller(options, callback, errorCallback);
    }

    getCalendarList(options, callback, errorCallback) {
        options.url = "/users/me/calendarList";
        options.method = Methods.GET;
        options.headers = {
            Authorization: `Bearer ${gapi.auth.getToken().access_token}`, // Attach OAuth 2.0 token
        };

        CALLERS.googleAPICaller(options, callback, errorCallback);
    }

    // Initialize GAPI client
    async init(callback, errorCallback) {
        // Fetch the config from the JSON file
        const config = gauth_config;
        // Check if the user is already logged in by sessionStorage
        if (sessionStorage.getItem("loggedIn") === "true") {
            // Skip the sign-in process if already logged in
            this.initialized = true;
            callback();
            return;
        }
        if (this.initialized) return callback();
        gapi.load("client:auth2", () => {
            gapi.client
                .init({
                    apiKey: config.apiKey,
                    clientId: config.clientId,
                    discoveryDocs: config.discoveryDocs,
                    scope: config.scopes,
                    redirectUri: config.redirectUri,
                })
                .then(() => {
                    this.initialized = true;
                    callback();
                })
                .catch((error) => {
                    if (errorCallback) errorCallback(error);
                });
        });
    }

    // Sign in the user
    signIn(callback, errorCallback) {
        if (!this.initialized) {
            return errorCallback("GAPI client not initialized. Call init() first.");
        }
        gapi.auth2
            .getAuthInstance()
            .signIn({
                prompt: "select_account", // Prevents the consent screen if the user is already logged in
            })
            .then((user) => {
                console.log("emailUser1:", user.getBasicProfile());
                const userProfile = user.getBasicProfile();
                const userEmail = userProfile.getEmail();
                console.log("emailUser2:", userEmail);

                // Set the logged-in status in sessionStorage after successful sign-in
                sessionStorage.setItem("loggedIn", "true");
                sessionStorage.setItem("userEmail", userEmail);
                callback();
            })
            .catch((error) => errorCallback(error));
    }

    signOut(callback, errorCallback) {
        // Check if the user is logged in by checking sessionStorage
        if (sessionStorage.getItem("loggedIn") !== "true") {
            console.log("User is not signed in. Sign-out skipped.");
            if (callback) callback(); // Optionally handle this case in the callback
            return;
        }

        if (!this.initialized) {
            return errorCallback("GAPI client not initialized. Call init() first.");
        }

        const authInstance = gapi.auth2.getAuthInstance();
        authInstance
            .signOut()
            .then(() => {
                // Clear the sessionStorage logged-in status
                sessionStorage.removeItem("loggedIn");
                sessionStorage.removeItem("userEmail");
                console.log("User signed out successfully");
                if (callback) callback();
            })
            .catch((error) => {
                console.error("Error signing out:", error);
                if (errorCallback) errorCallback(error);
            });
    }

    //Gmail
    sendEmail(options, callback, errorCallback) {
        options.url = "/users/me/messages/send";
        options.method = Methods.POST;
        options.headers = {
            Authorization: `Bearer ${gapi.auth.getToken().access_token}`, // Attach OAuth 2.0 token
            "Content-Type": "application/json",
        };

        CALLERS.gmailAPICaller(options, callback, errorCallback);
    }

    fetchSignature(options, callback, errorCallback) {
        options.url = "/users/me/settings/sendAs";
        options.method = Methods.GET;
        options.headers = {
            Authorization: `Bearer ${gapi.auth.getToken().access_token}`, // Attach OAuth 2.0 token
            "Content-Type": "application/json",
        };

        CALLERS.gmailAPICaller(options, callback, errorCallback);
    }

    getAppointmentsList(options, callback, errorCallback) {
        // options.url = `/calendars/${globals.GOOGLE_CALENDAR_ID}/events?key=${globals.TEMP_KEY}`;
        // options.method = Methods.GET;
        // CALLERS.googleAPICaller(options, callback, errorCallback);

        if (!this.initialized) {
            return errorCallback("GAPI client not initialized. Call init() first.");
        }

        options.url = `/calendars/${options.data.calendarId}/events`;
        options.method = Methods.GET;
        options.headers = {
            Authorization: `Bearer ${gapi.auth.getToken().access_token}`, // Attach OAuth 2.0 token
        };

        console.log(">>>>>>>>>>>>>>", options.url);

        CALLERS.googleAPICaller(options, callback, errorCallback);
    }

    getAppointment(options, callback, errorCallback) {
        options.url = `/calendars/${globals.GOOGLE_CALENDAR_ID}/events/${options.data.id}?key=${globals.TEMP_KEY}`;
        options.method = Methods.GET;
        CALLERS.googleAPICaller(options, callback, errorCallback);
    }

    //promotions

    getPromotionsList(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    createPromotion(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    updatePromotion(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    publishPromotion(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/${options.promotionId}/publish`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    savePromotion(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/${options.promotionId}/republish`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    rePublishPromotion(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/${options.promotionId}/republish`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    deletePromotion(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/${options.promotionId}`;
        options.method = Methods.DELETE;
        CALLERS.caller(options, callback, errorCallback);
    }

    getPromotion(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/${options.promotionId}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateChecklistItem(options, callback, errorCallback) {
        options.url = `/properties/${options.id}/promotion/${options.promotionId}/checklist`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }





    getEmailTempalte(options, callback, errorCallback) {
        options.url = "/common/list";
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getEmailTempalteDetail(options, callback, errorCallback) {
        options.url = "/common/object/detail";
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    getCallerList(options, callback, errorCallback) {
        options.url = `/communication_trails/recording/${options.id}/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }

    getCallRecording(options, callback, errorCallback) {
        options.url = `/recording?recording=/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    updateRecodingState(options, callback, errorCallback) {
        options.url = `/communication_trails/recording/${options.id}/attach`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }
    AddAppointmentEvent(options, callback, errorCallback) {
        options.url = `/properties/workflow/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }
    getBuyerAppointments(options, callback, errorCallback) {
        options.url = `/properties/workflow/list`;
        options.method = Methods.POST;
        CALLERS.caller(options, callback, errorCallback);
    }
    saveBuyerAppointmentDetails(options, callback, errorCallback) {
        options.url = `/properties/workflow/`;
        options.method = Methods.PUT;
        CALLERS.caller(options, callback, errorCallback);
    }

    getWorkflow(options, callback, errorCallback) {
        options.url = `/properties/workflow/${options.id}`;
        options.method = Methods.GET;
        CALLERS.caller(options, callback, errorCallback);
    }

    deleteWorkflow(options, callback, errorCallback){
        options.url = `/properties/workflow/${options.id}`;
        options.method =Methods.DELETE;
        CALLERS.caller(options, callback, errorCallback);
    }

    getOfferSheetTamplate(propertyClass, rentOrSell) {
        console.log(propertyClass, rentOrSell);
        console.log(PropertyTypeEnums.HOUSE);
      
        if (rentOrSell === "SELL") {
            window.open(
                `${globals.GOOGLE_FORM_API}${globals.SELL_OFFER_SHEET}`,
                "_blank"
            );
        } else if ( rentOrSell === "RENT" ) {
            window.open(
                `${globals.GOOGLE_FORM_API}${globals.RENT_OFFER_SHEET}`,
                "_blank"
            );
        }
    }
    //    async createGoogleForm(options, propertyDetailObj, callback, errorCallback) {

    //         options.method = Methods.GET;
    //         // options.headers = {
    //         //     Authorization: `Bearer ${gapi.auth.getToken().access_token}`, // Attach OAuth 2.0 token
    //         //     "Content-Type": "application/json"
    //         // };
    //         if(propertyDetailObj.propertyClass===PropertyTypeEnums.APARTMENT && propertyDetailObj.rentOrSell==="RENT"){
    //             // window.open(`${globals.GOOGLE_FORM_API}${globals.APARTMENT_RENT_OFFER_SHEET}`, "_blank");
    //             console.log(globals.APARTMENT_RENT_OFFER_SHEET);
    //             console.log(globals.APARTMENT_RENT_FOLDER);

    //         options.params= {
    //             access_token:`Bearer ${gapi.auth.getToken().access_token}`,
    //             templateformId: globals.APARTMENT_RENT_OFFER_SHEET,
    //             copyFolderId: globals.APARTMENT_RENT_FOLDER,
    //             fileName:"testfile",
    //             newTitle:"test topic"

    //         }
    //         CALLERS.createGoogleForm(options, callback, errorCallback);
    //     }

    //

    createGoogleForm(propertyObj, callback) {
        console.log(propertyObj);
        const scriptUrl = globals.PROPERTY_WEB_APP_SCRIPT_API;
        const callbackName = "handleResponse";
        const accessToken = gapi.auth.getToken()?.access_token;
        if (!accessToken) {
            console.error("Access token is missing or invalid. Please authenticate.");
            return;
        }
        let templateformId = "";
        let copyFolderId = "";


        let fileName = "";
        let newTitle = "";
        if (
            propertyObj.propertyClass === PropertyTypeEnums.HOUSE &&
            propertyObj.rentOrSell === "SELL"
        ) {
            templateformId = globals.SELL_OFFER_SHEET;
            copyFolderId = globals.HOUSE_SELL_FOLDER;
           
        } else if (
            propertyObj.propertyClass === PropertyTypeEnums.HOUSE &&
            propertyObj.rentOrSell === "RENT"
        ) {
            templateformId = globals.RENT_OFFER_SHEET;
            copyFolderId = globals.HOUSE_RENT_FOLDER;
          
        } else if (
            propertyObj.propertyClass === PropertyTypeEnums.APARTMENT &&
            propertyObj.rentOrSell === "RENT"
        ) {
            templateformId = globals.RENT_OFFER_SHEET;
            copyFolderId = globals.APARTMENT_RENT_FOLDER;
           
        } else if (
            propertyObj.propertyClass === PropertyTypeEnums.APARTMENT &&
            propertyObj.rentOrSell === "SELL"
        ) {
            templateformId = globals.SELL_OFFER_SHEET;
            copyFolderId = globals.APARTMENT_SELL_FOLDER;
           
        } else if (
            propertyObj.propertyClass === PropertyTypeEnums.LAND &&
            propertyObj.rentOrSell === "SELL"
        ) {
            templateformId = globals.SELL_OFFER_SHEET;
            copyFolderId = globals.LAND_SELL_FOLDER;
        
        } else {
            templateformId = globals.RENT_OFFER_SHEET;
            copyFolderId = globals.LAND_RENT_FOLDER;
       

        }
        fileName = "OFFER SHEET" + ": " + propertyObj.propertyId;
        newTitle = "OFFER SHEET" + " " + propertyObj.propertyId;

        const script = document.createElement("script");
        script.src = `${scriptUrl}?callback=${callbackName}&accessToken=${accessToken}&templateformId=${templateformId}&copyFolderId=${copyFolderId}&fileName=${encodeURIComponent(
            fileName
        )}&newTitle=${encodeURIComponent(newTitle)}`;
        console.log(script.src);
        document.body.appendChild(script);
        window[callbackName] = (response) => {
            console.log("Response from Google Apps Script:", response);
            if (callback && typeof callback === "function") {
                callback(response);
            }
            document.body.removeChild(script);
            delete window[callbackName];
        };
    }
    searchGoogleForm(propertyObj, callback, errorCallback) {
        console.log(propertyObj);

        // Replace with your access token
        const accessToken = gapi.auth.getToken()?.access_token;
        
        // Search for a Google Form by name
        const formName = "OFFER SHEET" + ": " + propertyObj.propertyId;
        const query = `name = '${formName}' and mimeType = 'application/vnd.google-apps.form'`;
        const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}`;

        fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            },
        })
            .then(response => response.json())
            .then(data => {
                const files = data.files || [];
                if (files.length > 0) {
                    console.log("Found Google Form:", files[0].id);
                    callback(files[0].id);
                } else {
                    console.log("No matching Google Form found.");
                }
            })
            .catch(error => {
                errorCallback(error)
                console.error("Error fetching data:", error);
            });

    }
    //  setFormName(propertyObj) {
    //     let templateformId = "";
    //     let copyFolderId = "";
    //     let fileName = "";
    //     let newTitle = "";
    //     if (
    //         propertyObj.propertyClass === PropertyTypeEnums.HOUSE &&
    //         propertyObj.rentOrSell === "SELL"
    //     ) {
    //         templateformId = globals.HOUSE_SELL_OFFER_SHEET;
    //         copyFolderId = globals.HOUSE_SELL_FOLDER;
    //         fileName = "House_Sell";
    //         newTitle = "House Sell";
    //     } else if (
    //         propertyObj.propertyClass === PropertyTypeEnums.HOUSE &&
    //         propertyObj.rentOrSell === "RENT"
    //     ) {
    //         templateformId = globals.HOUSE_RENT_OFFER_SHEET;
    //         copyFolderId = globals.HOUSE_RENT_FOLDER;
    //         fileName = "House_Rent";
    //         newTitle = "House Rent";
    //     } else if (
    //         propertyObj.propertyClass === PropertyTypeEnums.APARTMENT &&
    //         propertyObj.rentOrSell === "RENT"
    //     ) {
    //         templateformId = globals.APARTMENT_RENT_OFFER_SHEET;
    //         copyFolderId = globals.APARTMENT_RENT_FOLDER;
    //         fileName = "Apartment_Rent";
    //         newTitle = "Apartment Rent";
    //     } else if (
    //         propertyObj.propertyClass === PropertyTypeEnums.APARTMENT &&
    //         propertyObj.rentOrSell === "SELL"
    //     ) {
    //         templateformId = globals.APARTMENT_SELL_OFFER_SHEET;
    //         copyFolderId = globals.APARTMENT_SELL_FOLDER;
    //         fileName = "Apartment _Sell ";
    //         newTitle = "Apartment Sell";
    //     } else if (
    //         propertyObj.propertyClass === PropertyTypeEnums.LAND &&
    //         propertyObj.rentOrSell === "SELL"
    //     ) {
    //         templateformId = globals.LAND_SELL_OFFER_SHEET;
    //         copyFolderId = globals.LAND_SELL_FOLDER;
    //         fileName = "Land Sell";
    //         newTitle = "Land Sell";
    //     } else {
    //         templateformId = globals.LAND_RENT_OFFER_SHEET;
    //         copyFolderId = globals.LAND_RENT_FOLDER;
    //         fileName = "Land_Rent";
    //         newTitle = "Land Rent";

    //     }
    //     fileName = fileName + "_ " + propertyObj.propertyId;
    //     newTitle = newTitle + " " + propertyObj.propertyId;

    //     return {
    //         "templateformId": templateformId,
    //         "copyFolderId": copyFolderId,
    //         "fileName": fileName,
    //         "newTitle": newTitle,
    //     };


    // }
}
export default new Service();

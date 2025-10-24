import CALLERS from "./callers.js";
import globals from "@/globals";
import { gapi } from "gapi-script";
import Alert from "../commons/Alert.js";
// import gauth_config from "@/auth/google_auth_config.json";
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
    // this.initialized = false;
    this.gauthConfig = require("../../google_auth_config.json");
    console.log("Constructor calling....");
    this.tokenRefreshTimer = null;
    this.init(
      (user) => {
        console.log("GAPI initialized successfully", user);
      },
      (error) => {
        this.initialized = false;
        console.error("Error initializing GAPI:", error);
      }
    );
    this._emailRetryCount = 0;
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
  searchBuyerRequirementCount(options, callback, errorCallback) {
    options.url = `/buyer_requirement/${options.id}/search_count`;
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

  getFieldOfficersList(options, callback, errorCallback) {
    options.url = `/staffs/field_officer/list`;
    options.method = Methods.POST;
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

  updateCommonWithGated(options, callback, errorCallback) {
    options.url = `/common/object/`;
    options.method = Methods.PUT;
    CALLERS.caller(options, callback, errorCallback);
  }

  //Google calendar
  createEvent(options, callback, errorCallback, retryCount = 0) {
    options.url =
      "/calendars/" + options.calendarId + "/events?sendUpdates=all";
    options.method = Methods.POST;
    options.headers = {
      Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`, // Attach OAuth 2.0 token
    };

    CALLERS.googleAPICaller(options, callback, async (error) => {
      const errorCode = error?.response?.status;
      console.log("errorCode", errorCode);

      if (errorCode === 401 && retryCount < 2) {
        try {
          await this.getFreshAccessToken();
          this.scheduleTokenRefresh();
          retryCount++;

          // Retry with correct token
          this.createEvent(options, callback, errorCallback, retryCount);
        } catch (refreshError) {
          console.error("Google Token refresh failed", refreshError);
          Alert.error(
            "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
            true
          );
          if (typeof errorCallback === "function") errorCallback(error);
        }
      } else {
        // Clean up retry count
        Alert.error(
          "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
          true
        );
        if (typeof errorCallback === "function") errorCallback(error);
      }
    });
  }

  getCalendarList(options, callback, errorCallback, retryCount = 0) {
    options.url = "/users/me/calendarList";
    options.method = Methods.GET;
    options.headers = {
      Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`, // Attach OAuth 2.0 token
    };

    CALLERS.googleAPICaller(options, callback, async (error) => {
      const errorCode = error?.response?.status;
      console.log("errorCode", errorCode);

      if (errorCode === 401 && retryCount < 2) {
        try {
          await this.getFreshAccessToken();
          this.scheduleTokenRefresh();
          retryCount++;

          // Retry with correct token
          this.getCalendarList(options, callback, errorCallback, retryCount);
        } catch (refreshError) {
          console.error("Google Token refresh failed", refreshError);
          Alert.error(
            "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
            true
          );
          if (typeof errorCallback === "function") errorCallback(error);
        }
      } else {
        // Clean up retry count
        Alert.error(
          "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
          true
        );
        if (typeof errorCallback === "function") errorCallback(error);
      }
    });
  }

  // Initialize GAPI client
  async init(callback, errorCallback) {
    // Fetch the config from the JSON file
    const config = this.gauthConfig;
    // Check if the user is already logged in by sessionStorage
    // if (sessionStorage.getItem("loggedIn") === "true") {
    //   // Skip the sign-in process if already logged in
    //   this.initialized = true;
    //   callback();
    //   return;
    // }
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
          const authInstance = gapi.auth2.getAuthInstance();
          let user;
          if (authInstance.isSignedIn.get()) {
            // Restore session if user is already signed in
            user = authInstance.currentUser.get();
            // this.restoreSession(user);
            this.scheduleTokenRefresh();
          }
          callback(user);
        })
        .catch((error) => {
          if (errorCallback) errorCallback(error);
        });
    });
  }

  restoreSession(user) {
    if (!user || !user.getBasicProfile()) {
      console.warn("No user session found.");
      return;
    }

    const userEmail = user.getBasicProfile().getEmail();
    const authResponse = user.getAuthResponse(); // Get access token
    const accessToken = authResponse.access_token;

    sessionStorage.setItem("loggedIn", "true");
    sessionStorage.setItem("userEmail", userEmail);
    // sessionStorage.setItem('accessToken', accessToken); // Store access token

    console.log("Session restored for:", userEmail, "Token:", accessToken);
  }

  signIn(callback, errorCallback) {
    if (!this.initialized) {
      return errorCallback("GAPI client not initialized. Call init() first.");
    }

    const authInstance = gapi.auth2.getAuthInstance();
    if (!authInstance) {
      return errorCallback("GAPI Auth instance not available.");
    }

    // Open sign-in popup
    const signInPromise = authInstance.signIn({
      prompt: "select_account",
    });

    // Track popup state
    let popupClosed = false;

    const checkPopupClosed = setInterval(() => {
      if (popupClosed) {
        clearInterval(checkPopupClosed);
        errorCallback(
          "Sign-in popup was closed before completing authentication."
        );
      }
    }, 500); // Check every 500ms

    signInPromise
      .then((user) => {
        console.log("user:", user);

        clearInterval(checkPopupClosed); // Stop checking when signed in
        const userProfile = user.getBasicProfile();
        const userEmail = userProfile.getEmail();
        console.log("Signed-in user:", userEmail);

        sessionStorage.setItem(
          "accessToken",
          user.getAuthResponse().access_token
        );

        // Restore session after successful sign-in
        this.restoreSession(user);
        this.scheduleTokenRefresh();

        callback();
      })
      .catch((error) => {
        console.log("Sign-in error:", error);
        if (error.error === "popup_closed_by_user") {
          popupClosed = true; // Detect if the popup was manually closed
        }
        clearInterval(checkPopupClosed);
        errorCallback(error);
      }).finally(() => {
    console.log("Sign-in attempt finished (success or failure).");
  });
  }
  // signIn(callback, errorCallback) {
  //   try {
  //     if (!this.initialized) {
  //       return errorCallback("GAPI client not initialized. Call init() first.");
  //     }

  //     const authInstance = gapi.auth2.getAuthInstance();
  //     console.log("authInstance", authInstance);
  //     if (!authInstance) {
  //       return errorCallback("GAPI Auth instance not available.");
  //     }
  //     if (authInstance.isSignedIn.get()) {
  //       console.log("User already signed in");
  //       return callback();
  //     }
  //     // Open sign-in popup
  //     // const signInPromise = authInstance.signIn({
  //     //   prompt: "select_account",
  //     // });
  //       const signInPromise = authInstance.signIn();


  //     // Track popup state
  //     let popupClosed = false;

  //     const checkPopupClosed = setInterval(() => {
  //       if (popupClosed) {
  //         clearInterval(checkPopupClosed);
  //         errorCallback(
  //           "Sign-in popup was closed before completing authentication."
  //         );
  //       }
  //     }, 500); // Check every 500ms

  //     signInPromise
  //       .then((user) => {
  //         console.log("user:", user);

  //         clearInterval(checkPopupClosed); // Stop checking when signed in
  //         const userProfile = user.getBasicProfile();
  //         const userEmail = userProfile.getEmail();
  //         console.log("Signed-in user:", userEmail);

  //         sessionStorage.setItem(
  //           "accessToken",
  //           user.getAuthResponse().access_token
  //         );

  //         // Restore session after successful sign-in
  //         this.restoreSession(user);
  //         this.scheduleTokenRefresh();

  //         callback();
  //       })
  //       .catch((error) => {
  //         console.log("Sign-in error:", error);
  //         if (error.error === "popup_closed_by_user") {
  //           popupClosed = true; // Detect if the popup was manually closed
  //         }
  //         clearInterval(checkPopupClosed);
  //         errorCallback(error);
  //       });
  //   } catch (e) {
  //     // !!! THIS CATCHES ERRORS THAT PREVENT ALL PROMISE LOGS !!!
  //     console.error("CRITICAL SYNCHRONOUS SETUP FAILURE:", e);
  //     errorCallback("Critical setup failure: " + e.message);
  //   }
  // }
// signIn(callback, errorCallback) {
//   if (!this.initialized) {
//     return errorCallback("GAPI client not initialized. Call init() first.");
//   }
  
//   const authInstance = gapi.auth2.getAuthInstance();
//   if (!authInstance) {
//     return errorCallback("GAPI Auth instance not available.");
//   }
  
//   // Check if already signed in
//   if (authInstance.isSignedIn.get()) {
//     console.log("User already signed in");
//     return callback();
//   }
  
//   let timeoutId;
//   let isComplete = false;
  
//   const signInPromise = authInstance.signIn({
//     prompt: "select_account",
//   });
  
//   // Wait a moment to see if the popup opens before setting timeout
//   // This prevents immediate timeout on popup blockers
//   setTimeout(() => {
//     if (!isComplete) {
//       // Set timeout only if sign-in is still in progress
//       timeoutId = setTimeout(() => {
//         if (!isComplete) {
//           isComplete = true;
//           console.error("Sign-in timeout - user took too long");
//           errorCallback("Sign-in timeout. Please try again.");
//         }
//       }, 120000); // 2 minutes
//     }
//   }, 100);
  
//   signInPromise
//     .then((user) => {
//       if (isComplete) return;
//       isComplete = true;
//       if (timeoutId) clearTimeout(timeoutId);
      
//       try {
//         const userProfile = user.getBasicProfile();
//         const userEmail = userProfile.getEmail();
//         const accessToken = user.getAuthResponse().access_token;
        
//         console.log("Signed-in user:", userEmail);
        
//         sessionStorage.setItem("accessToken", accessToken);
        
//         this.restoreSession(user);
//         this.scheduleTokenRefresh();
        
//         callback();
//       } catch (err) {
//         console.error("Error processing sign-in:", err);
//         errorCallback("Failed to process sign-in: " + err.message);
//       }
//     })
//     .catch((error) => {
//       if (isComplete) return;
//       isComplete = true;
//       if (timeoutId) clearTimeout(timeoutId);
      
//       console.error("Sign-in error:", error);
      
//       // Handle specific error cases
//       if (error.error === "popup_closed_by_user") {
//         errorCallback("Sign-in cancelled. Please try again.");
//       } else if (error.error === "popup_blocked_by_browser") {
//         errorCallback("Popup blocked. Please allow popups for this site.");
//       } else if (error.error === "access_denied") {
//         errorCallback("Access denied. Please grant the required permissions.");
//       } else if (error.error === "immediate_failed") {
//         errorCallback("Sign-in requires user interaction.");
//       } else {
//         errorCallback(error.error || error.message || "Sign-in failed. Please try again.");
//       }
//     });
// }

  signOut(callback, errorCallback) {
    // Check if the user is logged in by checking sessionStorage
    if (sessionStorage.getItem("loggedIn") != "true") {
      console.log("User is not signed in. Sign-out skipped.");
      if (callback) callback(); // Optionally handle this case in the callback
      return;
    }

    if (!gapi.auth2 || !gapi.auth2.getAuthInstance()) {
      console.warn("gapi.auth2 is not initialized. Skipping sign-out.");
      if (callback) callback();
      return;
    }

    const authInstance = gapi.auth2.getAuthInstance();
    authInstance
      .signOut()
      .then(() => {
        // Clear the sessionStorage logged-in status
        sessionStorage.removeItem("loggedIn");
        sessionStorage.removeItem("userEmail");
        sessionStorage.removeItem("accessToken");
        clearTimeout(this.tokenRefreshTimer);
        console.log("User signed out successfully");
        if (callback) callback();
      })
      .catch((error) => {
        console.error("Error signing out:", error);
        if (errorCallback) errorCallback(error);
      });
    // authInstance.disconnect().then(() => {
    //   console.log("User access revoked");
    // });
  }

  async getFreshAccessToken() {
    try {
      const authInstance = gapi.auth2.getAuthInstance();
      if (!authInstance || !authInstance.isSignedIn.get()) {
        throw new Error("User is not signed in.");
      }

      const user = authInstance.currentUser.get();

      // Refresh token silently
      const authResponse = await user.reloadAuthResponse();
      const newToken = authResponse.access_token;

      sessionStorage.setItem("accessToken", newToken);
      console.log("Access token refreshed:", newToken);

      return newToken;
    } catch (error) {
      console.error("Failed to refresh token:", error);
      throw error;
    }
  }

  scheduleTokenRefresh() {
    try {
      const authInstance = gapi.auth2.getAuthInstance();
      const user = authInstance.currentUser.get();
      const authResponse = user.getAuthResponse();
      const expiresAt = authResponse.expires_at;
      const refreshInMs = expiresAt - Date.now() - 5 * 60 * 1000; // 5 minutes before expiry

      if (refreshInMs > 0) {
        this.tokenRefreshTimer = setTimeout(async () => {
          try {
            await this.getFreshAccessToken();
            this.scheduleTokenRefresh(); // reschedule
          } catch (error) {
            console.error("Token refresh failed:", error);
          }
        }, refreshInMs);

        console.log(
          `Scheduled token refresh in ${refreshInMs / 1000} seconds ${
            this.tokenRefreshTimer
          }`
        );
      }
    } catch (error) {
      console.error("Error scheduling token refresh:", error);
    }
  }

  //Gmail

  // sendEmail(options, callback, errorCallback) {
  //   options.url = "/users/me/messages/send";
  //   options.method = Methods.POST;
  //   options.headers = {
  //     Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`, // Attach OAuth 2.0 token

  //   };

  //   CALLERS.gmailAPICaller(options, callback, errorCallback);
  // }

  sendEmail(options, callback, errorCallback, count = 0) {
    // Initialize counter if not set
    let emailRetryCount = count;

    options.url = "/users/me/messages/send";

    options.method = Methods.POST;
    options.headers = {
      Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
      "Content-Type": "application/json",
    };

    CALLERS.gmailAPICaller(options, callback, async (error) => {
      const errorCode = error?.response?.status;
      console.log("errorCode", errorCode);

      if (errorCode === 401 && emailRetryCount < 2) {
        try {
          await this.getFreshAccessToken();
          this.scheduleTokenRefresh();
          emailRetryCount++;

          // Retry with correct token
          this.sendEmail(options, callback, errorCallback, emailRetryCount);
        } catch (refreshError) {
          console.error("Google Token refresh failed", refreshError);
          Alert.error(
            "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
            true
          );
          if (typeof errorCallback === "function") errorCallback(error);
        }
      } else {
        // Clean up retry count
        Alert.error(
          "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
          true
        );
        if (typeof errorCallback === "function") errorCallback(error);
      }
    });
  }

  fetchSignature(options, callback, errorCallback, retryCount = 0) {
    options.url = "/users/me/settings/sendAs";
    options.method = Methods.GET;
    options.headers = {
      Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`, // Attach OAuth 2.0 token
      "Content-Type": "application/json",
    };

    CALLERS.gmailAPICaller(options, callback, async (error) => {
      const errorCode = error?.response?.status;
      console.log("errorCode", errorCode);

      if (errorCode === 401 && retryCount < 2) {
        try {
          await this.getFreshAccessToken();
          this.scheduleTokenRefresh();
          retryCount++;

          // Retry with correct token
          this.fetchSignature(options, callback, errorCallback, retryCount);
        } catch (refreshError) {
          console.error("Google Token refresh failed", refreshError);
          Alert.error(
            "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
            true
          );
          if (typeof errorCallback === "function") errorCallback(error);
        }
      } else {
        // Clean up retry count
        Alert.error(
          "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
          true
        );
        if (typeof errorCallback === "function") errorCallback(error);
      }
    });
  }

  getAppointmentsList(options, callback, errorCallback, retryCount) {
    // options.url = `/calendars/${globals.GOOGLE_CALENDAR_ID}/events?key=${globals.TEMP_KEY}`;
    // options.method = Methods.GET;
    // CALLERS.googleAPICaller(options, callback, errorCallback);

    // if (!this.initialized) {
    //   return errorCallback("GAPI client not initialized. Call init() first.");
    // }

    options.url = `/calendars/${options.data.calendarId}/events?maxResults=${options.data.maxResults}`;
    if (options.data.pageToken) {
      options.url += `&pageToken=${options.data.pageToken}`;
    }
    options.method = Methods.GET;
    options.headers = {
      Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`, // Attach OAuth 2.0 token
    };

    CALLERS.googleAPICaller(options, callback, async (error) => {
      const errorCode = error?.response?.status;
      console.log("errorCode", errorCode);

      if (errorCode === 401 && retryCount < 2) {
        try {
          await this.getFreshAccessToken();
          this.scheduleTokenRefresh();
          retryCount++;

          // Retry with correct token
          this.getAppointmentsLis(options, callback, errorCallback, retryCount);
        } catch (refreshError) {
          console.error("Google Token refresh failed", refreshError);
          Alert.error(
            "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
            true
          );
          if (typeof errorCallback === "function") errorCallback(error);
        }
      } else {
        // Clean up retry count
        Alert.error(
          "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
          true
        );
        if (typeof errorCallback === "function") errorCallback(error);
      }
    });
  }

  getAppointment(options, callback, errorCallback, retryCount = 0) {
    options.url = `/calendars/${globals.GOOGLE_CALENDAR_ID}/events/${options.data.id}?key=${globals.TEMP_KEY}`;
    options.method = Methods.GET;
    CALLERS.googleAPICaller(options, callback, async (error) => {
      const errorCode = error?.response?.status;
      console.log("errorCode", errorCode);

      if (errorCode === 401 && retryCount < 2) {
        try {
          await this.getFreshAccessToken();
          this.scheduleTokenRefresh();
          retryCount++;

          // Retry with correct token
          this.getAppointment(options, callback, errorCallback, retryCount);
        } catch (refreshError) {
          console.error("Google Token refresh failed", refreshError);
          Alert.error(
            "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
            true
          );
          if (typeof errorCallback === "function") errorCallback(error);
        }
      } else {
        // Clean up retry count
        Alert.error(
          "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
          true
        );
        if (typeof errorCallback === "function") errorCallback(error);
      }
    });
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

  updateChecklist(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/promotion/${options.promotionId}/checklist`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }

  getPromotionPlansList(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/promotion_plan/list`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }

  getPromotionPlan(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/promotion_plan/${options.promotionPlanId}`;
    options.method = Methods.GET;
    CALLERS.caller(options, callback, errorCallback);
  }

  createPromotionPlan(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/promotion_plan/`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }

  updatePromotionPlan(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/promotion_plan/`;
    options.method = Methods.PUT;
    CALLERS.caller(options, callback, errorCallback);
  }

  deletePromotionPlan(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/promotion_plan/${options.promotionPlanId}`;
    options.method = Methods.DELETE;
    CALLERS.caller(options, callback, errorCallback);
  }

  updatePromotionPlanStatus(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/promotion_plan/${options.promotionPlanId}/done`;
    options.method = Methods.PUT;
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
  getCallerCount(options, callback, errorCallback) {
    options.url = `/communication_trails/recording/${options.id}/count`;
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

  getWorkflow(options, callback, errorCallback) {
    options.url = `/properties/workflow/${options.id}`;
    options.method = Methods.GET;
    CALLERS.caller(options, callback, errorCallback);
  }

  deleteWorkflow(options, callback, errorCallback) {
    options.url = `/properties/workflow/${options.id}`;
    options.method = Methods.DELETE;
    CALLERS.caller(options, callback, errorCallback);
  }

  exportReport(options, callback, errorCallback) {
    options.url = `/properties/report/`;
    options.method = Methods.POST;
    CALLERS.callerDocument(options, callback, errorCallback);
  }

  getOfferSheetTamplate(propertyClass, rentOrSell) {
    console.log(propertyClass, rentOrSell);
    console.log(PropertyTypeEnums.HOUSE);

    if (rentOrSell === "SELL") {
      window.open(
        `${globals.GOOGLE_FORM_API}${globals.SELL_OFFER_SHEET}`,
        "_blank"
      );
    } else if (rentOrSell === "RENT") {
      window.open(
        `${globals.GOOGLE_FORM_API}${globals.RENT_OFFER_SHEET}`,
        "_blank"
      );
    }
  }
  cloneProperty(options, callback, errorCallback) {
    options.url = `/properties/${options.id}/clone`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }
  createAppointment(options, callback, errorCallback) {
    options.url = `/appointments/`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }

  deleteAppointment(options, callback, errorCallback) {
    options.url = `/appointments/${options.id}`;
    options.method = Methods.DELETE;
    CALLERS.caller(options, callback, errorCallback);
  }
  getAppointmentsdb(options, callback, errorCallback) {
    options.url = `/appointments/list`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }

  updateRoles(options, callback, errorCallback) {
    options.url = `/accounts/update_roles`;
    options.method = Methods.PUT;
    CALLERS.caller(options, callback, errorCallback);
  }
  createTask(options, callback, errorCallback) {
    options.url = `/properties/task/`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }
  updateTask(options, callback, errorCallback) {
    options.url = `/properties/task/`;
    options.method = Methods.PUT;
    CALLERS.caller(options, callback, errorCallback);
  }
  getTaskList(options, callback, errorCallback) {
    options.url = `/properties/task/list`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }
  getTaskCount(options, callback, errorCallback) {
    options.url = `/properties/task/count`;
    options.method = Methods.POST;
    CALLERS.caller(options, callback, errorCallback);
  }

  getTask(options, callback, errorCallback) {
    options.url = `/properties/task/${options.id}`;
    options.method = Methods.GET;
    CALLERS.caller(options, callback, errorCallback);
  }

  deleteTask(options, callback, errorCallback) {
    options.url = `/properties/task/${options.id}`;
    options.method = Methods.DELETE;
    CALLERS.caller(options, callback, errorCallback);
  }
  getStaffTaskLabels(options, callback, errorCallback) {
    options.url = `/properties/task_label/${options.id}`;
    options.method = Methods.GET;
    CALLERS.caller(options, callback, errorCallback);
  }
  updateStaffTaskLabels(options, callback, errorCallback) {
    options.url = `/properties/task_label/`;
    options.method = Methods.PUT;
    CALLERS.caller(options, callback, errorCallback);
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

  createGoogleForm(options, callback, errorCallback) {
    const scriptUrl = globals.PROPERTY_WEB_APP_SCRIPT_API;
    const callbackName = "handleResponse";
    const accessToken = sessionStorage.getItem("accessToken");
    if (!accessToken) {
      console.error("Access token is missing or invalid. Please authenticate.");
      return;
    }
    let templateformId = options.templateId;
    let copyFolderId = options.copyFolderId;

    let fileName = options.fileName;
    let newTitle = options.newTitle;

    const script = document.createElement("script");
    script.src = `${scriptUrl}?callback=${callbackName}&accessToken=${accessToken}&templateformId=${templateformId}&copyFolderId=${copyFolderId}&fileName=${encodeURIComponent(
      fileName
    )}&newTitle=${encodeURIComponent(newTitle)}`;

    // Catch unexpected loading errors
    script.onerror = function (error) {
      console.error("Failed to load script:", error);
      errorCallback(error);
      // You can also show a user-friendly message or handle fallback logic here
      // alert("An unexpected error occurred while loading the script.");
    };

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
  searchGoogleForm(propertyObj, callback, errorCallback, retryCount = 0) {
    console.log("propertyObj", propertyObj);

    // Replace with your access token
    // const accessToken = gapi.auth.getToken()?.access_token;

    // Search for a Google Form by name
    // const formName =propertyObj.propertyId + ": OFFER SHEET";
    // const query = `name = '${formName}' and mimeType = 'application/vnd.google-apps.form'`;

    // const query = `name contains '${propertyObj.propertyId}' and mimeType = 'application/vnd.google-apps.form'`;
    // const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(
    //   query
    // )}`;

    let FOLDER_ID = "";
    if (
      propertyObj.propertyClass === PropertyTypeEnums.HOUSE &&
      propertyObj.rentOrSell === "SELL"
    ) {
      FOLDER_ID = globals.HOUSE_SELL_FOLDER;
    } else if (
      propertyObj.propertyClass === PropertyTypeEnums.HOUSE &&
      propertyObj.rentOrSell === "RENT"
    ) {
      FOLDER_ID = globals.HOUSE_RENT_FOLDER;
    } else if (
      propertyObj.propertyClass === PropertyTypeEnums.APARTMENT &&
      propertyObj.rentOrSell === "RENT"
    ) {
      FOLDER_ID = globals.APARTMENT_RENT_FOLDER;
    } else if (
      propertyObj.propertyClass === PropertyTypeEnums.APARTMENT &&
      propertyObj.rentOrSell === "SELL"
    ) {
      FOLDER_ID = globals.APARTMENT_SELL_FOLDER;
    } else if (
      propertyObj.propertyClass === PropertyTypeEnums.LAND &&
      propertyObj.rentOrSell === "SELL"
    ) {
      FOLDER_ID = globals.LAND_SELL_FOLDER;
    } else {
      FOLDER_ID = globals.LAND_RENT_FOLDER;
    }

    //  // const query = `name contains '${propertyObj.propertyId}' and mimeType = 'application/vnd.google-apps.form'`;
    // const query = `name contains '${propertyObj.propertyId}' and mimeType = 'application/vnd.google-apps.form' and '${FOLDER_ID}' in parents and trashed = false`;

    // const url = globals.GOOGLE_DRIVE_API_URL+`/files?q=${encodeURIComponent(query)}&fields=files(id,name,createdTime)`;

    // fetch(url, {
    //   method: "GET",
    //   headers: {
    //     Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
    //   },
    // })
    //   .then(async (response) => {
    //     if (!response.ok) {
    //       const errorCode = response?.status;
    //       if (errorCode === 401 && retryCount < 2) {
    //         try {
    //           await this.getFreshAccessToken();
    //           this.scheduleTokenRefresh();
    //           retryCount++;

    //           // Retry with correct token
    //           this.searchGoogleForm(
    //             propertyObj,
    //             callback,
    //             errorCallback,
    //             retryCount
    //           );
    //         } catch (refreshError) {
    //           console.error("Google Token refresh failed", refreshError);
    //           Alert.error(
    //             "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
    //             true
    //           );
    //           if (typeof errorCallback === "function") errorCallback(response);
    //         }
    //       } else {
    //         // Clean up retry count
    //         Alert.error(
    //           "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
    //           true
    //         );
    //         if (typeof errorCallback === "function") errorCallback(response);
    //       }
    //     }
    //     return response.json();
    //   })
    //   .then((data) => {
    //     const files = data.files || [];
    //     if (files.length > 0) {
    //       console.log("Found Google Form:", files);
    //       callback(files);
    //     } else {
    //       callback(files);
    //       console.log("No matching Google Form found.");
    //     }
    //   })
    //   .catch(async (error) => {
    //     console.error("Error fetching data:", error);
    //     if (typeof errorCallback === "function") errorCallback(error);
    //   });
    const query = `name contains '${propertyObj.propertyId}' and mimeType = 'application/vnd.google-apps.form' and '${FOLDER_ID}' in parents and trashed = false`;

    const url =
      globals.GOOGLE_DRIVE_API_URL +
      `/files?q=${encodeURIComponent(query)}&fields=files(id,name,createdTime)`;

    fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorCode = response?.status;

          if (errorCode === 401 && retryCount < 2) {
            try {
              await this.getFreshAccessToken();
              this.scheduleTokenRefresh();
              retryCount++;

              return this.searchGoogleForm(
                propertyObj,
                callback,
                errorCallback,
                retryCount
              );
            } catch (refreshError) {
              console.error("Google Token refresh failed", refreshError);
              Alert.error(
                "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists.",
                true
              );
              return errorCallback && errorCallback(refreshError);
            }
          } else {
            Alert.error(
              "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists.",
              true
            );
            return errorCallback && errorCallback(response);
          }
        }

        // Safely parse JSON
        try {
          return await response.json();
        } catch (e) {
          console.error("Failed to parse JSON", e);
          return errorCallback && errorCallback(e);
        }
      })
      .then((data) => {
        if (!data) return;
        const files = data.files || [];
        if (files.length > 0) {
          console.log("Found Google Form:", files);
        } else {
          console.log("No matching Google Form found.");
        }
        callback(files);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        if (typeof errorCallback === "function") errorCallback(error);
      });
  }
  searchGoogleFormTamplates(callback, errorCallback, retryCount = 0) {
    // const accessToken = gapi.auth.getToken()?.access_token;
    // const folderId = "1_ItXAPap77q6bfQtUMh-VdS8JUbvLY3h";
    const folderId = globals.OFFER_SHEET_TEMPLATES;
    let templats = {};

    const query = `'${folderId}' in parents and mimeType = 'application/vnd.google-apps.folder'`;
    const url =
      globals.GOOGLE_DRIVE_API_URL + `/files?q=${encodeURIComponent(query)}`;

    fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
        //  Authorization:retryCount <1 ? `Bearer 123456789` :`Bearer ${sessionStorage.getItem("accessToken")}`,
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorCode = response?.status;
          if (errorCode === 401 && retryCount < 2) {
            try {
              await this.getFreshAccessToken();
              this.scheduleTokenRefresh();
              retryCount++;

              // Retry with correct token
              this.searchGoogleFormTamplates(
                callback,
                errorCallback,
                retryCount
              );
            } catch (refreshError) {
              console.error("Google Token refresh failed", refreshError);
              Alert.error(
                "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
                true
              );
              if (typeof errorCallback === "function") errorCallback(response);
            }
          } else {
            // Clean up retry count
            Alert.error(
              "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
              true
            );
            if (typeof errorCallback === "function") errorCallback(response);
          }
        }
        return response.json();
      })
      .then((data) => {
        const folders = data.files || [];

        if (folders.length > 0) {
          folders.forEach((folder) => {
            if (folder.name === "OFFER RENT" || folder.name === "OFFER SELL") {
              this.searchGoogleFormTamplatesFiles(
                folder,
                (response) => {
                  if (folder.name === "OFFER RENT") {
                    templats.rent = response;
                  } else {
                    templats.sell = response;
                  }
                  callback(templats);
                },
                (error) => {
                  console.log(error);
                  errorCallback(error);
                }
              );
            }
          });
          callback(templats);
        } else {
          console.log("No folders found in the folder.");
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        if (typeof errorCallback === "function") errorCallback(error);
      });
  }

  searchGoogleFormTamplatesFiles(
    folder,
    callback,
    errorCallback,
    retryCount = 0
  ) {
    // const accessToken = gapi.auth.getToken()?.access_token;

    // Construct the query to find Google Forms in the specified folder
    const query = `'${folder.id}' in parents and mimeType = 'application/vnd.google-apps.form'`;

    const url =
      globals.GOOGLE_DRIVE_API_URL + `/files?q=${encodeURIComponent(query)}`;

    fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorCode = response?.status;
          if (errorCode === 401 && retryCount < 2) {
            try {
              await this.getFreshAccessToken();
              this.scheduleTokenRefresh();
              retryCount++;

              // Retry with correct token
              this.searchGoogleFormTamplatesFiles(
                folder,
                callback,
                errorCallback,
                retryCount
              );
            } catch (refreshError) {
              console.error("Google Token refresh failed", refreshError);
              Alert.error(
                "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
                true
              );
              if (typeof errorCallback === "function") errorCallback(response);
            }
          } else {
            // Clean up retry count
            Alert.error(
              "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
              true
            );
            if (typeof errorCallback === "function") errorCallback(response);
          }
        }
        return response.json();
      })
      .then((data) => {
        const files = data.files || [];

        if (files.length > 0) {
          callback(files);
        } else {
          console.log("No Google Forms found in the folder " + folder.name);
        }
      })
      .catch(async (error) => {
        console.error("Error fetching data:", error);
        if (typeof errorCallback === "function") errorCallback(error);
      });
  }

  async searchFilseInFolder(
    folderName,
    callback,
    errorCallback,
    retryCount = 0
  ) {
    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) return errorCallback("Missing token");

    try {
      // 1. Get folder ID
      const folderQuery = `name = '${folderName}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;
      const folderUrl =
        globals.GOOGLE_DRIVE_API_URL +
        `/files?q=${encodeURIComponent(folderQuery)}&fields=files(id,name)`;

      const folderRes = await fetch(folderUrl, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!folderRes.ok) {
        this.recallsearchFilseInFolder(
          folderRes,
          folderName,
          callback,
          errorCallback,
          retryCount
        );

        return;
      }
      const folderData = await folderRes.json();

      if (!folderData.files.length) return errorCallback("Folder not found");

      const folderId = folderData.files[0].id;

      // 2. List files in folder
      const fileQuery = `'${folderId}' in parents and trashed = false`;
      const fileUrl =
        globals.GOOGLE_DRIVE_API_URL +
        `/files?q=${encodeURIComponent(
          fileQuery
        )}&fields=files(id,name,mimeType)`;

      const fileRes = await fetch(fileUrl, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (!fileRes.ok) {
        this.recallsearchFilseInFolder(
          fileRes,
          folderName,
          callback,
          errorCallback,
          retryCount
        );

        return;
      }
      const fileData = await fileRes.json();

      const fileBlobs = [];

      // 3. Fetch content (as Blob) for each file
      for (const file of fileData.files) {
        const contentUrl =
          globals.GOOGLE_DRIVE_API_URL + `/files/${file.id}?alt=media`;

        const res = await fetch(contentUrl, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (!res.ok) {
          this.recallsearchFilseInFolder(
            res,
            folderName,
            callback,
            errorCallback,
            retryCount
          );

          return;
        }
        const blob = await res.blob();

        fileBlobs.push({
          id: file.id,
          name: file.name,
          mimeType: file.mimeType,
          content: blob,
        });
      }

      callback(fileBlobs);
    } catch (error) {
      console.error("Error fetching data:", error);

      if (typeof errorCallback === "function") errorCallback(error);
    }
  }

  async recallsearchFilseInFolder(
    response,
    folderName,
    callback,
    errorCallback,
    retryCount
  ) {
    const errorCode = response?.status;

    if (errorCode === 401 && retryCount < 2) {
      try {
        await this.getFreshAccessToken();
        this.scheduleTokenRefresh();
        retryCount++;

        // Retry with correct token
        this.searchFilseInFolder(
          folderName,
          callback,
          errorCallback,
          retryCount
        );
      } catch (refreshError) {
        console.error("Google Token refresh failed", refreshError);
        Alert.error(
          "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
          true
        );
        if (typeof errorCallback === "function") errorCallback(response);
      }
    } else {
      // Clean up retry count
      Alert.error(
        "We’re experiencing a temporary issue. Please try again shortly or contact support if the issue persists. !",
        true
      );
      if (typeof errorCallback === "function") errorCallback(response);
    }
  }
  // async searchFilseInFolder(folderName, callback, errorCallback) {
  //   const accessToken = sessionStorage.getItem("accessToken");
  //   if (!accessToken) {
  //     console.error("Access token is missing.");
  //     errorCallback("Missing token");
  //     return;
  //   }

  //   try {
  //     // 1. Search for the folder
  //     const folderQuery = `name = '${folderName}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`;
  //     const folderSearchUrl = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(folderQuery)}&fields=files(id,name)`;

  //     const folderRes = await fetch(folderSearchUrl, {
  //       headers: { Authorization: `Bearer ${accessToken}` },
  //     });
  //     const folderData = await folderRes.json();

  //     if (!folderData.files || folderData.files.length === 0) {
  //       console.log("Folder not found.");
  //       errorCallback("Folder not found");
  //       return;
  //     }

  //     const folderId = folderData.files[0].id;
  //     console.log("📁 Folder found:", folderData.files[0]);

  //     // 2. List files in the folder
  //     const fileQuery = `'${folderId}' in parents and trashed = false`;
  //     const fileSearchUrl = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(fileQuery)}&fields=files(id,name,mimeType)`;

  //     const fileRes = await fetch(fileSearchUrl, {
  //       headers: { Authorization: `Bearer ${accessToken}` },
  //     });
  //     const fileData = await fileRes.json();

  //     const files = fileData.files || [];

  //     if (files.length === 0) {
  //       console.log("No files found in the folder.");
  //       callback([]);
  //       return;
  //     }

  //     console.log(`📄 Found ${files.length} files in folder:`);

  //     for (const file of files) {
  //       console.log(`⬇️ Downloading ${file.name}`);
  //       await downloadFile(file.id, file.name, accessToken);
  //     }

  //     callback(files);
  //   } catch (err) {
  //     console.error("❌ Error:", err);
  //     errorCallback(err);
  //   }
  // }
}
export default new Service();

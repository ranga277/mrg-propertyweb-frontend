import axios from 'axios';
import globals from '../globals';
import Alert from "../commons/Alert.js";
import store from "../store";
import router from '../router';

// const interceptor = axios.interceptors.response.use((response) => {
//     return response
// }, async function (error) {
//     const originalRequest = error.config;
//     console.log("error error", error);
//     if (error.response.data.code === 401 && !originalRequest._retry) {
//         originalRequest._retry = true;
//         await refreshToken((response) => {
//             store.dispatch('setAccessToken', response.data.accessToken);
//             axios.defaults.headers.common['Authorization'] = "Bearer " + response.data.accessToken;
//             originalRequest.headers['Authorization'] = "Bearer " + response.data.accessToken;
//             return axios(originalRequest);
//         }, (error) => {
//             if (error.response.status == 400) {
//                 Alert.warning("Session expired!", false);
//                 console.log("redirect to login");
//                 store.dispatch('user', null);
//                 store.dispatch('setAccessToken', "");
//                 store.dispatch('setRefreshToken', "");
//                 router.push("/login");
//             }
//         });
//     }
//     return Promise.reject(error);
// });

// axios.interceptors.request.eject(interceptor);

async function refreshToken(callback, errorCallback) {
    var authOptions = {};
    authOptions.data = {
        refreshToken: store.getters.getRefreshToken
    }
    authOptions.url = "/accounts/refresh_token";
    authOptions.method = "POST";
    const url = globals.API_URL + authOptions.url;
    axios(url, authOptions)
        .then(function (response) {
            callback(response);
        })
        .catch(function (error) {
            errorCallback(error);
        });
}

class CALLERS {
    // api caller

    caller(options, callback, errorCallback) {
        const url = globals.API_URL + options.url;
        options.headers = { "Authorization": 'Bearer ' + store.getters.getAccessToken, "content-type": "text/plain" }

        axios(url, options)
            .then(function (response) {
                callback(response);
            })
            .catch(async function (error) {
                try {
                    if (error.response && error.response.data && error.response.data.fault && (error.response.data.fault.code == 511 || error.response.data.fault.code == 513)) {
                        // Alert.error("Something went wrong !", true);
                        Alert.warning("Something went wrong!", false);
                    } 
                    //else {
                    if(error.config){
                        console.log("Error",error);
                        const originalRequest = error.config;
                        console.log("Error Response",error.response);
                        if (error.response.status == 401 && !originalRequest._retry) {
                            originalRequest._retry = true;
                            await refreshToken((response) => {
                                store.dispatch('setAccessToken', response.data.accessToken);
                                axios.defaults.headers.common['Authorization'] = "Bearer " + response.data.accessToken;
                                originalRequest.headers['Authorization'] = "Bearer " + response.data.accessToken;

                                axios(originalRequest).then(function (response) {
                                    callback(response);
                                })
                                    .catch(function (error) {
                                        errorCallback(error);
                                    });
                            }, (error) => {
                                if (error.response.status == 400) {
                                    Alert.warning("Session expired!", false);
                                    store.dispatch('setUser', null);
                                    store.dispatch('setAccessToken', "");
                                    store.dispatch('setRefreshToken', "");
                                    store.dispatch('setUserDetails', null);
                                    router.push("/login");
                                    window.sessionStorage.setItem(
                                        "selectedTab",
                                        JSON.stringify("Dashboard")
                                    );
                                }
                            });
                        } else {
                            errorCallback(error);
                        }

                    }
                } catch (err) {
                    if (err) {
                        console.log("Server Access Failed!", err);
                        Alert.error("Something went wrong !", true);
                    }

                }

            });
        // axios.interceptors.request.eject(interceptor);

    }

    callerDocument(options, callback, errorCallback) {
        const url = globals.API_URL + options.url;
    
        // Ensure Authorization header is set
        options.headers = {
            "Authorization": 'Bearer ' + store.getters.getAccessToken,
            ...options.headers,  // Allow custom headers to be merged with Authorization
        };
    
        // Set responseType to 'blob' to handle binary files like PDFs
        options.responseType = 'blob';  // This is key for downloading binary content (PDFs)
    
        // Optional: Set content-type to application/json or omit it if backend decides it
        if (!options.headers['content-type']) {
            options.headers['content-type'] = 'application/json';  // Optional, default for most cases
        }
    
        axios(url, options)
            .then(function (response) {
                callback(response);  // Handle the response (e.g., PDF blob)
            })
            .catch(async function (error) {
                try {
                    if (error.response && error.response.data && error.response.data.fault && (error.response.data.fault.code == 511 || error.response.data.fault.code == 513)) {
                        Alert.warning("Something went wrong!", false);
                    }
    
                    if (error.config) {
                        console.log("Error", error);
                        const originalRequest = error.config;
                        console.log("Error Response", error.response);
    
                        if (error.response.status == 401 && !originalRequest._retry) {
                            originalRequest._retry = true;
    
                            // Retry the request after refreshing the token
                            await refreshToken((response) => {
                                store.dispatch('setAccessToken', response.data.accessToken);
                                axios.defaults.headers.common['Authorization'] = "Bearer " + response.data.accessToken;
                                originalRequest.headers['Authorization'] = "Bearer " + response.data.accessToken;
    
                                axios(originalRequest)
                                    .then(function (response) {
                                        callback(response);
                                    })
                                    .catch(function (error) {
                                        errorCallback(error);
                                    });
                            }, (error) => {
                                if (error.response.status == 400) {
                                    Alert.warning("Session expired!", false);
                                    store.dispatch('setUser', null);
                                    store.dispatch('setAccessToken', "");
                                    store.dispatch('setRefreshToken', "");
                                    store.dispatch('setUserDetails', null);
                                    router.push("/login");
                                    window.sessionStorage.setItem("selectedTab", JSON.stringify("Dashboard"));
                                }
                            });
                        } else {
                            errorCallback(error);
                        }
                    }
                } catch (err) {
                    console.log("Server Access Failed!", err);
                    Alert.error("Something went wrong!", true);
                }
            });
    }    
    

    callerWithFormData(options, callback, errorCallback) {
        const url = globals.API_URL + options.url;
        options.headers = { "Authorization": 'Bearer ' + store.getters.getAccessToken, "content-type": "multipart/form-data" }

        axios(url, options)
            .then(function (response) {
                callback(response);
            })
            .catch(async function (error) {
                try {
                    if (error.response && error.response.data && error.response.data.fault && (error.response.data.fault.code == 511 || error.response.data.fault.code == 513)) {
                        Alert.error("Something went wrong !", true);
                    } else {
                        const originalRequest = error.config;
                        if (error.response.status == 401 && !originalRequest._retry) {
                            originalRequest._retry = true;
                            await refreshToken((response) => {
                                store.dispatch('setAccessToken', response.data.accessToken);
                                axios.defaults.headers.common['Authorization'] = "Bearer " + response.data.accessToken;
                                originalRequest.headers['Authorization'] = "Bearer " + response.data.accessToken;

                                axios(originalRequest).then(function (response) {
                                    callback(response);
                                })
                                    .catch(function (error) {
                                        errorCallback(error);
                                    });
                            }, (error) => {
                                if (error.response.status == 400) {
                                    Alert.warning("Session expired!", false);
                                    store.dispatch('setUser', null);
                                    store.dispatch('setAccessToken', "");
                                    store.dispatch('setRefreshToken', "");
                                    store.dispatch('setUserDetails', null);
                                    router.push("/login");
                                    window.sessionStorage.setItem(
                                        "selectedTab",
                                        JSON.stringify("Dashboard")
                                    );
                                }
                            });
                        } else {
                            errorCallback(error);
                        }

                    }
                } catch (err) {
                    if (err) {
                        console.log("Server Access Failed!", err);
                        Alert.error("Something went wrong !", true);
                    }
                }
            });
        // axios.interceptors.request.eject(interceptor);

    }

    callerWithoutToken(options, callback, errorCallback) {
        const url = globals.API_URL + options.url;
        options.headers = { "content-type": "text/plain" }

        axios(url, options)
            .then(function (response) {
                callback(response);
            })
            .catch(function (error) {
                try {
                    if (error.response.data.fault.code == 511 || error.response.data.fault.code == 513) {
                        Alert.error("Something went wrong !", true);
                    } else {
                        errorCallback(error);
                    }
                } catch (err) {
                    if (err) {
                        console.log("Server Access Failed!");
                        Alert.error("Something went wrong !", true);
                    }
                }
            });

    }

    callerWithFixedToken(options, callback, errorCallback) {
        const url = globals.API_URL + options.url;
        options.headers = { "Authorization": globals.FIXED_ACCESS_TOKEN, "content-type": "text/plain" }

        axios(url, options)
            .then(function (response) {
                callback(response);
            })
            .catch(function (error) {
                try {
                    if (error.response.data.fault.code == 511 || error.response.data.fault.code == 513) {
                        Alert.error("Something went wrong !", true);
                    } else {
                        errorCallback(error);
                    }
                } catch (err) {
                    if (err) {
                        console.log("Server Access Failed!");
                        Alert.error("Something went wrong !", true);
                    }
                }
            });

    }

    // googleAPICaller(options, callback, errorCallback) {
    //     const url = globals.GOOGLE_CALENDAR_API_URL + options.url;
    //     // options.headers = { "Authorization": globals.FIXED_ACCESS_TOKEN, "content-type": "text/plain" }
    //     // options.params = { key: globals.TEMP_KEY } 

    //     axios(url, options)
    //         .then(function (response) {
    //             callback(response);
    //         })
    //         .catch(function (error) {
    //             console.log("[Error]", error, "[URL]", url, "[options]", options);
    //             try {
    //                 if (error.response.data.fault.code == 511 || error.response.data.fault.code == 513) {
    //                     Alert.error("Something went wrong !", true);
    //                     errorCallback(error);
    //                 } else {
    //                     errorCallback(error);
    //                 }
    //             } catch (err) {
    //                 if (err) {
    //                     errorCallback(error);
    //                     console.log("Server Access Failed! ", err);
    //                     Alert.error(`Something went wrong !`, true);

    //                 }
    //             }
    //         });

    // }
    googleAPICaller(options, callback, errorCallback) {
  const url = globals.GOOGLE_CALENDAR_API_URL + options.url;

  axios(url, options)
    .then((response) => {
      callback(response);
    })
    .catch((error) => {
      console.log("[Error]", error, "[URL]", url, "[options]", options);

      const errorCode = error?.response?.data?.fault?.code;

      if (errorCode === 511 || errorCode === 513) {
        Alert.error("Something went wrong!", true);
      } else {
        console.log("Unhandled error or no fault code in response.");
      }

      errorCallback(error);
    });
}


    gmailAPICaller(options, callback, errorCallback) {
        const url = globals.GMAIL_API_URL + options.url;
        // options.headers = { "Authorization": globals.FIXED_ACCESS_TOKEN, "content-type": "text/plain" }
        // options.params = { key: globals.TEMP_KEY } 

        axios(url, options)
            .then(function (response) {
                callback(response);
            })
            .catch(function (error) {
                try {
                    if (error.response.data.fault.code == 511 || error.response.data.fault.code == 513) {
                        Alert.error("Something went wrong !", true);
                    } else {
                        errorCallback(error);
                    }
                } catch (err) {
                    if (err) {
                        console.log("Server Access Failed!");
                        Alert.error("Something went wrong !", true);
                    }
                }
            });

    }

    createGoogleForm(options, callback, errorCallback) {
        // const url = globals.PROPERTY_WEB_APP_SCRIPT_API;
         const url = "https://script.google.com/macros/s/AKfycbyRs7-yy-IVPI9FV4be70g6Y2OtzvYhVmPHlz_QSU-X7VzAL36rrA3tPUIJgmjYxlen/exec";
        console.log(url);
       

        axios(url, options)
            .then(function (response) {
                callback(response);
            })
            .catch(function (error) {
                try {
                    if (error.response.data.fault.code == 511 || error.response.data.fault.code == 513) {
                        Alert.error("Something went wrong !", true);
                    } else {
                        errorCallback(error);
                    }
                } catch (err) {
                    if (err) {
                        console.log("Server Access Failed!");
                        Alert.error("Something went wrong !", true);
                    }
                }
            });

    }






}

export default new CALLERS;

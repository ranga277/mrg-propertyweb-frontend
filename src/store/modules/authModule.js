const state = {

    user: localStorage.getItem("user") != null ? JSON.parse(localStorage.getItem("user")) : null,
    refreshToken: localStorage.getItem("refreshToken") != "" ? localStorage.getItem("refreshToken") : "",
    accessToken: localStorage.getItem("accessToken") != "" ? localStorage.getItem("accessToken") : "",
    userDetails: localStorage.getItem("userDetails") != null ? JSON.parse(localStorage.getItem("userDetails")) : null,
}

const mutations = {

    SET_USER(state, payload) {
        localStorage.setItem("user", JSON.stringify(payload));
        state.user = payload;
    },
    SET_REFRESH_TOKEN(state, payload) {
        localStorage.setItem("refreshToken", payload);
        state.refreshToken = payload;
    },
    SET_ACCESS_TOKEN(state, payload) {
        localStorage.setItem("accessToken", payload);
        state.accessToken = payload;
    },

    SET_USER_DETAILS(state, payload) {
        localStorage.setItem("userDetails", JSON.stringify(payload));
        state.userDetails = payload;
    },
}

const getters = {
    getUser(state) {
        if (state.user) {
            var userStr = localStorage.getItem("user");
            if (!userStr) {
                var user = JSON.parse(userStr);
                state.user = user;
                return user;
            }
        }
        return state.user;
    },
    getRefreshToken(state) {
        if (state.refreshToken) {
            var refreshToken = localStorage.getItem("refreshToken");
            if (!refreshToken) {
                state.refreshToken = refreshToken;
                return refreshToken;
            }
        }
        return state.refreshToken;
    },
    getAccessToken(state) {
        if (state.accessToken) {
            var accessToken = localStorage.getItem("accessToken");
            if (!accessToken) {
                state.accessToken = accessToken;
                return accessToken;
            }
        }
        return state.accessToken;
    },
    getUserDetails(state) {
        if (state.userDetails) {
            var userStr = localStorage.getItem("userDetails");
            if (!userStr) {
                var userDetails = JSON.parse(userStr);
                state.userDetails = userDetails;
                return userDetails;
            }
        }
        return state.userDetails;
    },
}

const actions = {

    setUser({ commit }, payload) {
        commit('SET_USER', payload);
    },
    setRefreshToken({ commit }, payload) {
        commit("SET_REFRESH_TOKEN", payload);
    },
    setAccessToken({ commit }, payload) {
        commit("SET_ACCESS_TOKEN", payload);
    },
    setUserDetails({ commit }, payload) {
        commit('SET_USER_DETAILS', payload);
    },
}

export default {
    state,
    mutations,
    getters,
    actions
}
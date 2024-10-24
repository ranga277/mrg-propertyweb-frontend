const state = {
    search: "",

}

const mutations = {
    addSearch(state, payload) {
        state.search = payload;
    }


}

const getters = {
    getSearch(state) {
        return state.search;
    },

}

const actions = {
    setSearch({ commit }, payload) {
        commit('addSearch', payload);
    },
    
}

export default {
    state,
    mutations,
    getters,
    actions
}

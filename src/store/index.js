// import Vue from 'vue';
import { createStore } from 'vuex';
// import createPersistedState from "vuex-persistedstate";

import AuthModule from './modules/authModule.js';
import searchModule from "./modules/searchModule.js";


// Vue.use(Vuex);

export default new createStore({

    modules: {
        AuthModule,
        searchModule
    },
    // plugins: [createPersistedState({
    //     storage: window.sessionStorage,
    // })]
    state: {
        barColor: 'rgba(255, 255, 255, 0.3), rgba(0, 0, 0, 1)',
        drawer: null,
        loading: false,
        loaderId: 'list-loader',
        processing: false,
        autoProcessing: false,
        updatedData: {},
      },
      getters: {
        isLoading(state) {
          return state.loading;
        },
        getLoaderId(state) {
          return state.loaderId;
        },
        isProcessing(state) {
          return state.processing;
        },
        isAutoPositionProcessing(state) {
          return state.autoProcessing;
        },
      },
      mutations: {
        SET_DRAWER(state, payload) {
          state.drawer = payload
        },
        setLoading(state, payload) {
          state.loading = payload.loading;
          state.loaderId = payload.loaderId;
        },
        setProcessing(state, payload) {
          state.processing = payload;
        },
        setAutoPositionProcessing(state, payload) {
          state.autoProcessing = payload;
        },
        setUpdatedData(state, data) {
          state.updatedData = data;
        },
      },
      actions: {
        setLoading({ commit }, payload) {
          commit('setLoading', payload);
        },
        setProcessing({ commit }, payload) {
          commit('setProcessing', payload);
        },
        setAutoPositionProcessing({ commit }, payload) {
          commit('setAutoPositionProcessing', payload);
        },
        updateData({ commit }, data) {
          commit('setUpdatedData', data);
        },
      }
})


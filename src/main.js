import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'
import store from "./store";
// import mitt from 'mitt';
import Alert from "./commons/Alert.js";
import { FilteringOperators } from "@/commons/enums";
import VueTelInput from 'vue-tel-input';
import 'vue-tel-input/vue-tel-input.css';

loadFonts()

const app = createApp(App)
  .use(router)
  .use(vuetify)
  .use(store)
  .use(VueTelInput);

app.config.globalProperties.Alert = Alert;
app.config.globalProperties.FilteringOperators = FilteringOperators;

app.mount('#app')

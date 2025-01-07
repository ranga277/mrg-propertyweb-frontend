<template>
  <v-app>
    <!-- <v-app-bar density="compact" :elevation="0" border="sm">
      <template v-slot:prepend>
        <v-app-bar-nav-icon></v-app-bar-nav-icon>
      </template>

      <v-app-bar-title>Photos</v-app-bar-title>

      <template v-slot:append>
        <v-btn icon="mdi-dots-vertical"></v-btn>
      </template>
    </v-app-bar> -->
    <NotificationAlerts />
    <SideBar />
    <v-main>
      <!-- <v-container> -->
      <div class="router-wrapper">
        <v-overlay
          :model-value="isProcessing"
          class="align-center justify-center"
          persistent
        >
          <v-progress-circular
            :color="primaryBtnColor"
            indeterminate
            size="64"
          ></v-progress-circular>
        </v-overlay>
        <router-view :key="this.$route.path" />
      </div>
      <!-- <SetTargetGroupDialog
        :showSetTargetGroup="showSetTargetGroup"
        @close-dialog-set-target-group="targetGroupDialogClose"
      /> -->
    </v-main>
  </v-app>
</template>
<script>
// import HelloWorld from './components/HelloWorld.vue'
import NotificationAlerts from "./components/alerts/NotificationAlerts.vue";
// import SetTargetGroupDialog from "./components/alerts/SetTargetGroupDialog.vue";
import "vue3-toastify/dist/index.css";
import NotificationToast from "@/commons/NotificationToast";
import SideBar from "./components/SideBar.vue";
import { mapGetters } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
// import Service from "@/services/api.service";

export default {
  name: "App",

  components: {
    // HelloWorld,
    NotificationAlerts,
    // SetTargetGroupDialog,
    SideBar,
  },

  data: () => ({
    primaryBtnColor: ColorVariables.mainTxtColor,
    showSetTargetGroup: false,
    notificationToast: new NotificationToast(),

    //
  }),
  computed: {
    ...mapGetters(["isProcessing"]),
  },
  methods: {
    targetGroupSet() {
      this.showSetTargetGroup = true;
    },
    targetGroupDialogClose() {
      this.showSetTargetGroup = false;
    },
    //  initializeGapi() {
    //   Service.init(
    //     () => {
    //       console.log("GAPI initialized successfully");
    //       Service.signIn(
    //         () => console.log("Signed in to google success"),
    //         (error) => console.error("Sign-in error:", error)
    //       );
    //     },
    //     (error) => console.error("Error initializing GAPI:", error)
    //   );
    // },
  },

  mounted() {
    this.notificationToast.startListenToast();
    // this.initializeGapi();
  },

  beforeUnmount() {
    // this.removeWebsocketConnection();
    this.notificationToast.stopListenToast();
  },
};
</script>
<style>
@import "~vuetify/dist/vuetify.min.css";

.profile-btn {
  border: 1px solid #e0e0e0;
  border-radius: 25px;
  /* padding-left: 8px;
  padding-right: 8px; */
}
</style>

<style lang="scss">
@import "./assets/styles/theme.scss";
</style>

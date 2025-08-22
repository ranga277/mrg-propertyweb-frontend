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
      <v-dialog v-model="showConfirm" persistent max-width="400">
        <v-card>
          <v-card-title class="text-h6">Unsaved Changes</v-card-title>
          <v-card-text>
            There are unsaved changes. Do you wish to continue?
          </v-card-text>
          <v-card-actions>
            <v-spacer />
            <v-btn text color="primary" @click="discardChanges">Discard</v-btn>
            <v-btn text color="primary" @click="saveChanges">Save</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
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
import EventBus from "@/commons/EventBus";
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
    isUnsaved: false,
    showConfirm: false,
    promotionEl: null,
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
    handleClickOutside(e) {
    if (!this.promotionEl) return;

    const clickedInside = this.promotionEl.contains(e.target);

    //  If the click was inside, just return
    if (clickedInside) {
      return;
    }

    // Only trigger dialog when clicked outside
    if (this.isUnsaved) {
      //this.showConfirm = true;
    }
  },
    saveChanges() {
      EventBus.emit("save-changes", true);
      this.showConfirm = false;
    },
    discardChanges() {
      EventBus.emit("cancel-changes", true);
      this.showConfirm = false;
    },
    closeDialog() {
      this.showConfirm = false;
    },
    handleUnsaved(value) {
      this.isUnsaved = value;
    },
  },

  mounted() {
    this.notificationToast.startListenToast();
    document.addEventListener("click", this.handleClickOutside, true);
    EventBus.on("Unsaved-changes", this.handleUnsaved);
    EventBus.on("promotion-mounted", (el) => {
      this.promotionEl = el;
    });
    EventBus.on("promotion-unmounted", () => {
      this.promotionEl = null;
    });
    // this.initializeGapi();
  },

  beforeUnmount() {
    // this.removeWebsocketConnection();
    this.notificationToast.stopListenToast();
    document.removeEventListener("click", this.handleClickOutside, true);
    EventBus.off("Unsaved-changes", this.handleUnsaved);
    EventBus.off("promotion-mounted");
    EventBus.off("promotion-unmounted");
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

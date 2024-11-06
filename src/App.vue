<template>
  <v-app>
    <NotificationAlerts />
    <v-navigation-drawer
      v-model="drawer"
      permanent
      width="306"
      v-if="getUser != null"
    >
      <div
        style="display: flex; justify-content: center; padding: 20px 50px"
        class="flash-container"
      >
        <v-img src="@/assets/bimsaraLogo.svg" class="image-flash"></v-img>
        <div class="flash-overlay"></div>
      </div>

      <v-divider class="mb-3"></v-divider>

      <v-list density="compact" nav v-model="selectedNav">
        <div v-for="(item, idx) in navigationItems" :key="idx">
          <v-list-item
            class="mb-3 sidebar-item-border-class"
            v-if="checkUserPermissions(item.permission)"
            @click="navigationItemSelected(item)"
            :active="item.value == selectedNav ? true : false"
            :prepend-icon="item.prependIcon"
            :title="item.title"
            :value="item.value"
            :append-icon="item.appendIcon"
            :color="item.activeColor"
            :base-color="item.baseColor"
          >
            <template v-slot:title="props">
              <span style="font-size: 17px; font-weight: bold">{{
                props.title
              }}</span>
            </template>
          </v-list-item>
        </div>
      </v-list>
      <template v-slot:append>
        <div style="display: flex; justify-content: center">
          <div
            class="pa-2 mb-4 main-bg-color-class"
            style="
              display: flex;
              justify-content: center;
              gap: 15px;
              width: 80%;
              color: white;
              align-items: center;
              border-radius: 10px;
              cursor: pointer;
            "
          >
            <v-avatar>
              <v-img
                alt="Avatar"
                src="https://avatars0.githubusercontent.com/u/9064066?v=4&s=460"
              ></v-img>
            </v-avatar>
            <div>
              <div>User Profile</div>
              <div>{{ getUser != null ? getUser.username : "---" }}</div>
            </div>
            <v-icon>mdi-dots-vertical</v-icon>
          </div>
        </div>
        <div style="display: flex; justify-content: center" class="mb-4">
          <v-btn
            width="80%"
            :color="secondaryBtnColor"
            variant="outlined"
            @click="signOutClicked"
            >Sign Out</v-btn
          >
        </div>
      </template>
    </v-navigation-drawer>
    <v-main>
      <!-- <v-container> -->
      <div class="router-wrapper">
        <v-overlay
          :model-value="isProcessing"
          class="align-center justify-center"
          persistent
        >
          <v-progress-circular
            color="#001d5a"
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
import { mapGetters, mapActions } from "vuex";
import EventBus from "./commons/EventBus";
import "vue3-toastify/dist/index.css";
import { UserRoleEnums } from "./commons/enums";
import CommonFunctions from "./commons/CommonFunctions";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import NotificationToast from "@/commons/NotificationToast";

export default {
  name: "App",

  components: {
    // HelloWorld,
    NotificationAlerts,
    // SetTargetGroupDialog,
  },

  data: () => ({
    primaryBtnColor: ColorVariables.mainTxtColor,
    secondaryBtnColor: ColorVariables.sidebarColor,
    drawer: true,
    rail: false,
    selectedNav: "Dashboard",
    showSetTargetGroup: false,
    notificationToast: new NotificationToast,
    navigationItems: [
      {
        title: "Dashboard",
        value: "Dashboard",
        prependIcon: "mdi-view-dashboard",
        appendIcon: "mdi-chevron-right",
        activeColor: "#19CAD0",
        baseColor: "#3A3A3A",
        redirect: "/",
        permission: [UserRoleEnums.SUPER_ADMIN],
      },
      {
        title: "Sellers",
        value: "Sellers",
        prependIcon: "mdi-arrow-right-bold-circle-outline",
        appendIcon: "mdi-chevron-right",
        activeColor: "#19CAD0",
        baseColor: "#3A3A3A",
        redirect: "/sellers",
        permission: [UserRoleEnums.SUPER_ADMIN],
      },
      {
        title: "Buyers",
        value: "Buyers",
        prependIcon: "mdi-check-decagram-outline",
        appendIcon: "mdi-chevron-right",
        activeColor: "#19CAD0",
        baseColor: "#3A3A3A",
        redirect: "/buyers",
        permission: [UserRoleEnums.SUPER_ADMIN],
      },
      {
        title: "Properties",
        value: "Properties",
        prependIcon: "mdi-account-group",
        appendIcon: "mdi-chevron-right",
        activeColor: "#19CAD0",
        baseColor: "#3A3A3A",
        redirect: "/properties",
        permission: [UserRoleEnums.SUPER_ADMIN],
      },
      {
        title: "Agents",
        value: "Agents",
        prependIcon: "mdi-shield-account",
        appendIcon: "mdi-chevron-right",
        activeColor: "#19CAD0",
        baseColor: "#3A3A3A",
        redirect: "/agents",
        permission: [UserRoleEnums.SUPER_ADMIN],
      },
      {
        title: "Staff",
        value: "Staff",
        prependIcon: "mdi-card-account-details",
        appendIcon: "mdi-chevron-right",
        activeColor: "#19CAD0",
        baseColor: "#3A3A3A",
        redirect: "/staff",
        permission: [UserRoleEnums.SUPER_ADMIN],
      },
      {
        title: "User Management",
        value: "User Management",
        prependIcon: "mdi-file-chart-outline",
        appendIcon: "mdi-chevron-right",
        activeColor: "#19CAD0",
        baseColor: "#3A3A3A",
        redirect: "/user_management",
        permission: [UserRoleEnums.SUPER_ADMIN],
      },
    ],
    //
  }),
  computed: {
    ...mapGetters([
      "getUser",
      "isProcessing",
      "getAccessToken",
      "getRefreshToken",
    ]),
  },
  methods: {
    ...mapActions([
      "setProcessing",
      "setAccessToken",
      "setUser",
      "setRefreshToken",
    ]),
    signOutClicked() {
      this.setUser(null);
      this.setAccessToken("");
      this.setRefreshToken("");
      this.selectedNav = "Dashboard";
      window.sessionStorage.setItem(
        "selectedTab",
        JSON.stringify(this.selectedNav)
      );
      this.$router.push("/login");
    },
    navigationItemSelected(item) {
      this.selectedNav = item.value;
      window.sessionStorage.setItem(
        "selectedTab",
        JSON.stringify(this.selectedNav)
      );
      this.$router.push(item.redirect);
    },
    targetGroupSet() {
      this.showSetTargetGroup = true;
    },
    targetGroupDialogClose() {
      this.showSetTargetGroup = false;
    },
    goToDefaultRoute() {
      this.selectedNav = "Dashboard";
      window.sessionStorage.setItem("selectedTab", JSON.stringify("Dashboard"));
      this.$router.push("/");
    },

    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
  },

  mounted() {
    this.notificationToast.startListenToast();
    EventBus.on("redirect-to-dashbaord-by-default", this.goToDefaultRoute);
  },

  beforeUnmount() {
    // this.removeWebsocketConnection();
    this.notificationToast.stopListenToast();
    EventBus.off("redirect-to-dashbaord-by-default", this.goToDefaultRoute);
  },

  created() {
    this.setProcessing(true);
    var isAuthenticated = false;
    if (
      this.getUser != null &&
      this.getAccessToken != "" &&
      this.getRefreshToken != ""
    ) {
      isAuthenticated = true;
      this.setProcessing(false);
    } else {
      isAuthenticated = false;
      this.setProcessing(false);
      this.$router.push("/login");
    }
    if (isAuthenticated) {
      if (window.sessionStorage.getItem("selectedTab")) {
        this.selectedNav = JSON.parse(
          window.sessionStorage.getItem("selectedTab")
        );
      } else {
        this.selectedNav = "Dashboard";
        window.sessionStorage.setItem(
          "selectedTab",
          JSON.stringify(this.selectedNav)
        );
      }
    }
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

<template>
  <!-- rail permanent -->
  <v-navigation-drawer
    v-model="drawer"
    app
    width="280"
    v-if="
      getUser != null &&
      getUserDetails != null &&
      $route.name &&
      $route.name != 'PublicURLPage'
    "
  >
    <div
      style="display: flex; justify-content: center; padding: 20px 50px"
      class="flash-container"
      v-if="!globals.API_URL.includes('propertyweb-api-s')"
    >
      <v-img src="@/assets/bimsaraLogo.svg" class="image-flash"></v-img>
      <div class="flash-overlay"></div>
    </div>

    <v-divider class="mb-3"></v-divider>
    <v-list density="compact" nav v-model:opened="openedGroups">
      <div v-for="(item, i) in navigationItems" :key="i">
        <v-list-item
          class="mb-3 sidebar-item-border-class"
          v-if="checkUserPermissions(item.permission) && !item.subLinks"
          @click="navigationItemSelected(item)"
          :active="item.value == selectedNav.name ? true : false"
          :prepend-icon="item.prependIcon"
          active-class="main-item-active-class"
          :title="
            item.title == 'Sellers'
              ? getTitle(item.title)
              : item.title == 'Buyers'
              ? getBuyerTitle(item.title)
              : item.title
          "
          :value="item.value"
          :append-icon="item.appendIcon"
        >
          <template v-slot:title="props">
            <span style="font-size: 15px; font-weight: bold">{{
              props.title
            }}</span>
          </template></v-list-item
        >
        <v-list-group
          v-else-if="checkUserPermissions(item.permission) && item.subLinks"
          class="mb-3 sidebar-item-border-class"
          :value="item.value"
          active-class="main-item-active-class"
        >
          <template v-slot:activator="{ props }">
            <v-list-item
              class="ma-0"
              v-bind="props"
              :active="item.value == selectedNav.sublink ? true : false"
              active-class="main-item-active-class"
              :prepend-icon="item.prependIcon"
              :title="item.title"
              :value="item.value"
              :collapse-icon="item.collapseIcon"
              :expand-icon="item.expandIcon"
              variant="tonal"
            >
              <template v-slot:title="props">
                <span style="font-size: 15px; font-weight: bold">{{
                  props.title
                }}</span>
              </template>
            </v-list-item>
          </template>
          <v-list-item-title
            v-for="itemdetail in item.subLinks"
            :key="itemdetail.title"
          >
            <template v-if="itemdetail">
              <v-list-item
                class="mt-1 sidebar-subitem-border-class"
                :active="itemdetail.value == selectedNav.name ? true : false"
                @click="navigationItemSelected(itemdetail, item.value)"
                :prepend-icon="itemdetail.prependIcon"
                active-class="sub-item-active-class"
                :title="itemdetail.title"
                :value="itemdetail.value"
                :append-icon="itemdetail.appendIcon"
              >
                <template v-slot:title="props">
                  <span style="font-size: 15px; font-weight: bold">{{
                    props.title
                  }}</span>
                </template>
              </v-list-item>
            </template>
          </v-list-item-title>
        </v-list-group>
      </div>
      <!-- {{ openedGroups }} -->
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
          "
        >
          <v-avatar
  :color="getAvatarColor(getUser.username)"
  @click="goToAccount"
  class="clickable-avatar"
>
  <span class="white--text">
    {{ getInitials(getUser.username) }}
  </span>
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
          @click="handleGoogleSignOut"
          >Sign Out</v-btn
        >
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { StaffTypesEnums, UserRoleEnums, UserTypeEnums } from "@/commons/enums";
import { mapGetters, mapActions } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import EventBus from "@/commons/EventBus";
import Service from "@/services/api.service";
import globals from "@/globals";

export default {
  data() {
    return {
      globals,
      primaryBtnColor: ColorVariables.mainTxtColor,
      secondaryBtnColor: ColorVariables.sidebarColor,
      drawer: true,
      rail: false,
      navigationItems: [
        {
          title: "Dashboard",
          value: "Dashboard",
          prependIcon: "mdi-view-dashboard",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/",
          permission: [
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
          ],
        },
        {
          title: "Sellers",
          value: "Sellers",
          prependIcon: "mdi-arrow-right-bold-circle-outline",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/sellers",
          permission: [
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
          ],
        },
        {
          title: "Buyers",
          value: "Buyers",
          prependIcon: "mdi-check-decagram-outline",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/buyers",
          permission: [
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
            UserRoleEnums.STAFF,
          ],
        },
        {
          title: "Properties",
          value: "Properties",
          prependIcon: "mdi-ballot",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/properties",
          permission: [
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
          ],
          collapseIcon: "mdi-account-up",
          expandIcon: "mdi-chevron-down",
          subLinks: [
            {
              title: "List",
              value: "List",
              prependIcon: "mdi-clipboard-list",
              appendIcon: "mdi-chevron-right",
              activeColor: "#19CAD0",
              baseColor: "#3A3A3A",
              redirect: "/properties",
              permission: [
                UserRoleEnums.STAFF,
                UserRoleEnums.BDE,
                UserRoleEnums.TC,
                UserRoleEnums.CEO,
                UserRoleEnums.MANAGER,
                UserRoleEnums.DATA_ENTRY,
                UserRoleEnums.FRANCHISEE,
              ],
            },
            {
              title: "Projects",
              value: "Projects",
              prependIcon: "mdi-text-box-multiple-outline",
              appendIcon: "mdi-chevron-right",
              activeColor: "#19CAD0",
              baseColor: "#3A3A3A",
              redirect: "/properties/projects",
              permission: [
                UserRoleEnums.STAFF,
                UserRoleEnums.BDE,
                UserRoleEnums.TC,
                UserRoleEnums.CEO,
                UserRoleEnums.MANAGER,
                UserRoleEnums.DATA_ENTRY,
                UserRoleEnums.FRANCHISEE,
              ],
            },
          ],
        },
        // {
        //   title: "Promotions",
        //   value: "Promotions",
        //   prependIcon: "mdi-wallet-giftcard",
        //   appendIcon: "mdi-chevron-right",
        //   activeColor: "#19CAD0",
        //   baseColor: "#3A3A3A",
        //   redirect: "/promotions",
        //   permission: [UserRoleEnums.SUPER_ADMIN],
        // },
        {
          title: "Franchisees",
          value: "Franchisees",
          prependIcon: "mdi-shield-account",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/agents",
          permission: [
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
          ],
        },
        {
          title: "Staff",
          value: "Staff",
          prependIcon: "mdi-card-account-details",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/staff",
          permission: [
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
          ],
        },
        {
          title: "User Management",
          value: "User Management",
          prependIcon: "mdi-file-chart-outline",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/user_management",
          permission: [
            UserRoleEnums.SUPER_ADMIN,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
          ],
        },
        {
          title: "Calendar",
          value: "Calendar",
          prependIcon: "mdi-calendar-month",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/calendar",
          permission: [
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
          ],
        },

        // {
        //   title: "Call Recordings",
        //   value: "Call Recordings",
        //   prependIcon: "mdi-phone",
        //   appendIcon: "mdi-chevron-right",
        //   activeColor: "#19CAD0",
        //   baseColor: "#3A3A3A",
        //   redirect: "/call_list",
        //   permission: [
        //     UserRoleEnums.CEO,
        //     UserRoleEnums.MANAGER,
        //     UserRoleEnums.BDE,
        //     UserRoleEnums.FRANCHISEE,

        //   ],
        // },
        {
          title: "Documents",
          value: "Documents",
          prependIcon: "mdi-file-document-outline",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/documents",
          permission: [
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
            UserRoleEnums.TC,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.STAFF,
            UserRoleEnums.SUPER_ADMIN,
          ],
        },
         {
          title: "Tasks Dashboard",
          value: "Tasks Dashboard",
          prependIcon: "mdi-clipboard-list",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: "/tasks",
          permission: [
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
          ],
          
        },
        {
          title: "Tasks",
          value: "Tasks",
          prependIcon: "mdi-clipboard-check",
          appendIcon: "mdi-chevron-right",
          activeColor: "#19CAD0",
          baseColor: "#3A3A3A",
          redirect: `/properties/${globals.TASK_CREATE_PROPERTY}/HOUSE?ActiveTab=TASKS`,
          permission: [
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
            UserRoleEnums.TC,
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.DATA_ENTRY,
            UserRoleEnums.FRANCHISEE,
          ],
        },
      ],
      selectedNav: {
        name: "Dashboard",
        sublink: "",
      },
      openedGroups: [],
    };
  },
  computed: {
    ...mapGetters([
      "getUser",
      "isProcessing",
      "getAccessToken",
      "getRefreshToken",
      "getUserDetails",
    ]),
  },
  methods: {
    ...mapActions([
      "setProcessing",
      "setAccessToken",
      "setUser",
      "setRefreshToken",
      "setUserDetails",
    ]),
    handleSignOut() {
      this.setUser(null);
      this.setAccessToken("");
      this.setRefreshToken("");
      this.setUserDetails(null);
      this.openedGroups = [];
      this.selectedNav = {
        name: "Dashboard",
        sublink: "",
      };
      window.sessionStorage.setItem(
        "selectedTab",
        JSON.stringify(this.selectedNav)
      );
      this.$router.push("/login");
    },
    handleGoogleSignOut() {
      Service.signOut(
        () => {
          console.log("Google Sign-out successful");
          this.handleSignOut();
        },
        (error) => {
          console.error("Sign-out error:", error);
        }
      );
    },
    navigationItemSelected(item, sublink = "") {
      if (
        this.selectedNav.name === item.value &&
        this.selectedNav.sublink === sublink &&
        sublink
      ) {
        return;
      }
      this.selectedNav = {
        name: item.value,
        sublink: sublink,
      };
      window.sessionStorage.setItem(
        "selectedTab",
        JSON.stringify(this.selectedNav)
      );
      this.$router.push(item.redirect);
    },
    goToDefaultRoute() {
      this.openedGroups = [];
      this.selectedNav = {
        name: "Dashboard",
        sublink: "",
      };
      window.sessionStorage.setItem(
        "selectedTab",
        JSON.stringify(this.selectedNav)
      );
      this.$router.push("/");
    },
    isActiveGroup(item) {
      return item.subLinks.some((sublink) => this.isActiveLink(sublink.route));
    },
    isActiveLink(routeName) {
      return this.currentRoute === routeName;
    },

    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    getTitle(title) {
      if (
        this.getUser &&
        (this.getUser.type == "AGENT" ||
          (this.getUser.type == "STAFF" &&
            this.getUser.roles.some((role) => role === StaffTypesEnums.BDE)))
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          return "Landlords";
        } else if (this.getUserDetails.transactionType == "SELL") {
          return "Sellers";
        } else {
          return title;
        }
      } else {
        return title;
      }
    },
    getBuyerTitle(title) {
      if (
        this.getUser &&
        (this.getUser.type == "AGENT" ||
          (this.getUser.type == "STAFF" &&
            this.getUser.roles.some((role) => role === StaffTypesEnums.BDE)))
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          return "Tenants";
        } else if (this.getUserDetails.transactionType == "SELL") {
          return "Buyers";
        } else {
          return title;
        }
      } else {
        return title;
      }
    },
    getInitials(name) {
      if (!name) return "?";
      const words = name.split(" ");
      if (words.length === 1) return words[0].charAt(0).toUpperCase();
      return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
    },

    getAvatarColor(name) {
      if (!name) return "grey";
      const colors = [
        "blue lighten-2",
        "green lighten-2",
        "teal lighten-2",
        "purple lighten-2",
        "indigo lighten-2",
        "cyan lighten-2",
        "pink lighten-2",
        "amber lighten-4", // softer yellow
      ];
      // Hash the name to a number and pick a color
      let hash = 0;
      for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
      }
      const index = Math.abs(hash) % colors.length;
      return colors[index];
    },
    goToAccount() {
      if (this.getUser.type == UserTypeEnums.STAFF) {
        this.$router.push("/staff/" + this.getUser.id);
        this.selectedNav = {
          name: "Staff",
          sublink: "",
        };
        window.sessionStorage.setItem(
          "selectedTab",
          JSON.stringify(this.selectedNav)
        );
      } else {
        this.$router.push("/agents/" + this.getUser.id);
        this.selectedNav = {
          name: "Franchisees",
          sublink: "",
        };
        window.sessionStorage.setItem(
          "selectedTab",
          JSON.stringify(this.selectedNav)
        );
      }
    },
  },
  mounted() {
    EventBus.on("redirect-to-dashbaord-by-default", this.goToDefaultRoute);
  },

  beforeUnmount() {
    EventBus.off("redirect-to-dashbaord-by-default", this.goToDefaultRoute);
  },
  created() {
    this.setProcessing(true);
    var isAuthenticated = false;
    if (
      this.getUser != null &&
      this.getAccessToken != "" &&
      this.getRefreshToken != "" &&
      this.getUserDetails != null
    ) {
      isAuthenticated = true;
      this.setProcessing(false);
    } else {
      isAuthenticated = false;
      this.setProcessing(false);
      if (window.location.hash.includes("#/public/") == false)
        this.$router.push("/login");
    }
    if (isAuthenticated) {
      if (window.sessionStorage.getItem("selectedTab")) {
        this.selectedNav = JSON.parse(
          window.sessionStorage.getItem("selectedTab")
        );
        if (this.selectedNav.sublink) {
          this.openedGroups.push(this.selectedNav.sublink);
        } else this.openedGroups = [];
      } else {
        this.openedGroups = [];
        this.selectedNav = {
          name: "Dashboard",
          sublink: "",
        };
        window.sessionStorage.setItem(
          "selectedTab",
          JSON.stringify(this.selectedNav)
        );
      }
    }
  },
};
</script>

<style scoped>
.clickable-avatar {
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.clickable-avatar:hover {
  transform: scale(1.05);          /* subtle enlarge */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3); /* subtle shadow */
}

</style>
<template>
  <v-row
    class="mx-0 mb-0 px-3 mt-2 py-2 main-v-card-border-color-class align-center"
    style="
      padding-top: 5px;
      font-weight: bold;
      flex: 0;
      border-radius: 10px;
      background-color: white;
    "
  >
    <div
      style="
        display: grid;
        grid-template-columns: 25% 10%;
        gap: 3%;
        width: 100%;
      "
    >
      <div style="display: flex; gap: 3%; align-items: center">
        <div>State</div>
        <div>:</div>
        <div
          style="
            font-size: 15px;
            border-radius: 10px;
            min-width: 40%;
            text-align: center;
          "
          class="py-1 px-3 ready-to-sell-status-preview"
        >
          <v-icon>mdi-circle-small</v-icon>
          {{
            Object.keys(statusObj).length > 0
              ? statusObj.currentStatus.label
              : "---"
          }}
        </div>
      </div>
      <v-btn
        v-if="
          checkUserPermissions([
            UserRoleEnums.CEO,
            UserRoleEnums.MANAGER,
            UserRoleEnums.FRANCHISEE,
            UserRoleEnums.STAFF,
            UserRoleEnums.BDE,
          ])
        "
        variant="outlined"
        style="
          font-weight: 600;
          display: flex;
          background-color: #556b78;
          color: white;
          border-radius: 10px;
        "
        @click.stop="showStateChangeDrawer = !showStateChangeDrawer"
        >Change
      </v-btn>
    </div>
  </v-row>
  <StateChangeDrawer
    :showStateChangeDrawer="showStateChangeDrawer"
    :statusObj="statusObj"
    :itemId="itemId"
    :stateChangeType="stateChangeType"
    @close-navigation-drawer-emitted="closeNavigation"
    @refresh-statuses-emitted="refreshStatuses"
  />
</template>

<script>
import StateChangeDrawer from "@/components/StateChangeDrawer.vue";
import Service from "@/services/api.service";
import { mapGetters } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import {
  AgentStatusEnums,
  BuyerStatusEnums,
  SellerStatusEnums,
  StaffStatusEnums,
  UserRoleEnums,
} from "@/commons/enums";

export default {
  data() {
    return {
      UserRoleEnums,
      showStateChangeDrawer: false,
      statusObj: {},
    };
  },
  computed: {
    ...mapGetters(["getUser"]),
  },
  components: {
    StateChangeDrawer,
  },
  emits: ["refresh-status-changes-emitted"],
  props: {
    stateChangeType: String,
    item: Object,
    itemId: String,
  },
  //   watch: {
  //     item: function (val) {
  //       if (Object.keys(val).length > 0) {
  //         console.log(val);
  //       }
  //     },
  //   },
  methods: {
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    closeNavigation() {
      this.showStateChangeDrawer = false;
      //   this.statusObj = {};
    },
    refreshStatuses() {
      this.getData();
      this.$emit("refresh-status-changes-emitted");
    },
    getSellerPermissionStatuses() {
      const options = {
        id: this.itemId,
        data: {},
      };

      Service.getSellerPermissionStatuses(
        options,
        (response) => {
          if (response.data.otherStatuses.length > 0) {
            response.data.otherStatuses.forEach((element) => {
              if (element.value == SellerStatusEnums.ACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                ];
              } else if (element.value == SellerStatusEnums.INACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.STAFF,
                ];
              } else if (element.value == SellerStatusEnums.REGISTERED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                ];
              }
            });
          }
          this.statusObj = response.data;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getBuyerPermissionStatuses() {
      const options = {
        id: this.itemId,
        data: {},
      };

      Service.getBuyerPermissionStatuses(
        options,
        (response) => {
          if (response.data.otherStatuses.length > 0) {
            response.data.otherStatuses.forEach((element) => {
              if (element.value == BuyerStatusEnums.ACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                ];
              } else if (element.value == BuyerStatusEnums.BUYER_ENGAGED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                ];
              } else if (element.value == BuyerStatusEnums.INACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == BuyerStatusEnums.REGISTERED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                  UserRoleEnums.DATA_ENTRY,
                ];
              }
            });
          }
          this.statusObj = response.data;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getAgentPermissionStatuses() {
      const options = {
        id: this.itemId,
        data: {},
      };

      Service.getAgentPermissionStatuses(
        options,
        (response) => {
          if (response.data.otherStatuses.length > 0) {
            response.data.otherStatuses.forEach((element) => {
              if (element.value == AgentStatusEnums.NEW_AGREEMENT_SIGNED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (
                element.value == AgentStatusEnums.AGREEMENT_TERMINATED
              ) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == AgentStatusEnums.INACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == AgentStatusEnums.REGISTERED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == AgentStatusEnums.ACTIVE_F_L1) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == AgentStatusEnums.ACTIVE_F_L2) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              }
            });
          }
          this.statusObj = response.data;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getStaffPermissionStatuses() {
      const options = {
        id: this.itemId,
        data: {},
      };

      Service.getStaffPermissionStatuses(
        options,
        (response) => {
          if (response.data.otherStatuses.length > 0) {
            response.data.otherStatuses.forEach((element) => {
              if (element.value == StaffStatusEnums.REMOVE_FROM_SERVICE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == StaffStatusEnums.ACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == StaffStatusEnums.INACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.STAFF,
                ];
              } else if (element.value == StaffStatusEnums.REGISTERED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              } else if (element.value == StaffStatusEnums.RETIRE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                ];
              }
            });
          }
          this.statusObj = response.data;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getPropertyPermissionStatuses() {
      const options = {
        id: this.itemId,
        data: {},
      };

      Service.getPropertyPermissionStatuses(
        options,
        (response) => {
          this.statusObj = response.data;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    getData() {
      switch (this.stateChangeType) {
        case "SELLERS":
          this.getSellerPermissionStatuses();
          break;

        case "BUYERS":
          this.getBuyerPermissionStatuses();
          break;
        case "AGENTS":
          this.getAgentPermissionStatuses();
          break;

        case "STAFF":
          this.getStaffPermissionStatuses();
          break;
        case "PROPERTY":
          this.getPropertyPermissionStatuses();
          break;

        default:
          break;
      }
    },
  },
  created() {
    this.getData();
  },
};
</script>

<style>
</style>
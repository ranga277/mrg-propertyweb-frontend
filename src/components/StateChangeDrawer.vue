<template>
  <v-navigation-drawer
    v-model="drawer"
    temporary
    persistent
    location="right"
    class="customNavigationDrawer navigation-drawer-background-class"
    width="400"
    style="display: flex; flex-direction: column"
  >
    <v-row
      class="rowContainerWrapper pa-2"
      style="
        display: flex;
        gap: 10px;
        flex: 0;
        align-items: center;
        font-weight: bold;
        border-bottom: 1px solid #cbcbcb;
      "
    >
      <v-icon @click="closeNavigation"> mdi-close </v-icon>
      <div class="main-txt-color-class" style="font-size: 18px">
        Change State
      </div>
    </v-row>
    <v-divider style="flex: 0"></v-divider>
    <div class="pa-4" style="flex: 1 0 auto; overflow-y: auto; height: 100px">
      <div class="mb-2" style="font-weight: bold">Current State:</div>
      <v-card
        style="font-size: 18px; border-radius: 20px"
        class="px-2 py-1 mb-2 ready-to-sell-status-preview"
      >
        <v-icon>mdi-circle-small</v-icon>
        {{
          Object.keys(statusObj).length > 0
            ? statusObj.currentStatus.label
            : "---"
        }}
      </v-card>
      <div class="mb-2" style="font-weight: bold">Change State to:</div>
      <div
        v-if="
          Object.keys(statusObj).length > 0 &&
          statusObj.otherStatuses.length > 0
        "
      >
        <v-card
          :disabled="
            !item.hasPermission ||
            checkUserPermissions(item.rolesPermission) == false
          "
          v-for="(item, idx) in getStatusesWithoutCurrentState(
            statusObj.otherStatuses,
            statusObj.currentStatus
          )"
          :key="idx"
          style="font-size: 18px; border-radius: 20px"
          class="px-2 py-1 ready-to-sell-status-preview mb-3"
          :class="
            !item.hasPermission ||
            checkUserPermissions(item.rolesPermission) == false
              ? 'disabled-class'
              : selectedStatus &&
                JSON.stringify(selectedStatus) == JSON.stringify(item)
              ? 'selected-status-class'
              : ''
          "
          @click="statusSelectedFunc(item)"
        >
          <v-icon>mdi-circle-small</v-icon>
          {{ item.label }}
        </v-card>
      </div>
    </div>
    <div
      class="pa-3 list-wrapper-background-color"
      style="border-top: 1px solid #cbcbcb"
    >
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 5%;
        "
      >
        <v-btn
          variant="outlined"
          :color="btnColor"
          width="200px"
          style="background-color: white; font-weight: bold"
          :disabled="Object.keys(selectedStatus).length == 0"
          @click="saveChanges"
          >Save Changes</v-btn
        >
      </div>
    </div>
    <!-- {{ selectedStatus }} -->
  </v-navigation-drawer>
  <v-dialog v-model="showDialog" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Seller name is empty! Please update it to continue
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeDialog"
          >
            OK
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      drawer: false,
      btnColor: ColorVariables.mainBtnColor,
      selectedStatus: {},
      showDialog: false,
    };
  },
  props: {
    showStateChangeDrawer: Boolean,
    statusObj: Object,
    stateChangeType: String,
    itemId: String,
  },
  watch: {
    showStateChangeDrawer: function (val) {
      if (val) {
        this.selectedStatus = {};
        this.drawer = true;
      }
    },
  },
  emits: ["close-navigation-drawer-emitted", "refresh-statuses-emitted"],
  computed: {
    ...mapGetters(["getUser"]),
  },
  methods: {
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    getStatusesWithoutCurrentState(states, currentState) {
      var filteredData = [];
      if (states.length > 0) {
        filteredData = states.filter((x) => x.label != currentState.label);
      }
      return filteredData;
    },
    saveChanges() {
      switch (this.stateChangeType) {
        case "SELLERS":
          this.setSellerStatus();
          break;

        case "BUYERS":
          this.setBuyerStatus();
          break;
        case "AGENTS":
          this.setAgentStatus();
          break;
        case "STAFF":
          this.setStaffStatus();
          break;
        // case "PROPERTY":
        //   this.setPropertyStatus();
        //   break;

        default:
          break;
      }
    },
    setPropertyStatus() {
      const options = {
        id: this.itemId,
        data: {
          status: this.selectedStatus.value,
        },
      };

      Service.setPropertyStatus(
        options,
        (response) => {
          if (response) {
            this.$emit("refresh-statuses-emitted");
            this.Alert.success("Status changed successfully!", false);
            EventBus.emit(
              "property-status-change-emitted",
              this.selectedStatus.value
            );
            this.closeNavigation();
          }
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
    setSellerStatus() {
      const options = {
        id: this.itemId,
        data: {
          status: this.selectedStatus.value,
        },
      };

      Service.setSellerStatus(
        options,
        (response) => {
          if (response) {
            this.$emit("refresh-statuses-emitted");
            this.Alert.success("Status changed successfully!", false);
            this.closeNavigation();
          }
        },
        (error) => {
          if (error.response.data.fault.code == 515) {
            this.showDialog = true;
          } else {
            this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          }
        }
      );
    },
    setBuyerStatus() {
      const options = {
        id: this.itemId,
        data: {
          status: this.selectedStatus.value,
        },
      };

      Service.setBuyerStatus(
        options,
        (response) => {
          if (response) {
            this.$emit("refresh-statuses-emitted");
            this.Alert.success("Status changed successfully!", false);
            this.closeNavigation();
          }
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
    setAgentStatus() {
      const options = {
        id: this.itemId,
        data: {
          status: this.selectedStatus.value,
        },
      };

      Service.setAgentStatus(
        options,
        (response) => {
          if (response) {
            this.$emit("refresh-statuses-emitted");
            this.Alert.success("Status changed successfully!", false);
            this.closeNavigation();
          }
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
    setStaffStatus() {
      const options = {
        id: this.itemId,
        data: {
          status: this.selectedStatus.value,
        },
      };

      Service.setStaffStatus(
        options,
        (response) => {
          if (response) {
            this.$emit("refresh-statuses-emitted");
            this.Alert.success("Status changed successfully!", false);
            this.closeNavigation();
          }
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
    statusSelectedFunc(item) {
      this.selectedStatus = item;
    },
    closeNavigation() {
      this.drawer = false;
      this.selectedStatus = {};
      this.$emit("close-navigation-drawer-emitted", this.drawer);
    },
    closeDialog() {
      this.showDialog = false;
      this.closeNavigation();
    },
  },
};
</script>
<style scoped>
.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>
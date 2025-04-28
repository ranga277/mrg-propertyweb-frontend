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
        Communication Trial
      </div>
    </v-row>
    <v-divider style="flex: 0"></v-divider>
    <div class="pa-4" style="flex: 1 0 auto; overflow-y: auto; height: 100px">
      <div class="mb-2" style="font-weight: bold">Receiver</div>
            <v-text-field
              class="custom-error-field mb-3"
              hide-details
              variant="outlined"
              density="compact"
              v-model="receiverEmail"
              placeholder="Add the email"
              required
              
            >
            </v-text-field>
      <div class="mb-2" style="font-weight: bold">Comment</div>
      <v-textarea
                    type="text"
                    placeholder="Type your comment here..."
                    v-model="comment"
                    density="compact"
                    rows="2"
                    variant="outlined"
                    hide-details
                  ></v-textarea>
      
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
          :disabled="receiverEmail == '' || comment == ''"
          @click="saveChanges"
          >Send</v-btn
        >
      </div>
    </div>
    <!-- {{ selectedStatus }} -->
  </v-navigation-drawer>
  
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
      receiverEmail: "",
      comment: ""
    };
  },
  props: {
    showAddToCommunicationTrailDrawer: Boolean,
  },
  watch: {
    showAddToCommunicationTrailDrawer: function (val) {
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
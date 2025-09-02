<template>
  <div
    v-if="activeTab === tabType.STATE_CHANGE"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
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
      v-if="hasEditPropertyAccess(propertyDetailObj)"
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
  </div>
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
  <v-dialog v-model="showDialogInactive" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Seller is not Active! Please update it to continue
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeDialogInactive"
          >
            OK
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <v-dialog v-model="showDialogNoAddressAssessmentNo" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col class="colContainerWrapper d-flex pt-2" style="flex: 0">
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Property assessment no. is empty! Please update it to continue
        </div>
        <div class="mb-2" style="display: flex">
          <span style="font-weight: bold; padding-right: 2px">Note: </span>
          Please also check the following list.
        </div>
        <div style="display: flex; flex-direction: column">
          <span>Commission Agreement Status</span>
          <span>Property Inspection Status</span>
          <!-- <span>Property Grade</span> -->
          <span
            v-if="
              propertyDetailObj.propertyClass == PropertyTypeEnums.LAND ||
              propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
            "
            >Assessment Number</span
          >
          <span
            v-if="
              propertyDetailObj.propertyClass == PropertyTypeEnums.LAND ||
              propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
            "
            >Location Verified</span
          >
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeDialogNoAddressAssessmentNo"
          >
            OK
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <v-dialog v-model="showDialogPropertyStatus" max-width="368px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col class="colContainerWrapper d-flex pt-2" style="flex: 0">
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          {{ propertyStatusFaultMsg }} Please update it to continue
        </div>
        <div class="mb-2" style="display: flex">
          <span style="font-weight: bold; padding-right: 2px">Note: </span>
          Please also check the following list.
        </div>
        <div style="display: flex; flex-direction: column">
          <span>Commission Agreement Status</span>
          <span>Property Inspection Status</span>
          <!-- <span>Property Grade</span> -->
          <span
            v-if="
              propertyDetailObj.propertyClass == PropertyTypeEnums.LAND ||
              propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE
            "
            >Assessment Number</span
          >
          <span
            v-if="
              propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
            "
            >Unit Number</span
          >
          <span>Location Verified</span>
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeDialogPropertyStatus"
          >
            OK
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <v-dialog v-model="getInactiveReasonDialog" max-width="568px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col class="colContainerWrapper d-flex pt-2" style="flex: 0">
        <div
          class="mb-0"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Reason to Inactive
        </div>
        <v-card-text class="mt-0 pb-0">
          <v-form ref="addItemRef">
            <v-container>
              <v-text-field class="custom-error-field" hide-details variant="outlined" density="compact"
                v-model="inactiveReason" placeholder="Enter reason" required :rules="[(v) => !!v || '*Required']">
              </v-text-field>
            </v-container>
          </v-form>
        </v-card-text>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
          :disabled="inactiveReason === ''"
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="saveInactiveReason"
          >
            Save
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <!-- <v-dialog :retain-focus="false" v-model="getInactiveReasonDialog" persistent max-width="500">
      <v-card>
        <v-toolbar color="primaryColor" density="compact" :flat="true">
          <v-toolbar-title>Notify Agent</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-btn icon="mdi-close" @click="closeNotifyAgentDialog"></v-btn>
        </v-toolbar>
        <v-card-text class="mt-4 pb-0">
          <v-form ref="addItemRef">
            <v-container>
              <div>Agent’s Email</div>
              <v-text-field class="custom-error-field" hide-details variant="outlined" density="compact"
                v-model="agentEmail" placeholder="Enter name" required :rules="[(v) => !!v || '*Required', emailRule]">
              </v-text-field>
            </v-container>
          </v-form>
        </v-card-text>

        <v-card-actions class="px-9 pb-4 mt-5">
          <v-btn color="#B12721" width="200px" class="px-4" variant="outlined" rounded @click="cancelNotifyAgentDialog">
            Cancel
          </v-btn>
          <v-spacer></v-spacer>
          <v-btn color="#B12721" class="px-4" width="200px" variant="flat" rounded @click="saveChangesEmail"
            :disabled="!isValidEmail(agentEmail) || !isGoogleLoggedIn">
            Send
          </v-btn>
        </v-card-actions>
      </v-card>
  </v-dialog> -->
  <LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="loading" />
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { mapGetters } from "vuex";
import CommonFunctions from "@/commons/CommonFunctions";
import {
  PropertyStatusEnums,
  PropertyTypeEnums,
  UserRoleEnums,
} from "@/commons/enums";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {
  data() {
    return {
      PropertyTypeEnums,
      btnColor: ColorVariables.mainBtnColor,
      selectedStatus: {},
      statusObj: {},
      showDialog: false,
      showDialogInactive: false,
      showDialogNoAddressAssessmentNo: false,
      showDialogPropertyStatus: false,
      propertyStatusFaultMsg: null,
      getInactiveReasonDialog: false,
      inactiveReason: "",
      loading: false,
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    isPublic: Boolean,
    isBuyerRequirementMode: Boolean,
  },
  components: {
    LoadingComponent
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0 && !this.isPublic) {
        this.getPropertyPermissionStatuses(val.pid);
      }
    },
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    hasEditPropertyAccess(propertyDetailObj) {
      if (
        Object.keys(propertyDetailObj).length > 0 &&
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        if (this.getUserDetails.transactionType == "RENT") {
          if (propertyDetailObj.rentAgentId == this.getUser.id) {
            return true;
          } else {
            return false;
          }
        } else if (this.getUserDetails.transactionType == "SELL") {
          if (propertyDetailObj.sellAgentId == this.getUser.id) {
            return true;
          } else {
            return false;
          }
        }
      } else {
        if (Object.keys(propertyDetailObj).length > 0) {
          return true;
        } else {
          return false;
        }
      }
    },
    closeNavigationDrawer() {
      this.selectedStatus = {};
      this.statusObj = {};
    },
    statusSelectedFunc(item) {
      this.selectedStatus = item;
    },
    getStatusesWithoutCurrentState(states, currentState) {
      var filteredData = [];
      if (states.length > 0) {
        filteredData = states.filter((x) => x.label != currentState.label);
      }
      return filteredData;
    },

    saveChanges() {
      console.log(
        "TRY CHANGE STATUS TO",
        this.selectedStatus.value,
        this.propertyDetailObj.propertyInspectionStatus
      );

      if (this.selectedStatus.value === "READY_TO_SELL") {
        if (this.propertyDetailObj.propertyInspectionStatus === "Required") {
          this.propertyStatusFaultMsg = "Property inspection status is required."
          this.showDialogPropertyStatus = true;
        } else if (this.propertyDetailObj.exclusive &&
          (!this.propertyDetailObj.uniqueSellingProposition ||
          !this.propertyDetailObj.technicalBrandedFeatures ||
          !this.propertyDetailObj.aestheticDesignFeatures ||
          !this.propertyDetailObj.inspectionArrangements)
        ) {
          this.propertyStatusFaultMsg = "Promotional and Advertising Data is missing."
          this.showDialogPropertyStatus = true;
        } else {
          this.setPropertyStatus();
        }
      } else if (this.selectedStatus.value === PropertyStatusEnums.INACTIVE) {
          
          this.setPropertyStatus();
          this.getInactiveReasonDialog = true;
      } else {
        this.setPropertyStatus();
      }
    },
    setPropertyStatus() {
      const options = {
        id: this.propertyDetailObj.pid,
        data: {
          status: this.selectedStatus.value,
        },
      };

      Service.setPropertyStatus(
        options,
        (response) => {
          if (response) {
            this.Alert.success("Status changed successfully!", false);
            this.getPropertyPermissionStatuses(this.propertyDetailObj.pid);
            EventBus.emit(
              "property-status-change-emitted",
              this.selectedStatus.value
            );
            this.selectedStatus = {};
          }
        },
        (error) => {
          if (error.response.data.fault.code == 520) {
            this.showDialog = true;
          } else if (error.response.data.fault.code == 519) {
            this.showDialogInactive = true;
          } else if (error.response.data.fault.code == 521) {
            this.showDialogNoAddressAssessmentNo = true;
          } else if (error.response.data.fault.code == 522) {
            this.propertyStatusFaultMsg =
              error.response.data.fault.description.replace(
                "Action not allowed. ",
                ""
              );
            this.showDialogPropertyStatus = true;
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
    getPropertyPermissionStatuses(id) {
      const options = {
        id: id,
        data: {},
      };

      Service.getPropertyPermissionStatuses(
        options,
        (response) => {
          if (response.data.otherStatuses.length > 0) {
            response.data.otherStatuses.forEach((element) => {
              if (element.value == PropertyStatusEnums.READY_TO_SELL) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                ];
              } else if (
                element.value == PropertyStatusEnums.TRANSACTION_PENDING
              ) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.TC,
                ];
              } else if (element.value == PropertyStatusEnums.SOLD) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.TC,
                ];
              } else if (element.value == PropertyStatusEnums.INACTIVE) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                ];
              } else if (element.value == PropertyStatusEnums.REGISTERED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                  UserRoleEnums.DATA_ENTRY,
                ];
              } else if (
                element.value == PropertyStatusEnums.TRANSACTION_COMPLETED
              ) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.TC,
                ];
              } else if (element.value == PropertyStatusEnums.PENDING) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.BDE,
                  UserRoleEnums.FRANCHISEE,
                  UserRoleEnums.STAFF,
                ];
              } else if (element.value == PropertyStatusEnums.SALE_CONFIRMED) {
                element.rolesPermission = [
                  UserRoleEnums.CEO,
                  UserRoleEnums.MANAGER,
                  UserRoleEnums.TC,
                ];
              } else if (element.value == PropertyStatusEnums.BUYER_DECLINED) {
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
    closeDialog() {
      this.showDialog = false;
    },
    closeDialogInactive() {
      this.showDialogInactive = false;
    },
    closeDialogNoAddressAssessmentNo() {
      this.showDialogNoAddressAssessmentNo = false;
    },
    closeDialogPropertyStatus() {
      this.showDialogPropertyStatus = false;
      this.propertyStatusFaultMsg = null;
    },
    saveInactiveReason() {
      this.getInactiveReasonDialog = false;
      this.createCommunicationTrail();
    },
    async createCommunicationTrail() {
      this.loading = true;
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: "Inactive Reason",
          ownerName: this.inactiveReason,
          action: "Time",
          actionAt: Math.floor(new Date().getTime() / 1000),
          attachments: [],
        },
      };

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.Alert.success("Entry added to Communication trail!", true);
          this.showDialog = false;
          EventBus.emit("promotion-entry-added");
          this.loading = false;
          this.inactiveReason = "";
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.loading = false;
        }
      );
    }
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
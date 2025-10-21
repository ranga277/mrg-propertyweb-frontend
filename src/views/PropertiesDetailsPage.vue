<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-3">
        <v-row class="rowContainerWrapper pb-2" style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          ">
          <div style="display: flex; align-items: center" v-show="propertyDetailObj.pid !=  getTaskPID">
            <v-icon class="mr-3 pa-4 main-txt-color-class main-border-color-class" @click="goToProperyiesPage" size="30"
              style="border-radius: 8px">
              mdi-chevron-left
            </v-icon>
            <div style="font-size: 23px; font-weight: bold" class="main-txt-color-class">
              Property Details 
            </div>
          </div>
          <div style="display: flex; gap: 10px; align-items: center" v-show="propertyDetailObj.pid !=  getTaskPID">


            <v-btn @click.stop="openBuyerDialog(propertyDetailObj)"
              v-if="propertyDetailObj.status && propertyDetailObj.status == 'READY_TO_SELL'"
              style="font-weight: 600; display: flex; background-color: white" class="main-btn-theme-class"
              variant="outlined">
              Add Buyer
            </v-btn>

            <v-btn v-if="propertyDetailObj.rentOrSell === 'RENT'" @click="openGetAvailableDatePopup"
              class="main-btn-theme-class" variant="outlined"
              style="font-weight: 600; display: flex; background-color: white">
              Clone Property
            </v-btn>
            <v-btn @click="editProperty" class="main-btn-theme-class" variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
              v-if="hasEditPropertyAccess(propertyDetailObj)">
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit Property
            </v-btn>
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
           
            <v-row class="rowContainerWrapper" >
              <div style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  width: 100%;
                  border-radius: 10px;
                " class="main-v-card-border-color-class list-wrapper-background-color" >
                <PropertyDetailsComponent :selectedProperty="selectedProperty" :isPublic="false" :initSelectedTab="ActiveTab"
                  :scrollNotNeeded="false" :isBuyerRequirementMode="false" />
              </div>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
  <NewDocumentUploadNavigationDrawer />
  <ImageUploadNavigationDrawer />
  <VideoUploadNavigationDrawer />
  <ImageChangeOrderNavigationDrawer />
  <VideoChangeOrderNavigationDrawer />
  <BuyerDialogWrapper ref="buyerDialog" />
  <v-dialog v-model="showClonePopup" max-width="500px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col class="colContainerWrapper d-flex align-center justify-center pt-2" style="flex: 0">
        <div style="font-size: 16px; display: flex; text-align: center">
          This will create a clone of this property with the same details. The
          new property's ID will be based on the original ID, followed by a dash
          and a number. Would you like to continue?
        </div>
        <v-row class="mt-3 rowContainerWrapper d-flex align-center justify-center" style="flex: 0">
          <v-btn color="white" class="warning-button pl-8 pr-8 mx-2" @click="closeClonePropertyPopup">
            Cancel
          </v-btn>
          <v-btn color="white" class="active-button pl-8 pr-8 mx-2" @click="confirmClonePropertyPopup">
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
  <v-dialog :retain-focus="false" v-model="showGetAvailableDatePopup" persistent max-width="500">
    <v-card>
      <v-toolbar color="primaryColor" density="compact" :flat="true">
        <!-- <v-toolbar-title>Available At </v-toolbar-title> -->
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" @click="closeGetAvailableDatePopup"></v-btn>
        <!-- <v-icon size="25"  @click="cancel">mdi-close</v-icon> -->
      </v-toolbar>
      <v-card-text class="mt-4 pb-0">
        <v-form ref="cloneRef">
          <v-container>
            <div>Available At </div>

            <input type="date" id="date" name="date" v-model="cloneAvailableAt" :color="primaryColor"
              class="mr-1 rounded-lg pa-2" style="width: 100%; height: 40px; border: 1px solid #556b78" />
          </v-container>
        </v-form>
      </v-card-text>

      <v-card-actions class="px-9 pb-4 mt-5">
        <v-btn color="#B12721" width="200px" class="px-4" variant="outlined" rounded
          @click="closeGetAvailableDatePopup">
          Cancel
        </v-btn>
        <v-spacer></v-spacer>
        <v-btn color="#B12721" class="px-4" width="200px" variant="flat" rounded @click="openClonePropertyPopup">
          Set
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <!-- <StateChangeDrawer :showStateChangeDrawer="showStateChangeDrawer" /> -->
</template>

<script>
import EventBus from "../commons/EventBus";
import { mapActions } from "vuex";
// import StateChangeDrawer from "@/components/StateChangeDrawer.vue";
import NewDocumentUploadNavigationDrawer from "@/components/NewDocumentUploadNavigationDrawer.vue";
import ImageUploadNavigationDrawer from "@/components/ImageUploadNavigationDrawer.vue";
import VideoUploadNavigationDrawer from "@/components/VideoUploadNavigationDrawer.vue";
import ImageChangeOrderNavigationDrawer from "@/components/ImageChangeOrderNavigationDrawer.vue";
import VideoChangeOrderNavigationDrawer from "@/components/VideoChangeOrderNavigationDrawer.vue";
import PropertyDetailsComponent from "@/components/properties/PropertyDetailsComponent.vue";
import { UserRoleEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import Service from "@/services/api.service";
import BuyerDialogWrapper from '@/views/BuyerDialogWrapper.vue'
import globals from "@/globals";

export default {
  data() {
    return {
      propertyId: null,
      loading: false,
      loadingData: false,
      showStateChangeDrawer: false,
      selectedProperty: {},
      propertyProjectDetailObj: {},
      propertyDetailObj: {},
      showClonePopup: false,
      showGetAvailableDatePopup: false,
      cloneAvailableAt: 0,
      ActiveTab:""
    };
  },

  components: {
    // StateChangeDrawer,
    NewDocumentUploadNavigationDrawer,
    ImageUploadNavigationDrawer,
    VideoUploadNavigationDrawer,
    ImageChangeOrderNavigationDrawer,
    VideoChangeOrderNavigationDrawer,
    PropertyDetailsComponent,
    BuyerDialogWrapper
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
     getTaskPID(){
      return globals.TASK_CREATE_PROPERTY;
    }
  },

  created() {
    let propertyId = this.$route.params.id;
     if (this.$route.query.ActiveTab) {
      this.ActiveTab = this.$route.query.ActiveTab;
    }

    if (propertyId && propertyId !== "x") {
      this.propertyId = propertyId;
      this.selectedProperty = {
        pid: this.propertyId,
        propertyClass: this.$route.params.class,
      };
    } else {
      this.Alert.error("Property ID not found !", true);
    }
  },
  mounted() {
    //  const filters = this.$route.query.filters
    // ? JSON.parse(this.$route.query.filters)
    // : null;
    EventBus.on(
      "property-project-detail-obj-emitted",
      this.projectDetailsEmitted
    );
    EventBus.on("property-detail-obj-emitted", this.propertyDetailsEmitted);
  },
  beforeUnmount() {
    EventBus.off(
      "property-project-detail-obj-emitted",
      this.projectDetailsEmitted
    );
    EventBus.off("property-detail-obj-emitted", this.propertyDetailsEmitted);
  },

  methods: {
    ...mapActions(["setProcessing"]),
    projectDetailsEmitted(propertyProjectDetailObj) {
      this.propertyProjectDetailObj = propertyProjectDetailObj;
    },
    propertyDetailsEmitted(propertyDetailObj) {
      this.propertyDetailObj = propertyDetailObj;
    },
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
    editProperty() {
      switch (this.$route.query.last) {
        case "p_d":
        case "d_l":
          this.$router.push({
            path: "/properties/modify/" + this.$route.params.id,
            query: {
              type: this.$route.params.class,
              last: this.$route.query.last,
              searchStr: this.$route.query.searchStr,
              filteredStatus: this.$route.query.filteredStatus,
              cAStatus: this.$route.query.cAStatus,
              inspectionStatus: this.$route.query.inspectionStatus,
              page: this.$route.query.page,
              itemsPerPage: this.$route.query.itemsPerPage,
              isAccordionOpen: this.$route.query.isAccordionOpen,
              filters: this.$route.query.filters,
              rentOrSell: this.$route.query.rentOrSell,
            },
          });
          break;
        case "s_d":
        case "sf_d":
        case "a_d":
        case "b_d":
          this.$router.push({
            path: "/properties/modify/" + this.$route.params.id,
            query: {
              type: this.$route.params.class,
              id: this.$route.query.id,
              last: this.$route.query.last,
            },
          });
          break;
        default:
          break;
      }
    },
    openGetAvailableDatePopup() {
      this.showGetAvailableDatePopup = true;
    },
    closeGetAvailableDatePopup() {
      this.cloneAvailableAt = 0;
      this.showGetAvailableDatePopup = false;
    },
    openClonePropertyPopup() {
      this.showGetAvailableDatePopup = false;
      this.showClonePopup = true;
    },
    closeClonePropertyPopup() {
      this.showClonePopup = false;
    },
    confirmClonePropertyPopup() {
      this.cloneProperty();
      this.showClonePopup = false;
    },
    cloneProperty() {
      if (
        this.cloneAvailableAt == null ||
        this.cloneAvailableAt == 0
      ) {
        this.cloneAvailableAt = 0;
      } else {
        const dateEpoch =
          new Date(this.cloneAvailableAt).getTime() / 1000;
        this.cloneAvailableAt = dateEpoch;
      }
      console.log("clone", this.selectedProperty);
      const options = {
        id: this.selectedProperty.pid,
        data: { availableAt: this.cloneAvailableAt },
      };

      Service.cloneProperty(
        options,
        (res) => {
          res;
          var msg =
            "Property cloned successfully! new cloned property id: " +
            res.data.propertyId;
          this.Alert.success(msg, true);
          //this.showConfirmationDialog(res.data);
          this.setProcessing(false);
        },
        (err) => {
          this.Alert.error(err.response.data.fault.description, true);
          this.setProcessing(false);
        }
      );
    },
    openSelectedRowDialog(item) {
      console.log(item);
    },
    goToProperyiesPage() {
      switch (this.$route.query.last) {
        case "p_d":
          console.log(this.$route.params.class, this.$route.query),
            this.$router.push({
              name: "PropertiesPage",
              query: {
                type: this.$route.params.class,
                searchStr: this.$route.query.searchStr,
                filteredStatus: this.$route.query.filteredStatus,
                cAStatus: this.$route.query.cAStatus,
                inspectionStatus: this.$route.query.inspectionStatus,
                page: this.$route.query.page,
                itemsPerPage: this.$route.query.itemsPerPage,
                isAccordionOpen: this.$route.query.isAccordionOpen,
                filters: this.$route.query.filters,
                rentOrSell: this.$route.query.rentOrSell,
              },
              params: {
                filters: this.filters, // custom object
              },
            });
          break;
        case "s_d":
          this.$router.push("/sellers/" + this.$route.query.id);
          break;
        case "sf_d":
          this.$router.push("/staff/" + this.$route.query.id);
          break;
        case "a_d":
          this.$router.push("/agents/" + this.$route.query.id);
          break;
        case "b_d":
          this.$router.push("/buyers/" + this.$route.query.id);
          break;
        case "d_l":
          EventBus.emit("Back-to-Dashboard", true);
          this.$router.push({
            path: "/",
            query: { id: this.$route.params.id, last: "d_l", currentSelectedFilter: this.$route.query.currentSelectedFilter },
          });
          break;

        default:
          break;
      }
    },
    closeNaviationDrawer() {
      this.drawer = false;
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    openBuyerDialog(item) {
      this.$refs.buyerDialog.openBuyerDialog(item);

    },
   
  },
};
</script>

<style scoped>
.Header {
  font-size: 24px;
  font-weight: bold;
}

.info-header {
  font-size: 12px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}

.v-navigation-drawer__content {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}

.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}

.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>

<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-3">
        <v-row
          class="rowContainerWrapper pb-2"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="display: flex; align-items: center">
            <v-icon
              class="mr-3 pa-4 main-txt-color-class main-border-color-class"
              @click="goToProperyiesPage"
              size="30"
              style="border-radius: 8px"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
              Property Details
            </div>
          </div>
          <div style="display: flex; gap: 10px; align-items: center">
            <v-btn
              @click="cloneProperty"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              Clone Property
            </v-btn>
            <v-btn
              @click="editProperty"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
              v-if="hasEditPropertyAccess(propertyDetailObj)"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit Property
            </v-btn>
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
            <v-row class="rowContainerWrapper">
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  width: 100%;
                  border-radius: 10px;
                "
                class="main-v-card-border-color-class list-wrapper-background-color"
              >
                <PropertyDetailsComponent
                  :selectedProperty="selectedProperty"
                  :isPublic="false"
                  :scrollNotNeeded="false"
                  :isBuyerRequirementMode="false"
                />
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
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },

  created() {
    let propertyId = this.$route.params.id;

    if (propertyId && propertyId !== "x") {
      this.propertyId = propertyId;
      this.selectedProperty = {
        pid: this.propertyId,
        propertyClass: this.$route.params.class,
      };
    } else {
      this.Alert.error("Property ID not found !",
            true
          );
    }
  },
  mounted() {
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
    cloneProperty(){
      console.log("clone",this.selectedProperty);
      const options = {
          id: this.selectedProperty.pid,
        };

        Service.cloneProperty(
          options,
          (res) => {
            res;
            var errMsg = "Property cloned! cloned property id: " + res.data.propertyId;
            this.Alert.success(errMsg, true);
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
          this.$router.push({
            path: "/properties",
            query: { type: this.$route.params.class },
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
          this.$router.push("/");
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
</style>
  
<template>
  <v-row
    class="rowContainerWrapper"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <v-card
      class="pa-2"
      style="display: flex; flex-direction: column; flex: 1 0 auto"
      flat
      color="transparent"
    >
      <!-- <v-row
        class="rowContainerWrapper mt-2"
        style="background-color: #f9fafc; flex: 0"
      >
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> City/State </span>
          <span> Kandy </span>
        </v-col>
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> Location/map </span>
          <span> Link </span>
        </v-col>
        <v-col class="pb-2">
          <span class="font-weight-black pr-2"> State </span>
          <span> Register </span>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper mb-2"
        style="background-color: #f9fafc; flex: 0"
      >
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Property Type </span>
          <span> House </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Sales Division </span>
          <span> Rent </span>
        </v-col>
        <v-col class="pt-0">
          <span class="font-weight-black pr-2"> Price </span>
          <span> 100k/month </span>
        </v-col>
      </v-row> -->
      <div
        class="main-v-card-border-color-class"
        style="border-radius: 10px; background-color: white"
        v-if="!showOnlySubTabs"
      >
        <v-row
          class="rowContainerWrapper"
          style="
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex: 0;
          "
        >
          <div
            style="
              font-weight: bold;
              display: flex;
              align-items: center;
              justify-content: space-between;
              flex: 1 0 auto;
            "
            class="px-3 pt-3"
            :class="!showDetails ? 'pb-3' : ''"
          >
            <div>
              {{
                propertyDetailObj.propertyId
                  ? "Property Information" +
                    " - " +
                    propertyDetailObj.propertyId
                  : "Property Information"
              }}
            </div>

            <v-icon
              v-if="propertyDetailObj.keyIsAvailable"
              color="white"
              size="40"
              style="
                background-color: red;
                border-radius: 50%;
                padding: 30px;
                margin-right: 3%;
              "
              >mdi-key</v-icon
            >
          </div>
          <v-icon
            v-if="showDetails"
            style="border-radius: 5px; cursor: pointer"
            size="30"
            @click="toggleDetails"
            class="pr-3"
            >mdi-chevron-up</v-icon
          >
          <v-icon
            v-if="!showDetails"
            style="border-radius: 5px; cursor: pointer"
            size="30"
            class="pr-3"
            @click="toggleDetails"
            >mdi-chevron-down</v-icon
          >
        </v-row>
        <div v-if="showDetails" style="flex: 0">
          <v-row class="rowContainerWrapper">
            <v-col cols="4">
              <div style="display: flex; gap: 3%; align-items: center">
                <div class="info-header">City / Town :</div>
                <div class="info-text">
                  {{
                    propertyDetailObj.locationCity
                      ? propertyDetailObj.locationCity
                      : "---"
                  }}
                </div>
              </div>
            </v-col>
            <v-col cols="4">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Location/map :</div>
                <div class="info-text">
                  <!-- {{
                    propertyDetailObj.province &&
                    propertyDetailObj.district &&
                    propertyDetailObj.locationCity &&
                    propertyDetailObj.dsDivision
                      ? getLocation(propertyDetailObj)
                      : "---"
                  }} -->
                  <v-btn
                    :color="primaryColor"
                    @click="viewLocation"
                    variant="outlined"
                    density="compact"
                  >
                    View
                    <v-icon class="ml-2">mdi-map-marker</v-icon>
                  </v-btn>
                </div>
              </div>
            </v-col>
            <v-col cols="4">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">State :</div>
                <div class="info-text">
                  {{
                    propertyDetailObj.status ? propertyDetailObj.status : "---"
                  }}
                </div>
              </div>
            </v-col>
            <v-col cols="4" class="pt-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Property Category :</div>
                <div class="info-text">
                  {{
                    propertyDetailObj.propertyClass
                      ? propertyDetailObj.propertyClass
                      : "---"
                  }}
                </div>
              </div>
            </v-col>
            <v-col cols="4" class="pt-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Sales Division :</div>
                <div class="info-text">
                  {{
                    propertyDetailObj.rentOrSell
                      ? propertyDetailObj.rentOrSell == "BOTH"
                        ? "Rent or Sell"
                        : propertyDetailObj.rentOrSell == "RENT"
                        ? "Rent"
                        : propertyDetailObj.rentOrSell == "SELL"
                        ? "Sell"
                        : "Undefined"
                      : "---"
                  }}
                  <!-- {{
                    propertyDetailObj.rentOrSell
                      ? propertyDetailObj.rentOrSell == "BOTH"
                        ? "BOTH RENT AND SELL"
                        : propertyDetailObj.rentOrSell
                      : "---"
                  }} -->
                </div>
              </div>
            </v-col>
            <v-col cols="4" class="pt-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Price :</div>
                <div class="info-text">
                  {{
                    setBudget(propertyDetailObj.rentOrSell, propertyDetailObj) >
                    0
                      ? getWithCommas(
                          setBudget(
                            propertyDetailObj.rentOrSell,
                            propertyDetailObj
                          )
                        )
                      : "---"
                  }}
                </div>
              </div>
            </v-col>
          </v-row>
        </div>
      </div>
      <!-- {{ selectedProperty }} -->
      <div
        class="main-v-card-border-color-class pa-2 mt-2"
        style="
          border-radius: 10px;
          background-color: white;
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
        "
      >
        <div
          v-if="!showOnlySubTabs"
          style="display: flex; justify-content: center; align-items: center"
        >
          <div>
            <v-tabs v-model="activeTab" :items="tabs" :color="primaryColor">
              <template v-slot:tab="{ item }">
                <v-tab :value="item.value" @click="changeTab(item.value)">
                  <div class="d-flex flex-column">
                    <span>{{ item.name }}</span>
                  </div>
                </v-tab>
              </template>
            </v-tabs>
          </div>
        </div>
        <div
          style="display: flex; justify-content: center; align-items: center"
          v-if="
            activeTab != tabType.COMMUNICATION_TRAIL &&
            activeTab != tabType.STATE_CHANGE &&
            activeTab != tabType.PROMOTIONS
          "
        >
          <div>
            <v-tabs
              :color="primaryColor"
              v-model="activeSubTab"
              :items="subTabs"
            >
              <template v-slot:tab="{ item }">
                <v-tab :value="item.value" @click="changeSubTab(item.value)">
                  <div class="d-flex flex-column">
                    <span>{{ item.name }}</span>
                  </div>
                </v-tab>
              </template>
            </v-tabs>
          </div>
        </div>

        <PropertyDocsPredefinedComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
        />
        <PropertyInfoComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :isPublic="isPublic"
          :scrollNotNeeded="scrollNotNeeded"
          :isBuyerRequirementMode="isBuyerRequirementMode"
          :propertyDetailObj="propertyDetailObj"
          :propertyProjectDetailObj="propertyProjectDetailObj"
        />
        <CommunicationTrailComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :isPublic="isPublic"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
        <PropertyImagesComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :showOnlySubTabs="showOnlySubTabs"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
        <PropertyVideosComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :showOnlySubTabs="showOnlySubTabs"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
        <PropertyDocsAdditonalComponent
          :activeTab="activeSubTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
        />
        <PropertyStateChangeComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :isPublic="isPublic"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
        <PromotionsComponent
          :activeTab="activeTab"
          :tabType="tabType"
          :propertyDetailObj="propertyDetailObj"
          :pid="propertyDetailObj.pid"
          :isPublic="isPublic"
          :isBuyerRequirementMode="isBuyerRequirementMode"
        />
      </div>
    </v-card>
  </v-row>
  <ViewAcceptableLocationDialog
    :title="'View Property Location'"
    :isRadiusInputAvailable="false"
    :showLocationsDialog="showLocationsDialog"
    :locationPinsLimit="1"
    :selectedLocationObj="selectedLocationObj"
    @close-dialog-view-location="closeViewLocationsDialog"
  />
</template>
    
    <script>
import PropertyInfoComponent from "./PropertyInfoComponent.vue";
import PropertyDocsPredefinedComponent from "./PropertyDocsPredefinedComponent.vue";
import CommunicationTrailComponent from "./CommunicationTrailComponent.vue";
import PropertyImagesComponent from "./PropertyImagesComponent.vue";
import PropertyVideosComponent from "./PropertyVideosComponent.vue";
import PropertyDocsAdditonalComponent from "./PropertyDocsAdditonalComponent.vue";
import PropertyStateChangeComponent from "./PropertyStateChangeComponent.vue";
import PromotionsComponent from "./PromotionsComponent.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import Service from "@/services/api.service";
import { PropertyTypeEnums, UserRoleEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import ViewAcceptableLocationDialog from "@/components/ViewAcceptableLocationDialog.vue";

export default {
  data() {
    return {
      propertyDetailObj: {},
      propertyProjectDetailObj: {},
      showDetails: true,
      activeTab: "",
      tabType: {
        PROPERTY_DOCS: "PROPERTY_DOCS",
        PROPERTY_INFO: "PROPERTY_INFO",
        COMMUNICATION_TRAIL: "COMMUNICATION_TRAIL",
        PREDEFINED: "PREDEFINED",
        ADDITIONAL: "ADDITIONAL",
        INFO: "INFO",
        IMAGES: "IMAGES",
        VIDEOS: "VIDEOS",
        STATE_CHANGE: "STATE_CHANGE",
        PROMOTIONS: "PROMOTIONS",
      },
      tabs: [
        // {
        //   name: "Communication Trail",
        //   value: "COMMUNICATION_TRAIL",
        // },
        // {
        //   name: "Property Docs",
        //   value: "PROPERTY_DOCS",
        // },
        // {
        //   name: "Property Info",
        //   value: "PROPERTY_INFO",
        // },
        // {
        //   name: "State Change",
        //   value: "STATE_CHANGE",
        // },
        // {
        //   name: "Promotions",
        //   value: "PROMOTIONS",
        // },
      ],
      activeSubTab: "",
      subTabs: [],
      primaryColor: ColorVariables.mainTxtColor,
      showLocationsDialog: false,
      selectedLocationObj: {},
    };
  },

  components: {
    PropertyInfoComponent,
    PropertyDocsPredefinedComponent,
    CommunicationTrailComponent,
    PropertyImagesComponent,
    PropertyVideosComponent,
    PropertyDocsAdditonalComponent,
    PropertyStateChangeComponent,
    PromotionsComponent,
    ViewAcceptableLocationDialog,
  },
  props: {
    selectedProperty: Object,
    initSelectedTab: String,
    showOnlySubTabs: Boolean,
    isPublic: Boolean,
    scrollNotNeeded: Boolean,
    isBuyerRequirementMode: Boolean,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  created() {
    if (this.initSelectedTab && this.isPublic) {
      this.changeTab(this.initSelectedTab);
    }
    this.propertyDetailObj = {};
    this.propertyProjectDetailObj = {};
    if (Object.keys(this.selectedProperty).length > 0) {
      // switch (this.selectedProperty.propertyClass) {
      //   case PropertyTypeEnums.APARTMENT:
      //     this.getApartment(this.selectedProperty.pid);
      //     break;
      //   case PropertyTypeEnums.HOUSE:
      //     this.getHouse(this.selectedProperty.pid);
      //     break;
      //   case PropertyTypeEnums.COMMERCIAL_PROPERTY:
      //     break;
      //   case PropertyTypeEnums.LAND:
      //     break;

      //   default:
      //     break;
      // }
      if (this.isPublic) {
        this.getPublicPropertyDetails(this.selectedProperty.pid);
      } else {
        this.getProperty(this.selectedProperty.pid);
      }
    }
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
  watch: {
    selectedProperty: function (val) {
      this.propertyDetailObj = {};
      this.propertyProjectDetailObj = {};
      if (Object.keys(val).length > 0) {
        // switch (val.propertyClass) {
        //   case PropertyTypeEnums.APARTMENT:
        //     this.getApartment(val.pid);
        //     break;
        //   case PropertyTypeEnums.HOUSE:
        //     this.getHouse(val.pid);
        //     break;
        //   case PropertyTypeEnums.COMMERCIAL_PROPERTY:
        //     break;
        //   case PropertyTypeEnums.LAND:
        //     break;

        //   default:
        //     break;
        // }
        if (this.isPublic) {
          this.getPublicPropertyDetails(val.pid);
        } else {
          this.getProperty(val.pid);
        }
      }
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    viewLocation() {
      var obj = {};
      obj.lat = this.propertyDetailObj.locationLatitude;
      obj.latitude = this.propertyDetailObj.locationLatitude;
      obj.lng = this.propertyDetailObj.locationLongitude;
      obj.longitude = this.propertyDetailObj.locationLongitude;
      obj.cities = [];
      obj.cities.push(this.propertyDetailObj.locationCity);
      obj.province = this.propertyDetailObj.province;
      obj.district = this.propertyDetailObj.district;
      obj.dsDivision = this.propertyDetailObj.dsDivision;
      obj.sortIndex = 0;
      this.selectedLocationObj = obj;
      this.showLocationsDialog = true;
    },
    closeViewLocationsDialog() {
      this.showLocationsDialog = false;
      this.selectedLocationObj = {};
    },
    getLocation(obj) {
      if (obj.province && obj.district && obj.locationCity && obj.dsDivision) {
        return (
          obj.province +
          ", " +
          obj.district +
          " District, " +
          obj.locationCity +
          " City, " +
          obj.dsDivision +
          " District Secretory Division"
        );
      } else return "";
    },
    setBudget(searchedTransactionType, item) {
      var returnBudget = 0;
      switch (searchedTransactionType) {
        case "SELL":
          returnBudget =
            Object.keys(item.sellInformation).length > 0
              ? item.sellInformation.price +
                item.sellInformation.managementFee +
                item.sellInformation.sinkingFund
              : 0;
          break;
        case "RENT":
          returnBudget =
            Object.keys(item.rentInformation).length > 0
              ? item.rentInformation.rentFee +
                item.rentInformation.managementFee +
                item.rentInformation.sinkingFund
              : 0;
          break;

        default:
          break;
      }
      return returnBudget;
    },
    setMainTabs(propertyDetailObj) {
      if (Object.keys(propertyDetailObj).length > 0) {
        if (
          Object.keys(propertyDetailObj).length > 0 &&
          this.checkUserPermissions([
            UserRoleEnums.BDE,
            UserRoleEnums.FRANCHISEE,
          ])
        ) {
          if (this.getUserDetails.transactionType == "RENT") {
            if (propertyDetailObj.rentAgentId == this.getUser.id) {
              this.tabs = [
                {
                  name: "Communication Trail",
                  value: "COMMUNICATION_TRAIL",
                },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "State Change",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "COMMUNICATION_TRAIL";
              console.log("hdshksdh: ", this.activeTab);
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            } else {
              this.tabs = [
                // {
                //   name: "Communication Trail",
                //   value: "COMMUNICATION_TRAIL",
                // },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "State Change",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "PROPERTY_DOCS";
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            }
          } else if (this.getUserDetails.transactionType == "SELL") {
            if (propertyDetailObj.sellAgentId == this.getUser.id) {
              this.tabs = [
                {
                  name: "Communication Trail",
                  value: "COMMUNICATION_TRAIL",
                },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "State Change",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "COMMUNICATION_TRAIL";
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            } else {
              this.tabs = [
                // {
                //   name: "Communication Trail",
                //   value: "COMMUNICATION_TRAIL",
                // },
                {
                  name: "Property Docs",
                  value: "PROPERTY_DOCS",
                },
                {
                  name: "Property Info",
                  value: "PROPERTY_INFO",
                },
                {
                  name: "State Change",
                  value: "STATE_CHANGE",
                },
                {
                  name: "Promotions",
                  value: "PROMOTIONS",
                },
              ];
              this.activeTab = this.initSelectedTab
                ? this.initSelectedTab
                : "PROPERTY_DOCS";
              if (this.activeTab) {
                this.changeTab(this.activeTab);
              }
            }
          }
        } else {
          if (Object.keys(propertyDetailObj).length > 0) {
            this.tabs = [
              ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? []
                : [
                    {
                      name: "Communication Trail",
                      value: "COMMUNICATION_TRAIL",
                    },
                  ]),
              {
                name: "Property Docs",
                value: "PROPERTY_DOCS",
              },
              {
                name: "Property Info",
                value: "PROPERTY_INFO",
              },
              ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? []
                : [
                    {
                      name: "State Change",
                      value: "STATE_CHANGE",
                    },
                  ]),

              ...(this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
                ? []
                : [
                    {
                      name: "Promotions",
                      value: "PROMOTIONS",
                    },
                  ]),
            ];
            this.activeTab = this.initSelectedTab
              ? this.initSelectedTab
              : this.checkUserPermissions([UserRoleEnums.DATA_ENTRY])
              ? "PROPERTY_DOCS"
              : "COMMUNICATION_TRAIL";
            if (this.activeTab) {
              this.changeTab(this.activeTab);
            }
          } else {
            this.tabs = [];
          }
        }
      } else {
        this.tabs = [];
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    closeNavigationDrawer() {
      this.activeTab = "COMMUNICATION_TRAIL";
      this.activeSubTab = "";
      this.subTabs = [];
      this.propertyDetailObj = {};
      this.propertyProjectDetailObj = {};
      this.showDetails = true;
    },
    getPublicPropertyDetails(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicPropertyDetails(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (this.propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE) {
            if (this.propertyDetailObj.livingAndCommonAreas.length > 0) {
              this.propertyDetailObj.livingAndCommonAreas.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.bedroomsAndBathrooms.length > 0) {
              this.propertyDetailObj.bedroomsAndBathrooms.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.kitchenAndDining.length > 0) {
              this.propertyDetailObj.kitchenAndDining.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.laundryAndStorage.length > 0) {
              this.propertyDetailObj.laundryAndStorage.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.staffAndServiceQuarters.length > 0) {
              this.propertyDetailObj.staffAndServiceQuarters.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.securityAndSafety.length > 0) {
              this.propertyDetailObj.securityAndSafety.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.utilityAndTechnology.length > 0) {
              this.propertyDetailObj.utilityAndTechnology.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.outdoorAndInfrastructure.length > 0) {
              this.propertyDetailObj.outdoorAndInfrastructure.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.additionalFeatures.length > 0) {
              this.propertyDetailObj.additionalFeatures.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
          }

          this.setMainTabs(this.propertyDetailObj);
          EventBus.emit("property-detail-obj-emitted", this.propertyDetailObj);
          if (
            this.propertyDetailObj.projectId &&
            this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
          )
            this.getPublicApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    getProperty(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getProperty(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (this.propertyDetailObj.propertyClass == PropertyTypeEnums.HOUSE) {
            if (this.propertyDetailObj.livingAndCommonAreas.length > 0) {
              this.propertyDetailObj.livingAndCommonAreas.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.bedroomsAndBathrooms.length > 0) {
              this.propertyDetailObj.bedroomsAndBathrooms.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.kitchenAndDining.length > 0) {
              this.propertyDetailObj.kitchenAndDining.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.laundryAndStorage.length > 0) {
              this.propertyDetailObj.laundryAndStorage.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.staffAndServiceQuarters.length > 0) {
              this.propertyDetailObj.staffAndServiceQuarters.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.securityAndSafety.length > 0) {
              this.propertyDetailObj.securityAndSafety.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.utilityAndTechnology.length > 0) {
              this.propertyDetailObj.utilityAndTechnology.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.outdoorAndInfrastructure.length > 0) {
              this.propertyDetailObj.outdoorAndInfrastructure.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
            if (this.propertyDetailObj.additionalFeatures.length > 0) {
              this.propertyDetailObj.additionalFeatures.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
          }
          this.setMainTabs(this.propertyDetailObj);
          EventBus.emit("property-detail-obj-emitted", this.propertyDetailObj);
          if (
            this.propertyDetailObj.projectId &&
            this.propertyDetailObj.propertyClass == PropertyTypeEnums.APARTMENT
          )
            this.getApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    getApartment(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getApartment(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          if (this.propertyDetailObj.projectId)
            this.getApartmentProject(this.propertyDetailObj.projectId);
          this.setProcessing(false);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    getHouse(id) {
      this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getHouse(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          this.setProcessing(false);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    getPublicApartmentProject(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getPublicApartmentProject(
        options,
        (response) => {
          this.propertyProjectDetailObj = response.data;
          EventBus.emit(
            "property-project-detail-obj-emitted",
            this.propertyProjectDetailObj
          );
          // this.setProcessing(false);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          // this.setProcessing(false);
        }
      );
    },
    getApartmentProject(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };

      Service.getApartmentProject(
        options,
        (response) => {
          this.propertyProjectDetailObj = response.data;
          EventBus.emit(
            "property-project-detail-obj-emitted",
            this.propertyProjectDetailObj
          );
          // this.setProcessing(false);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          // this.setProcessing(false);
        }
      );
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
    changeTab(type) {
      console.log("type", type);
      this.activeTab = type;
      switch (type) {
        case "PROPERTY_DOCS":
          this.subTabs = [
            {
              name: "Predifined",
              value: "PREDEFINED",
            },
            {
              name: "Additional",
              value: "ADDITIONAL",
            },
          ];
          this.activeSubTab = "PREDEFINED";
          break;

        case "PROPERTY_INFO":
          this.subTabs = [
            {
              name: "Info",
              value: "INFO",
            },
            {
              name: "Images",
              value: "IMAGES",
            },
            {
              name: "Videos",
              value: "VIDEOS",
            },
          ];
          this.activeSubTab = "INFO";
          console.log("heere");
          break;

        case "COMMUNICATION_TRAIL":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        case "STATE_CHANGE":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        case "PROMOTIONS":
          this.subTabs = [];
          this.activeSubTab = "";
          break;

        default:
          break;
      }
    },
    changeSubTab(type) {
      // console.log("subType", type);
      this.activeSubTab = type;
    },
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
  },
};
</script>
    
    <style scoped>
.selectedTab {
  background-color: white !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: black;
}
.selectedNewEntryUserType {
  background-color: #008b8b;
  color: white;
}
.Header {
  font-size: 24px;
  font-weight: bold;
}

.info-header {
  font-size: 14px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}
</style>
    
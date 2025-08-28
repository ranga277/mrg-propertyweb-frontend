<template>
  <div
    class="pa-3"
    style="
      display: flex;
      flex-direction: column;
      flex: 1 0 auto;
      border-radius: 10px;
      background-color: white;
    "
  >
    <v-row style="flex: 0" class="pa-3">
      <div
        style="width: 100%; border-radius: 5px"
        class="pa-1 d-flex main-v-card-border-color-class list-wrapper-background-color"
      >
        <v-btn class="mr-1 main-bg-color-class" @click="openPropertyList">
          <div class="d-flex flex-column align-center">
            <v-img src="@/assets/addIcon.svg" height="20" width="20"> </v-img>
          </div>
        </v-btn>

        <v-tabs
          v-model="selectedTab"
          :items="filterBuyerRequirementList(requirementList)"
          density="compact"
        >
          <template v-slot:tab="{ item }">
            <v-tab
              :value="item.buyerRequirementId"
              elevation="4"
              style="
                border-top-left-radius: 5px;
                border-top-right-radius: 5px;
                background-color: white;
                font-weight: bold;
              "
              :style="
                item.buyerRequirementId === selectedTab
                  ? 'border: 2px solid;'
                  : 'border: 1px solid gray ;'
              "
              selectedClass="custom-selectedTab"
              class="mr-1 secondary-txt-color"
              @click="tabChanged(item)"
            >
             
  <v-tooltip location="top">
    <template v-slot:activator="{ props }">
      <span v-bind="props">
        {{ item.name.length > 10 ? item.name.slice(0, 10) + "..." : item.name }}
      </span>
    </template>
    <span>{{ item.name }}</span>
  </v-tooltip>

            </v-tab>
          </template>
        </v-tabs>
      </div>
    </v-row>
    <v-tabs-window
      v-model="selectedTab"
      style="flex: 1 0 auto; display: flex; flex-direction: column"
      class="custom-v-tab-window-class mt-1"
    >
      <v-tabs-window-item
        style="display: flex; flex-direction: column; flex: 1 0 auto"
        v-for="(item, n) in requirementList"
        :key="n"
        :value="item.buyerRequirementId"
      >
        <RequirementTab
          :openBuyerRequirmentsDialog="openBuyerRequirmentsDialog"
          :item="item"
          :selectedTab="selectedTab"
        />
      </v-tabs-window-item>
      <div
        v-if="requirementList.length == 0"
        style="
          height: 100%;
          display: flex;
          justify-content: center;
          flex-direction: column;
          align-items: center;
          border-radius: 5px;
        "
        class="main-v-card-border-color-class"
      >
        <div style="font-size: 22px; font-weight: bold">
          No buyer requirements are available
        </div>
        <div style="font-size: 18px">
          Click '+' to add new buyer requirement
        </div>
      </div>
    </v-tabs-window>
  </div>

  <SetAcceptableLocation
    :title="'Set Acceptable Locations'"
    :locationSelectTopic="'Select Locations'"
    :isRadiusInputAvailable="true"
    :showLoactionsDialog="showLoactionsDialog"
    :locationPinsLimit="1"
    :selectedLocationObj="selectedLocationObj"
    @close-dialog-set-location="closeAddLocationsDialog"
    @set-locations-emitted="setLocationsTriggered"
  />

  <!-- <SetAcceptableLocation
    :title="'Set Acceptable Locations'"
    :subTitle="'Can set up to 10 pins'"
    :isRadiusInputAvailable="true"
    :locationSelectTopic="'Select Locations'"
    :showLoactionsDialog="showLoactionsDialog"
    :locationPinsLimit="1"
    :allocatedAreas="allocatedAreasArray"
    @close-dialog-set-location="closeAddLocationsDialog"
    @set-locations-emitted="setLocationsTriggered"
  /> -->
  <BuyerRequirementDialog
    :showPropertyListDialog="showPropertyList"
    :buyerId="$route.params.id"
    :requirementList="requirementList"
    :requirementMode="requirementMode"
    :buyerRequirementObjWithLimitedProperties="
      requirementMode == 'EDIT' ? buyerRequirementObj : {}
    "
    @close-dialog-property-list="closePropertyList"
  />
    <LoadingComponent
        :loadingText="'Please Wait...'"
        :loading="loading" />
</template>

<script>
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import { PropertyTypeEnums, UserRoleEnums } from "@/commons/enums";
import BuyerRequirementDialog from "@/components/buyers/BuyerRequirementDialog.vue";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import RequirementTab from "@/components/buyers/RequirementTab.vue";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapGetters } from "vuex";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
export default {
  data() {
    return {
      showLoactionsDialog: false,
      requirementList: [],
      selectedProperty: "Property 1",
      selectedTab: "",
      requirement: "Rent",
      preferredApartment: "A",
      apartmentList: ["A", "B"],
      noOfRooms: 0,
      rent: 0,
      sqftArea: [0, 0],
      noOfParking: 0,
      furnishingType: [],
      propertyClasses: [
        {
          name: "Land",
          value: PropertyTypeEnums.LAND,
        },
        {
          name: "Commercial Property",
          value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
        },
        {
          name: "House",
          value: PropertyTypeEnums.HOUSE,
        },
        {
          name: "Apartment",
          value: PropertyTypeEnums.APARTMENT,
        },
      ],
      transactionTypes: [
        {
          name: "Rent",
          value: "RENT",
        },
        {
          name: "Sell",
          value: "SELL",
        },
      ],
      furnishingTypes: [
        {
          name: "Furnished",
          value: "Furnished",
        },
        {
          name: "Semi Furnished",
          value: "Semi Furnished",
        },
        {
          name: "Unfurnished",
          value: "Unfurnished",
        },
      ],
      allocatedAreasArray: [],
      selectedLocationObj: {},
      showPropertyList: false,
      refreshKey: Math.random(),
      buyerRequirementObj: {},
      requirementMode: "NEW",
      loading:false,
      
    };
  },
  props: {
    buyerId: String,
  },
  created() {
    this.getBuyerRequirementList();
  },
  components: {
    SetAcceptableLocation,
    BuyerRequirementDialog,
    RequirementTab,
    LoadingComponent,
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
  },
  methods: {
    ...mapActions(["setProcessing"]),
    filterBuyerRequirementList(list) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (list.length > 0) {
          tempArr = list.filter(
            (x) =>
              x.propertyClass == this.getUserDetails.propertyClass &&
              x.transactionType ==
                this.checkBuyerRequirementTransactionType(
                  this.getUserDetails.transactionType
                ) &&
              this.checkCategories(x.categories, this.getUserDetails.categories)
          );
        }
        return tempArr;
      } else {
        return list;
      }
    },
    checkCategories(array1, array2) {
      if (array1.length > 0) {
        const set1 = new Set(array1);
        return array2.some((item) => set1.has(item));
      } else {
        return true;
      }
    },
    checkBuyerRequirementTransactionType(type) {
      if (type == "SELL") {
        return "BUY";
      } else if (type == "RENT") {
        return "RENT";
      }
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    tabChanged(item) {
      this.selectedTab = item.buyerRequirementId;
      this.buyerRequirementObj = item;
      // this.refreshKey = Math.random();
    },
    searchEnterClicked() {},
    setInitRequirementTab(requirementList) {
      if (
        this.checkUserPermissions([UserRoleEnums.BDE, UserRoleEnums.FRANCHISEE])
      ) {
        var tempArr = [];
        if (requirementList.length > 0) {
          tempArr = requirementList.filter(
            (x) =>
              x.propertyClass == this.getUserDetails.propertyClass &&
              x.transactionType ==
                this.checkBuyerRequirementTransactionType(
                  this.getUserDetails.transactionType
                )
          );
        }
        return tempArr;
      } else {
        return requirementList;
      }
    },
    getBuyerRequirementList() {
    this.loading=true;
      const options = {
        data: {
          descending: false,
          buyerId: this.buyerId,
          orderFields: ["createdAt asc"],
        },
      };

      Service.getBuyerRequirementList(
        options,
        (response) => {
          if (response) {
            this.requirementList = response.data;
            if (this.requirementList.length > 0) {
              if (this.selectedTab == "") {
                let tempArr = [];
                tempArr = this.setInitRequirementTab(this.requirementList);
                if (tempArr.length > 0) {
                  this.buyerRequirementObj = tempArr[0];
                  this.selectedTab = tempArr[tempArr.length-1].buyerRequirementId;
                } else {
                  this.buyerRequirementObj = {};
                  this.selectedTab = "";
                }
              } else {
                var findObj = this.requirementList.find(
                  (x) => x.buyerRequirementId == this.selectedTab
                );
                if (findObj) {
                  this.buyerRequirementObj = findObj;
                } else {
                  let tempArr = [];
                  tempArr = this.setInitRequirementTab(this.requirementList);
                  if (tempArr.length > 0) {
                    this.buyerRequirementObj = tempArr[tempArr.length-1];
                    this.selectedTab = tempArr[tempArr.length-1].buyerRequirementId;
                  } else {
                    this.buyerRequirementObj = {};
                    this.selectedTab = "";
                  }
                }
              }
            } else {
              this.buyerRequirementObj = {};
              this.selectedTab = "";
            }
           this.setProcessing(false);
          }
           this.loading=false;
           this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
           this.loading=false;
           this.setProcessing(false);
        }
      );
    },
    openBuyerRequirmentsDialog() {
      this.requirementMode = "EDIT";
      this.showPropertyList = true;
    },
    openPropertyList() {
      this.requirementMode = "NEW";
      this.showPropertyList = true;
    },
    closePropertyList() {
      this.showPropertyList = false;
      this.requirementMode = "NEW";
    },
    openAddLocationsDialog(mode, item) {
      if (mode == "VIEW") this.selectedLocationObj = item;
      else this.selectedLocationObj = {};
      this.showLoactionsDialog = true;
    },
    closeAddLocationsDialog() {
      this.showLoactionsDialog = false;
      this.selectedLocationObj = {};
    },
    removeSelectedArea(item) {
      console.log(item, this.allocatedAreasArray);
      var allocatedAreasArray = JSON.parse(
        JSON.stringify(this.allocatedAreasArray)
      );
      var findIndex = allocatedAreasArray.findIndex(
        (x) => x.sortIndex == item.sortIndex
      );
      if (findIndex != -1) {
        this.allocatedAreasArray.splice(findIndex, 1);
      }
    },
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        if (Object.keys(item.selectedLocationObj).length == 0) {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = this.allocatedAreasArray.length;
            this.allocatedAreasArray.push(element);
          });
        } else {
          item.locations.forEach((element) => {
            element.latitude = element.lat;
            element.longitude = element.lng;
            element.sortIndex = item.selectedLocationObj.sortIndex;
            var findIndex = this.allocatedAreasArray.findIndex(
              (x) => x.sortIndex == item.selectedLocationObj.sortIndex
            );
            if (findIndex != -1) {
              this.allocatedAreasArray[findIndex] = element;
            }
          });
        }
      }
    },
    refresh(obj) {
      if (obj) {
        this.requirementMode = "EDIT";
        this.selectedTab = obj.id;
        this.getBuyerRequirementList();
      }
    },
    refreshAfterShare(id) {
      if (this.selectedTab == id) {
        this.requirementMode = "EDIT";
        // this.selectedTab = id;
        this.getBuyerRequirementList();
        // this.refreshKey = Math.random();
        EventBus.emit("refresh-after-share-child-component", id);
      }
    },
  },
  mounted() {
    EventBus.on("refresh-buyer-requirement-list", this.refresh);
    EventBus.on(
      "refresh-buyer-requirement-list-for-share",
      this.refreshAfterShare
    );
  },
  beforeUnmount() {
    EventBus.off("refresh-buyer-requirement-list", this.refresh);
    EventBus.off(
      "refresh-buyer-requirement-list-for-share",
      this.refreshAfterShare
    );
  },
};
</script>

<style>
.custom-v-tab-window-class .v-window__container {
  flex: 1 0 auto !important;
}
</style>
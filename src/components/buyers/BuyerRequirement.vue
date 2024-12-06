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
          :items="requirementList"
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
              {{ item.name }}
            </v-tab>
          </template>
        </v-tabs>
      </div>
    </v-row>
    <v-tabs-window
      v-model="selectedTab"
      style="flex: 1 0 auto; display: flex; flex-direction: column"
      class="custom-v-tab-window-class"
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
  <PropertyListDialog
    :showPropertyListDialog="showPropertyList"
    @close-dialog-property-list="closePropertyList"
  />
  <v-dialog v-model="showBuyerRequirementsDialog" max-width="1500">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-row
        style="display: flex; justify-content: space-between"
        class="rowContainerWrapper"
      >
        <v-card-title style="font-weight: bold">{{
          selectedProperty
        }}</v-card-title>
        <v-spacer></v-spacer>
        <v-icon style="color: #0b2f74" @click="closeBuyerRequirmentsDialog"
          >mdi-close</v-icon
        >
      </v-row>
      <v-card
        class="px-3 py-2"
        style="border-radius: 5px; border: 1px solid #9d9393; font-size: 12px"
      >
        <div
          style="
            font-size: 18px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Buyer Requirments
        </div>
        <div
          style="
            font-size: 12px;
            font-weight: bold;
            padding-bottom: 5px;
            display: flex;
          "
        >
          Requirement
          <div style="color: red">*</div>
        </div>
        <v-row class="my-0 mx-0">
          <div class="d-flex align-center">
            <v-checkbox
              v-model="requirement"
              value="Buy"
              hide-details
              density="compact"
            ></v-checkbox>
            <div>Buy</div>
          </div>

          <div class="d-flex align-center ml-10">
            <v-checkbox
              v-model="requirement"
              value="Rent"
              hide-details
              density="compact"
            ></v-checkbox>
            <div>Rent</div>
          </div>
        </v-row>

        <v-row class="pb-2 pt-0">
          <v-col cols="3">
            <div
              style="
                font-size: 12px;
                font-weight: bold;
                padding-bottom: 5px;
                display: flex;
              "
            >
              Acceptable Locations
              <div style="color: red">*</div>
            </div>
          </v-col>
          <v-col cols="9">
            <v-card
              class="pt-0 mt-0"
              style="border-radius: 5px; border: 1px solid #dbdcde"
            >
              <v-row class="pa-2">
                <div v-for="(item, idx) in addedLocations" :key="idx" style="">
                  <v-btn
                    class="pa-2 ma-2"
                    style="
                      background-color: #e4eeff;
                      border-radius: 10px;
                      color: black;
                      font-weight: 600;
                      font-size: 12px;
                    "
                  >
                    {{ item }}
                  </v-btn>
                </div>
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <div
          class="pt-2"
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div>
            <div
              style="
                font-size: 12px;
                font-weight: bold;
                padding-bottom: 5px;
                display: flex;
              "
            >
              Preferred Apartment
            </div>
            <div
              class="mb-5"
              style="font-size: 18px; padding-bottom: 5px; display: flex"
            >
              {{ preferredApartment }}
            </div>
          </div>
          <div class="ml-4">
            <div style="font-weight: bold; padding-bottom: 5px; display: flex">
              Number of Rooms
            </div>
            <div
              class="mb-5"
              style="font-size: 18px; padding-bottom: 5px; display: flex"
            >
              {{ noOfRooms }}
            </div>
          </div>
          <div class="ml-4">
            <div style="font-weight: bold; padding-bottom: 5px; display: flex">
              Rent
            </div>
            <div
              class="mb-5"
              style="font-size: 18px; padding-bottom: 5px; display: flex"
            >
              {{ rent }}
            </div>
          </div>
          <div class="ml-4">
            <div style="font-weight: bold; padding-bottom: 5px; display: flex">
              Sq.ft Area
            </div>
            <div
              class="mb-5"
              style="font-size: 18px; padding-bottom: 5px; display: flex"
            >
              {{ sqftArea }}
            </div>
          </div>
          <div class="ml-4">
            <div style="font-weight: bold; padding-bottom: 5px; display: flex">
              Number of Parking
            </div>
            <div
              class="mb-5"
              style="font-size: 18px; padding-bottom: 5px; display: flex"
            >
              {{ noOfParking }}
            </div>
          </div>
          <div class="ml-4">
            <div style="font-weight: bold; padding-bottom: 5px; display: flex">
              Furnishing
            </div>
            <div
              class="mb-5"
              style="font-size: 18px; padding-bottom: 5px; display: flex"
            >
              {{ furnishingType }}
            </div>
          </div>
        </div>
      </v-card>
      <v-col
        v-if="!buyerRequirementsConfirmed"
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div class="mb-5" style="font-size: 18px; display: flex">
          Please confirm above details are correct
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeBuyerRequirmentsDialog"
          >
            Cancel
          </v-btn>
          <v-btn
            color="white"
            class="active-button pl-8 pr-8 mx-2"
            @click="buyerRequirementsConfirmed = 'true'"
          >
            Create
          </v-btn>
        </v-row>
      </v-col>
      <v-col
        v-if="buyerRequirementsConfirmed"
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div class="mb-5" style="font-size: 18px; display: flex">
          Do you want to create a property list based on above requirements?
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeBuyerRequirmentsDialog"
          >
            Cancel
          </v-btn>
          <v-btn
            color="white"
            class="active-button pl-8 pr-8 mx-2"
            @click="closeBuyerRequirmentsDialog"
          >
            Create
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
</template>

<script>
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import { PropertyTypeEnums } from "@/commons/enums";
import PropertyListDialog from "@/components/PropertyListDialog.vue";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import RequirementTab from "@/components/buyers/RequirementTab.vue";

export default {
  data() {
    return {
      showLoactionsDialog: false,
      addedLocations: [
        "Kurana, Negombo, Gampaha District",
        "Bandarawatta, Gampaha, Gampaha District",
        "Colombo 02, Colombo, Colombo District ",
        "Jaela, Gampaha, Gampaha District ",
      ],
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
      showBuyerRequirementsDialog: false,
      buyerRequirementsConfirmed: false,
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
    PropertyListDialog,
    RequirementTab,
  },
  methods: {
    ...mapActions(["setProcessing"]),
    tabChanged(item) {
      this.selectedTab = item.buyerRequirementId;
      this.refreshKey = Math.random();
    },
    searchEnterClicked() {},
    getBuyerRequirementList() {
      this.setProcessing(true);
      const options = {
        data: {
          buyerId: this.buyerId,
        },
      };

      Service.getBuyerRequirementList(
        options,
        (response) => {
          if (response) {
            this.requirementList = response.data;
            if (this.requirementList.length > 0)
              this.selectedTab = this.requirementList[0].buyerRequirementId;
            this.setProcessing(false);
          }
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

    openPropertyList() {
      this.showPropertyList = true;
    },
    closePropertyList() {
      this.showPropertyList = false;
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
    openBuyerRequirmentsDialog() {
      this.showBuyerRequirementsDialog = true;
    },
    closeBuyerRequirmentsDialog() {
      this.showBuyerRequirementsDialog = false;
    },
  },
};
</script>

<style>
.custom-v-tab-window-class .v-window__container {
  flex: 1 0 auto !important;
}
</style>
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
        <v-btn
          height="48px"
          class="mr-1 main-bg-color-class"
          @click="openPropertyList"
        >
          <div class="d-flex flex-column align-center">
            <v-img src="@/assets/addIcon.svg" height="24" width="24"> </v-img>
          </div>
        </v-btn>

        <v-tabs v-model="tabValue" :items="requirementList">
          <template v-slot:tab="{ item }">
            <v-tab
              :value="item.id"
              elevation="4"
              style="
                border-top-left-radius: 5px;
                border-top-right-radius: 5px;
                background-color: white;
                font-weight: bold;
              "
              :style="
                item.id === tabValue
                  ? 'border: 2px solid;'
                  : 'border: 1px solid gray ;'
              "
              selectedClass="custom-selectedTab"
              class="mr-1 secondary-txt-color"
            >
              {{ item.value }}
            </v-tab>
          </template>
        </v-tabs>
      </div>
    </v-row>
    <v-tabs-window
      v-model="tabValue"
      style="flex: 1 0 auto; height: 100px; overflow-y: auto"
    >
      <v-tabs-window-item
        v-for="(item, n) in requirementList"
        :key="n"
        :value="n"
      >
        <v-row class="rowContainerWrapper" align="center">
          <v-col cols="5" class="pb-0">
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                display: flex;
                gap: 5px;
              "
            >
              Property Class
              <div style="color: red">*</div>
            </div>
          </v-col>
          <v-col cols="7" class="pb-0">
            <v-radio-group inline hide-details>
              <div
                style="
                  display: flex;
                  gap: 5px;
                  flex-wrap: wrap;
                  align-items: center;
                "
                v-for="(item, idx) in propertyClasses"
                :key="idx"
              >
                <v-radio
                  :color="primaryBtnColor"
                  :value="item.value"
                  hide-details
                ></v-radio>
                {{ item.name }}
              </div>
            </v-radio-group>
          </v-col>
          <v-col cols="5" class="pb-0">
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                display: flex;
                gap: 5px;
              "
            >
              Transaction Type
              <div style="color: red">*</div>
            </div>
          </v-col>
          <v-col cols="7" class="pb-1">
            <v-radio-group inline hide-details>
              <div
                style="
                  display: flex;
                  gap: 5px;
                  flex-wrap: wrap;
                  align-items: center;
                "
                v-for="(item, idx) in transactionTypes"
                :key="idx"
              >
                <v-radio
                  :color="primaryBtnColor"
                  :value="item.value"
                  hide-details
                ></v-radio>
                {{ item.name }}
              </div>
            </v-radio-group>
          </v-col>
          <v-col cols="6" class="pb-2">
            <div style="display: flex; gap: 3%; align-items: center">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  padding-bottom: 5px;
                  display: flex;
                  gap: 5px;
                "
              >
                Preferred Project
                <div style="color: red">*</div>
              </div>
              <div style="flex: 1 0 auto">
                <v-autocomplete
                  v-model="preferredApartment"
                  min-width="200px"
                  placeholder="Select from the list"
                  :items="apartmentList"
                  hide-details
                  density="compact"
                  variant="outlined"
                  bg-color="white"
                ></v-autocomplete>
              </div>
            </div>
          </v-col>
          <v-col cols="6" class="pb-2">
            <div
              style="
                display: flex;
                gap: 5px;
                flex-wrap: wrap;
                align-items: center;
              "
            >
              <v-checkbox
                v-model="furnishingType"
                :color="primaryBtnColor"
                hide-details
                density="compact"
              ></v-checkbox>
              Look for other projects as well
            </div>
          </v-col>
          <v-col cols="12" class="pb-3 pt-5">
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                padding-bottom: 5px;
                display: flex;
                gap: 5px;
              "
            >
              Allocated Areas
              <div style="color: red">*</div>
            </div>
            <v-card
              class="pa-3 mb-3"
              variant="outlined"
              color="#cbcbcb"
              rounded="lg"
              v-if="allocatedAreasArray.length > 0"
            >
              <v-data-table
                density="compact"
                :headers="headers"
                :items="allocatedAreasArray"
                :fixed-header="true"
                class="custom-table"
                hide-default-footer
              >
                <template v-slot:[`item.cities`]="props">
                  {{ props.item.cities.join(",") }}
                </template>
                <template v-slot:[`item.action`]="props">
                  <div
                    v-if="props"
                    style="
                      display: flex;
                      align-items: center;
                      gap: 5%;
                      flex-wrap: wrap;
                    "
                  >
                    <v-btn
                      @click.stop="openAddLocationsDialog('VIEW', props.item)"
                      density="compact"
                      variant="outlined"
                      :color="btnColor"
                      >View</v-btn
                    >
                    <v-btn
                      @click.stop="removeSelectedArea(props.item)"
                      density="compact"
                      variant="outlined"
                      :color="btnColor"
                      >Remove</v-btn
                    >
                  </div>
                </template>
              </v-data-table>
            </v-card>

            <div style="display: flex; gap: 1%; align-items: center">
              <div v-if="allocatedAreasArray.length > 0">Add More</div>
              <v-btn
                variant="outlined"
                style="font-weight: bold"
                class="main-btn-color-class px-5"
                @click="openAddLocationsDialog('ADD')"
                ><v-icon class="mr-3">mdi-plus-box</v-icon>
                Locations
              </v-btn>
            </div>
          </v-col>
          <v-col cols="6" class="pb-0 pt-4">
            <!-- <div style="display: flex; gap: 3%; align-items: center"> -->
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                padding-bottom: 5px;
                display: flex;
                gap: 5px;
              "
            >
              No of Rooms
              <div style="color: red">*</div>
            </div>
            <div style="flex: 1 0 auto">
              <v-text-field
                v-model="noOfRooms"
                type="number"
                variant="outlined"
                density="compact"
                persistent-counter
                placeholder="Number"
                bg-color="white"
                hide-details
              ></v-text-field>
            </div>
            <!-- </div> -->
          </v-col>
          <v-col cols="6" class="pb-0 pt-4">
            <!-- <div style="display: flex; gap: 3%; align-items: center"> -->
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                padding-bottom: 5px;
                display: flex;
                gap: 5px;
              "
            >
              No of Parkings
              <div style="color: red">*</div>
            </div>
            <div style="flex: 1 0 auto">
              <v-text-field
                v-model="noOfParking"
                type="text"
                variant="outlined"
                density="compact"
                persistent-counter
                placeholder="Number"
                bg-color="white"
                hide-details
              ></v-text-field>
            </div>
            <!-- </div> -->
          </v-col>
          <v-col cols="3" class="pb-2 pt-6">
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                display: flex;
                gap: 5px;
              "
            >
              Square Feet Area
              <div style="color: red">*</div>
            </div>
          </v-col>
          <v-col cols="4" class="pb-2 pt-6">
            <v-range-slider
              v-model="sqftArea"
              step="10"
              :color="primaryBtnColor"
              thumb-label="always"
              hide-details
            ></v-range-slider>
          </v-col>
          <v-col cols="5">
            <div
              style="
                display: grid;
                grid-template-columns: 1fr 1fr;
                column-gap: 5%;
              "
            >
              <div>
                <div
                  style="
                    font-size: 16px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                    gap: 5px;
                  "
                >
                  Minimum
                  <div style="color: red">*</div>
                </div>
                <div style="flex: 1 0 auto">
                  <v-text-field
                    v-model="noOfParking"
                    type="text"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Number"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </div>
              <div>
                <div
                  style="
                    font-size: 16px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                    gap: 5px;
                  "
                >
                  Maximum
                  <div style="color: red">*</div>
                </div>
                <div style="flex: 1 0 auto">
                  <v-text-field
                    v-model="noOfParking"
                    type="text"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Number"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </div>
            </div>
          </v-col>
          <v-col cols="5" class="pb-0">
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                display: flex;
                gap: 5px;
              "
            >
              Furnishing
              <div style="color: red">*</div>
            </div>
          </v-col>
          <v-col cols="7" class="pb-0">
            <div style="display: flex; gap: 5px; flex-wrap: wrap">
              <div
                v-for="(item, idx) in furnishingTypes"
                :key="idx"
                style="
                  display: flex;
                  gap: 10px;
                  align-items: center;
                  width: fit-content;
                "
              >
                <v-checkbox
                  :color="primaryBtnColor"
                  v-model="furnishingType"
                  :value="item.value"
                  hide-details
                ></v-checkbox>
                <div style="width: 100%">
                  {{ item.name }}
                </div>
              </div>
            </div>
          </v-col>
          <v-col cols="3" class="pb-2 pt-6">
            <div
              style="
                font-size: 16px;
                font-weight: bold;
                display: flex;
                gap: 5px;
              "
            >
              Budget
              <div style="color: red">*</div>
            </div>
          </v-col>
          <v-col cols="4" class="pb-2 pt-6">
            <v-range-slider
              v-model="sqftArea"
              step="10"
              thumb-label="always"
              :color="primaryBtnColor"
              hide-details
            ></v-range-slider>
          </v-col>
          <v-col cols="5">
            <div
              style="
                display: grid;
                grid-template-columns: 1fr 1fr;
                column-gap: 5%;
              "
            >
              <div>
                <div
                  style="
                    font-size: 16px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                    gap: 5px;
                  "
                >
                  Minimum
                  <div style="color: red">*</div>
                </div>
                <div style="flex: 1 0 auto">
                  <v-text-field
                    v-model="noOfParking"
                    type="text"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Number"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </div>
              <div>
                <div
                  style="
                    font-size: 16px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                    gap: 5px;
                  "
                >
                  Maximum
                  <div style="color: red">*</div>
                </div>
                <div style="flex: 1 0 auto">
                  <v-text-field
                    v-model="noOfParking"
                    type="text"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder="Number"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-tabs-window-item>
    </v-tabs-window>
    <v-row
      class="rowContainerWrapper py-2 main-v-card-border-color-class list-wrapper-background-color"
      style="flex: 0"
      justify="center"
      align="center"
    >
      <v-btn
        class="main-btn-theme-class"
        variant="outlined"
        style="font-weight: 600; display: flex; background-color: white"
        @click="openBuyerRequirmentsDialog"
        >Create {{ selectedProperty }}</v-btn
      >
    </v-row>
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
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import PropertyListDialog from "@/components/buyers/BuyerRequirementDialog.vue";

export default {
  data() {
    return {
      primaryBtnColor: ColorVariables.mainTxtColor,
      showLoactionsDialog: false,
      addedLocations: [
        "Kurana, Negombo, Gampaha District",
        "Bandarawatta, Gampaha, Gampaha District",
        "Colombo 02, Colombo, Colombo District ",
        "Jaela, Gampaha, Gampaha District ",
      ],
      requirementList: ["Property 1", "Property 2"],
      selectedProperty: "Property 1",
      tabValue: "Apartments",
      tabs: [
        { name: "Land", value: "Land" },
        { name: "Houses", value: "Houses" },
        { name: "Apartments", value: "Apartments" },
      ],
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
      headers: [
        { title: "Cities", key: "cities" },
        { title: "Latitude", key: "latitude" },
        { title: "Longitude", key: "longitude" },
        { title: "Radius", key: "radius" },
        { title: "Action", key: "action" },
      ],
      showPropertyList: false,
    };
  },
  components: {
    SetAcceptableLocation,
    PropertyListDialog,
  },
  methods: {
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
</style>
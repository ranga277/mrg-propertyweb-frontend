<template>
  <div>
    <v-card
      class="pa-6 my-2"
      style="border-radius: 5px; border: 1px solid #9d9393"
    >
      <div
        style="
          font-size: 20px;
          font-weight: bold;
          padding-bottom: 5px;
          display: flex;
        "
      >
        Buyer Requirements
      </div>
      <v-row style="flex: 0" class="pa-3">
        <div
          style="width: 100%; border: 1px solid #6475c9; border-radius: 5px"
          class="pa-1 d-flex"
        >
          <v-btn height="50px" color="rgba(11, 47, 116, 1)" class="mr-1">
            <div class="d-flex flex-column align-center">
              <v-img src="@/assets/addIcon.svg" height="25" width="25"> </v-img>
            </div>
          </v-btn>

          <v-tabs v-model="tabValue" :items="propertyList">
            <template v-slot:tab="{ item }">
              <v-tab
                :value="item.id"
                elevation="4"
                style="
                  border-top-left-radius: 5px;
                  border-top-right-radius: 5px;
                  background-color: white;
                "
                :style="
                  item.id === tabValue
                    ? 'border: 2px solid;'
                    : 'border: 1px solid gray ;'
                "
                selectedClass="selectedTab"
                class="mr-1"
              >
                {{ item.value }}
              </v-tab>
            </template>
          </v-tabs>
        </div>
      </v-row>
      <v-row class="rowContainerWrapper mt-2" style="flex: 0">
        <v-spacer></v-spacer>
        <v-tabs
          style="
            background-color: rgba(228, 238, 255, 1);
            border: solid 1px rgba(170, 191, 255, 1);
            border-radius: 10px;
          "
          v-model="tabValue"
          :items="tabs"
          selectedClass="selectedTab"
        >
          <template v-slot:tab="{ item }">
            <v-tab
              :value="item.value"
              @click="tabValueChanged(item.value)"
              style="
                background-color: rgba(228, 238, 255, 1);
                border: solid 1px rgba(228, 238, 255, 1);
                border-radius: 10px;
              "
              selectedClass="selectedTab"
            >
              <div class="d-flex flex-column">
                <span>{{ item.name }}</span>
              </div>
            </v-tab>
          </template>
        </v-tabs>
        <v-spacer></v-spacer>
      </v-row>
      <div
        style="
          font-size: 20px;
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

      <v-row class="pb-2">
        <v-col cols="3">
          <div
            style="
              font-size: 20px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
            "
          >
            Acceptable Locations
            <div style="color: red">*</div>
          </div>
          <v-btn
            color="white"
            class="active-button pl-8 pr-8 ma-1"
            @click="openAddLocationsDialog"
            ><v-icon class="mr-3">mdi-plus-box</v-icon>Add</v-btn
          >
        </v-col>
        <v-col cols="9">
          <v-card
            class="pt-0 mt-0"
            style="border-radius: 5px; border: 1px solid #dbdcde"
          >
            <v-row class="pa-2">
              <div
                v-if="addedLocations.length === 0"
                class="pa-2 pb-10"
                style="color: #86868d"
              >
                Selected 10 locations displayed as labels here
              </div>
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
          grid-template-columns: 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div>
          <div
            style="
              font-size: 20px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
            "
          >
            Preferred Apartment
            <div style="color: red">*</div>
          </div>
          <div class="mb-5">
            <v-select
              v-model="preferredApartment"
              min-width="200px"
              placeholder="Select from the list"
              :items="apartmentList"
              hide-details
              density="compact"
              variant="outlined"
              bg-color="white"
            ></v-select>
          </div>
        </div>
        <div class="ml-4">
          <div
            style="
              font-size: 20px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
            "
          >
            Number of Rooms
            <div style="color: red">*</div>
          </div>
          <div class="mb-5">
            <v-text-field
              v-model="noOfRooms"
              type="number"
              label="Number"
              variant="outlined"
              density="compact"
              persistent-counter
              placeholder=""
              bg-color="white"
              hide-details
            ></v-text-field>
          </div>
        </div>
        <div class="ml-4">
          <div
            style="
              font-size: 20px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
            "
          >
            Rent/Cost if Buying
            <div style="color: red">*</div>
          </div>
          <div class="mb-5">
            <v-text-field
              v-model="rent"
              type="number"
              label="Value"
              variant="outlined"
              density="compact"
              persistent-counter
              placeholder=""
              bg-color="white"
              hide-details
            ></v-text-field>
          </div>
        </div>
      </div>
      <div
        style="
          font-size: 20px;
          font-weight: bold;
          padding-bottom: 5px;
          display: flex;
        "
      >
        Furnishing
        <div style="color: red">*</div>
      </div>
      <v-row class="mx-0 mb-2">
        <div class="d-flex align-center">
          <v-checkbox
            v-model="furnishingType"
            value="Furnished"
            hide-details
            density="compact"
          ></v-checkbox>
          <div>Furnished</div>
        </div>
        <div class="d-flex align-center ml-10">
          <v-checkbox
            v-model="furnishingType"
            value="Semi Furnished"
            hide-details
            density="compact"
          ></v-checkbox>
          <div>Semi Furnished</div>
        </div>
        <div class="d-flex align-center ml-10">
          <v-checkbox
            value="Unfurnished"
            hide-details
            density="compact"
          ></v-checkbox>
          <div>Unfurnished</div>
        </div>
      </v-row>
      <div
        style="
          display: grid;
          grid-template-columns: 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div>
          <div
            style="
              font-size: 20px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
            "
          >
            Square feet Area
            <div style="color: red">*</div>
          </div>
          <div class="mb-10">
            <v-text-field
              v-model="sqftArea"
              type="text"
              label="Value"
              variant="outlined"
              density="compact"
              persistent-counter
              placeholder=""
              bg-color="white"
              hide-details
            ></v-text-field>
          </div>
        </div>
        <div class="mx-4">
          <div
            style="
              font-size: 20px;
              font-weight: bold;
              padding-bottom: 5px;
              display: flex;
            "
          >
            Number of parking
            <div style="color: red">*</div>
          </div>
          <div class="mb-10">
            <v-text-field
              v-model="noOfParking"
              type="text"
              label="Default 01"
              variant="outlined"
              density="compact"
              persistent-counter
              placeholder=""
              bg-color="white"
              hide-details
            ></v-text-field>
          </div>
        </div>
      </div>
      <v-row
        class="rowContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <v-btn
          color="white"
          class="active-button pl-8 pr-8 ma-2"
          @click="openBuyerRequirmentsDialog"
          >Create {{ selectedProperty }}</v-btn
        >
      </v-row>
    </v-card>

    <SetAcceptableLocation
      :title="'Set Acceptable Locations'"
      :subTitle="'Can set up to 10 pins'"
      :isRadiusInputAvailable="true"
      :locationSelectTopic="'Select Locations'"
      :showLoactionsDialog="showLoactionsDialog"
      @close-dialog-set-location="closeAddLocationsDialog"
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
                  <div
                    v-for="(item, idx) in addedLocations"
                    :key="idx"
                    style=""
                  >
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
              <div
                style="font-weight: bold; padding-bottom: 5px; display: flex"
              >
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
              <div
                style="font-weight: bold; padding-bottom: 5px; display: flex"
              >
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
              <div
                style="font-weight: bold; padding-bottom: 5px; display: flex"
              >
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
              <div
                style="font-weight: bold; padding-bottom: 5px; display: flex"
              >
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
              <div
                style="font-weight: bold; padding-bottom: 5px; display: flex"
              >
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
  </div>
</template>

<script>
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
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
      propertyList: ["Property 1", "Property 2"],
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
      sqftArea: 0,
      noOfParking: 0,
      furnishingType: "Furnished",
      showBuyerRequirementsDialog: false,
      buyerRequirementsConfirmed: false,
    };
  },
  components: {
    SetAcceptableLocation,
  },
  methods: {
    openAddLocationsDialog() {
      this.showLoactionsDialog = true;
    },
    closeAddLocationsDialog() {
      this.showLoactionsDialog = false;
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
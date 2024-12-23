<template>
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
              class="custom-error-field"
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
export default {
  data() {
    return {
      buyerRequirementsConfirmed: false,
      showBuyerRequirementsDialog: false,
      addedLocations: [
        "Kurana, Negombo, Gampaha District",
        "Bandarawatta, Gampaha, Gampaha District",
        "Colombo 02, Colombo, Colombo District ",
        "Jaela, Gampaha, Gampaha District ",
      ],
    };
  },
  methods: {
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
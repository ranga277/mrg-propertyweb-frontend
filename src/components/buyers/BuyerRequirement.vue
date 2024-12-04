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
      style="flex: 1 0 auto; display: flex; flex-direction: column"
      class="custom-v-tab-window-class"
    >
      <v-tabs-window-item
        style="display: flex; flex-direction: column; flex: 1 0 auto"
        v-for="(item, n) in requirementList"
        :key="n"
        :value="n"
      >
        <v-row class="mx-0 my-2">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
            <div
              class="main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <div style="flex: 0">
                <v-row class="rowContainerWrapper">
                  <v-col cols="3">
                    <div style="display: flex; gap: 3%; align-items: center">
                      <div class="info-header">Transaction Type :</div>
                      <div class="info-text">
                        {{ buyerObj.fullName ? buyerObj.fullName : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Locations :</div>
                      <div class="info-text">
                        {{ buyerObj.email ? buyerObj.email : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Budget :</div>
                      <div class="info-text">
                        {{
                          buyerObj.mobileNumber ? buyerObj.mobileNumber : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Preferred Project :</div>
                      <div class="info-text">
                        {{
                          buyerObj.whatsAppNumber
                            ? buyerObj.whatsAppNumber
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">No of Rooms :</div>
                      <div class="info-text">
                        {{ buyerObj.address ? buyerObj.address : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Square feet area :</div>
                      <div class="info-text">
                        {{ buyerObj.city ? buyerObj.city : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">No of Parkings :</div>
                      <div class="info-text">
                        {{ buyerObj.country ? buyerObj.country : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Furnishing :</div>
                      <div
                        class="info-text"
                        style="
                          display: flex;
                          justify-content: space-between;
                          flex-wrap: wrap;
                          align-items: center;
                          flex: 1 0 auto;
                        "
                      >
                        {{ buyerObj.idNumber ? buyerObj.idNumber : "---" }}
                        <!-- <div
                          :disabled="loadingData"
                          style="
                            cursor: pointer;
                            text-decoration: underline;
                            color: #366bfd;
                            font-size: 14px;
                          "
                        >
                          view
                        </div> -->
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="12">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Shared Property Link :</div>
                      <div class="info-text">
                        {{ buyerObj.country ? buyerObj.country : "---" }}
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>
            <v-row
              class="mx-0 mt-2 mb-0"
              style="display: flex; flex-direction: column; flex: 1 0 auto"
            >
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  width: 100%;
                  border-radius: 10px;
                "
                class="main-v-card-border-color-class list-wrapper-background-color pb-2"
              >
                <div
                  class="pb-2 px-2 pt-0"
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                  "
                >
                  <div style="font-size: 18px; font-weight: bold">
                    Interested Property List
                  </div>
                  <div
                    class="mt-2"
                    style="
                      border: 2px solid #cbcbcb;
                      border-radius: 10px;
                      width: 60%;
                    "
                  >
                    <div
                      style="
                        display: flex;
                        flex-direction: row;
                        border-radius: 5px;
                        background-color: white;
                        width: 100%;
                        border-radius: 10px;
                      "
                      class="pa-1 v-card-content-txt-color"
                    >
                      <div
                        class="pr-2"
                        style="
                          border-right: 1px solid #cbcbcb;
                          display: flex;
                          align-items: center;
                        "
                      >
                        <div
                          style="
                            display: flex;
                            align-items: center;
                            font-weight: 700;
                          "
                          variant="text"
                        >
                          <v-icon style="color: #0b2f74" class="pr-2"
                            >mdi-filter-outline</v-icon
                          >Filter by
                        </div>
                      </div>
                      <div class="px-2" style="border-right: 1px solid #cbcbcb">
                        <v-select
                          :items="statuses"
                          min-width="130"
                          variant="plain"
                          density="compact"
                          hide-details
                          label="State"
                          v-model="filteredStatus"
                          @update:modelValue="filterStatusValueChanged"
                        ></v-select>
                      </div>

                      <div
                        class="px-2"
                        style="border-right: 1px solid #cbcbcb; flex: 1 0 auto"
                      >
                        <v-text-field
                          variant="plain"
                          density="compact"
                          hide-details
                          v-model="searchStr"
                          @keydown.enter="searchEnterClicked"
                          @click:append-inner="searchEnterClicked"
                          placeholder="Name | Whatsapp Number | Mobile Number | Email"
                          append-inner-icon="mdi-magnify"
                        >
                        </v-text-field>
                      </div>
                      <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                                <v-select min-width="130" variant="plain" density="compact" hide-details
                                    label="Type"></v-select>
                            </div> -->
                      <div
                        class="pl-2"
                        style="display: flex; align-items: center"
                      >
                        <v-btn
                          style="color: #ea0234; font-weight: 700"
                          variant="text"
                          @click="resetFilter"
                          ><v-icon style="color: #ea0234" class="pr-2"
                            >mdi-replay</v-icon
                          >Reset Filter</v-btn
                        >
                      </div>
                    </div>
                  </div>
                </div>
                <!-- <div> -->

                <!-- </div> -->
                <!-- <v-row class="rowContainerWrapper pr-4 pb-4"> -->
                <v-card
                  variant="outlined"
                  color="#cbcbcb"
                  style="
                    background-color: white;
                    display: flex;
                    flex-direction: column;
                    flex: 1 0 auto;
                  "
                  class="mx-2"
                  rounded="lg"
                >
                  <div
                    style="
                      display: flex;
                      flex-direction: column;
                      flex: 1 0 auto;
                    "
                    class="main-txt-color-class"
                  >
                    <v-data-table
                      style="flex: 1 0 auto; overflow-y: auto; height: 100px"
                      :headers="headers"
                      :loading="loading"
                      :items="items"
                      :fixed-header="true"
                      item-value="adGroupID"
                      :items-per-page="itemsPerPage"
                      class="custom-table"
                      @click:row="openSelectedRowDialog"
                      hide-default-footer
                    >
                      <template v-slot:[`item.imageUrl`]="{ item }">
                        <TableThumbnailImageComponent :item="item" />
                      </template>
                    </v-data-table>

                    <!-- <v-row> -->
                  </div>
                </v-card>
              </div>
            </v-row>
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
import PropertyListDialog from "@/components/PropertyListDialog.vue";
import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";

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
        { title: "Image", key: "imageUrl", width: "120px" },
        { title: "Date", key: "createdAtReadable" },
        {
          title: "Property Class",
          key: "propertyClass",
          minWidth: "150px",
        },
        {
          title: "Transaction Type",
          key: "rentOrSell",
          minWidth: "150px",
        },
        {
          title: "Area / City",
          key: "locationCity",
          minWidth: "150px",
        },
        {
          title: "State",
          key: "status",
          minWidth: "150px",
        },
        // {
        //   title: "Last Com. Trail Note",
        //   key: "lastCom.TrailNote",
        //   minWidth: "150px",
        // },
      ],
      showPropertyList: false,
      buyerObj: {
        id: "",
        fullName: "",
        email: "",
        contactNumbers: "",
        whatsAppNumber: "",
        address: "",
        overseasNumber: "",
        secondEmail: "",
        sourceType: "",
        dateOfAdvertisement: "",
        status: "",
        createdAt: "",
        updatedAt: "",
      },
      statuses: ["DRAFT", "RUNNING", "APPROVED"],
      filteredStatus: null,
      searchStr: "",
      loading: false,
      itemsPerPage: 10,
      currentPage: 1,
    };
  },
  components: {
    SetAcceptableLocation,
    PropertyListDialog,
    TableThumbnailImageComponent
  },
  methods: {
    searchEnterClicked() {},
    resetFilter() {
      this.searchStr = "";
    },
    reloadList() {},
    firstPage() {
      this.currentPage = 1;
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
    },
    filterStatusValueChanged() {},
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
</style>

<style>
.custom-v-tab-window-class .v-window__container {
  flex: 1 0 auto !important;
}
</style>
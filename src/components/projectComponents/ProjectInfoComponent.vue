<template>
  <div v-if="activeTab === tabType.INFO" style="display: flex; flex: 1 0 auto">
    <v-row class="rowContainerWrapper mt-2" style="overflow-y: auto">
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; gap: 10px; flex: 1 0 auto"
      >
        <v-row
          class="rowContainerWrapper pa-2 main-v-card-border-color-class"
          style="
            border-radius: 10px;
            background-color: #f5f5f5;
            display: flex;
            justify-content: space-between;
            flex: 0;
            cursor: pointer;
          "
        >
          <div>Project Details</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          style="
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex: 0;
          "
        >
          <div style="font-weight: bold" class="px-1 pt-3">General Details</div>
        </v-row>
        <div
          class="main-v-card-border-color-class"
          style="border-radius: 10px; background-color: white"
        >
          <div style="flex: 0">
            <v-row class="rowContainerWrapper">
              <v-col cols="3">
                <div style="display: flex; gap: 3%; align-items: center">
                  <div class="info-header">Project Name</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Developer</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3">
                <div style="display: flex; gap: 3%; align-items: center">
                  <div class="info-header">Prj Address</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Contractor</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3">
                <div style="display: flex; gap: 3%; align-items: center">
                  <div class="info-header">Location</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Description</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Landmarks</div>
                  <div class="info-text">---</div>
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
                  <div class="info-header">Distance</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Town</div>
                  <div class="info-text">---</div>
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
                  <div class="info-header">Distance</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Bus Stop</div>
                  <div class="info-text">---</div>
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
                  <div class="info-header">Distance</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Railway Station</div>
                  <div class="info-text">---</div>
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
                  <div class="info-header">Distance</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <v-checkbox
                    :color="primaryBtnColor"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  Water Sump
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
                  <v-checkbox
                    :color="primaryBtnColor"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  Pressure Pump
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
                  <div class="info-header">Standby Generator</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3">
                <div
                  style="display: flex; align-items: center; flex-wrap: wrap"
                >
                  <div class="info-header mr-5">Parking</div>
                  <v-checkbox
                    :color="primaryBtnColor"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  <div class="info-header">Common</div>
                  <v-checkbox
                    :color="primaryBtnColor"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  <div class="info-header">Dedicated</div>
                </div>
              </v-col>
            </v-row>
          </div>
        </div>

        <v-row
          class="rowContainerWrapper"
          style="
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex: 0;
          "
        >
          <div style="font-weight: bold" class="px-1 pt-3">Tower Details</div>
        </v-row>
        <div
          class="main-v-card-border-color-class"
          style="border-radius: 10px; background-color: white"
        >
          <div style="flex: 0">
            <v-row class="rowContainerWrapper">
              <v-col cols="3">
                <div style="display: flex; gap: 3%; align-items: center">
                  <div class="info-header">NO. Towers</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3"></v-col>
              <v-col cols="3">
                <div
                  style="
                    display: flex;
                    gap: 3%;
                    align-items: center;
                    flex-wrap: wrap;
                  "
                >
                  <div class="info-header">Tower 01</div>
                </div>
              </v-col>
              <v-col cols="3">
                <div style="display: flex; gap: 3%; align-items: center">
                  <div class="info-header">NO. Floors</div>
                  <div class="info-text">---</div>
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
                  <div class="info-header">Units per Floor</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
              <v-col cols="3">
                <div style="display: flex; gap: 3%; align-items: center">
                  <div class="info-header">Elevators</div>
                  <div class="info-text">---</div>
                </div>
              </v-col>
            </v-row>
          </div>
        </div>

        <v-row
          class="rowContainerWrapper"
          style="
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex: 0;
          "
        >
          <div style="font-weight: bold" class="px-1 pt-3">
            Common Facilities
          </div>
        </v-row>
        <div
          class="main-v-card-border-color-class"
          style="border-radius: 10px; background-color: white"
        >
          <div style="flex: 0">
            <div
              style="
                display: grid;
                grid-template-columns: 1fr 1fr 1fr 1fr;
                row-gap: 5px;
                column-gap: 5px;
              "
            >
              <div
                v-for="(item, idx) in commonFacilities"
                :key="idx"
                class="d-flex align-center"
              >
                <v-checkbox
                  v-model="item.selected"
                  hide-details
                  :color="primaryColor"
                  density="compact"
                ></v-checkbox>
                <div>{{ item.name }}</div>
              </div>
            </div>
          </div>
        </div>

        <v-row
          class="rowContainerWrapper"
          style="
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex: 0;
          "
        >
          <div style="font-weight: bold" class="px-1 pt-3">
            Additional Features
          </div>
        </v-row>
        <div
          class="main-v-card-border-color-class"
          style="border-radius: 10px; background-color: white"
        >
          <div style="flex: 0">
            <div
              style="
                display: grid;
                grid-template-columns: 1fr 1fr 1fr 1fr;
                row-gap: 5px;
                column-gap: 5px;
              "
            >
              <div
                v-for="(item, idx) in additionalFeatures"
                :key="idx"
                class="d-flex align-center"
              >
                <v-checkbox
                  v-model="item.selected"
                  hide-details
                  :color="primaryColor"
                  density="compact"
                ></v-checkbox>
                <div>{{ item.name }}</div>
              </div>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import CommonFunctions from "@/commons/CommonFunctions";
import EventBus from "@/commons/EventBus";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      showProjectDetails: false,
      showApartmentDetails: true,
      projectRequestObj: {},
      apartmentRequestObj: {},
      projectObj: {},
      commonFacilities: [
        { name: "Swimming Pool" },
        { name: "Gym" },
        { name: "Meeting Room" },
        { name: "Coffee Shop" },
        { name: "Kids Play Area" },
        { name: "Mini Mall" },
        { name: "Driver Rest Room" },
        { name: "Vehicle Washing Bay" },
        { name: "Service Lift" },
        { name: "Central Gas" },
        { name: "ATM" },
        { name: "E. Vehicle Charging Place" },
      ],
      additionalFeatures: [
        { name: "Recreation Space" },
        { name: "Banquette Hall" },
        { name: "Club House" },
        { name: "Squash" },
        { name: "Tennis" },
        { name: "Badminton" },
        { name: "Pharmacy" },
        { name: "Supermarket" },
        { name: "Salon" },
        { name: "Laundry" },
        { name: "Jogging Track" },
        { name: "Shopping Mall" },
      ],
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    propertyProjectDetailObj: Object,
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj info: ", val);
        this.apartmentRequestObj = val;
      } else {
        this.apartmentRequestObj = {};
      }
    },
    propertyProjectDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        // console.log("propertyDetailObj info: ", val);
        this.projectRequestObj = val;
      } else {
        this.projectRequestObj = {};
      }
    },
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on("property-status-change-emitted", this.statusChanged);
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off("property-status-change-emitted", this.statusChanged);
  },

  methods: {
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
    statusChanged(status) {
      this.apartmentRequestObj.status = status;
    },
    closeNavigationDrawer() {
      this.showProjectDetails = false;
      this.showApartmentDetails = true;
      this.projectRequestObj = {};
      this.apartmentRequestObj = {};
    },
    toggleProjectDetails() {
      this.showProjectDetails = !this.showProjectDetails;
      this.showApartmentDetails = !this.showApartmentDetails;
      console.log("hdsh: ", this.showApartmentDetails, this.showProjectDetails);
    },
    toggleApartmentDetails() {
      this.showApartmentDetails = !this.showApartmentDetails;
      this.showProjectDetails = !this.showProjectDetails;
    },
  },
};
</script>

<style></style>

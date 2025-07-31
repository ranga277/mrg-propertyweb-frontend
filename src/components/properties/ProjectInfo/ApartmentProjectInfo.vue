<template>
  <v-col
    class="pa-0"
    style="
      display: flex;
      flex-direction: column;
      gap: 4px;
      height: 100px;
      flex: 1 0 auto;
    "
  >
    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
        border-bottom: 1px solid black;
      "
    >
      <div style="font-weight: bold; font-size: 20px">General Details</div>
    </v-row>
    <div style="display: flex; flex-direction: column; gap: 4px">
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Project Id</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.projectId ? dataObj.projectId : "---" }}
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Project Name</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.name ? dataObj.name : "---" }}
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Developer</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.company ? dataObj.company : "---" }}
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Project Address</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.address ? dataObj.address : "---" }}
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Contractor</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.contractor ? dataObj.contractor : "---" }}
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col
          class="pa-0 text-label-style"
          cols="12"
          md="2"
          style="align-self: center"
        >
          <div>Location</div>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <div style="display: flex; align-items: center; gap: 3%">
            <div class="text-value-style">
              :
              {{
                dataObj.province &&
                dataObj.district &&
                dataObj.locationCity &&
                dataObj.dsDivision
                  ? dataObj.province +
                    ", " +
                    dataObj.district +
                    " District, " +
                    dataObj.locationCity +
                    " City, " +
                    dataObj.dsDivision +
                    " District Secretory Division"
                  : "---"
              }}
            </div>

            <div>
              <v-btn
                v-if="
                  isPublic == false ||
                  (isPublic &&
                    unitRequestObj &&
                    unitRequestObj.isLocationCanShare)
                "
                :color="primaryColor"
                size="small"
                @click="viewLocation"
                variant="outlined"
              >
                <v-icon left>mdi-map-marker</v-icon>
                View
              </v-btn>
            </div>
            <div>
              <v-btn
                v-if="
                  isPublic == false ||
                  (isPublic &&
                    unitRequestObj &&
                    unitRequestObj.isLocationCanShare)
                "
                :color="primaryColor"
                style="color: white"
                size="small"
                @click="
                  copyLocation(
                    dataObj.locationLatitude,
                    dataObj.locationLongitude
                  )
                "
                outlined
              >
                <v-icon left>mdi-content-copy</v-icon>
                {{ buttonText }}
              </v-btn>
            </div>
            <div>
              <v-btn
                v-if="
                  isPublic == false ||
                  (isPublic &&
                    unitRequestObj &&
                    unitRequestObj.isLocationCanShare)
                "
                :color="primaryColor"
                style="color: white"
                size="small"
                @click="
                  goToLocation(
                    dataObj.locationLatitude,
                    dataObj.locationLongitude
                  )
                "
                outlined
              >
                <v-icon left>mdi-map-marker</v-icon>
                Open in Maps
              </v-btn>
            </div>
          </div>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0" cols="12" md="2">
          <v-row class="rowContainerWrapper text-label-style">
            Local Authority Area
          </v-row>
        </v-col>
        <v-col class="pa-0" cols="12" md="10">
          <v-row class="rowContainerWrapper text-value-style">
            :
            {{
              dataObj.localAuthorityArea ? dataObj.localAuthorityArea : "---"
            }}
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Town</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.addressTown ? dataObj.addressTown : "---" }}
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Additional Notes</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.additionalNotes ? dataObj.additionalNotes : "---" }}
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper" v-if="dataObj.landmarks.length > 0">
        <v-col class="pa-0" cols="12" md="5">
          <div class="text-label-style">Landmarks</div>
          <v-card
            class="main-v-card-border-color-class pa-2 list-wrapper-background-color my-2"
            variant="outlined"
          >
            <v-data-table
              density="compact"
              :headers="landmarksHeaders"
              :items="dataObj.landmarks"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper" v-if="dataObj.towns.length > 0">
        <v-col class="pa-0" cols="12" md="5">
          <div class="text-label-style">Towns</div>
          <v-card
            class="main-v-card-border-color-class pa-2 list-wrapper-background-color my-2"
            variant="outlined"
          >
            <v-data-table
              density="compact"
              :headers="townsHeaders"
              :items="dataObj.towns"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper" v-if="dataObj.busStops.length > 0">
        <v-col class="pa-0" cols="12" md="5">
          <div class="text-label-style">Bus Stops</div>

          <v-card
            class="main-v-card-border-color-class pa-2 list-wrapper-background-color my-2"
            variant="outlined"
          >
            <v-data-table
              density="compact"
              :headers="busStopsHeaders"
              :items="dataObj.busStops"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row
        class="rowContainerWrapper"
        v-if="dataObj.railwayStations.length > 0"
      >
        <v-col class="pa-0" cols="12" md="5">
          <div class="text-label-style">Railway Stations</div>

          <v-card
            class="main-v-card-border-color-class pa-2 list-wrapper-background-color my-2"
            variant="outlined"
          >
            <v-data-table
              density="compact"
              :headers="railwayStationsHeaders"
              :items="dataObj.railwayStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row
        class="rowContainerWrapper"
        v-if="dataObj.metroStations.length > 0"
      >
        <v-col class="pa-0" cols="12" md="5">
          <div class="text-label-style">Metro Stations</div>
          <v-card
            class="main-v-card-border-color-class pa-2 list-wrapper-background-color my-2"
            variant="outlined"
          >
            <v-data-table
              density="compact"
              :headers="metroStationsHeaders"
              :items="dataObj.metroStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <!-- 
      <v-row class="rowContainerWrapper"  v-if="dataObj.busStops.length > 0">
        <v-col class="pa-0 pr-3">
          <v-card
           
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="busStopsHeaders"
              :items="dataObj.busStops"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        <v-col class="pa-0 pl-3">
          <v-card
            v-if="dataObj.railwayStations.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="railwayStationsHeaders"
              :items="dataObj.railwayStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-card
            v-if="dataObj.metroStations.length > 0"
            class="pa-3 mb-3"
            variant="outlined"
            color="#cbcbcb"
            rounded="lg"
          >
            <v-data-table
              density="compact"
              :headers="metroStationsHeaders"
              :items="dataObj.metroStations"
              :fixed-header="true"
              class="custom-table"
              hide-default-footer
            >
              <template v-slot:[`item.name`]="{ item }">
                {{ item.name }}
              </template>
              <template v-slot:[`item.distance`]="{ item }">
                {{ item.distance + " Km" }}
              </template>
            </v-data-table>
          </v-card>
        </v-col>
        <v-col class="pa-0 pl-3"></v-col>
      </v-row> -->

      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 text-label-style" cols="12" md="2">
          <div>Standby Generator</div>
        </v-col>
        <v-col class="pa-0 text-value-style" cols="12" md="10">
          : {{ dataObj.standByGenerator ? dataObj.standByGenerator : "---" }}
        </v-col>
      </v-row>

      <v-row class="rowContainerWrapper">
        <v-col
          class="pa-0 text-label-style"
          cols="12"
          md="2"
          style="align-self: center"
        >
          <div>Parking</div>
        </v-col>
        <v-col
          class="pa-0"
          cols="12"
          md="10"
          style="display: flex; align-items: center; gap: 5px"
        >
          :
          <div class="d-flex align-center" style="gap: 3%; width: 100%">
            <div
              class="d-flex align-center"
              v-for="(item, idx) in dataObj.parking"
              :key="idx"
            >
              <div>{{ item.name }}</div>
              <v-checkbox
                v-model="item.selected"
                hide-details
                density="compact"
                readonly
                :color="primaryColor"
              ></v-checkbox>
            </div>
          </div>
        </v-col>
      </v-row>
    </div>
    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
        border-bottom: 1px solid black;
      "
    >
      <div style="font-weight: bold; font-size: 20px">Common Facilities</div>
    </v-row>
    <div>
      <div
        v-if="
          dataObj.commonFacilities.filter((item) => item.selected).length > 0
        "
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.commonFacilities.filter(
            (item) => item.selected
          )"
          :key="idx"
          class="d-flex align-center"
        >
          <v-checkbox
            readonly
            v-model="item.selected"
            hide-details
            density="compact"
            :color="primaryColor"
          ></v-checkbox>
          <div>{{ item.name }}</div>
        </div>
      </div>
      <div
        v-else
        style="
          text-align: center;
          border-radius: 10px;
          border: 1px solid #d3d3d3;
        "
      >
        No data available
      </div>
    </div>
    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
        border-bottom: 1px solid black;
      "
    >
      <div style="font-weight: bold; font-size: 20px" class="">
        Recreational Facilities
      </div>
    </v-row>
    <div>
      <div
        v-if="
          dataObj.additionalFeatures.filter((item) => item.selected).length > 0
        "
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.additionalFeatures.filter(
            (item) => item.selected
          )"
          :key="idx"
          class="d-flex align-center"
        >
          <v-checkbox
            readonly
            v-model="item.selected"
            hide-details
            density="compact"
            :color="primaryColor"
          ></v-checkbox>
          <div>{{ item.name }}</div>
        </div>
      </div>
      <div
        v-else
        style="
          text-align: center;
          border-radius: 10px;
          border: 1px solid #d3d3d3;
        "
      >
        No data available
      </div>
    </div>

    <v-row
      class="rowContainerWrapper"
      style="
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 0;
        border-bottom: 1px solid black;
      "
    >
      <div style="font-weight: bold; font-size: 20px" class="">
        Tower Details
      </div>
    </v-row>
    <v-row class="rowContainerWrapper" v-if="!selectedTower">
      <v-col class="pa-0" cols="12" md="2" style="align-self: center">
        <div>No. of Towers</div>
      </v-col>
      <v-col class="pa-0" cols="12" md="10">
        <div>
          :
          {{
            filterTowers(dataObj.towers, selectedTower).length > 0
              ? filterTowers(dataObj.towers, selectedTower).length
              : "---"
          }}
        </div>
      </v-col>
    </v-row>
    <div>
      <v-col
        v-for="(item, idx) in filterTowers(dataObj.towers, selectedTower)"
        cols="12"
        md="12"
        :key="idx"
        class="main-v-card-border-color-class list-wrapper-background-color mb-3 pa-3"
        style="
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-radius: 5px;
        "
      >
        <v-row class="rowContainerWrapper pa-0">
          <v-col
            class="pa-0 text-label-style"
            cols="12"
            md="2"
            style="align-self: center"
          >
            <div>Tower No. or Name</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="2">
            : {{ item.name ? item.name : "---" }}
          </v-col>
          <v-col
            class="pa-0 pl-4 text-label-style"
            cols="12"
            md="2"
            style="align-self: center"
          >
            <div>No. of Floors</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="2">
            : {{ item.noOfFloors ? item.noOfFloors : "---" }}
          </v-col>
          <v-col
            class="pa-0 pl-4 text-label-style"
            cols="12"
            md="2"
            style="align-self: center"
          >
            <div>Elevators</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="2">
            : {{ item.noOfElevators ? item.noOfElevators : "---" }}
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper">
          <v-col class="pa-0 text-label-style" cols="12" md="2">
            <div>Deed Status</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="2">
            : {{ item.deedStatus ? item.deedStatus : "---" }}
          </v-col>
          <v-col class="pa-0 pl-4 text-label-style" cols="12" md="2">
            <div>Age</div>
          </v-col>
          <v-col class="pa-0 text-value-style" cols="12" md="2">
            :
            {{
              item.yearOfConstruction
                ? claculateAge(item.yearOfConstruction)
                : "---"
            }}
          </v-col>
        </v-row>

        <v-row
          class="rowContainerWrapper"
          style="display: flex; flex-direction: column"
        >
          <div style="border-bottom: 1px solid black">
            Tower Based Facilities
          </div>

          <div
            v-if="item.features && item.features.length > 0"
            style="
              display: grid;
              grid-template-columns: 1fr 1fr 1fr 1fr;
              row-gap: 5px;
              column-gap: 5px;
            "
          >
            <div v-for="(item, idx) in item.features" :key="idx">
              <span class="d-flex align-center">
                <v-checkbox
                  v-model="item.selected"
                  hide-details
                  density="compact"
                  :color="primaryColor"
                  readonly
                ></v-checkbox>
                <div>{{ item.name }}</div>
              </span>
            </div>
          </div>
          <div v-else style="padding-top: 5px">No tower based facilities</div>
        </v-row>
      </v-col>
    </div>
  </v-col>
  <ViewAcceptableLocationDialog
    :title="'View Project Location'"
    :isRadiusInputAvailable="false"
    :showLocationsDialog="showLocationsDialog"
    :locationPinsLimit="1"
    :selectedLocationObj="selectedLocationObj"
    @close-dialog-view-location="closeViewLocationsDialog"
  />
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { CommonEnums } from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions } from "vuex";
import ViewAcceptableLocationDialog from "@/components/ViewAcceptableLocationDialog.vue";

export default {
  data() {
    return {
      primaryColor: ColorVariables.mainTxtColor,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.mainBtnColor,
      dataObj: {},
      landmarksHeaders: [
        { title: "Landmarks", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      townsHeaders: [
        { title: "Towns", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      busStopsHeaders: [
        { title: "Bus Stops", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      railwayStationsHeaders: [
        { title: "Railway Stations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      metroStationsHeaders: [
        { title: "Metro Stations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      towerDetailHeaders: [
        { title: "Tower", key: "name" },
        { title: "Number of Floors", key: "noOfFloors" },
        { title: "Units per Floor", key: "unitsPerFloor" },
        { title: "Number of Elevators", key: "noOfElevators" },
      ],
      deedsList: [
        {
          name: "Deed ready",
          selected: false,
          checkBoxVisible: true,
        },
        {
          name: "COC available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CMAC available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CDD available",
          selected: false,
          checkBoxVisible: false,
        },
      ],
      buttonText: "Copy",
      showLocationsDialog: false,
      selectedLocationObj: {},
    };
  },
  props: {
    projectRequestObj: Object,
    isPublic: Boolean,
    selectedTower: String,
    unitRequestObj: Object,
  },
  components: {
    ViewAcceptableLocationDialog,
  },
  watch: {
    projectRequestObj: {
      handler: function (val) {
        if (Object.keys(val).length > 0) {
          this.dataObj = val;
        }
      },
      deep: true,
    },
    // selectedTower: {
    //   handler: function (val) {
    //     if (val) {
    //       var selectedTwr = this.projectRequestObj.towers.find(
    //         (e) => e.name == val
    //       );
    //       if (selectedTwr) {
    //         this.dataObj.towers = [];
    //         this.dataObj.towers.push(selectedTwr);
    //       }
    //     }
    //   },
    //   deep: true,
    // },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    viewLocation() {
      var obj = {};
      obj.lat = this.dataObj.locationLatitude;
      obj.latitude = this.dataObj.locationLatitude;
      obj.lng = this.dataObj.locationLongitude;
      obj.longitude = this.dataObj.locationLongitude;
      obj.cities = [];
      obj.cities.push(this.dataObj.locationCity);
      obj.province = this.dataObj.province;
      obj.district = this.dataObj.district;
      obj.dsDivision = this.dataObj.dsDivision;
      obj.sortIndex = 0;
      this.selectedLocationObj = obj;
      this.showLocationsDialog = true;
    },
    closeViewLocationsDialog() {
      this.showLocationsDialog = false;
      this.selectedLocationObj = {};
    },
    goToLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;
      window.open(googleMapsLink, "_blank");
    },
    copyLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      // Generate the Google Maps link
      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;

      // Copy the link to the clipboard
      navigator.clipboard
        .writeText(googleMapsLink)
        .then(() => {
          // Update button text to "Copied"
          this.buttonText = "Copied";

          // Reset the button text after 2 seconds
          setTimeout(() => {
            this.buttonText = "Copy";
          }, 2000);
        })
        .catch((error) => {
          console.error("Failed to copy the link to clipboard:", error);
        });
    },
    getCommon(mode, type) {
      this.setProcessing(true);
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          // console.log(res.data);
          var data = res.data;
          if (type == CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES) {
            for (let index = 0; index < data.length; index++) {
              const element = data[index];
              if (
                !this.dataObj.commonFacilities.find((e) => e.name == element)
              ) {
                this.dataObj.commonFacilities.push({
                  name: element,
                  selected:
                    mode == "ADD" ? true : mode == "EDIT" ? false : true,
                  checkBoxVisible: true,
                });
              }
            }
            if (mode != "BOTH") {
              this.dataObj.commonFacilities.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
          }
          if (type == CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES) {
            for (let index = 0; index < data.length; index++) {
              const element = data[index];
              if (
                !this.dataObj.additionalFeatures.find((e) => e.name == element)
              ) {
                this.dataObj.additionalFeatures.push({
                  name: element,
                  selected:
                    mode == "ADD" ? true : mode == "EDIT" ? false : true,
                  checkBoxVisible: true,
                });
              }
            }
            if (mode != "BOTH") {
              this.dataObj.additionalFeatures.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
          }
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    filterTowers(towers, selectedTower) {
      if (selectedTower) {
        var selectedTwr = towers.find((e) => e.name == selectedTower);
        if (selectedTwr) {
          return [selectedTwr];
        }
      } else {
        return towers;
      }
    },
    claculateAge(year) {
      if (year === 0) return "---";
      if (!year) return null;
      const currentDate = new Date();
      var diffYears = currentDate.getFullYear() - year;
      if (diffYears == 0) {
        diffYears = "< 1";
      }
      return diffYears + " Years";
    },
  },
  created() {
    this.dataObj = this.projectRequestObj;
    this.getCommon("EDIT", CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES);
    this.getCommon(
      "EDIT",
      CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES
    );
    // if (this.selectedTower) {
    //   var selectedTwr = this.projectRequestObj.towers.find(
    //     (e) => e.name == this.selectedTower
    //   );
    //   if (selectedTwr) {
    //     this.dataObj.towers = [];
    //     this.dataObj.towers.push(selectedTwr);
    //   }
    // }
    // this.landmarksArray = [];
    // if (this.dataObj.landmarks.length > 0) {
    //   this.dataObj.landmarks.forEach((element) => {
    //     this.landmark = {};
    //     this.landmark.name = element.name;
    //     this.landmark.distance = element.distance;
    //     this.landmarksArray.push(this.landmark);
    //   });
    // }
  },
};
</script>

<style></style>

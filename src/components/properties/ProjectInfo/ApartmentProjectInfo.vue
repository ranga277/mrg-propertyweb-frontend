<template>
  <v-col
    class="pa-0"
    style="
      display: flex;
      flex-direction: column;
      gap: 10px;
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
      "
    >
      <div style="font-weight: bold" class="px-2 pt-3">General Details</div>
    </v-row>
    <div style="padding: 10px">
      <v-row class="rowContainerWrapper">
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Project Name</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.name }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Developer</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.company }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Project Address</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.address }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Contractor</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.contractor }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Location Pin</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.province }}, {{ dataObj.district }}, {{ dataObj.locationCity }}, {{ dataObj.dsDivision }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Additional Notes</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.additionalNotes }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-card
        v-if="dataObj.landmarks.length > 0"
        class="pa-3 mb-3"
        variant="outlined"
        color="#cbcbcb"
        rounded="lg"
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
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
      <v-card
        v-if="dataObj.towns.length > 0"
        class="pa-3 mb-3"
        variant="outlined"
        color="#cbcbcb"
        rounded="lg"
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
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
      <v-card
        v-if="dataObj.busStops.length > 0"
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
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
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
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>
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
            {{ item.distance }}
          </template>
        </v-data-table>
      </v-card>

      <!-- <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Landmark</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.landmarks"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.landmarks"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Town</div>
            </v-col>
            <v-col class="pa-0" v-for="(item, idx) in dataObj.towns" :key="idx">
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col class="pa-0" v-for="(item, idx) in dataObj.towns" :key="idx">
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Bus Stop</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.busStops"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.busStops"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Railway station</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.railwayStations"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.railwayStations"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Metro station</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.metroStations"
              :key="idx"
            >
              <div>
                {{ item.name }}
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col class="px-0 py-1 pr-3" cols="2"> </v-col>
        <v-col class="px-0 py-1 pr-3" cols="5">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Distance</div>
            </v-col>
            <v-col
              class="pa-0"
              v-for="(item, idx) in dataObj.metroStations"
              :key="idx"
            >
              <div>
                {{ item.distance }}
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row> -->

      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <v-checkbox
          readonly
          hide-details
          density="compact"
          label="Water Sump"
          :color="primaryColor"
        ></v-checkbox>
        <v-checkbox
          readonly
          hide-details
          density="compact"
          label="Pressure Pump"
          :color="primaryColor"
        ></v-checkbox>
        <div style="display: flex; gap: 10px">
          <div>Standby Generator</div>
          {{ dataObj.standByGenerator }}
        </div>
        <div style="display: flex; gap: 10px; align-items: center">
          <div>Parking</div>
          <v-checkbox
            readonly
            v-model="dataObj.parking[0].selected"
            hide-details
            density="compact"
            label="Common"
            :color="primaryColor"
          ></v-checkbox>
          <v-checkbox
            readonly
            v-model="dataObj.parking[1].selected"
            hide-details
            density="compact"
            label="Assigned"
            :color="primaryColor"
          ></v-checkbox>
        </div>
      </v-row>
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
      <div style="font-weight: bold" class="px-3 pt-3">Tower Details</div>
    </v-row>
    <div
      class="mx-3 px-2 py-3"
      style="border-radius: 10px; border: 1px solid #d3d3d3"
    >
      <div v-if="dataObj.towers.length > 0">
        <v-row class="rowContainerWrapper">
          <div>NO. Towers</div>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          v-for="(item, idx) in dataObj.towers"
          :key="idx"
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div>Tower {{ item.name }}</div>
          <div class="mr-2" style="display: flex">
            NO. Floors
            <div>
              {{ item.noOfFloors }}
            </div>
          </div>
          <div class="mr-2" style="display: flex">
            Units Per Floor
            <div>
              {{ item.unitsPerFloor }}
            </div>
          </div>
          <div class="mr-2" style="display: flex">
            Elevators
            <div>
              {{ item.noOfElevators }}
            </div>
          </div>
        </v-row>
      </div>
      <div v-else style="text-align: center">No data available</div>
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
      <div style="font-weight: bold" class="px-3 pt-3">Common Facilities</div>
    </v-row>
    <div
      class="mx-3 px-2 py-3"
      style="border-radius: 10px; border: 1px solid #d3d3d3"
    >
      <div
        v-if="dataObj.commonFacilities.length > 0"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.commonFacilities"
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
      <div v-else style="text-align: center">No data available</div>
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
      <div style="font-weight: bold" class="px-3 pt-3">Additional Features</div>
    </v-row>
    <div
      class="mx-3 px-2 py-3"
      style="border-radius: 10px; border: 1px solid #d3d3d3"
    >
      <div
        v-if="dataObj.additionalFeatures.length > 0"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.additionalFeatures"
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
      <div v-else style="text-align: center">No data available</div>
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
      <div style="font-weight: bold" class="px-3 pt-3">Deeds</div>
    </v-row>
    <div
      class="mx-3 mb-3 px-2 py-3"
      style="border-radius: 10px; border: 1px solid #d3d3d3"
    >
      <v-radio-group
        v-model="dataObj.deedStatus"
        :color="primaryColor"
        inline
        hide-details
        readonly
        density="compact"
      >
        <div style="display: flex; justify-content: space-between; flex: 1">
          <div v-for="(item, idx) in deedsList" :key="idx">
            <v-radio
              :label="item.name"
              :value="item.name"
              hide-details
            ></v-radio>
          </div>
        </div>
      </v-radio-group>
      <!-- <div
        v-if="dataObj.deeds"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          row-gap: 5px;
          column-gap: 5px;
        "
      >
        <div
          v-for="(item, idx) in dataObj.deeds"
          :key="idx"
          class="d-flex align-center mr-10"
        >
          <div class="">{{ item.name }}</div>
          <v-spacer></v-spacer>
          <v-checkbox
            readonly
            v-model="item.selected"
            hide-details
            density="compact"
            :color="primaryColor"
          ></v-checkbox>
        </div>
      </div> -->
      <!-- <div v-else style="text-align: center">No data available</div> -->
    </div>
  </v-col>
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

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
        { title: "BusStops", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      railwayStationsHeaders: [
        { title: "RailwayStations", key: "name" },
        { title: "Distance", key: "distance" },
      ],
      metroStationsHeaders: [
        { title: "MetroStations", key: "name" },
        { title: "Distance", key: "distance" },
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
    };
  },
  props: {
    projectRequestObj: Object,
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
  },
  created() {
    this.dataObj = this.projectRequestObj;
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

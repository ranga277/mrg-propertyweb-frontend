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
    <v-row class="rowContainerWrapper">General Details</v-row>
    <div style="padding: 10px">
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Project Name</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.name }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 px-3"> </v-col>
        <v-col class="pa-0 pl-3">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Company</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.company }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Project Address</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.address }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 px-3"> </v-col>
        <v-col class="pa-0 pl-3">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Contractor</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.contractor }}
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row class="rowContainerWrapper">
        <v-col class="pa-0 pr-3">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0">
              <div class="pb-2">Location Pin</div>
            </v-col>
            <v-col class="pa-0">
              {{ dataObj.locationLatitude }} ,
              {{ dataObj.locationLongitude }}
            </v-col>
          </v-row>
        </v-col>
        <v-col class="pa-0 px-3"> </v-col>
        <v-col class="pa-0 pl-3">
          <v-row class="rowContainerWrapper">
            <div class="pb-2">Additional Notes</div>
            {{ dataObj.additionalNotes }}
          </v-row>
        </v-col>
      </v-row>
      <v-col style="">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div>
            <div style="display: flex">Landmark</div>
          </div>
          <div>
            <v-row class="rowContainerWrapper">
              <div style="display: flex">Distance</div>
            </v-row>
          </div>
        </div>
      </v-col>
      <v-col v-for="(item, idx) in dataObj.landmarks" :key="idx" style="">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div>
            {{ item.name }}
          </div>
          <div>
            {{ item.distance }}
          </div>
        </div>
      </v-col>
      <v-col>
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div style="padding-bottom: 5px; display: flex">Town</div>
          <div>
            <v-row class="rowContainerWrapper" style="padding-bottom: 5px">
              <div style="display: flex">Distance</div>
            </v-row>
          </div>
        </div>
      </v-col>
      <v-col v-for="(item, idx) in dataObj.towns" :key="idx">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div>
            {{ item.name }}
          </div>
          <div>
            {{ item.distance }}
          </div>
        </div>
      </v-col>
      <v-col>
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div style="padding-bottom: 5px; display: flex">Bus busStop</div>
          <div>
            <v-row class="rowContainerWrapper" style="padding-bottom: 5px">
              <div style="display: flex">Distance</div>
            </v-row>
          </div>
        </div>
      </v-col>
      <v-col v-for="(item, idx) in dataObj.busStops" :key="idx">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div>
            {{ item.name }}
          </div>
          <div>
            {{ item.distance }}
          </div>
        </div>
      </v-col>
      <v-col>
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div style="padding-bottom: 5px; display: flex">Railway station</div>

          <div>
            <v-row class="rowContainerWrapper" style="padding-bottom: 5px">
              <div style="display: flex">Distance</div>
            </v-row>
          </div>
        </div>
      </v-col>
      <v-col v-for="(item, idx) in dataObj.railwayStations" :key="idx">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div>
            {{ item.name }}
          </div>
          <div>
            {{ item.distance }}
          </div>
        </div>
      </v-col>
      <v-col>
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div style="padding-bottom: 5px; display: flex">Metro station</div>
          <div>
            <v-row class="rowContainerWrapper" style="padding-bottom: 5px">
              <div style="display: flex">Distance</div>
            </v-row>
          </div>
        </div>
      </v-col>
      <v-col v-for="(item, idx) in dataObj.metroStations" :key="idx">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 0.5fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div>
            {{ item.name }}
          </div>
          <div>
            {{ item.distance }}
          </div>
        </div>
      </v-col>
      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <v-checkbox
          hide-details
          density="compact"
          label="Water Sump"
          :color="primaryColor"
        ></v-checkbox>
        <v-checkbox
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
            v-model="dataObj.parking[0].selected"
            hide-details
            density="compact"
            label="Common"
            :color="primaryColor"
          ></v-checkbox>
          <v-checkbox
            v-model="dataObj.parking[1].selected"
            hide-details
            density="compact"
            label="Assigned"
            :color="primaryColor"
          ></v-checkbox>
        </div>
      </v-row>
    </div>

    <v-row class="rowContainerWrapper"> Tower Details </v-row>
    <div style="border-radius: 10px; border: 1px solid #d3d3d3; padding: 10px">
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
    <v-row class="rowContainerWrapper"> Common Facilities </v-row>
    <div style="border-radius: 10px; border: 1px solid #d3d3d3; padding: 10px">
      <div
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
    </div>
    <v-row class="rowContainerWrapper"> Additional Features </v-row>
    <div style="border-radius: 10px; border: 1px solid #d3d3d3; padding: 10px">
      <div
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
    </div>
    <v-row class="rowContainerWrapper"> Deeds </v-row>
    <div style="border-radius: 10px; border: 1px solid #d3d3d3; padding: 10px">
      <div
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
      </div>
    </div>
  </v-col>
</template>

<script>
export default {
  data() {
    return {
      dataObj: {},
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
  },
};
</script>

<style>
</style>
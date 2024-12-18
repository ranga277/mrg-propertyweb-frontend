<template>
  <div v-if="activeTab === tabType.INFO" style="display: flex; flex: 1 0 auto">
    <v-row class="rowContainerWrapper mt-2" :style="{'overflow-y': isPublic? 'none':'auto'}">
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; gap: 10px; flex: 1 0 auto"
      >
        <v-row
          v-if="projectRequestObj && Object.keys(projectRequestObj).length > 0"
          class="rowContainerWrapper pa-2 main-v-card-border-color-class"
          style="
            border-radius: 10px;
            background-color: #f5f5f5;
            display: flex;
            justify-content: space-between;
            flex: 0;
            cursor: pointer;
          "
          @click="toggleProjectDetails"
        >
          <div>Project Details</div>
          <v-icon v-if="showProjectDetails" @click.stop="toggleProjectDetails">
            mdi-chevron-up
          </v-icon>
          <v-icon v-else @click.stop="toggleProjectDetails">
            mdi-chevron-down
          </v-icon>
        </v-row>
        <v-row
          v-if="
            showProjectDetails &&
            projectRequestObj &&
            Object.keys(projectRequestObj).length > 0
          "
          class="rowContainerWrapper"
          style="
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          :style="{'overflow-y': isPublic? 'none':'auto'}"
        >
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
                      {{ projectRequestObj.name }}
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
                      {{ projectRequestObj.company }}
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
                      {{ projectRequestObj.address }}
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
                      {{ projectRequestObj.contractor }}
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
                      {{ projectRequestObj.locationLatitude }} ,
                      {{ projectRequestObj.locationLongitude }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 px-3"> </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row class="rowContainerWrapper">
                    <div class="pb-2">Additional Notes</div>
                    {{ projectRequestObj.additionalNotes }}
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
              <v-col
                v-for="(item, idx) in projectRequestObj.landmarks"
                :key="idx"
                style=""
              >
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
                    <v-row
                      class="rowContainerWrapper"
                      style="padding-bottom: 5px"
                    >
                      <div style="display: flex">Distance</div>
                    </v-row>
                  </div>
                </div>
              </v-col>
              <v-col v-for="(item, idx) in projectRequestObj.towns" :key="idx">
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
                  <div style="padding-bottom: 5px; display: flex">
                    Bus busStop
                  </div>
                  <div>
                    <v-row
                      class="rowContainerWrapper"
                      style="padding-bottom: 5px"
                    >
                      <div style="display: flex">Distance</div>
                    </v-row>
                  </div>
                </div>
              </v-col>
              <v-col
                v-for="(item, idx) in projectRequestObj.busStops"
                :key="idx"
              >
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
                  <div style="padding-bottom: 5px; display: flex">
                    Railway station
                  </div>

                  <div>
                    <v-row
                      class="rowContainerWrapper"
                      style="padding-bottom: 5px"
                    >
                      <div style="display: flex">Distance</div>
                    </v-row>
                  </div>
                </div>
              </v-col>
              <v-col
                v-for="(item, idx) in projectRequestObj.railwayStations"
                :key="idx"
              >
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
                  <div style="padding-bottom: 5px; display: flex">
                    Metro station
                  </div>
                  <div>
                    <v-row
                      class="rowContainerWrapper"
                      style="padding-bottom: 5px"
                    >
                      <div style="display: flex">Distance</div>
                    </v-row>
                  </div>
                </div>
              </v-col>
              <v-col
                v-for="(item, idx) in projectRequestObj.metroStations"
                :key="idx"
              >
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
                  {{ projectRequestObj.standByGenerator }}
                </div>
                <div style="display: flex; gap: 10px; align-items: center">
                  <div>Parking</div>
                  <v-checkbox
                    v-model="projectRequestObj.parking[0].selected"
                    hide-details
                    density="compact"
                    label="Common"
                    :color="primaryColor"
                  ></v-checkbox>
                  <v-checkbox
                    v-model="projectRequestObj.parking[1].selected"
                    hide-details
                    density="compact"
                    label="Assigned"
                    :color="primaryColor"
                  ></v-checkbox>
                </div>
              </v-row>
            </div>

            <v-row class="rowContainerWrapper"> Tower Details </v-row>
            <div
              style="
                border-radius: 10px;
                border: 1px solid #d3d3d3;
                padding: 10px;
              "
            >
              <v-row class="rowContainerWrapper">
                <div>NO. Towers</div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                v-for="(item, idx) in projectRequestObj.towers"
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
            <div
              style="
                border-radius: 10px;
                border: 1px solid #d3d3d3;
                padding: 10px;
              "
            >
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr 1fr;
                  row-gap: 5px;
                  column-gap: 5px;
                "
              >
                <div
                  v-for="(item, idx) in projectRequestObj.commonFacilities"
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
            <div
              style="
                border-radius: 10px;
                border: 1px solid #d3d3d3;
                padding: 10px;
              "
            >
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr 1fr;
                  row-gap: 5px;
                  column-gap: 5px;
                "
              >
                <div
                  v-for="(item, idx) in projectRequestObj.additionalFeatures"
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
            <div
              style="
                border-radius: 10px;
                border: 1px solid #d3d3d3;
                padding: 10px;
              "
            >
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr;
                  row-gap: 5px;
                  column-gap: 5px;
                "
              >
                <div
                  v-for="(item, idx) in projectRequestObj.deeds"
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
        </v-row>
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
          @click="toggleApartmentDetails"
        >
          <div>Unit Details</div>
          <v-icon
            v-if="showApartmentDetails"
            @click.stop="toggleApartmentDetails"
          >
            mdi-chevron-up
          </v-icon>
          <v-icon v-else @click.stop="toggleApartmentDetails">
            mdi-chevron-down
          </v-icon>
        </v-row>
        <v-row
          v-if="
            showApartmentDetails &&
            apartmentRequestObj &&
            Object.keys(apartmentRequestObj).length > 0
          "
          class="rowContainerWrapper"
          style="
            border-radius: 10px;
            border: 1px solid #d3d3d3;
          "
          :style="{'overflow-y': isPublic? 'none':'auto'}"
        >
          <v-col
            style="
              display: flex;
              flex-direction: column;
              gap: 10px;
              height: 100px;
              flex: 1 0 auto;
            "
          >
            <div style="display: flex; flex-direction: column; gap: 10px">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center; flex: 0"
              >
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper d-flex align-center"
                    style="gap: 10px"
                  >
                    <div class="mr-2">Seller Name:</div>
                    <div>
                      {{ apartmentRequestObj.sellerName }}
                    </div>
                    <v-radio-group
                      v-model="apartmentRequestObj.ownership"
                      readonly
                      inline
                      hide-details
                      density="compact"
                      :color="primaryColor"
                    >
                      <div style="display: flex; gap: 10px">
                        <v-radio
                          label="Absolute Owner"
                          value="Absolute Owner"
                          :color="primaryColor"
                        ></v-radio>
                        <v-radio
                          label="One of Owners"
                          value="One of Owners"
                          :color="primaryColor"
                        ></v-radio>
                        <v-radio
                          label="Power of attorney"
                          value="Power of attorney"
                          :color="primaryColor"
                        ></v-radio>
                      </div>
                    </v-radio-group>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                v-if="apartmentRequestObj.ownership == 'One of Owners'"
                class="rowContainerWrapper"
                style="display: flex; align-items: center; gap: 10px"
              >
                <div>Owners :</div>
                <div>{{ apartmentRequestObj.owners }}</div>
              </v-row>
              <v-row
                v-if="apartmentRequestObj.ownership == 'Power of attorney'"
                class="rowContainerWrapper"
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                "
              >
                <div>notes</div>
                <div style="text-decoration: underline; color: #366bfd">
                  View notes
                </div>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                v-if="apartmentRequestObj.projectId == 'No project'"
              >
                <v-col
                  class="pa-0"
                  style="display: flex; flex-direction: column; gap: 10px"
                >
                  <div class="mr-2">Location Pin:</div>
                  <v-row class="rowContainerWrapper">
                    <v-text-field
                      placeholder="Location pin"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                    ></v-text-field
                    ><v-icon color="primary" size="40" style="cursor: pointer"
                      >mdi-map-marker-outline</v-icon
                    ></v-row
                  >
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper d-flex align-center"
                style="gap: 10px"
              >
                <div class="mr-2">Franchisee:</div>
                <div>franchisee</div>
              </v-row>
            </div>
            <div style="display: flex; flex-direction: column; gap: 10px">
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Unit number </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.unitNo }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5">
                      Number of units on the floor
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.noOfUnitsOnFloor }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5">
                      Tower number or name
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.towerNoOrName }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Floor number </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.floorNo }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Number of rooms </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.noOfRooms }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Number of A/C </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.noOfACs }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5">
                      Attached Bathrooms
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.noOfAttachedBathrooms }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Common Bathrooms </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.noOfCommonBathrooms }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Unit area sqft </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.unitAreaSqft }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5">
                      Number of Balconies
                    </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.noOfBalconies }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Unit direction </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.unitDirection }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Condition </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.condition }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Views </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{
                        apartmentRequestObj.views.length > 0
                          ? apartmentRequestObj.views.join(",")
                          : ""
                      }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-2" cols="5"> Status </v-col>
                    <v-col class="pa-0 pl-2" cols="7">
                      {{ apartmentRequestObj.occupation }}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-3"> Furniture </v-col>
                <v-col class="pa-0 pl-3">
                  <v-radio-group
                    v-model="apartmentRequestObj.furniture"
                    readonly
                    inline
                    hide-details
                    density="compact"
                    :color="primaryColor"
                  >
                    <div
                      style="
                        display: flex;
                        justify-content: space-between;
                        flex: 1;
                      "
                    >
                      <v-radio
                        label="Unfurnished"
                        value="Unfurnished"
                        :color="primaryColor"
                      ></v-radio>
                      <v-radio
                        label="Furnished"
                        value="Furnished"
                        :color="primaryColor"
                      ></v-radio>
                      <v-radio
                        label="Semi Furnished"
                        value="Semi_Furnished"
                        :color="primaryColor"
                      ></v-radio>
                    </div>
                  </v-radio-group>
                </v-col>
              </v-row>

              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-3">
                  <v-checkbox
                    v-model="apartmentRequestObj.maidRoom"
                    class="mr-4"
                    readonly
                    hide-details
                    density="compact"
                    label="Maid room"
                    :color="primaryColor"
                  >
                  </v-checkbox>
                </v-col>
                <v-col class="pa-0 pl-3">
                  <v-checkbox
                    v-model="apartmentRequestObj.maidToiletAndBathroom"
                    readonly
                    class="mr-4"
                    hide-details
                    density="compact"
                    label="Maid Toilet & Bath"
                    :color="primaryColor"
                  >
                  </v-checkbox>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-3"> Number of Parking(assigned) </v-col>
                <v-col class="pa-0 pl-3">
                  {{ apartmentRequestObj.noOfParkings }}
                </v-col>
              </v-row>
              <div
                v-for="(item, n) in apartmentRequestObj.parkings"
                :key="n"
                style="display: flex; flex-direction: column; gap: 10px"
              >
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-radio-group
                      readonly
                      v-model="item.covered"
                      inline
                      hide-details
                      density="compact"
                      :color="primaryColor"
                    >
                      <v-radio
                        label="Covered"
                        value="Covered"
                        :color="primaryColor"
                      ></v-radio>
                      <v-radio
                        label="Uncovered"
                        value="Uncovered"
                        :color="primaryColor"
                      ></v-radio>
                    </v-radio-group>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="display: flex; align-items: center"
                    >
                      <v-col class="pa-0 pr-2" cols="5">
                        Slot identification
                      </v-col>
                      <v-col class="pa-0 pl-2" cols="7">
                        <v-text-field
                          v-model="item.identification"
                          variant="outlined"
                          hide-details
                          density="compact"
                          readonly
                        ></v-text-field>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </div>
              <!-- <v-row
                class="rowContainerWrapper"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                "
              >
                Layout of the unit
                <div style="text-decoration: underline; color: #366bfd">
                  View layout
                </div>
              </v-row> -->
            </div>
            <v-row
              class="rowContainerWrapper my-2"
              style="font-size: 20px; border-bottom: 1px solid black"
            >
              Contact person details for inspection
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col class="pa-0 pr-3">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2"> Inspection Person name </v-col>
                  <v-col class="pa-0 pl-2">
                    {{ apartmentRequestObj.inspectionPersonName }}
                  </v-col>
                </v-row>
              </v-col>
              <v-col class="pa-0">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2"> Inspection Person contact </v-col>
                  <v-col class="pa-0 pl-2">
                    {{ apartmentRequestObj.inspectionPersonContact }}
                  </v-col>
                </v-row>
              </v-col>
              <v-col class="pa-0 pl-3">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2"> Management fee </v-col>
                  <v-col class="pa-0 pl-2">
                    {{ getWithCommas(apartmentRequestObj.managementFee) }}
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            <div
              v-if="
                apartmentRequestObj.rentOrSell == 'RENT' ||
                apartmentRequestObj.rentOrSell == 'BOTH'
              "
            >
              <v-row
                class="rowContainerWrapper my-2"
                style="font-size: 20px; border-bottom: 1px solid black"
              >
                Property rent information
              </v-row>
              <div style="display: flex; flex-direction: column; gap: 10px">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3"> Status of payment </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-radio-group
                      readonly
                      inline
                      hide-details
                      density="compact"
                      v-model="
                        apartmentRequestObj.rentInformation.paymentStatus
                      "
                      :color="primaryColor"
                    >
                      <div
                        style="
                          display: flex;
                          justify-content: flex-end;
                          gap: 10px;
                          flex: 1;
                        "
                      >
                        <v-radio
                          label="Balance to be paid"
                          value="Balance to be paid"
                          :color="primaryColor"
                        ></v-radio>
                        <v-radio
                          label="Fully paid"
                          value="Fully paid"
                          :color="primaryColor"
                        ></v-radio>
                      </div>
                    </v-radio-group>
                  </v-col>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Exclusive</div>
                      <v-checkbox
                        readonly
                        hide-details
                        v-model="apartmentRequestObj.rentInformation.exclusive"
                        density="compact"
                        :color="primaryColor"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Foreigners only</div>
                      <v-checkbox
                        readonly
                        hide-details
                        v-model="
                          apartmentRequestObj.rentInformation.onlyForeigners
                        "
                        density="compact"
                        :color="primaryColor"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Minimum term</div>
                      {{
                        apartmentRequestObj.rentInformation.minimumTermMonths
                      }}
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Rent in advance</div>
                      {{
                        getWithCommas(
                          apartmentRequestObj.rentInformation.rentInAdvanceMonth
                        )
                      }}
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Security Deposit</div>
                      {{
                        getWithCommas(
                          apartmentRequestObj.rentInformation.securityDeposit
                        )
                      }}
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Rent</div>
                      {{
                        getWithCommas(
                          apartmentRequestObj.rentInformation.rentFee
                        )
                      }}
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3"> </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <v-radio-group
                        readonly
                        inline
                        hide-details
                        density="compact"
                        v-model="apartmentRequestObj.rentInformation.negotiable"
                        :color="primaryColor"
                      >
                        <div style="display: flex; gap: 10px; flex: 1">
                          <v-radio
                            label="Negotiable"
                            value="Negotiable"
                            :color="primaryColor"
                          ></v-radio>
                          <v-radio
                            label="Not Negotiable"
                            value="Not Negotiable"
                            :color="primaryColor"
                          ></v-radio>
                        </div>
                      </v-radio-group>
                      <v-checkbox
                        readonly
                        v-model="
                          apartmentRequestObj.rentInformation
                            .includeManagementFee
                        "
                        density="compact"
                        hide-details
                        label="Including management fee"
                        :color="primaryColor"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Management Fee</div>
                      {{
                        getWithCommas(
                          apartmentRequestObj.rentInformation.managementFee
                        )
                      }}
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Sinking fund</div>
                      {{
                        getWithCommas(
                          apartmentRequestObj.rentInformation.sinkingFund
                        )
                      }}
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: flex-end;
                      "
                    >
                      <v-checkbox
                        readonly
                        v-model="
                          apartmentRequestObj.rentInformation
                            .includingSinkingFund
                        "
                        density="compact"
                        hide-details
                        label="Including sinking fund"
                        :color="primaryColor"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3"> </v-col>
                </v-row>
              </div>
            </div>
            <div
              v-if="
                apartmentRequestObj.rentOrSell == 'SELL' ||
                apartmentRequestObj.rentOrSell == 'BOTH'
              "
            >
              <v-row
                class="rowContainerWrapper my-2"
                style="font-size: 20px; border-bottom: 1px solid black"
              >
                Property sell information
              </v-row>
              <div style="display: flex; flex-direction: column; gap: 10px">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Exclusive</div>
                      <v-checkbox
                        readonly
                        hide-details
                        v-model="apartmentRequestObj.sellInformation.exclusive"
                        density="compact"
                        :color="primaryColor"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Status of payment</div>
                      <v-radio-group
                        readonly
                        v-model="
                          apartmentRequestObj.sellInformation.paymentStatus
                        "
                        inline
                        hide-details
                        density="compact"
                        :color="primaryColor"
                      >
                        <div
                          style="
                            display: flex;
                            justify-content: flex-end;
                            flex: 1;
                            gap: 20px;
                          "
                        >
                          <v-radio
                            label="Balance to be paid"
                            value="Balance to be paid"
                            :color="primaryColor"
                          ></v-radio>
                          <v-radio
                            label="Fully paid"
                            value="Fully paid"
                            :color="primaryColor"
                          ></v-radio>
                        </div>
                      </v-radio-group>
                    </v-row>
                  </v-col>
                </v-row>
                <div>
                  <v-row class="rowContainerWrapper">Deed status</v-row>
                  <v-row class="rowContainerWrapper">
                    <v-radio-group
                      readonly
                      v-model="apartmentRequestObj.sellInformation.deedStatus"
                      density="compact"
                      inline
                      hide-details
                      :color="primaryColor"
                    >
                      <div
                        style="
                          display: flex;
                          justify-content: space-between;
                          flex: 1;
                          gap: 10px;
                        "
                      >
                        <v-radio
                          label="Deeds ready"
                          value="Deeds ready"
                          :color="primaryColor"
                        ></v-radio>
                        <v-radio
                          label="In hand"
                          value="In hand"
                          :color="primaryColor"
                        ></v-radio>
                        <v-radio
                          label="COC available"
                          value="COC available"
                          :color="primaryColor"
                        ></v-radio>
                        <v-radio
                          label="CMAC available"
                          value="CMAC available"
                          :color="primaryColor"
                        ></v-radio>
                        <v-radio
                          label="CDD available"
                          value="CDD available"
                          :color="primaryColor"
                        ></v-radio>
                      </div>
                    </v-radio-group>
                  </v-row>

                </div>
                <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-3">
                      <v-row
                        class="rowContainerWrapper"
                        style="
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                        "
                      >
                        <div>Price</div>
                        <v-checkbox
                          v-model="
                            apartmentRequestObj.sellInformation.includeManagementFee
                          "
                          density="compact"
                          hide-details
                          readonly
                          :color="primaryColor"
                          label="Including management fee"
                        ></v-checkbox>
                      </v-row>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-row
                        class="rowContainerWrapper"
                        style="
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                        "
                      >
                        {{apartmentRequestObj.sellInformation.price}}
                        <v-checkbox
                          v-model="apartmentRequestObj.sellInformation.negotiable"
                          density="compact"
                          hide-details
                          label="Negotiable"
                          :color="primaryColor"
                          readonly
                        ></v-checkbox>
                      </v-row>
                    </v-col>
                  </v-row>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Management Fee</div>
                      {{ apartmentRequestObj.sellInformation.managementFee }}
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                      "
                    >
                      <div>Sinking fund</div>
                      {{ apartmentRequestObj.sellInformation.sinkingFund }}
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: flex-end;
                      "
                    >
                      <v-checkbox
                        readonly
                        v-model="
                          apartmentRequestObj.sellInformation
                            .includingSinkingFund
                        "
                        density="compact"
                        hide-details
                        :color="primaryColor"
                        label="Including sinking fund"
                      ></v-checkbox>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3"> </v-col>
                </v-row>
              </div>
            </div>
          </v-col>
        </v-row>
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
      showProjectDetails: false,
      showApartmentDetails: true,
      projectRequestObj: {},
      apartmentRequestObj: {},
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
    propertyProjectDetailObj: Object,
    isPublic: Boolean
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

<style>
</style>
<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <v-row
          class="rowContainerWrapper px-2 pb-2"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div class="Header main-txt-color-class">Add New Project</div>
        </v-row>
        <v-row class="rowContainerWrapper mb-5" style="flex: 0">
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
            height: 100px;
            overflow-y: auto;
            flex: 1 0 auto;
            font-size: 16px;
          "
          class="mb-2"
        >
          <v-card
            class="pa-2"
            style="border-radius: 5px; border: 1px solid #9d9393"
          >
            <v-row class="rowContainerWrapper">
              <v-col>
                <v-col>
                  <div class="pb-2">Project Name</div>
                  <v-text-field
                    class="pb-2"
                    placeholder="Name"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col>
                  <div class="pb-2">Company</div>
                  <v-text-field
                    class="pb-2"
                    placeholder="Company name"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col>
                  <div class="pb-2">Contractor</div>
                  <v-text-field
                    class="pb-2"
                    placeholder="Name of the contractor"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col>
                  <div class="pb-2">Project Address</div>
                  <v-text-field
                    class="pb-2"
                    placeholder="Address of the project location"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col>
                  <div class="pb-2">Location Pin</div>
                  <v-row
                    class="rowContainerWrapper"
                    style="padding-bottom: 5px"
                  >
                    <v-text-field
                      class="pb-2"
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
                <v-col>
                  <div class="pb-2">Additional Notes</div>
                  <v-text-field
                    class="pb-2"
                    placeholder="Description"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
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
                        <v-spacer></v-spacer>
                        <v-row
                          class="rowContainerWrapper"
                          @click="addNewItem('landmark')"
                        >
                          <v-spacer></v-spacer>
                          <v-icon
                            color="primary"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div style="color: #1867c0; cursor: pointer">
                            Landmark
                          </div>
                        </v-row>
                      </v-row>
                    </div>
                  </div>
                </v-col>
                <v-col v-for="(item, idx) in landmarksList" :key="idx" style="">
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 0.5fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div class="mb-5">
                      <v-text-field
                        type="text"
                        label="Auto generate"
                        variant="outlined"
                        density="compact"
                        persistent-counter
                        placeholder=""
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </div>
                    <div>
                      <div class="mb-0">
                        <v-text-field
                          type="text"
                          label="Auto generate"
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
                        <v-spacer></v-spacer>
                        <v-row
                          class="rowContainerWrapper"
                          @click="addNewItem('town')"
                        >
                          <v-spacer></v-spacer>
                          <v-icon
                            color="primary"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div style="color: #1867c0; cursor: pointer">
                            Town
                          </div>
                        </v-row>
                      </v-row>
                    </div>
                  </div>
                </v-col>
                <v-col v-for="(item, idx) in townsList" :key="idx">
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 0.5fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div class="mb-5">
                      <v-text-field
                        type="text"
                        label="Auto generate"
                        variant="outlined"
                        density="compact"
                        persistent-counter
                        placeholder=""
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </div>
                    <div class="mb-0">
                      <v-text-field
                        type="text"
                        label="Auto generate"
                        variant="outlined"
                        density="compact"
                        persistent-counter
                        placeholder=""
                        bg-color="white"
                        hide-details
                      ></v-text-field>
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
                        <v-spacer></v-spacer>
                        <v-row
                          class="rowContainerWrapper"
                          @click="addNewItem('busStop')"
                        >
                          <v-spacer></v-spacer>
                          <v-icon
                            color="primary"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div style="color: #1867c0; cursor: pointer">
                            Bus stop
                          </div>
                        </v-row>
                      </v-row>
                    </div>
                  </div>
                </v-col>
                <v-col v-for="(item, idx) in busStopList" :key="idx">
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 0.5fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                      <div class="mb-5">
                        <v-text-field
                          type="text"
                          label="Auto generate"
                          variant="outlined"
                          density="compact"
                          persistent-counter
                          placeholder=""
                          bg-color="white"
                          hide-details
                        ></v-text-field>
                      </div>
                      <div class="mb-0">
                        <v-text-field
                          type="text"
                          label="Auto generate"
                          variant="outlined"
                          density="compact"
                          persistent-counter
                          placeholder=""
                          bg-color="white"
                          hide-details
                        ></v-text-field>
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
                        <v-spacer></v-spacer>
                        <v-row
                          class="rowContainerWrapper"
                          @click="addNewItem('railwayStation')"
                        >
                          <v-spacer></v-spacer>
                          <v-icon
                            color="primary"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div style="color: #1867c0; cursor: pointer">
                            Railway station
                          </div>
                        </v-row>
                      </v-row>
                      
                    </div>
                  </div>
                </v-col>
                <v-col v-for="(item, idx) in railwayStationList" :key="idx">
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 0.5fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div class="mb-5">
                        <v-text-field
                          type="text"
                          label="Auto generate"
                          variant="outlined"
                          density="compact"
                          persistent-counter
                          placeholder=""
                          bg-color="white"
                          hide-details
                        ></v-text-field>
                      </div>
                    <div class="mb-0">
                        <v-text-field
                          type="text"
                          label="Auto generate"
                          variant="outlined"
                          density="compact"
                          persistent-counter
                          placeholder=""
                          bg-color="white"
                          hide-details
                        ></v-text-field>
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
                        <v-spacer></v-spacer>
                        <v-row
                          class="rowContainerWrapper"
                          @click="addNewItem('metroStation')"
                        >
                          <v-spacer></v-spacer>
                          <v-icon
                            color="primary"
                            class="mr-2"
                            style="cursor: pointer"
                            >mdi-plus</v-icon
                          >
                          <div style="color: #1867c0; cursor: pointer">
                            Metro station
                          </div>
                        </v-row>
                      </v-row>
                    </div>
                  </div>
                </v-col>
                <v-col v-for="(item, idx) in metroStationList" :key="idx">
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 0.5fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div class="mb-5">
                        <v-text-field
                          type="text"
                          label="Auto generate"
                          variant="outlined"
                          density="compact"
                          persistent-counter
                          placeholder=""
                          bg-color="white"
                          hide-details
                        ></v-text-field>
                      </div>
                    <div class="mb-0">
                        <v-text-field
                          type="text"
                          label="Auto generate"
                          variant="outlined"
                          density="compact"
                          persistent-counter
                          placeholder=""
                          bg-color="white"
                          hide-details
                        ></v-text-field>
                      </div>
                    </div>
                </v-col>
                <v-col>
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 1fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <v-row
                      class="rowContainerWrapper"
                      style="padding-bottom: 5px"
                    >
                      <div style="display: flex">Standby Generator</div>
                      <v-spacer></v-spacer>
                      <v-row>
                        <v-spacer></v-spacer>
                        <v-radio-group
                          v-model="standbyGenerator"
                          inline
                          hide-details
                        >
                          <v-radio
                            label="Full"
                            value="Full"
                            hide-details
                          ></v-radio>
                          <v-radio
                            label="Partial"
                            value="Partial"
                            hide-details
                          ></v-radio>
                        </v-radio-group>
                      </v-row>
                    </v-row>
                    <v-row
                      class="rowContainerWrapper"
                      style="padding-bottom: 5px"
                    >
                      <div style="display: flex">Parking</div>
                      <v-spacer></v-spacer>
                      <v-row class="mx-0 mb-2">
                        <v-spacer></v-spacer>
                        <div class="d-flex align-center">
                          <div>Common</div>
                          <v-checkbox
                            v-model="parkingType"
                            value="Common"
                            hide-details
                            density="compact"
                          ></v-checkbox>
                        </div>
                        <div class="d-flex align-center ml-10">
                          <div>Assigned</div>
                          <v-checkbox
                            v-model="parkingType"
                            value="Assigned"
                            hide-details
                            density="compact"
                          ></v-checkbox>
                        </div>
                      </v-row>
                    </v-row>
                  </div>
                </v-col>
                <v-col>
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 1fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div>
                      <div style="display: flex">Number of towers</div>
                    </div>
                    <div>
                      <div class="mb-0">
                        <v-text-field
                          v-model="noOfTowers"
                          type="number"
                          label="Auto generate"
                          variant="outlined"
                          density="compact"
                          persistent-counter
                          placeholder=""
                          bg-color="white"
                          @change="changeNoOfTowers(noOfTowers)"
                        ></v-text-field>
                      </div>
                    </div>
                  </div>
                </v-col>
                <v-col v-for="(item, idx) in towerList" :key="idx">
                  <div
                    style="
                      display: flex;
                      border-bottom: 1px solid black;
                      font-size: 18px;
                      margin-bottom: 10px;
                    "
                  >
                    Tower No: {{ idx + 1 }} - Details
                  </div>
                  <div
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
                          display: grid;
                          grid-template-columns: 0.5fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                        "
                      >
                        <div style="display: flex">Number of Floors</div>
                        <div class="mb-0 mr-4">
                          <v-text-field
                            type="number"
                            v-mo
                            label=""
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
                    <div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 0.5fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                        "
                      >
                        <div>
                          <div style="display: flex">Units Per Floor</div>
                        </div>
                        <div>
                          <div class="mb-0 mr-4">
                            <v-text-field
                              type="number"
                              label=""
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
                    </div>
                    <div>
                      <div
                        style="
                          display: grid;
                          grid-template-columns: 0.5fr 1fr;
                          row-gap: 5px;
                          column-gap: 5px;
                        "
                      >
                        <div>
                          <div style="display: flex">Elevators</div>
                        </div>
                        <div>
                          <div class="mb-0 mr-4">
                            <v-text-field
                              type="number"
                              label=""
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
                    </div>
                  </div>
                </v-col>
                <v-col>
                  <div
                    style="
                      display: flex;
                      border-bottom: 1px solid black;
                      font-size: 18px;
                    "
                  >
                    Common Facilities
                    <v-spacer></v-spacer>
                    <v-icon color="primary" class="mr-2" style="cursor: pointer"
                      >mdi-plus</v-icon
                    >
                    <div style="color: #1867c0; cursor: pointer">Add New</div>
                  </div>
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 1fr 1fr 1fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div
                      v-for="(item, idx) in facilityList"
                      :key="idx"
                      class="d-flex align-center"
                    >
                      <v-checkbox
                        value="item.facility"
                        hide-details
                        density="compact"
                      ></v-checkbox>
                      <div>{{ item.facility }}</div>
                    </div>
                  </div>
                </v-col>
                <v-col>
                  <div
                    style="
                      display: flex;
                      border-bottom: 1px solid black;
                      font-size: 18px;
                    "
                  >
                    Additional Features
                    <v-spacer></v-spacer>
                    <v-icon color="primary" class="mr-2" style="cursor: pointer"
                      >mdi-plus</v-icon
                    >
                    <div style="color: #1867c0; cursor: pointer">Add New</div>
                  </div>
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 1fr 1fr 1fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div
                      v-for="(item, idx) in additionalFeatureList"
                      :key="idx"
                      class="d-flex align-center"
                    >
                      <v-checkbox
                        value="item.additionalFeature"
                        hide-details
                        density="compact"
                      ></v-checkbox>
                      <div>{{ item.additionalFeature }}</div>
                    </div>
                  </div>
                </v-col>
                <v-col>
                  <div
                    style="
                      display: flex;
                      border-bottom: 1px solid black;
                      font-size: 18px;
                    "
                  >
                    Deeds
                    <v-spacer></v-spacer>
                    <v-icon color="primary" class="mr-2" style="cursor: pointer"
                      >mdi-plus</v-icon
                    >
                    <div style="color: #1867c0; cursor: pointer">Add New</div>
                  </div>
                  <div
                    style="
                      display: grid;
                      grid-template-columns: 1fr 1fr 1fr;
                      row-gap: 5px;
                      column-gap: 5px;
                    "
                  >
                    <div
                      v-for="(item, idx) in deedsList"
                      :key="idx"
                      class="d-flex align-center mr-10"
                    >
                      <div class="">{{ item.deeds }}</div>
                      <v-spacer></v-spacer>
                      <v-checkbox
                        value="item.deeds"
                        hide-details
                        density="compact"
                      ></v-checkbox>
                    </div>
                  </div>
                </v-col>
              </v-col>
            </v-row>
          </v-card>
        </div>
        <v-row class="rowContainerWrapper mb-5" style="flex: 0">
          <v-spacer></v-spacer>
          <v-btn class="main-txt-color-class font-weight-bold pl-8 pr-8 ma-2"
            >Save</v-btn
          >
          <v-spacer></v-spacer>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      tabValue: "Land",
      tabs: [
        { name: "Land", value: "Land" },
        { name: "Commercial Property", value: "CommercialProperty" },
        { name: "House", value: "House" },
        { name: "Apartment", value: "Apartment" },
      ],
      landmarksList: [{ landmark: "", distance: "" }],
      townsList: [{ town: "", distance: "" }],
      busStopList: [{ busStop: "", distance: "" }],
      railwayStationList: [{ railwayStation: "", distance: "" }],
      metroStationList: [{ metroStation: "", distance: "" }],
      facilityList: [
        { facility: "swimming pool", isIncluded: "" },
        { facility: "ATM", isIncluded: "" },
        { facility: "E-vehicle charging point", isIncluded: "" },
        { facility: "Gym", isIncluded: "" },
        { facility: "Kids play area", isIncluded: "" },
        { facility: "Driver rest room", isIncluded: "" },
        { facility: "Meeting room", isIncluded: "" },
        { facility: "Mini Mall", isIncluded: "" },
        { facility: "Service lift", isIncluded: "" },
        { facility: "Coffee shop", isIncluded: "" },
        { facility: "Vehicle washing bay", isIncluded: "" },
        { facility: "Central gas", isIncluded: "" },
      ],
      additionalFeatureList: [
        { additionalFeature: "Receation space", isIncluded: "" },
        { additionalFeature: "Tennis", isIncluded: "" },
        { additionalFeature: "Salon", isIncluded: "" },
        { additionalFeature: "Banquet room", isIncluded: "" },
        { additionalFeature: "Badminton", isIncluded: "" },
        { additionalFeature: "Laundry", isIncluded: "" },
        { additionalFeature: "Club house", isIncluded: "" },
        { additionalFeature: "Pharmacy", isIncluded: "" },
        { additionalFeature: "Jogging track", isIncluded: "" },
        { additionalFeature: "Squash", isIncluded: "" },
        { additionalFeature: "Supermarket", isIncluded: "" },
      ],
      deedsList: [
        { deeds: "COC available", isIncluded: "" },
        { deeds: "CMAC available", isIncluded: "" },
        { deeds: "Deed of Declaration", isIncluded: "" },
      ],
      standbyGenerator: "Full",
      parkingType: "Common",
      noOfTowers: 0,
      towerList: [],
    };
  },
  methods: {
    tabValueChanged(value) {
      this.tabValue = value;
    },
    addNewItem(addOption) {
      if (addOption) {
        switch (addOption) {
          case "landmark":
            this.landmarksList.push({ landmark: "", distance: "" });
            break;
          case "town":
            this.townsList.push({ town: "", distance: "" });
            break;
          case "busStop":
            this.busStopList.push({ busStop: "", distance: "" });
            break;
          case "railwayStation":
            this.railwayStationList.push({ railwayStation: "", distance: "" });
            break;
          case "metroStation":
            this.metroStationList.push({ metroStation: "", distance: "" });
            break;
        }
      }
    },
    changeNoOfTowers(noOfTowers) {
      if (noOfTowers) {
        this.towerList = [];
        for (let i = 0; i < noOfTowers; i++) {
          this.towerList.push({ landmark: "", distance: "" });
        }
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/assets/styles/common-scss-variables.scss";
.selectedTab {
  background-color: $main-txt-color !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: white;
}

.Header {
  font-size: 24px;
  font-weight: bold;
}

.active-button {
  background-color: white !important;
  color: main-txt-color-class !important;
  font-weight: bold;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>

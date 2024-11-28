<template>
  <div class="pa-2 content-wrap">
    <v-row class="rowContainerWrapper my-4" style="overflow-y: auto">
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; height: 100px; gap: 10px"
      >
        <div style="font-size: 16px" class="mb-2">
          <v-card style="border-radius: 5px; border: 1px solid #9d9393">
            <v-col>
              <div style="display: flex; flex-direction: column; gap: 10px">
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center; flex: 0"
                >
                  <v-col class="pa-0 pr-3">
                    <v-row
                      class="rowContainerWrapper d-flex align-center"
                      style=""
                    >
                      <div class="mr-2">Seller Name:</div>
                      <v-select
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="sellerList"
                        v-model="requestObj.sellerId"
                        item-title="fullName"
                        item-value="sellerId"
                      >
                      </v-select>
                    </v-row>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-row class="rowContainerWrapper d-flex align-center">
                      <v-select
                        hide-details
                        variant="outlined"
                        density="compact"
                        label="Project"
                        placeholder="Select Project"
                        v-model="requestObj.projectId"
                        :items="projectsList"
                        item-title="name"
                        item-value="projectId"
                      >
                        project
                      </v-select>
                      <div
                        class="ml-2"
                        style="display: flex; justify-content: flex-start"
                      >
                        <v-btn
                          class="pa-3 main-txt-color-class"
                          variant="outlined"
                          style="
                            font-weight: 600;
                            display: flex;
                            background-color: white;
                          "
                          hide-details
                          @click="goToNewClientPage"
                        >
                          <v-icon class="mr-3">mdi-plus-box</v-icon>
                          New Project
                        </v-btn>
                      </div>
                    </v-row>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper"
                  v-if="requestObj.projectId == 'No project'"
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
                <v-row class="rowContainerWrapper" style="flex: 0">
                  <v-col class="pa-0 pr-3" cols="6">
                    <v-row class="rowContainerWrapper d-flex align-center">
                      <div class="mr-2">Franchisee:</div>
                      <v-text-field
                        label="Auto Genarated"
                        readonly
                        hide-details
                        variant="outlined"
                        density="compact"
                      >
                      </v-text-field>
                    </v-row>
                  </v-col>
                </v-row>
              </div>

              <v-row
                class="rowContainerWrapper my-2"
                style="font-size: 20px; border-bottom: 1px solid black"
              >
                House Location Details
                <!-- {{ requestObj }} -->
              </v-row>
              <v-row class="rowContainerWrapper">
              <v-col class="pa-0">
                <v-col>
                  <div class="pb-2">Name</div>
                  <v-text-field
                    class="pb-2"
                    placeholder="First name Last name"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
                </v-col>
                <v-col>
                  <div class="pb-2">House Address</div>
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
                  <div class="pb-2">Description</div>
                  <v-text-field
                    v-model="requestObj.additionalNotes"
                    class="pb-2"
                    placeholder="Description"
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-text-field>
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
                      <div style="display: flex">Unit Direction</div>
                    </div>
                    <div>
                      <div class="mb-0">
                        <v-select
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="directionList"
                        item-title="fullName"
                        item-value="sellerId"
                      >
                      </v-select>
                      </div>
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
                    <div>
                      <div style="display: flex">Condition</div>
                    </div>
                    <div>
                      <div class="mb-0">
                        <v-select
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="conditionList"
                        item-title="fullName"
                        item-value="sellerId"
                      >
                      </v-select>
                      </div>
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
                    <div>
                      <div style="display: flex">Views</div>
                    </div>
                    <div>
                      <div class="mb-0">
                        <v-select
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="viewsList"
                        item-title="fullName"
                        item-value="sellerId"
                      >
                      </v-select>
                      </div>
                    </div>
                  </div>
                </v-col>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-3">
                    <v-checkbox
                      class="mr-4"
                      hide-details
                      density="compact"
                      label="Maid room"
                    >
                    </v-checkbox>
                  </v-col>
                  <v-col class="pa-0 pl-3">
                    <v-checkbox
                      class="mr-4"
                      hide-details
                      density="compact"
                      label="Maid Toilet & Bath"
                    >
                    </v-checkbox>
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
                <v-col
                  v-for="(item, idx) in requestObj.landmarks"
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
                    <div class="mb-5">
                      <v-text-field
                        v-model="item.name"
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
                          v-model.number="item.distance"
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
                <v-col v-for="(item, idx) in requestObj.towns" :key="idx">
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
                        v-model="item.name"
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
                        v-model.number="item.distance"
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
                <v-col v-for="(item, idx) in requestObj.busStops" :key="idx">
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
                        v-model="item.name"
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
                        v-model.number="item.distance"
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
                <v-col
                  v-for="(item, idx) in requestObj.railwayStations"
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
                    <div class="mb-5">
                      <v-text-field
                        v-model="item.name"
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
                        v-model.number="item.distance"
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
                <v-col
                  v-for="(item, idx) in requestObj.metroStations"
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
                    <div class="mb-5">
                      <v-text-field
                        v-model="item.name"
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
                        v-model.number="item.distance"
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
                
                <v-col v-for="(item, idx) in requestObj.towers" :key="idx">
                  <div
                    style="
                      display: flex;
                      border-bottom: 1px solid black;
                      font-size: 18px;
                      margin-bottom: 10px;
                    "
                  >
                    Tower No: {{ item.name }} - Details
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
                            v-model.number="item.noOfFloors"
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
                              v-model.number="item.unitsPerFloor"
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
                              v-model.number="item.noOfElevators"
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
                    <div
                      style="color: #1867c0; cursor: pointer"
                      @click="addNewItem('commonFacility')"
                    >
                      Add New
                    </div>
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
                      v-for="(item, idx) in requestObj.commonFacilities"
                      :key="idx"
                      class="d-flex align-center"
                    >
                      <v-checkbox
                        v-model="item.selected"
                        hide-details
                        density="compact"
                      ></v-checkbox>
                      <div>{{ item.name }}</div>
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
                    <div
                      style="color: #1867c0; cursor: pointer"
                      @click="addNewItem('additonalFeature')"
                    >
                      Add New
                    </div>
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
                      v-for="(item, idx) in requestObj.additionalFeatures"
                      :key="idx"
                      class="d-flex align-center"
                    >
                      <v-checkbox
                        v-model="item.selected"
                        hide-details
                        density="compact"
                      ></v-checkbox>
                      <div>{{ item.name }}</div>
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
                    <div
                      style="color: #1867c0; cursor: pointer"
                      @click="addNewItem('deed')"
                    >
                      Add New
                    </div>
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
                      v-for="(item, idx) in requestObj.deeds"
                      :key="idx"
                      class="d-flex align-center mr-10"
                    >
                      <div class="">{{ item.name }}</div>
                      <v-spacer></v-spacer>
                      <v-checkbox
                        v-model="item.selected"
                        hide-details
                        density="compact"
                      ></v-checkbox>
                    </div>
                  </div>
                </v-col>
              </v-col>
            </v-row>
              <v-row
                class="rowContainerWrapper my-2"
                style="font-size: 20px; border-bottom: 1px solid black"
              >
                Inspection Information
              </v-row>
              <div style="display: flex; flex-direction: column; gap: 10px">
                <div>
                  <div class="pb-2">Inspection Person name</div>
                  <v-text-field
                    density="compact"
                    variant="outlined"
                    hide-details
                  ></v-text-field>
                </div>
                <div>
                  <div class="pb-2">Inspection Person contact</div>
                  <v-text-field
                    type="number"
                    density="compact"
                    variant="outlined"
                    hide-details
                  ></v-text-field>
                </div>
                <div>
                  <div class="pb-2">Inspection instruction</div>
                  <v-text-field
                    variant="outlined"
                    type="number"
                    density="compact"
                    hide-details
                    
                  ></v-text-field>
                </div>
              </div>
              <div v-if="rent">
                <v-row
                  class="rowContainerWrapper my-2"
                  style="font-size: 20px; border-bottom: 1px solid black"
                >
                  Property rent information
                </v-row>
                <div style="display: flex; flex-direction: column; gap: 10px">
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
                      hide-details
                      v-model="requestObj.rentInformation.exclusive"
                      density="compact"
                    ></v-checkbox>
                  </v-row>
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
                      hide-details
                      v-model="requestObj.rentInformation.onlyForeigners"
                      density="compact"
                    ></v-checkbox>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-3">
                      <div>Minimum term</div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center"
                      >
                        <v-select
                          class="mr-2"
                          hide-details
                          variant="outlined"
                          v-model="requestObj.rentInformation.minimumTermMonths"
                          density="compact"
                        >
                        </v-select>
                        <div>Months</div>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-3">
                      <div>Rent in advance</div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; align-items: center"
                      >
                        <v-select
                          class="mr-2"
                          hide-details
                          variant="outlined"
                          v-model="
                            requestObj.rentInformation.rentInAdvanceMonth
                          "
                          density="compact"
                        >
                        </v-select>
                        <div>Months</div>
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-3">
                      <div>Security Deposit</div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-text-field
                        v-model.number="
                          requestObj.rentInformation.securityDeposit
                        "
                        density="compact"
                        hide-details
                        type="number"
                        min="0"
                        variant="outlined"
                      >
                      </v-text-field>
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
                        <div>Rent</div>
                        <v-checkbox
                          v-model="
                            requestObj.rentInformation.includeManagementFee
                          "
                          density="compact"
                          hide-details
                          label="Including management fee"
                        ></v-checkbox>
                      </v-row>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-text-field
                        v-model.number="requestObj.rentInformation.rentFee"
                        density="compact"
                        hide-details
                        type="number"
                        min="0"
                        variant="outlined"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-3">
                      <div>Management fee</div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-text-field
                        v-model.number="
                          requestObj.rentInformation.managementFee
                        "
                        density="compact"
                        hide-details
                        type="number"
                        min="0"
                        variant="outlined"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                </div>
              </div>
              <div v-if="sell">
                <v-row
                  class="rowContainerWrapper my-2"
                  style="font-size: 20px; border-bottom: 1px solid black"
                >
                  Property sell information
                </v-row>
                <div style="display: flex; flex-direction: column; gap: 10px">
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
                      hide-details
                      v-model="requestObj.sellInformation.exclusive"
                      density="compact"
                    ></v-checkbox>
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0 pr-3"> Status of payment </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-radio-group
                        v-model="requestObj.sellInformation.paymentStatus"
                        inline
                        hide-details
                        density="compact"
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
                          ></v-radio>
                          <v-radio
                            label="Fully paid"
                            value="Fully paid"
                          ></v-radio>
                        </div>
                      </v-radio-group>
                    </v-col>
                  </v-row>
                  <div>
                    <v-row class="rowContainerWrapper">Deed status</v-row>
                    <v-row class="rowContainerWrapper">
                      <v-radio-group
                        v-model="requestObj.sellInformation.deedStatus"
                        density="compact"
                        inline
                        hide-details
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
                          ></v-radio>
                          <v-radio label="In hand" value="In hand"></v-radio>
                          <v-radio
                            label="COC available"
                            value="COC available"
                          ></v-radio>
                          <v-radio
                            label="CMAC available"
                            value="CMAC available"
                          ></v-radio>
                          <v-radio
                            label="CDD available"
                            value="CDD available"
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
                      <div>Management fee</div>
                    </v-col>
                    <v-col class="pa-0 pl-3">
                      <v-text-field
                        v-model.number="
                          requestObj.sellInformation.managementFee
                        "
                        density="compact"
                        hide-details
                        type="number"
                        min="0"
                        variant="outlined"
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                </div>
              </div>
            </v-col>
          </v-card>
        </div>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="display: flex; justify-content: center; flex: 0"
    >
      <v-btn class="main-txt-color-class" @click="actionButtonClicked">
        Save
      </v-btn>
    </v-row>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
export default {
  data() {
    return {
      requestObj: {
        sellerId: "",
        ownership: "",
        owners: "",
        note: "",
        projectId: "",
        type: "",
        unitNo: "",
        noOfUnitsOnFloor: 0,
        towerNoOrName: "",
        floorNo: 0,
        noOfRooms: 0,
        noOfACs: 0,
        noOfAttachedBathrooms: 0,
        noOfCommonBathrooms: 0,
        unitAreaSqft: 0,
        noOfBalconies: 0,
        furniture: "",
        noOfParkings: 0,
        parkings: [],
        unitLayouts: [],
        attachedPhotos: [],
        inspectionPersonName: "",
        inspectionPersonContact: "",
        managementFee: 0,
        rentOrSell: "",
        rentInformation: {
          exclusive: false,
          onlyForeigners: false,
          minimumTermMonths: 0,
          rentInAdvanceMonth: 0,
          securityDeposit: 0,
          rentFee: 0,
          includeManagementFee: false,
          managementFee: 0,
        },
        sellInformation: {
          exclusive: false,
          paymentStatus: "",
          deedStatus: "",
          managementFee: 0,
        },
      },
      projectsList: [],
      sellerList: [],
      rent: false,
      sell: false,
      directionList: ["North East", "North West"],
      conditionList: ["item 1", "item 2"],
      viewsList: ["item 1", "item 2"],
      houseDirectionList: ["item 1", "item 2"],

    };
  },
  watch: {
    type: function () {
      this.requestObj.type = this.type;
    },
  },
  computed: {
    // getParkings(){
    // }
  },
  props: {
    type: String,
    id: String,
  },
  created() {
    this.setType();
    this.getApartmentProjectCount();
    this.getSellersCount();
    if (this.id != "x") {
      this.getApartmentDetails(this.id);
    }
  },
  methods: {
    addOrRemoveParking(val) {
      if (val > this.requestObj.parkings.length) {
        var num = val - this.requestObj.parkings.length;
        for (let index = 0; index < num; index++) {
          this.requestObj.parkings.push({
            covered: "",
            identification: "",
          });
        }
      } else {
        this.requestObj.parkings.length = val;
      }
    },
    setType() {
      this.requestObj.type = this.type;
    },
    actionButtonClicked() {
      if (this.id != "x") {
        this.update();
      } else {
        this.save();
      }
    },
    save() {
      //   this.setProcessing(true);
      const options = {
        data: this.requestObj,
      };

      Service.createApartment(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("Apartment created!", true);
          this.$router.back();
          //   this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          //   this.setProcessing(false);
        }
      );
    },
    getApartmentDetails(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getApartment(
        options,
        (res) => {
          console.log(res.data);
          this.requestObj = res.data;
          this.setRentAndSell("Get",this.requestObj.rentOrSell);
          // this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          // this.setProcessing(false);
        }
      );
    },
    update() {
      //   this.setProcessing(true);
      const options = {
        data: this.requestObj,
      };

      Service.updateApartment(
        options,
        (res) => {
          console.log(res.data);
          this.Alert.success("Apartment updated!", true);
          this.$router.back();
          //   this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          //   this.setProcessing(false);
        }
      );
    },

    getApartmentProjectCount() {
      const options = {
        data: {
          filterData: [],
        },
      };

      Service.getApartmentProjectCount(
        options,
        (response) => {
          this.getApartmentProjectList(response.data.count);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
        }
      );
    },

    getApartmentProjectList(totalCount) {
      const options = {
        data: {
          skip: 0,
          limit: totalCount,
          descending: false,
          filterData: [],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getApartmentProjectList(
        options,
        (response) => {
          this.projectsList = response.data;
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
          console.log("error", error);
        }
      );
    },
    getSellersCount() {
      const options = {
        data: {
          filterData: [],
        },
      };

      Service.getSellersCount(
        options,
        (response) => {
          this.getSellersList(response.data.count);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
        }
      );
    },

    getSellersList(totalCount) {
      const options = {
        data: {
          skip: 0,
          limit: totalCount,
          descending: false,
          filterData: [],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getSellersList(
        options,
        (response) => {
          this.sellerList = response.data;
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
          console.log("error", error);
        }
      );
    },
    setRentAndSell(label,val){
      switch (label) {
        case "Get":
          if (val == "RENT") {
            this.rent = true;
          } else if (val == "SELL") {
            this.sell = true;
          } else if (val == "BOTH") {
            this.rent = true;
            this.sell = true;
          }
          break;
        
        case "Rent":
          if (val == true) {
            if (this.sell == true) {
              this.requestObj.rentOrSell = "BOTH";
            } else {
              this.requestObj.rentOrSell = "RENT";
            }
          } else {
            if (this.sell == true) {
              this.requestObj.rentOrSell = "SELL";
            } else {
              this.requestObj.rentOrSell = "";
            }
          }
          break;

        case "Sell":
          if (val == true) {
            if (this.rent == true) {
              this.requestObj.rentOrSell = "BOTH";
            } else {
              this.requestObj.rentOrSell = "SELL";
            }
          } else {
            if (this.rent == true) {
              this.requestObj.rentOrSell = "RENT";
            } else {
              this.requestObj.rentOrSell = "";
            }
          }
          break;
      
        default:
          break;
      }

    }
  },
};
</script>

<style>
</style>
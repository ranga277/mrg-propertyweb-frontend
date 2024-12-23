<template>
  <div class="content-wrap">
    <!-- {{ requestObj }} -->
    <v-row class="rowContainerWrapper" style="overflow-y: auto">
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; height: 100px"
      >
        <v-form ref="formApartmentProject">
          <div style="font-size: 16px" class="mb-2">
            <v-card
              class="pa-0"
              style="border-radius: 5px; border: 1px solid #9d9393"
            >
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0">
                  <v-col>
                    <div class="pb-2">Project Name</div>
                    <v-text-field
                      v-model="requestObj.name"
                      class="pb-2"
                      placeholder="Name"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      :rules="requiredRule"
                      required
                    ></v-text-field>
                  </v-col>
                  <v-col>
                    <div class="pb-2">Company</div>
                    <v-text-field
                      v-model="requestObj.company"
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
                      v-model="requestObj.contractor"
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
                      v-model="requestObj.address"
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
                        v-model="requestObj.locationCity"
                        placeholder="City"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        readonly
                        :rules="requiredRule"
                        required
                      ></v-text-field>
                      <!-- <v-text-field
                      v-model="requestObj.locationLatitude"
                      placeholder="Latitude"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                      readonly
                    ></v-text-field>
                    <v-text-field
                      v-model="requestObj.locationLongitude"
                      placeholder="Longitude"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                      readonly
                    ></v-text-field
                    > -->
                      <v-icon
                        color="primary"
                        size="40"
                        style="cursor: pointer"
                        @click="onClickLocationPin"
                        >mdi-map-marker-outline</v-icon
                      ></v-row
                    >
                  </v-col>
                  <v-col>
                    <div class="pb-2">Additional Notes</div>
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
                            @click="addNewItem('Landmark', true)"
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
                            @click="addNewItem('Town', true)"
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
                            @click="addNewItem('Bus Stop', true)"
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
                            @click="addNewItem('Railway Station', true)"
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
                            @click="addNewItem('Metro Station', true)"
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
                        style="
                          display: flex;
                          align-items: center;
                          padding-bottom: 5px;
                        "
                      >
                        <div style="display: flex">Standby Generator</div>
                        <v-spacer></v-spacer>
                        <v-row>
                          <v-spacer></v-spacer>
                          <v-radio-group
                            v-model="requestObj.standByGenerator"
                            inline
                            hide-details
                          >
                            <v-radio
                              label="Full"
                              value="FULL"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Partial"
                              value="PARTIAL"
                              hide-details
                            ></v-radio>
                          </v-radio-group>
                        </v-row>
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="
                          display: flex;
                          align-items: center;
                          padding-bottom: 5px;
                          justify-content: space-between;
                        "
                      >
                        <div style="display: flex">Parking</div>
                        <div class="d-flex align-center" style="gap: 10px">
                          <div
                            class="d-flex align-center"
                            v-for="(item, idx) in requestObj.parking"
                            :key="idx"
                          >
                            <div>{{ item.name }}</div>
                            <v-checkbox
                              v-model="item.selected"
                              hide-details
                              density="compact"
                            ></v-checkbox>
                          </div>
                        </div>
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="padding-bottom: 5px"
                      >
                        <div style="display: flex">Garbage Collection</div>
                        <v-spacer></v-spacer>
                        <v-row>
                          <v-spacer></v-spacer>
                          <v-radio-group
                            v-model="requestObj.garbageCollection"
                            inline
                            hide-details
                          >
                            <v-radio
                              label="Shoot"
                              value="Shoot"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Door to door collection"
                              value="Door to door collection"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Ground floor"
                              value="Ground floor"
                              hide-details
                            ></v-radio>
                          </v-radio-group>
                        </v-row>
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="padding-bottom: 5px"
                      >
                        <div style="display: flex">Pet Friendly</div>
                        <v-spacer></v-spacer>
                        <v-row>
                          <v-spacer></v-spacer>
                          <v-radio-group
                            v-model="requestObj.petFriendly"
                            inline
                            hide-details
                          >
                            <v-radio
                              label="Yes"
                              value="Yes"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="No"
                              value="No"
                              hide-details
                            ></v-radio>
                          </v-radio-group>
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
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            min="0"
                            @update:model-value="changeNoOfTowers(noOfTowers)"
                          ></v-text-field>
                        </div>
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
                      <v-icon
                        color="primary"
                        class="mr-2"
                        style="cursor: pointer"
                        >mdi-plus</v-icon
                      >
                      <div
                        style="color: #1867c0; cursor: pointer"
                        @click="addNewItem('Common Facility')"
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
                      <v-icon
                        color="primary"
                        class="mr-2"
                        style="cursor: pointer"
                        >mdi-plus</v-icon
                      >
                      <div
                        style="color: #1867c0; cursor: pointer"
                        @click="addNewItem('Additonal Feature')"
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
                      <v-icon
                        color="primary"
                        class="mr-2"
                        style="cursor: pointer"
                        >mdi-plus</v-icon
                      >
                      <div
                        style="color: #1867c0; cursor: pointer"
                        @click="addNewItem('Deed')"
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
            </v-card>
          </div>
          <div style="font-size: 16px" class="mb-2">
            <v-card
              class="pa-0"
              style="border-radius: 5px; border: 1px solid #9d9393"
            >
              <v-row class="rowContainerWrapper">
                <v-col class="pa-0">
                  <v-col>
                    <div class="pb-2">Project Name</div>
                    <v-text-field
                      v-model="requestObj.name"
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
                      v-model="requestObj.company"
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
                      v-model="requestObj.contractor"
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
                      v-model="requestObj.address"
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
                        v-model="requestObj.locationCity"
                        placeholder="City"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        readonly
                      ></v-text-field>
                      <!-- <v-text-field
                      v-model="requestObj.locationLatitude"
                      placeholder="Latitude"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                      readonly
                    ></v-text-field>
                    <v-text-field
                      v-model="requestObj.locationLongitude"
                      placeholder="Longitude"
                      density="compact"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                      readonly
                    ></v-text-field
                    > -->
                      <v-icon
                        color="primary"
                        size="40"
                        style="cursor: pointer"
                        @click="onClickLocationPin"
                        >mdi-map-marker-outline</v-icon
                      ></v-row
                    >
                  </v-col>
                  <v-col>
                    <div class="pb-2">Additional Notes</div>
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
                            @click="addNewItem('Landmark', true)"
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
                            @click="addNewItem('Town', true)"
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
                            @click="addNewItem('Bus Stop', true)"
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
                            @click="addNewItem('Railway Station', true)"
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
                            @click="addNewItem('Metro Station', true)"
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
                        style="
                          display: flex;
                          align-items: center;
                          padding-bottom: 5px;
                        "
                      >
                        <div style="display: flex">Standby Generator</div>
                        <v-spacer></v-spacer>
                        <v-row>
                          <v-spacer></v-spacer>
                          <v-radio-group
                            v-model="requestObj.standByGenerator"
                            inline
                            hide-details
                          >
                            <v-radio
                              label="Full"
                              value="FULL"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Partial"
                              value="PARTIAL"
                              hide-details
                            ></v-radio>
                          </v-radio-group>
                        </v-row>
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="
                          display: flex;
                          align-items: center;
                          padding-bottom: 5px;
                          justify-content: space-between;
                        "
                      >
                        <div style="display: flex">Parking</div>
                        <div class="d-flex align-center" style="gap: 10px">
                          <div
                            class="d-flex align-center"
                            v-for="(item, idx) in requestObj.parking"
                            :key="idx"
                          >
                            <div>{{ item.name }}</div>
                            <v-checkbox
                              v-model="item.selected"
                              hide-details
                              density="compact"
                            ></v-checkbox>
                          </div>
                        </div>
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="padding-bottom: 5px"
                      >
                        <div style="display: flex">Garbage Collection</div>
                        <v-spacer></v-spacer>
                        <v-row>
                          <v-spacer></v-spacer>
                          <v-radio-group
                            v-model="requestObj.garbageCollection"
                            inline
                            hide-details
                          >
                            <v-radio
                              label="Shoot"
                              value="Shoot"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Door to door collection"
                              value="Door to door collection"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="Ground floor"
                              value="Ground floor"
                              hide-details
                            ></v-radio>
                          </v-radio-group>
                        </v-row>
                      </v-row>
                      <v-row
                        class="rowContainerWrapper"
                        style="padding-bottom: 5px"
                      >
                        <div style="display: flex">Pet Friendly</div>
                        <v-spacer></v-spacer>
                        <v-row>
                          <v-spacer></v-spacer>
                          <v-radio-group
                            v-model="requestObj.petFriendly"
                            inline
                            hide-details
                          >
                            <v-radio
                              label="Yes"
                              value="Yes"
                              hide-details
                            ></v-radio>
                            <v-radio
                              label="No"
                              value="No"
                              hide-details
                            ></v-radio>
                          </v-radio-group>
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
                            variant="outlined"
                            density="compact"
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            min="0"
                            @update:model-value="changeNoOfTowers(noOfTowers)"
                          ></v-text-field>
                        </div>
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
                      <v-icon
                        color="primary"
                        class="mr-2"
                        style="cursor: pointer"
                        >mdi-plus</v-icon
                      >
                      <div
                        style="color: #1867c0; cursor: pointer"
                        @click="addNewItem('Common Facility')"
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
                      <v-icon
                        color="primary"
                        class="mr-2"
                        style="cursor: pointer"
                        >mdi-plus</v-icon
                      >
                      <div
                        style="color: #1867c0; cursor: pointer"
                        @click="addNewItem('Additonal Feature')"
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
                      <v-icon
                        color="primary"
                        class="mr-2"
                        style="cursor: pointer"
                        >mdi-plus</v-icon
                      >
                      <div
                        style="color: #1867c0; cursor: pointer"
                        @click="addNewItem('Deed')"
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
            </v-card>
          </div>
        </v-form>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper pa-3"
      style="
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0;
      "
    >
      <v-btn
        class="main-txt-color-class font-weight-bold pl-8 pr-8 ma-2"
        @click="actionButtonClicked"
        >Save</v-btn
      >
    </v-row>
    <SetAcceptableLocation
      :title="'Set Acceptable Location'"
      :locationSelectTopic="'Select Location'"
      :isRadiusInputAvailable="false"
      :showLoactionsDialog="showLoactionsDialog"
      :locationPinsLimit="1"
      :selectedLocationObj="selectedLocationObj"
      @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered"
    />
    <AddItemDialog
      :addItemObj="addItemObj"
      :viewDialog="viewDialog"
      @cancel-clicked="closeAddItem"
      @confirm-clicked="pushAddItem"
    />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
export default {
  data() {
    return {
      noOfTowers: 0,
      requestObj: {
        type: "",
        name: "",
        company: "",
        contractor: "",
        address: "",
        locationLatitude: null,
        locationLongitude: null,
        locationCity: "",
        additionalNotes: "",
        landmarks: [],
        towns: [],
        busStops: [],
        railwayStations: [],
        metroStations: [],
        waterSump: false,
        pressurePump: false,
        standByGenerator: "",
        parking: [
          {
            name: "Common",
            selected: false,
          },
          {
            name: "Assigned",
            selected: false,
          },
          {
            name: "Visitor Parking",
            selected: false,
          },
        ],
        garbageCollection: "",
        petFriendly: "",
        towers: [],
        commonFacilities: [],
        additionalFeatures: [],
        deeds: [],
      },
      showLoactionsDialog: false,
      selectedLocationObj: {},
      viewDialog: false,
      addItemObj: {},
      requiredRule: [(v) => !!v || "*Required"],
    };
  },
  props: {
    type: String,
    id: String,
  },
  components: {
    SetAcceptableLocation,
    AddItemDialog,
  },
  created() {
    this.setNoOfTowers();
    this.setType();
    if (this.id != "x") {
      this.getProjectDetails(this.id);
    }
  },
  watch: {
    type: function () {
      this.requestObj.type = this.type;
    },
  },
  methods: {
    addNewItem(type, isDistanceAvailable = false) {
      this.addItemObj.title = type;
      this.addItemObj.showDistance = isDistanceAvailable;
      this.viewDialog = true;
    },
    pushAddItem(val, obj, dst) {
      switch (obj.title) {
        case "Common Facility":
          this.requestObj.commonFacilities.push({
            name: val,
            selected: true,
            checkBoxVisible: true,
          });

          break;
        case "Additonal Feature":
          this.requestObj.additionalFeatures.push({
            name: val,
            selected: true,
            checkBoxVisible: true,
          });
          break;

        case "Deed":
          this.requestObj.deeds.push({
            name: val,
            selected: true,
            checkBoxVisible: true,
          });
          break;
        case "Landmark":
          this.requestObj.landmarks.push({
            name: val,
            distance: dst,
          });
          break;
        case "Town":
          this.requestObj.towns.push({
            name: val,
            distance: dst,
          });
          break;
        case "Bus Stop":
          this.requestObj.busStops.push({
            name: val,
            distance: dst,
          });
          break;
        case "Railway Station":
          this.requestObj.railwayStations.push({
            name: val,
            distance: dst,
          });
          break;
        case "Metro Station":
          this.requestObj.metroStations.push({
            name: val,
            distance: dst,
          });
          break;
        default:
          break;
      }
      this.closeAddItem();
    },

    closeAddItem() {
      this.viewDialog = false;
      this.addItemObj = {};
    },
    changeNoOfTowers(val) {
      if (val > this.requestObj.towers.length) {
        var num = val - this.requestObj.towers.length;
        for (let index = 0; index < num; index++) {
          this.requestObj.towers.push({
            name: "tower " + val,
            noOfFloors: 0,
            unitsPerFloor: 0,
            noOfElevators: 0,
          });
        }
      } else {
        this.requestObj.towers.length = val;
      }
    },
    setNoOfTowers() {
      this.noOfTowers = this.requestObj.towers.length;
    },
    setType() {
      this.requestObj.type = this.type;
    },

    save() {
      if (this.$refs.formApartmentProject.validate()) {
        this.setProcessing(true);
        const options = {
          data: this.requestObj,
        };

        Service.createApartmentProject(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Apartment project created!", true);
            this.$router.push("/properties/projects");
            this.setProcessing(false);
          },
          (err) => {
            console.log(err);
            this.setProcessing(false);
          }
        );
      }
    },
    getProjectDetails(id) {
      // this.setProcessing(true);
      const options = {
        id: id,
        data: {},
      };
      Service.getApartmentProject(
        options,
        (res) => {
          console.log(res.data);
          this.requestObj = res.data;
          this.setNoOfTowers();
          // this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          // this.setProcessing(false);
        }
      );
    },
    update() {
      if (this.$refs.formApartmentProject.validate()) {
        this.setProcessing(true);
        const options = {
          data: this.requestObj,
        };

        Service.updateApartmentProject(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Apartment project updated!", true);
            this.$router.push("/properties/projects");
            this.setProcessing(false);
          },
          (err) => {
            console.log(err);
            this.setProcessing(false);
          }
        );
      }
    },
    actionButtonClicked() {
      if (this.id != "x") {
        this.update();
      } else {
        this.save();
      }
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
    onClickLocationPin() {
      if (
        this.requestObj.locationCity &&
        this.requestObj.locationLatitude &&
        this.requestObj.locationLongitude
      ) {
        var obj = {};
        // cities: ["colombo"];
        // lat: 6.891734636993747;
        // latitude: 6.891734636993747;
        // lng: 79.8775086912936;
        // longitude: 79.8775086912936;
        // radius: 0;
        // sortIndex: 0;
        obj.lat = parseFloat(this.requestObj.locationLatitude);
        obj.latitude = parseFloat(this.requestObj.locationLatitude);
        obj.lng = parseFloat(this.requestObj.locationLongitude);
        obj.longitude = parseFloat(this.requestObj.locationLongitude);
        obj.cities = [];
        obj.cities.push(this.requestObj.locationCity);
        obj.sortIndex = 0;
        this.openAddLocationsDialog("VIEW", obj);
      } else {
        this.openAddLocationsDialog("ADD");
      }
    },
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        this.requestObj.locationCity = item.locations[0].cities[0];
        this.requestObj.locationLatitude = item.locations[0].lat;
        this.requestObj.locationLongitude = item.locations[0].lng;
        if (
          this.requestObj.rentOrSell &&
          this.requestObj.locationCity &&
          this.requestObj.locationLatitude &&
          this.requestObj.locationLongitude
        ) {
          this.getNearestAgentFunction(this.requestObj);
        }
      }
    },
  },
};
</script>

<style>
</style>
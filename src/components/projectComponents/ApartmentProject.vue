<template>
  <div class="content-wrap">
    <!-- {{ requestObj }} -->
    <v-row
      class="rowContainerWrapper main-v-card-border-color-class mb-2"
      style="overflow-y: auto; border-radius: 10px; background-color: white"
    >
      <v-col
        class="pa-0"
        style="display: flex; flex-direction: column; height: 100px"
      >
        <v-form ref="formApartmentProject">
          <div style="font-size: 16px" class="mb-2">
            <div class="pa-0">
              <v-row class="rowContainerWrapper">
                <v-col style="display: flex; flex-direction: column; gap: 10px">
                  <v-row
                    class="rowContainerWrapper mb-1"
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: space-between;
                      flex: 0;
                      border-bottom: 1px solid black;
                    "
                  >
                    <div style="font-weight: bold; font-size: 20px">
                      General Details
                    </div>
                  </v-row>
                  <v-row class="rowContainerWrapper align-center">
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex; gap: 5px">
                        Project Name
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="10">
                      <v-text-field
                        class="custom-error-field"
                        hide-details
                        v-model="requestObj.name"
                        placeholder="Name"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        :rules="requiredRule"
                        required
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper align-center">
                    <v-col class="pa-0" cols="12" md="2">
                      <div>Developer</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="10">
                      <v-text-field
                        v-model="requestObj.company"
                        placeholder="Developer Name"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper align-center">
                    <v-col class="pa-0" cols="12" md="2">
                      <div>Contractor</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="10">
                      <v-text-field
                        v-model="requestObj.contractor"
                        placeholder="Name of The Contractor"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper align-center">
                    <v-col class="pa-0" cols="12" md="2">
                      <div>Project Address</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="10">
                      <v-text-field
                        v-model="requestObj.address"
                        placeholder="Address of The Project Location"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper align-center">
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex; gap: 5px">
                        Location
                        <div style="color: red">*</div>
                      </div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="10">
                      <v-row class="rowContainerWrapper">
                        <v-text-field
                          class="custom-error-field"
                          hide-details
                          v-model="locationPinValue"
                          placeholder="Location Details"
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
                          :color="primaryColor"
                          size="40"
                          style="cursor: pointer"
                          @click="onClickLocationPin"
                          >mdi-map-marker-outline</v-icon
                        ></v-row
                      >
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper pt-2">
                    <v-col class="pa-0" cols="12" md="2">
                      <div class="pb-2">Local Authority Area</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-text-field
                        :value="requestObj.localAuthorityArea"
                        placeholder="Local Authority Area"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                        readonly
                      >
                      </v-text-field>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper pt-2">
                    <v-col class="pa-0" cols="12" md="2">
                      <div class="pb-2 " style="display: flex; gap: 5px">Town
                        <div style="color: red">*</div>

                      </div>
                      
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-autocomplete
                        v-model="requestObj.addressTown"
                        hide-details
                        density="compact"
                        variant="outlined"
                        :items="townsList"
                        placeholder="Select Town"
                        class="custom-error-field"
                        :rules="requiredRule"
                      >
                      </v-autocomplete>
                    </v-col>
                    <v-col
                      class="py-0"
                      cols="12"
                      md="2"
                      style="align-self: center"
                    >
                      <v-icon
                        :color="primaryColor"
                        size="40"
                        @click="addNewItem('Towns', false, false)"
                        >mdi-plus</v-icon
                      >
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper align-center">
                    <v-col class="pa-0" cols="12" md="2">
                      <div>Additional Notes</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="10">
                      <v-text-field
                        v-model="requestObj.additionalNotes"
                        placeholder="Notes"
                        density="compact"
                        variant="outlined"
                        bg-color="white"
                        hide-details
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row class="rowContainerWrapper align-center">
                    <v-col
                      class="pa-0"
                      cols="12"
                      md="12"
                      style="display: flex; flex-direction: column; gap: 10px"
                    >
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; gap: 10px"
                      >
                        <div style="display: flex">Landmarks</div>
                        <div
                          class="rowContainerWrapper"
                          @click="addNewItem('Landmark', true)"
                          style="
                            display: flex;
                            align-items: center;
                            cursor: pointer;
                          "
                        >
                          <v-icon :color="primaryColor" class="pr-2"
                            >mdi-plus</v-icon
                          >
                          <div :style="{ color: primaryColor }">Add New</div>
                        </div>
                      </v-row>
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12" md="5">
                          <v-card
                            v-if="requestObj.landmarks.length > 0"
                            class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                            variant="outlined"
                          >
                            <v-data-table
                              density="compact"
                              :headers="landmarksHeaders"
                              :items="requestObj.landmarks"
                              :fixed-header="true"
                              class="custom-table"
                              hide-default-footer
                            >
                              <template v-slot:[`item.name`]="{ item }">
                                <v-text-field
                                  v-model="item.name"
                                  label="Edit Name"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.distance`]="{ item }">
                                <v-text-field
                                  v-model="item.distance"
                                  label="Edit Distance"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                  suffix="Km"
                                  v-on:keypress="isFloatNumberDistance($event)"
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.actions`]="{ item }">
                                <v-btn
                                  icon
                                  color="red"
                                  size="30"
                                  @click="deleteItem(item, 'landmarks')"
                                >
                                  <v-icon size="20">mdi-delete</v-icon>
                                </v-btn>
                              </template>
                            </v-data-table>
                          </v-card>

                          <!-- <div v-else>No Landmarks Added</div> -->
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <!-- <v-col style="">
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
                      <div></div>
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
                  </v-col> -->
                  <v-row class="rowContainerWrapper align-center">
                    <v-col
                      class="pa-0"
                      cols="12"
                      md="12"
                      style="display: flex; flex-direction: column; gap: 10px"
                    >
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; gap: 10px"
                      >
                        <div style="display: flex">Towns</div>
                        <div
                          class="rowContainerWrapper"
                          @click="addNewItem('Town', true)"
                          style="
                            display: flex;
                            align-items: center;
                            cursor: pointer;
                          "
                        >
                          <v-icon :color="primaryColor" class="pr-2"
                            >mdi-plus</v-icon
                          >
                          <div :style="{ color: primaryColor }">Add New</div>
                        </div>
                      </v-row>
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12" md="5">
                          <v-card
                            v-if="requestObj.towns.length > 0"
                            class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                            variant="outlined"
                          >
                            <v-data-table
                              density="compact"
                              :headers="townsHeaders"
                              :items="requestObj.towns"
                              :fixed-header="true"
                              class="custom-table"
                              hide-default-footer
                            >
                              <template v-slot:[`item.name`]="{ item }">
                                <v-text-field
                                  v-model="item.name"
                                  label="Edit Name"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.distance`]="{ item }">
                                <v-text-field
                                  v-model="item.distance"
                                  label="Edit Distance"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                  suffix="Km"
                                  v-on:keypress="isFloatNumberDistance($event)"
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.actions`]="{ item }">
                                <v-btn
                                  icon
                                  color="red"
                                  size="30"
                                  @click="deleteItem(item, 'towns')"
                                >
                                  <v-icon size="20">mdi-delete</v-icon>
                                </v-btn>
                              </template>
                            </v-data-table>
                          </v-card>

                          <!-- <div v-else>No Towns Added</div> -->
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <!-- <v-col>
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
                              :color="primaryColor"
                              class="mr-2"
                              style="cursor: pointer"
                              >mdi-plus</v-icon
                            >
                            <div
                              :style="{ color: primaryColor }"
                              style="cursor: pointer"
                            >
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
                  </v-col> -->
                  <v-row class="rowContainerWrapper align-center">
                    <v-col
                      class="pa-0"
                      cols="12"
                      md="12"
                      style="display: flex; flex-direction: column; gap: 10px"
                    >
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; gap: 10px"
                      >
                        <div style="display: flex">Bus Stops</div>
                        <div
                          class="rowContainerWrapper"
                          @click="addNewItem('Bus Stop', true)"
                          style="
                            display: flex;
                            align-items: center;
                            cursor: pointer;
                          "
                        >
                          <v-icon :color="primaryColor" class="pr-2"
                            >mdi-plus</v-icon
                          >
                          <div :style="{ color: primaryColor }">Add New</div>
                        </div>
                      </v-row>
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12" md="5">
                          <v-card
                            v-if="requestObj.busStops.length > 0"
                            class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                            variant="outlined"
                          >
                            <v-data-table
                              density="compact"
                              :headers="busStopsHeaders"
                              :items="requestObj.busStops"
                              :fixed-header="true"
                              class="custom-table"
                              hide-default-footer
                            >
                              <template v-slot:[`item.name`]="{ item }">
                                <v-text-field
                                  v-model="item.name"
                                  label="Edit Name"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.distance`]="{ item }">
                                <v-text-field
                                  v-model="item.distance"
                                  label="Edit Distance"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                  suffix="Km"
                                  v-on:keypress="isFloatNumberDistance($event)"
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.actions`]="{ item }">
                                <v-btn
                                  icon
                                  color="red"
                                  size="30"
                                  @click="deleteItem(item, 'busStops')"
                                >
                                  <v-icon size="20">mdi-delete</v-icon>
                                </v-btn>
                              </template>
                            </v-data-table>
                          </v-card>

                          <!-- <div v-else>No Bus Stops Added</div> -->
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <!-- <v-col>
                    <div
                      style="
                        display: grid;
                        grid-template-columns: 1fr 0.5fr;
                        row-gap: 5px;
                        column-gap: 5px;
                      "
                    >
                      <div style="padding-bottom: 5px; display: flex">
                        Bus Stop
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
                              :color="primaryColor"
                              class="mr-2"
                              style="cursor: pointer"
                              >mdi-plus</v-icon
                            >
                            <div
                              :style="{ color: primaryColor }"
                              style="cursor: pointer"
                            >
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
                  </v-col> -->
                  <v-row class="rowContainerWrapper align-center">
                    <v-col
                      class="pa-0"
                      cols="12"
                      md="12"
                      style="display: flex; flex-direction: column; gap: 10px"
                    >
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; gap: 10px"
                      >
                        <div style="display: flex">Railway Stations</div>
                        <div
                          class="rowContainerWrapper"
                          @click="addNewItem('Railway Station', true)"
                          style="
                            display: flex;
                            align-items: center;
                            cursor: pointer;
                          "
                        >
                          <v-icon :color="primaryColor" class="pr-2"
                            >mdi-plus</v-icon
                          >
                          <div :style="{ color: primaryColor }">Add New</div>
                        </div>
                      </v-row>
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12" md="5">
                          <v-card
                            v-if="requestObj.railwayStations.length > 0"
                            class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                            variant="outlined"
                          >
                            <v-data-table
                              density="compact"
                              :headers="railwayStationsHeaders"
                              :items="requestObj.railwayStations"
                              :fixed-header="true"
                              class="custom-table"
                              hide-default-footer
                            >
                              <template v-slot:[`item.name`]="{ item }">
                                <v-text-field
                                  v-model="item.name"
                                  label="Edit Name"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.distance`]="{ item }">
                                <v-text-field
                                  v-model="item.distance"
                                  label="Edit Distance"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                  suffix="Km"
                                  v-on:keypress="isFloatNumberDistance($event)"
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.actions`]="{ item }">
                                <v-btn
                                  icon
                                  color="red"
                                  size="30"
                                  @click="deleteItem(item, 'railwayStations')"
                                >
                                  <v-icon size="20">mdi-delete</v-icon>
                                </v-btn>
                              </template>
                            </v-data-table>
                          </v-card>

                          <!-- <div v-else>No Railway Stations Added</div> -->
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <!-- <v-col>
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
                              :color="primaryColor"
                              class="mr-2"
                              style="cursor: pointer"
                              >mdi-plus</v-icon
                            >
                            <div
                              :style="{ color: primaryColor }"
                              style="cursor: pointer"
                            >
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
                  </v-col> -->
                  <v-row class="rowContainerWrapper align-center">
                    <v-col
                      class="pa-0"
                      cols="12"
                      md="12"
                      style="display: flex; flex-direction: column; gap: 10px"
                    >
                      <v-row
                        class="rowContainerWrapper"
                        style="display: flex; gap: 10px"
                      >
                        <div style="display: flex">Metro Stations</div>
                        <div
                          class="rowContainerWrapper"
                          @click="addNewItem('Metro Station', true)"
                          style="
                            display: flex;
                            align-items: center;
                            cursor: pointer;
                          "
                        >
                          <v-icon :color="primaryColor" class="pr-2"
                            >mdi-plus</v-icon
                          >
                          <div :style="{ color: primaryColor }">Add New</div>
                        </div>
                      </v-row>
                      <v-row class="rowContainerWrapper">
                        <v-col class="pa-0" cols="12" md="5">
                          <v-card
                            v-if="requestObj.metroStations.length > 0"
                            class="main-v-card-border-color-class pa-2 list-wrapper-background-color"
                            variant="outlined"
                          >
                            <v-data-table
                              density="compact"
                              :headers="metroStationsHeaders"
                              :items="requestObj.metroStations"
                              :fixed-header="true"
                              class="custom-table"
                              hide-default-footer
                            >
                              <template v-slot:[`item.name`]="{ item }">
                                <v-text-field
                                  v-model="item.name"
                                  label="Edit Name"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.distance`]="{ item }">
                                <v-text-field
                                  v-model="item.distance"
                                  label="Edit Distance"
                                  variant="underlined"
                                  density="compact"
                                  hide-details
                                  single-line
                                  dense
                                  suffix="Km"
                                  v-on:keypress="isFloatNumberDistance($event)"
                                ></v-text-field>
                              </template>
                              <template v-slot:[`item.actions`]="{ item }">
                                <v-btn
                                  icon
                                  color="red"
                                  size="30"
                                  @click="deleteItem(item, 'metroStations')"
                                >
                                  <v-icon size="20">mdi-delete</v-icon>
                                </v-btn>
                              </template>
                            </v-data-table>
                          </v-card>

                          <!-- <div v-else>No Metro Stations Added</div> -->
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <!-- <v-col>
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
                              :color="primaryColor"
                              class="mr-2"
                              style="cursor: pointer"
                              >mdi-plus</v-icon
                            >
                            <div
                              :style="{ color: primaryColor }"
                              style="cursor: pointer"
                            >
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
                  </v-col> -->

                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex">Standby Generator</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        hide-details
                        placeholder="Standby Generator"
                        variant="outlined"
                        density="compact"
                        item-title="name"
                        item-value="value"
                        :items="standByGeneratorList"
                        v-model="requestObj.standByGenerator"
                      >
                      </v-select>
                    </v-col>

                    <!-- <v-radio-group
                      v-model="requestObj.standByGenerator"
                      :color="primaryColor"
                      inline
                      hide-details
                      density="compact"
                      style="display: flex; justify-content: flex-end"
                    >
                      <div style="display: flex; gap: 10px">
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
                      </div>
                    </v-radio-group> -->
                  </v-row>
                  <v-row
                    class="rowContainerWrapper"
                    style="display: flex; align-items: center"
                  >
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex">Parking</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="5">
                      <div class="d-flex align-center" style="gap: 10px">
                        <div
                          class="d-flex align-center"
                          v-for="(item, idx) in requestObj.parking"
                          :key="idx"
                        >
                          <v-checkbox
                            v-model="item.selected"
                            hide-details
                            density="compact"
                            :color="primaryColor"
                          ></v-checkbox>
                          <div>{{ item.name }}</div>
                        </div>
                      </div>
                    </v-col>
                  </v-row>

                  <v-row class="rowContainerWrapper" style="display: flex">
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex">Garbage Collection</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        hide-details
                        placeholder="Garbage Collection"
                        variant="outlined"
                        density="compact"
                        item-title="name"
                        item-value="value"
                        :items="garbageCollectionList"
                        v-model="requestObj.garbageCollection"
                      >
                      </v-select>
                    </v-col>
                    <!-- <v-radio-group
                      v-model="requestObj.garbageCollection"
                      inline
                      hide-details
                      density="compact"
                      :color="primaryColor"
                      style="display: flex; justify-content: flex-end"
                    >
                      <div style="display: flex; gap: 10px">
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
                      </div>
                    </v-radio-group> -->
                  </v-row>
                  <v-row class="rowContainerWrapper" style="display: flex">
                    <v-col class="pa-0" cols="12" md="2">
                      <div style="display: flex">Pet Friendly</div>
                    </v-col>
                    <v-col class="pa-0" cols="12" md="3">
                      <v-select
                        hide-details
                        placeholder="Pet Friendly"
                        variant="outlined"
                        density="compact"
                        item-title="name"
                        item-value="value"
                        :items="petFriendlyList"
                        v-model="requestObj.petFriendly"
                      >
                      </v-select>
                    </v-col>
                    <!-- <v-radio-group
                      v-model="requestObj.petFriendly"
                      inline
                      hide-details
                      :color="primaryColor"
                      density="compact"
                      style="display: flex; justify-content: flex-end"
                    >
                      <div style="display: flex; gap: 10px">
                        <v-radio label="Yes" value="Yes" hide-details></v-radio>
                        <v-radio label="No" value="No" hide-details></v-radio>
                      </div>
                    </v-radio-group> -->
                  </v-row>

                  <v-col class="pa-0">
                    <div
                      style="
                        display: flex;
                        border-bottom: 1px solid black;
                        gap: 20px;
                      "
                    >
                      <div style="font-size: 18px; font-weight: bold">
                        Common Facilities
                      </div>

                      <div
                        v-if="checkUserPermissions([UserRoleEnums.CEO])"
                        :style="{ color: primaryColor }"
                        style="display: flex; cursor: pointer"
                        @click="addNewItem('Common Facility')"
                      >
                        <v-icon
                          :color="primaryColor"
                          class="mr-2"
                          style="cursor: pointer"
                          >mdi-plus</v-icon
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
                          :color="primaryColor"
                        ></v-checkbox>
                        <div>{{ item.name }}</div>
                      </div>
                    </div>
                  </v-col>
                  <v-col class="pa-0">
                    <div
                      style="
                        display: flex;
                        border-bottom: 1px solid black;
                        gap: 20px;
                      "
                    >
                      <div style="font-size: 18px; font-weight: bold">
                        Recreational Facilities
                      </div>

                      <div
                        v-if="checkUserPermissions([UserRoleEnums.CEO])"
                        :style="{ color: primaryColor }"
                        style="display: flex; cursor: pointer"
                        @click="addNewItem('Recreational Facility')"
                      >
                        <v-icon
                          :color="primaryColor"
                          class="mr-2"
                          style="cursor: pointer"
                          >mdi-plus</v-icon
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
                          :color="primaryColor"
                        ></v-checkbox>
                        <div>{{ item.name }}</div>
                      </div>
                    </div>
                  </v-col>
                  <v-col class="pa-0">
                    <div
                      style="
                        display: flex;
                        border-bottom: 1px solid black;
                        font-size: 18px;
                        font-weight: bold;
                      "
                    >
                      Tower Details
                    </div>
                  </v-col>

                  <!-- <v-col>
                    <div
                      style="
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        row-gap: 5px;
                        column-gap: 24px;
                      "
                    >
                      <div>
                        <div style="display: flex">Number of towers</div>
                      </div>
                      <div>
                        <div class="mb-0">
                          <v-text-field
                            class="custom-error-field"
                            v-model="noOfTowers"
                            type="number"
                            variant="outlined"
                            density="compact"
                            hide-details
                            persistent-counter
                            placeholder=""
                            bg-color="white"
                            min="0"
                            @update:model-value="changeNoOfTowers(noOfTowers)"
                          ></v-text-field>
                        </div>
                      </div>
                    </div>
                  </v-col> -->
                  <v-col
                    class="pa-0"
                    v-for="(item, idx) in requestObj.towers"
                    :key="idx"
                  >
                    <v-row class="rowContainerWrapper">
                      <div
                        class="main-v-card-border-color-class list-wrapper-background-color"
                        style="
                          display: flex;
                          flex-direction: column;
                          gap: 10px;
                          padding: 10px;
                          border-radius: 5px;
                        "
                      >
                        <div style="display: flex; justify-content: flex-end">
                          <v-icon
                            :color="primaryColor"
                            @click="removeTower(idx)"
                            :disabled="requestObj.towers.length < 2"
                          >
                            mdi-close
                          </v-icon>
                        </div>
                        <div
                          style="
                            display: flex;
                            flex-direction: column;
                            gap: 10px;
                          "
                        >
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 2fr 1fr 1fr;
                              row-gap: 5px;
                              column-gap: 24px;
                            "
                          >
                            <div
                              style="
                                display: grid;
                                grid-template-columns: 1fr 3fr;
                                row-gap: 5px;
                                column-gap: 5px;
                                align-items: center;
                              "
                            >
                              <div style="display: flex; gap: 5px">
                                Tower No. Or Name
                                <div style="color: red">*</div>
                                <!-- {{ requestObj.deeds }} -->
                              </div>
                              <v-text-field
                                class="custom-error-field"
                                v-model="item.name"
                                label=""
                                variant="outlined"
                                density="compact"
                                placeholder=""
                                bg-color="white"
                                hide-details
                                required
                                :rules="requiredRule"
                              ></v-text-field>
                            </div>
                            <div
                              style="
                                display: grid;
                                grid-template-columns: 0.5fr 1fr;
                                row-gap: 5px;
                                column-gap: 5px;
                                align-items: center;
                              "
                            >
                              <div style="display: flex">No. of Floors</div>
                              <div class="mb-0">
                                <v-text-field
                                  class="custom-error-field"
                                  type="number"
                                  v-model.number="item.noOfFloors"
                                  label=""
                                  min="1"
                                  variant="outlined"
                                  density="compact"
                                  persistent-counter
                                  placeholder=""
                                  bg-color="white"
                                  hide-details
                                  required
                                  :rules="requiredRule"
                                ></v-text-field>
                              </div>
                            </div>
                            <div
                              style="
                                display: grid;
                                grid-template-columns: 0.5fr 1fr;
                                row-gap: 5px;
                                column-gap: 5px;
                                align-items: center;
                              "
                            >
                              <div>
                                <div style="display: flex">Elevators</div>
                              </div>
                              <div>
                                <div class="mb-0">
                                  <v-text-field
                                    v-model.number="item.noOfElevators"
                                    type="number"
                                    min="0"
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
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 2fr 1fr 1fr;
                              row-gap: 5px;
                              column-gap: 24px;
                            "
                          >
                            <div
                              style="
                                display: grid;
                                grid-template-columns: 1fr 3fr;
                                row-gap: 5px;
                                column-gap: 5px;
                                align-items: center;
                              "
                            >
                              <div style="display: flex; gap: 5px">
                                Deed Status
                                <div style="color: red">*</div>
                                <!-- {{ requestObj.deeds }} -->
                              </div>
                              <v-select
                                class="custom-error-field"
                                hide-details
                                placeholder="Select Deed Status"
                                variant="outlined"
                                density="compact"
                                :items="deedsList"
                                item-title="name"
                                item-value="name"
                                v-model="item.deedStatus"
                                required
                                bg-color="white"
                                :rules="requiredRule"
                              >
                              </v-select>
                            </div>
                            <div
                              style="
                                display: grid;
                                grid-template-columns: 1fr 3fr;
                                row-gap: 5px;
                                column-gap: 5px;
                                align-items: center;
                              "
                            >
                              <div style="display: flex; gap: 5px">
                                Year of Construction
                                <div style="color: red">*</div>
                                <!-- {{ requestObj.deeds }} -->
                              </div>
                              <v-text-field
                                class="custom-error-field"
                                v-model.number="item.yearOfConstruction"
                                hide-details
                                variant="outlined"
                                density="compact"
                                bg-color="white"
                                :rules="[yearRule]"
                                @keypress="isYearValid"
                                required
                              ></v-text-field>
                            </div>
                          </div>
                        </div>
                        <v-col class="pa-0">
                          <div
                            style="
                              display: flex;
                              border-bottom: 1px solid black;
                              gap: 20px;
                            "
                          >
                            Tower Based Facilities

                            <div
                              :style="{ color: primaryColor }"
                              style="display: flex; cursor: pointer"
                              @click="
                                addNewTowerFacility('Tower Based Facility', idx)
                              "
                            >
                              <v-icon
                                :color="primaryColor"
                                class="mr-2"
                                style="cursor: pointer"
                                >mdi-plus</v-icon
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
                            v-if="item.features && item.features.length > 0"
                          >
                            <div
                              v-for="(item, idx) in item.features"
                              :key="idx"
                              class="d-flex align-center"
                            >
                              <v-checkbox
                                v-model="item.selected"
                                hide-details
                                density="compact"
                                :color="primaryColor"
                              ></v-checkbox>
                              <div>{{ item.name }}</div>
                            </div>
                          </div>
                          <div v-else style="padding-top: 5px">
                            No tower based facilities added
                          </div>
                        </v-col>
                      </div>
                    </v-row>
                  </v-col>
                  <v-col>
                    <v-row class="rowContainerWrapper justify-end">
                      <!-- <div
                        :style="{ color: primaryColor }"
                        style="display: flex; cursor: pointer"
                        @click="addNewItem('Recreational Facility')"
                      >
                        <v-icon
                          :color="primaryColor"
                          class="mr-2"
                          style="cursor: pointer"
                          >mdi-plus</v-icon
                        >
                        Add New
                      </div> -->
                      <v-btn
                        :style="{ color: primaryColor }"
                        @click="changeNoOfTowers"
                      >
                        <v-icon
                          :color="primaryColor"
                          class="mr-2"
                          style="cursor: pointer"
                          >mdi-plus</v-icon
                        >Add New Tower
                      </v-btn>
                    </v-row>
                  </v-col>
                </v-col>
              </v-row>
            </div>
          </div>
        </v-form>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper d-flex align-center justify-center py-3 list-wrapper-background-color"
      style="flex: 0"
    >
      <v-btn
        @click="actionButtonClicked"
        :color="primaryColor"
        variant="outlined"
        style="font-weight: bold"
        >{{
          $route.params.id != "x" ? "Update Project" : "Create Project"
        }}</v-btn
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
  <v-dialog v-model="showFeatureExistsConfirmDialog" max-width="500px">
    <v-card class="pa-2" style="border-radius: 5px">
      <v-col
        class="colContainerWrapper d-flex align-center justify-center pt-2"
        style="flex: 0"
      >
        <div
          class="mb-5"
          style="font-size: 18px; display: flex; font-weight: bold"
        >
          Already exsists in {{ ExistingFeature }}!
        </div>
        <div
          class="mb-5"
          style="font-size: 14px; display: flex; text-align: center"
        >
          <!-- This will also create a land property record using the data you entered.  -->
          Would you like to continue?
        </div>
        <v-row
          class="rowContainerWrapper d-flex align-center justify-center"
          style="flex: 0"
        >
          <v-btn
            color="white"
            class="warning-button pl-8 pr-8 mx-2"
            @click="closeFeatureExistsConfirmDialog"
          >
            Cancel
          </v-btn>
          <v-btn
            color="white"
            class="active-button pl-8 pr-8 mx-2"
            @click="confirmFeatureExistsConfirmDialog"
          >
            Confirm
          </v-btn>
        </v-row>
      </v-col>
    </v-card>
  </v-dialog>
</template>

<script>
import Service from "@/services/api.service";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import AddItemDialog from "@/components/AddItemDialogComponent.vue";
import { mapActions } from "vuex";
import { mapGetters } from "vuex";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import { CommonEnums, UserRoleEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
export default {
  data() {
    return {
      UserRoleEnums,
      primaryColor: ColorVariables.mainTxtColor,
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
        province: "",
        district: "",
        dsDivision: "",
        additionalNotes: "",
        landmarks: [],
        towns: [],
        busStops: [],
        railwayStations: [],
        metroStations: [],
        waterSump: false,
        pressurePump: false,
        standByGenerator: null,
        localAuthorityArea: null,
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
        garbageCollection: null,
        petFriendly: null,
        towers: [
          {
            name: "",
            noOfFloors: 1,
            unitsPerFloor: 0,
            noOfElevators: 0,
            features: [],
            deedStatus: null,
          },
        ],
        commonFacilities: [
          // {
          //     name: "Swimming pool",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Gym",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Meeting room",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Coffee shop",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "ATM",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Kids play area",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Mini mall",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Vehicle washing bay",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "E-vehicle charging point",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Driver rest room",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Service lift",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
          //   {
          //     name: "Central gas",
          //     selected: true,
          //     checkBoxVisible: true,
          //   },
        ],
        additionalFeatures: [
          // {
          //   name: "Receation space",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Banquet room",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Club house",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Squash",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Tennis",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Badminton",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Pharmacy",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Supermarket",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Salon",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Laundry",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Jogging track",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
          // {
          //   name: "Shopping mall",
          //   selected: true,
          //   checkBoxVisible: true,
          // },
        ],
      },
      showLoactionsDialog: false,
      selectedLocationObj: {},
      viewDialog: false,
      addItemObj: {},
      requiredRule: [(v) => !!v || "*Required"],
      deedsList: [
        {
          name: "Deed Ready",
          selected: false,
          checkBoxVisible: true,
        },
        {
          name: "COC Available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CMAC Available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "CDD Available",
          selected: false,
          checkBoxVisible: false,
        },
        {
          name: "Under Sales Agreement",
          selected: false,
          checkBoxVisible: false,
        },
      ],
      locationPinValue: "",
      selectedTowerIdx: null,
      landmarksHeaders: [
        { title: "Landmarks", key: "name" },
        { title: "Distance", key: "distance" },
        { title: "", key: "actions", sortable: false },
      ],
      townsHeaders: [
        { title: "Towns", key: "name" },
        { title: "Distance", key: "distance" },
        { title: "", key: "actions", sortable: false },
      ],
      busStopsHeaders: [
        { title: "Bus Stops", key: "name" },
        { title: "Distance", key: "distance" },
        { title: "", key: "actions", sortable: false },
      ],
      railwayStationsHeaders: [
        { title: "Railway Stations", key: "name" },
        { title: "Distance", key: "distance" },
        { title: "", key: "actions", sortable: false },
      ],
      metroStationsHeaders: [
        { title: "Metro Stations", key: "name" },
        { title: "Distance", key: "distance" },
        { title: "", key: "actions", sortable: false },
      ],
      standByGeneratorList: [
        { name: "Full", value: "FULL" },
        { name: "Partial", value: "PARTIAL" },
      ],
      garbageCollectionList: [
        { name: "Shoot", value: "Shoot" },
        { name: "Door to Door Collection", value: "Door to door collection" },
        { name: "Ground Floor", value: "Ground floor" },
      ],
      petFriendlyList: [
        { name: "Yes", value: "Yes" },
        { name: "No", value: "No" },
      ],
      showFeatureExistsConfirmDialog: false,
      featureExistsData: {},
      ExistingFeature: "",
      includedTowerBasedFacilities: false,
      townsList: [],
    };
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    computedLocation() {
      if (
        this.requestObj.province &&
        this.requestObj.district &&
        this.requestObj.locationCity &&
        this.requestObj.dsDivision
      ) {
        return (
          this.requestObj.province +
          ", " +
          this.requestObj.district +
          " District, " +
          this.requestObj.locationCity +
          " City, " +
          this.requestObj.dsDivision +
          " District Secretory Division"
        );
      } else return "";
    },
    yearRule() {
      const currentYear = new Date().getFullYear();
      return (v) => {
        return v === 0 || (v >= 1800 && v <= currentYear)
          ? true
          : "Enter a valid year";
      };
    },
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
    this.getCommon("BOTH", CommonEnums.HOUSE_ADDRESS_TOWNS);
    if (this.id != "x") {
      this.getProjectDetails(this.id);
    } else {
      this.getCommon("ADD", CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES);
      this.getCommon(
        "ADD",
        CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES
      );
    }
  },
  watch: {
    type: function () {
      this.requestObj.type = this.type;
    },
    computedLocation(newVal) {
      this.locationPinValue = newVal; // Update the value reactively
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    addNewItem(
      type,
      isDistanceAvailable = false,
      isDescriptionAvailable = true
    ) {
      this.addItemObj.title = type;
      this.addItemObj.showDistance = isDistanceAvailable;
      this.addItemObj.showDescription = isDescriptionAvailable;
      this.viewDialog = true;
    },
    addNewTowerFacility(type, idx) {
      this.addItemObj.title = type;
      this.addItemObj.showDistance = false;
      this.selectedTowerIdx = idx;
      this.viewDialog = true;
    },
    removeTower(idx) {
      this.requestObj.towers.splice(idx, 1);
      this.setNoOfTowers();
    },
    pushAddItem(val, obj, dst) {
      switch (obj.title) {
        case "Tower Based Facility":
          if (
            this.requestObj.towers[this.selectedTowerIdx].features.some(
              (feature) =>
                feature.name.toLowerCase().replace(/\s+/g, "") ===
                val.trim().toLowerCase().replace(/\s+/g, "")
            )
          ) {
            // console.log("------FEATURE EXISTS------");

            this.Alert.error(
              "Alredy Existing in Tower Based Facilities !",
              true
            );
          } else {
            if (
              this.requestObj.commonFacilities.some(
                (feature) =>
                  feature.name.toLowerCase().replace(/\s+/g, "") ===
                  val.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              var existsInOther = true;
              this.ExistingFeature = "Common Facilities";
            } else if (
              this.requestObj.additionalFeatures.some(
                (feature) =>
                  feature.name.toLowerCase().replace(/\s+/g, "") ===
                  val.trim().toLowerCase().replace(/\s+/g, "")
              )
            ) {
              existsInOther = true;
              this.ExistingFeature = "Recreational Features";
            }
            if (existsInOther) {
              this.showFeatureExistsConfirmDialog = true;
              // this.Alert.error("Already Existing in another feature list!", true);
              this.featureExistsData.name = val;
              this.featureExistsData.type = "Tower Based Facility";
              this.setProcessing(false);
            } else {
              console.log(val, this.selectedTowerIdx);
              this.requestObj.towers[this.selectedTowerIdx].features.push({
                name: val,
                selected: true,
                checkBoxVisible: true,
              });
              this.includedTowerBasedFacilities = true;
            }
          }
          break;
        case "Common Facility":
          this.createCommonValidate(
            val,
            CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES
          );

          break;
        case "Recreational Facility":
          this.createCommonValidate(
            val,
            CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES
          );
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
        case "Towns":
          this.createCommonValidate(val, CommonEnums.HOUSE_ADDRESS_TOWNS);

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
    confirmFeatureExistsConfirmDialog() {
      this.setProcessing(true);

      setTimeout(() => {
        this.showFeatureExistsConfirmDialog = false;
        if (this.featureExistsData.type == "Tower Based Facility") {
          console.log(this.featureExistsData.name, this.selectedTowerIdx);
          this.requestObj.towers[this.selectedTowerIdx].features.push({
            name: this.featureExistsData.name,
            selected: true,
            checkBoxVisible: true,
          });
          this.includedTowerBasedFacilities = true;
        } else {
          this.createCommon(
            this.featureExistsData.name,
            this.featureExistsData.type
          );
        }

        this.setProcessing(false);
        this.featureExistsData = {};
      }, 500);
    },
    closeFeatureExistsConfirmDialog() {
      this.showFeatureExistsConfirmDialog = false;
    },
    changeNoOfTowers() {
      this.requestObj.towers.push({
        name: "",
        noOfFloors: 1,
        unitsPerFloor: 0,
        noOfElevators: 0,
        features: [],
        deedStatus: null,
        yearOfConstruction: 0,
      });
    },
    setNoOfTowers() {
      this.noOfTowers = this.requestObj.towers.length;
    },
    setType() {
      this.requestObj.type = this.type;
    },

    save() {
      this.$refs.formApartmentProject.validate();
      this.scrollIntoErrorField();
      if (
        this.requestObj.name &&
        this.requestObj.locationCity &&
        this.requestObj.towers.length > 0 &&
        this.validateTowers() && 
        this.requestObj.addressTown
      ) {
        this.setProcessing(true);
        var towers = [];
        var reqObj = {};
        reqObj = JSON.parse(JSON.stringify(this.requestObj));
        if (this.requestObj.towers.length > 0) {
          towers = JSON.parse(JSON.stringify(this.requestObj.towers));
          for (let index = 0; index < towers.length; index++) {
            const element = towers[index];
            element.features.sort((a, b) => a.name.localeCompare(b.name));
          }
        }
        reqObj.towers = towers;
        const options = {
          data: reqObj,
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
      this.setProcessing(true);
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
          this.getCommon(
            "EDIT",
            CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES
          );
          this.getCommon(
            "EDIT",
            CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES
          );
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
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
          if (type == CommonEnums.HOUSE_ADDRESS_TOWNS) {
            if (mode == "BOTH") {
              this.townsList = data;
            }
          }
          if (type == CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES) {
            for (let index = 0; index < data.length; index++) {
              const element = data[index];
              if (
                !this.requestObj.commonFacilities.find((e) => e.name == element)
              ) {
                this.requestObj.commonFacilities.push({
                  name: element,
                  selected: false,
                  // mode == "ADD" ? true : mode == "EDIT" ? false : true,
                  checkBoxVisible: true,
                });
              }
            }
            if (mode != "BOTH") {
              this.requestObj.commonFacilities.sort((a, b) =>
                a.name.localeCompare(b.name)
              );
            }
          }
          if (type == CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES) {
            for (let index = 0; index < data.length; index++) {
              const element = data[index];
              if (
                !this.requestObj.additionalFeatures.find(
                  (e) => e.name == element
                )
              ) {
                this.requestObj.additionalFeatures.push({
                  name: element,
                  selected: false,
                  // mode == "ADD" ? true : mode == "EDIT" ? false : true,
                  checkBoxVisible: true,
                });
              }
            }
            if (mode != "BOTH") {
              this.requestObj.additionalFeatures.sort((a, b) =>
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
    getFeatureKey(type) {
      var returnVal = "";
      switch (type) {
        case CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES:
          returnVal = "Common Facilities";
          break;
        case CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES:
          returnVal = "Recreational Facilities";
          break;

        default:
          break;
      }
      return returnVal;
    },
    getReadableFeatureKey(type) {
      var returnVal = "";
      switch (type) {
        case CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES:
          returnVal = "Common Facilities";
          break;
        case CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES:
          returnVal = "Recreational Facilities";
          break;

        default:
          break;
      }
      return returnVal;
    },
    createCommonValidate(name, type) {
      this.setProcessing(true);
      const normalizedFeature = name.trim().toLowerCase().replace(/\s+/g, "");
      var exists = false;
      var existsInOther = false;

      if (type == CommonEnums.HOUSE_ADDRESS_TOWNS) {
        exists = this.townsList.some(
          (feature) =>
            feature.toLowerCase().replace(/\s+/g, "") === normalizedFeature
        );
      } else if (type == CommonEnums.APARTMENT_PROJECT_COMMON_FACILITIES) {
        exists = this.requestObj.commonFacilities.some(
          (feature) =>
            feature.name.toLowerCase().replace(/\s+/g, "") === normalizedFeature
        );
      } else if (
        type == CommonEnums.APARTMENT_PROJECT_RECREATIONAL_FACILITIES
      ) {
        exists = this.requestObj.additionalFeatures.some(
          (feature) =>
            feature.name.toLowerCase().replace(/\s+/g, "") === normalizedFeature
        );
      } else {
        var hType = this.getFeatureKey(type);
        exists = this.requestObj[hType].some(
          (feature) =>
            feature.name.toLowerCase().replace(/\s+/g, "") === normalizedFeature
        );
      }

      if (exists) {
        // console.log("------FEATURE EXISTS------");
        if (type == CommonEnums.HOUSE_ADDRESS_TOWNS) {
          this.Alert.error("Already Existing in Towns !", true);
        } else {
          this.Alert.error(
            "Alredy Existing in " + this.getReadableFeatureKey(type) + " !",
            true
          );
        }

        this.setProcessing(false);
      } else {
        // (this.requestObj.towers[this.selectedTowerIdx].features.length != 0) && (this.requestObj.towers[this.selectedTowerIdx].features.some(
        //   (feature) =>
        //     feature.name.toLowerCase().replace(/\s+/g, "") ===
        //     normalizedFeature
        // ));
        if (
          this.requestObj.commonFacilities.some(
            (feature) =>
              feature.name.toLowerCase().replace(/\s+/g, "") ===
              normalizedFeature
          )
        ) {
          existsInOther = true;
          this.ExistingFeature = "Common Facilities";
        } else if (
          this.requestObj.additionalFeatures.some(
            (feature) =>
              feature.name.toLowerCase().replace(/\s+/g, "") ===
              normalizedFeature
          )
        ) {
          existsInOther = true;
          this.ExistingFeature = "Recreational Features";
        } else if (
          this.includedTowerBasedFacilities == true &&
          this.requestObj.towers[this.selectedTowerIdx].features.some(
            (feature) =>
              feature.name.toLowerCase().replace(/\s+/g, "") ===
              normalizedFeature
          )
        ) {
          existsInOther = true;
          this.ExistingFeature = "Tower Based Facilities";
        }

        if (existsInOther) {
          this.showFeatureExistsConfirmDialog = true;
          // this.Alert.error("Already Existing in another feature list!", true);
          this.featureExistsData.name = name;
          this.featureExistsData.type = type;
          this.setProcessing(false);
        } else {
          this.createCommon(name, type);
        }
      }
    },
    createCommon(name, type) {
      const options = {
        data: {
          type: type,
          name: name,
        },
      };
      Service.createCommon(
        options,
        (res) => {
          // console.log(res.data);
          if (res) {
            this.getCommon("BOTH", type);
          }
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },
    scrollIntoErrorField() {
      setTimeout(() => {
        const errorField = document.querySelector(
          ".custom-error-field .v-field--error:not(.v-field--disabled) .v-field__outline"
        );
        if (errorField) {
          // Scroll the element into view smoothly and align it to the center
          errorField.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    },
    update() {
      this.$refs.formApartmentProject.validate();
      this.scrollIntoErrorField();
      if (
        this.requestObj.name &&
        this.requestObj.locationCity &&
        this.requestObj.towers.length > 0 &&
        this.validateTowers() && 
        this.requestObj.addressTown
      ) {
        this.setProcessing(true);
        var towers = [];
        var reqObj = {};
        reqObj = JSON.parse(JSON.stringify(this.requestObj));
        if (this.requestObj.towers.length > 0) {
          towers = JSON.parse(JSON.stringify(this.requestObj.towers));
          for (let index = 0; index < towers.length; index++) {
            const element = towers[index];
            element.features.sort((a, b) => a.name.localeCompare(b.name));
          }
        }
        reqObj.towers = towers;
        const options = {
          data: reqObj,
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
        obj.province = this.requestObj.province;
        obj.district = this.requestObj.district;
        obj.dsDivision = this.requestObj.dsDivision;
        obj.sortIndex = 0;
        this.openAddLocationsDialog("VIEW", obj);
      } else {
        this.openAddLocationsDialog("ADD");
      }
    },
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        this.requestObj.locationCity = item.locations[0].cities[0];
        this.requestObj.district = item.locations[0].district;
        this.requestObj.province = item.locations[0].province;
        this.requestObj.dsDivision = item.locations[0].dsDivision;
        this.requestObj.locationLatitude = item.locations[0].lat;
        this.requestObj.locationLongitude = item.locations[0].lng;
        this.requestObj.localAuthorityArea = item.locations[0].localAuthority;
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
    validateTowers() {
      if (this.requestObj.towers.length === 0) {
        return true; // No towers to validate
      }

      const currentYear = new Date().getFullYear();

      for (const tower of this.requestObj.towers) {
        const year = tower.yearOfConstruction;

        const isYearValid = year === 0 || (year >= 1800 && year <= currentYear);

        if (
          !(tower.noOfFloors > 0) ||
          !tower.name ||
          !tower.deedStatus ||
          !isYearValid
        ) {
          return false;
        }
      }

      return true;
    },
    isYearValid(e) {
      const char = String.fromCharCode(e.keyCode);

      // Block non-digit keys
      if (!/^\d$/.test(char)) {
        e.preventDefault();
        return;
      }

      // Prevent entering more than 4 digits
      const input = e.target;
      if (
        input.value.length >= 4 &&
        input.selectionStart === input.selectionEnd
      ) {
        e.preventDefault();
      }
    },
    deleteItem(item, arrayName) {
      const index = this.requestObj[arrayName].findIndex((obj) => obj === item);
      if (index !== -1) {
        this.requestObj[arrayName].splice(index, 1);
      }
    },
    isFloatNumberDistance(e) {
      let char = String.fromCharCode(e.keyCode);
      let inputValue = e.target.value;
      if (/^[0-9]$/.test(char)) {
        // if (inputValue.length === 0 && char === "0") {
        //   e.preventDefault();
        // }
        return true;
      }
      if (char === "." && inputValue.length > 0 && !inputValue.includes(".")) {
        return true;
      }
      e.preventDefault();
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
  },
};
</script>

<style scoped>
.active-button {
  background-color: white !important;
  color: #0b2f74 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}

.warning-button {
  background-color: white !important;
  color: #aa0011 !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>

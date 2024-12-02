<template>
  <v-dialog v-model="dialog" max-width="1870" height="80%" persistent>
    <v-card class="pa-2" style="flex: 1">
      <v-row
        class="rowContainerWrapper"
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex: 0;
          font-weight: bold;
        "
      >
        <div>PropertyList</div>
        <v-icon @click="closePopup"> mdi-close </v-icon>
      </v-row>
      <v-row class="rowContainerWrapper pt-2">
        <v-col cols="4" class="rowContainerWrapper">
          <v-row class="rowContainerWrapper" align="center">
            <v-col cols="5" class="pb-0 pt-0">
              <div style="font-size: 16px; display: flex">Name</div>
            </v-col>
            <v-col cols="7" class="pb-0 pt-0">
              <div style="font-size: 16px; display: flex">Name</div>
            </v-col>
            <v-col cols="12" class="pb-0">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  display: flex;
                  gap: 5px;
                "
              >
                Property Class
                <div style="color: red">*</div>
              </div>
            </v-col>
            <v-col cols="12" class="pb-0">
              <v-radio-group inline hide-details>
                <div
                  style="
                    display: flex;
                    gap: 5px;
                    flex-wrap: wrap;
                    align-items: center;
                    font-size: 15px;
                  "
                  v-for="(item, idx) in propertyClasses"
                  :key="idx"
                >
                  <v-radio
                    :color="primaryBtnColor"
                    :value="item.value"
                    hide-details
                  ></v-radio>
                  {{ item.name }}
                </div>
              </v-radio-group>
            </v-col>
            <v-col cols="12" class="pb-0">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  display: flex;
                  gap: 5px;
                "
              >
                Transaction Type
                <div style="color: red">*</div>
              </div>
            </v-col>
            <v-col cols="12" class="pb-1">
              <v-radio-group inline hide-details>
                <div
                  style="
                    display: flex;
                    gap: 5px;
                    flex-wrap: wrap;
                    align-items: center;
                  "
                  v-for="(item, idx) in transactionTypes"
                  :key="idx"
                >
                  <v-radio
                    :color="primaryBtnColor"
                    :value="item.value"
                    hide-details
                  ></v-radio>
                  {{ item.name }}
                </div>
              </v-radio-group>
            </v-col>
            <v-col cols="12" class="pb-0">
              <div style="display: flex; gap: 3%; align-items: center">
                <div
                  style="
                    font-size: 16px;
                    font-weight: bold;
                    padding-bottom: 5px;
                    display: flex;
                    gap: 5px;
                  "
                >
                  Preferred Project
                  <div style="color: red">*</div>
                </div>
                <div style="flex: 1 0 auto">
                  <v-autocomplete
                    v-model="preferredApartment"
                    min-width="200px"
                    placeholder="Select from the list"
                    :items="apartmentList"
                    hide-details
                    density="compact"
                    variant="outlined"
                    bg-color="white"
                  ></v-autocomplete>
                </div>
              </div>
            </v-col>
            <v-col cols="12" class="pb-2">
              <div
                style="
                  display: flex;
                  gap: 5px;
                  flex-wrap: wrap;
                  align-items: center;
                "
              >
                <v-checkbox
                  v-model="furnishingType"
                  :color="primaryBtnColor"
                  hide-details
                  density="compact"
                ></v-checkbox>
                Look for other projects as well
              </div>
            </v-col>
            <v-col cols="12" class="pb-3 pt-5">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  padding-bottom: 5px;
                  display: flex;
                  gap: 5px;
                "
              >
                Acceptable Locations
                <div style="color: red">*</div>
                <div style="color: #366bfd; text-decoration: underline">
                  Set Pins
                </div>
                <div style="color: #366bfd; text-decoration: underline">
                  Show Pins
                </div>
              </div>
              <v-card
                class="pa-3 mb-3"
                variant="outlined"
                color="#cbcbcb"
                rounded="lg"
                v-if="allocatedAreasArray.length > 0"
              >
                <v-data-table
                  density="compact"
                  :headers="headers"
                  :items="allocatedAreasArray"
                  :fixed-header="true"
                  class="custom-table"
                  hide-default-footer
                >
                  <template v-slot:[`item.cities`]="props">
                    {{ props.item.cities.join(",") }}
                  </template>
                  <template v-slot:[`item.action`]="props">
                    <div
                      v-if="props"
                      style="
                        display: flex;
                        align-items: center;
                        gap: 5%;
                        flex-wrap: wrap;
                      "
                    >
                      <v-btn
                        @click.stop="openAddLocationsDialog('VIEW', props.item)"
                        density="compact"
                        variant="outlined"
                        :color="btnColor"
                        >View</v-btn
                      >
                      <v-btn
                        @click.stop="removeSelectedArea(props.item)"
                        density="compact"
                        variant="outlined"
                        :color="btnColor"
                        >Remove</v-btn
                      >
                    </div>
                  </template>
                </v-data-table>
              </v-card>

              <div style="display: flex; gap: 1%; align-items: center">
                <div v-if="allocatedAreasArray.length > 0">Add More</div>
                <v-btn
                  variant="outlined"
                  style="font-weight: bold"
                  class="main-btn-color-class px-5"
                  @click="openAddLocationsDialog('ADD')"
                  ><v-icon class="mr-3">mdi-plus-box</v-icon>
                  Locations
                </v-btn>
              </div>
            </v-col>
            <v-col cols="6" class="pb-0 pt-4">
              <!-- <div style="display: flex; gap: 3%; align-items: center"> -->
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  padding-bottom: 5px;
                  display: flex;
                  gap: 5px;
                "
              >
                No of Rooms
                <div style="color: red">*</div>
              </div>
              <div style="flex: 1 0 auto">
                <v-text-field
                  v-model="noOfRooms"
                  type="number"
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder="Number"
                  bg-color="white"
                  hide-details
                ></v-text-field>
              </div>
              <!-- </div> -->
            </v-col>
            <v-col cols="6" class="pb-0 pt-4">
              <!-- <div style="display: flex; gap: 3%; align-items: center"> -->
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  padding-bottom: 5px;
                  display: flex;
                  gap: 5px;
                "
              >
                No of Parkings
                <div style="color: red">*</div>
              </div>
              <div style="flex: 1 0 auto">
                <v-text-field
                  v-model="noOfParking"
                  type="text"
                  variant="outlined"
                  density="compact"
                  persistent-counter
                  placeholder="Number"
                  bg-color="white"
                  hide-details
                ></v-text-field>
              </div>
              <!-- </div> -->
            </v-col>
            <v-col cols="12" class="pb-2 pt-6">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  display: flex;
                  gap: 5px;
                "
              >
                Square Feet Area
                <div style="color: red">*</div>
              </div>
            </v-col>
            <v-col cols="4" class="pb-2 pt-6">
              <v-range-slider
                v-model="sqftArea"
                step="10"
                :color="primaryBtnColor"
                thumb-label="always"
                hide-details
              ></v-range-slider>
            </v-col>
            <v-col cols="8">
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr;
                  column-gap: 5%;
                "
              >
                <div>
                  <div
                    style="
                      font-size: 16px;
                      padding-bottom: 5px;
                      display: flex;
                      gap: 5px;
                    "
                  >
                    Minimum
                    <div style="color: red">*</div>
                  </div>
                  <div style="flex: 1 0 auto">
                    <v-text-field
                      v-model="noOfParking"
                      type="text"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder="Number"
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div>
                  <div
                    style="
                      font-size: 16px;
                      padding-bottom: 5px;
                      display: flex;
                      gap: 5px;
                    "
                  >
                    Maximum
                    <div style="color: red">*</div>
                  </div>
                  <div style="flex: 1 0 auto">
                    <v-text-field
                      v-model="noOfParking"
                      type="text"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder="Number"
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
              </div>
            </v-col>
            <v-col cols="12" class="pb-0">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  display: flex;
                  gap: 5px;
                "
              >
                Furnishing
                <div style="color: red">*</div>
              </div>
              <div
                style="
                  display: flex;
                  gap: 5px;
                  flex-wrap: wrap;
                  font-size: 15px;
                "
              >
                <div
                  v-for="(item, idx) in furnishingTypes"
                  :key="idx"
                  style="
                    display: flex;
                    gap: 10px;
                    align-items: center;
                    width: fit-content;
                  "
                >
                  <v-checkbox
                    :color="primaryBtnColor"
                    v-model="furnishingType"
                    :value="item.value"
                    hide-details
                  ></v-checkbox>
                  <div style="width: 100%">
                    {{ item.name }}
                  </div>
                </div>
              </div>
            </v-col>

            <v-col cols="12" class="pb-2 pt-6">
              <div
                style="
                  font-size: 16px;
                  font-weight: bold;
                  display: flex;
                  gap: 5px;
                "
              >
                Budget
                <div style="color: red">*</div>
              </div>
            </v-col>
            <v-col cols="4" class="pb-2 pt-6">
              <v-range-slider
                v-model="sqftArea"
                step="10"
                thumb-label="always"
                :color="primaryBtnColor"
                hide-details
              ></v-range-slider>
            </v-col>
            <v-col cols="8">
              <div
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr;
                  column-gap: 5%;
                "
              >
                <div>
                  <div
                    style="
                      font-size: 16px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                      gap: 5px;
                    "
                  >
                    Minimum
                    <div style="color: red">*</div>
                  </div>
                  <div style="flex: 1 0 auto">
                    <v-text-field
                      v-model="noOfParking"
                      type="text"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder="Number"
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div>
                  <div
                    style="
                      font-size: 16px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                      gap: 5px;
                    "
                  >
                    Maximum
                    <div style="color: red">*</div>
                  </div>
                  <div style="flex: 1 0 auto">
                    <v-text-field
                      v-model="noOfParking"
                      type="text"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder="Number"
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="8" class="rowContainerWrapper">
          <div
            style="
              display: flex;
              flex-direction: column;
              flex: 1 0 auto;
              width: 100%;
            "
          >
            <v-card
              variant="outlined"
              color="#cbcbcb"
              rounded="lg"
              style="
                background-color: white;
                display: flex;
                flex-direction: column;
                flex: 1 0 auto;
              "
            >
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  color: #001d5a;
                "
              >
                <v-data-table
                  v-model="selected"
                  v-model:expanded="expanded"
                  :headers="headers"
                  :loading="loading"
                  :items="items"
                  :fixed-header="true"
                  item-value="id"
                  return-object
                  :items-per-page="itemsPerPage"
                  @click:row="editUser"
                  class="custom-table py-1"
                  hide-default-footer
                  hide-default-header
                  show-expand
                  show-select
                >
                  <template v-slot:[`item.image`]="{ item }">
                    <!-- <img :src="item.image" style="width: 50px; height: 50px" /> -->

                    <v-img
                      class="my-3 mx-0"
                      style="border-radius: 15px"
                      :src="item.images[0].src"
                      lazy-src="../assets/placeholder.png"
                      max-height="100"
                      max-width="200"
                      min-height="48"
                      min-width="48"
                      cover
                      @load="test"
                      @error="test1"
                    >
                      <template v-slot:placeholder>
                        <v-row
                          class="fill-height ma-0"
                          align="center"
                          justify="center"
                        >
                          <v-progress-circular
                            v-if="!isLoaded"
                            size="20"
                            width="2"
                            indeterminate
                            color="blue-grey darken-1"
                          ></v-progress-circular>
                        </v-row>
                      </template>

                      <v-icon
                        v-if="item.imageError"
                        color="error"
                        depressed
                        style="
                          position: absolute;
                          right: 0;
                          bottom: 0;
                          background-color: #ffffff;
                          border-radius: 50%;
                        "
                        >mdi-alert-circle</v-icon
                      >
                    </v-img>
                  </template>
                  <template v-slot:[`item.propertyItemCol`]="{ item }">
                    <h2 class="mb-0">
                      {{ "City - " + item.propertyItemCol.city }}
                    </h2>
                    <h4 class="mb-0">
                      {{ "Project - " + item.propertyItemCol.project }}
                    </h4>
                    <h4 class="mb-0">{{ item.propertyItemCol.revenue }}</h4>
                  </template>
                  <template v-slot:[`item.otherDetails`]="{ item }">
                    <h3 class="mb-0">
                      {{
                        item.otherDetails.username +
                        " - " +
                        item.otherDetails.phoneNo
                      }}
                    </h3>
                  </template>
                  <template v-slot:[`item.action`]="{ item }"
                    ><v-btn v-if="item" variant="outlined" hide-details>
                      Request Permission
                    </v-btn>
                  </template>
                  <!-- <template v-slot:[`item.data-table-expand`]="{ item }">
                  <v-btn
                    v-if="item"
                    elevation="2"
                    style="cursor: pointer; padding: 5px"
                  >
                    <v-icon variant="outlined" hide-details>
                      mdi-arrow-down
                    </v-icon>
                  </v-btn>
                </template> -->
                  <template v-slot:expanded-row="{ columns, item }">
                    <tr v-if="item">
                      <td
                        :colspan="columns.length"
                        style="padding-left: 3%; padding-right: 3%"
                      >
                        <propertyListComponent :item="item" />
                        <!-- <v-row
                        class="rowContainerWrapper py-2"                       
                      >
                        <v-col>
                          <v-carousel
                            v-model="selectedImage"
                            show-arrows="hover"
                            hide-delimiters
                          >
                            <v-carousel-item
                              v-for="(image, img) in item.images"
                              :key="img"
                              :src="image.src"
                              cover
                              ></v-carousel-item
                            >
                          </v-carousel>
                          <div style="display: flex; flex: 0; max-width: 600px">
                            <v-slide-group
                              v-model="selectedImage"
                              selected-class="selectedSlideClass"
                              mandatory
                              show-arrows
                            >
                              <v-slide-group-item
                                v-for="(image, img) in item.images"
                                :key="img"
                                v-slot="{ selectedClass }"
                              >
                                <v-img
                                  :class="['ma-4', selectedClass]"
                                  :src="image.src"
                                  max-height="200"
                                  width="100"
                                  @click="selectImage(img)"
                                >
                                </v-img>
                              </v-slide-group-item>
                            </v-slide-group>
                          </div>
                        </v-col>
                        <v-col
                          style="
                            border-right: 1px solid black;
                            display: flex;
                            flex-direction: column;
                            gap: 8px;
                          "
                        >
                          <div>
                            <div class="pb-2">Unit number</div>
                            <v-text-field
                              placeholder="Unit number"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div>
                            <div class="pb-2">Tower number</div>
                            <v-text-field
                              placeholder="Tower number"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div>
                            <div class="pb-2">Floor number</div>
                            <v-text-field
                              placeholder="Floor number"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div>
                            <div class="pb-2">Inspection person name</div>
                            <v-text-field
                              placeholder="Inspection person name"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div>
                            <div class="pb-2">Inspection person contact</div>
                            <v-text-field
                              placeholder="Inspection person contact"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div>
                            <div class="pb-2">No.of units on the floor</div>
                            <v-text-field
                              placeholder="No.of units on the floor"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div>
                            <div>Furnished</div>
                            <v-row class="rowContainerWrapper">
                              <v-col cols="6" class="pa-0">
                                <v-checkbox
                                  density="compact"
                                  hide-details
                                  label="Furnished"
                                ></v-checkbox>
                              </v-col>
                              <v-col cols="6" class="pa-0">
                                <v-checkbox
                                  density="compact"
                                  hide-details
                                  label="Semi furnished"
                                ></v-checkbox>
                              </v-col>
                            </v-row>
                          </div>
                          <div>
                            <div class="pb-2">No.of units</div>
                            <v-text-field
                              placeholder="No.of units"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                        </v-col>
                        <v-col
                          style="
                            display: flex;
                            flex-direction: column;
                            gap: 8px;
                          "
                        >
                          <v-row class="rowContainerWrapper">
                            <v-col class="py-0 pl-0">
                              <div class="pb-2">Attached bathrooms</div>
                              <v-text-field
                                placeholder="Unit number"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </v-col>
                            <v-col class="py-0 pr-0">
                              <div class="pb-2">Common bathrooms</div>
                              <v-text-field
                                placeholder="Unit number"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </v-col>
                          </v-row>
                          <v-row class="rowContainerWrapper">
                            <v-col class="py-0 pl-0">
                              <div class="pb-2">Square feet area</div>
                              <v-text-field
                                placeholder="Square feet area"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </v-col>
                            <v-col class="py-0 pr-0">
                              <div class="pb-2">Balconies</div>
                              <v-text-field
                                placeholder="Balconies"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </v-col>
                          </v-row>
                          <div>
                            <div
                              style="
                                display: flex;
                                justify-content: space-between;
                                align-items: center;
                              "
                            >
                              Parking
                              <div>
                                <v-checkbox
                                  density="compact"
                                  hide-details
                                  label="Uncovered"
                                ></v-checkbox>
                              </div>
                            </div>
                            <div
                              style="
                                display: flex;
                                justify-content: space-between;
                                align-items: center;
                              "
                            >
                              <v-text-field
                                placeholder="Parking"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                              <v-icon color="primary" style="cursor: pointer"
                                >mdi-plus</v-icon
                              >
                            </div>
                          </div>

                          <div
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                          >
                            Layout of unit
                            <v-icon color="primary" style="cursor: pointer"
                              >mdi-upload</v-icon
                            >
                          </div>
                          <div>
                            <div class="pb-2">No.of A/C</div>
                            <v-text-field
                              placeholder="No.of A/C"
                              density="compact"
                              variant="outlined"
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>

                          <div
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                          >
                            Foreigners only
                            <v-checkbox
                              density="compact"
                              hide-details
                            ></v-checkbox>
                          </div>
                          <v-row
                            class="rowContainerWrapper"
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                          >
                            <v-col class="py-0 pl-0">Minimum term</v-col>
                            <v-col class="py-0 pr-0">
                              <v-text-field
                                placeholder="Minimum term"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field
                            ></v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                          >
                            <v-col class="py-0 pl-0">Rent in advance</v-col>
                            <v-col class="py-0 pr-0"
                              ><div style="display: flex; align-items: center">
                                <v-text-field
                                  class="pr-2"
                                  placeholder="Rent in advance"
                                  density="compact"
                                  variant="outlined"
                                  bg-color="white"
                                  hide-details
                                ></v-text-field>
                                Months
                              </div></v-col
                            >
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                          >
                            <v-col class="py-0 pl-0">Security Deposit</v-col>
                            <v-col class="py-0 pr-0"
                              ><v-text-field
                                placeholder="Security Deposit"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </v-col>
                          </v-row>
                          <v-row
                            class="rowContainerWrapper"
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                          >
                            <v-col class="py-0 pl-0">Rent</v-col>
                            <v-col class="py-0 pr-0"
                              ><v-text-field
                                placeholder="Rent"
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                                hide-details
                              ></v-text-field>
                            </v-col>
                          </v-row>
                          <div
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                          >
                            Attach photos
                            <v-icon color="primary" style="cursor: pointer"
                              >mdi-upload</v-icon
                            >
                          </div>
                        </v-col>
                      </v-row> -->
                      </td>
                    </tr>
                  </template>
                  <!-- <template v-slot:[`item.check`]="{ item }"
                  ><v-checkbox-btn
                    v-if="item"
                    v-model="selectedItems"
                    :value="item"
                    density="compact"
                    hide-details
                  >
                  </v-checkbox-btn>
                </template> -->
                </v-data-table>
                <!-- Advanced Features Section -->
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                  "
                >
                  <div>
                    <v-btn
                      density="compact"
                      style="min-width: 0; padding: 0; margin: 5px"
                    >
                      <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
                    </v-btn>

                    <v-btn
                      density="compact"
                      style="min-width: 0; padding: 0; margin: 5px"
                      @click="reloadList"
                    >
                      <v-icon style="min-width: 0; padding: 0"
                        >mdi-refresh</v-icon
                      >
                    </v-btn>
                  </div>

                  <div>
                    <div class="pagination">
                      <v-btn
                        variant="text"
                        @click="firstPage"
                        :disabled="currentPage === 1"
                      >
                        <v-icon>mdi-page-first</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="prevPage"
                        :disabled="currentPage === 1"
                      >
                        <v-icon>mdi-chevron-left</v-icon>
                      </v-btn>
                      <span> {{ currentPage }} of {{ totalPages }}</span>
                      <v-btn
                        variant="text"
                        @click="nextPage"
                        :disabled="currentPage === totalPages"
                      >
                        <v-icon>mdi-chevron-right</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="lastPage"
                        :disabled="currentPage === totalPages"
                      >
                        <v-icon>mdi-page-last</v-icon>
                      </v-btn>
                    </div>
                  </div>
                </div>
              </div>
            </v-card>
            <v-row
              class="rowContainerWrapper"
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex: 0;
              "
            >
              <div style="display: flex; flex-direction: column">
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex: 0;
                  "
                >
                  <div class="pr-2">Total items:</div>
                  <div>12</div>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex: 0;
                  "
                >
                  <div class="pr-2">Selected items:</div>
                  <div>3</div>
                </div>
                <div
                  style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex: 0;
                  "
                >
                  <div class="pr-2">Already shared:</div>
                  <div>0</div>
                </div>
              </div>
              <div style="display: flex; align-items: center">
                <div class="pr-2">link is shown here</div>
                <v-btn hide-details>Share</v-btn>
              </div>
            </v-row>
            
          </div>
        </v-col>
      </v-row>
      <v-row
        class="rowContainerWrapper py-2"
        style="flex: 0;"
        justify="center"
        align="center"
      >
        <v-col cols="4" justify="center" align="center">
          <v-btn> Search </v-btn>
        </v-col>
        <v-col cols="8" justify="center" align="center">
          <v-btn> Save Req 1 </v-btn>
        </v-col>
      </v-row>
    </v-card>
  </v-dialog>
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
</template>

<script>
import propertyListComponent from "./propertyListComponent.vue";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";

export default {
  data() {
    return {
      primaryBtnColor: ColorVariables.mainTxtColor,
      dialog: false,
      selected: [],
      expanded: [],
      headers: [
        {
          title: "Image",
          key: "image",
          //   minWidth: "200px",
        },
        {
          title: "Property Item",
          key: "propertyItemCol",
          minWidth: "200px",
        },
        {
          title: "Other Details",
          key: "otherDetails",
          minWidth: "200px",
        },
        {
          title: "",
          key: "data-table-expand",
          // minWidth: "200px",
        },
        {
          title: "Action",
          key: "action",
          minWidth: "200px",
        },
      ],
      loading: false,
      items: [
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 03",
            project: "Alfred Garden",
            revenue: "100K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 04",
            project: "Shangrila",
            revenue: "300K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 07",
            project: "Altair",
            revenue: "200K/month",
          },
          otherDetails: {
            username: "Atif",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 03",
            project: "Alfred Garden",
            revenue: "100K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 04",
            project: "Shangrila",
            revenue: "300K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 07",
            project: "Altair",
            revenue: "200K/month",
          },
          otherDetails: {
            username: "Atif",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 03",
            project: "Alfred Garden",
            revenue: "100K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 04",
            project: "Shangrila",
            revenue: "300K/month",
          },
          otherDetails: {
            username: "John Doe",
            phoneNo: "0773256787",
          },
        },
        {
          images: [
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
            {
              src: "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
            },
          ],
          propertyItemCol: {
            city: "Colombo 07",
            project: "Altair",
            revenue: "200K/month",
          },
          otherDetails: {
            username: "Atif",
            phoneNo: "0773256787",
          },
        },
      ],
      itemsPerPage: 25,
      currentPage: 1,
      totalCount: 0,
      selectedItems: [],
      selectedImage: 0,
      requirement: "Rent",
      preferredApartment: "A",
      apartmentList: ["A", "B"],
      noOfRooms: 0,
      rent: 0,
      sqftArea: [0, 0],
      noOfParking: 0,
      furnishingType: [],
      buyerRequirementsConfirmed: false,
      propertyClasses: [
        {
          name: "Land",
          value: "LAND",
        },
        {
          name: "Commercial Property",
          value: "COMMERCIAL_PROPERTY",
        },
        {
          name: "House",
          value: "HOUSE",
        },
        {
          name: "Apartment",
          value: "APARTMENT",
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
      showLoactionsDialog: false,
    };
  },
  components: {
    propertyListComponent,
    SetAcceptableLocation,
  },

  props: {
    showPropertyListDialog: Boolean,
  },

  watch: {
    showPropertyListDialog: function (val) {
      if (val) {
        this.dialog = true;
      }
    },
  },

  methods: {
    closePopup() {
      this.dialog = false;
      this.$emit("close-dialog-property-list", this.dialog);
    },
    selectImage(key) {
      this.selectedImage = key;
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
  },
};
</script>

<style scoped></style>

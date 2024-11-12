<template>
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
        <v-spacer></v-spacer>
        <v-icon @click="closeDrawer"> mdi-close </v-icon>
      </v-row>
  <v-card class="pa-2" style="flex: 1" flat color="transparent">
    <div class="d-flex align-center justify-space-between">
      <div>
        <span class="font-weight-black"> City/State </span>
        <span> Kandy </span>
      </div>
      <div>
        <span class="font-weight-black"> Location/map </span>
        <span> Link </span>
      </div>
      <div>
        <span class="font-weight-black"> State </span>
        <span> Register </span>
      </div>
    </div>

    <div class="d-flex align-center justify-center mt-3">
      <div>
        <v-tabs
          style="
            background-color: rgba(228, 238, 255, 1);
            border: solid 1px rgba(170, 191, 255, 1);
            border-radius: 10px;
          "
          v-model="activeTab"
          :items="tabs"
          selectedClass="selectedTab"
        >
          <template v-slot:tab="{ item }">
            <v-tab
              :value="item.value"
              @click="changeTab(item.value)"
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
      </div>
    </div>

    <div style="border: gainsboro solid 1px" class="mt-3 pa-3">
      <div class="d-flex align-center justify-space-between">
        <span class="font-weight-black"> Property Type </span>
        <span> House </span>
        <span class="font-weight-black"> Transaction Type </span>
        <span> Rent </span>
        <span class="font-weight-black"> Price </span>
        <span> 100k/month </span>
        <span class="font-weight-black"> Primary Agent </span>
        <span> Yes </span>
        <span></span><span></span><span></span>
      </div>

      <div v-if="activeTab === tabType.PROPERTY_DOCS">
        <div class="mt-5 font-weight-black">Property Documents</div>

        <div>
          <v-data-table
            style="flex: 1 0 auto; overflow-y: auto"
            :headers="propertyDocsTableHeaders"
            :loading="loading"
            :items="items"
            :fixed-header="true"
            item-value="adGroupID"
            :items-per-page="itemsPerPage"
            class="elevation-1 custom-table"
            @click:row="selectedRow"
            hide-default-footer
          >
            <template v-slot:[`item.docLink`]="props">
              <div v-for="(item, index) in props.item.docLink" :key="index">
                <a :href="props.item.docLink">{{ item }}</a>
              </div>
            </template>
            <template v-slot:[`item.upload`]="props">
              <v-btn @click="uploadDocument(props)">Upload</v-btn>
            </template>
            <template v-slot:[`item.accepted`]="props">
              <v-checkbox
                :hide-details="true"
                v-model="props.item.accepted"
              ></v-checkbox>
            </template>
            <template v-slot:[`item.recieved`]="props">
              <v-checkbox
                :hide-details="true"
                v-model="props.item.recieved"
              ></v-checkbox>
            </template>
          </v-data-table>
        </div>
      </div>
      <div v-if="activeTab === tabType.PROPERTY_INFO">
        <v-row>
          <v-col cols="6">
            <v-card
              class="pa-2"
              style="border-radius: 5px; background-color: #f7fbff"
            >
              <v-row
                class="rowContainerWrapper content-section"
                style="display: flex; flex-direction: column; flex: 1"
              >
                <v-col
                  cols="12"
                  class="colContainerWrapper"
                  style="flex: 1 0 auto; overflow-y: auto"
                >
                  <!-- <v-container class="fill-height"> -->
                  <v-row justify="center">
                    <v-col class="colContainerWrapper">
                      <v-row>
                        <v-col cols="6">
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Unit Name
                          </div>
                          <div class="mb-5">
                            <v-row class="rowContainerWrapper">
                              <div class="info-text">{{}}</div>
                            </v-row>
                          </div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Tower Number
                          </div>
                          <div class="mb-5">
                            <v-text-field
                              type="number"
                              label="Tower Number"
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Floor Number
                          </div>
                          <div class="mb-5">
                            <v-text-field
                              type="text"
                              label="Floor Number"
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Inspection Person Name
                          </div>
                          <div class="mb-5">
                            <v-text-field
                              type="text"
                              label="Name"
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Inspection Person Contact
                          </div>
                          <div class="mb-5">
                            <v-text-field
                              type="text"
                              label="Contact number"
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Number of Units on the Floor
                          </div>
                          <div class="mb-5">
                            <v-text-field
                              type="text"
                              label="Number of units on the floor"
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Furnished
                          </div>
                          <v-row class="mx-0 mb-2">
                            <div class="d-flex align-center">
                              <v-checkbox
                                v-model="furnishingType"
                                value="Furnished"
                                hide-details
                                density="compact"
                              ></v-checkbox>
                              <div>Furnished</div>
                            </div>
                            <div class="d-flex align-center ml-10">
                              <v-checkbox
                                v-model="furnishingType"
                                value="Semi Furnished"
                                hide-details
                                density="compact"
                              ></v-checkbox>
                              <div>Semi Furnished</div>
                            </div>
                          </v-row>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Number of Rooms
                          </div>
                          <div class="mb-5">
                            <v-text-field
                              type="text"
                              label="Number of rooms"
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                        </v-col>
                        <v-col style="border-left: 1px solid #cbcbcb" cols="6">
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              column-gap: 5px;
                            "
                          >
                            <div>
                              <div
                                style="
                                  font-weight: bold;
                                  padding-bottom: 5px;
                                  display: flex;
                                "
                              >
                                Attached Bathrooms
                              </div>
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
                            </div>
                            <div>
                              <div
                                style="
                                  font-weight: bold;
                                  padding-bottom: 5px;
                                  display: flex;
                                "
                              >
                                Common bathrooms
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
                          </div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              column-gap: 5px;
                              padding-bottom: 0px;
                            "
                          >
                            <div>
                              <div
                                style="
                                  font-weight: bold;
                                  padding-bottom: 5px;
                                  display: flex;
                                "
                              >
                                Balconies
                              </div>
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
                            </div>
                            <div>
                              <div
                                style="
                                  font-weight: bold;
                                  padding-bottom: 5px;
                                  display: flex;
                                "
                              >
                                Square Feet Area
                              </div>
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
                            </div>
                          </div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                              margin-bottom: 0px;
                            "
                          >
                            <div style="font-weight: bold; display: flex">
                              Parking
                            </div>
                            <v-spacer></v-spacer>
                            <div class="d-flex align-center">
                              <v-checkbox
                                v-model="uncoveredStatus"
                                value="Uncovered"
                                hide-details
                                density="compact"
                              ></v-checkbox>
                              <div>Uncovered</div>
                            </div>
                          </div>
                          <div
                            style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            "
                            class="mb-5"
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
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                            "
                            class="mb-5"
                          >
                            <div style="font-weight: bold; display: flex">
                              Layout of Unit
                            </div>

                            <div
                              style="
                                display: grid;
                                align-items: right;
                                justify-content: right;
                              "
                            >
                              <v-spacer></v-spacer>
                              <v-icon>mdi-upload</v-icon>
                            </div>
                          </div>
                          <div
                            style="
                              font-weight: bold;
                              padding-bottom: 5px;
                              display: flex;
                            "
                          >
                            Number of A/C
                          </div>
                          <div class="mb-5">
                            <v-text-field
                              type="text"
                              label=""
                              variant="outlined"
                              density="compact"
                              persistent-counter
                              placeholder=""
                              bg-color="white"
                              hide-details
                            ></v-text-field>
                          </div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                              margin-bottom: 10px;
                            "
                          >
                            <div style="font-weight: bold; display: flex">
                              Foreigners Only
                            </div>

                            <div
                              style="
                                display: grid;
                                align-items: right;
                                justify-content: right;
                              "
                            >
                              <v-spacer></v-spacer>
                              <div class="d-flex align-center">
                                <v-checkbox
                                  value="foreignersOnly"
                                  hide-details
                                  density="compact"
                                ></v-checkbox>
                              </div>
                            </div>
                          </div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                              margin-bottom: 10px;
                            "
                          >
                            <div style="font-weight: bold; display: flex">
                              Minimum Term
                            </div>
                            <div>
                              <v-select
                                v-model="preferredApartment"
                                min-width="200px"
                                placeholder="Select from the list"
                                :items="apartmentList"
                                hide-details
                                density="compact"
                                variant="outlined"
                                bg-color="white"
                              ></v-select>
                            </div>
                          </div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                              margin-bottom: 10px;
                            "
                          >
                            <div style="font-weight: bold; display: flex">
                              Rent in Advance
                            </div>

                            <div
                              class="d-flex align-center justify-space-between"
                            >
                              <v-spacer></v-spacer>
                              <div>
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
                              <div class="ml-1">Months</div>
                            </div>
                          </div>
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                              margin-bottom: 10px;
                            "
                          >
                            <div style="font-weight: bold; display: flex">
                              Security Deposit
                            </div>
                            <div>
                              <div>
                                <v-text-field
                                  type="number"
                                  label="amount"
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
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                              margin-bottom: 10px;
                            "
                          >
                            <div style="font-weight: bold; display: flex">
                              Rent
                            </div>
                            <div>
                              <div>
                                <v-text-field
                                  type="number"
                                  label="amount"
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
                          <div
                            style="
                              display: grid;
                              grid-template-columns: 1fr 1fr;
                              row-gap: 5px;
                              align-items: center;
                              margin-bottom: 10px;
                            "
                          >
                            <div style="font-weight: bold; display: flex">
                              Attach Photos
                            </div>

                            <div
                              style="
                                display: grid;
                                align-items: right;
                                justify-content: right;
                              "
                            >
                              <v-spacer></v-spacer>
                              <v-icon>mdi-upload</v-icon>
                            </div>
                          </div>
                        </v-col>
                      </v-row>
                    </v-col>
                  </v-row>
                  <!-- </v-container> -->
                </v-col>
              </v-row>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-carousel show-arrows="hover">
              <v-carousel-item :src="image" cover></v-carousel-item>
            </v-carousel>
          </v-col>
        </v-row>
      </div>
      <div v-if="activeTab === tabType.COMMUNICATION_TRAIL" class="mt-3">
        <div style="display: grid; grid-template-columns: 0.5fr 1fr; gap: 2px">
          <div class="pa-3" style="border: gainsboro solid 1px">
            <div class="d-flex align-center justify-space-between">
              <div>
                <v-icon>mdi-text-box-outline</v-icon>
                <span>Communication Trail</span>
              </div>
              <div>
                <v-btn variant="flat" @click="addNewCommunicationTrailEntry"
                  ><v-icon>mdi-plus</v-icon></v-btn
                >
              </div>
            </div>
            <div v-for="(item, index) in communicationTrailData" :key="index">
              <div
                @click="
                  selectedCommunicationTrailEntry = item;
                  newCommunicationTrailEntry = null;
                "
              >
                <div class="pa-3">
                  <span>{{ item.date }}</span> ->
                  <span>{{ item.message }}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="pa-3" style="border: gainsboro solid 1px">
            <div
              v-if="
                selectedCommunicationTrailEntry != null &&
                newCommunicationTrailEntry == null
              "
            >
              <span class="font-weight-black"> Preview </span>

              <div>
                <span>{{ selectedCommunicationTrailEntry.date }}</span> ->
                <span>{{ selectedCommunicationTrailEntry.message }}</span>
              </div>

              <div class="d-flex align-center">
                <div>
                  <v-icon class="mr-1" size="25">mdi-headphones</v-icon>
                </div>
                <v-icon class="mr-1" size="25"
                  >mdi-image-multiple-outline</v-icon
                >
                <div class="pa-3 mr-1" style="border: gainsboro solid 1px">
                  Attachment will be uploaded here. Upload status can be seen in
                  this area.
                </div>
              </div>
            </div>

            <div
              v-else-if="
                selectedCommunicationTrailEntry == null &&
                newCommunicationTrailEntry != null
              "
            >
              <div class="font-weight-black">New Entry</div>

              <div class="d-flex align-center justify-center">
                <v-btn
                  class="mx-2"
                  :class="
                    newEntryUserType == CommunicationTrailStateEnums.SELLER
                      ? 'selectedNewEntryUserType'
                      : ''
                  "
                  @click="
                    newEntryUserType = CommunicationTrailStateEnums.SELLER
                  "
                  >Seller</v-btn
                >
                <v-btn
                  class="mx-2"
                  @click="newEntryUserType = CommunicationTrailStateEnums.BUYER"
                  :class="
                    newEntryUserType == CommunicationTrailStateEnums.BUYER
                      ? 'selectedNewEntryUserType'
                      : ''
                  "
                  >Buyer</v-btn
                >
                <v-btn
                  class="mx-2"
                  @click="newEntryUserType = 'State Change'"
                  :class="
                    newEntryUserType == 'State Change'
                      ? 'selectedNewEntryUserType'
                      : ''
                  "
                  >State Change</v-btn
                >
              </div>

              <div v-if="newEntryUserType != 'State Change'">
                <div>
                  <span class="font-weight-black">Action Keywords</span>(Select
                  Key words)
                </div>
                <div
                  class="d-flex align-center pa-2"
                  style="border: gainsboro solid 1px"
                >
                  <v-btn>{{ CommunicationTrailStateEnums.CLOSE }}</v-btn>
                  <v-btn>{{ CommunicationTrailStateEnums.VISIT }}</v-btn>
                  <v-btn>{{
                    CommunicationTrailStateEnums.OFFER_DECLINE
                  }}</v-btn>
                  <v-btn>{{ CommunicationTrailStateEnums.PROMO }}</v-btn>
                </div>
                <div>{{ Date() }} {{ newEntryUserType }} John</div>
                <div>
                  <v-textarea variant="outlined"></v-textarea>
                </div>

                <div class="d-flex align-center">
                  <div>
                    <v-icon class="mr-1" size="25">mdi-headphones</v-icon>
                  </div>
                  <v-icon class="mr-1" size="25"
                    >mdi-image-multiple-outline</v-icon
                  >
                  <div class="pa-3 mr-1" style="border: gainsboro solid 1px">
                    Attachment will be uploaded here. Upload status can be seen
                    in this area.
                  </div>
                </div>

                <div class="d-flex align-center justify-end">
                  <v-btn>Add</v-btn>
                </div>
              </div>

              <div v-else>
                <div>
                  <span class="font-weight-black"> States </span>
                  <span> Select one state update </span>
                </div>
                <v-row
                  class="rowContainerWrapper"
                  style="display: flex; align-items: center"
                >
                  <v-col cols="3">
                    <div style="font-weight: bold">Seller: John Doe</div>
                  </v-col>
                  <v-col cols="3">
                    <div style="display: flex; align-items: center">
                      <div style="font-weight: bold; padding-right: 5px">
                        Buyer:
                      </div>
                      <v-select
                        density="compact"
                        hide-details
                        variant="outlined"
                      ></v-select>
                    </div>
                  </v-col>
                  <v-col cols="6">
                    <div style="font-weight: bold">Property: City-Kandy</div>
                  </v-col>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-col cols="3" class="py-0">
                    <div
                      style="
                        display: flex;
                        flex-direction: column;
                        border-radius: 10px;
                        padding: 10px;
                        border: 1px solid #d0d0d0;
                      "
                    >
                      <div style="font-weight: 500">Current State</div>
                      <v-btn hide-details style="background-color: #77cc2c"
                        >Active seller</v-btn
                      >
                    </div>
                  </v-col>
                  <v-col cols="3" class="py-0">
                    <div
                      style="
                        display: flex;
                        flex-direction: column;
                        border-radius: 10px;
                        padding: 10px;
                        border: 1px solid #d0d0d0;
                      "
                    >
                      <div style="font-weight: 500">Current State</div>
                      <v-btn hide-details style="background-color: #77cc2c"
                        >Buyer Engaged</v-btn
                      >
                    </div>
                  </v-col>
                  <v-col cols="6" class="py-0">
                    <div
                      style="
                        display: flex;
                        flex-direction: column;
                        border-radius: 10px;
                        padding: 10px;
                        border: 1px solid #d0d0d0;
                        width: 50%;
                      "
                    >
                      <div style="font-weight: 500">Current State</div>
                      <v-btn hide-details style="background-color: #6191f2"
                        >Ready to sell</v-btn
                      >
                    </div>
                  </v-col>
                </v-row>
                <v-row class="rowContainerWrapper">
                  <v-col cols="3">
                    <div class="mb-2" style="font-weight: bold">
                      Change state to:
                    </div>
                    <div
                      style="
                        display: flex;
                        flex-direction: column;
                        border-radius: 10px;
                        padding: 10px;
                        border: 1px solid #d0d0d0;
                      "
                    >
                      <div class="mb-2" style="font-weight: 500">
                        Current State
                      </div>
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Register</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Active</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Active seller</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #e6312c"
                        >Inactive</v-btn
                      >
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div class="mb-2" style="font-weight: bold">
                      Change state to:
                    </div>
                    <div
                      style="
                        display: flex;
                        flex-direction: column;
                        border-radius: 10px;
                        padding: 10px;
                        border: 1px solid #d0d0d0;
                      "
                    >
                      <div class="mb-2" style="font-weight: 500">
                        Current State
                      </div>
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Register</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Active</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Buyer engaged</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #e6312c"
                        >Inactive</v-btn
                      >
                    </div>
                  </v-col>
                  <v-col cols="6">
                    <div class="mb-2" style="font-weight: bold">
                      Change state to:
                    </div>
                    <div
                      style="
                        display: flex;
                        flex-direction: column;
                        border-radius: 10px;
                        padding: 10px;
                        border: 1px solid #d0d0d0;
                      "
                    >
                      <div class="mb-2" style="font-weight: 500">
                        Current State
                      </div>
                      <v-row class="rowContainerWrapper">
                        <v-col
                          class="pa-0"
                          style="display: flex; flex-direction: column"
                        >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #f9c05d"
                            >Pending</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Ready to sell</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #bfff88"
                            >Sale confirm</v-btn
                          >
                        </v-col>
                        <v-col
                          class="pa-0 pl-2"
                          style="display: flex; flex-direction: column"
                        >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #ffd829"
                            >Trans - Pending</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #0c6e2b"
                            >Trans - Completed</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #c0c0c0"
                            >Register</v-btn
                          >
                          <v-btn
                            class="mb-2"
                            hide-details
                            style="background-color: #cdf8f9"
                            >Register - Under buyer</v-btn
                          >
                        </v-col>
                      </v-row>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>
            <div v-else>
              <div>
                Press <v-icon>mdi-plus</v-icon> to add new entry or Click an
                entry to view its full details
              </div>
              <div>
                Example of an Entry :
                <div style="border: gainsboro solid 1px" class="pa-2">
                  <div class="d-flex align-center justify-space-between">
                    <div>
                      <span>2021-09-01</span> ->
                      <span>{{ CommunicationTrailStateEnums.PROMO }} - 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script>
import { CommunicationTrailStateEnums } from "@/commons/enums";

export default {
  data() {
    return {
      CommunicationTrailStateEnums,
      activeTab: "COMMUNICATION_TRAIL",
      tabType: {
        PROPERTY_DOCS: "PROPERTY_DOCS",
        PROPERTY_INFO: "PROPERTY_INFO",
        COMMUNICATION_TRAIL: "COMMUNICATION_TRAIL",
      },
      tabs: [
        {
          name: "Property Docs",
          value: "PROPERTY_DOCS",
        },
        {
          name: "Property Info",
          value: "PROPERTY_INFO",
        },
        {
          name: "Communication Trail",
          value: "COMMUNICATION_TRAIL",
        },
      ],

      itemsPerPage: 10,

      loading: false,
      items: [],
      propertyDocsTableHeaders: [
        {
          title: "Doc Name",
          key: "docName",
        },
        {
          title: "Recieved",
          key: "recieved",
        },
        {
          title: "Accepted",
          key: "accepted",
        },
        {
          title: "Remarks",
          key: "remarks",
        },
        {
          title: "Document Link",
          key: "docLink",
        },
        {
          title: "Upload",
          key: "upload",
        },
        {
          title: "Description",
          key: "description",
        },
      ],

      communicationTrailData: [
        {
          date: "2021-09-01",
          message: `${CommunicationTrailStateEnums.PROMO} - 1`,
        },
        {
          date: "2021-09-01",
          message: `${CommunicationTrailStateEnums.SELLER} - 1`,
        },
        {
          date: "2021-09-01",
          message: `${CommunicationTrailStateEnums.OFFER_ACCEPT} - 1`,
        },
      ],

      selectedCommunicationTrailEntry: null,
      newCommunicationTrailEntry: null,
      newEntryUserType: CommunicationTrailStateEnums.SELLER,
      furnishingType: "Furnished",
      UncoveredStatus: "Covered",
      image:
        "https://www.oppeinhome.com/upload/images/ueditor/20230912/top-kitchen-design-ideas-that-inspire-you-1.webp",
        apartmentList: ["A", "B"],
    };
  },

  created() {
    this.getDocumentItems();
  },

  methods: {
    changeTab(type) {
      console.log("type", type);
      this.activeTab = type;
    },
    selectedRow() {
      console.log("selectedRow");
    },
    uploadDocument(documentType) {
      console.log("uploadDocument", documentType);
    },
    getDocumentItems() {
      this.loading = true;
      setTimeout(() => {
        this.items = [
          {
            docName: "Doc 1",
            recieved: true,
            accepted: true,
            remarks: "Remarks",
            docLink: ["Link 1", "Link 2"],
            upload: "Upload",
            description: "Description",
          },
          {
            docName: "Doc 2",
            recieved: true,
            accepted: false,
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
          {
            docName: "Doc 3",
            recieved: false,
            accepted: false,
            remarks: "Remarks",
            docLink: ["Link"],
            upload: "Upload",
            description: "Description",
          },
        ];

        this.loading = false;
      }, 1000);
    },
    addNewCommunicationTrailEntry() {
      this.selectedCommunicationTrailEntry = null;
      this.newCommunicationTrailEntry = {
        date: new Date(),
        message: `${CommunicationTrailStateEnums.PROMO} - 1`,
      };
    },
    
  },
};
</script>

<style scoped>
.selectedTab {
  background-color: white !important;
  /* border: 1px solid #0b2f74 !important; */
  border-radius: 10px !important;
  color: black;
}
.selectedNewEntryUserType {
  background-color: #008b8b;
  color: white;
}
</style>

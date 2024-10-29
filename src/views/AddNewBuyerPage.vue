<template>
  <div class="content-wrap" style="background-color: white">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="display: flex; align-items: center">
            <v-btn
              class="mr-2"
              icon
              style="
                border: 2px solid #001d5a;
                border-radius: 15px;
                background-color: transparent;
              "
              @click="goToBuyersPage"
            >
              <v-icon style="color: #001d5a; font-weight: bold">
                mdi-chevron-left
              </v-icon>
            </v-btn>
            <div style="font-size: 30px; font-weight: bold; color: #001d5a">
              Buyers > Add New Buyer
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper content-section"
      style="display: flex; flex-direction: column; flex: 1"
    >
      <v-col
        cols="12"
        class="colContainerWrapper"
        style="flex: 1 0 auto; height: 100px; overflow-y: auto"
      >
        <!-- <v-container class="fill-height"> -->
        <v-row justify="center">
          <v-col class="colContainerWrapper">
            <v-card
              class="pa-2"
              style="border-radius: 5px; border: 1px solid #9d9393"
            >
              <div
                class="pa-2"
                style="
                  display: grid;
                  grid-template-columns: 1fr 1fr 1fr 1fr;
                  row-gap: 5px;
                  column-gap: 5px;
                "
              >
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Name
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="First Name Last Name"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Email
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="Email"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Mobile Number
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="number"
                      label="Mobile Number"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    WhatsApp Number
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="number"
                      label="WhatsApp Number"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Address
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="Address"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    City
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="City"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Country
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="Country"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    NIC
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="Upload NIC copy here"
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
              <v-row
                class="rowContainerWrapper d-flex align-center justify-center pt-2"
                style="flex: 0"
              >
                <v-btn color="white" class="active-button pl-8 pr-8 ma-2"
                  >Create Buyer</v-btn
                >
              </v-row>
            </v-card>
            <v-card
              class="pa-6 my-2"
              style="border-radius: 5px; border: 1px solid #9d9393"
            >
              <div
                style="
                  font-size: 20px;
                  font-weight: bold;
                  padding-bottom: 5px;
                  display: flex;
                "
              >
                Buyer Requriements
              </div>
              <v-row style="flex: 0" class="pa-3">
                <div
                  style="
                    width: 100%;
                    border: 1px solid #6475c9;
                    border-radius: 5px;
                  "
                  class="pa-1 d-flex"
                >
                  <v-btn
                    height="50px"
                    color="rgba(11, 47, 116, 1)"
                    class="mr-1"
                  >
                    <div class="d-flex flex-column align-center">
                      <v-img src="@/assets/addIcon.svg" height="25" width="25">
                      </v-img>
                    </div>
                  </v-btn>

                  <v-tabs v-model="tabValue" :items="propertyList">
                    <template v-slot:tab="{ item }">
                      <v-tab
                        :value="item.id"
                        elevation="4"
                        style="
                          border-top-left-radius: 5px;
                          border-top-right-radius: 5px;
                          background-color: white;
                        "
                        :style="
                          item.id === tabValue
                            ? 'border: 2px solid;'
                            : 'border: 1px solid gray ;'
                        "
                        selectedClass="selectedTab"
                        class="mr-1"
                      >
                        {{ item.value }}
                      </v-tab>
                    </template>
                  </v-tabs>
                </div>
              </v-row>
              <v-row class="rowContainerWrapper mt-2" style="flex: 0">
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
                  font-size: 20px;
                  font-weight: bold;
                  padding-bottom: 5px;
                  display: flex;
                "
              >
                Requriement
                <div style="color: red">*</div>
              </div>
              <v-row class="my-0 mx-0">
                <div class="d-flex align-center">
                  <v-checkbox
                    value="Buy"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  <div>Buy</div>
                </div>

                <div class="d-flex align-center ml-10">
                  <v-checkbox
                    value="Rent"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  <div>Rent</div>
                </div>
              </v-row>

              <v-row class="pb-2">
                <v-col cols="3">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Acceptable Locations
                    <div style="color: red">*</div>
                  </div>
                  <v-btn
                    color="white"
                    class="active-button pl-8 pr-8 ma-1"
                    @click="openAddLocationsDialog"
                    ><v-icon class="mr-3">mdi-plus-box</v-icon>Add</v-btn
                  >
                </v-col>
                <v-col cols="9">
                  <v-textarea
                    label="Selected 10 locations displayed as labels here"
                    type="text"
                    variant="outlined"
                    density="compact"
                    persistent-counter
                    placeholder=""
                    bg-color="white"
                    hide-details
                  ></v-textarea>
                </v-col>
              </v-row>
              <div
                class="pt-2"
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
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Preferred Apartment
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-5">
                    <v-select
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
                <div class="ml-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Number of Rooms
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-5">
                    <v-text-field
                      type="number"
                      label="Number"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="ml-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Rent/Cost if Buying
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-5">
                    <v-text-field
                      type="number"
                      label="Value"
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
                  font-size: 20px;
                  font-weight: bold;
                  padding-bottom: 5px;
                  display: flex;
                "
              >
                Furnishing
                <div style="color: red">*</div>
              </div>
              <v-row class="mx-0 mb-2">
                <div class="d-flex align-center">
                  <v-checkbox
                    value="Furnished"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  <div>Furnished</div>
                </div>
                <div class="d-flex align-center ml-10">
                  <v-checkbox
                    value="Semi Furnished"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  <div>Semi Furnished</div>
                </div>
                <div class="d-flex align-center ml-10">
                  <v-checkbox
                    value="Unfurnished"
                    hide-details
                    density="compact"
                  ></v-checkbox>
                  <div>Unfurnished</div>
                </div>
              </v-row>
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
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Square feet Area
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="Value"
                      variant="outlined"
                      density="compact"
                      persistent-counter
                      placeholder=""
                      bg-color="white"
                      hide-details
                    ></v-text-field>
                  </div>
                </div>
                <div class="mx-4">
                  <div
                    style="
                      font-size: 20px;
                      font-weight: bold;
                      padding-bottom: 5px;
                      display: flex;
                    "
                  >
                    Number of parking
                    <div style="color: red">*</div>
                  </div>
                  <div class="mb-10">
                    <v-text-field
                      type="text"
                      label="Default 01"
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
              <v-row
                class="rowContainerWrapper d-flex align-center justify-center pt-2"
                style="flex: 0"
              >
                <v-btn color="white" class="active-button pl-8 pr-8 ma-2"
                  >Create</v-btn
                >
              </v-row>
            </v-card>
          </v-col>
        </v-row>
        <!-- </v-container> -->
      </v-col>
    </v-row>
    <v-dialog v-model="showLoactionsDialog" max-width="900">
      <v-card
        class="pa-2"
        style="border-radius: 5px; background-color: #f7fbff"
      >
        <v-row
          style="display: flex; justify-content: space-between"
          class="rowContainerWrapper"
        >
          <v-card-title style="font-weight: bold">Add Locations</v-card-title>
          <v-spacer></v-spacer>
          <v-icon style="color: #0b2f74" @click="closeAddLocationsDialog"
            >mdi-close</v-icon
          >
        </v-row>
        <div
          class="pa-2"
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div class="mx-4">
            <div style="display: flex; font-weight: bold">
              District
              <div style="color: red">*</div>
            </div>
            <v-text-field
              placeholder="Gampaha"
              density="compact"
              variant="outlined"
              bg-color="white"
              autocomplete="new-username"
            ></v-text-field>
          </div>
          <div class="mx-4">
            <div style="display: flex; font-weight: bold">
              City
              <div style="color: red">*</div>
            </div>
            <v-text-field
              placeholder="Negombo"
              variant="outlined"
              density="compact"
              bg-color="white"
              autocomplete="new-email"
            ></v-text-field>
          </div>
          <div class="mx-4">
            <div style="display: flex; font-weight: bold">
              Area
              <div style="color: red">*</div>
            </div>
            <v-text-field
              placeholder="Kurana"
              variant="outlined"
              density="compact"
              bg-color="white"
              autocomplete="new-password"
              :rules="passwordRules"
              :type="text"
              required
            ></v-text-field>
          </div>
          <div
            style="
              display: flex;
              flex-direction: column;
              justify-content: flex-end;
            "
          >
            <v-btn color="white" class="active-button pl-8 pr-8 mb-6">
              <v-icon class="mr-3">mdi-plus-box</v-icon>Add
            </v-btn>
          </div>
        </div>
        <v-col cols="9" class="px-6">
          Note: When you type the area name, city and district will be
          automatically updated in the corresponding boxes
        </v-col>
        <div style="display: flex; font-weight: bold" class="pa-6 pb-1">
          Already Added
        </div>
        <div class="pa-6 mb-10">
          <v-row>
            <div v-for="(item, idx) in addedLocations" :key="idx" style="">
              <v-btn
                class="pa-2 ma-2"
                style="
                  background-color: #e4eeff;
                  border-radius: 10px;
                  color: black;
                  font-weight: 600;
                  font-size: 18px;
                "
              >
                {{ item }}
              </v-btn>
            </div>
          </v-row>
        </div>
      </v-card>
    </v-dialog>
    <v-dialog v-model="showLoactionsDialog" max-width="900">
      <v-card
        class="pa-2"
        style="border-radius: 5px; background-color: #f7fbff"
      >
        <v-row
          style="display: flex; justify-content: space-between"
          class="rowContainerWrapper"
        >
          <v-card-title style="font-weight: bold">Add Locations</v-card-title>
          <v-spacer></v-spacer>
          <v-icon style="color: #0b2f74" @click="closeAddLocationsDialog"
            >mdi-close</v-icon
          >
        </v-row>
        <div
          class="pa-2"
          style="
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            row-gap: 5px;
            column-gap: 5px;
          "
        >
          <div class="mx-4">
            <div style="display: flex; font-weight: bold">
              District
              <div style="color: red">*</div>
            </div>
            <v-text-field
              placeholder="Gampaha"
              density="compact"
              variant="outlined"
              bg-color="white"
              autocomplete="new-username"
            ></v-text-field>
          </div>
          <div class="mx-4">
            <div style="display: flex; font-weight: bold">
              City
              <div style="color: red">*</div>
            </div>
            <v-text-field
              placeholder="Negombo"
              variant="outlined"
              density="compact"
              bg-color="white"
              autocomplete="new-email"
            ></v-text-field>
          </div>
          <div class="mx-4">
            <div style="display: flex; font-weight: bold">
              Area
              <div style="color: red">*</div>
            </div>
            <v-text-field
              placeholder="Kurana"
              variant="outlined"
              density="compact"
              bg-color="white"
              autocomplete="new-password"
              :rules="passwordRules"
              :type="text"
              required
            ></v-text-field>
          </div>
          <div
            style="
              display: flex;
              flex-direction: column;
              justify-content: flex-end;
            "
          >
            <v-btn color="white" class="active-button pl-8 pr-8 mb-6">
              <v-icon class="mr-3">mdi-plus-box</v-icon>Add
            </v-btn>
          </div>
        </div>
        <v-col cols="9" class="px-6">
          Note: When you type the area name, city and district will be
          automatically updated in the corresponding boxes
        </v-col>
        <div style="display: flex; font-weight: bold" class="pa-6 pb-1">
          Already Added
        </div>
        <div class="pa-6 mb-10">
          <v-row>
            <div v-for="(item, idx) in addedLocations" :key="idx" style="">
              <v-btn
                class="pa-2 ma-2"
                style="
                  background-color: #e4eeff;
                  border-radius: 10px;
                  color: black;
                  font-weight: 600;
                  font-size: 18px;
                "
              >
                {{ item }}
              </v-btn>
            </div>
          </v-row>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showLoactionsDialog: false,
      addedLocations: [
        "Kurana, Negombo, Gampaha District",
        "Bandarawatta, Gampaha, Gampaha District",
        "Colombo 02, Colombo, Colombo District ",
        "Jaela, Gampaha, Gampaha District ",
      ],
      propertyList: ["Property 1", "Property 2"],
      tabValue: "Apartments",
      tabs: [
        { name: "Land", value: "Land" },
        { name: "Houses", value: "Houses" },
        { name: "Apartments", value: "Apartments" },
      ],
    };
  },
  methods: {
    goToBuyersPage() {
      this.$router.push("/buyers");
    },
    openAddLocationsDialog() {
      this.showLoactionsDialog = true;
    },
    closeAddLocationsDialog() {
      this.showLoactionsDialog = false;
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

.not-active-button {
  background-color: #b2b2b7 !important;
  color: white !important;
  border-radius: 10px;
  margin: 5px;
  font-weight: bold;
}
</style>

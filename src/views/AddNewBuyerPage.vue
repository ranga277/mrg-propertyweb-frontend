<template>
  <div class="content-wrap pr-16" style="background-color: white">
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
              @click="goToAgentsPage"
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
        <v-container class="fill-height">
          <v-row align="center" justify="center">
            <v-col class="colContainerWrapper">
              <v-card class="pa-2" style="border-radius: 5px; border: 1px solid #9D9393;">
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
            </v-col>
          </v-row>
        </v-container>
      </v-col>
    </v-row>
    <!-- <v-dialog v-model="showAllocaredAreasDialog" max-width="900">
      <v-card
        class="pa-2"
        style="border-radius: 5px; background-color: #f7fbff"
      >
        <v-row
          style="display: flex; justify-content: space-between"
          class="rowContainerWrapper"
        >
          <v-card-title style="font-weight: bold">Allocate Areas</v-card-title>
          <v-spacer></v-spacer>
          <v-icon style="color: #0b2f74" @click="closeAddAllocatedAreasDialog"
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
            <div v-for="(item, idx) in addedAreas" :key="idx" style="">
              <v-btn
                class="pa-2 mx-2"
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
    </v-dialog> -->
  </div>
</template>

<script>
export default {
  data() {
    return {
      showAllocaredAreasDialog: false,
      addedAreas: ["Colombo 1", "Colombo 2", "Colombo 3", "Colombo 4"],
    };
  },
  methods: {
    goToAgentsPage() {
      this.$router.push("/agents");
    },
    openAddAllocatedAreasDialog() {
      this.showAllocaredAreasDialog = true;
    },
    closeAddAllocatedAreasDialog() {
      this.showAllocaredAreasDialog = false;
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

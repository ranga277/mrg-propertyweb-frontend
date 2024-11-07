<template>
  <div class="pa-2 content-wrap">
    <v-row
      class="rowContainerWrapper"
      style="display: flex; align-items: center; flex: 0; gap: 10px"
    >
      <v-select hide-details variant="outlined" density="compact" v-model="requestObj.projectId"> project </v-select>
      <div class="px-2" style="display: flex; justify-content: flex-start">
        <v-btn
          class="pa-3 main-txt-color-class"
          variant="outlined"
          style="
            font-weight: 600;
            font-size: 20px;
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
      <div style="font-weight: bold; font-size: 20px;">
        Franchisee: 
      </div>
      <v-text-field hide-details variant="outlined" density="compact">

      </v-text-field>
    </v-row>
    <v-row
      class="rowContainerWrapper my-4"
      style="border-radius: 10px; border: 1px solid #d0d0d0; overflow-y: auto"
    >
      <v-col
        style="display: flex; flex-direction: column; height: 100px; gap: 10px"
      >
        <v-row
          class="rowContainerWrapper mb-2"
          style="font-size: 20px; border-bottom: 1px solid black"
        >
          Unit Details {{ requestObj }}
        </v-row>
        <div style="display: flex; flex-direction: column; gap: 10px">
          <v-row class="rowContainerWrapper">
            <v-col class="pa-0 pr-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Unit number </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    v-model="requestObj.unitNo"
                    density="compact"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                  <v-text-field
                    v-model="requestObj.noOfUnitsOnFloor"
                    density="compact"
                    type="number"
                    min="0"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                <v-col class="pa-0 pr-2" cols="5"> Tower number or name </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    v-model="requestObj.towerNoOrName"
                    density="compact"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                  <v-text-field
                    v-model="requestObj.floorNo"
                    density="compact"
                    type="number"
                    min="1"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                  <v-text-field
                    v-model="requestObj.noOfRooms"
                    density="compact"
                    type="number"
                    min="0"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                  <v-text-field
                    v-model="requestObj.noOfACs"
                    density="compact"
                    type="number"
                    min="0"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                <v-col class="pa-0 pr-2" cols="5"> Attached Bathrooms </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    v-model="requestObj.noOfAttachedBathrooms"
                    density="compact"
                    type="number"
                    min="0"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                  <v-text-field
                    v-model="requestObj.noOfCommonBathrooms"
                    density="compact"
                    type="number"
                    min="0"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
                  <v-text-field
                    hide-details
                    variant="outlined"
                    v-model="requestObj.unitAreaSqft"
                    density="compact"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
            </v-col>
            <v-col class="pa-0 pl-3">
              <v-row
                class="rowContainerWrapper"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Number of Balconies </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    v-model="requestObj.noOfBalconies"
                    density="compact"
                    type="number"
                    min="0"
                    hide-details
                    variant="outlined"
                  >
                  </v-text-field>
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
              <v-radio-group v-model="requestObj.furniture" inline hide-details density="compact">
                <div
                  style="display: flex; justify-content: space-between; flex: 1"
                >
                  <v-radio label="Unfurnished" value="Unfurnished"></v-radio>
                  <v-radio label="Furnished" value="Furnished"></v-radio>
                  <v-radio
                    label="Semi Furnished"
                    value="Semi_Furnished"
                  ></v-radio>
                </div>
              </v-radio-group>
            </v-col>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            style="display: flex; align-items: center"
          >
            <v-col class="pa-0 pr-3"> Number of Parking(assigned) </v-col>
            <v-col class="pa-0 pl-3">
              <v-text-field
                v-model="requestObj.noOfParkings"
                density="compact"
                @update:model-value="
                  addOrRemoveParking(requestObj.noOfParkings)
                "
                variant="outlined"
                type="number"
                min="0"
                hide-details
              >
              </v-text-field>
            </v-col>
          </v-row>
          <div
            v-for="(item, n) in requestObj.parkings"
            :key="n"
            style="display: flex; flex-direction: column; gap: 10px"
          >
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              <v-col class="pa-0 pr-3">
                <v-radio-group v-model="item.covered" inline hide-details density="compact">
                  <v-radio label="Covered" value="Covered"></v-radio>
                  <v-radio label="Uncovered" value="Uncovered"></v-radio>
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
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </div>
          <v-row
            class="rowContainerWrapper"
            style="
              display: flex;
              align-items: center;
              justify-content: space-between;
            "
          >
            Layout of the unit
            <v-icon color="primary" style="cursor: pointer">mdi-upload</v-icon>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            style="
              display: flex;
              align-items: center;
              justify-content: space-between;
            "
          >
            Attach photos
            <v-icon color="primary" style="cursor: pointer">mdi-upload</v-icon>
          </v-row>
        </div>
        <v-row
          class="rowContainerWrapper my-2"
          style="font-size: 20px; border-bottom: 1px solid black"
        >
          Contact person details for inspection
        </v-row>
        <div style="display: flex; flex-direction: column; gap: 10px">
          <div>
            <div class="pb-2">Inspection Person name</div>
            <v-text-field
              v-model="requestObj.inspectionPersonName"
              density="compact"
              variant="outlined"
              hide-details
            ></v-text-field>
          </div>
          <div>
            <div class="pb-2">Inspection Person contact</div>
            <v-text-field
              v-model="requestObj.inspectionPersonContact"
              density="compact"
              variant="outlined"
              hide-details
            ></v-text-field>
          </div>
          <div>
            <div class="pb-2">Management fee</div>
            <v-text-field
              variant="outlined"
              v-model="requestObj.managementFee"
              density="compact"
              hide-details
            ></v-text-field>
          </div>
          <div>
            <v-radio-group v-model="requestObj.rentOrSell" inline hide-details density="compact">
              <v-radio label="Rent" value="Rent"></v-radio>
              <v-radio label="Sell" value="Sell"></v-radio>
            </v-radio-group>
          </div>
        </div>
        <div v-if="requestObj.rentOrSell == 'Rent'">
          <v-row
            class="rowContainerWrapper my-2"
            style="font-size: 20px; border-bottom: 1px solid black"
          >
            Property rent information
          </v-row>
          <div
            class="mb-2"
            style="display: flex; flex-direction: column; gap: 10px"
          >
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
                    v-model="requestObj.rentInformation.rentInAdvanceMonth"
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
                  v-model="requestObj.rentInformation.securityDeposit"
                  density="compact"
                  hide-details
                  input="float"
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
                    v-model="requestObj.rentInformation.includeManagementFee"
                    density="compact"
                    hide-details
                    label="Including management fee"
                  ></v-checkbox>
                </v-row>
              </v-col>
              <v-col class="pa-0 pl-3">
                <v-text-field
                  v-model="requestObj.rentInformation.rentFee"
                  density="compact"
                  hide-details
                  input="float"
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
                  v-model="requestObj.rentInformation.managementFee"
                  density="compact"
                  hide-details
                  input="float"
                  min="0"
                  variant="outlined"
                >
                </v-text-field>
              </v-col>
            </v-row>
          </div>
        </div>
        <div v-if="requestObj.rentOrSell == 'Sell'">
          <v-row
            class="rowContainerWrapper my-2"
            style="font-size: 20px; border-bottom: 1px solid black"
          >
            Property sell information
          </v-row>
          <div
            class="mb-2"
            style="display: flex; flex-direction: column; gap: 10px"
          >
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
                    <v-radio label="Fully paid" value="Fully paid"></v-radio>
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
                    <v-radio label="Deeds ready" value="Deeds ready"></v-radio>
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
                  v-model="requestObj.sellInformation.managementFee"
                  density="compact"
                  hide-details
                  input="float"
                  min="0"
                  variant="outlined"
                >
                </v-text-field>
              </v-col>
            </v-row>
          </div>
        </div>
      </v-col>
    </v-row>
    <v-row
      class="rowContainerWrapper"
      style="display: flex; justify-content: center; flex: 0"
    >
      <v-btn class="main-txt-color-class"> Save </v-btn>
    </v-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      prevParkings: 0,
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
    };
  },
  watch: {
    sellerName: function(){
      this.requestObj.sellerId = this.sellerName;
    },
    type: function() {
      this.requestObj.type = this.type;
    }
  },
  computed: {
    // getParkings(){
    // }
  },
  props: {
    type: String,
    sellerName: String,
  },
  created() {
    this.setTypeAndName();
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
    setTypeAndName(){
      this.requestObj.type = this.type;
      this.requestObj.sellerId = this.sellerName;
    }
  },
};
</script>

<style>
</style>
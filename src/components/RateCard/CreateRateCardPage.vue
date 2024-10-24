<template>
  <div class="pa-6" style="display: flex; flex-direction: column; flex: 1;">
    <v-card
      v-model="rateCard"
      class="pa-2 "
      style="border-radius: 5px ;flex: 1 0 auto; height: 100px; overflow-y: auto"
    >
      <v-row style="padding: 20px" class="align-center">
        <v-icon style="color: #0b2f74" @click="closeRateCard"
          >mdi-close-circle-outline</v-icon
        >
        <v-card-title v-if="rateCardType == 1" style="font-weight: bold"
          >Create New Rate Card - Published</v-card-title
        >
        <v-card-title v-if="rateCardType == 2" style="font-weight: bold"
          >Create New Rate Card - User Based</v-card-title
        >
      </v-row>
      <div style="border-top: 1px solid #cbcbcb"></div>

      <v-card-text>
        <v-row class="rowContainerWrapper">
          <v-col class="colContainerWrapper" cols="9">
            <v-row class="rowContainerWrapper">
              <v-col cols="4" class="colContainerWrapper">
                <div style="font-weight: bold">Rate Card Type</div>
              </v-col>
              <v-col cols="8" class="colContainerWrapper">
                <div v-if="rateCardType == 1" class="d-flex align-center justify-flex-start pt-2">
                  <v-btn class="active-button pl-8 pr-8 ma-1">Published Rate Card</v-btn>
                </div>
                <div v-if="rateCardType == 2" class="d-flex align-center justify-flex-start pt-2">
                  <v-btn class="active-button pl-8 pr-8 ma-1">User Based Rate Card</v-btn>
                </div>  
              </v-col>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col cols="4">
                <div style="font-weight: bold">Rate Card Name</div>
              </v-col>
              <v-col cols="8">
                <v-text-field
                  v-model="newRateCardName"
                  density="compact"
                  variant="outlined"
                  placeholder="Enter a rate card name"
                />
              </v-col>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col cols="4">
                <div style="font-weight: bold">Description</div>
              </v-col>
              <v-col cols="8">
                <v-text-field
                  v-model="newRateCardDescription"
                  density="compact"
                  variant="outlined"
                  placeholder="Enter a rate card description"
                />
              </v-col>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col cols="4">
                <div style="font-weight: bold">Base Cost</div>
              </v-col>
            </v-row>

            <v-radio-group v-model="selectedBaseCost" inline>
              <v-radio label="Channel" value="Channel" @click="setSelectedBasedCost('Channel')"></v-radio>
              <v-radio label="Medium" value="Medium" @click="setSelectedBasedCost('Medium')"></v-radio>
            </v-radio-group>

            <v-row class="rowContainerWrapper">
              <v-col cols="4" class="colContainerWrapper">
                <div :class="{
                  'not-active-radio-button': selectedBaseCost != 'Medium',
                }" style="font-weight: bold">Medium</div>
              </v-col>
              <v-col
                cols="8"
                class="colContainerWrapper"
                style="justify-content: center; align-items: left"
              >
                <v-row class="rowContainerWrapper">
                  <v-btn :class="{
                  'active-button': selectedBaseCost === 'Medium',
                  'not-active-button': selectedBaseCost != 'Medium',
                }">SMS</v-btn>
                  <v-btn :class="{
                  'active-button': selectedBaseCost === 'Medium',
                  'not-active-button': selectedBaseCost != 'Medium',
                }" style="margin-right: 96px;">MMS</v-btn>
                  <div style="width: 140px">
                    <v-text-field
                      v-model="mediumRate"
                      density="compact"
                      variant="outlined"
                      placeholder="Enter a rate"
                    />
                  </div>
                </v-row>
              </v-col>
            </v-row>

            <v-row class="rowContainerWrapper">
              <v-col cols="4" class="colContainerWrapper">
                <div :class="{
                  'not-active-radio-button': selectedBaseCost != 'Channel',
                }"
                 style="font-weight: bold">Channel</div>
              </v-col>
              <v-col
                cols="8"
                style="align-items: left; justify-content: center"
                class="colContainerWrapper"
              >
                <v-row class="rowContainerWrapper">
                  <v-btn :class="{
                  'active-button': selectedBaseCost === 'Channel',
                  'not-active-button': selectedBaseCost != 'Channel',
                }">MCA</v-btn>
                  <v-btn :class="{
                  'active-button': selectedBaseCost === 'Channel',
                  'not-active-button': selectedBaseCost != 'Channel',
                }" style="margin-right: 96px;">SMS, Push</v-btn>
                  <div style="width: 140px">
                    <v-text-field
                      v-model="channelRate"
                      density="compact"
                      variant="outlined"
                      placeholder="Enter a rate"
                    />
                  </div>
                  <div
                    style="
                      width: 50px;
                      height: 25px;
                      justify-content: center;
                      align-items: center;
                      background-color: #ffe974;
                      border-radius: 5px;
                      text-align: center;
                      margin-left: 5px;
                      margin-top: 10px;
                    "
                  >
                    ({{referenceChannelRate}})
                  </div>
                </v-row>
              </v-col>
            </v-row>

            <v-row class="rowContainerWrapper">
              <v-col cols="4" class="colContainerWrapper">
                <div style="font-weight: bold">Base Cost Adjustments</div>
              </v-col>
            </v-row>

            <v-row class="rowContainerWrapper">
              <v-col cols="4" class="colContainerWrapper">
                <div style="font-weight: bold">Targeting</div>
              </v-col>
              <v-col
                cols="8"
                class="colContainerWrapper"
                style="justify-content: center; align-items: left"
              >
                <v-row class="align-center rowContainerWrapper">
                  <v-checkbox
                    v-model="selectedTarget"
                    color="#0B2F74"
                    label="Level_1 (KYC)"
                    value="Level_1 (KYC)"
                  ></v-checkbox>

                  <div style="width: 140px; margin-left: 48px">
                    <v-text-field
                      v-model="level1Rate"
                      density="compact"
                      variant="outlined"
                      placeholder="Enter a rate"
                    />
                  </div>
                  <div
                    style="
                      width: 50px;
                      height: 25px;
                      justify-content: center;
                      background-color: #ffe974;
                      border-radius: 5px;
                      text-align: center;
                      margin-left: 5px;
                      margin-bottom: 15px;
                    "
                  >
                    ({{referenceLevel1Rate}})
                  </div>
                </v-row>
                <v-row class="align-center rowContainerWrapper">
                  <v-checkbox
                    v-model="selectedTarget"
                    color="#0B2F74"
                    label="Level_2 (Interests)"
                    value="Level_2 (Interests)"
                  ></v-checkbox>

                  <div style="width: 140px; margin-left: 48px">
                    <v-text-field
                      v-model="level2Rate"
                      density="compact"
                      variant="outlined"
                      placeholder="Enter a rate"
                    />
                  </div>
                  <div
                    style="
                      width: 50px;
                      height: 25px;
                      justify-content: center;
                      background-color: #ffe974;
                      border-radius: 5px;
                      text-align: center;
                      margin-left: 5px;
                      margin-bottom: 15px;
                    "
                  >
                    ({{referenceLevel2Rate}}%)
                  </div>
                </v-row>
                <v-row class="align-center rowContainerWrapper">
                  <v-checkbox
                    v-model="selectedTarget"
                    color="#0B2F74"
                    label="Level_3 (Behaviour)"
                    value="Level_3 (Behaviour)"
                  ></v-checkbox>
                </v-row>
              </v-col>
            </v-row>

            <v-row class="rowContainerWrapper">
              <v-col cols="4" class="colContainerWrapper">
                <div style="font-weight: bold">Time Slot</div>
              </v-col>
              <v-col
                cols="8"
                style="justify-content: center; align-items: left"
                class="colContainerWrapper"
              >
                <v-row class="rowContainerWrapper">
                  <v-col class="colContainerWrapper ma-0 pa-0">
                    <v-radio-group v-model="selectedTimeSlot">
                      <v-radio
                        label="Hour 18 to 20"
                        value="hour-18-20"
                      ></v-radio>
                      <v-radio
                        label="Hour 10 to 17"
                        value="hour-10-17"
                      ></v-radio>
                    </v-radio-group>
                  </v-col>
                  <v-col class="colContainerWrapper">
                    <v-row class="rowContainerWrapper">
                      <div style="width: 140px; margin-left: 48px">
                        <v-text-field
                          v-model="timeSlotRate"
                          density="compact"
                          variant="outlined"
                          placeholder="Enter a rate"
                        />
                      </div>
                      <div
                        style="
                          width: 50px;
                          height: 25px;
                          justify-content: center;
                          background-color: #ffe974;
                          border-radius: 5px;
                          text-align: center;
                          margin-left: 5px;
                          margin-top: 10px;
                        "
                      >
                        ({{referencetimeSlotRate}})
                      </div>
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>

            <v-row class="rowContainerWrapper">
              <v-col cols="4" class="colContainerWrapper">
                <div style="font-weight: bold">Prefix</div>
              </v-col>
              <v-col
                cols="8"
                style="justify-content: center; align-items: left"
                class="colContainerWrapper"
              >
                <v-row class="rowContainerWrapper">
                  <v-col class="colContainerWrapper ma-0 pa-0">
                    <div
                      style="
                        width: 70px;
                        height: 40px;
                        border: 1px solid lightblue;
                        border-radius: 5px;
                        text-align: center;
                        margin-left: 5px;
                        margin-top: 10px;
                        margin-bottom: 20px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                      "
                    >
                      9477
                    </div>
                    <div
                      style="
                        width: 70px;
                        height: 40px;
                        border: 1px solid lightblue;
                        border-radius: 5px;
                        text-align: center;
                        margin-left: 5px;
                        margin-top: 10px;
                        margin-bottom: 10px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                      "
                    >
                      9477
                    </div>
                    <div
                      style="
                        width: 70px;
                        height: 40px;
                        border: 1px solid lightblue;
                        border-radius: 5px;
                        text-align: center;
                        margin-left: 5px;
                        margin-top: 10px;
                        margin-bottom: 20px;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                      "
                    >
                      9477
                    </div>
                  </v-col>
                  <v-col class="colContainerWrapper">
                    <v-row class="rowContainerWrapper">
                      <div style="width: 140px; margin-left: 48px">
                        <v-text-field
                          v-model="prefixRate"
                          density="compact"
                          variant="outlined"
                          placeholder="Enter a rate"
                        />
                      </div>
                      <div
                        style="
                          width: 50px;
                          height: 25px;
                          justify-content: center;
                          background-color: #ffe974;
                          border-radius: 5px;
                          text-align: center;
                          margin-left: 5px;
                          margin-top: 10px;
                        "
                      >
                        ({{referencePrefixRate}}%)
                      </div>
                    </v-row>
                    <v-row class="rowContainerWrapper">
                      <div style="width: 140px; margin-left: 48px">
                        <v-text-field
                          v-model="prefixRate"
                          density="compact"
                          variant="outlined"
                          placeholder="Enter a rate"
                        />
                      </div>
                      <div
                        style="
                          width: 50px;
                          height: 25px;
                          justify-content: center;
                          background-color: #ffe974;
                          border-radius: 5px;
                          text-align: center;
                          margin-left: 5px;
                          margin-top: 10px;
                        "
                      >
                        ({{referencePrefixRate}}%)
                      </div>
                    </v-row>
                    <v-row class="rowContainerWrapper">
                      <div style="width: 140px; margin-left: 48px">
                        <v-text-field
                          v-model="prefixRate"
                          density="compact"
                          variant="outlined"
                          placeholder="Enter a rate"
                        />
                      </div>
                      <div
                        style="
                          width: 50px;
                          height: 25px;
                          justify-content: center;
                          background-color: #ffe974;
                          border-radius: 5px;
                          text-align: center;
                          margin-left: 5px;
                          margin-top: 10px;
                        "
                      >
                        ({{referencePrefixRate}}%)
                      </div>
                    </v-row>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-col>
          <v-col
            cols="3"
            style="display: flex; flex-direction: column; align-items: start; border: 1px solid #e0e0e0; border-radius: 5px;"
          >
            <div style="font-weight: 700">Rate Calculation</div>
            <div>{{rateCalculationEquation}}</div>
          </v-col>
        </v-row>

        <div class="d-flex align-center justify-center pt-2">
          <v-btn color="white" class="active-button pl-8 pr-8 ma-1"
            >Create</v-btn
          >
        </div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  data() {
    return {
      rateCard: false,
      newRateCardName: "",
      newRateCardDescription: "",
      selectedBaseCost: "",
      mediumRate: 0,
      channelRate: 0,
      selectedTarget: ["Level_1 (KYC)"],
      level1Rate: 0,
      level2Rate: 0,
      referenceChannelRate: 1.0,
      referenceLevel1Rate: 0.1,
      referenceLevel2Rate: 10,
      selectedTimeSlot: "",
      timeSlotRate: 0,
      referencetimeSlotRate: 0.5,
      prefixRate: 0,
      referencePrefixRate: 0.5,
      rateCalculationEquation: "=( Base Cost + {Targeting L_1 + Targeting L_2 + Targeting L_3} +/- Time Slot increment/discount +/-  Number prefix increment/discount)  - Base Discount",
    };
  },
  props: {
    showCreateRateCard: Boolean,
    rateCardType: Number,
  },
  watch: {
    showCreateRateCard: function (val) {
      if (val) {
        this.rateCard = true;
      }
    },
  },
  methods: {
    closeRateCard() {
      this.rateCard = false;
      this.$emit("close-created-rate-card", this.rateCard);
    },
    setSelectedBasedCost(option) {
      this.selectedBaseCost = option;
      // if (option == "Channel") {
        
      // }
      // if (option == "Medium") {
        
        
      // }
    },
  },
};
</script>

<style scoped>
.cardItems {
  padding: 10px;
  border: 1px solid #e0e0e0;
  text-align: center;
  justify-content: end;
}

.fixed-width-table {
  width: 100%;
  table-layout: fixed;
}

.fixed-width-table .custom-column {
  width: 100px;
  word-wrap: break-word;
  white-space: normal;
  overflow-wrap: break-word;
  padding: 8px;
}

.fixed-width-table tr {
}

.fixed-width-table td {
  flex: 1;
  text-align: center;
  padding: 8px;
}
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

.not-active-radio-button {
  color: #B2B2B7;
}
</style>

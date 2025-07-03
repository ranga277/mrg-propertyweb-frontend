<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-3">
        <v-card style="height: 100vh">
          <v-card-title style="height: 0px">
            <!-- <p
              class="main-txt-color-class"
              style="font-size: 23px; font-weight: bold"
            >
              Call Recordings
            </p> -->
          </v-card-title>
          <v-card-text>
            <v-row style="height: 15vh" no-gutters>
              <v-col no-gutters cols="12">
                <div class="d-flex justify-center mb-1">
                  <v-tabs
                    v-model="tab"
                    align-tabs="center"
                    background-color="white"
                    slider-color="#B12721"
                    class="custom-tabs"
                  >
                    <v-tab class="custom-tab" :class="{ active: tab === 0 }"
                      >All</v-tab
                    >
                    <v-tab class="custom-tab" :class="{ active: tab === 1 }"
                      >Action Pending</v-tab
                    >
                    <v-tab
                      v-if="checkUserPermissions([UserRoleEnums.CEO])"
                      class="custom-tab"
                      :class="{ active: tab === 2 }"
                      >Ignored</v-tab
                    >
                  </v-tabs>
                </div>

                <div class="d-flex justify-center">
                  <v-text-field
                    style="width: 80%; max-width: 800px"
                    variant="outlined"
                    density="compact"
                    hide-details
                    single-line
                    dense
                    v-model="searchCaller"
                    label="Search Caller"
                    prepend-inner-icon="mdi-magnify"
                    clearable
                  ></v-text-field>
                </div>
              </v-col>
            </v-row>
            <v-row style="height: 35vh; overflow-y: auto" no-gutters>
              <v-col no-gutters>
                <v-container class="ma-0 pa-0">
                  <!-- <div class="d-flex justify-end align-center">
                    <div
                      v-if="checkUserPermissions([UserRoleEnums.CEO])"
                      class="d-flex mr-4 align-center"
                    >
                      <label class="mr-2">Ignore</label>
                      <v-switch
                        hide-details
                        v-model="switchIgnore"
                        color="primary"
                        density="compact"
                      ></v-switch>
                    </div>

                    <div class="d-flex mr-4 align-center" v-if="!switchIgnore">
                      <label class="mr-2">Attached</label>
                      <v-switch
                        v-model="switchInsert"
                        hide-details
                        color="primary"
                        density="compact"
                      ></v-switch>
                    </div>
                  </div> -->

                  <v-container style="overflow-y: auto">
                    <v-row
                      v-for="(caller, index) in callerList"
                      :key="index"
                      @click="selectedCaller = caller"
                      class="caller-item pa-1 mb-1"
                      :style="{
                        backgroundColor: selectedCaller
                          ? selectedCaller.recordingId === caller.recordingId
                            ? '#bbc6d1'
                            : ''
                          : '',
                      }"
                      no-gutters
                    >
                      <v-col md="2" class="pl-3">
                        <strong>{{ formatDate(caller.callEndedAt) }}</strong>
                        <p>{{ formatTime(caller.callEndedAt) }}</p>
                      </v-col>
                      <v-col md="2" class="pl-3">
                        <!-- <p>{{caller.type? caller.type :"NO Type"}}</p> -->
                        <v-chip
                          style="height: 25px"
                          v-if="caller.type"
                          :color="getCallTypeColor(caller.type)"
                          dark
                        >
                          {{ caller.type }}
                        </v-chip>
                        <div
                          v-else
                          style="
                            background-color: #e2e2e34d;
                            color: #000;
                            width: 100px;
                            height: 25px;
                            border-radius: 16px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: 14px;
                          "
                        ></div>
                      </v-col>

                      <v-col md="2" class="pl-3">
                        <strong>{{
                          caller.contactName
                            ? caller.contactName
                            : "Unsaved Number"
                        }}</strong>
                        <p>
                          {{ caller.mobileNumber ? caller.mobileNumber : "" }}
                        </p>
                      </v-col>
                      <v-col md="6" class="d-flex align-center pr-3">
                        <v-text-field
                          bg-color="white"
                          dense
                          density="compact"
                          variant="outlined"
                          hide-details
                          :value="caller.note"
                          readonly
                        ></v-text-field>
                        <v-icon
                          class="ml-2"
                          color="green"
                          size="32px"
                          @click="handleMediaPreview"
                          >{{ "mdi-headphones" }}</v-icon
                        >
                      </v-col>
                    </v-row>
                  </v-container>
                </v-container>
              </v-col>
            </v-row>
            <v-row style="height: 3vh" no-gutters>
              <v-col>
                <div
                  style="
                    position: sticky;
                    bottom: 0;
                    z-index: 2;
                    background: white;
                    padding: 8px 12px;
                    border-top: 1px solid #e0e0e0;
                  "
                >
                  <v-row
                    style="
                      display: flex;
                      justify-content: space-between;

                      align-items: center;
                    "
                    class="main-btn-theme-class"
                  >
                    <div>
                      <v-btn
                        density="compact"
                        style="min-width: 0; padding: 0; margin: 5px"
                      >
                        <v-icon style="min-width: 0; padding: 0"
                          >mdi-tune</v-icon
                        >
                      </v-btn>

                      <v-btn
                        density="compact"
                        style="min-width: 0; padding: 0; margin: 5px"
                        @click="getCallerList"
                      >
                        <v-icon style="min-width: 0; padding: 0"
                          >mdi-refresh</v-icon
                        >
                      </v-btn>
                    </div>

                    <div
                      class="pagination"
                      style="
                        display: flex;
                        align-items: center;
                        justify-content: center;
                      "
                    >
                      <v-btn
                        variant="text"
                        @click="firstPageCaller"
                        :disabled="currentPageCaller === 1"
                      >
                        <v-icon>mdi-page-first</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="prevPageCaller"
                        :disabled="currentPageCaller === 1"
                      >
                        <v-icon>mdi-chevron-left</v-icon>
                      </v-btn>
                      <span>
                        {{ currentPageCaller }} of {{ totalPagesCaller }}</span
                      >
                      <v-btn
                        variant="text"
                        @click="nextPageCaller"
                        :disabled="currentPageCaller === totalPagesCaller"
                      >
                        <v-icon>mdi-chevron-right</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="lastPageCaller"
                        :disabled="currentPageCaller === totalPagesCaller"
                      >
                        <v-icon>mdi-page-last</v-icon>
                      </v-btn>
                    </div>
                  </v-row>
                </div>
              </v-col>
            </v-row>
            <v-divider class="my-3"></v-divider>
            <v-row
              style="flex-basis: 20%; height: 35vh"
              v-if="selectedCaller"
              no-gutters
            >
              <v-col no-gutters>
                <v-card class="selected-caller">
                  <v-card-title
                    style="height: 0; padding: 0; margin: 0"
                  ></v-card-title>

                  <v-card-text>
                    <v-row>
                      <v-col cols="6">
                        <div
                          style="min-width: 0; margin-top: 5px"
                          class="d-flex"
                        >
                          <strong style="margin-right: 10px">{{
                            selectedCaller.contactName || "Unsaved Number"
                          }}</strong>
                          <p>
                            {{
                              selectedCaller.mobileNumber || "No phone number"
                            }}
                          </p>
                        </div>

                        <!-- Note -->
                        <div style="min-width: 0; margin-top: 5px">
                          <v-text-field
                            density="compact"
                            hide-details
                            dense
                            variant="outlined"
                            :value="selectedCaller.note"
                            readonly
                          ></v-text-field>
                        </div>

                        <!-- Audio -->
                        <div style="min-width: 0; margin-top: 5px">
                          <AudioPlay
                            :audioSrc="`${apiUrl}/recording?recording=${selectedCaller.recording}`"
                            :key="audioCount"
                          />
                        </div>
                      </v-col>
                      <v-col cols="6">
                        <p style="color: red; margin-top: 5px">
                          Select Call Type
                        </p>
                        <div class="d-flex" style="margin-top: 5px; width: 85%">
                          <strong style="margin-right: 5px; margin-top: 12px"
                            >Call Type</strong
                          >
                          <v-select
                            hide-details
                            placeholder="Select Call Type"
                            variant="outlined"
                            density="compact"
                            item-title="type"
                            item-value="shortName"
                            :items="callTypes"
                            v-model="selectedCallType"
                            style="margin-top: 5px"
                          >
                          </v-select>
                        </div>
                        <v-btn
                          style="position: absolute; right: 17px; margin: 10px"
                          @click="saveCallType"
                          :disabled="!selectedCallType"
                        >
                          Save
                        </v-btn>
                      </v-col>
                    </v-row>
                    <v-divider class="my-3"></v-divider>
                    <v-row>
                      <v-col cols="12">
                        <strong style="color: #b12721"
                          >Add to Communication Trair
                        </strong>
                        <div class="d-flex align-center justify-space-between">
                          <div class="d-flex">
                            <div>
                              Property ID :

                              <span v-if="selectedProperty">
                                {{ selectedProperty.propertyId }}
                              </span>
                              <span v-else style="color: red">
                                No Property Selected
                              </span>

                              <v-btn class="ml-2" @click="drawer = true">
                                {{ selectedProperty ? "Change" : "Add" }}
                              </v-btn>
                            </div>

                            <div class="pa-3 ml-3">
                              <v-row align-content="center">
                                <v-btn-toggle
                                  :disabled="!selectedProperty"
                                  v-model="entryUserType"
                                  mandatory
                                  color="rgb(95, 158, 160)"
                                  density="compact"
                                  style="
                                    border: 1px solid;
                                    border-color: gainsboro;
                                  "
                                  variant="flat"
                                  divided
                                >
                                  <v-btn
                                    :value="CommunicationTrailStateEnums.SELLER"
                                  >
                                    Seller
                                  </v-btn>
                                  <v-btn
                                    :value="CommunicationTrailStateEnums.BUYER"
                                  >
                                    Buyer</v-btn
                                  >
                                  <v-btn
                                    :value="CommunicationTrailStateEnums.SELF"
                                  >
                                    Self
                                  </v-btn>
                                </v-btn-toggle>

                                <div
                                  class="ml-3 d-flex align-center"
                                  v-if="
                                    entryUserType ===
                                    CommunicationTrailStateEnums.BUYER
                                  "
                                >
                                  <span>
                                    {{
                                      buyersList.length != 0
                                        ? "Select Buyer"
                                        : "No Buyers"
                                    }}
                                  </span>
                                  <v-combobox
                                    v-if="buyersList.length != 0"
                                    v-model="selectedBuyerId"
                                    :items="buyersList"
                                    style="width: 250px"
                                    item-value="buyerId"
                                    item-title="displayText"
                                    class="ml-3"
                                    placeholder="No Buyer Selected"
                                    variant="outlined"
                                    dense
                                    density="compact"
                                    hide-details
                                  ></v-combobox>
                                </div>
                              </v-row>
                            </div>
                          </div>

                          <div>
                            <v-btn
                              @click="addEntryToTrail()"
                              :disabled="
                                !selectedCaller ||
                                !selectedProperty ||
                                (entryUserType ===
                                CommunicationTrailStateEnums.BUYER
                                  ? !selectedBuyerId
                                  : false)
                              "
                              >Add to Trail</v-btn
                            >
                          </div>
                        </div>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
          </v-card-text>
          <!-- <v-card-actions>
            <v-btn variant="text" @click="hadleCaller" :disabled="selectedCaller == null">OK</v-btn>
            <v-btn variant="text" @click="callerListDialog = false">Close</v-btn>
          </v-card-actions> -->
        </v-card>
      </v-col>
    </v-row>

    <v-navigation-drawer
      v-model="drawer"
      class="customNavigationDrawer"
      temporary
      location="right"
      width="500"
      style="display: flex; flex-direction: column"
      elevation="2"
    >
      <v-card>
        <v-col
          v-if="selectedCaller"
          style="border-left-style: solid; border-left-color: #c6c2c2"
        >
          <div class="pa-3">
            <v-row class="d-flex justify-end">
              <v-btn
                variant="outlined"
                density="compact"
                size="x-large"
                @click="drawer = false"
              >
                <!-- @click="selectedCaller = null; selectedProperty = null; selectedBuyerId = null"> -->
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
            <v-row class="text-h6 pb-3"> Select Property </v-row>

            <v-row class="pt-3"> Property Class </v-row>
            <!--  BDE, FRANCHISEE-->
            <v-row>
              <v-select
                :disabled="isPropertyDetailsDisabled"
                item-title="name"
                item-value="value"
                v-model="propertyClass"
                :items="[
                  { name: 'Apartment', value: PropertyTypeEnums.APARTMENT },
                  { name: 'Land', value: PropertyTypeEnums.LAND },
                  { name: 'House', value: PropertyTypeEnums.HOUSE },
                  {
                    name: 'Commercial',
                    value: PropertyTypeEnums.COMMERCIAL_PROPERTY,
                  },
                ]"
                variant="outlined"
                density="compact"
                hide-details
                dense
              ></v-select>
            </v-row>

            <v-row class="pt-3"> Select Transaction Type </v-row>

            <v-row>
              <v-select
                :disabled="isPropertyDetailsDisabled"
                item-title="name"
                item-value="value"
                v-model="transactionType"
                :items="[
                  { name: 'Rent', value: 'RENT' },
                  { name: 'Sell', value: 'SELL' },
                ]"
                variant="outlined"
                density="compact"
                hide-details
                dense
              ></v-select>
            </v-row>

            <v-row class="pt-3"> Property List </v-row>

            <v-row>
              <v-text-field
                label="Search"
                variant="outlined"
                density="compact"
                hide-details
                single-line
                v-model="searchStr"
                @keydown.enter="searchEnterClicked()"
                @click:append-inner="searchEnterClicked"
                append-inner-icon="mdi-magnify"
                dense
              ></v-text-field>
            </v-row>

            <v-row>
              <v-col style="height: 400px; overflow-y: scroll">
                <v-row
                  v-for="(item, index) in items"
                  :key="index"
                  @click="
                    selectedProperty = item;
                    entryUserType = CommunicationTrailStateEnums.SELLER;
                    drawer = false;
                  "
                >
                  <v-card
                    class="pa-2 mx-auto mt-2"
                    width="100%"
                    outlined
                    height="100px"
                    style="cursor: pointer"
                    :color="
                      selectedProperty
                        ? selectedProperty.propertyId == item.propertyId
                          ? '#b6b2b2'
                          : ''
                        : ''
                    "
                  >
                    <v-card-title>
                      <div class="d-flex justify-start align-center">
                        <div>Property ID : {{ item.propertyId }}</div>
                      </div>
                    </v-card-title>

                    <v-card-text>
                      <div>Project Name : {{ item.projectName }}</div>
                      <div>Seller Name : {{ item.sellerName }}</div>
                    </v-card-text>
                  </v-card>
                </v-row>
              </v-col>
            </v-row>

            <v-row
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
              class="main-btn-theme-class"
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
                  <v-icon style="min-width: 0; padding: 0">mdi-refresh</v-icon>
                </v-btn>
              </div>

              <div
                class="pagination"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
              >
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
            </v-row>
          </div>

          <!-- <v-row>
                  <v-btn @click="navigateToPropertyDetails">Navigate to Property Details</v-btn>
                </v-row> -->
        </v-col>
      </v-card>
    </v-navigation-drawer>
  </div>
</template>
<script>
import Service from "@/services/api.service";
import { UserRoleEnums } from "@/commons/enums";

import { mapGetters } from "vuex";
import globals from "@/globals";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapActions } from "vuex";
import {
  CommunicationTrailStateEnums,
  FilteringOperators,
  PropertyTypeEnums,
} from "@/commons/enums";
import AudioPlay from "@/components/mediaViewers/AudioPlay.vue";
import { callTypes } from "@/commons/CommonChipStyles";

export default {
  data() {
    return {
      UserRoleEnums,
      callTypes,
      callerListDialog: false,
      tab: 0,
      callerList: [
        // {
        //   name: "madushan",
        //   phone: "0756432788",
        //   note: "this is the call recordoing of madushan",
        // },
        // {
        //   name: "dasun",
        //   phone: "0777862788",
        //   note: "this is the call recordoing of dasun",
        // },
        // {
        //   name: "kalum",
        //   phone: "0787862788",
        //   note: "this is the call recordoing of kalum",
        // },
        // {
        //   name: "",
        //   phone: "077868700",
        //   note: "this is the call recordoing of Unkonwn",
        // },
      ],
      selectedCaller: null,
      searchCaller: null,
      switchIgnore: false,
      switchInsert: false,
      audioCount: 0,

      totalCount: 0,
      currentPage: 1,
      itemsPerPage: 6,

      totalCountCaller: 0,
      currentPageCaller: 1,
      itemsPerPageCaller: 10,
      loading: false,
      items: [],

      selectedBuyerId: null,
      buyersList: [],

      transactionType: "RENT",
      propertyClass: PropertyTypeEnums.APARTMENT,
      searchStr: null,
      PropertyTypeEnums,

      selectedProperty: null,
      actionTimeAt: null,

      entryUserType: CommunicationTrailStateEnums.SELLER,
      CommunicationTrailStateEnums,

      attachments: [],
      selectedCallType: null,

      drawer: false,
    };
  },

  components: {
    AudioPlay,
  },
  mounted() {
    this.getCallerList();
    this.getListData(this.propertyClass);
    if (!this.getUser.roles.includes(UserRoleEnums.CEO)) {
      this.transactionType = this.getUserDetails.transactionType;
      this.propertyClass = this.getUserDetails.propertyClass;
    }
  },
  watch: {
    // switchIgnore(newValue, oldValue) {
    //   if (newValue !== oldValue) {
    //     this.getCallerList();
    //     this.selectedCaller = null;
    //   }
    // },

    // switchInsert(newValue, oldValue) {
    //   if (newValue !== oldValue) {
    //     this.getCallerList();
    //     this.selectedCaller = null;
    //   }
    // },

    tab(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.currentPageCaller = 1;
        this.getCallerList();
        this.selectedCaller = null;
      }
    },

    searchCaller(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.currentPageCaller = 1;
        this.getCallerList();
        this.selectedCaller = null;
      }
    },
    selectedCaller(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.audioCount++;
        this.selectedCallType = newValue?.type || null;
        // this.$nextTick(() => {
        //   const audioElement = this.$refs.dialogAudioPlayer;
        //   if (audioElement) {
        //     audioElement.load();
        //   }
        // });
      }
    },

    entryUserType(newValue, oldValue) {
      if (newValue !== oldValue) {
        if (newValue === CommunicationTrailStateEnums.BUYER) {
          this.getPopertyBuyerList();
        }
      }
    },
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    filteredCallers() {
      if (!this.searchCaller) return this.callerList;
      const query = this.searchCaller.toLowerCase();
      return this.callerList.filter(
        (caller) =>
          caller.contactName?.toLowerCase().includes(query) ||
          caller.mobileNumber?.toLowerCase().includes(query)
      );
    },
    apiUrl() {
      return globals.API_URL; // Now used inside computed
    },
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    totalPagesCaller() {
      return Math.ceil(this.totalCountCaller / this.itemsPerPageCaller);
    },

    isPropertyDetailsDisabled() {
      if (this.getUser.roles.includes(UserRoleEnums.CEO)) {
        return false;
      } else if (
        this.getUser.roles.includes(UserRoleEnums.BDE) ||
        this.getUser.roles.includes(UserRoleEnums.FRANCHISEE)
      ) {
        return true;
      } else {
        return true;
      }
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    getCallerList() {
      const filterData = [];
      if (this.tab == 0) {
        filterData.push({
          property: "ignored",
          value: false,
          operator: "EQUAL",
        });
      } else if (this.tab == 1) {
        filterData.push({
          property: "ignored",
          value: false,
          operator: "EQUAL",
        });
        filterData.push({
          property: "attached",
          value: false,
          operator: "EQUAL",
          groupingOperator: "AND",
        });
      } else {
        filterData.push({
          property: "ignored",
          value: true,
          operator: "EQUAL",
        });
      }
      if (this.searchCaller) {
        filterData.push({
          property: "note",
          value: this.searchCaller,
          operator: "CONTAINS",
          groupingOperator: "AND",
          group: "search",
        });
        filterData.push({
          property: "mobileNumbe",
          value: this.searchCaller,
          operator: "CONTAINS",
          groupingOperator: "OR",
          group: "search",
        });
        filterData.push({
          property: "contactName",
          value: this.searchCaller,
          operator: "CONTAINS",
          groupingOperator: "OR",
          group: "search",
        });
      }

      const options = {
        id: this.getUser.roles[0] === "FRANCHISEE" ? this.getUser.id : "ALL",
        data: {
          skip: (this.currentPageCaller - 1) * this.itemsPerPageCaller, // 1-> 0-10 , 2-> 10-20
          limit: this.itemsPerPageCaller,
          // filterData: [
          //   {
          //     property: "ignored",
          //     value: this.switchIgnore ,
          //     operator: "EQUAL",
          //   },
          //   {
          //     property: "attached",
          //     value: this.switchInsert,
          //     operator: "EQUAL",
          //     groupingOperator: "AND",
          //   },
          // ],

          filterData: filterData,
        },
      };
      Service.getCallerList(
        options,
        (response) => {
          this.callerList = response.data;
          // this.callerList = [...this.callerList , ...response.data]
          this.callerListDialog = true;
        },
        (error) => {
          console.log(error);
        }
      );
      Service.getCallerCount(
        options,
        (response) => {
          this.totalCountCaller = response.data.count;
        },
        (error) => {
          console.log(error);
        }
      );
    },

    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },

    handleMediaPreview() {
      console.log("handleMediaPreview");

      // Play the audio immediately when clicked
      this.$nextTick(() => {
        const audioElement = this.$refs.dialogAudioPlayer;
        if (audioElement) {
          audioElement.play();
        }
      });

      // this.mediaPreviewDialog = true;
    },
    getCallRecording() {
      console.log("getCallRecording");
      const options = {
        id: this.selectedCaller.recording,
        responseType: "blob",
      };

      Service.getCallRecording(
        options,
        (response) => {
          // Convert response data to a Blob
          let blob = new Blob([response.data], { type: "audio/mp3" });

          // Convert Blob to a File
          let file = new File([blob], "" + this.selectedCaller.recording, {
            type: "audio/mp3",
          });
          this.selectedCaller.recordingFile = file;
          // this.action.selectedCaller = this.selectedCaller;

          console.log("getCallRecording", this.selectedCaller.recordingFile);
          this.uploadImage(this.selectedCaller.recordingFile, "audio");
        },
        (error) => {
          console.error("getCallRecording - ", error);
        }
      );
    },

    addEntryToTrail() {
      console.log("addEntryToTrail", this.selectedCaller);
      this.getCallRecording();
    },

    addCommunicationTrail() {
      // this.uploadImage(this.selectedCaller.recordingFile, "audio");
      console.log("addCommunicationTrail");
      console.log(this.selectedProperty);
      this.actionTimeAt = Math.floor(new Date().getTime() / 1000);

      if (this.attachments.length > 0) {
        this.actionTimeAt =
          this.selectedCaller.callEndedAt - this.selectedCaller.callDuration;
      }

      this.setProcessing(true);
      const options = {
        data: {
          propertyId: this.selectedProperty.pid,
          type: this.entryUserType,
          ownerId:
            this.entryUserType === CommunicationTrailStateEnums.SELLER
              ? this.selectedProperty.sellerId
              : this.entryUserType === CommunicationTrailStateEnums.BUYER
              ? this.selectedBuyerId.buyerId
              : "1234",
          ownerName:
            this.entryUserType === CommunicationTrailStateEnums.SELLER
              ? this.selectedProperty.sellerName
              : this.entryUserType === CommunicationTrailStateEnums.BUYER
              ? this.selectedBuyerId.displayText.split(" - ")[0]
              : "1234",
          action: "Call Recording",
          comment: this.selectedCaller.note,
          actionAt: this.actionTimeAt,
          attachments: this.attachments,
        },
      };
      console.log(options.data);
      this.setProcessing(false);

      this.Alert.success("Added to Communication Trail", false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          // this.getCommunicationTrailsCount();
          this.setProcessing(false);
          this.attachments = [];
          this.selectedCaller = null;
          this.selectedProperty = null;
          this.selectedBuyerId = null;
          this.entryUserType = CommunicationTrailStateEnums.SELLER;
          this.resetFilter();
          this.getCallerList();
        },
        (error) => {
          console.log(error);

          this.setProcessing(false);
        }
      );
    },

    navigateToPropertyDetails() {
      console.log("SELECTED CALLER", this.selectedCaller);
      window.sessionStorage.setItem(
        "selectedCaller",
        JSON.stringify(this.selectedCaller)
      );
      this.$router.push({
        path:
          "/properties/" +
          "460cbb41-74a4-4646-a420-840be4bff986" +
          "/APARTMENT",
        query: {
          last: "p_d",
          recording: this.selectedCaller.recording,
          agentId: this.selectedCaller.agentId,
        },
      });
    },

    uploadImage(image, mediaType) {
      console.log("uploadImage", image);
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", image.name.slice(0, 17) + "...");
      formData.append("description", "sample description");
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", mediaType);
      }
      formData.append("type", "COM_TRAIL_DOC");
      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;

            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();

            this.attachments.push(obj);
            // console.log(this.attachments);
            this.setProcessing(false);
            // obj = {};
            console.log("upload Completed");
            this.updateRecordingSate();
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "createDocument - Something went wrong !",
            true
          );
        }
      );
    },

    updateRecordingSate() {
      console.log("updateRecordingSate");
      const options = {
        id: this.selectedCaller.recordingId,
        data: {
          attach: true,
          type: this.selectedCaller.type ? this.selectedCaller.type : "",
        },
      };

      Service.updateRecodingState(
        options,
        (response) => {
          response;
          console.log("updateRecodingState - response", response);
          this.addCommunicationTrail();
        },
        (error) => {
          console.log("updateRecodingState - error", error);
        }
      );
    },

    getPopertyBuyerList() {
      // console.log("hiii");

      const options = {
        id: this.selectedProperty.pid,
        data: {},
      };

      Service.getPopertiBuyerList(
        options,
        (response) => {
          const buyers = [];

          response.data.forEach((element) => {
            buyers.push({
              buyerId: element.buyerId,
              displayText: `${element.fullName} - ${element.mobileNumber}`,
            });
          });

          this.buyersList = buyers;

          console.log("buyerList", typeof this.buyersList, response.data);
        },
        (error) => {
          console.log(error);
        }
      );
    },
    formatTime(timestamp) {
      return CommonFunctions.getReadableTime(timestamp);
    },
    formatDate(timestamp) {
      return CommonFunctions.getReadableDate(timestamp);
    },
    searchEnterClicked() {
      this.currentPage = 1;
      this.getListData(this.propertyClass);
    },

    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getListData(this.propertyClass);
      }
    },

    lastPage() {
      this.currentPage = this.totalPages;
      this.getListData(this.propertyClass);
    },

    firstPage() {
      this.currentPage = 1;
      this.getListData(this.propertyClass);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getListData(this.propertyClass);
      }
    },
    nextPageCaller() {
      if (this.currentPageCaller < this.totalPagesCaller) {
        this.currentPageCaller++;
        this.getCallerList();
      }
    },

    lastPageCaller() {
      this.currentPageCaller = this.totalPagesCaller;
      this.getCallerList();
    },

    firstPageCaller() {
      this.currentPageCaller = 1;
      this.getCallerList();
    },
    prevPageCaller() {
      if (this.currentPageCaller > 1) {
        this.currentPageCaller--;
        this.getCallerList();
      }
    },
    reloadList() {
      this.getListData(this.propertyClass);
    },

    resetFilter() {
      this.currentPage = 1;
      this.searchStr = "";
      this.transactionType = "";
      this.propertyClass = PropertyTypeEnums.APARTMENT;
      this.getListData(this.propertyClass);
    },

    getListData(tabValue) {
      switch (tabValue) {
        case PropertyTypeEnums.APARTMENT:
          this.getApartmentsCount();
          this.getApartmentsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.LAND:
          this.getLandsCount();
          this.getLandsList(this.currentPage, this.itemsPerPage);
          break;
        case PropertyTypeEnums.COMMERCIAL_PROPERTY:
          break;
        case PropertyTypeEnums.HOUSE:
          this.getHousesCount();
          this.getHousesList(this.currentPage, this.itemsPerPage);
          break;

        default:
          break;
      }
    },

    getApartmentsCount() {
      var options = {
        data: {
          filterData: [
            {
              property: "rentOrSell",
              value: this.transactionType,
              operator: FilteringOperators.STRING_EQUAL,
              group: "rentOrSell",
            },
            // {
            //   property: "rentOrSell",
            //   value: "BOTH",
            //   operator: FilteringOperators.STRING_EQUAL,
            //   groupingOperator: "OR",
            //   group: "rentOrSell",
            // },

            {
              property: "propertyId",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              group: "search",
              groupingOperator: "OR",
            },
            {
              property: "sellerName",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "projectName",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "locationCity",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
          ],
        },
      };

      Service.getApartmentsCount(
        options,
        (response) => {
          // console.log("response", response);
          this.totalCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },

    getApartmentsList(currentPage, itemsPerPage) {
      FilteringOperators;
      this.loading = true;
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "rentOrSell",
              value: this.transactionType,
              operator: FilteringOperators.STRING_EQUAL,
              group: "rentOrSell",
            },
            // {
            //   property: "rentOrSell",
            //   value: "BOTH",
            //   operator: FilteringOperators.STRING_EQUAL,
            //   groupingOperator: "OR",
            //   group: "rentOrSell",
            // },
            // {
            //   property: "propertyClass",
            //   value: this.propertyClass,
            //   operator: FilteringOperators.STRING_EQUAL,
            //   group: "propertyClass",
            // },
            {
              property: "propertyId",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              group: "search",
              groupingOperator: "AND",
            },
            {
              property: "sellerName",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "projectName",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
            {
              property: "locationCity",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "OR",
              group: "search",
            },
          ],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getApartmentsList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(true);
          // await this.processItems();
          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },

    getLandsCount() {
      var options = {
        data: {
          filterData: [
            {
              property: "p.rentOrSell",
              value: this.transactionType,
              operator: FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND",
            },
            {
              property: "p.propertyId",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "AND",
            },
            {
              property: "s.fullName",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "AND",
            },

            {
              property: "l.addressTown",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "AND",
              group: "search",
            },
          ],
        },
      };

      Service.getLandsCount(
        options,
        (response) => {
          // console.log("response", response);
          this.totalCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },

    getLandsList(currentPage, itemsPerPage) {
      this.setProcessing(true);
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          orderFields: ["p.createdAt desc"],
          filterData: [
            {
              property: "p.rentOrSell",
              value: this.transactionType,
              operator: FilteringOperators.STRING_EQUAL,
              groupingOperator: "AND",
            },
            {
              property: "p.propertyId",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "AND",
            },
            {
              property: "s.fullName",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "AND",
            },

            {
              property: "l.addressTown",
              value: this.searchStr,
              operator: FilteringOperators.CONTAINS,
              groupingOperator: "AND",
              group: "search",
            },
          ],
        },
      };

      Service.getLandsList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;
          this.setProcessing(false);
        },
        (error) => {
          console.log("error", error);
          this.setProcessing(false);
        }
      );
    },
    saveCallType() {
      const options = {
        id: this.selectedCaller.recordingId,
        data: {
          attach: this.selectedCaller.attached,
          type: this.selectedCallType,
        },
      };

      Service.updateRecodingState(
        options,
        (response) => {
          response;
          console.log("updateRecodingType - response", response);
          this.getCallerList();
          this.selectedCaller.type = this.selectedCallType;
        },
        (error) => {
          console.log("updateRecodingType  - error", error);
        }
      );
    },

    getHousesCount() {
      var options = {
        data: {
          filterData: [],
        },
      };

      options.data.filterData = [
        {
          property: "p.rentOrSell",
          value: this.transactionType,
          operator: FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyId",
          value: this.searchStr,
          operator: FilteringOperators.CONTAINS,
          groupingOperator: "AND",
        },
        {
          property: "s.fullName",
          value: this.searchStr,
          operator: FilteringOperators.CONTAINS,
          groupingOperator: "AND",
        },

        {
          property: "h.addressTown",
          value: this.searchStr,
          operator: FilteringOperators.CONTAINS,
          groupingOperator: "AND",
          group: "search",
        },
      ];

      Service.getHousesCount(
        options,
        (response) => {
          // console.log("response", response);
          this.totalCount = response.data.count;
        },
        (error) => {
          console.log("error", error);
        }
      );
    },

    getHousesList(currentPage, itemsPerPage) {
      this.loading = true;
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["p.createdAt desc"],
        },
      };

      options.data.filterData = [
        {
          property: "p.rentOrSell",
          value: this.transactionType,
          operator: FilteringOperators.STRING_EQUAL,
          groupingOperator: "AND",
        },
        {
          property: "p.propertyId",
          value: this.searchStr,
          operator: FilteringOperators.CONTAINS,
          groupingOperator: "AND",
        },
        {
          property: "s.fullName",
          value: this.searchStr,
          operator: FilteringOperators.CONTAINS,
          groupingOperator: "AND",
        },

        {
          property: "h.addressTown",
          value: this.searchStr,
          operator: FilteringOperators.CONTAINS,
          groupingOperator: "AND",
          group: "search",
        },
      ];

      Service.getHousesList(
        options,
        async (response) => {
          // console.log("response", response);
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
          }
          this.items = response.data;

          this.setProcessing(false);
          this.loading = false;
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    getCallTypeColor(shortName) {
      const type = this.callTypes.find((item) => item.shortName === shortName);
      return type?.color || "#607D8B"; // optional chaining with fallback
    },
  },
};
</script>
<style scoped>
.selected-caller-background {
  background-color: #bbc6d1 !important;
  /* Vuetify primary blue */
  color: black;
}

.caller-item {
  padding: 3px;
  cursor: pointer;
  transition: background-color 0.3s ease-in-out;

  border-bottom: 1px solid;

  display: flex;
  align-items: center;
  background-color: weight;
}

.caller-item-selected {
  background-color: #f0f0f0;
}

.custom-tabs {
  max-width: 400px;
  width: 100%;
}

.custom-tab {
  color: #666;
  font-weight: 500;
  min-width: unset;
  border-bottom: 1px solid #ccc;
}

.custom-tab.active {
  color: #b12721;
  font-weight: 600;
}
</style>

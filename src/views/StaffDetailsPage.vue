<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-3">
        <v-row
          class="rowContainerWrapper pb-2"
          style="
            display: flex;
            flex: 0;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="display: flex; align-items: center">
            <v-icon
              class="mr-3 pa-4 main-txt-color-class main-border-color-class"
              @click="goToStaffPage"
              size="30"
              style="border-radius: 8px"
            >
              mdi-chevron-left
            </v-icon>
            <div
              style="font-size: 23px; font-weight: bold"
              class="main-txt-color-class"
            >
              Staff Member Details
            </div>
          </div>
          <div>
            <v-btn
              @click="editStaff"
              class="main-btn-theme-class"
              variant="outlined"
              style="font-weight: 600; display: flex; background-color: white"
            >
              <v-icon class="mr-3">mdi-pencil</v-icon>
              Edit Staff Member
            </v-btn>
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="pa-0" style="display: flex; flex-direction: column">
            <div
              class="main-v-card-border-color-class"
              style="border-radius: 10px; background-color: white"
            >
              <v-row
                class="rowContainerWrapper"
                style="
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  flex: 0;
                "
              >
                <div
                  style="font-weight: bold"
                  class="px-3 pt-3"
                  :class="!showDetails ? 'pb-3' : ''"
                >
                  Staff Member Information
                </div>
                <v-icon
                  v-if="showDetails"
                  style="border-radius: 5px; cursor: pointer"
                  size="30"
                  @click="toggleDetails"
                  class="pr-3"
                  >mdi-chevron-up</v-icon
                >
                <v-icon
                  v-if="!showDetails"
                  style="border-radius: 5px; cursor: pointer"
                  size="30"
                  class="pr-3"
                  @click="toggleDetails"
                  >mdi-chevron-down</v-icon
                >
              </v-row>
              <div v-if="showDetails" style="flex: 0">
                <v-row class="rowContainerWrapper">
                  <v-col cols="3">
                    <div style="display: flex; gap: 3%; align-items: center">
                      <div class="info-header">Name :</div>
                      <div class="info-text">
                        {{ staffObj.fullName ? staffObj.fullName : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Email :</div>
                      <div class="info-text">
                        {{ staffObj.email ? staffObj.email : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Mobile Number :</div>
                      <div class="info-text">
                        {{
                          staffObj.mobileNumber ? staffObj.mobileNumber : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Whatsapp Number :</div>
                      <div class="info-text">
                        {{
                          staffObj.whatsAppNumber
                            ? staffObj.whatsAppNumber
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Address :</div>
                      <div class="info-text">
                        {{ staffObj.address ? staffObj.address : "---" }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Property Class :</div>
                      <div class="info-text">
                        {{
                          staffObj.propertyClass
                            ? staffObj.propertyClass
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">Transaction Type :</div>
                      <div class="info-text">
                        {{
                          staffObj.transactionType
                            ? staffObj.transactionType
                            : "---"
                        }}
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="3">
                    <div
                      style="
                        display: flex;
                        gap: 3%;
                        align-items: center;
                        flex-wrap: wrap;
                      "
                    >
                      <div class="info-header">NIC / Passport Number :</div>
                      <div
                        class="info-text"
                        style="
                          display: flex;
                          justify-content: space-between;
                          flex-wrap: wrap;
                          align-items: center;
                          flex: 1 0 auto;
                        "
                      >
                        {{ staffObj.idNumber ? staffObj.idNumber : "---" }}
                        <div
                          :disabled="loadingData"
                          style="
                            cursor: pointer;
                            text-decoration: underline;
                            color: #366bfd;
                            font-size: 14px;
                          "
                        >
                          view
                        </div>
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </div>
            </div>
            <v-row
              class="rowContainerWrapper pb-2 px-3 my-2 main-v-card-border-color-class align-center"
              style="
                padding-top: 5px;
                font-weight: bold;
                flex: 0;
                border-radius: 10px;
                background-color: white;
              "
            >
              State
              <div
                style="font-size: 15px; border-radius: 20px; width: 140px"
                class="pa-2 ma-4 ready-to-sell-status-preview align-center justify-center"
              >
                <v-icon>mdi-circle-small</v-icon>
                Ready to Sell
              </div>
              <v-btn color="white" class="pl-8 pr-8 ma-4" @click.stop="showStateChangeDrawer = !showStateChangeDrawer">Change </v-btn>
            </v-row>
            <v-row
              class="rowContainerWrapper pb-2 px-3 my-2 main-v-card-border-color-class"
              style="
                padding-top: 5px;
                font-weight: bold;
                flex: 0;
                border-radius: 10px;
                background-color: white;
              "
            >
              Property list
            </v-row>
            <v-row class="rowContainerWrapper">
              <div
                style="
                  display: flex;
                  flex-direction: column;
                  flex: 1 0 auto;
                  width: 100%;
                  border-radius: 10px;
                "
                class="main-v-card-border-color-class list-wrapper-background-color"
              >
                <!-- <div
          style="display: grid; grid-template-columns: 50% 50%"
          class="px-3 pt-4"
        >
          <div
            style="font-size: 20px; font-weight: 600"
            class="v-card-content-txt-color"
          >
            Manage Sellers
          </div>
          <div
            style="display: flex; gap: 5px; align-items: center"
            class="v-card-content-txt-color"
          >
            <v-date-input
              v-model="date1"
              label="Select a date"
              prepend-icon=""
              variant="solo"
              density="compact"
              append-inner-icon="$calendar"
              hide-details
              :hide-actions="true"
              class="v-card-calendar-border"
              style="font-weight: bold; border-radius: 5px"
              @update:modelValue="dateInputChanged('From', date1)"
            ></v-date-input>
            <div style="color: black">to</div>

            <v-date-input
              v-model="date2"
              label="Select a date"
              prepend-icon=""
              append-inner-icon="$calendar"
              variant="solo"
              density="compact"
              hide-details
              :hide-actions="true"
              class="v-card-calendar-border"
              style="font-weight: bold; border-radius: 5px"
              @update:modelValue="dateInputChanged('To', date2)"
            ></v-date-input>
          </div>
        </div> -->
                <div
                  class="pb-4 px-3 pt-2"
                  style="
                    display: flex;
                    justify-content: center;
                    align-items: center;
                  "
                >
                  <!-- <v-btn
                    class="pa-3 main-btn-theme-class"
                    variant="outlined"
                    style="
                      font-weight: 600;
                      display: flex;
                      background-color: white;
                    "
                  >
                    <v-icon class="mr-3">mdi-plus-box</v-icon>
                    Add New Property
                  </v-btn> -->
                  <div
                    class="mt-2"
                    style="
                      border: 2px solid #cbcbcb;
                      border-radius: 10px;
                      width: 60%;
                    "
                  >
                    <div
                      style="
                        display: flex;
                        flex-direction: row;
                        border-radius: 5px;
                        background-color: white;
                        width: 100%;
                        border-radius: 10px;
                      "
                      class="pa-2 v-card-content-txt-color"
                    >
                      <div
                        class="pr-2"
                        style="
                          border-right: 1px solid #cbcbcb;
                          display: flex;
                          align-items: center;
                        "
                      >
                        <div
                          style="
                            display: flex;
                            align-items: center;
                            font-weight: 700;
                          "
                          variant="text"
                        >
                          <v-icon style="color: #0b2f74" class="pr-2"
                            >mdi-filter-outline</v-icon
                          >Filter by
                        </div>
                      </div>
                      <div class="px-2" style="border-right: 1px solid #cbcbcb">
                        <v-select
                          :items="statuses"
                          min-width="130"
                          variant="plain"
                          density="compact"
                          hide-details
                          label="State"
                          v-model="filteredStatus"
                          @update:modelValue="filterStatusValueChanged"
                        ></v-select>
                      </div>

                      <div
                        class="px-2"
                        style="border-right: 1px solid #cbcbcb; flex: 1 0 auto"
                      >
                        <v-text-field
                          variant="plain"
                          density="compact"
                          hide-details
                          v-model="searchStr"
                          @keydown.enter="searchEnterClicked"
                          @click:append-inner="searchEnterClicked"
                          placeholder="Name | Whatsapp Number | Mobile Number | Email"
                          append-inner-icon="mdi-magnify"
                        >
                        </v-text-field>
                      </div>
                      <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                                <v-select min-width="130" variant="plain" density="compact" hide-details
                                    label="Type"></v-select>
                            </div> -->
                      <div
                        class="pl-2"
                        style="display: flex; align-items: center"
                      >
                        <v-btn
                          style="color: #ea0234; font-weight: 700"
                          variant="text"
                          @click="resetFilter"
                          ><v-icon style="color: #ea0234" class="pr-2"
                            >mdi-replay</v-icon
                          >Reset Filter</v-btn
                        >
                      </div>
                    </div>
                  </div>
                </div>
                <!-- <div> -->

                <!-- </div> -->
                <!-- <v-row class="rowContainerWrapper pr-4 pb-4"> -->
                <v-card
                  variant="outlined"
                  color="#cbcbcb"
                  style="
                    background-color: white;
                    display: flex;
                    flex-direction: column;
                    flex: 1 0 auto;
                  "
                  class="mx-3"
                  rounded="lg"
                >
                  <div
                    style="
                      display: flex;
                      flex-direction: column;
                      flex: 1 0 auto;
                    "
                    class="main-txt-color-class"
                  >
                    <v-data-table
                      style="flex: 1 0 auto; overflow-y: auto; height: 200px"
                      :headers="headers"
                      :loading="loading"
                      :items="items"
                      :fixed-header="true"
                      item-value="adGroupID"
                      :items-per-page="itemsPerPage"
                      class="custom-table"
                      @click:row="openSelectedRowDialog"
                      hide-default-footer
                    >
                    </v-data-table>

                    <!-- <v-row> -->
                  </div>
                </v-card>
                <div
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
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
  <StateChangeDrawer :showStateChangeDrawer="showStateChangeDrawer"/>
</template>

<script>
import EventBus from "../commons/EventBus";
import { mapActions } from "vuex";
import Service from "@/services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
import StateChangeDrawer from "@/components/StateChangeDrawer.vue"

export default {
  data() {
    return {
      statuses: ["DRAFT", "RUNNING", "APPROVED"],
      filteredStatus: null,
      staffId: null,
      staffObj: {
        staffId: "",
        fullName: "",
        email: "",
        mobileNumber: "",
        whatsAppNumber: "",
        address: "",
        idNumber: "",
        propertyClass: "",
        transactionType: "",
        status: "",
        createdAt: 0,
        updatedAt: 0,
        allocateAreas: [],
        documents: [],
      },

      headers: [
        { title: "Date", key: "createdAtReadable" },
        {
          title: "Property Class",
          key: "propertyClass",
          minWidth: "150px",
        },
        {
          title: "Transaction Type",
          key: "rentOrSell",
          minWidth: "150px",
        },
        {
          title: "Area / City",
          key: "city",
          minWidth: "150px",
        },
        {
          title: "State",
          key: "state",
          minWidth: "150px",
        },
        // {
        //   title: "Last Com. Trail Note",
        //   key: "lastCom.TrailNote",
        //   minWidth: "150px",
        // },
      ],
      itemsPerPage: 10,
      loading: false,
      loadingData: false,
      items: [],
      currentPage: 1,
      drawer: null,
      showDetails: true,
      searchStr: "",
      totalCount: 0,
      
      showStateChangeDrawer: false,
    };
  },

  components: {
    StateChangeDrawer
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
  },

  created() {
    let staffId = this.$route.params.id;

    if (staffId && staffId !== "x") {
      this.staffId = staffId;
      this.getStaff();
    } else {
      EventBus.emit("showToast", {
        type: "error",
        message: "Agent ID not found",
        toastId: "00001",
      });
    }
  },

  methods: {
    ...mapActions(["setProcessing"]),
    searchEnterClicked() {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.searchStr = "";
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    firstPage() {
      this.currentPage = 1;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
        this.getPropertiesCount();
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getPropertiesCount();
        this.getPropertiesList(this.currentPage, this.itemsPerPage);
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getPropertiesCount();
      this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    filterStatusValueChanged() {
      // this.getPropertiesCount();
      // this.getPropertiesList(this.currentPage, this.itemsPerPage);
    },
    editStaff() {
      this.$router.push("/staff/modify/" + this.$route.params.id);
    },
    openSelectedRowDialog(item) {
      console.log(item);
    },
    goToStaffPage() {
      this.$router.push("/staff");
    },
    getStaff() {
      this.setProcessing(true);
      this.loadingData = true;
      const options = {
        id: this.staffId,
        data: {},
      };

      Service.getStaff(
        options,
        (response) => {
          this.loadingData = false;
          this.staffObj = response.data;
          this.setProcessing(false);
          this.getPropertiesCount();
          this.getPropertiesList(this.currentPage, this.itemsPerPage);
        },
        (error) => {
          this.loadingData = false;
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },
    getPropertiesCount() {
      var options = {
        data: {
          filterData: [],
        },
      };

      if (this.staffObj.transactionType == "RENT") {
        options.data.filterData.push({
          property: "rentAgentId",
          value: this.staffId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      } else if (this.staffObj.transactionType == "SELL") {
        options.data.filterData.push({
          property: "sellAgentId",
          value: this.staffId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      }

      Service.getPropertiesCount(
        options,
        (response) => {
          this.totalCount = response.data.count;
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

    getPropertiesList(currentPage, itemsPerPage) {
      this.loading = true;
      var options = {
        data: {
          skip: (currentPage - 1) * itemsPerPage, // 1-> 0-10 , 2-> 10-20
          limit: itemsPerPage,
          descending: false,
          filterData: [],
          orderFields: ["createdAt desc"],
        },
      };

      if (this.staffObj.transactionType == "RENT") {
        options.data.filterData.push({
          property: "rentAgentId",
          value: this.staffId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      } else if (this.staffObj.transactionType == "SELL") {
        options.data.filterData.push({
          property: "sellAgentId",
          value: this.staffId,
          operator: this.FilteringOperators.STRING_EQUAL,
        });
      }

      Service.getPropertiesList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
            });
          }
          this.items = response.data;
          this.loading = false;
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
          console.log("error", error);
          this.loading = false;
        }
      );
    },
    closeNaviationDrawer() {
      this.drawer = false;
    },
    toggleDetails() {
      this.showDetails = !this.showDetails;
    },
  },
};
</script>

<style scoped>
.Header {
  font-size: 24px;
  font-weight: bold;
}

.info-header {
  font-size: 12px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}

.v-navigation-drawer__content {
  display: flex !important;
  flex-direction: column !important;
  flex: 1 !important;
}
</style>

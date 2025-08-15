<template>
  <v-row class="mx-0 mb-0">
    <v-col class="pa-0" style="display: flex; flex-direction: column">
      <div
        class="main-v-card-border-color-class"
        style="border-radius: 10px; background-color: white"
      >
        <div style="flex: 0">
          <v-row class="rowContainerWrapper">
            <v-col cols="3" class="pb-0">
              <div style="display: flex; gap: 3%; align-items: center">
                <div class="info-header">Property Category :</div>
                <div class="info-text">
                  {{
                    requirementObj.propertyClass
                      ? requirementObj.propertyClass
                      : "---"
                  }}
                </div>
              </div>
            </v-col>
            <v-col cols="3" class="pb-0">
              <div style="display: flex; gap: 3%; align-items: center">
                <div class="info-header">Sales Division :</div>
                <div class="info-text">
                  {{
                    requirementObj.transactionType
                      ? requirementObj.transactionType
                      : "---"
                  }}
                </div>
              </div>
            </v-col>
            <!-- <v-col cols="3" class="pb-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Locations :</div>
                <div class="info-text">
                  {{ requirementObj.email ? requirementObj.email : "---" }}
                </div>
              </div>
            </v-col> -->
            <v-col cols="3" class="pb-0">
              <v-row
              class="mx-0 mb-0 mt-1"
            >
              <v-btn
                variant="outlined"
                @click="openBuyerRequirmentsDialog"
                density="compact"
                >View</v-btn
              >
            </v-row>
             </v-col>
            <!-- <v-col cols="3" class="pb-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Budget :</div>
                <div class="info-text">
                  {{
                    requirementObj.budgetFilter
                      ? requirementObj.budgetMin && requirementObj.budgetMax
                        ? "Min: " +
                          getWithCommas(requirementObj.budgetMin) +
                          " - Max: " +
                          getWithCommas(requirementObj.budgetMax)
                        : requirementObj.budgetMin
                        ? "Min: " + getWithCommas(requirementObj.budgetMin)
                        : requirementObj.budgetMax
                        ? "Min: " + getWithCommas(requirementObj.budgetMax)
                        : "---"
                      : "---"
                  }}
                </div>
              </div>
            </v-col> -->
            <!-- <v-col cols="3" class="pb-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Preferred Project :</div>
                <div class="info-text">
                  {{
                    requirementObj.projectName
                      ? requirementObj.projectName
                      : "---"
                  }}
                </div>
              </div>
            </v-col> -->
            <!-- <v-col cols="3" class="pb-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">No of Rooms :</div>
                <div class="info-text">
                  {{
                    requirementObj.noOfRoomsFilter
                      ? requirementObj.noOfRooms
                      : "---"
                  }}
                </div>
              </div>
            </v-col> -->
            <!-- <v-col cols="3" class="pb-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Square feet area :</div>
                <div class="info-text">
                  {{
                    requirementObj.sqftAreaFilter
                      ? requirementObj.sqftAreaMin +
                        " ft - " +
                        requirementObj.sqftAreaMax +
                        " ft"
                      : "---"
                  }}
                </div>
              </div>
            </v-col> -->
            <!-- <v-col cols="3" class="pb-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">No of Parkings :</div>
                <div class="info-text">
                  {{
                    requirementObj.noOfParkingsFilter
                      ? requirementObj.noOfParkings
                      : "---"
                  }}
                </div>
              </div>
            </v-col> -->
            <!-- <v-col cols="3" class="pb-0">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Furnishing :</div>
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
                  {{
                    requirementObj.furnishing
                      ? requirementObj.furnishing.length > 0
                        ? requirementObj.furnishing.join(",")
                        : "---"
                      : "---"
                  }} -->
                  <!-- <div
                          :disabled="loadingData"
                          style="
                            cursor: pointer;
                            text-decoration: underline;
                            color: #366bfd;
                            font-size: 14px;
                          "
                        >
                          view
                        </div> -->
                <!-- </div>
              </div>
            </v-col> -->

             <v-col cols="3">
              <v-btn @click="openRecordings" style="height: 28px">
                Call Recordings : {{ requirementObj.attachments?.length }}
              </v-btn>
            </v-col>
        
           
          </v-row>
           <v-row class="rowContainerWrapper mt-n4">
                 <v-col cols="3" class="pb-0">
              <div style="display: flex; gap: 3%; align-items: center">
                <div class="info-header">Created At :</div>
                <div class="info-text">
                  {{
                    requirementObj.createdAt
                      ? getReadableDateTime(requirementObj.createdAt)
                      : "---"
                  }}
                </div>
              </div>
            </v-col>
                       <v-col cols="3" class="pb-0">
              <div style="display: flex; gap: 3%; align-items: center">
                <div class="info-header">Updated At :</div>
                <div class="info-text">
                  {{
                    requirementObj.updatedAt
                      ? getReadableDateTime(requirementObj.updatedAt)
                      : "---"
                  }}
                </div>
              </div>
            </v-col>


          </v-row>
          <v-row class="rowContainerWrapper">
                <v-col cols="12">
              <div
                style="
                  display: flex;
                  gap: 3%;
                  align-items: center;
                  flex-wrap: wrap;
                "
              >
                <div class="info-header">Shared Property Link :</div>
                <div class="info-text ml-n8">
                  <a
                    :href="
                      domainUrl +
                      '/#/public/' +
                      requirementObj.buyerRequirementId
                    "
                    target="_blank"
                  >
                    {{
                      requirementObj.buyerRequirementId
                        ? domainUrl +
                          "/#/public/" +
                          requirementObj.buyerRequirementId
                        : "---"
                    }}
                  </a>
                
                </div>
              </div>
            </v-col>
          </v-row>
         
        </div>
      </div>
      <v-row
        class="mx-0 mt-2 mb-0"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <div
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            width: 100%;
            border-radius: 10px;
          "
          class="main-v-card-border-color-class list-wrapper-background-color pb-2"
        >
          <div
            class="pa-2"
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <div style="font-size: 18px; font-weight: bold">
              Interested Property List
            </div>
            <!-- <div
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
                      class="pa-1 v-card-content-txt-color"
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
                  </div> -->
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
            class="mx-2"
            rounded="lg"
          >
            <div
              style="display: flex; flex-direction: column; flex: 1 0 auto"
              class="main-txt-color-class"
            >
              <v-data-table
                style="flex: 1 0 auto; overflow-y: auto; height: 100px"
                :headers="headers"
                :loading="loading"
                :items="items"
                :fixed-header="true"
                item-value="adGroupID"
                :items-per-page="itemsPerPage"
                class="custom-table"
                hide-default-footer
                density="compact"                
                @click:row="openSelectedRowDialog"
              >
                <!-- <template v-slot:[`item.imageUrl`]="{ item }">
                  <TableThumbnailImageComponent :item="item" />
                </template> -->
                <template v-slot:[`item.status`]="{ item }">
                  {{ underScoreRemove(item.status) }}
                </template>
                <template v-slot:[`item.shareInterestStatus`]="{ item }">
                  {{ underScoreRemove(item.shareInterestStatus) }}
                </template>
                <template v-slot:[`item.createdAtReadable`]="{ item }">
                    {{ (item.createdAtReadable)}}
                </template>
                <template v-slot:[`item.locationCity`]="{ item }">
                  {{ item.locationCity ? item.locationCity : "---" }}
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
                      v-if="
                        (props.item.status ==
                          PropertyStatusEnums.SALE_CONFIRMED ||
                          props.item.status ==
                            PropertyStatusEnums.TRANSACTION_PENDING) &&
                        props.item.shareInterestStatus !=
                          ShareInterestStatusEnums.NOT_INTERESTED
                      "
                      rounded
                      variant="outlined"
                      :color="btnColor"
                      @click.stop="setBuyerDeclined(props.item)"
                      >Buyer Decline</v-btn
                    >
                    <v-btn
                      rounded
                      density="compact"
                      variant="outlined"
                      :color="btnColor"
                      v-if="
                        props.item.status ==
                          PropertyStatusEnums.READY_TO_SELL &&
                        props.item.shareInterestStatus ==
                          ShareInterestStatusEnums.NEW
                      "
                      @click.stop="setInterest(false, props.item)"
                      >No Interest</v-btn
                    >
                  </div>
                </template>
              </v-data-table>

              <!-- <v-row> -->
            </div>
          </v-card>
        </div>
      </v-row>
    </v-col>
  </v-row>
  <v-dialog v-model="showDialog" max-width="500px" width="500px" persistent>
    <v-card class="pa-4" style="border-radius: 5px" height="700px" width="800px">
      <v-col class="pa-0">
        <v-row
          class="rowContainerWrapper pb-2"
          style="display: flex; justify-content: space-between"
        >
          <div class="text-h6 font-weight-bold">
            Recordings List<v-btn
              class="ml-2"
             
              @click="setAudioDataDialog"
            >
              Upload new
            </v-btn>
          </div>
          <v-btn icon="mdi-close" size="30" @click="closeDialog"></v-btn>
        </v-row>
        <v-row
          class="rowContainerWrapper"
          align="center"
          justify="space-between"
        >
          <!-- Hidden audio file input -->
          <input
            ref="audioInput"
            type="file"
            accept="audio/*"
            style="display: none"
            @change="handleFileUpload($event, 'audio')"
          />
        </v-row>

        <!-- List of audio files -->
        <v-row style="flex: 1" class="rowContainerWrapper mt-4" dense>
          <v-col
            v-for="(audio, index) in requirementObj.attachments"
            :key="index"
            cols="12"
            class="d-flex"
          >
            <v-col class="pa-0">
              <v-row class="rowContainerWrapper">
<div class="text-body-2 font-weight-medium mb-1 d-flex align-center">
  <v-btn 
    icon 
    x-small
    @click="selectedAudio=index" 
    class="mr-2 minimal-button"
    :disabled="selectedAudio==index"
  >
    <v-icon>mdi-chevron-down</v-icon>
  </v-btn>
  <v-tooltip location="top" content-class="custom-tooltip">
    <template #activator="{ props }">
      <span v-bind="props">
      {{ audio?.name && audio.name.length > 100 ? audio.name.slice(0, 100) + "..." : audio?.name || "Untitled Recording" }}
      </span>
    </template>
    <v-card class="tooltip-card">
      <v-card-text>
        {{ audio?.name || "Untitled Recording" }}
      </v-card-text>
    </v-card>
  </v-tooltip>
</div>
              </v-row>
              <v-row class="rowContainerWrapper" style="align-items: center" v-if="selectedAudio==index">
                <AudioPlay :audioSrc="getAudioUrl(audio)" style="flex: 1"></AudioPlay>
                <!-- <audio :src="getAudioUrl(audio)" controls style="flex: 1" /> -->
                <v-btn
                  icon
                  color="red"
                  size="small"
                  @click="deleteDocument(index, audio.documentId)"
                  class="ml-2"
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </v-row>
            </v-col>
          </v-col>
        </v-row>
      </v-col>
      <!-- Title and Upload Button -->
    </v-card>
  </v-dialog>
  <v-dialog v-model="audioDataDialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="headline">Add Entry</v-card-title>
        
   <v-card-title>Schedule Event</v-card-title>
       <v-card-text>
        <!-- Date Picker -->
         <div class="mb-4">
          <label>Date: </label>
        <input 
          type="date"
          v-model="date"
          :max="today"
          class="input-field mr-3"
        />

        <!-- Time Picker -->
        <label>Time : </label>
        <input
          type="time"
          v-model="time"
          step="900"
          class="input-field"
        />

         </div>
        

        <!-- Description -->
              <v-textarea
          v-model="description"
          label="Description"
          rows="2"
          variant="outlined"
        />
          <v-row
          class="rowContainerWrapper"
          align="center"
          justify="space-between"
        >
          <!-- Hidden audio file input -->
          <input
            ref="audioInput"
            type="file"
            accept="audio/*"
            style="display: none"
            @change="handleFileUpload($event, 'audio')"
          />
        </v-row>
      </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="audioDataDialog = false">Cancel</v-btn>
          <v-btn color="primary" :disabled="!description || !date || !time"  @click="$refs.audioInput.click(), audioDataDialog = false ">Ok</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  <LoadingComponent :loadingText="'Please Wait...'" :loading="circularLoading" />
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
// import TableThumbnailImageComponent from "@/components/TableThumbnailImageComponent.vue";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
import globals from "@/globals";
import CommonFunctions from "@/commons/CommonFunctions";
import { PropertyStatusEnums, ShareInterestStatusEnums } from "@/commons/enums";
import AudioPlay from "../mediaViewers/AudioPlay.vue";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {
  data() {
    return {
      PropertyStatusEnums,
      ShareInterestStatusEnums,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.btnTxtColor,
      requirementObj: {},
      statuses: ["DRAFT", "RUNNING", "APPROVED"],
      filteredStatus: null,
      searchStr: "",
      loading: false,
      itemsPerPage: 10,
      currentPage: 1,
      headers: [
        // { title: "Image", key: "imageUrl", width: "120px" },
        { title: "ID", key: "propertyId" },
        { title: "Date", key: "createdAtReadable", minWidth: "150px" },
        {
          title: "Property Category",
          key: "propertyClass",
          minWidth: "150px",
        },
        {
          title: "Sales Division",
          key: "rentOrSell",
          minWidth: "150px",
        },
        {
          title: "Area / City",
          key: "locationCity",
          minWidth: "150px",
        },
        {
          title: "State",
          key: "status",
          minWidth: "150px",
        },
        {
          title: "Interest",
          key: "shareInterestStatus",
        },
        {
          title: "Action",
          key: "action",
        },
      ],
      items: [],
      showDialog: false,
      circularLoading: false,
      selectedAudio:-1,
      audioDataDialog:false,
      date: "",
      time: "",
      description: "",
      today: new Date().toISOString().split("T")[0], // today's date in YYYY-MM-DD
    };
  },
  props: {
    openBuyerRequirmentsDialog: Function,
    item: Object,
    selectedTab: String,
  },
  computed: {
    domainUrl() {
      // Combine protocol and host from window.location
      return `${window.location.protocol}//${window.location.host}`;
    },
        formattedDate() {
      return this.date ? new Date(this.date).toLocaleDateString() : ''
    },
    truncatedName() {
      const name = this.audio?.name || "Untitled Recording";
      return name.length > 60 ? name.slice(0, 60) + "..." : name;
    }

  },
  watch: {
    selectedTab: function (val) {
      if (val && val == this.item.buyerRequirementId) {
        this.getBuyerRequirement();
        this.getBuyerRequirementShareList();
      }
    },
  },
  components: {
    // TableThumbnailImageComponent,
    AudioPlay,
    LoadingComponent,
  },
  created() {
    this.getBuyerRequirement();
    this.getBuyerRequirementShareList();
  },
  mounted() {
    EventBus.on(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.on("refresh-after-share-child-component", this.refresh);

    this.setCurrentDateTime();
  
  },
  beforeUnmount() {
    EventBus.off(
      "close-property-detail-navigation-drawer",
      this.closeNavigationDrawer
    );
    EventBus.off("refresh-after-share-child-component", this.refresh);
  },
  methods: {
    ...mapActions(["setProcessing"]),
    setBudget(searchedTransactionType, item) {
      var returnBudget = 0;
      switch (searchedTransactionType) {
        case "SELL":
          returnBudget =
            Object.keys(item.sellInformation).length > 0
              ? item.sellInformation.price +
                item.sellInformation.managementFee +
                item.sellInformation.sinkingFund
              : 0;
          break;
        case "RENT":
          returnBudget =
            Object.keys(item.rentInformation).length > 0
              ? item.rentInformation.rentFee +
                item.rentInformation.managementFee +
                item.rentInformation.sinkingFund
              : 0;
          break;

        default:
          break;
      }
      return returnBudget;
    },
    closeNavigationDrawer() {
      this.getBuyerRequirementShareList();
    },
    
    
  allowedMinutes(minute) {
      return minute % 15 === 0; // only allow 0, 15, 30, 45
    },
    refresh(id) {
      console.log(id);
      if (
        id == this.selectedTab &&
        this.item.buyerRequirementId == this.selectedTab
      ) {
        this.getBuyerRequirement();
        this.getBuyerRequirementShareList();
      }
    },
    openSelectedRowDialog(event, row) {
      event;
      EventBus.emit("open-interest-property-detail-view", row.item);
    },
    underScoreRemove(item) {
      return CommonFunctions.underScoreRemove(item);
    },
    setBuyerDeclined(item) {
      this.circularLoading = true;
      const options = {
        id: item.pid,
        data: {
          status: PropertyStatusEnums.BUYER_DECLINED,
        },
      };

      Service.setBuyerStatus(
        options,
        (response) => {
          if (response) {
            this.Alert.success("Status changed successfully!", false);
            this.getBuyerRequirementShareList();
            this.circularLoading = false;
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.circularLoading = false;
        }
      );
    },
    setInterest(interest, item) {
      this.circularLoading = true;
      const options = {
        id: this.selectedTab,
        pid: item.pid,
        data: {
          interest: interest,
        },
      };

      Service.setSharePropertyInterest(
        options,
        (response) => {
          if (response) {
            this.Alert.success("Interest status changed successfully!", false);
            this.getBuyerRequirementShareList();
            this.circularLoading = false;
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.circularLoading = false;
        }
      );
    },
    getBuyerRequirementShareList() {
      this.loading = true;
      const options = {
        id: this.selectedTab,
        data: {},
      };

      Service.getBuyerRequirementShareList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.sort((a, b) => {
              return b.createdAt - a.createdAt;
            });
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateOnly(
                element.createdAt
              );
              if (element.previewImageUrl)
                element.imageUrl = globals.API_URL + element.previewImageUrl;
            });
            this.items = response.data;
          } else {
            this.items = [];
          }
          this.loading = false;
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.loading = false;
        }
      );
    },
    getBuyerRequirement() {
      console.log("here");
      this.circularLoading = true;
      const options = {
        id: this.selectedTab,
        data: {},
      };

      Service.getBuyerRequirement(
        options,
        (response) => {
          if (response) {
            this.requirementObj = response.data;
            this.circularLoading = false;
          }
        },
        (error) => {
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
          this.circularLoading = false;
        }
      );
    },

    resetFilter() {
      this.searchStr = "";
    },
    reloadList() {},
    firstPage() {
      this.currentPage = 1;
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    lastPage() {
      this.currentPage = this.totalPages;
    },
    filterStatusValueChanged() {},
    getWithCommas(data) {
      return CommonFunctions.numberWithCommas(data);
    },
    openRecordings() {
      this.showDialog = true;
    },
    handleFileUpload(e, mediaType, type = "UPLOAD") {
      const files = Array.from(e.target.files || e.dataTransfer.files); // Convert FileList to Array


      if (!files.length) return;

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          // Add media type checks here if needed
          if (type === "UPLOAD") {
            this.uploadAttachment(file, mediaType);
          } else if (type === "REPLACE") {
            this.replaceImage(file, mediaType);
          }
        };
        reader.readAsDataURL(file);
      });
      //document.getElementById("attachmentAddButton").scrollIntoView();
      // Reset the input so that re-selecting the same files triggers the change event again
      e.target.value = "";
    },
    uploadAttachment(image, mediaType) {
      this.circularLoading = true;
      let formData = new FormData();
      formData.append("name", this.date+ " " +this.time+" " + this.description );
      formData.append(
        "description",
        this.description
      );
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", mediaType);
      }
      formData.append("type", "BUYER_REQUIREMENT");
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

            this.requirementObj.attachments.push(obj);
            console.log("ATTACHMENTS", this.requirementObj.attachments);
            this.updateBuyerRequirement();
            this.circularLoading = false;
            obj = {};
          }
        },
        (error) => {
          this.circularLoading = false;
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    deleteDocument(index, documentId) {
      this.circularLoading = true;
      const options = {
        id: documentId,
      };
      Service.deleteDocument(
        options,
        (response) => {
          if (response.status === 204) {
            this.requirementObj.attachments.splice(index, 1);
            this.updateBuyerRequirement();
            this.circularLoading = false;
            this.selectedAudio=-1;
          }
        },
        (error) => {
          this.circularLoading = false;
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Error deleting attachment !",
            true
          );
        }
      );
    },
    closeDialog() {
      this.showDialog = false;
      this.selectedAudio=-1;
    },
    updateBuyerRequirement() {
      this.circularLoading = true;
      //   this.inputObj.name = "RQ " + (this.requirementList.length + 1);
      const options = {
        data: this.requirementObj,
      };

      Service.updateBuyerRequirement(
        options,
        (response) => {
          if (response.data) {
            this.getBuyerRequirement();
            EventBus.emit("refresh-buyer-requirement-list", {
              id: response.data.buyerRequirementId,
              transactionType: response.data.transactionType,
            });
          }
        },
        (error) => {
          console.log("error", error);
          this.circularLoading = false;
        }
      );
    },
    getAudioUrl(audio) {
      if (!audio || !audio.documentId) return "";
      this.circularLoading = true;
      const options = {
        isThumb: false,
        id: audio.documentId,
      };
      var audioUrl = "";
      try {
        audioUrl = Service.getMedia(options);
      } catch (e) {
        console.error("Failed to load audio:", e);
        audioUrl = ""; // or handle error
      } finally {
        this.circularLoading = false;
      }
      return audioUrl;
    },
    getReadableDateTime(time){
      return CommonFunctions.getReadableDateTime(time);
    },
     setAudioDataDialog(){
    this.audioDataDialog=true;
    
     this.setCurrentDateTime();
    this.description="";
  },
    setCurrentDateTime(){
    const now = new Date();

    // Set today's date in YYYY-MM-DD format
    this.today = now.toISOString().split("T")[0];
    this.date = this.today;

    // Round up to the next 15-minute interval
    now.setMinutes(Math.ceil(now.getMinutes() / 15) * 15);
    now.setSeconds(0);

    // Format time as HH:MM (24-hour)
    this.time = now.toTimeString().slice(0, 5);
  }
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
.input-field {
  /* display: block; */
  
  /* margin: 8px 0 16px; */
  padding: 5px;
  border: 1px solid #ccc; /* light gray border */
  border-radius: 4px;      /* rounded corners */
  box-sizing: border-box;
}
.tooltip-card {
  background-color: #faefce !important;
  color: #e74b02 !important;
  min-width: 200px;
  box-shadow: none !important;
  border: none !important;
   max-width: 600px;
  white-space: normal;
}

/* Nuclear option - targets Vuetify's internal classes */
:deep(.v-overlay__content) {
  background: transparent !important;
  box-shadow: none !important;
  border: none !important;
  padding: 0 !important;
}

:deep(.v-overlay__content::before) {
  display: none !important;
}
.minimal-button {
  min-width: 0 !important;
  width: 24px !important;
  height: 24px !important;
  padding: 0 !important;
  margin: 0 4px 0 0 !important;
}

.minimal-button .v-btn__content {
  padding: 0 !important;
}

.minimal-icon {
  font-size: 16px !important;
}



</style>
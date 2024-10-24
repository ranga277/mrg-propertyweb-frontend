<template>
  <v-dialog v-model="dialog" max-width="1400px" persistent>
    <v-card class="pa-2" style="border-radius: 5px" :loading="isLoading">
      <v-row style="padding: 20px" class="align-center">
        <v-icon style="color: #0b2f74" @click="closePopup">mdi-close-circle-outline</v-icon>
        <v-card-title>Campaign Approval (Campaign Name:
          {{ selectedItem.campaignName }})</v-card-title>
      </v-row>
      <div style="border-top: 1px solid #cbcbcb"></div>

      <v-card-text>
        <v-row class="rowContainerWrapper pa-1"
          style="border: 1px solid #cbcbcb; border-radius: 10px; display: flex; align-items: center;">
          <!-- <div class="mr-1" style="font-size: 20; font-weight: bold;">
            Ad Group : 
          </div> -->
          <div class="px-4 py-2" style="
                justify-content: center;
                background-color: #0b2f74;
                border-radius: 10px;
                text-align: center;
                color: white;
              ">
            {{ selectedItem.adGroupName ? selectedItem.adGroupName : "AG 1" }}
          </div>
        </v-row>
        <v-row class="rowContainerWrapper">
          <v-col class="colContainerWrapper" cols="7">
            <v-card style="padding: 10px">
              <v-row class="rowContainerWrapper">
                <v-col class="colContainerWrapper">
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      Medium
                    </div>
                    <div class="cardItems">{{ selectedItem.campaignType }}</div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      Channel
                    </div>
                    <div class="cardItems">
                      {{ selectedItem.adGroupChannel }}
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      Distribution
                    </div>
                    <div class="cardItems">
                      {{ selectedItem.adGroupDeliveryMethod }}
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      Budget
                    </div>
                    <div class="cardItems">
                      {{ globals.CURRENCY }} {{ (Math.round(selectedItem.targetBudget * 100) / 100).toFixed(2) }}
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">Mask</div>
                    <div class="cardItems">{{ selectedItem.adGroupMask }}</div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      Start Date & Time
                    </div>
                    <div class="cardItems" :style="{'color': selectedItem.adGroupScheduleType == 'Quick Start' ? '#dc7d06' : '' , 'font-weight': selectedItem.adGroupScheduleType == 'Quick Start' ? 'bold' : ''}">
                      {{
                        selectedItem.adGroupScheduleType == "Quick Start"
                          ? "Immediately After Approval"
                          : selectedItem.adGroupStartTimeReadable
                      }}
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      End Date & Time
                    </div>
                    <div class="cardItems">
                      {{ selectedItem.adGroupEndTimeReadable }}
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      Running Days
                    </div>
                    <div class="cardItems">
                      {{ selectedItem.adGroupRunningDays ? selectedItem.adGroupRunningDays : "---" }}
                    </div>
                  </div>
                  <div style="display: flex; justify-content: space-between">
                    <div class="cardItems" style="font-weight: bold">
                      Target Group
                    </div>
                    <div class="cardItems">{{ selectedItem.target }}</div>
                  </div>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
          <v-col cols="5" style="display: flex; flex-direction: column; align-items: center">
            <!-- <div
              v-if="selectedItem.numberListType != 'Numbers Only'"
              style="
                color: rgb(231 121 67);
                font-weight: bold;
                text-align: center;
              "
            >
              Warning! If multiple messages exist. This will only show the campaign
              message.
            </div> -->

            <div style="width: 100%;"
              v-if="targetGroupObject && (targetGroupObject.numberListType === 'Template' || targetGroupObject.numberListType === 'Numbers With Messages')">
              <v-select v-model:model-value="selectedCSVFile" return-object placeholder="Select CSV to preview"
                density="compact" variant="outlined" hide-details :items="selectedCSVFiles" item-value="id"
                item-title="name" style="flex: 0" @update:modelValue="getNumberListNumbers(selectedCSVFile)"></v-select>
            </div>

            <div style="width: 100%; text-align: center; font-weight: bold" class="mt-3">
              <span class="mx-3">Message Preview</span>
            </div>

            <PreviewMobile :mask="selectedItem.adGroupMask"
              :loading="csvFilesLoading"
              :message="(targetGroupObject.numberListType === 'Template') ? generateMessage(previewMessages[previewMessageIndex], templateObject.message) : targetGroupObject.numberListType === 'Numbers With Messages' ? previewMessages[previewMessageIndex] ? previewMessages[previewMessageIndex].message  : ''  :  adGroup.message" />
            <div style="font-weight: 700; width: 100%; display: flex; justify-content: center; align-items: center;"  v-if="targetGroupObject && (targetGroupObject.numberListType === 'Template' || targetGroupObject.numberListType === 'Numbers With Messages')"  >
              
              <v-btn density="compact" variant="outlined" style="min-width: 0; padding: 0; margin-right: 5px" :disabled="previewMessages.length == 0 || previewMessageIndex == 0
                " @click="previousMessage">
                <v-icon style="min-width: 0; padding: 0">mdi-chevron-left</v-icon>
              </v-btn>
              <div v-if="previewMessages.length > 0" class="mx-2">
                {{
                  previewMessageIndex + 1 + " / " + previewMessages.length
                }}
              </div>
              <v-btn density="compact" variant="outlined" style="min-width: 0; padding: 0" @click="nextMessage"
                :disabled="previewMessages.length == 0 ||
                  previewMessageIndex == previewMessages.length - 1
                  ">
                <v-icon style="min-width: 0; padding: 0">mdi-chevron-right</v-icon>
              </v-btn>

            </div>
          </v-col>
        </v-row>

        <v-row class="rowContainerWrapper">
          <v-col class="colContainerWrapper" cols="6">
            <div class="pb-2" style="font-weight: bold">Reject Reasons</div>
            <v-text-field :bg-color="approvalStatus == 'REJECTED' ? '#FFE974' : ''"
              :readonly="approvalStatus == 'REJECTED'" v-model="rejectedReason" @update:modelValue="typeReason"
              placeholder="Enter a reject reason" density="compact" variant="outlined" hide-details />
          </v-col>
          <v-col class="colContainerWrapper" cols="6">
            <div class="pb-2" style="font-weight: bold">Select a Reason</div>
            <v-select :readonly="approvalStatus == 'REJECTED'" v-model:modelValue="selectedRejectedReason"
              @update:modelValue="selectReason" placeholder="Select from existing reject reasons" density="compact"
              variant="outlined" :items="rejectReasonsList" hide-details></v-select>
          </v-col>
        </v-row>

        <div class="d-flex align-center justify-center pt-2">
          <v-btn color="red" :disabled="approvalStatus == 'REJECTED'" class="pl-8 pr-8 ma-1"
            @click="rejectAdGroup">Reject</v-btn>
          <v-btn :disabled="approvalStatus == 'APPROVED' ||
            (approvalStatus != 'REJECTED' && rejectedReason != '')
            " color="#0b2f74" class="pl-8 pr-8 ma-1" @click="approveAdGroup">Approve</v-btn>
        </div>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import Service from "@/services/api.service";
import PreviewMobile from "../phonePreview/PreviewMobile.vue";
import globals from "@/globals";
export default {
  data() {
    return {
      globals,
      dialog: false,
      adGroup: {},
      rejectReasonsList: ["Reason 1", "Reason 2"],
      rejectedReason: "",
      selectedRejectedReason: null,
      messagePreview: "",
      isLoading: false,

      selectedCSVFile: null,
      selectedCSVFiles: [],
      targetGroupObject: {},
      templateObject: {},
      previewMessages: [],
      previewMessageIndex: 0,
      csvFilesLoading: false,
    };
  },
  created() { },
  mounted() { },
  computed: {},
  props: {
    showCampaignApprovalDialog: Boolean,
    selectedItem: Object,
    approvalStatus: String,
  },
  watch: {
    showCampaignApprovalDialog: function (val) {
      if (val) {
        this.dialog = true;
        this.getTargetGroup();
        this.getAdGroup(
          this.selectedItem.campaignId,
          this.selectedItem.adGroupID
        );
      }
    },
  },
  components: {
    PreviewMobile,
  },
  methods: {
    closePopup() {
      this.adGroup = {};
      this.rejectedReason = "";
      this.selectedRejectedReason = null;
      this.messagePreview = "";
      this.isLoading = false;
      this.dialog = false;
      this.selectedCSVFiles = [];
      this.selectedCSVFile = null;
      this.targetGroupObject = {};
      this.templateObject = {};
      this.previewMessages = [];
      this.previewMessageIndex = 0;
      this.csvFilesLoading = false;
      this.$emit("close-dialog-set-target-group", this.campaignAdGroupId);
    },
    getAdGroup(cid, aid) {
      this.isLoading = true;
      const options = {
        cid: cid,
        aid: aid,
        data: {},
      };

      Service.getAdGroup(
        options,
        (res) => {
          console.log(res.data);
          this.adGroup = res.data;
          if (this.adGroup.status == "REJECTED") {
            this.rejectedReason =
              this.adGroup.rejectReason != ""
                ? this.adGroup.rejectReason
                : "No Reason";
          }
          this.isLoading = false;
        },
        (err) => {
          console.log(err);
          this.isLoading = false;
        }
      );
    },
    approveAdGroup() {
      const options = {
        cid: this.selectedItem.campaignId,
        aid: this.selectedItem.adGroupID,
        data: {},
      };

      Service.approveAdGroup(
        options,
        (res) => {
          console.log("Approved", res.data);
          this.Alert.success("Ad Group Approved", false);
          this.$emit("reload-campaign-list");
          this.closePopup();
        },
        (err) => {
          console.log(err);
        }
      );
    },
    rejectAdGroup() {
      if (this.rejectedReason == "") {
        this.Alert.warning("A reason is required to reject", true);
      } else {
        var reason = this.rejectedReason;
        const options = {
          cid: this.selectedItem.campaignId,
          aid: this.selectedItem.adGroupID,
          data: {
            reason: reason,
          },
        };

        Service.rejectAdGroup(
          options,
          (res) => {
            console.log("Rejected", res.data);
            this.Alert.success("Ad Group Rejected", false);
            this.$emit("reload-campaign-list");
            this.closePopup();
          },
          (err) => {
            console.log(err);
          }
        );
      }
    },
    selectReason() {
      this.rejectedReason = this.selectedRejectedReason;
    },
    typeReason() {
      this.selectedRejectedReason = null;
    },
    getTargetGroup() {
      var options = {
        id: this.selectedItem.campaignId,
        adGroupId: this.selectedItem.adGroupID,
        data: {}
      }
      Service.getTargetGroup(
        options,
        (response) => {
          console.log('getTargetGroup response--->>', response);
          this.targetGroupObject = response.data;
          this.selectedCSVFiles = this.targetGroupObject.numberList;
          if (this.targetGroupObject.numberListType === 'Template' && this.targetGroupObject.target === 'My Numbers') {
            this.getTemplate(this.targetGroupObject.numberList[0].templateId);
          } else if(this.targetGroupObject.numberListType === 'Numbers With Messages' && this.targetGroupObject.target === 'My Numbers') {
            this.selectedCSVFile = this.targetGroupObject.numberList[0];
            this.getNumberListNumbers(this.selectedCSVFile);
          }
        },
        (error) => {
          console.log('error--->>', error);
        }
      )
    },
    getNumberListNumbers(file) {
      this.csvFilesLoading = true;
      this.previewMessageIndex = 0;
      this.numberListNumbersCount(file.id);
    },
    numberListNumbersCount(id) {
      
      const options = {
        id: id,
        data: {
          filterData: [],
        },
      };

      Service.numberListNumbersCount(
        options,
        (response) => {
          if (response.data.count > 0) {
            this.numberListNumbers(response.data.count, id);
          } else this.csvFilesLoading = false;
        },
        (error) => {
          this.csvFilesLoading = false;
          this.Alert.error(error.response.data.fault.description, true);
        }
      );
    },
    numberListNumbers(limit, id) {
      const options = {
        id: id,
        data: {
          page: 1,
          limit: limit,
          filterData: [],
        },
      };

      Service.numberListNumbers(
        options,
        (response) => {
          this.previewMessages = response.data;
          this.csvFilesLoading = false;
        },
        (error) => {
          this.csvFilesLoading = false;
          this.Alert.error(error.response.data, true);
        }
      );
    },
    generateMessage(item, templateMessage) {
      if (templateMessage && item) {
        return templateMessage.replace(/<(\w+)>/g, function (_, k) {
          return item.options[k];
        });
      }
    },
    previousMessage() {
      if (this.previewMessageIndex > 0) {
        this.previewMessageIndex--;
      }
    },
    nextMessage() {
      if (this.previewMessageIndex < this.previewMessages.length - 1) {
        this.previewMessageIndex++;
      }
    },
    getTemplate(id) {
      var options = {
        id: id,
        data: {},
      };

      Service.getTemplate(
        options,
        (response) => {
          console.log('response--->>', response);
          this.templateObject = response.data;
          if(this.targetGroupObject.numberList.length > 0){
            this.selectedCSVFile = this.targetGroupObject.numberList[0];
            this.getNumberListNumbers(this.selectedCSVFile);
          }
          // this.selectedTemplate = [template];
        },
        (error) => {
          error;
          this.Alert.error(error, true);
        }
      );
    },
  },
};
</script>

<style scoped>
.active-button {
  background-color: #e6e1f7 !important;
  color: #5e3db3 !important;
  border-radius: 10px;
  margin: 5px;
}

.not-active-button {
  background-color: #002b7f !important;
  color: white !important;
  border-radius: 10px;
  margin: 5px;
}

.dark-card {
  background-color: #e4e8f0;
  color: #353841;
}

.filter-section {
  background-color: #003366;
  border-radius: 8px;
}

.filter-input .v-input__control {
  color: white;
}

.v-simple-checkbox {
  --v-theme-primary: #001f72;
  /* Custom checkbox color */
}

.row-selected {
  background-color: #e0e3ff;
  /* Custom row color when selected */
}

th {
  background-color: #f5f8ff;
}

.v-data-table {
  border-radius: 8px;
}

td,
th {
  padding: 12px 16px;
  text-align: left;
  font-weight: 500;
  font-size: 14px;
  color: #333;
}

.custom-table-container {
  width: 100%;
  overflow-x: auto;
}

.custom-table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  background-color: #ffffff;
}

.custom-table thead {
  background-color: #f5f8ff;
}

.custom-table th,
.custom-table td {
  padding: 12px 16px;
  text-align: left;
  font-weight: 500;
  font-size: 14px;
  border-bottom: 1px solid #e0e0e0;
}

.custom-table th {
  font-weight: 600;
  color: #333;
}

.custom-table td {
  color: #333;
}

.custom-table tbody tr {
  transition: background-color 0.3s ease;
}

.custom-table tbody tr:hover {
  background-color: #f5f5f5;
}

.custom-table .row-selected {
  background-color: #e0e3ff;
}

.custom-table input[type="checkbox"] {
  accent-color: #001f72;
}

.pagination {
  display: flex;
  align-items: center;
}

.filter-container {
  background-color: #f5f7fa;
  padding: 10px;
  /*display: flex; 
   justify-content: flex-end; */
}

.filter-text-field {
  width: 150px;
  margin-left: 16px;
}

.no-gutters {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

.px-0 {
  padding-left: 0 !important;
  padding-right: 0 !important;
}

.icon-wrapper {
  display: flex;
  justify-content: center;
  gap: 0;
  padding-left: 20px;
  padding-right: 20px;
  width: fit-content;
  margin: 0 auto;
  background-color: #ffffff;
  border-radius: 8px;
}

.cardItems {
  padding: 10px;
}
</style>

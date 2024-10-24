<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper content-section">
      <v-col cols="12" class="colContainerWrapper">
        <div class="mb-2 py-3" style="display: flex; flex-direction: column; flex: 1 0 auto">
          <v-row class="align-center mb-3" style="flex: 0">
            <v-col cols="5">
              <v-row class="d-flex align-center justify-space-around">
                <div>
                  <v-btn @click="$router.push('/campaigns')" elevation="0" color="transparent">
                    <v-img src="@/assets/img/backButton.svg" width="25px" height="25px"></v-img>
                  </v-btn>
                </div>

                <div style="
                    background-color: rgba(218, 211, 255, 1);
                    border-radius: 10px;
                    width: 125px;
                  " class="d-flex align-center justify-space-around pl-1 pr-1 pt-2 pb-2">
                  <div width="25px" height="25px">
                    <v-img src="@/assets/addIcon.svg" width="25px" height="25px" style="
                        filter: brightness(0) saturate(100%) invert(13%)
                          sepia(38%) saturate(4580%) hue-rotate(212deg)
                          brightness(96%) contrast(99%);
                      "></v-img>
                  </div>
                  SMS
                </div>
                <span> Campaign ID - {{ campaignId }} </span>
              </v-row>
            </v-col>

            <v-col cols="2"> </v-col>

            <v-col cols="4">
              <v-row>
                <div style="
                    border: 1px solid;
                    border-radius: 10px;
                    width: 100%;
                    background-color: white;
                  " class="d-flex align-center pa-1 justify-space-between">
                  <span width="25" height="25">
                    <v-img src="@/assets/shoppingbag.svg" width="25px" height="25px"></v-img>
                  </span>
                  <span> Credits </span>
                  <span> {{ globals.CURRENCY }} 5000.00 </span>

                  <v-btn elevated color="rgba(228, 238, 255, 1)"> Buy </v-btn>
                </div>
              </v-row>
            </v-col>
          </v-row>

          <v-row class="mb-4" style="flex: 0">
            <div class="d-flex justify-space-around" style="width: 100%">
              <div class="d-flex">
                <div style="
                    border-radius: 50%;
                    background: rgba(149, 162, 241, 1);
                    width: 25px;
                    height: 25px;
                  "></div>
                <span class="pl-4 font-weight-bold" style="color: rgba(11, 47, 116, 1)">Campaign Name : {{ campaignName
                  }}</span>
              </div>

              <div>
                <div class="d-flex">
                  <div style="
                      border-radius: 50%;
                      background: rgba(149, 162, 241, 1);
                      width: 25px;
                      height: 25px;
                    "></div>
                  <span class="pl-4 font-weight-bold" style="color: rgba(11, 47, 116, 1)">
                    Total Ad groups = 0</span>
                </div>
              </div>

              <div>
                <div>
                  <div class="d-flex">
                    <div style="
                        border-radius: 50%;
                        background: rgba(149, 162, 241, 1);
                        width: 25px;
                        height: 25px;
                      "></div>
                    <span class="pl-4 font-weight-bold" style="color: rgba(11, 47, 116, 1)">
                      Total Ads = 0</span>
                  </div>
                </div>
              </div>
            </div>
          </v-row>

          <v-row style="flex: 0">
            <v-col cols="2">
              <span style="font-weight: 600"> Advertiser </span>
              <v-text-field v-model="campaignAdvertiser" variant="outlined" bg-color="white" hide-details
                density="compact"></v-text-field>
            </v-col>
            <v-col cols="2">
              <span style="font-weight: 600"> Campaign Name </span>
              <v-text-field v-model="campaignName" :readonly="campaignStatus != 'NEW'" variant="outlined"
                bg-color="white" hide-details density="compact"></v-text-field>
            </v-col>
            <v-col cols="2">
              <span style="font-weight: 600"> Number Mask </span>
              <v-select v-model="campaignNumberMask" :readonly="campaignStatus != 'NEW'" item-title="name"
                item-value="id" :items="numberMaskItems" variant="outlined" bg-color="white" hide-details
                density="compact"></v-select>
            </v-col>
            <v-col cols="3">
              <span style="font-weight: 600"> Praposed Budget </span>
              <v-text-field v-model.number="campaignProposedBudget" :prefix="globals.CURRENCY" :readonly="campaignStatus != 'NEW'"
                variant="outlined" placeholder="5000.00" bg-color="white" hide-details density="compact"></v-text-field>
            </v-col>
            <v-col cols="3">
              <span style="font-weight: 600;">
                Campaign Target Impressions
              </span>
              <v-text-field v-model.number="campaignTargetImpressions" :readonly="campaignStatus != 'NEW'"
                density="compact" variant="outlined" placeholder="1000" bg-color="white"></v-text-field>
            </v-col>
          </v-row>

          <v-row class="pt-0 mt-0" style="flex: 0">
            <v-col cols="8">
              <div width="100%" class="d-flex justify-space-between align-center">
                <span style="font-weight: 600"> Campaign Period </span>

                <span> From </span>

                <div class="pa-1" style="
                    background-color: rgba(119, 135, 218, 1);
                    border-radius: 5px;
                    border: 1px;
                    width: 200px;
                  ">
                  <!-- <span class="text-white">
                    2021-09-01
                  </span> -->

                  <v-date-input :readonly="campaignStatus != 'NEW'" v-model="campaignFromDate"
                    :allowed-dates="allowedDates" density="compact" hide-details ref="fromDate"
                    color="rgba(119, 135, 218, 1)" prepend-icon="" variant="solo">
                  </v-date-input>

                </div>

                <span> To </span>

                <div class="pa-1" style="
                    background-color: rgba(119, 135, 218, 1);
                    border-radius: 5px;
                    border: 1px;
                    width: 200px;
                  ">
                  <!-- <span class="text-white">
                    2021-09-30

                  </span> -->
                  <v-date-input :readonly="campaignStatus != 'NEW'" v-model="campaignToDate"
                    :allowed-dates="allowedDates" density="compact" hide-details ref="fromDate"
                    color="rgba(119, 135, 218, 1)" prepend-icon="" variant="solo" base-color="rgba(119, 135, 218, 1)">

                  </v-date-input>
                </div>
              </div>
            </v-col>
          </v-row>

          <v-row v-if="campaignStatus != 'NEW'" style="display: flex; flex: 1 0 auto; flex-direction: column">
            <v-col style="display: flex; flex: 1 0 auto; flex-direction: column">
              <v-row style="flex: 0" class="px-3">
                <div style="width: 100%; border: 1px solid; border-radius: 5px" class="pa-1 d-flex">
                  <v-btn height="50px" color="rgba(11, 47, 116, 1)" class="mr-1" @click="addNewAdCampaign">
                    <div class="d-flex flex-column align-center">
                      <v-img src="@/assets/addIcon.svg" height="25" width="25">
                      </v-img>
                      <span> Add Group </span>
                    </div>
                  </v-btn>

                  <v-tabs v-model="tabValue" :items="tabs">
                    <template v-slot:tab="{ item }">
                      <v-tab :value="item.id" elevation="4" style="
                          border-top-left-radius: 5px;
                          border-top-right-radius: 5px;
                          background-color: white;
                        " :style="item.id === tabValue
                          ? 'border: 1px solid;'
                          : 'border: 0px solid ;'
                          " selectedClass="selectedTab" class="mr-1">
                        <div class="d-flex flex-column">
                          <div class="green-circle" v-if="item.state === 'Approved'"></div>
                          <div class="red-circle" v-if="item.state === 'PENDING'"></div>
                          <span>{{ item.name ? item.name : 'Group ' }}</span>
                          <span :class="item.state === 'Approved' ? 'text-green' : 'text-red'">{{
                            item.state === 'Approved' ? "Approved" : item.state === 'PENDING' ? "Pending" : ""
                          }} </span>
                        </div>
                      </v-tab>
                    </template>
                  </v-tabs>
                </div>
              </v-row>

              <!-- <v-row class="mt-5 mb-1 pr-3" style="flex: 0">
                <v-spacer></v-spacer>
                <v-btn color="rgba(11, 47, 116, 1)">
                  <v-icon class="mr-3"> mdi-square-edit-outline </v-icon>
                  Edit</v-btn
                >
              </v-row> -->

              <v-row style="flex: 1 0 auto; height: 100px; overflow-y: auto" :key="refreshKeyTabWindows">
                <v-tabs-window v-model="tabValue" style="width: 100%;">
                  <v-tabs-window-item v-for="(campaignGroupObject, index) in campaignGroups" :key="index"
                    :value="campaignGroupObject.id">
                    <GroupCampaignDetails 
                      :groupCampaignValue="campaignGroupObject" 
                      :campaignId="campaignId" :numberMaskItems="numberMaskItems"
                      :campaignObject="campaignObject"
                      @update-group-campaign-values="updateGroupCampaignValues" 
                      @reload-campaign-groups="reloadCampaignGroups" />
                  </v-tabs-window-item>
                </v-tabs-window>
              </v-row>
            </v-col>
          </v-row>

          <v-row v-else style="flex: 1 0 auto; height: 100px; overflow-y: auto">
            <v-col>
              <div class="d-flex align-center justify-center">
                <v-btn color="rgba(11, 47, 116, 1)" @click="updateCampaign">Create Campaign</v-btn>
              </div>
            </v-col>
          </v-row>
        </div>
      </v-col>
    </v-row>

    

  </div>
</template>

<script>
import GroupCampaignDetails from "@/components/Campaign/GroupDetailsComponent.vue";
import APIService from "@/services/api.service.js";
import { mapActions } from "vuex";
import globals from "@/globals";

export default {
  data() {
    return {
      globals,
      campaignObject: null,
      campaignStatus: null,

      campaignId: null,
      campaignName: null,
      campaignAdvertiser: null,
      campaignNumberMask: null,
      campaignProposedBudget: null,
      campaignTargetImpressions: null,
      campaignFromDate: null,
      campaignToDate: null,

      fromDate: null,
      fromDateContainer: null,

      numberMaskItems: [],

      tabValue: null,
      tabs: [],
      campaignGroups: [],

      refreshKeyTabWindows: 0,
    };
  },
  components: {
    GroupCampaignDetails,
  },
  mounted() { },
  watch: {
    campaignNumberMask(val) {
      console.log('campaignNumberMask : ', val);
    },
  },
  created() {
    //GET campaign details
    let campaignId = this.$route.params.id;
    this.campaignId = campaignId;
    this.getCampaign(campaignId);
    this.getNumberMask();
  },
  methods: {
    ...mapActions(["setProcessing"]),
    addNewAdCampaign() {

      console.log('Add New Campaign : ', this.campaignGroups);

      var isAllValid = false;

      for (let i = 0; i < this.campaignGroups.length; i++) {
        if (this.campaignGroups[i].scheduleType !== null && this.campaignGroups[i].scheduleType !== "") {
          if (this.campaignGroups[i].scheduleType !== "Quick Start") {
            // console.log('this.campaignGroups[i].name : ', this.campaignGroups[i].name , "this.campaignGroups[i].numberMaskId === ''", this.campaignGroups[i].numberMaskId === '', "this.campaignGroups[i].channel === ''", this.campaignGroups[i].channel === '', "this.campaignGroups[i].medium === ''", this.campaignGroups[i].medium === '', "this.campaignGroups[i].runningDays === ''", this.campaignGroups[i].runningDays === '', "this.campaignGroups[i].repeat === false", this.campaignGroups[i].repeat === "", "this.campaignGroups[i].deliveryMethod === ''", this.campaignGroups[i].deliveryMethod === '', "this.campaignGroups[i].message === ''", this.campaignGroups[i].message === '', "this.campaignGroups[i].target === ''", this.campaignGroups[i].target === '');
            if (
              (this.campaignGroups[i].numberMaskId === '' || this.campaignGroups[i].numberMaskId === null) || 
              (this.campaignGroups[i].channel === '' || this.campaignGroups[i].channel === null) || 
              (this.campaignGroups[i].medium === '' || this.campaignGroups[i].medium === null) || 
              (this.campaignGroups[i].runningDays === "") || 
              (this.campaignGroups[i].repeat === "") || 
              (this.campaignGroups[i].deliveryMethod === '' || this.campaignGroups[i].deliveryMethod === null) || 
              (this.campaignGroups[i].message === '' || this.campaignGroups[i].message === null) || 
              (this.campaignGroups[i].target === "" || this.campaignGroups[i].target === null)) {
              isAllValid = false;
              break;
            } else {
              isAllValid = true;
            }
          } else {
            // console.log('this.campaignGroups[i].name : ', this.campaignGroups[i].name , "this.campaignGroups[i].numberMaskId === ''", this.campaignGroups[i].numberMaskId === '', "this.campaignGroups[i].channel === ''", this.campaignGroups[i].channel === '', "this.campaignGroups[i].medium === ''", this.campaignGroups[i].medium === '', "this.campaignGroups[i].message === ''", this.campaignGroups[i].message === '', "this.campaignGroups[i].target === ''", this.campaignGroups[i].target === '');
            if (
              (this.campaignGroups[i].numberMaskId === "" || this.campaignGroups[i].numberMaskId === null) ||
              (this.campaignGroups[i].channel === "" || this.campaignGroups[i].channel === null) ||
              (this.campaignGroups[i].medium === "" || this.campaignGroups[i].medium === null) ||
              (this.campaignGroups[i].message === "" || this.campaignGroups[i].message === null) ||
              (this.campaignGroups[i].target === "" || this.campaignGroups[i].target === null || this.campaignGroups[i].target === undefined)
            ) {
              isAllValid = false;
              break;
            } else {
              isAllValid = true;
            }
          }
        } else {
          isAllValid = false;
          break;
        }

      }

      if (this.campaignGroups.length === 0) {
        isAllValid = true;
      }


      if (isAllValid) {

        var options = {
          id: this.campaignId,
          data: {}
        }

        APIService.createAdGroup(
          options,
          (res) => {

            console.log('CREATE GROUP -> res : ', res);

            var name = `AG ${this.tabs.length + 1}`;

            var newAdGroup = res.data;
            newAdGroup.name = name;

            this.campaignGroups.push(newAdGroup)
            this.tabs.push({
              id: res.data.id,
              name: `AG ${this.tabs.length + 1}`,
              state: res.data.status
            });

            var addGroupId = res.data.id;
            this.tabValue = addGroupId;
          },
          (err) => {
            console.log(err);
          }
        );

        // this.campaignGroups.push({
        //   id: addGroupId,
        //   name: `AG ${this.campaignGroups.length + 1}`,
        //   numberMaskId: '',
        //   medium: '',
        //   channel: "",
        //   runningDays: [],
        //   repeat: false,
        //   deliveryMethod: "",
        //   message: "",
        //   startDate: "",
        //   state: 'NEW',
        //   scheduleType: "",
        // });

        // this.tabs.push({
        //   id: addGroupId,
        //   name: `AG ${this.tabs.length + 1}`,
        //   state: 'NEW'
        // });


      } else {
        alert("Please fill all the fields");
      }


    },

    getCampaignOverview(id) {
      var options = {
        id: this.campaignId,
        data: {}
      };

      APIService.getOverview(
        options,
        (res) => {

          this.campaignGroups = res.data.adGroups;

          for (let i = 0; i < this.campaignGroups.length; i++) {
            if (!this.campaignGroups.name) {
              this.campaignGroups[i].name = `AG ${i + 1}`;
            }
          }

          this.tabs = res.data.adGroups.map(group => {
            return {
              id: group.id,
              name: group.name,
              state: group.status
            }
          });

          if(id !== undefined && id !== null){
            this.tabValue = id;
          } else if (this.campaignGroups.length > 0) {
            this.tabValue = this.campaignGroups[0].id;
          }

          this.refreshKeyTabWindows += 1;

          console.log('this.campaignGroups : ', this.campaignGroups);
        },
        (err) => {
          console.log(err);
        }
      );
    },

    getCampaign(campaignId) {
      this.setProcessing(true);
      var options = {
        id: campaignId
      };

      APIService.getCampaign(
        options,
        (res) => {
          console.log('res getCampaign:', res);
          this.campaignObject = res.data;

          this.setCampaignData();

          this.getCampaignOverview();

        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },

    setCampaignData() {
      this.campaignName = this.campaignObject.name ? this.campaignObject.name : '';
      this.campaignNumberMask = this.campaignObject.numberMaskId ? this.campaignObject.numberMaskId : '';
      this.campaignProposedBudget = this.campaignObject.proposedBudget;
      this.campaignTargetImpressions = this.campaignObject.targetImpressions ? this.campaignObject.targetImpressions : 0;
      this.campaignAdvertiser = this.campaignObject.advertiser;

      if (this.campaignObject.startAt === 0) {
        this.campaignFromDate = new Date();
      } else {
        this.campaignFromDate = new Date(this.campaignObject.startAt * 1000);
      }

      if (this.campaignObject.endedAt === 0) {
        this.campaignToDate = new Date();
      } else {
        this.campaignToDate = new Date(this.campaignObject.endedAt * 1000);
      }
      this.campaignStatus = this.campaignObject.status;
      this.setProcessing(false);
    },

    getNumberMask() {
      var options = {
        "data": {}
      };

      APIService.getNumberMasks(
        options,
        (res) => {
          console.log('res', res);
          this.numberMaskItems = res.data;

        },
        (err) => {
          console.log(err);
        }
      );
    },

    updateCampaign() {

      if (this.campaignName && this.campaignAdvertiser && this.campaignNumberMask && this.campaignProposedBudget && this.campaignTargetImpressions && this.campaignFromDate && this.campaignToDate) {

        // var numberMask = this.campaignNumberMask;

        console.log('this.estimatedNoOfImpressions : ', this.campaignTargetImpressions);

        //Epoch time for the date
        var startAt = Math.round(new Date(this.campaignFromDate).getTime() / 1000);
        var endedAt = Math.round(new Date(this.campaignToDate).getTime() / 1000);

        const campaignObject = {
          id: this.campaignObject.id,
          name: this.campaignName,
          advertiser: this.campaignAdvertiser,
          type: this.campaignObject.type,
          numberMaskId: this.campaignNumberMask,
          proposedBudget: this.campaignProposedBudget,
          "targetImpressions": this.campaignTargetImpressions,
          startAt: startAt,
          endedAt: endedAt
        };

        var options = {
          data: campaignObject
        };

        APIService.updateCampaign(
          options,
          (res) => {
            console.log('res', res);

            this.campaignObject = res.data;
            this.setCampaignData();
            // this.campaignName = this.campaignObject.name ? this.campaignObject.name : '';
            // this.campaignProposedBudget = this.campaignObject.proposedBudget;
            // this.campaignTargetImpressions = this.campaignObject.targetImpressions;
            // if(this.campaignObject.startAt === 0){
            //   this.campaignFromDate = new Date();
            // } else {
            //   this.campaignFromDate = new Date(this.campaignObject.startAt);
            // }

            // if(this.campaignObject.endedAt === 0){
            //   this.campaignToDate = new Date();
            // } else {
            //   this.campaignToDate = new Date(this.campaignObject.endedAt);
            // }
            // this.campaignStatus = this.campaignObject.status;

          },
          (err) => {
            console.log(err);
          }
        );

        // this.campaignStatus = 'DRAFT';
      } else {
        alert("Please fill all the fields");
      }
    },

    allowedDates(val) {

      var today = new Date();
      var yesterday = today.setDate(today.getDate() - 1);
      return val >= yesterday;
    },

    updateGroupCampaignValues(groupCampaignObject) {

      var options = {
        id: this.campaignId,
        data: groupCampaignObject
      }

      console.log('groupCampaignObject : ', groupCampaignObject);

      APIService.updateCampaignAdGroup(
        options,
        (res) => {
          console.log('res', res);

          this.getCampaignOverview(groupCampaignObject.id);
        },
        (err) => {
          console.log(err);
        }
      );





    },

    reloadCampaignGroups(id) {
      this.getCampaignOverview(id);
    }

    // changeFromDate(){
    //   // var rect = this.$refs.fromDateContainer.getBoundingClientRect();
    //   this.$refs.fromDate.$el.querySelector('input').click();

    //   // this.$nextTick(() => this.$refs.fromDate.$el.querySelector('input').focus());
    // }
  },
};
</script>

<style scoped>
.selectedTab {
  background-color: rgba(218, 211, 255, 1) !important;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
}

.red-circle {
  width: 10px;
  height: 10px;
  background-color: red;
  border-radius: 50%;
  position: absolute;
  top: 0;
  right: 0;
  margin-top: 5px;
  margin-right: 5px;
}

.green-circle {
  width: 10px;
  height: 10px;
  background-color: green;
  border-radius: 50%;
  position: absolute;
  top: 0;
  right: 0;
  margin-top: 5px;
  margin-right: 5px;
}
</style>
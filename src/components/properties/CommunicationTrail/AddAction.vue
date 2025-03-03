<template>
  <div>
    <div v-if="newEntryUserType === 'Buyer'">
      <!-- Date and Contact Info -->

      <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
        <!-- Tags -->
        <div class="d-flex flex-wrap mt-4">
          <v-chip v-for="action of buyerActions" :key="action.action" :color="action.color + ' lighten-3 ma-1'"
            prepend-icon="mdi-plus" @click="addBuyerItem(action.action, action.color)" :disabled="isBuyerItemSelected"
            v-show="EntryAction != 'UPDATE'">{{ action.action }}</v-chip>
        </div>

        <!-- Inputs Section -->

        <div v-if="isBuyerItemSelected" class="d-flex align-center mb-3">
          <!-- <v-chip :color="buyerItem.color" text-color="white" small class="mr-2">
                        {{ buyerItem.type }}
                    </v-chip> -->
          <v-chip :color="action.color" text-color="white" small class="mr-2">
            {{ action.type }}
          </v-chip>

          <input v-if="actionTime" type="datetime-local" name="datetime" v-model="actionTime" class="mr-3"
            @input="sendActionTime"   :readonly="action?.type === 'Call Recording'" />
          <v-icon v-else class="mr-3" @click="
            showDateTimeInput = true;
          setCurrentTime();
          ">
            mdi-calendar
          </v-icon>
          <v-text-field label="comment" variant="solo" class="ma-2" v-model="comment" @input="sendComment"> 
          </v-text-field>

          <v-icon class="ml-2" @click="removeBuyerItem()" v-show="EntryAction != 'UPDATE'">
            mdi-close</v-icon>
        </div>
      </div>
    </div>

    <div v-if="newEntryUserType == 'Seller'">
      <!-- Date and Contact Info -->

      <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
        <!-- Tags -->

        <div class="d-flex flex-wrap mt-4">
          <v-chip v-for="action of sellerActions" :key="action.action" :color="action.color + ' lighten-3 ma-1'"
            prepend-icon="mdi-plus" @click="addSellerItem(action.action, action.color)"
            :disabled="isSellerItemSelected">{{ action.action }}</v-chip>
        </div>

        <!-- Inputs Section -->

        <div v-if="isSellerItemSelected" class="d-flex align-center mb-3">
          <!-- <v-chip :color="sellerItem.color" text-color="white" small class="mr-3">
                        {{ sellerItem.type }}
                    </v-chip> -->
          <v-chip :color="action.color" text-color="white" small class="mr-2">
            {{ action.type }}
          </v-chip>

          <input v-if="actionTime" type="datetime-local" name="datetime" v-model="actionTime" class="mr-3"
            @input="sendActionTime"   :readonly="action?.type === 'Call Recording'" />
          <v-icon v-else class="mr-3" @click="
            showDateTimeInput = true;
          setCurrentTime();
          ">
            mdi-calendar
          </v-icon>

          <v-text-field label="comment" variant="solo" class="ma-2" v-model="comment"
            @input="sendComment"></v-text-field>

          <v-icon class="ml-2" @click="removeSellerItem(index)">
            mdi-close</v-icon>
        </div>
      </div>
    </div>

    <div v-if="newEntryUserType == 'Self'">
      <!-- Date and Contact Info -->

      <div class="pa-2 rounded-lg ma-1" style="border: gainsboro solid 1px">
        <!-- Tags -->

        <div class="d-flex flex-wrap mt-4">
          <v-chip v-for="action in selfActions[getUser.roles[0]]" :key="action.action"
            :color="action.color + ' lighten-3 ma-1'" prepend-icon="mdi-plus"
            @click="addSelfItem(action.action, action.color)" :disabled="isSelfItemSelected">{{ action.action
            }}</v-chip>
        </div>

        <!-- Inputs Section -->

        <div v-if="isSelfItemSelected" class="d-flex align-center mb-3">
          <!-- <v-chip :color="selfItem.color" text-color="white" small class="mr-2">
                        {{ selfItem.type }}
                    </v-chip> -->
          <v-chip :color="action.color" text-color="white" small class="mr-2">
            {{ action.type }}
          </v-chip>

          <input v-if="actionTime" type="datetime-local" name="datetime" v-model="actionTime" class="mr-3"
            @input="sendActionTime" />
          <v-icon v-else class="mr-3" @click="
            showDateTimeInput = true;
          setCurrentTime();
          ">
            mdi-calendar
          </v-icon>
          <v-text-field label="comment" variant="solo" class="ma-2" v-model="comment"
            @input="sendComment"></v-text-field>

          <v-icon class="ml-2" @click="removeSelfItem()"> mdi-close</v-icon>
        </div>
      </div>
    </div>
  </div>
  
  <v-dialog v-model="callerListDialog" style="max-width: 80%;">
    <v-card>
      <v-card-title>Caller List</v-card-title>
      <v-card-text>
        <v-container>
          <div class="d-flex justify-end">
            <!-- <div class="d-flex mr-4 align-center">
              <label class="mb-5 mr-2">Ignore</label>
              <v-switch v-model="switchIgnore" color="primary"></v-switch>
            </div> -->

            <div class="d-flex mr-4 align-center" v-if="!switchIgnore">
              <label class="mb-5 mr-2">Attached</label>
              <v-switch v-model="switchInsert" color="primary"></v-switch>
            </div>
          </div>

          <v-text-field v-model="searchCaller" label="Search Caller" prepend-inner-icon="mdi-magnify"
            clearable></v-text-field>
            <v-sheet class="scrollable-list">
          <v-row v-for="(caller, index) in filteredCallers" :key="index" @click="selectedCaller = caller"
            class="caller-item" no-gutters
            :class="{ 'selected-caller-backgroun': selectedCaller === caller }"
            >
            <v-col cols="2">
              <strong>{{ caller.contactName ? caller.contactName : "Unsaved Number" }}</strong>
              <p>{{ caller.mobileNumber ? caller.mobileNumber : "" }}</p>
            </v-col>
            <v-col cols="9">

              <v-text-field :value="caller.note" readonly variant="solo"></v-text-field>


            </v-col>
            <v-col cols="1" class="d-flex justify-end">
              <v-icon color="green" size="32px" @click="handleMediaPreview">{{ "mdi-headphones" }}</v-icon>

            </v-col>

          </v-row>
        </v-sheet>
        </v-container>

        <v-divider class="my-3"></v-divider>
        <v-card v-if="selectedCaller" class="selected-caller pa-3">
          <v-card-title>Selected Caller</v-card-title>
          <v-card-text>
            <div class="d-flex">
              <div class="mr-3">
                <strong>{{ selectedCaller.contactName || "Unsaved Number" }}</strong>
                <p>{{ selectedCaller.mobileNumber || "No phone number" }}</p>

              </div>

              <v-text-field :value="selectedCaller.note" readonly variant="solo"></v-text-field>
              <div class="ml-3">              
                <audio ref="dialogAudioPlayer" controls>
                  <source
                  :src="`${apiUrl}/recording?recording=${selectedCaller.recording}`"
/>
                  Your browser does not support the audio element.
                </audio>
              </div>
            </div>

          </v-card-text>


        </v-card>


      </v-card-text>
      <v-card-actions>
        <v-btn variant="text" @click="hadleCaller" :disabled="selectedCaller == null">OK</v-btn>
        <v-btn variant="text" @click="callerListDialog = false">Close</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
  <v-dialog v-model="mediaPreviewDialog" max-width="1024">

  </v-dialog>
</template>
<script>
import globals from '@/globals';
import Service from "@/services/api.service";

import EventBus from "@/commons/EventBus";
import { CommunicationTrailStateEnums } from "@/commons/enums";
import { mapGetters } from "vuex";
import { DateTime } from "luxon";


export default {
  props: [
    "newEntryUserType",
    "resetKey",
    "selectedCommunicationTrailEntry",
    "EntryAction",
  ],
  data() {
    // const currentTime = new Date().toISOString().slice(0, 16);
    return {
      
      CommunicationTrailStateEnums,
      attachment: null,
      action: null,
      actionType: "Seller",
      comment: "",
   
      buyerActions: [
        { action: "Called", color: "pink" },
        { action: "Link Shared", color: "pink" },
        { action: "Visit", color: "blue" },
        { action: "No interest", color: "pink" },
        { action: "Offer", color: "purple" },
        { action: "Agreed to buy", color: "green" },
        { action: "Declined", color: "orange" },
        { action: "Complained", color: "red" },
        { action: "Call Recording", color: "green" },
      ],
      sellerActions: [
        { action: "Called", color: "pink" },
        { action: "Offer decline", color: "orange" },
        { action: "Close", color: "orange" },
        { action: "Visit", color: "blue" },
        { action: "Non Exclusive Agreed", color: "orange" },
        { action: "Exclusive Agreed", color: "orange" },
        { action: "Terms shared", color: "orange" },
        { action: "Document shared", color: "yellow-darken-2" },
        { action: "Call Recording", color: "green" },
      ],
      selfActions: {
        FRANCHISEE: [
          { action: "Inspection", color: "blue" },
          { action: "Call Seller", color: "blue" },
          { action: "Documents Collected", color: "green" },
          { action: "Promo", color: "pink" },
          { action: "Call Buyer", color: "blue" },
          { action: "Documents Requested", color: "orange" },
          { action: "Information Requested", color: "orange" },
          { action: "Terms shared", color: "orange" },
        ],
        MANAGER: [
          { action: "Call Franchisee", color: "blue" },
          { action: "Call Seller", color: "blue" },
          { action: "Call Buyer", color: "blue" },
          { action: "Documents Collected", color: "orange" },
          { action: "Call TC", color: "orange" },
        ],
        CEO: [
          { action: "Call Franchisee", color: "blue" },
          { action: "Call Seller", color: "blue" },
          { action: "Call Buyer", color: "blue" },
          { action: "Documents Collected", color: "orange" },
          { action: "Call TC", color: "orange" },
        ],
        SUPER_ADMIN: [],
        STAFF_GENERAL: [],
        TC: [
          { action: "Call Seller", color: "blue" },
          { action: "Call Buyer", color: "blue" },
          { action: "Call Attorney", color: "blue" },
          { action: "Documents Collected", color: "orange" },
          { action: "Transaction Completed", color: "green" },
          { action: "Call Manager", color: "blue" },
        ],
        BDE: [],
        DATA_ENTRY: [],
      },

      isBuyerItemSelected: false,
      isSellerItemSelected: false,
      isSelfItemSelected: false,

      // currentTime: new Date().toISOString().slice(0, 16),
      // currentTime,
      actionTime: null,
      showDateTimeInput: false,
      callerListDialog: false,
      callerList: [{ name: "madushan", phone: "0756432788", note: "this is the call recording of madushan" },
      { name: "dasun", phone: "0777862788", note: "this is the call recording of dasun" },
      { name: "kalum", phone: "0787862788", note: "this is the call recording of kalum" },
      { name: "", phone: "077868700", note: "this is the call recording of Unknown" }
      ],
      selectedCaller: null,
      searchCaller: null,
      switchIgnore: false,
      switchInsert: false
    };
  },
  computed: {
    ...mapGetters(["getUser"]),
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
    }
  },

  watch: {
    // actionTime(val) {
    //   console.log(">>>>", val);
    // },
    newEntryUserType() {
      this.action = null;
      this.isBuyerItemSelected = false;
      this.isSellerItemSelected = false;
      this.isSelfItemSelected = false;
      this.comment = "";
      this.actionTime = null;
    },
    resetKey() {
      this.action = null;
      this.isBuyerItemSelected = false;
      this.isSellerItemSelected = false;
      this.isSelfItemSelected = false;
      this.actionType = "Seller";
      this.comment = "";
      this.actionTime = null;
    },
    comment(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.sendComment();
      }
    },
    actionTime(newValue, oldValue) {
      if (newValue !== oldValue) {
        this.sendActionTime();
      }
    },
    switchIgnore(newValue, oldValue){
      if (newValue !== oldValue) {
        this.getCallerList();
        this.selectedCaller=null;
      }
        },

    switchInsert(newValue, oldValue){
      if (newValue !== oldValue) {
        this.getCallerList();
        this.selectedCaller=null;
      }
    },
    selectedCaller(newValue, oldValue){
      if(newValue !== oldValue){
        this.$nextTick(() => {
        const audioElement = this.$refs.dialogAudioPlayer;
        if (audioElement) {
          audioElement.load();
        }
      });
      }

    }
   
    

    
  
},
  

  
  mounted() {
    this.updateAttributes();
  },

  methods: {
    setCurrentTime() {
      // If actionTime is empty, set it to current time
      if (!this.actionTime) {
        // Get current time in Asia/Colombo timezone
        const now = DateTime.now().setZone("Asia/Colombo");
        // Format as 'YYYY-MM-DDTHH:mm' for datetime-local input
        this.actionTime = now.toFormat("yyyy-MM-dd'T'HH:mm");
      }
    },
    setActionTime(epoch) {
      if (!epoch) return;
      const date = new Date(epoch)
      this.actionTime = date.toISOString().slice(0, 16); // Convert to "yyyy-MM-dd'T'HH:mm"
    },
    addBuyerItem(type, color) {
      // this.buyerItem = { type, color };

      this.action = { type, color };
    

      if (type === "Call Recording") {
        this.switchIgnore=false;
        this.switchInsert=false;
        this.getCallerList()
       

      } else {
        this.isBuyerItemSelected = true;

        EventBus.emit("actionEvent", this.action);

      }
      
      
    },
    removeBuyerItem() {
      // this.buyerItem = null;
      this.isBuyerItemSelected = false;
      this.action = null;
      this.comment = "";
      this.actionTime = null;
      EventBus.emit("actionEvent", this.action);
    },
    addSellerItem(type, color) {
      // this.sellerItem = { type, color }; 
      this.action = { type, color };
   
      if (type === "Call Recording") {
        this.switchIgnore=false;
        this.switchInsert=false;
        this.getCallerList()
        
       

      } else {
        this.isSellerItemSelected = true;

        EventBus.emit("actionEvent", this.action);

      }


    },
    removeSellerItem() {
      // this.sellerItem = null;
      this.isSellerItemSelected = false;
      this.action = null;
      this.comment = "";
      this.actionTime = null;
      EventBus.emit("actionEvent", this.action);
    },
    addSelfItem(type, color) {
      // this.selfItem = { type, color };
      this.isSelfItemSelected = true;
      this.action = { type, color };
      this.comment = "";
      EventBus.emit("actionEvent", this.action);
    },
    removeSelfItem() {
      // this.selfItem = null;
      this.isSelfItemSelected = false;
      this.action = null;
      this.comment = "";
      this.actionTime = null;
      EventBus.emit("actionEvent", this.action);
    },
    sendComment() {
      console.log(this.comment);
      EventBus.emit("commentSubmitted", this.comment);
    },
    sendActionTime() {
      EventBus.emit("actionTimeSubmitted", this.actionTime);
    },
    clearDocuments() {
      this.attachment = null;
      this.action = "Seller";
      this.comment = "";
      this.actionTime = null;
    },
    buyerUpdate() {
      this.isBuyerItemSelected = true;
      for (let i = 0; i < this.buyerActions.length; i++) {
        let a = this.selectedCommunicationTrailEntry.action;
        if (this.buyerActions[i].action == a) {
          this.action = { type: a, color: this.buyerActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },
    sellerUpdate() {
      this.isSellerItemSelected = true;
      for (let i = 0; i < this.sellerActions.length; i++) {
        let a = this.selectedCommunicationTrailEntry.action;
        if (this.sellerActions[i].action == a) {
          this.action = { type: a, color: this.sellerActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },
    selfUpdate_() {
      this.isSelfItemSelected = true;
      for (let i = 0; i < this.selfActions.length; i++) {
        let a = this.selectedCommunicationTrailEntry.action;
        if (this.selfActions[i].action == a) {
          this.action = { type: a, color: this.selfActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },
    selfUpdate() {
      this.isSelfItemSelected = true;

      // Get the role-specific actions
      const roleActions = this.selfActions[this.getUser.roles[0]] || [];

      // Iterate through the actions for the current role
      for (let i = 0; i < roleActions.length; i++) {
        const currentAction = roleActions[i].action;
        const selectedAction = this.selectedCommunicationTrailEntry.action;

        if (currentAction === selectedAction) {
          this.action = { type: currentAction, color: roleActions[i].color };
          EventBus.emit("actionEvent", this.action);
          break;
        }
      }
    },

    updateAttributes() {
      console.log(">>>>>>>>>>>>>>", this.selectedCommunicationTrailEntry);

      if (this.EntryAction === "UPDATE") {
        switch (this.selectedCommunicationTrailEntry.type) {
          case CommunicationTrailStateEnums.SELLER:
            this.sellerUpdate();
            break;
          case CommunicationTrailStateEnums.BUYER:
            this.buyerUpdate();
            break;
          case CommunicationTrailStateEnums.SELF:
            this.selfUpdate();
            break;

          default:
            this.isBuyerItemSelected = false;
            this.isSellerItemSelected = false;
            this.isSelfItemSelected = false;
            break;
        }

        this.comment = this.selectedCommunicationTrailEntry.comment;
        //This should be converted according to the specific time zone
        this.actionTime = DateTime.fromSeconds(
          this.selectedCommunicationTrailEntry.actionAt
        )
          .setZone("Asia/Colombo")
          .toISO({ suppressMilliseconds: true, includeOffset: false })
          .slice(0, 16);
      }
    },
    hadleCaller() {
      if(this.newEntryUserType === 'Buyer'){
          this.isBuyerItemSelected = true;

      }else{
          this.isSellerItemSelected = true;
         

      }
   
    
    

      this.comment = this.selectedCaller.note;
      this.callerListDialog = false;    
      this.getCallRecording();
      this.setActionTime((this.selectedCaller.callEndedAt-this.selectedCaller.callDuration+ 5.5*60*60)*1000  )

      // EventBus.emit("actionEvent", this.action);


    },

    getCallerList() {

      const options = {
        id: this.getUser.roles[0] === 'FRANCHISEE' ? this.getUser.id : "ALL",
        data: {
          filterData: [
            {
              property: "ignored",
              value:this.switchIgnore,
              operator: "EQUAL"
            },
            {
            property: "attached",
            value: this.switchInsert,
            operator: "EQUAL",
            groupingOperator: "AND"
        }
        
         
          ]
        }

      };
      Service.getCallerList(
        options,
        (response) => {
          this.callerList = response.data;
          this.callerListDialog = true;

        },
        (error) => {
          console.log(error);
        });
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
    const options = {
        id: this.selectedCaller.recording,
        responseType: 'blob'
    };

    Service.getCallRecording(
        options,
        (response) => {
            // Convert response data to a Blob
            let blob = new Blob([response.data], { type: "audio/mp3" });

            // Convert Blob to a File
            let file = new File([blob], ""+this.selectedCaller.recording , { type: "audio/mp3" })
            this.selectedCaller.recordingFile=file;

            this.action.selectedCaller = this.selectedCaller;

            console.log("File object:", file); 

            EventBus.emit("actionEvent", this.action);
            
        },
        (error) => {
            console.error(error);
        }
    );
},





  },
};
</script>
<style scoped>
/* Adjust the calendar icon size */
input[type="datetime-local"]::-webkit-calendar-picker-indicator {
  width: 24px;
  /* Set desired width */
  height: 24px;
  /* Set desired height */
}
.selected-caller-backgroun {
  background-color: #bbc6d1 !important;/* Vuetify primary blue */
  color: black;
   
}

.caller-item {
  padding: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease-in-out;
}

.caller-item:hover {
  background-color: #f0f0f0;
}
.scrollable-list {
  max-height: 600px;
  overflow-y: auto;
  padding: 10px;
}
</style>
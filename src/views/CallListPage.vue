<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper">
      <v-col cols="12" class="colContainerWrapper pa-3">
   
    <v-card style="height: 100%; ">
      <v-card-title>Caller List</v-card-title>
      <v-card-text>
        <v-row style="height:80%;" >
          <v-col>
        <v-container>
          <div class="d-flex justify-end">
            <div 
            v-if= "checkUserPermissions([
                  UserRoleEnums.CEO,
                
                ])"

            
            class="d-flex mr-4 align-center">
              <label class="mb-5 mr-2"
             
              
              >Ignore</label>
              <v-switch v-model="switchIgnore" color="primary"></v-switch>
            </div>

            <div class="d-flex mr-4 align-center" v-if="!switchIgnore">
              <label class="mb-5 mr-2">Attached</label>
              <v-switch v-model="switchInsert" color="primary"></v-switch>
            </div>
          </div>
          
          <v-text-field v-model="searchCaller" label="Search Caller" prepend-inner-icon="mdi-magnify"
            clearable></v-text-field>
            <v-container style="overflow-y: auto;" >
          <v-row v-for="(caller, index) in filteredCallers" :key="index" @click="selectedCaller = caller"
            class="caller-item" no-gutters>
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
        </v-container>
     
          
        </v-container>
      </v-col>
      </v-row>
     

     

        <v-divider class="my-3"></v-divider>
        <v-row style="flex-basis: 20%;">
          <v-col>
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




  </div>
</template>
<script>
  import Service from "@/services/api.service";
  import { UserRoleEnums } from "@/commons/enums";

import EventBus from "@/commons/EventBus";
import { mapGetters } from "vuex";
import globals from '@/globals';
import CommonFunctions from "@/commons/CommonFunctions";
export default {


  data() {
      return {
          UserRoleEnums,
          callerListDialog: false,
          callerList: [{ name: "madushan", phone: "0756432788", note: "this is the call recordoing of madushan" },
          { name: "dasun", phone: "0777862788", note: "this is the call recordoing of dasun" },
          { name: "kalum", phone: "0787862788", note: "this is the call recordoing of kalum" },
          { name: "", phone: "077868700", note: "this is the call recordoing of Unkonwn" }
          ],
          selectedCaller: null,
          searchCaller: null,     
      switchIgnore: false,
      switchInsert: false
      };
  },
  mounted(){
    this.getCallerList()

  },
  watch:{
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
  },
  },
  computed:{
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
    },
   
},
  methods:{
      getCallerList() {

const options = {
id: this.getUser.roles[0] === 'FRANCHISEE' ? this.getUser.id : "ALL",
data: {
  filterData: [
    {
      property: "ignored",
      value:this.switchIgnore? this.switchIgnore: false ,
      operator: "EQUAL"
    },
    {
    property: "attached",
    value: this.switchInsert? this.switchInsert: false ,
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
checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
  }

  
};

</script>
<style scoped>
.caller-item {
cursor: pointer;
transition: background-color 0.3s ease-in-out;
}

.caller-item:hover {
background-color: #f0f0f0;
}

</style>
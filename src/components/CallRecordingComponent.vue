<template>
    <div>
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
                                :src="`http://propertyweb-api-d.microrsg.com/recording?recording=/${selectedCaller.recording}`" />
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


    </div>
</template>
<script>
export default {
    data() {
        return {
            callerListDialog: false,
            callerList: [{ name: "madushan", phone: "0756432788", note: "this is the call recordoing of madushan" },
            { name: "dasun", phone: "0777862788", note: "this is the call recordoing of dasun" },
            { name: "kalum", phone: "0787862788", note: "this is the call recordoing of kalum" },
            { name: "", phone: "077868700", note: "this is the call recordoing of Unkonwn" }
            ],
            selectedCaller: null,
            searchCaller: null,
        };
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
    },
    methods:{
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
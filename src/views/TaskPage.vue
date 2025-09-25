<template>
      <div class="content-wrap">
    <v-row
      class="rowContainerWrapper"
      style="flex: 0"

    >
     <v-col cols="12" class="colContainerWrapper px-3 pb-0">

      
       

        <div style="display: flex; justify-content: flex-start">
       
          <v-btn
            class="pa-3 main-btn-theme-class"
            variant="outlined"
            style="
              font-weight: 600;
              font-size: 20px;
              display: flex;
              background-color: white;
            "
            hide-details
            @click="taskLabelDialog=true"
          >
            <v-icon class="mr-3">mdi-plus-box</v-icon>
            Add Label Widget
          </v-btn>
        </div>
      </v-col>
    </v-row>
        <v-row class="mt-4 mx-0 mb-0 pb-3 px-3" >
      <div
        style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
          max-height: calc(100vh - 80px);  
          border-radius: 10px;
            overflow-y: overlay;  
           overflow-x: hidden; 
        "
        class="main-v-card-border-color-class list-wrapper-background-color"
      >
      <v-row class="d-flex align-stretch ml-1 mt-0">
<v-col
  cols="12"
  sm="4"
  v-for="item, index in allMyTask"
  :key="index"
  class="pa-1 ma-0"
>
  <v-card outlined class="d-flex flex-column fill-height" style="max-height: 45vh;">
<v-card-title class="d-flex align-center justify-space-between">
  <v-tooltip bottom v-if="item.label.length > 30">
    <template #activator="{ props }">
      <span v-bind="props">
        {{ item.label.length > 30 ? item.label.slice(0, 27) + '...' : item.label }}
      </span>
    </template>
    <span >{{ item.label }}</span>
    
    
  </v-tooltip>
  <span v-else>{{ item.label }}</span>


  <v-icon
    small
    class="cursor-pointer"
    @click="removeItem(index)"
  >
    mdi-close
  </v-icon>
</v-card-title>

    <v-card-text class="pa-0 ma-0 flex-grow-1">
      <div
        style="height: 35vh; overflow-y: auto; overflow-x: hidden;"
        class="ma-0 pa-0 mr-3"
      >
     <v-row no-gutters>
  <v-col
    cols="12"
    sm="2"
    v-for="task, tIndex in item.tasks"
    :key="tIndex"
    class="pa-1"
  >
    <v-tooltip location="top" class="custom-tooltip">
      <template #activator="{ props }">
        <div
          v-bind="props"
        
          class="cursor-pointer task-box"
          :style="{ backgroundColor: getTaskColor(task.labelList, item.label) }"
          @click="open($event, task)"
        >
          
        </div>
      </template>
      
       <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 50%;
                      max-width: none;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                    <v-card-text>
                      <span>{{ task.taskName }}</span>
                 
                    </v-card-text>
                  </v-card>
    </v-tooltip>


  </v-col>
</v-row>

      </div>
    </v-card-text>
  </v-card>
</v-col>

</v-row>


</div>
<!-- Dialog -->
   
</v-row>
    </div>
     <v-dialog v-model="taskLabelDialog" max-width="400">
      <v-card>
        <v-card-title>Select a Label</v-card-title>

        <v-card-text>
          <v-select
            v-model="selectedLabel"
            :items="labels"
            label="Choose label"
            variant="outlined"
            hide-details
            density="compact"
          />
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text @click="taskLabelDialog= false">Cancel</v-btn>
          <v-btn color="primary" @click="confirmSelection">OK</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


</template>
<script>
import CommonFunctions from "@/commons/CommonFunctions";
import { UserRoleEnums , CommonEnums} from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions, mapGetters } from "vuex";
export default {
  data() {
    return {
      UserRoleEnums,
      CommonEnums,
      taskLabelDialog:false,
      selectedLabel:"",
      labels : [],
      myTaskLabels:[],
      allMyTask:[],
      myTaskLabelsCount:0,
        permission: [        
            UserRoleEnums.CEO,          
          ],
    }

},
mounted(){
  this.getCommon(CommonEnums.TASK_LABELS);
  this.getMyTaskLabels();
 

},
  computed: {
 
    ...mapGetters(["getUser", "getUserDetails"]),
  },

methods:{
   ...mapActions(["setProcessing"]),
       checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    }, 
    confirmSelection(){
      
      this.myTaskLabels.push(this.selectedLabel);
      this.addStaffTaskLabels();
      this.taskLabelDialog=false;
      this.selectedLabel="";

    },

    removeItem(index){
      this.myTaskLabels.splice(index, 1);
      this.addStaffTaskLabels();

    },
  getCommon(type) {
      this.loading = true;
      const options = {
        data: {
          type: type,
        },
      };
      Service.getCommon(
        options,
        (res) => {
          // console.log(res.data);
          this.labels = res.data;
       

          this.loading = false;
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.loading = false;
          this.setProcessing(false);
        }
      );
    },
     getTaskList() {
      this.loading = true;
      for( let i=0; i < this.myTaskLabels.length; i++){
         const currentLabel = this.myTaskLabels[i]; 
        
        let options = {
        data: {
          skip: 0,
          limit: 100,
          filterData: [
            
              {
               groupingOperator:"AND",
                property: "l.label",
                value: currentLabel,
                operator: "STRING_EQUAL"

            }
          ],
          // orderFields: ["t.createdAt desc"],
        },
      };
      if(!this.checkUserPermissions(this.permission)){
        options.data.filterData.push(          

        
            {
              groupingOperator: "AND",
              property: "t.taskAssignor",
              value: this.getUser.id,
              operator: "STRING_EQUAL",
              group: "user",

            },
            {
              groupingOperator: "OR",
              property: "t.taskAssignee",
              value: this.getUser.id,
              operator: "STRING_EQUAL",
              group: "user",

            },

        )

      }

       Service.getTaskList(
        options,
        (response) => {
          const responseTasks = response.data;
          console.log("tasks", responseTasks);
          this.allMyTask.push({
            label:currentLabel,
            tasks:responseTasks
          })
          console.log(this.allMyTask);
          this.loading = false;
       
        },
        (error) => {
          console.log(error);
          this.loading = false;
        }
      );


      }



     
    },
    getMyTaskLabels(){
      const options = {
        id:this.getUser.id,
        data: {
          
        },
      };
      Service.getStaffTaskLabels(
        options,
        (res) => {
          // console.log(res.data);
          this.myTaskLabels = res.data.labels;
          this.allMyTask=[];
            
           this.getTaskList();
       

          this.loading = false;
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.loading = false;
          this.setProcessing(false);
        }
      );

    },
      addStaffTaskLabels(){
      const options = {
        
        data: {
          staffId:this.getUser.id,
          labels:this.myTaskLabels,
          
        },
      };
      Service.updateStaffTaskLabels(
        options,
        (res) => {
          // console.log(res.data);
          this.myTaskLabels = res.data.labels;
          this.allMyTask=[];
            
           this.getTaskList();
       

          this.loading = false;
          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.loading = false;
          this.setProcessing(false);
        }
      );

    },
     getTaskColor(labelList, label) {
      
      const labelObject=labelList.find(l => l.label=label);
     
      return labelObject ? labelObject.color :"";
   
    
  },

open(event , task) {
  console.log("hffffffffff",task);
  // Check if Ctrl (or Cmd on Mac) + Enter is pressed
  if (event.ctrlKey || event.metaKey) {
    const url = this.$router.resolve({
      name: "PropertiesDetailsPage",
      params: {
        id: task.pid,
        class: task.propertyClass,
        
      },
      query: {
        last:"d_l",
        ActiveTab: "TASKS",
      },
    }).href;

    window.open(url, "_blank"); // open in new tab
  } else {
    // default navigation in same tab
    this.$router.push({
      name: "PropertiesDetailsPage",
      params: {
         id:task.pid,
        class:task.propertyClass,
        
      },
      query: {
        last:"d_l",       
        ActiveTab: "TASKS",
      },
    });
  }
},



},
};
</script>
<style>
.task-box {
  width: 100%;          /* fills the column width */
  aspect-ratio: 1 / 1;  /* makes height equal to width */
  transition: border 0.2s;
  border-radius: 4px;   
}

.task-box:hover {
  border: 2px solid black;
}
</style>
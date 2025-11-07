<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
<div
  style="
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 15px;
    flex-wrap: nowrap;
  "
>
  <div
    v-for="(background, index) in backgroundColors"
    :key="index"
    style="display: flex; align-items: center; gap: 8px;"
  >
    <div
      style="width: 20px; height: 20px; border-radius: 4px;"
      :style="{ backgroundColor: background.color }"
    ></div>
    <div>{{ background.status }}</div>
  </div>
</div>



      </v-col>
    </v-row>
    <v-row class="mt-4 mx-0 mb-0 pb-3 px-3">
      <div style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
          max-height: calc(100vh - 80px);
          border-radius: 10px;
          overflow-y: overlay;
          overflow-x: hidden;
        " class="main-v-card-border-color-class list-wrapper-background-color">
        <v-row class="ml-1 mt-0" align="start" no-gutters>
          <v-col cols="12" sm="4" v-for="(item, index) in allMyTask" :key="index" class="pa-1 ma-0"
            style="height: 27vh; width: 100%">
            <v-card outlined class="d-flex flex-column fill-height">
              <v-card-title class="d-flex align-center justify-space-between" style="
                  height: 4vh;
                  background-color: rgb(177, 39, 33);
                  color: white;
                ">
                <v-tooltip bottom v-if="item.label.length > 28">
                  <template #activator="{ props }">
                    <span v-bind="props" style="font-size: 14px; font-weight: bold">
                      {{
                        item.label.length > 28
                          ? item.label.slice(0, 25) + "..."
                          : item.label
                      }}
                    </span>
                  </template>
                  <span style="font-size: 14px; font-weight: bold">{{
                    item.label
                  }}</span>
                </v-tooltip>

                <span v-else style="font-size: 14px; font-weight: bold">{{
                  item.label
                }}</span>

                <!-- <v-btn
  icon
  size="x-small"
 
  @click="removeItem(index)"
>
  <v-icon size="16">mdi-close</v-icon>
</v-btn> -->
              </v-card-title>

              <!-- <v-card-text class="pa-0 ma-0 flex-grow-1">
      <div
        style="height: 20vh; overflow-y: auto; overflow-x: hidden;"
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
   
<div style="background-color: black; color: white; padding:5px; border-radius: 5px;">
  <div>Title : {{ task.taskName }}</div>
  <div>Task Id : {{ task.tid }}</div>
</div>
                      
                 
    </v-tooltip>


  </v-col>
</v-row>

      </div>
    </v-card-text> -->

              <v-card-text class="pa-0 ma-0 flex-grow-1">
                <div style="height: 22vh; overflow-y: auto; overflow-x: hidden" class="ma-0 pa-0 mr-3">
                  <v-row no-gutters>
                    <v-col cols="12" v-for="(task, tIndex) in item.tasks" :key="tIndex" class="pa-1">
                      <v-tooltip v-model="task.tooltipVisible" :open-on-hover="false" :open-on-click="false"
                        location="top" class="custom-tooltip">
                        <template #activator="{ props }">
                          <div v-bind="props" class="cursor-pointer d-flex task-box" :style="{
                            backgroundColor:
                              task.taskAction === 'Complete'
                                ? 'lightgreen'
                                : getCurrentDate > convertTimetoDateInSecond(task.taskEndDate) ? 'red' 
                                    : getEndDateisClosetoCurrentDate(task.taskEndDate) ? 'orange' 
                                : task.taskAction === 'In Progress'
                                  ? '#e8f48c'
                                  : getUser.id === task.taskAssignee &&
                                    getUser.id === task.taskAssignor
                                    ? 'lightblue'
                                    :'',
                          }" @click="open($event, task)" @mouseenter="startTooltipTimer(task)"
                            @mouseleave="cancelTooltipTimer(task)">
                            <strong>{{ task.tid }} :</strong>
                            <p class="ml-1">
                              {{
                                task.taskName.length > 35
                                  ? task.taskName.substring(0, 32) + "..."
                                  : task.taskName
                              }}
                            </p>
                          </div>
                        </template>

                        <!-- Tooltip content -->
                        <div style="
                            background-color: black;
                            color: white;
                            padding: 5px;
                            border-radius: 5px;
                          ">
                          <p>Task : {{ task.taskName }}</p>
                          <p>Task Desc : {{ task.taskComment || "-" }}</p>
                          <p>Task Status : {{ task.taskAction || "-" }}</p>

                          <div v-if="task.pid != getTaskCreatedPropety">
                            <div v-if="!this.propertyDetailObj">
                              <p>Loading other data...</p>
                            </div>
                            <div v-else>
                              <p>
                                Property ID : {{ propertyDetailObj?.propertyId }}
                              </p>
                              <p>
                                Seller Name :
                                {{ propertyDetailObj?.sellerSalutation
                                }}{{ propertyDetailObj?.sellerName }}
                              </p>
                              <p>
                                Seller Phone :
                                {{ propertyDetailObj?.sellAgentMobile || "-" }}
                              </p>
                            </div>
                          </div>
                        </div>
                      </v-tooltip>

                      <!-- <div
 
             :style="{
 
  backgroundColor:
    getUser.id === task.taskAssignee && getUser.id === task.taskAssignor
      ? 'lightblue'
      : task.taskAction === 'Complete'
      ? 'lightgreen'
      : task.taskAction === 'In Progress'
      ? '#e8f48c'
      : ''
}"
  class="cursor-pointer d-flex task-box"
  @click="open($event, task)"
>

  <strong>
    {{ task.tid }} : 
  </strong>
  <p  class="ml-1">{{ task.taskName }}</p>
</div> -->
                    </v-col>
                  </v-row>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
          <template v-if="9 - allMyTask.length > 0">
            <v-col v-for="x in 9 - allMyTask.length" :key="'placeholder-' + x" cols="12" sm="3" class="pa-1 ma-0">
              <v-card outlined style="height: 27vh; width: 100%; visibility: hidden" />
            </v-col>
          </template>
        </v-row>
      </div>
      <!-- Dialog -->
    </v-row>
  </div>
  <v-dialog v-model="taskLabelDialog" max-width="400">
    <v-card>
      <v-card-title>Select a Label</v-card-title>

      <v-card-text>
        <v-select v-model="selectedLabel" :items="labels" label="Choose label" variant="outlined" hide-details
          density="compact" />
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn text @click="taskLabelDialog = false">Cancel</v-btn>
        <v-btn color="primary" @click="confirmSelection">OK</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
<script>
import CommonFunctions from "@/commons/CommonFunctions";
import { UserRoleEnums, CommonEnums } from "@/commons/enums";
import Service from "@/services/api.service";
import { mapActions, mapGetters } from "vuex";
import { PropertyTypeEnums } from "@/commons/enums";
import globals from "@/globals";
export default {
  data() {
    return {
      UserRoleEnums,
      CommonEnums,
      PropertyTypeEnums,
      globals,
      taskLabelDialog: false,
      selectedLabel: "",
      labels: [],
      myTaskLabels: [],
      allMyTask: [],
      myTaskLabelsCount: 0,
      permission: [UserRoleEnums.CEO],
      propertyDetailObj: null,
      loading: false,

       backgroundColors:[
        {status:'Complete', color:'lightgreen'},
        {status:'In Progress', color:'#e8f48c'},
        {status:'My own task' , color: 'lightblue'},
        {status:'The end date has passed' , color: 'red'},
        {status:'The end date will expire in 2 days' , color: 'orange'},


       ]                              

    };
  },
  mounted() {
    this.getCommon(CommonEnums.TASK_LABELS);
    // this.getMyTaskLabels();
  },
  computed: {
    ...mapGetters(["getUser", "getUserDetails"]),
    getTaskCreatedPropety() {
      return globals.TASK_CREATE_PROPERTY;
    },
    getCurrentDate() {
      const now = new Date();
      const elevenFiftyNine = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 0);

      // Convert to seconds
      const elevenFiftyNineInSeconds = Math.floor(elevenFiftyNine.getTime() / 1000);
      console.log(elevenFiftyNineInSeconds);
      return elevenFiftyNineInSeconds;

    },
   
  },

  methods: {
    ...mapActions(["setProcessing"]),
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
        convertTimetoDateInSecond(epochSeconds) {

      // Convert to Date
      const date = new Date(epochSeconds * 1000);

      // Set time to 11:59 PM
      date.setHours(23, 59, 0, 0);

      // Convert back to seconds
      const elevenFiftyNineInSeconds = Math.floor(date.getTime() / 1000);
      console.log(elevenFiftyNineInSeconds);
      return elevenFiftyNineInSeconds;

    },
     getEndDateisClosetoCurrentDate(taskEndDate){
      const currentDate = this.getCurrentDate; // computed property
const taskDate = this.convertTimetoDateInSecond(taskEndDate);

// Find the difference in seconds
const diffInSeconds = taskDate - currentDate;

console.log("diffInSeconds",diffInSeconds);

// Convert to days
const diffInDays = diffInSeconds / (60 * 60 * 24);

if ((diffInDays <= 2 && diffInDays >= 0) || diffInDays==0) {
  console.log("✅ Task ends within 2 days");
  return true;
} 
    },

    confirmSelection() {
      this.myTaskLabels.push({
        label: this.selectedLabel,
        createdAt: Math.floor(Date.now() / 1000),
      });
      this.addStaffTaskLabels();
      this.taskLabelDialog = false;
      this.selectedLabel = "";
    },

    removeItem(index) {
      this.myTaskLabels.splice(index, 1);
      this.addStaffTaskLabels();
    },

    startTooltipTimer(task) {
      // Make sure array slot exists and set false initially
      task.tooltipVisible = false;

      // Delay tooltip show by 2 seconds
      task.tooltipTimers = setTimeout(() => {
        task.tooltipVisible = true;
        this.onTaskHover(task); // optional — if you want to fetch details
      }, 700);
    },
    cancelTooltipTimer(task) {
      clearTimeout(task.tooltipTimers);
      task.tooltipVisible = false;
    },
    onTaskHover(task) {
      this.propertyDetailObj = null;

      if (task.propertyClass === PropertyTypeEnums.HOUSE) {
        this.getHouse(task.pid);
      }

      if (task.propertyClass === PropertyTypeEnums.APARTMENT) {
        this.getApartment(task.pid);
      }

      if (task.propertyClass === PropertyTypeEnums.LAND) {
        this.getLand(task.pid);
      }
      console.log(task);
    },

    getApartment(id) {
      // this.setProcessing(true);
      this.loading = true;
      const options = {
        id: id,
        data: {},
      };

      Service.getApartment(
        options,
        (response) => {
          this.propertyDetailObj = response.data;
          // if (this.propertyDetailObj.projectId)
          //   this.getApartmentProject(this.propertyDetailObj.projectId);
          // this.setProcessing(false);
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
    getHouse(id) {
      // this.setProcessing(true);
      this.loading = true;
      const options = {
        id: id,
        data: {},
      };

      Service.getHouse(
        options,
        (response) => {
          this.loading = false;
          this.propertyDetailObj = response.data;
          // this.setProcessing(false);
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
    getLand(id) {
      // this.setProcessing(true);
      this.loading = true;
      const options = {
        id: id,
        data: {},
      };

      Service.getLand(
        options,
        (response) => {
          this.loading = false;
          this.propertyDetailObj = response.data;
          // this.setProcessing(false);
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
          this.myOwnTaskList();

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
    async myOwnTaskList() {
      this.loading = true;
      this.allMyTask = [];
      let options = {
        data: {

          filterData: [
            {
              groupingOperator: "AND",
              property: "t.taskAction",
              value: "Done",
              operator: this.FilteringOperators.STRING_NOT_EQUAL,
            },
            {
              groupingOperator: "AND",
              property: "t.taskAssignor",
              value: this.getUser.id,
              operator: this.FilteringOperators.STRING_EQUAL,
              group: "user",
            },
            {
              groupingOperator: "AND",
              property: "t.taskAssignee",
              value: this.getUser.id,
              operator: this.FilteringOperators.STRING_EQUAL,
              group: "user",
            },
          ],
        },
      };
      const responseCount = await new Promise((resolve, reject) => {
        Service.getTaskCount(
          options,
          (responseCount) => resolve(responseCount.data.count),
          (error) => reject(error)
        );
      });
      options.data.skip = 0;
      options.data.limit = responseCount;
      Service.getTaskList(
        options,
        (response) => {
          if (response.data.length > 0) {
            const tasksWithTooltip = response.data.map((task) => {
              return {
                ...task,
                tooltipVisible: false,
                tooltipTimer: null,
              };
            });
            this.allMyTask.push({
              label: "My Own Tasks",
              tasks: tasksWithTooltip,
            });
          }
          this.getTaskList();
        },
        (error) => {
          console.error("Error loading tasks:", error);
        }
      );
    },
    async getTaskList() {
      this.loading = true;

      try {
        for (let i = 0; i < this.labels.length; i++) {
          const currentLabel = this.labels[i];
          const backslashEscapedLabel = currentLabel.replace(/'/g, "\\'");


          let options = {
            data: {

              filterData: [
                {
                  groupingOperator: "AND",
                  property: "l.label",
                  value: backslashEscapedLabel,
                  operator: this.FilteringOperators.STRING_EQUAL,
                },
                {
                  groupingOperator: "AND",
                  property: "t.taskAction",
                  value: "Done",
                  operator: this.FilteringOperators.STRING_NOT_EQUAL,
                },
              ],
            },
          };

          if (!this.checkUserPermissions(this.permission)) {
            options.data.filterData.push(
              {
                groupingOperator: "AND",
                property: "t.taskAssignor",
                value: this.getUser.id,
                operator: this.FilteringOperators.STRING_EQUAL,
                group: "user",
              },
              {
                groupingOperator: "OR",
                property: "t.taskAssignee",
                value: this.getUser.id,
                operator: this.FilteringOperators.STRING_EQUAL,
                group: "user",
              }
            );
          }

          // Wrap Service.getTaskList in a Promise


          const responseCount = await new Promise((resolve, reject) => {
            Service.getTaskCount(
              options,
              (responseCount) => resolve(responseCount.data.count),
              (error) => reject(error)
            );
          });


          const responseTasks = await new Promise((resolve, reject) => {
            options.data.skip = 0;
            options.data.limit = responseCount;
            Service.getTaskList(
              options,
              (response) => resolve(response.data),
              (error) => reject(error)
            );
          });

          if (responseTasks.length > 0) {
            // Initialize tooltip fields for each task
            const tasksWithTooltip = responseTasks.map((task) => ({
              ...task,
              tooltipVisible: false,
              tooltipTimer: null,
            }));

            // Push to allMyTask
            this.allMyTask.push({
              label: currentLabel,
              tasks: tasksWithTooltip,
            });
          }

          console.log("Added tasks for:", currentLabel);
        }
      } catch (error) {
        console.error("Error loading tasks:", error);
      } finally {
        this.loading = false;
      }
    },

    getMyTaskLabels() {
      const options = {
        id: this.getUser.id,
        data: {},
      };
      Service.getStaffTaskLabels(
        options,
        (res) => {
          const labels = res.data.labels;
          this.myTaskLabels = labels.sort((a, b) => a.createdAt - b.createdAt);
          this.allMyTask = [];

          this.myOwnTaskList();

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
    addStaffTaskLabels() {
      const options = {
        data: {
          staffId: this.getUser.id,
          labels: this.myTaskLabels,
        },
      };
      Service.updateStaffTaskLabels(
        options,
        (res) => {
          // console.log(res.data);
          this.myTaskLabels = res.data.labels;
          this.allMyTask = [];

          this.myOwnTaskList();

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
      const labelObject = labelList.find((l) => (l.label = label));

      return labelObject ? labelObject.color : "";
    },

    open(event, task) {
      // console.log("hffffffffff",task);
      // Check if Ctrl (or Cmd on Mac) + Enter is pressed
      if (event.ctrlKey || event.metaKey) {
        const url = this.$router.resolve({
          name: "PropertiesDetailsPage",
          params: {
            id: task.pid,
            class: task.propertyClass,
          },
          query: {
            last: "d_l",
            ActiveTab: "TASKS",
            task_id: task.taskId,
          },
        }).href;

        window.open(url, "_blank"); // open in new tab
      } else {
        // default navigation in same tab
        this.$router.push({
          name: "PropertiesDetailsPage",
          params: {
            id: task.pid,
            class: task.propertyClass,
          },
          query: {
            last: "d_l",
            ActiveTab: "TASKS",
            task_id: task.taskId,
          },
        });
      }
    },
  },
};
</script>
<style>
.task-box {
  width: 100%;
  /* aspect-ratio: 1 / 1;   */
  transition: border 0.2s;
  border-radius: 4px;
}

.task-box:hover {
  border: 1px solid black;
  padding: 1px;
  /* background-color: aquamarine; */
}
</style>

<template>
    <div v-if="activeTab === tabType.TASKS" style="display: flex; flex-direction: column; flex: 1 0 auto"
        class="scrollabel-div">
        <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto">
            <v-container>
                <!-- Add Main Task Button -->
                <v-btn color="primary" class="mb-4" @click="addTask">Add Main Task</v-btn>
         

              <div v-if="tasks && tasks.length > 0" class="mt-3">
           
                <v-table density="compact" class="mt-2">
                  <thead>
                    <tr>
                      <th style="font-weight: bold;">Task</th>
                      <th style="font-weight: bold;">Assignor</th>
                      <th style="font-weight: bold;">Assignee</th>
                      <th style="font-weight: bold;">Assign Date</th>
                      <th style="font-weight: bold;">End Date</th>
                      <th style="font-weight: bold;">Action</th>
                      <th style="font-weight: bold;">Comment</th>
                      <th style="font-weight: bold;">Label</th>
                      <th style="font-weight: bold;">Calendar Event Created</th>

                      <th style="width: 50px; font-weight: bold;">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(task, index) in tasks" :key="index">
                      <!-- Name -->
                      <td>
                        <div v-if="task.taskName && task.taskName.length > 18">
                          <v-tooltip location="top" class="custom-tooltip">
                            <template v-slot:activator="{ props }">
                              <span v-bind="props">
                                <div>
                                  {{ task.taskName.substring(0, 15) + '...' }}
                                </div>
                              </span>
                            </template>
                            <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: 230px;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                              <v-card-text>
                                <span>{{ task.taskName }}</span>
                              </v-card-text>
                            </v-card>
                          </v-tooltip>
                        </div>
                        <div v-else style="max-width: 150px; white-space: pre-line;">
                          {{ task.taskName|| "New Task" }}
                        </div>

                      </td>

                      <!-- User -->
                      <td>
                           
                        <div v-if="getStaffName(task.taskAssignor) && getStaffName(task.taskAssignor).length > 18">
                          <v-tooltip location="top" class="custom-tooltip">
                            <template v-slot:activator="{ props }">
                              <span v-bind="props">
                                <div>
                              {{ getStaffName(task.taskAssignor).substring(0, 15) + '...' }}

                                </div>
                              </span>
                            </template>
                            <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: 300px;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                              <v-card-text>
                                <span>{{ getStaffName(task.taskAssignor) }}</span>
                              </v-card-text>
                            </v-card>
                          </v-tooltip>
                        </div>
                        <div v-else style="max-width: 150px; white-space: pre-line;">{{ getStaffName(task.taskAssignor) }}
                        </div>

                      </td>
                         
                           <td>
                        <div v-if="getStaffName(task.taskAssignee) && getStaffName(task.taskAssignee).length > 18">
                          <v-tooltip location="top" class="custom-tooltip">
                            <template v-slot:activator="{ props }">
                              <span v-bind="props">
                                <div>
                                  {{ getStaffName(task.taskAssignee).substring(0, 15) + '...' }}
                                </div>
                              </span>
                            </template>
                            <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: 300px;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                              <v-card-text>
                                <span>{{ getStaffName(task.taskAssignee) }}</span>
                              </v-card-text>
                            </v-card>
                          </v-tooltip>
                        </div>
                        <div v-else style="max-width: 150px; white-space: pre-line;">{{ getStaffName(task.taskAssignee) }}
                        </div>

                      </td>

                      <!-- Assign Date -->
                      <td>
                        <div>{{ formatUnix(task.taskAssignDate) }}</div>

                      </td>

                      <!-- End Date -->
                      <td>
                        <div>{{ formatUnix(task.taskEndDate) }}</div>

                      </td>

                      <!-- Action -->
                      <td>
                        <div>{{ task.taskAction }}</div>

                      </td>

                      <!-- Comment -->
                      <td>


                        <div v-if="task.taskComment && task.taskComment.length > 18">



                          <v-tooltip location="top" class="custom-tooltip">
                            <template v-slot:activator="{ props }">
                              <span v-bind="props">
                                <div>
                                  {{ task.taskComment.taskstring(0, 15) + '...' }}
                                </div>
                              </span>
                            </template>
                            <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: 300px;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                              <v-card-text>
                                <span>{{ task.taskComment }}</span>
                              </v-card-text>
                            </v-card>
                          </v-tooltip>
                        </div>

                        <div v-else style="max-width: 150px; white-space: pre-line;">
                          {{ task.taskComment }}
                        </div>

                      </td>

                      <td>
                        <div v-for="(item, index) in task.labelList" :key="index"
                          style="display: flex; align-items: center; margin-bottom: 4px;">
                          <!-- Fixed-size color square -->
                          <div :style="{
                            width: '15px',
                            height: '15px',
                            backgroundColor: item.color,
                            marginRight: '6px',
                            flexShrink: 0
                          }"></div>

                          <!-- Label text -->
                          <span style="word-break: break-word;">{{ item.label }}</span>
                        </div>
                      </td>
                      <td>
                        <v-checkbox v-model="task.createEvent" :readonly="true" color="red-darken-2" />

                      </td>


                      <!-- Action Buttons -->
                      <!-- <td>
                        <v-btn small color="blue" class="px-3 ma-1" variant="outlined"
                          @click.stop="openSubTaskDialog(task, sub, subIndex)" :disabled="task.isEditing ||
                            task.taskAction == 'Done' ||
                            isAnySubtaskWithoustThisEditing(task, sub)">
                          Edit
                        </v-btn>
                      </td> -->
                         <td>
                        <v-btn small color="blue" class="px-3 ma-1" variant="outlined"
                          @click.stop="openTaskDialog(task)">
                          View
                        </v-btn>
                      </td>



                    </tr>
                  </tbody>
                </v-table>
              </div>

            </v-container>
            <v-dialog v-model="showTaskDialog" persistent max-width="600px">
                <v-card>
                    <v-card-title>
                        <span class="text-h5">Task Manager</span>
                    </v-card-title>
                    <v-card-text>
                        <v-container>
                            <v-row>
                                <v-col cols="12" sm="12">
                                    <v-text-field v-model="currentTask.taskName" label="Task Name"
                                        :rules="[(v) => !!v || 'Name is required']" variant="outlined" density="compact"
                                        hide-details />
                                </v-col>

                                <v-col cols="12" sm="6">
                                    <v-menu v-model="currentTask.assignDateMenu" transition="scale-transition" offset-y
                                        :close-on-content-click="false">
                                        <template #activator="{ props }">
                                            <v-text-field v-bind="props"
                                                :model-value="formatUnix(currentTask.taskAssignDate)"
                                                label="Assign Date" readonly
                                                :rules="[(v) => !!v || 'Assign Date is required']" variant="outlined"
                                                density="compact" hide-details />
                                        </template>
                                        <v-date-picker :model-value="toDate(currentTask.taskAssignDate)"
                                            @update:model-value="
                                                currentTask.taskAssignDate = toTimestamp($event);
                                            currentTask.assignDateMenu = false;
                                            " />
                                    </v-menu>
                                </v-col>
                                <v-col cols="12" sm="6">
                                    <v-menu v-model="currentTask.endDateMenu" transition="scale-transition" offset-y
                                        :close-on-content-click="false">
                                        <template #activator="{ props }">
                                            <v-text-field v-bind="props"
                                                :model-value="formatUnix(currentTask.taskEndDate)" label="End Date"
                                                readonly :rules="[(v) => !!v || 'End Date is required']"
                                                variant="outlined" hide-details density="compact" />
                                        </template>
                                        <v-date-picker :model-value="toDate(currentTask.taskEndDate)"
                                            :min="toDate(currentTask.taskAssignDate)" @update:model-value="
                                                currentTask.taskEndDate = toTimestamp($event);
                                            currentTask.endDateMenu = false;
                                            " />
                                    </v-menu>
                                </v-col>
                                <v-col cols="12" sm="6">
                                    <v-select v-model="currentTask.taskAssignor" :items="staffList"
                                        item-title="displayText" item-value="staffId" label="Assignor"
                                        :rules="[(v) => !!v || 'Assignor is required']" variant="outlined" hide-details
                                        density="compact" />
                                </v-col>
                                <v-col cols="12" sm="6">
                                    <v-select v-model="currentTask.taskAssignee" :items="staffList"
                                        item-title="displayText" item-value="staffId" label="Assignee"
                                        :rules="[(v) => !!v || 'Assignee is required']" variant="outlined" hide-details
                                        density="compact" />
                                </v-col>

                                <v-col cols="12">
                                    <v-textarea v-model="currentTask.taskComment" rows="2" label="Comment"
                                        variant="outlined" class="custom-error-field" hide-details density="compact"
                                        :rules="[(v) => !!v || 'Comment is required']" />
                                </v-col>
                                <v-col cols="12" sm="4">
                                    <v-select v-model="currentTask.taskAction"
                                        :items="['Pending', 'In Progress', 'Done']"
                                        :rules="[(v) => !!v || 'Action is required']" hide-details variant="outlined"
                                        density="compact" label="Action" />
                                </v-col>
                                <v-col cols="5">

                                    <v-select v-model="currentTask.label" :items="labels" placeholder="Select a Label"
                                        density="compact" variant="outlined" hide-details></v-select>

                                </v-col>
                                <v-col cols="3">
                                    <v-btn class="mt-1" @click="openAddLabelDialog" variant="outlined">
                                        <v-icon color="red" size="30" class="mr-1">mdi-plus</v-icon>
                                        Label
                                    </v-btn>


                                </v-col>
                                <v-col cols="12">
                                    <div class="d-flex ma-2" v-for="item, index in currentTask.labelList" :key="index">
                                        <strong style="width:330px; margin-top:10px">{{ item.label }}</strong>
                                        <v-btn @click="colorDialog = true; selectedLabelIndex = index; isMTLColor = false"
                                            :style="{
                                                backgroundColor: item.color,
                                                color: item.color?.toLowerCase() === '#ffffff' ? 'black' : 'white',
                                                // border: '1px solid black',


                                            }">
                                            Select Color
                                        </v-btn>
                                        <v-btn class="ml-2 pb-2" icon="mdi-close" color="red" variant="text"
                                            @click="removeLabel(index)"></v-btn>

                                    </div>



                                </v-col>
                                <!-- <v-col cols="6">             
   
                 
   <v-btn @click="colorDialog = true" :style="{ 
  backgroundColor: currentTask.selectedColor,
  color: currentTask.selectedColor?.toLowerCase() === '#ffffff' ? 'black' : 'white',
  // border: '1px solid black',
  height: '40px',
  width: '300px'
 }" >
      Select Color
    </v-btn>
                </v-col> -->
                                <v-col cols="4">
                                    <v-checkbox v-model="currentTask.createEvent" label="Create event"
                                        color="red-darken-3" hide-details density="compact"
                                        :readonly="setCreateEventReadOnly('sub')"></v-checkbox>


                                </v-col>


                                <v-col cols="4">

                                    <v-menu v-model="currentTask.startDateMenu" transition="scale-transition" offset-y
                                        :close-on-content-click="false" v-if="currentTask.createEvent"
                                        :disabled="!isLoggedIn">
                                        <template #activator="{ props }">
                                            <v-text-field v-bind="props"
                                                :model-value="formatUnix(currentTask.startDate)" label="Start Date"
                                                readonly :rules="[(v) => !!v || 'Assign Date is required']"
                                                variant="outlined" density="compact" hide-details />
                                        </template>
                                        <v-date-picker v-if="!setCreateEventReadOnly('sub')"
                                            :model-value="toDate(currentTask.startDate)" @update:model-value="
                                                currentTask.startDate = toTimestamp($event);
                                            currentTask.startDateMenu = false;
                                            " />
                                    </v-menu>


                                </v-col>
                                <v-col cols="4">
                                    <v-text-field v-if="currentTask.createEvent" v-model="currentTask.startTime"
                                        label="Start a time" type="time" hide-details variant="outlined"
                                        density="compact" :disabled="!isLoggedIn"
                                        :rules="[(v) => !!v || 'Start Time is required']"
                                        :readonly="setCreateEventReadOnly('sub')"></v-text-field>

                                </v-col>
                                <v-col cols="10">
                                    <v-select v-model="currentTask.calendar" class="custom-error-field"
                                        v-if="currentTask.createEvent" density="compact" variant="outlined" hide-details
                                        :items="calendarList" item-title="summary" item-value="id"
                                        placeholder="Select a calendar" required
                                        :rules="[(v) => !!v || 'calendar is required']" :disabled="!isLoggedIn"
                                        :readonly="setCreateEventReadOnly('sub')">


                                    </v-select>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card-text>
                    <v-card-actions class="mt-n10">

                        <v-btn color="blue darken-1" text @click="showTaskDialog = false">
                            Cancel
                        </v-btn>
                        <v-btn color="blue darken-1" text @click="validateSave">
                            Save
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>
            <v-dialog v-model="colorDialog" max-width="400">
                <v-card>
                    <v-card-title>Select a Color</v-card-title>
                    <v-card-text>
                        <div class="d-flex flex-wrap">
                            <v-btn v-for="(color, index) in colors" :key="index"
                                :style="{ backgroundColor: color, minWidth: '50px', minHeight: '50px' }" class="ma-2"
                                @click="selectColor(color)"></v-btn>
                        </div>
                    </v-card-text>
                    <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn text @click="colorDialog = false">Close</v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>
            <v-dialog v-model="addLabelDialog" max-width="400" persistent>
                <v-card>
                    <v-card-title>Add New Label</v-card-title>
                    <v-card-text>
                        <v-text-field v-model="newLabelName" label="Label Name" dense hide-details variant="outlined"
                            density="compact"></v-text-field>
                    </v-card-text>
                    <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn text @click="addLabelDialog = false">Cancel</v-btn>
                        <v-btn color="blue" @click="saveLabel" :disabled="!newLabelName.trim()">Add</v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>
            <v-dialog v-model="confirmDialog" max-width="500">
                <v-card>
                    <v-card-title class="text-h6">
                        Confirm Event Creation
                    </v-card-title>

                    <v-card-text>
                        <p style="color:red">
                            Once you create this event, the data <b>cannot be changed</b>.
                            Please review carefully:
                        </p>

                        <v-list density="compact">
                            <v-list-item>
                                <v-list-item-title><b>Start Date:</b> {{ formatUnix(currentTask.startDate)
                                    }}</v-list-item-title>
                            </v-list-item>
                            <v-list-item>
                                <v-list-item-title><b>Start Time:</b> {{ formatTime12h(currentTask.startTime)
                                    }}</v-list-item-title>
                            </v-list-item>
                            <v-list-item>
                                <v-list-item-title><b>Calendar:</b>
                                    {{ currentTask.calendar }}
                                </v-list-item-title>
                            </v-list-item>
                        </v-list>
                    </v-card-text>

                    <v-card-actions>
                        <v-spacer></v-spacer>
                        <v-btn variant="text" color="blue" @click="confirmDialog = false">
                            Cancel
                        </v-btn>
                        <v-btn variant="text" color="red" @click="saveConfirm">
                            Confirm
                        </v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>

        </v-row>
        <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
    </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
import { CommonEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapActions, mapGetters } from "vuex";

export default {
    props: { activeTab: String, tabType: Object, propertyDetailObj: Object },
    data() {
        return {
            CommonEnums,
            tasks: [],
            tempTask: [],
            expandedTasks: [],
            taskPreviousAction: {},
            taskFormValidity: [],
            staffList: [],
            loading: false,
            showTaskDialog: false,
            currentTask: {},
            currentSubTaskTaskIndex: null,
            currentSubTaskIndex: null,
            colorDialog: false,
            colors: [
                '#F44336', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5',
                '#2196F3', '#03A9F4', '#00BCD4', '#009688', '#4CAF50',
                '#8BC34A', '#CDDC39', '#FFEB3B', '#FFC107', '#FF9800',
                '#FF5722', '#795548', '#9E9E9E', '#607D8B', '#000000',
                '#FFFFFF', '#B71C1C', '#880E4F', '#4A148C', '#311B92',
                '#1A237E', '#0D47A1', '#01579B', '#004D40', '#1B5E20'
            ],
            selectedTime: null,
            labels: ["label1", "label2"],
            selectedLabelIndex: null,
            addLabelDialog: false,
            newLabelName: "",
            calendarList: [],
            calendarId: null,
            isLoggedIn: false,
            noLocationMsg: "<No location selected>",
            confirmDialog: false,
            datetimeEnd: "",
            datetimeStart: "",
            subTaskDatetimeEnd: "",
            subTaskdatetimeStart: "",
            selectedTask: "",
            isMTLColor: false,
            taskDatetimeEnd: "",
            taskdatetimeStart: "",


        };

    },
    components: {
        LoadingComponent
    },
    mounted() {
        this.getStaffList();
        this.getCommon(CommonEnums.TASK_LABELS)
        this.setprocessing = false;
    },
    watch: {
        propertyDetailObj: {
            immediate: true,
            handler(newVal) {
                if (newVal && newVal.pid) {
                    this.getTaskList();
                }
            },
        },

        "currentTask.label"(newVal) {
            if (!newVal) return; // ignore null
            console.log("Selected value:", newVal);
            if (!this.currentTask.labelList) {
                this.currentTask.labelList = [];

            }

            // Push to labelList
            this.currentTask.labelList.push({
                label: newVal,
                color: '#1976D2'
            });
            // Optional: reset the select if you want multiple selections
            this.currentTask.label = null;
        },
        'currentTask.createEvent'(newVal) {
            if (newVal) {
                this.initializeGapi();
                if(this.currentTask.isEditing){
                     this.currentTask.startDate =  this.currentTask.taskAssignDate || null;

                }
               
            }
        },


    },
    computed: {
        // isStartTimeDisabled() {
        //   // only access sessionStorage in browser
        //   if (typeof window === 'undefined') return true;
        //   return sessionStorage.getItem('loggedIn') !== 'true';
        // }
            ...mapGetters(["getUser", "getUserDetails"]),
    },

    methods: {
        
        ...mapActions(["setProcessing"]),
    
        colorDialogOn(task, index) {
            this.isMTLColor = true;
            this.selectedTask = task;
            this.colorDialog = true;
            this.selectedLabelIndex = index;

        },
        onChangedCreateEvent(task, newVal) {
            if (newVal) {
                this.initializeGapi();
                task.startDate = task.taskAssignDate || null;
            }
        },
        onLabelSelected(task, newVal) {
            if (!newVal) return;

            console.log("Selected value:", newVal);

            if (!task.labelList) {
                this.$set(task, "labelList", []); // ensure reactivity
            }

            // prevent duplicates

            task.labelList.push({
                label: newVal,
                color: "#1976D2",
            });


            // reset select so user can pick more
            task.label = null;
        },
        // setCreateEventReadOnly(task , mainTaskIndex=-1) {
        //   if (task == "main") {

        //     if (this.tempTask[mainTaskIndex]?.createEvent) {
        //       console.log("this.setCreateEventReadOnly('sub')ppp", this.tempTask[mainTaskIndex]?.createEvent)
        //       return true
        //     } else {
        //       return false
        //     }

        //   } else {
        //     console.log("this.setCreateEventReadOnly('sub')ppp", this.currentSubTaskTaskIndex)
        //     if (this.tempTask[this.currentSubTaskTaskIndex]?.subTasks[this.currentSubTaskIndex]?.createEvent) {
        //        console.log("this.setCreateEventReadOnly('sub')ppp", this.tempTask[this.currentSubTaskTaskIndex]?.subTasks[this.currentSubTaskIndex]?.createEvent)


        //       return true
        //     } else {
        //       return false
        //     }
        //   }

        // },

        setCreateEventReadOnly() {


            if (this.tempTask[this.currentTask.index]?.createEvent) {
                console.log("this.setCreateEventReadOnly('sub')ppp", this.tempTask[this.currentTask.index]?.createEvent)
                return true
            } else {
                return false
            }


        },
        epochToIso(epoch) {
            if (!epoch) return null;

            // Create Date from epoch (ms)
            const date = new Date(epoch * 1000);

            // Convert to ISO string and trim milliseconds + Z
            return date.toISOString().slice(0, 10);
        },
        formatTime12h(time24) {
            if (!time24) return ""
            const [hours, minutes] = time24.split(":").map(Number)

            const suffix = hours >= 12 ? "PM" : "AM"
            const hours12 = ((hours + 11) % 12) + 1

            return `${hours12}:${minutes.toString().padStart(2, "0")} ${suffix}`
        },

        createAppointment(eventData) {
            // const appointmentTypeMap = {
            //   "Buyer-Appointment": "Buyer Appointment",
            //   "Buyer-LeaseAgreement": "Buyer Appointment-LeaseAgreement",
            // };

            // let datetimeStart = `${eventData.startDate}T${eventData.startTime}:00`;

            // const currentTime = new Date().toLocaleString("en-US", {
            //   timeZone: "Asia/Colombo",
            // });

            // if (new Date(datetimeStart).getTime() < new Date(currentTime).getTime()) {
            //   EventBus.emit("showToast", {
            //     type: "error",
            //     message: "Selected time is in the past or now.",
            //     toastId: "00003",
            //   });
            //   return;
            // }
            // const date = new Date(datetimeStart);

            // // date.setTime(date.getTime() + 3600000 * 6.5);
            // date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);

            // let datetimeEnd = eventData.endTime
            //   ? `${eventData.startDate}T${eventData.endTime}:00`
            //   : date.toISOString().slice(0, 19).replace("T", "T");

            // if (new Date(datetimeStart).getTime() > new Date(datetimeEnd).getTime()) {
            //   EventBus.emit("showToast", {
            //     type: "error",
            //     message: "Invalid End Time",
            //     toastId: "00003",
            //   });
            //   return;
            // }

            let datetimeStart = eventData.datetimeStart;
            let datetimeEnd = eventData.datetimeEnd


            const options = {
                data: {
                    propertyId: this.propertyDetailObj.propertyId,
                    calendarId: eventData.selectedCalendar,
                    summary: eventData.title,
                    description: `${this.propertyDetailObj.propertyId}:${eventData.description}`,
                    timeZone: "Asia/Colombo",
                    startDateTime: new Date(datetimeStart).getTime() / 1000,
                    endDateTime: new Date(datetimeEnd).getTime() / 1000,
                    // location:
                    //   eventData.locationLatitude &&
                    //   eventData.locationLongitude
                    //     ? `https://maps.google.com/?q=${eventData.locationLatitude},${eventData.locationLongitude}`
                    //     : this.noLocationMsg,

                    // attendees: eventData.inviteesList
                    //   ? eventData.inviteesList.map((invitee) => ({
                    //       ...invitee,
                    //       role: invitee.role || "",
                    //     }))
                    //   : [],
                    // attendees:[],
                    eventType: "default",
                    creator: sessionStorage.getItem("userEmail"),
                    organizer: eventData.selectedCalendar,
                    // ? eventData.selectedCalendar
                    // : this.calendarId,
                    // roleType: "Task Creater",
                    appointmentType: "Task Event"

                },
            };
            this.loading = true;
            Service.createAppointment(
                options,
                (response) => {
                    console.log("response createAppointment", response);
                    this.createEvent(
                        response.data,
                        eventData,
                        datetimeStart,
                        datetimeEnd
                    );
                },
                (error) => {
                    this.loading = false;
                    EventBus.emit("showToast", {
                        type: "error",
                        message:
                            "Calendar appointment has not been created. Please try again in a few seconds.",
                        toastId: "00002",
                    });
                    console.error("Appointment Crate error", error);
                }
            );
        },
        createEvent(dbresponse, eventData, datetimeStart, datetimeEnd) {
            // this.dialogVisible = true;
            this.loading = true;
            console.log("selectedCalendar", eventData)
            const options = {
                calendarId: eventData.selectedCalendar,
                // ? eventData.selectedCalendar
                // : this.calendarId,
                data: {
                    summary: eventData.title, // Event title
                    description: `${this.propertyDetailObj.propertyId}:${eventData.description}`, // Event description
                    start: {
                        dateTime: datetimeStart, // Replace with dynamic start time
                        timeZone: "Asia/Colombo", // Adjust timezone as needed
                    },
                    end: {
                        dateTime: datetimeEnd, // Replace with dynamic end time
                        timeZone: "Asia/Colombo", // Adjust timezone as needed
                    },
                    ...(eventData.locationLatitude &&
                        eventData.locationLongitude && {
                        location: `https://maps.google.com/?q=${eventData.locationLatitude},${eventData.locationLongitude}`,
                    }),
                    // location:  this.eventData.requestObj.province +
                    // " " +
                    // this.eventData.requestObj.district +
                    // "  " +
                    // this.eventData.requestObj.locationCity +
                    // " " +
                    // this.eventData.requestObj.dsDivision ,
                    ...(eventData.inviteesList?.length > 0 && {
                        attendees: eventData.inviteesList,
                    }),
                    // sendUpdates: "all"
                },
            };

            console.log(JSON.stringify(options));
            Service.createEvent(
                options,
                (response) => {
                    this.loading = false;
                    console.log("Event created:", response);
                    this.createCommunicationTrailAppointment(eventData,
                        dbresponse.appointmentId,
                        dbresponse.appointmentType,
                        dbresponse.startDateTime
                    );

                    EventBus.emit("showToast", {
                        type: "success",
                        message: "Successfully created the calendar event",
                        toastId: "00002",
                    });



                },
                (error) => {
                    this.deleteAppointment(dbresponse.appointmentId);
                    EventBus.emit("showToast", {
                        type: "error",
                        message:
                            "Calendar appointment has not been created. Please try again in a few seconds.",
                        toastId: "00003",
                    });
                    this.loading = false;
                    console.log("Error creating event:", error);
                }
            );
            // this.dialogVisible = false;
            // this.$refs.childRef.resetForm();
        },
        createCommunicationTrailAppointment(eventData, id, action, time) {
            this.loading = true;

            console.log(id, action, time);
            let comment = "";
            // if(this.newEntryUserType === 'Buyer'){
            //   comment =`Appointment Date : ${this.getReadableDateTime(time)} \n Buyer : ${this.selectedBuyer.displayText}`;

            // }else{
            //   comment = `Appointment Date : ${this.getReadableDateTime(time)}`;
            // }    
            comment = eventData.taskType === "SubTask"
                ? "Subtask Created : " + eventData.title
                : "Task Created :  " + eventData.title;

            comment += ` | Task Date: ${this.getReadableDateTime(time)}`;
            const options = {
                data: {
                    propertyId: this.propertyDetailObj.pid,
                    type: "Task Event",
                    ownerId: id,
                    ownerName: eventData.taskType === "SubTask" ? "Subtask Created" : "Task Created",
                    action: action,
                    comment: comment,
                    actionAt: Math.floor(new Date().getTime() / 1000),
                    attachments: [],
                },
            };
            console.log(options.data);
            // this.setProcessing(false);

            Service.createCommunicationTrail(
                options,
                (response) => {
                    this.showTaskDialog = false;
                    this.currentTask = {};
                    this.currentSubTaskTaskIndex = null;
                    this.currentSubTaskIndex = null;
                    console.log(response);
                    // this.getCommunicationTrailsCount();
                    this.loading = false;
                },
                (error) => {
                    console.error(error);
                    this.loading = false;
                    EventBus.emit("showToast", {
                        type: "error",
                        message: error.response.data.fault.description,
                        toastId: "00002",
                    });
                }
            );
        },
        deleteAppointment(appoimentId) {
            const options = {
                id: appoimentId,
                data: {},
            };

            Service.deleteAppointment(
                options,
                (response) => {
                    console.log("Appointment deleted successfuly", response);
                },
                (error) => {
                    console.error("Error Deleting Appointment", error);
                }
            );
        },
        getReadableDateTime(timestamp) {
            // const commonFunctions = new CommonFunctions();
            return CommonFunctions.getReadableDateTime(timestamp);
        },
        openAddLabelDialog() {
            this.newLabelName = "";
            this.addLabelDialog = true;
        },
        saveLabel() {
            this.loading = true;
            if (this.newLabelName.trim() !== "") {
                const type = CommonEnums.TASK_LABELS;
                const options = {
                    data: {
                        type: type,
                        name: this.newLabelName.trim(),
                    },
                };
                Service.createCommon(
                    options,
                    (res) => {
                        // console.log(res.data);
                        if (res) {
                            this.getCommon(type);
                        }

                        this.setProcessing(false);
                    },
                    (err) => {
                        console.log(err);
                        this.loading = false;
                        this.setProcessing(false);
                    }
                );

            }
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
                    this.labels = res.data
                    this.addLabelDialog = false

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

        removeLabel(index) {
            this.currentTask.labelList.splice(index, 1);
        },

        initializeGapi() {
            console.log("Calling initializeGapi>>>>>>>");
            // Check if the user is already logged in
            if (sessionStorage.getItem("loggedIn") == "true") {
                this.$emit("logged-in", "true");

                console.log("User is already signed in");
                return this.getCalendarsList();
            }

            // If GAPI is already initialized, attempt to sign in
            if (Service.initialized) {
                return Service.signIn(
                    () => {
                        this.$emit("logged-in", "true"); // Call your method AFTER successful sign-in
                        this.getCalendarsList(); // Then call getCalendarsList()





                    },

                    (error) => {
                        console.error("Sign-in error:", error);
                        this.currentTask.createEvent = false;
                        this.isLoggedIn = false;

                    }

                );
            }

            console.log("User not logged in or GAPI not initialized");
            this.currentTask.createEvent = false;
            this.isLoggedIn = false;


        },
        getCalendarsList() {
            const options = {};
            Service.getCalendarList(
                options,
                (response) => {
                    console.log("Calendar list loaded>>>>>>");
                    console.log(response.data.items);
                    this.calendarList = response.data.items.filter(
                        (cal) => cal.summary !== "Holidays in Sri Lanka"
                    );
                    this.isLoggedIn = true;

                },
                (error) => {
                    EventBus.emit("showToast", {
                        type: "error",
                        message: error,
                        toastId: "00001",
                    });
                    console.log("error", error);
                    this.isLoggedIn = false;
                }
            );
        },
        addTask() {   
               

           const newTask = {
                id: this.tasks.length + 1,
                taskName: "",
                taskAssignor: this.getUser.id,
                taskAssignee: "",
                taskAssignDate: null,
                taskEndDate: null,
                taskAction: "Pending",
                taskComment: "",
                isEditing: true,
                assignDateMenu: false,
                endDateMenu: false,
                startDateMenu: false,
                labelList: [],
                label: "",
                createEvent: false,
                startTime: '',
                startDate: '',
                calendar: "",
                index: this.tasks.length

            };
            this.openTaskDialog(newTask);

        },

        toggleTaskDetails(index) {
            const i = this.expandedTasks.indexOf(index);
            if (i > -1) this.expandedTasks.splice(i, 1);
            else this.expandedTasks.push(index);
        },
        toggleTaskEditDetails(index) {
            const i = this.expandedTasks.indexOf(index);
            if (i === -1) this.expandedTasks.push(index);
        },
        isTaskExpanded(index) {
            return this.expandedTasks.includes(index);
        },
        toggleEditTask(task, index) {
            if (task.isEditing) {
                if (
                    !task.taskName ||
                    !task.taskUser ||
                    !task.taskAssignDate ||
                    !task.taskEndDate ||
                    !task.taskComment
                ) {
                    EventBus.emit("alert", {
                        type: "warning",
                        message: "Some fields are empty.",
                        toastId: "00003",
                    });

                    return;
                } if (task.createEvent && !this.setCreateEventReadOnly('main', index) && (!task.calendar || !task.startTime || !task.startDate)

                ) {
                    EventBus.emit("alert", {
                        type: "warning",
                        message: "Please Set a valid  time and calendar.",
                        toastId: "00003",
                    });
                    return;
                } else if (task.createEvent) {

                    const startDate = this.epochToIso(task.startDate)
                    console.log("task.startDate", task.startDate);
                    console.log("task.subTaskAssignDate", task.taskAssignDate);
                    console.log("startDate", startDate);
                    this.taskdatetimeStart = `${startDate}T${task.startTime}:00`;
                    const currentTime = new Date().toLocaleString("en-US", {
                        timeZone: "Asia/Colombo",
                    });



                    if (!this.setCreateEventReadOnly('main', index) && new Date(this.taskdatetimeStart).getTime() < new Date(currentTime).getTime()) {
                        EventBus.emit("showToast", {
                            type: "error",
                            message: "Selected time is in the past or now.",
                            toastId: "00003",
                        });
                        return;
                    }
                    const date = new Date(this.taskdatetimeStart);
                    console.log("date", date);

                    // date.setTime(date.getTime() + 3600000 * 6.5);
                    // date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);
                    date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);


                    this.taskdatetimeEnd = date.toISOString().slice(0, 19).replace("T", "T");

                    // if (new Date(datetimeStart).getTime() > new Date(datetimeEnd).getTime()) {
                    //   EventBus.emit("showToast", {
                    //     type: "error",
                    //     message: "Invalid End Time",
                    //     toastId: "00003",
                    //   });
                    //   return;
                    // }

                    if (task.createEvent && !this.setCreateEventReadOnly('main', index)) {
                        console.log("this.setCreateEventReadOnly('main')", this.setCreateEventReadOnly('main', index));
                        this.currentTask.type = "main";
                        this.currentTask.value = task;
                        this.currentTask.index = index;
                        this.confirmDialog = true;

                    } else {
                        this.confirmDialog = false;
                        this.saveTask(task, index, -1, this.taskdatetimeStart, this.taskdatetimeEnd);

                    }

                } else {
                    task.createEvent = false;
                    task.calendar = "",
                        task.startDate = "",
                        task.startTime = ""

                    this.saveTask(task);
                }
            } else {
                task.isEditing = !task.isEditing;
            }


        },

        toggleEditSubTask(sub, task) {
            if (sub.isEditing) {
                if (
                    !sub.subTaskName ||
                    !sub.subTaskUser ||
                    !sub.subTaskAssignDate ||
                    !sub.subTaskEndDate ||
                    !sub.subTaskComment
                ) {
                    EventBus.emit("alert", {
                        type: "warning",
                        message: "Some fields are empty.",
                        toastId: "00003",
                    });

                    return;
                } else {
                    // task.subTasks.push(sub);
                    this.saveTask(task);
                }
            }

            sub.isEditing = !sub.isEditing;
        },
        formatUnix(ts) {
            if (!ts) return "";
            // Convert to milliseconds and create Date object
            const date = new Date(ts * 1000);
            // Adjust for timezone offset to get the correct local date
            const adjustedDate = new Date(date.getTime() + (date.getTimezoneOffset() * 60000));
            return adjustedDate.toLocaleDateString("en-US", {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        },
        isAnySubtaskEditing(task) {
            return (
                Array.isArray(task.subTasks) &&
                task.subTasks.some((sub) => sub.isEditing)
            );
        },
        isAnySubtaskWithoustThisEditing(task, subtask) {
            return (
                Array.isArray(task.subTasks) &&
                task.subTasks.some((sub) => sub.isEditing && subtask.id != sub.id)
            );
        },

        saveTask(task, datetimeStart, datetimeEnd) {
            console.log("datetimeStart, datetimeEnd", datetimeStart, datetimeEnd);
            console.log("datetimeStart, datetimeEnd", datetimeStart, datetimeEnd);
            console.log("StartDate", task.startDate);
            console.log("Starttime", task.startTime);
              this.loading = true;

            const options = {
                data:{
                    pid: this.propertyDetailObj.pid,
                taskName: task.taskName,
                taskAssignor: task.taskAssignor,
                taskAssignee: task.taskAssignee,
                taskAssignDate: task.taskAssignDate,
                taskEndDate: task.taskEndDate,
                taskAction: task.taskAction,
                taskComment: task.taskComment,
                createEvent: task.createEvent,
                calendar: task.calendar,
                eventStartAt: this.combineDateAndTime(task.startDate, task.startTime),
                labelList: task.labelList,

                }
                

            };
            const isTaskExist = this.tempTask.some((t) => t.id === task.id);
            if (!isTaskExist) {
                console.log("saveTask", options);



                  Service.createTask(
                    options,
                    async (response) => {
                      EventBus.emit("showToast", {
                        type: "success",
                        message: `Saved Changes `,
                        toastId: "00001",
                      });
                      task.isEditing = !task.isEditing;
                      console.log(response.data);




                  if(task?.createEvent && !this.setCreateEventReadOnly()){
                          const eventData = {
                          datetimeStart: datetimeStart,
                          datetimeEnd: datetimeEnd,
                          title: task.taskName,
                          description: task.taskComment,
                          selectedCalendar: task.calendar,
                          locationLatitude: 0,
                          locationLongitude: 0,
                          taskType: "MainTask",
                          inviteesList: [],

                        } 
                        // console.log("eventData",eventData)
                        this.createAppointment(eventData);

                      }
this.loading = false;
                      this.getTaskList();

                    },
                    (error) => {
                      console.log(error);
                      this.loading = false;
                    }
                  );


            } else {
                options.taskId = task.id;


                  Service.updateTask(
                    options,
                    async (response) => {
                      EventBus.emit("showToast", {
                        type: "success",
                        message: `Saved Changes `,
                        toastId: "00001",
                      });
                      task.isEditing = !task.isEditing;
                      console.log(response.data);

                    if(task?.createEvent && !this.setCreateEventReadOnly()){
                          const eventData = {
                          datetimeStart: datetimeStart,
                          datetimeEnd: datetimeEnd,
                          title: task.taskName,
                          description: task.taskComment,
                          selectedCalendar: task.calendar,
                          locationLatitude: 0,
                          locationLongitude: 0,
                          taskType: "MainTask",
                          inviteesList: [],

                        } 
                        // console.log("eventData",eventData)
                        this.createAppointment(eventData);

                      }
this.loading = false;
                     this.getTaskList();

                    },
                    (error) => {
                      console.log(error);
                      this.loading = false;
                    }
                  );

            }

            // task.isEditing = false;
        },
        cancelEditTask(task, index) {
            console.log("this.tempTask", this.tempTask);

            const isTaskExist = this.tempTask.some((t) => t.id === task.id);
            if (isTaskExist) {
                // this.tasks[index] = { ...this.tempTask[index] };
                this.tasks[index] = JSON.parse(JSON.stringify(this.tempTask[index]));
                // this.tasks[index].isEditing= true;
            } else {
                // const reSetTask ={
                //   taskName: "Task" + (this.tasks.length + 1),
                //   taskUser: "", taskAssignDate: null,
                //   taskEndDate: null,
                //   taskAction: "Pending",
                //   taskComment: "",
                //   isEditing: true,
                //   assignDateMenu: false,
                //   endDateMenu: false,
                //   subTasks: []

                // }
                this.tasks.splice(index, 1);
            }
        },
        cancelEditSubTask(task, index, subIndex) {
            console.log(task, index, subIndex);

            const isTaskExist = this.tempTask.some((t) => t.id === task.id);
            if (isTaskExist) {
                const isTaskSubExist = this.tempTask[index].subTasks.some(
                    (st) => st.id === task.subTasks[subIndex].id
                );
                if (isTaskSubExist) {
                    // this.tasks[index].subTasks[subIndex] = { ...this.tempTask[index].subTasks[subIndex] };
                    this.tasks[index].subTasks[subIndex] = JSON.parse(
                        JSON.stringify(this.tempTask[index].subTasks[subIndex])
                    );
                    this.tasks[index].isEditing = false;
                } else {
                    this.tasks[index].subTasks.splice(subIndex, 1);
                }
            } else {
                this.tasks[index].subTasks.splice(subIndex, 1);
            }
        },
        onTaskActionChange(task, newValue) {
            // Store previous action if not already stored
            console.log("Selected:", newValue, task);

            const tempTask = this.tempTask.find((t) => t.id === task.id);
            const anySubtaskNotDone = task.subTasks.some(
                (sub) => sub.subTaskAction !== "Done"
            );

            // If user selects "Done"
            if (task.taskAction === "Done" && anySubtaskNotDone) {
                // Show info message

                EventBus.emit("alert", {
                    type: "info",
                    message: "Cannot mark task as Done: some subtasks are not Done.",
                    toastId: "00003",
                });

                // Reset to previous action
                task.taskAction = tempTask.taskAction;
            }
        },
        toDate(ts) {
            if (!ts) return null;
            const date = new Date(ts * 1000);
            // Adjust for timezone offset to get the correct local date
            return new Date(date.getTime() + (date.getTimezoneOffset() * 60000));
        },
        toTimestamp(date) {
            if (!date) return null;
            // Remove timezone adjustment before converting to timestamp
            const adjustedDate = new Date(date.getTime() - (date.getTimezoneOffset() * 60000));
            return Math.floor(adjustedDate.getTime() / 1000);
        },
        getTaskList() {
            this.loading = true;
            console.log("this.propertyDetailObj", this.propertyDetailObj);

            const options = {
                data: {
                    skip: 0,
                    limit: 100,
                },
                filterData: [

                    //   {
                    //    groupingOperator:"AND",
                    //     property: "t.taskAssignor",
                    //     value: "231dae7b-953e-4e5d-925d-20ef8b4acea5",
                    //     operator: "STRING_EQUAL"

                    // },  

                    {
                        groupingOperator: "AND",
                        property: "t.pid",
                        value: this.propertyDetailObj.pid,
                        operator: "STRING_EQUAL"

                    }
                ]


            };

            Service.getTaskList(
                options,
                (response) => {
                    const responseTasks = response.data;
                    console.log("tasks", responseTasks);
                    this.tasks = responseTasks.map(task => {
  const hasEvent = task.eventStartAt && task.eventStartAt > 0;

  return {
    id: task.taskId,
    taskName: task.taskName,
    taskAssignor: task.taskAssignor,
    taskAssignee: task.taskAssignee,
    taskAssignDate: task.taskAssignDate,
    taskEndDate: task.taskEndDate,
    taskAction: task.taskAction,
    taskComment: task.taskComment,
    createEvent: task.createEvent,
    calendar: task.calendar,
    startDate: hasEvent ? this.convertEpochToDate(task.eventStartAt) : null,
    startTime: hasEvent ? this.convertEpochToTime(task.eventStartAt) : null,
    labelList: task.labelList,
    label: "",
    isEditing:false,
  };
});
                     console.log("tasksgggggggggg", this.tasks);
                    this.tempTask = JSON.parse(JSON.stringify(this.tasks));
                    this.loading = false;
                },
                (error) => {
                    console.log(error);
                    this.loading = false;
                }
            );
        },

      



        getStaffList() {
            this.loading = true;

            const options = {
                data: {},
            };

            Service.getStaffList(
                options,
                (response) => {
                    this.staffList = response.data
                        .map((staff) => ({
                            staffId: staff.staffId, // Ensure this matches the correct field for the unique ID
                            staffEmails: staff.emails,
                            displayText: `${staff.fullName} - ${staff.mobileNumber}`, // Combine full name and mobile number
                        }))
                        .sort((a, b) => a.displayText.localeCompare(b.displayText));
                    this.loading = false;
                },
                (error) => {
                    console.log("error", error);
                    this.loading = false;
                }
            );
        },
        getStaffName(staffId) {
            const staff = this.staffList.find((s) => s.staffId === staffId);
            return staff ? staff.displayText : "";
        },
        // New method to open the dialog
        openTaskDialog(task) {
            this.currentTask=task;

            this.showTaskDialog = true;
        },
        validateSave() {
            if (
                !this.currentTask.taskName ||
                !this.currentTask.taskAssignor ||
                !this.currentTask.taskAssignee ||
                !this.currentTask.taskAssignDate ||
                !this.currentTask.taskEndDate
            ) {
                EventBus.emit("alert", {
                    type: "warning",
                    message: "Please fill in all required fields.",
                    toastId: "00003",
                });
                return;
            }
            if (
                (this.currentTask.createEvent && !this.setCreateEventReadOnly('sub')) && (!this.currentTask.calendar || !this.currentTask.startTime || !this.currentTask.startDate)

            ) {
                EventBus.emit("alert", {
                    type: "warning",
                    message: "Please Set a valid  time and calendar.",
                    toastId: "00003",
                });
                return;
            } else if (this.currentTask.createEvent) {

                const startDate = this.epochToIso(this.currentTask.startDate)
                console.log("this.currentTask.startDate", this.currentTask.startDate);
                console.log("currentTask.subTaskAssignDate", this.currentTask.taskAssignDate);
                console.log("startDate", startDate);
                this.taskdatetimeStart = `${startDate}T${this.currentTask.startTime}:00`;
                const currentTime = new Date().toLocaleString("en-US", {
                    timeZone: "Asia/Colombo",
                });



                if (new Date(this.taskdatetimeStart).getTime() < new Date(currentTime).getTime() && !this.setCreateEventReadOnly('sub')) {
                    EventBus.emit("showToast", {
                        type: "error",
                        message: "Selected time is in the past or now.",
                        toastId: "00003",
                    });
                    return;
                }
                const date = new Date(this.taskdatetimeStart);
                console.log("date", date);

                // date.setTime(date.getTime() + 3600000 * 6.5);
                // date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);
                date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);


                this.taskdatetimeEnd = date.toISOString().slice(0, 19).replace("T", "T");

                // if (new Date(datetimeStart).getTime() > new Date(datetimeEnd).getTime()) {
                //   EventBus.emit("showToast", {
                //     type: "error",
                //     message: "Invalid End Time",
                //     toastId: "00003",
                //   });
                //   return;
                // }

                if (this.currentTask.createEvent && !this.setCreateEventReadOnly()) {
                    console.log("this.setCreateEventReadOnly('sub')", this.setCreateEventReadOnly());

                    this.confirmDialog = true

                } else {
                    this.confirmDialog = false;
                    this.saveTask(this.currentTask, this.taskdatetimeStart, this.taskdatetimeEnd);

                }

            } else {
                this.currentTask.createEvent = false;
                this.currentTask.calendar = "",
                    this.currentTask.startDate = "",
                    this.currentTask.startTime = ""

                this.saveTask(this.currentTask, -1, -1);

            }

        },

        saveConfirm() {
            this.confirmDialog = false;



            this.saveTask(this.currentTask, this.taskdatetimeStart, this.taskdatetimeEnd);



        },
        saveSubTaskDialog(datetimeStart = 0, datetimeEnd = 0) {
            // Basic validation


            const mainTask = this.tasks[this.currentSubTaskTaskIndex];
            if (mainTask) {
                // Update the original subtask with the new data
                mainTask.subTasks[this.currentSubTaskIndex] = JSON.parse(JSON.stringify(this.currentTask));

                // Save the main task which contains the updated subtask
                this.saveTask(mainTask, this.currentSubTaskTaskIndex, this.currentSubTaskIndex, datetimeStart, datetimeEnd);

                // Close the dialog and reset data
                // this.showTaskDialog = false;
                // this.currentTask = {};
                // this.currentSubTaskTaskIndex = null;
                // this.currentSubTaskIndex = null;
            }
        },
        selectColor(color) {



            if (this.selectedLabelIndex !== null) {

                this.currentTask.labelList[this.selectedLabelIndex].color = color;

            }
            this.colorDialog = false;

        },
    },
};
</script>
<style>
.scrollabel-div {
    display: flex;
    flex: 1 0 auto;
    margin-bottom: 0px;
    height: 400px;
    overflow-y: auto;
}

.custom-tooltip {
    --v-theme-surface-variant: #f5e6b8 !important;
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
</style>

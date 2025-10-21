UpdateE
<template>
  <div    v-if="activeTab === tabType.TASKS"
    style="display: flex; flex-direction: column; flex: 1 0 auto">
    <div class="ml-2 mb-1 ">
       <v-btn color="primary"  @click="addTask" 

          >Add Main Task</v-btn
        >
        </div>
  <div
 
    ref="scrollContainer"
    class="scrollabel-div"
  >
    <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto">
      <v-container>
        <!-- Add Main Task Button -->
     

        <!-- Task List -->
        <v-card 
          v-for="(task, index) in tasks"
          :key="index"
          class="mb-2 pa-1"
          :ref="'task_' + index"
        >
          <!-- Task Header -->
          <v-card-title class="d-flex justify-space-between align-center">
            <div
              style="
                cursor: pointer;
                font-weight: bold;
                display: flex;
                align-items: center;
              "
            >
              <!-- Arrow changes based on expanded state -->
              <v-icon
                small
                @click="toggleTaskDetails(index)"
                style="margin-right: 4px"
              >
                {{ isTaskExpanded(index) ? "mdi-menu-down" : "mdi-menu-right" }}
              </v-icon>

              <!-- Task Name -->
              <div style="display: flex; align-items: center; width: 600px">
                <!-- Display mode -->
                <div
                  v-if="!task.isEditing"
                  style="
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                  @click="toggleTaskDetails(index)"
                >
                  <div v-if="task.taskName && task.taskName.length > 53">
                    <v-tooltip location="top" class="custom-tooltip">
                      <template v-slot:activator="{ props }">
                        <span v-bind="props">
                          <div>
                            {{ task.tid ? task.tid :"<Task Id>"  }} {{  " - " + task.taskName.substring(0, 50) + "..." }}
                          </div>
                        </span>
                      </template>
                      <v-card
                        class="pa-2"
                        elevation="3"
                        style="
                          background-color: #faefce;
                          color: #e74b02;
                          width: 100%;
                          max-width: 500px;
                          min-width: 200px;
                          min-height: 100%;
                        "
                      >
                        <v-card-text>
                          <span>{{ task.tid ? task.tid :"<Task Id>" }} {{  " - " + task.taskName }}</span>
                        </v-card-text>
                      </v-card>
                    </v-tooltip>
                  </div>
                  <div v-else>
                    {{ task.tid ? task.tid :"<Task Id>"   }}
                    {{  " - " + task.taskName }}
                  </div>
                </div>
                <div  v-else class="d-flex">
                <div style="font-size: 16px; font-weight: bold; margin-top: 5px; margin-right: 6px; ">
  {{ task.tid ? task.tid : " " }}
</div>
                   <div style="width:500px">

                   
                <v-text-field
                 
                  v-model="task.taskName"
                  hide-details
                  variant="outlined"
                  density="compact"
                  placeholder="Task Name"
                  style="flex: 1"
                  :rules="[(v) => !!v || 'Task name is required']"
                  :class="{ 'error-border': task.isSaveClicked && !task.taskName }"

                 
                />
                </div>
                </div>

              </div>
            </div>
            <!-- <div v-if="(checkUserPermissions([UserRoleEnums.CEO])  ||
                    getUser?.id == task.taskAssignor)">
              <v-btn
                v-if="task.isEditing"
                small
                @click.stop="cancelEditTask(task, index)"
                color="#B12721"
                class="px-4 ma-1"
                variant="outlined"
              >
                Cancel
              </v-btn>

              <v-btn
                small
                :color="task.isEditing ? 'primary' : 'blue'"
                @click.stop="
                  toggleEditTask(task, index), toggleTaskEditDetails(index)
                "
                :disabled="
                  isAnySubtaskEditing(task) ||
                  (!checkUserPermissions([UserRoleEnums.CEO]) &&
                    getUser?.id != task.taskAssignor)
                "
                class="px-4 ma-1"
                variant="outlined"
              >
                {{ task.isEditing ? "Save" : "Edit" }}
              </v-btn>

              <v-btn
               
                small
                color="secondary"
                @click.stop="addSubTask(task), toggleTaskEditDetails(index)"
                :disabled="
                  task.isEditing ||
                  isAnySubtaskEditing(task) ||
                  task.taskAction !== 'In Progress' ||
                  (!checkUserPermissions([UserRoleEnums.CEO]) &&
                    getUser?.id != task.taskAssignor)
                "
                class="px-4 ma-1"
                variant="outlined"
              >
                Add Subtask
              </v-btn>
            </div>
            <div v-else>
               <v-btn v-if="task.taskAction === 'Pending'"
               
                small
                  color="secondary"
                
                @click.stop="manageInProgress(task), toggleTaskEditDetails(index)"
             
                class="px-4 ma-1"
                variant="outlined"
              >
                In Progress
              </v-btn>
                  <v-btn v-if="task.taskAction === 'In Progress'"
               
                small
               style="background-color: white; color: #F9A825; border: 1px solid #F9A825;"
                @click.stop="manageInComplete(task), toggleTaskEditDetails(index)"
             
                class="px-4 ma-1"
                variant="outlined"
              >
                Complete
              </v-btn>
            </div> -->
          </v-card-title>

          <!-- Task Details -->
          <v-expand-transition>
            <v-card-text v-if="isTaskExpanded(index)" class="pl-4">
              <div v-if="!task.isEditing">
                <v-row>
                  
                  <v-col sm="2" class="mt-n2">
                    <strong>Assignor</strong>
                  </v-col>
                  <v-col sm="4" class="mt-n2">
                    : {{ getStaffName(task.taskAssignor) }}
                  </v-col>
                  <v-col sm="2" class="mt-n2">
                    <strong>Assignee</strong>
                  </v-col>
                  <v-col sm="4" class="mt-n2">
                    : {{ getStaffName(task.taskAssignee) }}
                  </v-col>

                  <v-col sm="2" class="mt-n6">
                    <strong>Assign Date</strong>
                  </v-col>
                  <v-col sm="4" class="mt-n6">
                    : {{ formatUnix(task.taskAssignDate) }}
                  </v-col>
                  <v-col sm="2" class="mt-n6">
                    <strong>End Date</strong>
                  </v-col>
                  <v-col sm="4" class="mt-n6">
                    : {{ formatUnix(task.taskEndDate) }}
                  </v-col>
                  <v-col sm="2" class="mt-n6">
                    <strong>Status</strong>
                  </v-col>
                  <v-col sm="9" class="mt-n6"> : {{ task.taskAction }} </v-col>

                  <v-col sm="2" class="mt-n6">
                    <strong>Comment:</strong>
                  </v-col>
                  <v-col sm="10" class="mt-n6"> : {{ task.taskComment }} </v-col>
                  <v-col sm="2" class="mt-n6">
                    <strong style="font-size: 18px">Labels</strong>
                  </v-col>
                  <v-col sm="10" class="mt-n6">
                    :
                    <div class="mt-n6 ml-2">
                      <div
                        class="d-flex ml-1"
                        v-for="(item, colorIndex) in task.labelList"
                        :key="colorIndex"
                      >
                        <!-- <div
                          style="height: 15px; margin-top: 5px; width: 75px"
                          :style="{
                            backgroundColor: item.color,
                            color:
                              item.color?.toLowerCase() === '#ffffff'
                                ? 'black'
                                : 'white',
                            // border: '1px solid black',
                          }"
                        ></div> -->
                        <strong style="margin-top: 5px; margin-left: 5px">{{
                          item.label
                        }}</strong>
                        <!-- <v-btn @click="colorDialogOn(task, colorIndex)" :style="{
                        backgroundColor: item.color,
                        color:
                          item.color?.toLowerCase() === '#ffffff'
                            ? 'black'
                            : 'white',
                        // border: '1px solid black',
                        pointerEvents: task.isEditing ? 'auto' : 'none',
                      }">
                        {{ "" }}
                      </v-btn> -->
                      </div>
                    </div>
                  </v-col>
                  <v-col cols="2" class="mt-n7">
                    <v-checkbox
                      v-model="task.createEvent"
                      label="Create event"
                      color="red-darken-3"
                      hide-details
                      density="compact"
                      :readonly="
                       !task.isEditing
                      "
                      @update:model-value="onChangedCreateEvent(task, $event)"
                    ></v-checkbox>
                  </v-col>

                  <v-col cols="2" class="mt-n5">
                    {{ formatUnix(task.startDate) }}
                  </v-col>
                  <v-col cols="2" class="mt-n5">
                      <v-checkbox
                      class="mt-n3"
                         v-if="task.isAllDay"
                        v-model="task.isAllDay"
                        label="All day"
                        color="red-darken-3"
                        hide-details
                        density="compact"
                        readonly
                    
                      ></v-checkbox>
                      <div v-else>
                        {{ formatTime12h(task.startTime) }}

                      </div >
                    
                  </v-col>
                  <v-col cols="4" class="mt-n5">
                    <span v-if="task.calendar">
                      <!-- {{ getCalendarName(task.calendar) }} -->
                      {{ task.calendar }}
                    </span>
                    <!-- <span v-else style="color: red;" v-show="task.createEvent">
  You are not signed in to Gmail
</span> -->
                  </v-col>
                       <v-col cols="2" class="mt-n5">
                           <v-btn color="red"
                      
                        @click="openEventDetailsDialog= true , selectedVueEventTask=task"
                        variant="outlined"
                       
                      >
                       
                        View Event
                      </v-btn>
                        
      
                  </v-col>
                </v-row>
              </div>

              <div v-else>
                <!-- Main Task Details -->
                <v-form
                  :ref="'taskForm-' + index"
                  v-model="taskFormValidity[index]"
                >
                  <v-row>
                    <v-col cols="12" sm="6">
                      <div v-if="!task.isEditing">
                        <strong>Assignor:</strong>
                        {{ getStaffName(task.taskAssignor) }}
                      </div>
                      <!-- <v-text-field v-else v-model="task.taskUser" label="Task User" hide-details variant="outlined"
                    density="compact" /> -->
                      <v-select
                        v-else
                        v-model="task.taskAssignor"
                        :items="staffList"
                        label="Assignor"
                        hide-details
                        variant="outlined"
                        density="compact"
                        item-title="displayText"
                        item-value="staffId"
                        :rules="[(v) => !!v || 'User is required']"
                        :menu-props="{ disabled: true }"
                        readonly

                      />
                    </v-col>
                    <v-col cols="12" sm="6">
                      <div v-if="!task.isEditing">
                        <strong>Assignee:</strong>
                        {{ getStaffName(task.taskAssignee) }}
                      </div>
                      <!-- <v-text-field v-else v-model="task.taskUser" label="Task User" hide-details variant="outlined"
                    density="compact" /> -->

                      <v-select
                        v-else
                        v-model="task.taskAssignee"
                        :items="staffList"
                        label="Assignee"
                        hide-details
                        variant="outlined"
                        density="compact"
                        item-title="displayText"
                        item-value="staffId"
                        :rules="[(v) => !!v || 'User is required']"
                        :class="{ 'error-border': task.isSaveClicked && !task.taskAssignee }"
                      />
                    </v-col>

                    <v-col cols="12" sm="2">
                      <div v-if="!task.isEditing">
                        <strong>Assign:</strong>
                        {{ formatUnix(task.taskAssignDate) }}
                      </div>
                      <v-menu
                        v-else
                        v-model="task.assignDateMenu"
                        transition="scale-transition"
                        offset-y
                        :close-on-content-click="false"
                      >
                        <template #activator="{ props }">
                          <v-text-field
                            v-bind="props"
                            :model-value="formatUnix(task.taskAssignDate)"
                            label="Assign Date"
                            readonly
                            hide-details
                            variant="outlined"
                            density="compact"
                            :rules="[(v) => !!v || 'Assign Date is required']"
                            :class="{ 'error-border': task.isSaveClicked && !task.taskAssignDate }"
                          />
                        </template>
                        <v-date-picker
                          :model-value="toDate(task.taskAssignDate)"
                          :max="toDate(task.taskEndDate)"
                          :show-current="true"
                          @update:model-value="
                            task.taskAssignDate = toTimestamp($event);
                            task.assignDateMenu = false;
                          "
                        />
                      </v-menu>
                    </v-col>
                    <v-col cols="12" sm="2">
                      <div v-if="!task.isEditing">
                        <strong>Done:</strong>
                        {{ formatUnix(task.taskEndDate) }}
                      </div>
                      <v-menu
                        v-else
                        v-model="task.endDateMenu"
                        transition="scale-transition"
                        offset-y
                        :close-on-content-click="false"
                      >
                        <template #activator="{ props }">
                          <v-text-field
                            v-bind="props"
                            :model-value="formatUnix(task.taskEndDate)"
                            label="End Date"
                            readonly
                            hide-details
                            variant="outlined"
                            density="compact"
                            :rules="[(v) => !!v || 'End Date is required']"
                             :class="{ 'error-border': task.isSaveClicked && !task.taskEndDate }"
                          />
                        </template>

                        <v-date-picker
                          :model-value="toDate(task.taskEndDate)"
                          :min="toDate(task.taskAssignDate)"
                          @update:model-value="
                            task.taskEndDate = toTimestamp($event);
                            task.endDateMenu = false;
                          "
                        />
                      </v-menu>
                    </v-col>
                    <v-col cols="12" sm="3">
                      <div v-if="!task.isEditing">
                        <strong>Action:</strong> {{ task.taskAction }}
                      </div>
                      <v-select
                        v-else
                        v-model="task.taskAction"
                        :items="['Pending', 'In Progress', 'Complete' ,'Done' ]"
                        label="Action"
                        A
                        hide-details
                        variant="outlined"
                        density="compact"
                        @update:model-value="onTaskActionChange(task, $event)"
                        :rules="[(v) => !!v || 'Action is required']"
                        :readonly="task.isNewTask"
                         :class="{ 'error-border': task.isSaveClicked && !task.taskAction }"
                      />
                    </v-col>
                    <v-col cols="12" class="mt-n3">
                      <div v-if="!task.isEditing">
                        <strong>Comment:</strong> {{ task.taskComment }}
                      </div>
                    
  

  <v-textarea
 
    v-model="task.taskComment"
    placeholder="Enter comment here..."
    rows="2"
    density="compact"
    variant="outlined"
    hide-details
   
  />

                    </v-col>

                    <v-col cols="6" class="mt-n3">
                      <div v-if="!task.isEditing">
                        <strong style="font-size: 20px">Labels:</strong>
                      </div>

                      <v-select
                        v-model="task.label"
                        :items="labels"
                        placeholder="Select a Label"
                        density="compact"
                        v-if="task.isEditing"
                        @update:model-value="onLabelSelected(task, $event)"
                        variant="outlined"
                        hide-details
                        :class="{ 'error-border': task.isSaveClicked && !task.labelList.length > 0 }"
                      ></v-select>
                    </v-col>
                    <v-col cols="6" class="mt-n3">
                      <v-btn
                        class="mt-1"
                        @click="openAddLabelDialog"
                        variant="outlined"
                        v-if="task.isEditing"
                        :disabled="!checkUserPermissions([UserRoleEnums.CEO])"
                      >
                        <v-icon color="red" size="30" class="mr-1"
                          >mdi-plus</v-icon
                        >
                        Label
                      </v-btn>
                    </v-col>
                    <v-col cols="12" class="mt-n3">
                      <div
                        class="d-flex mt-1"
                        v-for="(item, colorIndex) in task.labelList"
                        :key="colorIndex"
                      >
                        <strong style="width: 600px; margin-top: 5px">{{
                          item.label
                        }}</strong>
                        <!-- <v-btn
                          @click="colorDialogOn(task, colorIndex)"
                          :style="{
                            backgroundColor: item.color,
                            color:
                              item.color?.toLowerCase() === '#ffffff'
                                ? 'black'
                                : 'white',
                            // border: '1px solid black',
                            pointerEvents: task.isEditing ? 'auto' : 'none',
                          }"
                        >
                          {{ task.isEditing ? "Change Color" : "" }}
                        </v-btn> -->
                        <v-btn
                          class="ml-2 pb-2"
                          icon="mdi-close"
                          color="red"
                          variant="text"
                          @click="removeMainTaskLabel(task, colorIndex)"
                          v-if="task.isEditing"
                        ></v-btn>
                      </div>
                    </v-col>
                    <!-- <v-col cols="6">             
   
                 
   <v-btn @click="colorDialog = true" :style="{ 
  backgroundColor: dialogSubTask.selectedColor,
  color: dialogSubTask.selectedColor?.toLowerCase() === '#ffffff' ? 'black' : 'white',
  // border: '1px solid black',
  height: '40px',
  width: '300px'
 }" >
      Select Color
    </v-btn>
                </v-col> -->
                    <v-col cols="2" class="mt-n3">
                      <v-checkbox
                        v-model="task.createEvent"
                        label="Create event"
                        color="red-darken-3"
                        hide-details
                        density="compact"
                        :readonly="
                         
                          !task.isEditing
                        "
                        @update:model-value="onChangedCreateEvent(task, $event)"
                      ></v-checkbox>
                    </v-col>

                    <v-col cols="2" class="mt-n3">
                      <div v-if="!task.isEditing" class="mt-3">
                        {{ formatUnix(task.startDate) }}
                      </div>

                      <v-menu
                        v-model="task.startDateMenu"
                        transition="scale-transition"
                        offset-y
                        :close-on-content-click="false"
                        v-else-if="task.createEvent"
                      
                       
                      >
                        <template #activator="{ props }">
                          <v-text-field
                            v-bind="props"
                            :model-value="formatUnix(task.startDate)"
                            label="Start Date"
                            readonly
                            :rules="[(v) => !!v || 'Start Date is required']"
                            variant="outlined"
                            density="compact"
                            hide-details
                            @click="initializeGapi2()"
                            :class="{ 'error-border': task.isSaveClicked && !task.startDate }"
                          />
                        </template>
                        <v-date-picker
                          :model-value="toDate(task.startDate)"
                         
                          @update:model-value="
                            task.startDate = toTimestamp($event);
                            task.startDateMenu = false; 
                          "
                          
                        />
                      </v-menu>
                    </v-col>
                    <v-col cols="2" class="mt-n3">
                      <div v-if="!task.isEditing" class="mt-3">
                        {{ formatTime12h(task.startTime) }}
                      </div>
                      <v-text-field
                        v-else-if="task.createEvent"
                        v-model="task.startTime"
                        label="Start time"
                        type="time"
                        hide-details
                        variant="outlined"
                        density="compact"
                        :disabled="task.isAllDay"
                        :rules="[(v) => !!v || 'Start Time is required']"
                        :class="{ 'error-border': task.isSaveClicked && (!task.startTime && !task.isAllDay ) }"
                        
                        @click="initializeGapi2()"
                      ></v-text-field>
                    </v-col>

                      <v-col cols="2" class="mt-n3">
                        <v-checkbox
                         v-if="task.createEvent"
                        v-model="task.isAllDay"
                        label="All day"
                        color="red-darken-3"
                        hide-details
                        density="compact"
                        :readonly="
                          !task.isEditing
                        "
                    
                      ></v-checkbox>
                       
                    </v-col>
                  
                  </v-row>
                       <v-row class="d-flex ma-1">
                          <v-col cols="5" class="mt-n3">
                      <div v-if="!task.isEditing" class="mt-3">
                        <span v-if="task.calendar">
                          <!-- {{ getCalendarName(task.calendar) }} -->
                          {{ task.calendar }}
                        </span>
                        <span v-else style="color: red">
                          You are not signed in to Gmail
                        </span>
                      </div>
                      <v-select
                        v-model="task.calendar"
                        class="custom-error-field"
                        v-else-if="task.createEvent"
                        density="compact"
                        variant="outlined"
                        hide-details
                        :items="calendarList"
                        item-title="summary"
                        item-value="summary"
                        placeholder="Select a calendar"
                        required
                        :rules="[(v) => !!v || 'calendar is required']"
                       @click="initializeGapi2()"
                      :class="{ 'error-border': task.isSaveClicked && !task.calendar }"
                        
                      >
                      </v-select>
                    </v-col>
                    <v-col cols="7">
                      <div class="d-flex" v-if="task.createEvent" >
                          <div class="mr-3 d-flex align-center">
                <label class="mr-r"
                  ><strong
                    ><span class="mr-1">Location</span>
                    <!-- <span style="color: red">*</span> -->
                  </strong></label
                >
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="propertyLocation"
                  name="location"
                  value="propertyLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="task.selectedLocation"
                   @change="onLocationChange(task)"
                />
                <label for="propertyLocation" class="ma-1"
                  >Property Location</label
                >
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="bimsaraHO"
                  name="location"
                  value="bimsaraHO"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="task.selectedLocation"
                   @change="onLocationChange(task)"
                />
                <label for="bimsaraHO" class="ma-1">Bimsara HO</label>
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="setLocation"
                  name="location"
                  value="setLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="task.selectedLocation"
                  
                />
                <label for="setLocation" class="ma-1">Set The Location</label>
              </div>
              </div>

                    </v-col>
          
            </v-row>
            <v-row class="ma-1" v-if="task.selectedLocation === 'setLocation'">
              <!-- <input type="text" placeholder="Google Maps Location Coordinates" style="
                  width: 100% ;
                  height: 40px;
                  border: none;
                  outline: none;
                  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                " class="rounded-lg pa-2" /> -->

              <!-- <v-textarea
                class="custom-error-field"
                hide-details
                v-model="task.locationPinValue"
                placeholder="Location Details"
                density="compact"
                variant="solo"
                bg-color="white"
                readonly
                :rules="requiredRule"
                required
                rows="2"
              ></v-textarea> -->

              <v-icon
                size="40"
                style="cursor: pointer"
                @click="onClickLocationPin(task)"
                >mdi-map-marker-outline</v-icon
              >
            </v-row>
        
<div v-if="task.locationLatitude && task.locationLongitude">
  <b>Appointment Location:</b>
  <a
    :href="`https://maps.google.com/?q=${task.locationLatitude},${task.locationLongitude}`"
    target="_blank"
    style="color: #1976d2; text-decoration: underline;"
  >
   {{ `https://maps.google.com/?q=${task.locationLatitude},${task.locationLongitude}` }}
  </a>
</div>
            <div v-if="task.createEvent" v-html="commentPropertyDetails" style="white-space: pre-line; font-family: inherit;">
  </div>
            <v-row class="ma-1">
              
              <label class="mb-1 mt-3"  v-if="task.createEvent"><strong> General Note</strong> </label>
              <br />
              
              <textarea v-model="task.description"  v-if="task.createEvent"  style="
                  width: 750px;
                  outline: none;
                  border: 1px solid gainsboro;
                  min-height: 100px;
                  font-size: 14px;
                  display: flex;
                  padding: 10px;
                 
                " class="rounded-lg pa-2"></textarea>
            </v-row>
                </v-form>
              </div>
              <!-- Subtasks -->
               <v-row class="ma-1">
                   <div v-if="(checkUserPermissions([UserRoleEnums.CEO])  ||
                    getUser?.id == task.taskAssignor)">
              <v-btn
                v-if="task.isEditing"
                small
                @click.stop="cancelEditTask(task, index)"
                color="#B12721"
                class="px-4 ma-1"
                variant="outlined"
              >
                Cancel
              </v-btn>

              <v-btn
                small
                :color="task.isEditing ? 'primary' : 'blue'"
                @click.stop="
                  toggleEditTask(task, index), toggleTaskEditDetails(index)
                "
                :disabled="
                  isAnySubtaskEditing(task) ||
                  (!checkUserPermissions([UserRoleEnums.CEO]) &&
                    getUser?.id != task.taskAssignor)
                "
                class="px-4 ma-1"
                variant="outlined"
              >
                {{ task.isEditing ? "Save" : "Edit" }}
              </v-btn>

              <v-btn
               
                small
                color="secondary"
                @click.stop="addSubTask(task), toggleTaskEditDetails(index)"
                :disabled="
                  task.isEditing ||
                  isAnySubtaskEditing(task) ||
                  task.taskAction !== 'In Progress' ||
                  (!checkUserPermissions([UserRoleEnums.CEO]) &&
                    getUser?.id != task.taskAssignor)
                "
                class="px-4 ma-1"
                variant="outlined"
              >
                Add Subtask
              </v-btn>
            </div>
            <div v-else>
               <v-btn v-if="task.taskAction === 'Pending'"
               
                small
                  color="secondary"
                
                @click.stop="manageInProgress(task), toggleTaskEditDetails(index)"
             
                class="px-4 ma-1"
                variant="outlined"
              >
                In Progress
              </v-btn>
                  <v-btn v-if="task.taskAction === 'In Progress'"
               
                small
               style="background-color: white; color: #F9A825; border: 1px solid #F9A825;"
                @click.stop="manageInComplete(task), toggleTaskEditDetails(index)"
             
                class="px-4 ma-1"
                variant="outlined"
              >
                Complete
              </v-btn>
            </div>
                 </v-row>


              <div
                v-if="task.subTasks && task.subTasks.length > 0"
                class="mt-4"
              >
                <strong>Subtasks:</strong>
                <div style="overflow-x: auto; max-width: 100%">
                  <v-table density="compact" style="min-width: 1600px">
                    <thead>
                      <tr>
                         <th style="font-weight: bold">Task ID</th>
                        <th style="font-weight: bold">Task Name</th>
                        <th style="font-weight: bold">Assignor</th>
                        <th style="font-weight: bold">Assignee</th>
                        <th style="font-weight: bold">Assign Date</th>
                        <th style="font-weight: bold">End Date</th>
                        <th style="font-weight: bold">Status</th>
                        <th style="font-weight: bold">Comment</th>
                        <th style="font-weight: bold">Label</th>
                        <th style="font-weight: bold">
                          Calendar Event Created
                        </th>

                        <th style="width: 50px; font-weight: bold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        v-for="(sub, subIndex) in task.subTasks"
                        :key="subIndex"
                      >
                        <!-- Name -->
                          <td>
                          <div>{{ sub.tid }}</div>
                        </td>
                        <td>
                          <div v-if="sub.taskName && sub.taskName.length > 25">
                            <v-tooltip location="top" class="custom-tooltip">
                              <template v-slot:activator="{ props }">
                                <span v-bind="props">
                                  <div>
                                    {{ sub.taskName.substring(0, 22) + "..." }}
                                  </div>
                                </span>
                              </template>
                              <v-card
                                class="pa-2"
                                elevation="3"
                                style="
                                  background-color: #faefce;
                                  color: #e74b02;
                                  width: 100%;
                                  max-width: 230px;
                                  min-width: 200px;
                                  min-height: 100%;
                                "
                              >
                                <v-card-text>
                                  <span>{{ sub.taskName }}</span>
                                </v-card-text>
                              </v-card>
                            </v-tooltip>
                          </div>
                          <div
                            v-else
                            style="max-width: 150px; white-space: pre-line"
                          >
                            {{ sub.taskName || "New Task" }}
                          </div>
                        </td>

                        <!-- User -->
                        <td>
                          <div
                            v-if="
                              getStaffName(sub.taskAssignor) &&
                              getStaffName(sub.taskAssignor).length > 18
                            "
                          >
                            <v-tooltip location="top" class="custom-tooltip">
                              <template v-slot:activator="{ props }">
                                <span v-bind="props">
                                  <div>
                                    {{
                                      getStaffName(sub.taskAssignor).substring(
                                        0,
                                        15
                                      ) + "..."
                                    }}
                                  </div>
                                </span>
                              </template>
                              <v-card
                                class="pa-2"
                                elevation="3"
                                style="
                                  background-color: #faefce;
                                  color: #e74b02;
                                  width: 100%;
                                  max-width: 300px;
                                  min-width: 200px;
                                  min-height: 100%;
                                "
                              >
                                <v-card-text>
                                  <span>{{
                                    getStaffName(sub.taskAssignee)
                                  }}</span>
                                </v-card-text>
                              </v-card>
                            </v-tooltip>
                          </div>
                          <div
                            v-else
                            style="max-width: 150px; white-space: pre-line"
                          >
                            {{ getStaffName(sub.taskAssignee) }}
                          </div>
                        </td>
                        <td>
                          <div
                            v-if="
                              getStaffName(sub.taskAssignee) &&
                              getStaffName(sub.taskAssignee).length > 18
                            "
                          >
                            <v-tooltip location="top" class="custom-tooltip">
                              <template v-slot:activator="{ props }">
                                <span v-bind="props">
                                  <div>
                                    {{
                                      getStaffName(sub.taskAssignee).substring(
                                        0,
                                        15
                                      ) + "..."
                                    }}
                                  </div>
                                </span>
                              </template>
                              <v-card
                                class="pa-2"
                                elevation="3"
                                style="
                                  background-color: #faefce;
                                  color: #e74b02;
                                  width: 100%;
                                  max-width: 300px;
                                  min-width: 200px;
                                  min-height: 100%;
                                "
                              >
                                <v-card-text>
                                  <span>{{
                                    getStaffName(sub.taskAssignee)
                                  }}</span>
                                </v-card-text>
                              </v-card>
                            </v-tooltip>
                          </div>
                          <div
                            v-else
                            style="max-width: 150px; white-space: pre-line"
                          >
                            {{ getStaffName(sub.taskAssignee) }}
                          </div>
                        </td>

                        <!-- Assign Date -->
                        <td>
                          <div>{{ formatUnix(sub.taskAssignDate) }}</div>
                        </td>

                        <!-- End Date -->
                        <td>
                          <div>{{ formatUnix(sub.taskEndDate) }}</div>
                        </td>

                        <!-- Action -->
                        <td>
                          <div>{{ sub.taskAction }}</div>
                        </td>

                        <!-- Comment -->
                        <td>
                          <div
                            v-if="
                              sub.taskComment && sub.taskComment.length > 18
                            "
                          >
                            <v-tooltip location="top" class="custom-tooltip">
                              <template v-slot:activator="{ props }">
                                <span v-bind="props">
                                  <div>
                                    {{
                                      sub.taskComment.substring(0, 15) + "..."
                                    }}
                                  </div>
                                </span>
                              </template>
                              <v-card
                                class="pa-2"
                                elevation="3"
                                style="
                                  background-color: #faefce;
                                  color: #e74b02;
                                  width: 100%;
                                  max-width: 300px;
                                  min-width: 200px;
                                  min-height: 100%;
                                "
                              >
                                <v-card-text>
                                  <span>{{ sub.taskComment }}</span>
                                </v-card-text>
                              </v-card>
                            </v-tooltip>
                          </div>

                          <div
                            v-else
                            style="max-width: 150px; white-space: pre-line"
                          >
                            {{ sub.taskComment }}
                          </div>
                        </td>

                        <td>
                          <div
                            v-for="(item, index) in sub.labelList"
                            :key="index"
                            style="
                              display: flex;
                              align-items: center;
                              margin-bottom: 4px;
                              max-width: 250px;
                            "
                          >
                            <!-- Fixed-size color square -->
                            <!-- <div
                              :style="{
                                width: '40px',
                                height: '18px',
                                backgroundColor: item.color,
                                marginRight: '6px',
                                flexShrink: 0,
                              }"
                            ></div> -->

                            <!-- Label text -->
                            <span style="word-break: break-word">{{
                              item.label
                            }}</span>
                          </div>
                        </td>
                        <td>
                          <v-checkbox
                            v-model="sub.createEvent"
                            :readonly="true"
                            color="red-darken-2"
                          />
                        </td>

                        <!-- Action Buttons -->
                        <td>
                          <!-- <v-btn small color="blue" class="px-3 ma-1" variant="outlined"
                            @click.stop="openSubTaskDialog(task, sub, subIndex)" :disabled="task.isEditing ||
                              task.taskAction == 'Done' ||
                              isAnySubtaskWithoustThisEditing(task, sub)
                              ">
                            Edit
                          </v-btn> -->
                          <v-btn
                            small
                            color="blue"
                            class="px-3 ma-1"
                            variant="outlined"
                            @click.stop="openSubTaskDialog(task, sub, subIndex)"
                          >
                            View
                          </v-btn>
                        </td>
                      </tr>
                    </tbody>
                  </v-table>
                </div>
              </div>
            </v-card-text>
          </v-expand-transition>
        </v-card>
      </v-container>
      <v-dialog v-model="showSubTaskDialog" persistent max-width="900px">
        <v-card
          :style="{
            backgroundColor: dialogSubTask.isEditing ? 'white' : '#e7e5e5',
            border: dialogSubTask.isEditing ? 'none' : '3px solid blue',
          }"
        >
          <v-card-title>
            <span class="text-h5">
              {{ 
                dialogSubTask.isEditing
                  ? dialogSubTask.isNewTask
                    ? "Add Subtask"
                    : "Edit SubTask - " + dialogSubTask.tid  
                  : "View Subtask - " +  dialogSubTask.tid  
              }}</span
            >
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row justify="end" class="mt-n14">
                <v-col cols="auto">
                  <div class="btn-toggle" v-if="   (checkUserPermissions([UserRoleEnums.CEO]) ||
                    getUser?.id === dialogSubTask.taskAssignor)">
                    <v-btn
                      :class="{ selected: !dialogSubTask.isEditing }"
                      @click="dialogSubTask.isEditing = false"
                      variant="flat"
                      size="small"
                      :disabled="dialogSubTask.isNewTask"
                    >
                      View
                    </v-btn>

                    <v-btn
                      :class="{ selected: dialogSubTask.isEditing }"
                      @click="dialogSubTask.isEditing = true"
                      variant="flat"
                      size="small"
                      :disabled="validateSubTaskEdit(dialogSubTask)"
                    >
                      Edit
                    </v-btn>
                  </div>

                   <div v-else>
               <v-btn v-if="dialogSubTask.taskAction === 'Pending'"
               
                small
                color="secondary"
                @click.stop="manageInProgress(dialogSubTask)"
             
                class="px-4 ma-1"
                variant="outlined"
              >
                In Progress
              </v-btn>
                  <v-btn v-if="dialogSubTask.taskAction === 'In Progress'"
               
                small
                color="blue"
                @click.stop="manageInComplete(dialogSubTask)"
             
                class="px-4 ma-1"
                variant="outlined"
              >
                Complete
              </v-btn>
            </div>
                </v-col>
              </v-row>
              <v-row class="mt-n4">
                <v-col cols="12" sm="12">
                  <v-text-field
                    v-model="dialogSubTask.taskName"
                    label="Task Name"
                    :rules="[(v) => !!v || 'Name is required']"
                    variant="outlined"
                    density="compact"
                    hide-details
                    :readonly="!dialogSubTask.isEditing"
                     :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.taskName }"
                  />
                </v-col>

                <v-col cols="12" sm="6">
                  <v-menu
                    v-model="dialogSubTask.assignDateMenu"
                    transition="scale-transition"
                    offset-y
                    :close-on-content-click="false"
                  >
                    <template #activator="{ props }">
                      <v-text-field
                        v-bind="props"
                        :model-value="formatUnix(dialogSubTask.taskAssignDate)"
                        label="Assign Date"
                        readonly
                        :rules="[(v) => !!v || 'Assign Date is required']"
                        variant="outlined"
                        density="compact"
                        hide-details
                      :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.taskAssignDate }"
                      />
                    </template>
                    <v-date-picker
                      :model-value="toDate(dialogSubTask.taskAssignDate)"
                      v-if="dialogSubTask.isEditing"
                      @update:model-value="
                        dialogSubTask.taskAssignDate = toTimestamp($event);
                        dialogSubTask.assignDateMenu = false;
                      "
                    />
                  </v-menu>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-menu
                    v-model="dialogSubTask.endDateMenu"
                    transition="scale-transition"
                    offset-y
                    :close-on-content-click="false"
                  >
                    <template #activator="{ props }">
                      <v-text-field
                        v-bind="props"
                        :model-value="formatUnix(dialogSubTask.taskEndDate)"
                        label="End Date"
                        readonly
                        :rules="[(v) => !!v || 'End Date is required']"
                        variant="outlined"
                        hide-details
                        density="compact"
                         :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.taskEndDate }"
                      />
                    </template>
                    <v-date-picker
                      :model-value="toDate(dialogSubTask.taskEndDate)"
                      v-if="dialogSubTask.isEditing"
                      :min="toDate(dialogSubTask.taskAssignDate)"
                      @update:model-value="
                        dialogSubTask.taskEndDate = toTimestamp($event);
                        dialogSubTask.endDateMenu = false;
                      "
                    />
                  </v-menu>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select
                    v-model="dialogSubTask.taskAssignor"
                    :items="staffList"
                    item-title="displayText"
                    item-value="staffId"
                    label="Assignor"
                    :rules="[(v) => !!v || 'Assignor is required']"
                    variant="outlined"
                    hide-details
                    density="compact"
                    :menu-props="{ disabled: true }"
                    readonly
                  />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select
                    v-model="dialogSubTask.taskAssignee"
                    :items="staffList"
                    item-title="displayText"
                    item-value="staffId"
                    label="Assignee"
                    :rules="[(v) => !!v || 'Assignee is required']"
                    variant="outlined"
                    hide-details
                    density="compact"
                    :readonly="!dialogSubTask.isEditing"
                         :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.taskAssignee }"
                  />
                </v-col>

                <v-col cols="12">
                  <v-textarea
                    v-model="dialogSubTask.taskComment"
                    rows="2"
                    label="Comment"
                    variant="outlined"
                    class="custom-error-field"
                    hide-details
                    density="compact"
                    :readonly="!dialogSubTask.isEditing"
                  />
                </v-col>
                <v-col cols="12" sm="4">
                  <v-select
                    v-model="dialogSubTask.taskAction"
                    :items="['Pending', 'In Progress', 'Complete' , 'Done'  ]"
                    :rules="[(v) => !!v || 'Action is required']"
                    hide-details
                    variant="outlined"
                    density="compact"
                    label="Action"
                    :readonly="
                      !dialogSubTask.isEditing || dialogSubTask.isNewTask
                    "
                      :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.taskAction }"
                  />
                </v-col>
                <v-col cols="5">
                  <v-select
                    v-model="dialogSubTask.label"
                    :items="labels"
                    placeholder="Select a Label"
                    density="compact"
                    variant="outlined"
                    hide-details
                    :readonly="!dialogSubTask.isEditing"
                      :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.labelList.length >0 }"
                  ></v-select>
                </v-col>
                <v-col cols="3">
                  <v-btn
                    class="mt-1"
                    @click="openAddLabelDialog"
                    variant="outlined"
                    :readonly="!dialogSubTask.isEditing"
                     :disabled="!checkUserPermissions([UserRoleEnums.CEO])"
                  >
                    <v-icon color="red" size="30" class="mr-1">mdi-plus</v-icon>
                    Label
                  </v-btn>
                </v-col>
                <v-col cols="12">
                  <div
                    class="d-flex ma-2"
                    v-for="(item, index) in dialogSubTask.labelList"
                    :key="index"
                  >
                    <strong style="width: 330px; margin-top: 10px">{{
                      item.label
                    }}</strong>
                    <!-- <v-btn
                      @click="
                        colorDialog = true;
                        selectedLabelIndex = index;
                        isMTLColor = false;
                      "
                      :style="{
                        backgroundColor: item.color,
                        color:
                          item.color?.toLowerCase() === '#ffffff'
                            ? 'black'
                            : 'white',
                        // border: '1px solid black'
                        pointerEvents: dialogSubTask.isEditing
                          ? 'auto'
                          : 'none',
                      }"
                    >
                      {{ dialogSubTask.isEditing ? "Change Color" : "" }}
                    </v-btn> -->
                    <v-btn
                      class="ml-2 pb-2"
                      icon="mdi-close"
                      color="red"
                      variant="text"
                      v-show="dialogSubTask.isEditing"
                      @click="removeLabel(index)"
                    ></v-btn>
                  </div>
                </v-col>
                <!-- <v-col cols="6">             
   
                 
   <v-btn @click="colorDialog = true" :style="{ 
  backgroundColor: dialogSubTask.selectedColor,
  color: dialogSubTask.selectedColor?.toLowerCase() === '#ffffff' ? 'black' : 'white',
  // border: '1px solid black',
  height: '40px',
  width: '300px'
 }" >
      Select Color
    </v-btn>
                </v-col> -->
                <v-col cols="3" class="mt-n6">
                  <v-checkbox
                    v-model="dialogSubTask.createEvent"
                    label="Create event"
                    color="red-darken-3"
                    hide-details
                    density="compact"
                    :readonly="
                     !dialogSubTask.isEditing
                    "
                  ></v-checkbox>
                </v-col>

                <v-col cols="3" class="mt-n6">
                  <v-menu
                    v-model="dialogSubTask.startDateMenu"
                    transition="scale-transition"
                    offset-y
                    :close-on-content-click="false"
                    v-if="dialogSubTask.createEvent"
                   
                    
                  >
                    <template #activator="{ props }">
                      <v-text-field
                        v-bind="props"
                        :model-value="formatUnix(dialogSubTask.startDate)"
                        label="Start Date"
                        readonly
                        :rules="[(v) => !!v || 'Assign Date is required']"
                        variant="outlined"
                        density="compact"
                        hide-details
                         @click="dialogSubTask.isEditing && initializeGapi2()"
                           :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.startDate }"
                   
                        
                      />
                    </template>
                    <v-date-picker
                    v-if="dialogSubTask.isEditing"
                    
                      :model-value="toDate(dialogSubTask.startDate)"
                      @update:model-value="
                        dialogSubTask.startDate = toTimestamp($event);
                        dialogSubTask.startDateMenu = false;
                      "
                    />
                  </v-menu>
                </v-col>
                <v-col cols="3" class="mt-n6">
                  <v-text-field
                    v-if="dialogSubTask.createEvent"
                    v-model="dialogSubTask.startTime"
                    label="Start a time"
                    type="time"
                    hide-details
                    variant="outlined"
                    density="compact"
                    @click="dialogSubTask.isEditing && initializeGapi2()"
                    :rules="[(v) => !!v || 'Start Time is required']"
                     :readonly="
                     !dialogSubTask.isEditing
                    "
                    :disabled="dialogSubTask.isAllDay"
                    :class="{ 'error-border': dialogSubTask.isSaveClicked && (!dialogSubTask.startTime && !dialogSubTask.isAllDay ) }"
                  
                    
                  ></v-text-field>
                </v-col>
                
                <v-col cols="3" class="mt-n6">
                   <v-checkbox
                         v-if="dialogSubTask.createEvent"
                        v-model="dialogSubTask.isAllDay"
                        label="All day"
                        color="red-darken-3"
                        hide-details
                        density="compact"
                        :readonly="
                     !dialogSubTask.isEditing"
                    
                      ></v-checkbox>

                </v-col>
                
                <v-col cols="7" class="mt-n4">
                  <v-select
                    v-model="dialogSubTask.calendar"
                    class="custom-error-field"
                    v-if="dialogSubTask.createEvent"
                    density="compact"
                    variant="outlined"
                    hide-details
                    :items="calendarList"
                    item-title="summary"
                    item-value="summary"
                    placeholder="Select a calendar"
                    required
                    :rules="[(v) => !!v || 'calendar is required']"
                 :readonly="
                     !dialogSubTask.isEditing
                    "
                    @click="dialogSubTask.isEditing && initializeGapi2()"
                      :class="{ 'error-border': dialogSubTask.isSaveClicked && !dialogSubTask.calendar }"
                  >
                  </v-select>
                </v-col>

              </v-row>
              <v-row>
            
                <v-col cols="12">
                      <div class="d-flex" v-if="dialogSubTask.createEvent" >
                          <div class="mr-3 d-flex align-center">
                <label class="mr-r"
                  ><strong
                    ><span class="mr-1">Location</span>
                    <!-- <span style="color: red">*</span> -->
                  </strong></label
                >
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="propertyLocation"
                  name="location"
                  value="propertyLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="dialogSubTask.selectedLocation"
                   @change="onLocationChange(dialogSubTask)"
                     :disabled="!dialogSubTask.isEditing"
                />
                <label for="propertyLocation" class="ma-1"
                  >Property Location</label
                >
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="bimsaraHO"
                  name="location"
                  value="bimsaraHO"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="dialogSubTask.selectedLocation"
                   @change="onLocationChange(dialogSubTask)"
                     :disabled="!dialogSubTask.isEditing"
                />
                <label for="bimsaraHO" class="ma-1">Bimsara HO</label>
              </div>

              <div class="mr-3 d-flex align-center">
                <input
                  type="radio"
                  id="setLocation"
                  name="location"
                  value="setLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="dialogSubTask.selectedLocation"
                    :disabled="!dialogSubTask.isEditing"
                  
                />
                <label for="setLocation" class="ma-1">Set The Location</label>
              </div>
                  <div class="mr-3 d-flex align-center" v-if="dialogSubTask.selectedLocation === 'setLocation'">
                 <v-icon
                size="40"
                style="cursor: pointer"
                @click="onClickLocationPin(dialogSubTask)"
                 :disabled="!dialogSubTask.isEditing"
               
                >mdi-map-marker-outline</v-icon
              >
               
              </div>
              </div>
           
              

                    </v-col>
                    </v-row>
         
        
                    <div v-if="dialogSubTask.locationLatitude && dialogSubTask.locationLongitude">
  <b>Appointment Location:</b>
  <a
    :href="`https://maps.google.com/?q=${dialogSubTask.locationLatitude},${dialogSubTask.locationLongitude}`"
    target="_blank"
    style="color: #1976d2; text-decoration: underline;"
  >
   {{ `https://maps.google.com/?q=${dialogSubTask.locationLatitude},${dialogSubTask.locationLongitude}` }}
  </a>
</div>
            <div v-if="dialogSubTask.createEvent" v-html="commentPropertyDetails" style="white-space: pre-line; font-family: inherit;">
  </div>
            <v-row class="ma-1">
              
              <label class="mb-1 mt-3"  v-if="dialogSubTask.createEvent"><strong> General Note : </strong> </label>
              <br />
              
              <textarea v-model="dialogSubTask.description"  v-if="dialogSubTask.createEvent"  style="
                  width: 750px;
                  outline: none;
                  border: 1px solid gainsboro;
                  min-height: 100px;
                  font-size: 14px;
                  display: flex;
                  padding: 10px;
                  
                 
                " class="rounded-lg pa-2"
                 :readonly="
                     !dialogSubTask.isEditing
                    "
                
                ></textarea>
            </v-row>
                 
            </v-container>
          </v-card-text>
          <v-card-actions class="mt-n10">
            <v-btn
              color="red darken-1"
                style="border: 1px solid #E53935; border-radius: 20px;"
              text
              @click="closeSubtask()"
            >
              Close
            </v-btn>
            <v-btn
              color="blue darken-1"
              text
              @click="validateSave"
              v-show="dialogSubTask.isEditing"
                style="border: 1px solid #1E88E5; border-radius: 20px;"
            >
              Save
            </v-btn>
            <!-- <v-btn color="red darken-1" text @click="deleteSubTask" :disabled="dialogSubTask.isEditing" >
              Delete
            </v-btn> -->
          </v-card-actions>
        </v-card>
      </v-dialog>
      <v-dialog v-model="colorDialog" max-width="400">
        <v-card>
          <v-card-title>Select a Color</v-card-title>
          <v-card-text>
            <div class="d-flex flex-wrap">
              <v-btn
                v-for="(color, index) in colors"
                :key="index"
                :style="{
                  backgroundColor: color,
                  minWidth: '50px',
                  minHeight: '50px',
                }"
                class="ma-2"
                @click="selectColor(color)"
              ></v-btn>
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
            <v-text-field
              v-model="newLabelName"
              label="Label Name"
              dense
              hide-details
              variant="outlined"
              density="compact"
            ></v-text-field>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text @click="addLabelDialog = false">Cancel</v-btn>
            <v-btn
              color="blue"
              @click="saveLabel"
              :disabled="!newLabelName.trim()"
              >Add</v-btn
            >
          </v-card-actions>
        </v-card>
      </v-dialog>
      <v-dialog v-model="confirmDialog" max-width="500">
        <v-card>
          <v-card-title class="text-h6"> Confirm Event Creation </v-card-title>

          <v-card-text>
            <p style="color: red">
              Once you create this,  <b>  a Google Calendar event will be generated.</b>
              Please review the details carefully.
            </p>

            <v-list density="compact">
              <v-list-item>
                <v-list-item-title
              
                  ><b>Start Date:</b>
                  {{
                    formatUnix(currentTask.value.startDate)
                  }}</v-list-item-title
                >
                
              </v-list-item >
              <v-list-item v-if="currentTask.value.isAllDay">
              <div class="d-flex align-center">
    <b class="mr-2">Time:</b>
    <v-checkbox
      class="mt-n1"
      v-model="currentTask.value.isAllDay"
      label="All day"
      color="red-darken-3"
      hide-details
      density="compact"
      readonly
    ></v-checkbox>
  </div>
              </v-list-item>
                 <v-list-item v-else>
                <v-list-item-title
                  ><b>Start Time:</b>
                  {{
                    formatTime12h(currentTask.value.startTime)
                  }}</v-list-item-title
                >
              </v-list-item>
              <v-list-item>
                <v-list-item-title
                  ><b>Calendar:</b>
                  <!-- {{ getCalendarName(currentTask.value.calendar) }} -->
                  {{ currentTask.value.calendar }}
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
      <v-dialog v-model="confirmDelteDialog" max-width="500">
        <v-card>
          <v-card-title class="text-h6"> Confirm Event Creation </v-card-title>

          <v-card-text>
            <p style="color: red">
              Are you sure you want to delete This Task? This will also delete
              all related subtasks.
            </p>
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              variant="text"
              color="blue"
              @click="confirmDelteDialog = false"
            >
              Cancel
            </v-btn>
            <v-btn variant="text" color="red" @click="deleteConfirm">
              Confirm
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-row>
    <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
        <SetAcceptableLocation
      :title="'Set Acceptable Location'"
      :locationSelectTopic="'Select Location'"
      :isRadiusInputAvailable="false"
      :showLoactionsDialog="showLoactionsDialog"
      :locationPinsLimit="1"
      :selectedLocationObj="selectedLocationObj"
      @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered"
    />
  </div>
  </div>
  <v-dialog v-model="openEventDetailsDialog" max-width="1000">
      <v-card>
        <v-card-title>Event Details</v-card-title>
        <v-card-text>
          <div class="d-flex">
          <label class="mr-1"
                  ><strong
                    ><span class="mr-1">Location</span>
                    <!-- <span style="color: red">*</span> -->
                  </strong></label
                >
          

              <div class="mr-3 d-flex align-center mt-n1" v-if="selectedVueEventTask.selectedLocation =='propertyLocation'" >
                <input
                  type="radio"
                  id="propertyLocation"
                  name="location"
                  value="propertyLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedVueEventTask.selectedLocation"
                   @change="onLocationChange(selectedVueEventTask)"
                />
                <label for="propertyLocation" class="ma-1"
                  >Property Location</label
                >
              </div>

              <div class="mr-3 d-flex align-center mt-n1"  v-if="selectedVueEventTask.selectedLocation =='bimsaraHO'">
                <input
                  type="radio"
                  id="bimsaraHO"
                  name="location"
                  value="bimsaraHO"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedVueEventTask.selectedLocation"
                   @change="onLocationChange(selectedVueEventTask)"
                />
                <label for="bimsaraHO" class="ma-1">Bimsara HO</label>
              </div>

              <div class="mr-3 d-flex align-center mt-n1"  v-if="selectedVueEventTask.selectedLocation =='setLocation'">
                <input
                  type="radio"
                  id="setLocation"
                  name="location"
                  value="setLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedVueEventTask.selectedLocation"
                  
                />
                <label for="setLocation" class="ma-1">Custom Location</label>
              </div>
              </div>
         

          
          
        
<div v-if="selectedVueEventTask.locationLatitude && selectedVueEventTask.locationLongitude">
  <b>Appointment Location: </b>
  <a
    :href="`https://maps.google.com/?q=${selectedVueEventTask.locationLatitude},${selectedVueEventTask.locationLongitude}`"
    target="_blank"
    style="color: #1976d2; text-decoration: underline;"
  >
   {{ `https://maps.google.com/?q=${selectedVueEventTask.locationLatitude},${selectedVueEventTask.locationLongitude}` }}
  </a>
</div>
            <div class="mt-2" v-if="selectedVueEventTask.createEvent" v-html="commentPropertyDetails" style="white-space: pre-line; font-family: inherit;">
  </div>
            <v-row class="ma-1">
              
              <label class="mb-1 mt-3 mr-1"  v-if="selectedVueEventTask.createEvent"><strong> General Note :</strong> </label>
              <br />
              
              <textarea v-model="selectedVueEventTask.description"  v-if="selectedVueEventTask.createEvent"  style="
                  width: 750px;
                  outline: none;
                  border: 1px solid gainsboro;
                  min-height: 100px;
                  font-size: 14px;
                  display: flex;
                  padding: 10px;
                 
                " class="rounded-lg pa-2" readonly></textarea>
            </v-row>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="openEventDetailsDialog = false " color="red">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
// import globals from "@/globals";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";
import { CommonEnums, UserRoleEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapActions, mapGetters } from "vuex";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";

export default {
  props: { activeTab: String, tabType: Object, propertyDetailObj: Object },
  data() {
    return {
      CommonEnums,
      UserRoleEnums,
      tasks: [],
      tempTask: [],
      expandedTasks: [],
      taskPreviousAction: {},
      taskFormValidity: [],
      staffList: [],
      loading: false,
      showSubTaskDialog: false,
      dialogSubTask: {},
      currentSubTaskTaskIndex: null,
      currentSubTaskIndex: null,
      colorDialog: false,
      colors: [
        "#F44336",
        "#E91E63",
        "#9C27B0",
        "#673AB7",
        "#3F51B5",
        "#2196F3",
        "#03A9F4",
        "#00BCD4",
        "#009688",
        "#4CAF50",
        "#8BC34A",
        "#CDDC39",
        "#FFEB3B",
        "#FFC107",
        "#FF9800",
        "#FF5722",
        "#795548",
        "#9E9E9E",
        "#607D8B",
        "#000000",
        "#FFFFFF",
        "#B71C1C",
        "#880E4F",
        "#4A148C",
        "#311B92",
        "#1A237E",
        "#0D47A1",
        "#01579B",
        "#004D40",
        "#1B5E20",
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
      tempdialogSubTask: "",
      selectedTask: "",
      isMTLColor: false,
      taskDatetimeEnd: "",
      taskdatetimeStart: "",
      currentTask: {},
      confirmDelteDialog: false,
      deleteTask: null,
      showLoactionsDialog: false,
      selectedLocationObj: null,
      selectedTaskForMap:null,
      openEventDetailsDialog:false,
      selectedVueEventTask:null,
    
      commentPropertyDetails: "",
    };
  },
  components: {
    LoadingComponent,
    SetAcceptableLocation,
  },

  mounted() {
    this.getStaffList();
    this.getCommon(CommonEnums.TASK_LABELS);
    this.setprocessing = false;
  },
  watch: {
    propertyDetailObj: {
      immediate: true,
      handler(newVal) {
        if (newVal && newVal.pid) {
          // this.getWorkFlows("TaskManager");
          this.getTaskList();
          this.setCommentDetails();
        }
        if (sessionStorage.getItem("loggedIn") == "true") {
          this.$emit("logged-in", "true");

          console.log("User is already signed in");
          return this.getCalendarsList();
        }
      },
    },
    tempTask(newVal) {
      if (this.$route.query.task_id) {
        const taskId = this.$route.query.task_id;

        const index = newVal.findIndex((task) => task.id === taskId);
        if (index > -1) {
          this.expandedTasks.push(index);
          this.$nextTick(() => {
            this.scrollToTask(index);
          });
        } else {
          const result = this.findSubtaskIndex(newVal, taskId);
          console.log("fugfg", result);
          this.expandedTasks.push(result.taskIndex);
          this.$nextTick(() => {
            this.scrollToTask(result.taskIndex);
          });

          this.openSubTaskDialog(result.task, result.subtask, result.subIndex);
        }
      }
    },

    "dialogSubTask.label"(newVal) {
      if (!newVal) return; // ignore null
      console.log("Selected value:", newVal);
      if (!this.dialogSubTask.labelList) {
        this.dialogSubTask.labelList = [];
      }

      // Push to labelList
      this.dialogSubTask.labelList.push({
        label: newVal,
        color: "#1976D2",
      });
      console.log(this.dialogSubTask.labelList);

      // Optional: reset the select if you want multiple selections
      this.dialogSubTask.label = null;
    },
    "dialogSubTask.createEvent"(newVal) {
      if (newVal && this.dialogSubTask.isEditing) {
        this.initializeGapi();
        // if (this.dialogSubTask.isEditing) {
        this.dialogSubTask.startDate =
          this.dialogSubTask.taskAssignDate || null;
        // }
      }
    },
    computedLocation(newVal) {
      this.selectedTaskForMap.locationPinValue = newVal; // Update the value reactively
    },
    //  'task.selectedLocation'(newVal)  {
    //   if (newVal === "propertyLocation") {
        
    //     this.selectedTaskForMap.locationLatitude = this.propertyDetailObj.locationLatitude;
    //     this.selectedTaskForMap.locationLongitude = this.propertyDetailObj.locationLongitude;

    //   } else if (newVal === "bimsaraHO") {
    //     this.selectedTaskForMap.locationLatitude = 6.918645239515895;
    //     this.selectedTaskForMap.locationLongitude = 79.89480650658733;
    //     console.log(this.selectedTaskForMap);
    //   }
    // },
  },
  computed: {
    // isStartTimeDisabled() {
    //   // only access sessionStorage in browser
    //   if (typeof window === 'undefined') return true;
    //   return sessionStorage.getItem('loggedIn') !== 'true';
    // }
    ...mapGetters(["getUser", "getUserDetails"]),
    computedLocation() {
      if (
        this.selectedTaskForMap?.province &&
        this.selectedTaskForMap?.district &&
        this.selectedTaskForMap?.locationCity &&
        this.selectedTaskForMap?.dsDivision
      ) {
        return (
          this.selectedTaskForMap.province +
          ", " +
          this.selectedTaskForMap.district +
          " District, " +
          this.selectedTaskForMap.locationCity +
          " City, " +
          this.selectedTaskForMap.dsDivision +
          " District Secretory Division"
        );
      } else return "";
    },
  },

  methods: {
    ...mapActions(["setProcessing"]),
     onLocationChange(task) {
   this.selectedTaskForMap=task;
   if (task.selectedLocation  === "propertyLocation") {
 
        
        this.selectedTaskForMap.locationLatitude = this.propertyDetailObj.locationLatitude;
        this.selectedTaskForMap.locationLongitude = this.propertyDetailObj.locationLongitude;

      } else if ( task.selectedLocation === "bimsaraHO") {
        this.selectedTaskForMap.locationLatitude = 6.918645239515895;
        this.selectedTaskForMap.locationLongitude = 79.89480650658733;
        console.log(this.selectedTaskForMap);
      }
  },
    deleteSubTask() {
      const mainTask = this.tempTask.find(
        (t) => t.id === this.dialogSubTask.parentTaskId
      );
      console.log(mainTask);
      const isTaskExist = mainTask.subTasks.some(
        (t) => t.id === this.dialogSubTask.id
      );
      if (isTaskExist) {
        this.confirmDelteDialog = true;
        this.deleteTask = this.dialogSubTask;
      } else {
               this.closeSubtask();

      }
    },
    deleteConfirm() {
      const options = {
        id: this.deleteTask.id,
        data: {},
      };

      Service.deleteTask(
        options,
        (response) => {
          console.log("Task deleted successfuly", response);
           this.closeSubtask();
        },
        (error) => {
          console.error("Error Deleting Task", error);
        }
      );
    },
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

    getMainTampTask(task) {
      return this.tempTask.find((t) => t.id == task.id) || null;
    },

    getSubTempTask(){
      return this.tempTask[this.currentSubTaskTaskIndex]?.subTasks[
              this.currentSubTaskIndex
            ] ?  this.tempTask[this.currentSubTaskTaskIndex]?.subTasks[
              this.currentSubTaskIndex
            ] : null;

    },
    setCreateEventReadOnly(task, mainTaskIndex = -1) {
      if (task == "main") {
        if (this.tempTask[mainTaskIndex]?.createEvent) {
          console.log(
            "this.setCreateEventReadOnly('sub')ppp",
            this.tempTask[mainTaskIndex]?.createEvent
          );
          return true;
        } else {
          return false;
        }
      } else {
        console.log(
          "this.setCreateEventReadOnly('sub')ppp",
          this.currentSubTaskTaskIndex
        );
        if (
          this.tempTask[this.currentSubTaskTaskIndex]?.subTasks[
            this.currentSubTaskIndex
          ]?.createEvent
        ) {
          console.log(
            "this.setCreateEventReadOnly('sub')ppp",
            this.tempTask[this.currentSubTaskTaskIndex]?.subTasks[
              this.currentSubTaskIndex
            ]?.createEvent
          );

          return true;
        } else {
          return false;
        }
      }
    },
    epochToIso(epoch) {
        if (!epoch) return null;

  const date = new Date(epoch * 1000);

  // Get time offset for Asia/Colombo (UTC+5:30 = 330 minutes)
  const offsetMinutes = 330; 
  const localDate = new Date(date.getTime() + offsetMinutes * 60 * 1000);

  // Format as YYYY-MM-DD
  return localDate.toISOString().slice(0, 10);
    },
    formatTime12h(time24) {
      if (!time24) return "";
      const [hours, minutes] = time24.split(":").map(Number);

      const suffix = hours >= 12 ? "PM" : "AM";
      const hours12 = ((hours + 11) % 12) + 1;

      return `${hours12}:${minutes.toString().padStart(2, "0")} ${suffix}`;
    },

    createAppointment(eventData) {
      console.log("eventData",eventData);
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
      let datetimeEnd = eventData.datetimeEnd;

      const options = {
        data: {
          propertyId: this.propertyDetailObj.propertyId,
          calendarId: this.getCalendarId(eventData.selectedCalendar),
          summary: eventData.title,          
        description: `${this.propertyDetailObj.propertyId}:<br>${this.commentPropertyDetails}<br><b>- Note:</b>${eventData.note}`,
          timeZone: "Asia/Colombo",
          startDateTime: new Date(datetimeStart).getTime() / 1000,
          endDateTime: new Date(datetimeEnd).getTime() / 1000,
          isAllDay:eventData.isAllDay,
          location:
            eventData.locationLatitude &&
            eventData.locationLongitude
              ? `https://maps.google.com/?q=${eventData.locationLatitude},${eventData.locationLongitude}`
              : this.noLocationMsg,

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
          appointmentType: "Task Event",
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
    // createEvent(dbresponse, eventData, datetimeStart, datetimeEnd) {
    //   // this.dialogVisible = true;
    //   this.loading = true;
    //   console.log("selectedCalendar", eventData);
    //   const options = {
    //     calendarId: this.getCalendarId(eventData.selectedCalendar),
    //     // ? eventData.selectedCalendar
    //     // : this.calendarId,
    //     data: {
    //       summary: eventData.title, // Event title
    //       description: `${this.propertyDetailObj.propertyId}:<br>${this.commentPropertyDetails}<br><b>- Note:</b>${eventData.note}`, // Event description
    //       start: {
    //         dateTime: datetimeStart, // Replace with dynamic start time
    //         timeZone: "Asia/Colombo", // Adjust timezone as needed
    //       },
    //       end: {
    //         dateTime: datetimeEnd, // Replace with dynamic end time
    //         timeZone: "Asia/Colombo", // Adjust timezone as needed
    //       },
    //       ...(eventData.locationLatitude &&
    //         eventData.locationLongitude && {
    //           location: `https://maps.google.com/?q=${eventData.locationLatitude},${eventData.locationLongitude}`,
    //         }),
    //       // location:  this.eventData.requestObj.province +
    //       // " " +
    //       // this.eventData.requestObj.district +
    //       // "  " +
    //       // this.eventData.requestObj.locationCity +
    //       // " " +
    //       // this.eventData.requestObj.dsDivision ,
    //       ...(eventData.inviteesList?.length > 0 && {
    //         attendees: eventData.inviteesList,
    //       }),
    //       // sendUpdates: "all"
    //     },
    //   };
    //   console.log("EVENT_DESCRIPTION",typeof options.data.description,options.data.description); // should log "string"

    //   console.log(JSON.stringify(options));
    //   Service.createEvent(
    //     options,
    //     (response) => {
    //       this.loading = false;
    //       console.log("Event created:", response);
    //       this.createCommunicationTrailAppointment(
    //         eventData,
    //         dbresponse.appointmentId,
    //         dbresponse.appointmentType,
    //         dbresponse.startDateTime
    //       );

    //       EventBus.emit("showToast", {
    //         type: "success",
    //         message: "Successfully created the calendar event",
    //         toastId: "00002",
    //       });
    //     },
    //     (error) => {
    //       this.deleteAppointment(dbresponse.appointmentId);
    //       EventBus.emit("showToast", {
    //         type: "error",
    //         message:
    //           "Calendar appointment has not been created. Please try again in a few seconds.",
    //         toastId: "00003",
    //       });
    //       this.loading = false;
    //       console.log("Error creating event:", error);
    //     }
    //   );
    //   // this.dialogVisible = false;
    //   // this.$refs.childRef.resetForm();
    // },
    createEvent(dbresponse, eventData, datetimeStart, datetimeEnd) {
  this.loading = true;
  console.log("selectedCalendar", eventData);

  // build event base data
  const eventDataObj = {
    summary: eventData.title,
    description: `${this.propertyDetailObj.propertyId}:<br>${this.commentPropertyDetails}<br><b>- Note:</b>${eventData.note}`,
    ...(eventData.locationLatitude &&
      eventData.locationLongitude && {
        location: `https://maps.google.com/?q=${eventData.locationLatitude},${eventData.locationLongitude}`,
      }),
    ...(eventData.inviteesList?.length > 0 && {
      attendees: eventData.inviteesList,
    }),
  };

  // set date/time fields based on all-day flag
  if (eventData.isAllDay) {
    console.log("eventData.isAllDay")
    // For all-day events, use date (without time)
    const startDate = datetimeStart.split("T")[0]; // extract YYYY-MM-DD
    const endDate = new Date(datetimeEnd);
    endDate.setDate(endDate.getDate() + 1); // Google Calendar expects end date to be exclusive
    const endDateStr = endDate.toISOString().split("T")[0];

    eventDataObj.start = { date: startDate };
    eventDataObj.end = { date: endDateStr };
  } else {
    // Normal timed event
    eventDataObj.start = {
      dateTime: datetimeStart,
      timeZone: "Asia/Colombo",
    };
    eventDataObj.end = {
      dateTime: datetimeEnd,
      timeZone: "Asia/Colombo",
    };
  }

  const options = {
    calendarId: this.getCalendarId(eventData.selectedCalendar),
    data: eventDataObj,
  };

  console.log("EVENT_DESCRIPTION", typeof options.data.description, options.data.description);
  console.log(JSON.stringify(options));

  Service.createEvent(
    options,
    (response) => {
      this.loading = false;
      console.log("Event created:", response);
      this.createCommunicationTrailAppointment(
        eventData,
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
},

    getAllLabels(task) {
      return task.labelList.map((t) => t.label).join(", ");
    },
    createCommunicationTrailStateChange(task){
       let ownerName = "Task Updated"
         let comment = "";
         comment =
        "Task " +task.tid + " Status Updated to " + task.taskAction; 
        " " 
       comment += `\nAssignee : ${this.getStaffName(
        task.taskAssignee
      )}`;

 
       
       const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: "Task Event",
          ownerId: this.getUser.id,
          ownerName: ownerName,
          action: "Task Event",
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
          //  this.expandedTasks=[];
          //    this.$nextTick(() => {
          // this.scrollToTop();
          // });

          // this.showSubTaskDialog = false;
          // this.dialogSubTask = {};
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


    createCommunicationTrailAppointment(eventData, id, action, time) {
      this.loading = true;
      const tempTask = this.getMainTampTask(eventData.task);

      console.log(id, action, time);
      let comment = "";
      // if(this.newEntryUserType === 'Buyer'){
      //   comment =`Appointment Date : ${this.getReadableDateTime(time)} \n Buyer : ${this.selectedBuyer.displayText}`;

      // }else{
      //   comment = `Appointment Date : ${this.getReadableDateTime(time)}`;
      // }
      console.log("id", id);
      console.log("this.getUser.id", this.getUser.id);
      let ownerName =
        eventData.taskType +
        (eventData.task.isNewTask ? " Created" : " Updated");
      comment =
        eventData.taskType +
        " " +
        eventData.tid +
        (eventData.task.isNewTask ? " Created" : " Updated") +
        "( " +
        this.propertyDetailObj.propertyId +
        " ) ";

      comment += `\nTitel : ${eventData.title}`;
      comment += `\nAssignor : ${this.getStaffName(
        eventData.task.taskAssignor
      )}`;
      comment += `\nAssignee : ${this.getStaffName(
        eventData.task.taskAssignee
      )}`;
      comment += `\nStatus : ${eventData.task.taskAction}`;
      comment += `\nlabels : ${this.getAllLabels(eventData.task)}`;
      comment += `\nComment : ${eventData.task.taskComment}`;
      comment += `\nAssign Date : ${this.getReadableDateTime(
        eventData.task.taskAssignDate
      ).split(" ")[0]}`;
      comment += `\nEnd Date : ${
        this.getReadableDateTime(eventData.task.taskAssignDate).split(" ")[0]
      }`;
      if (id != this.getUser.id) {
        if (!tempTask || !tempTask.createEvent) {
          comment += "\nTask Appoinment Created";
        } else {
          comment += "\nTask Appoinment Updated";
        }
        if(eventData.isAllDay){
          comment += `\nAppointent Date : ${this.getReadableDateTime(time).split(" ")[0]} AllDay`;

        }else{
          comment += `\nAppointent Date : ${this.getReadableDateTime(time)}`;

        }

        
        comment += `\nAppointent Calendar : ${eventData.task.calendar}`;
        comment += `\nAppointment Location : ${
  eventData.locationLatitude && eventData.locationLongitude
    ? `https://maps.google.com/?q=${eventData.locationLatitude},${eventData.locationLongitude}`
    : '--'
}`;

// comment += `\nAppointment Description : ${this.propertyDetailObj.propertyId}:<br>${this.commentPropertyDetails}<br><b>- Note:</b>${eventData.note}`;
            
      }
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: "Task Event",
          ownerId: id,
          ownerName: ownerName,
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
          //  this.expandedTasks=[];
          //    this.$nextTick(() => {
          // this.scrollToTop();
          // });

           this.closeSubtask();
          // this.dialogSubTask = {};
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
          this.labels = res.data;
          this.addLabelDialog = false;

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
      this.dialogSubTask.labelList.splice(index, 1);
    },
    removeMainTaskLabel(task, index) {
      task.labelList.splice(index, 1);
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
            this.dialogSubTask.createEvent = false;
            this.isLoggedIn = false;
          }
        );
      }

      console.log("User not logged in or GAPI not initialized");
      this.dialogSubTask.createEvent = false;
      this.isLoggedIn = false;
    },
    initializeGapi2() {
      // If GAPI is already initialized, attempt to sign in
      if (sessionStorage.getItem("loggedIn") != "true" && Service.initialized) {
        return Service.signIn(
          () => {
            this.$emit("logged-in", "true"); // Call your method AFTER successful sign-in
            this.getCalendarsList(); // Then call getCalendarsList()
          },

          (error) => {
            console.error("Sign-in error:", error);
            // this.dialogSubTask.createEvent = false;
            this.isLoggedIn = false;
          }
        );
      }

      console.log("User not logged in or GAPI not initialized");
      // this.dialogSubTask.createEvent = false;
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
      this.tasks.push({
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
        subTasks: [],
        startDateMenu: false,
        label: null,
        createEvent: false,
        startTime: "",
        startDate: "",
        isAllDay: false,
        description: "",
        selectedLocation: "",
        labelList: [],
        parentTaskId: "",
        isNewTask: true,
        locationCity: "",
      
      district: "",
      province: "",
      dsDivision: "",
      locationLatitude: 0,
      locationLongitude: 0,
      localAuthorityArea: "",
      locationPinValue: "",
      isSaveClicked:false,

      });
      this.$nextTick(() => {
        this.scrollToBottom();
      });
      this.expandedTasks.push(this.tasks.length - 1); // expand new task
      // this.expandedTasks.push(0); // expand new task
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
       task.isSaveClicked=true;
      console.log("TASK", task);
      const tempTask = this.getMainTampTask(task);

      if (task.isEditing) {
        // this.toggleTaskDetails(index);
        this.expandedTasks = [];

        if (
          !task.taskName ||
          !task.taskAssignee ||
          !task.taskAssignor ||
          !task.taskAssignDate ||
          !task.taskEndDate
        ) {
         

          EventBus.emit("alert", {
            type: "warning",
            message: "Some fields are empty.",
            toastId: "00003",
          });

          return;
        }
        if(! task.labelList.length > 0){
          EventBus.emit("alert", {
            type: "warning",
            message: "At least one label is required.",
            toastId: "00003",
          });
          return;

        }
        if (
          task.createEvent &&
          (!task.calendar || (!task.startTime && !task.isAllDay) || !task.startDate)
        ) {
          EventBus.emit("alert", {
            type: "warning",
            message: "Please Set a valid  time and calendar.",
            toastId: "00003",
          });
          return;
        } else if (task.createEvent) {
          const startDate = this.epochToIso(task.startDate);
          console.log("task.startDate", task.startDate);
          console.log("task.subTaskAssignDate", task.taskAssignDate);
          console.log("startDate", task.startTime);
          if(!task.isAllDay){
             this.taskdatetimeStart = `${startDate}T${task.startTime}:00`;

          }else{
             task.startTime="23:59";
             this.taskdatetimeStart = `${startDate}T23:59:00`;
             console.log("this.taskdatetimeStart",this.taskdatetimeStart);

          }
         
          const currentTime = new Date().toLocaleString("en-US", {
            timeZone: "Asia/Colombo",
          });

         

          // if (new Date(datetimeStart).getTime() > new Date(datetimeEnd).getTime()) {
          //   EventBus.emit("showToast", {
          //     type: "error",
          //     message: "Invalid End Time",
          //     toastId: "00003",
          //   });
          //   return;
          // }

          if (
            task.createEvent &&
            (!tempTask ||
              tempTask.createEvent != task.createEvent ||
              tempTask.startDate != task.startDate ||
              tempTask.startTime != task.startTime || 
              tempTask.isAllDay != task.isAllDay ||
              tempTask.calendar != task.calendar ||
               tempTask.selectedLocation != task.selectedLocation ||
                  tempTask.locationLatitude !=task.locationLatitude || 
                  tempTask.locationLongitude !=task.locationLongitude
            
            ) 
                     
                 
          ) {
             if (           
            new Date(this.taskdatetimeStart).getTime() <
              new Date(currentTime).getTime()
          ) {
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

          this.taskdatetimeEnd = date
            .toISOString()
            .slice(0, 19)
            .replace("T", "T");

            if (sessionStorage.getItem("loggedIn") == "true") {
              this.currentTask.type = "main";
              this.currentTask.value = task;
              this.currentTask.index = index;
              this.confirmDialog = true;
            } else {
              EventBus.emit("alert", {
                type: "warning",
                message: "You are not logged into your Gmail account.",
                toastId: "00003",
              });
              this.initializeGapi2();
              return;
            }
          } else {
            this.confirmDialog = false;
            this.saveTask(
              task,
              index,
              this.taskdatetimeStart,
              this.taskdatetimeEnd
            );
          }
        } else {
          task.createEvent = false;
          (task.calendar = ""), (task.startDate = ""), (task.startTime = "");

          this.saveTask(task);
        }
      } else {
        task.isEditing = !task.isEditing;
      }
    },
    addSubTask(task) {
      const newSubTask = {
        id: task.subTasks.length + 1,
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
        subTasks: [],
        startDateMenu: false,
        label: null,
        createEvent: false,
        startTime: "",
        startDate: "",
        isAllDay: false,
        description: "",
        selectedLocation: "",
        labelList: [],
        parentTaskId: task.id,
        isNewTask: true,
          locationCity: "",
      
      district: "",
      province: "",
      dsDivision: "",
      locationLatitude: 0,
      locationLongitude: 0,
      localAuthorityArea: "",
      locationPinValue: "",
      isSaveCliaked:false,
      };

      // task.subTasks.push(newSubTask);

      // last index is task.subTasks.length - 1
      const newIndex = task.subTasks.length;

      this.openSubTaskDialog(task, newSubTask, newIndex);
    }, // toggleEditSubTask(sub, task) {
    //   if (sub.isEditing) {
    //     if (
    //       !sub.subTaskName ||
    //       !sub.subTaskUser ||
    //       !sub.subTaskAssignDate ||
    //       !sub.subTaskEndDate ||
    //       !sub.subTaskComment
    //     ) {
    //       EventBus.emit("alert", {
    //         type: "warning",
    //         message: "Some fields are empty.",
    //         toastId: "00003",
    //       });

    //       return;
    //     } else {
    //       // task.subTasks.push(sub);
    //       this.saveTask(task);
    //     }
    //   }

    //   sub.isEditing = !sub.isEditing;
    // },

    // formatUnix(ts) {
    //   if (!ts) return "";
    //   // Convert to milliseconds and create Date object
    //   const date = new Date(ts * 1000);
    //   // Adjust for timezone offset to get the correct local date
    //   const adjustedDate = new Date(
    //     date.getTime() + date.getTimezoneOffset() * 60000
    //   );
    //   return adjustedDate.toLocaleDateString("en-US", {
    //     year: "numeric",
    //     month: "short",
    //     day: "numeric",
    //   });
    // },
    formatUnix(ts) {
      if (!ts) return "";
      const date = new Date(ts * 1000);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "Asia/Colombo",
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

    saveTask(task, taskIndex = -1, datetimeStart, datetimeEnd) {
      console.log("datetimeStart, datetimeEnd", datetimeStart, datetimeEnd);
      this.loading = true;
      const appointmentType = "Task Event";
      let eventStartAt = 0;
   
      eventStartAt=this.combineDateAndTime(task.startDate, task.startTime) ;

     
      

      let options = {
        data: {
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
          locationLatitude: task.locationLatitude ? task.locationLatitude : 0,
          locationLongitude:task.locationLongitude ? task.locationLongitude: 0 ,
          location:task.selectedLocation,
          isAllDay:task.isAllDay,
          eventNote:task.description,
          eventStartAt: eventStartAt ? eventStartAt : 0,
          labelList: task.labelList,
          parentTaskId: task.parentTaskId,
          // subTasks: task.subTasks.map(({ assignDateMenu, endDateMenu, isEditing, ...rest }) => rest), // eslint-disable-line no-unused-vars
        },
      };
      let isTaskExist = false;
      if (task.parentTaskId) {
        const mainTask = this.tempTask.find((t) => t.id === task.parentTaskId);
        isTaskExist = mainTask.subTasks.some((t) => t.id === task.id);
      } else {
        isTaskExist = this.tempTask.some((t) => t.id === task.id);
      }

      if (!isTaskExist) {
        console.log("taskIndex", taskIndex);
        Service.createTask(
          options,
          async (response) => {
            this.loading = false;

            EventBus.emit("showToast", {
              type: "success",
              message: `Saved Changes `,
              toastId: "00001",
            });

            task.isEditing = !task.isEditing;

            console.log(response.data);

            // const subTask = currentSubTaskIndex != -1 ? task.subTasks[currentSubTaskIndex] : null;
            const subTask = task.parentTaskId ? task : null;
            if (subTask) {
              const eventData = {
                datetimeStart: datetimeStart,
                datetimeEnd: datetimeEnd,
                title: subTask.taskName,
                description: subTask.taskComment,
                selectedCalendar: subTask.calendar,
                locationLatitude:subTask.locationLatitude,
                locationLongitude:subTask.locationLongitude,
                isAllDay:subTask.isAllDay,
                taskType: "SubTask",
                inviteesList: [],
                task: subTask,
                tid: response.data.tid,
                note: task.description,
                
              };

              console.log("subTask?.createEvent", subTask?.createEvent);

              if (
                subTask?.createEvent &&
                (this.tempdialogSubTask.createEvent !=
                  this.dialogSubTask.createEvent ||
                  this.tempdialogSubTask.calendar !=
                    this.dialogSubTask.calendar ||
                  this.tempdialogSubTask.startTime !=
                    this.dialogSubTask.startTime ||
                  this.tempdialogSubTask.startDate !=
                    this.dialogSubTask.startDate ||

                     this.tempdialogSubTask.locationLongitude !=
                    this.dialogSubTask.locationLongitude ||
                  this.tempdialogSubTask.locationLatitude !=
                    this.dialogSubTask.locationLatitude ||
                  this.tempdialogSubTask.location !=
                    this.dialogSubTask.location ||
                     this.tempdialogSubTask.isAllADay !=
                    this.dialogSubTask.isAllADa
                  )
              ) {
                console.log("eventData", eventData);
                this.createAppointment(eventData);
              } else {
                this.createCommunicationTrailAppointment(
                  eventData,
                  this.getUser.id,
                  appointmentType,
                  task.taskAssignDate
                );
                // this.showSubTaskDialog = false;
              }
            } else {
              const tempTask = this.getMainTampTask(task);
              const eventData = {
                datetimeStart: datetimeStart,
                datetimeEnd: datetimeEnd,
                title: task.taskName,
                description: task.taskComment,
                selectedCalendar: task.calendar,
                locationLatitude: task.locationLatitude,
                locationLongitude:task.locationLongitude,
                isAllDay:task.isAllDay,
                
                taskType: "MainTask",
                inviteesList: [],
                task: task,
                tid: response.data.tid,
                note: task.description,
                
              };
              if (
                task?.createEvent &&
                (!tempTask ||
                  tempTask.createEvent != task.createEvent ||
                  tempTask.startDate != task.startDate ||
                  tempTask.startTime != task.startTime ||
                  tempTask.calendar != task.calendar ||
                  tempTask.isAllDay != task.isAllDay ||
                  tempTask.selectedLocation != task.selectedLocation ||
                  tempTask.locationLatitude !=task.locationLatitude || 
                  tempTask.locationLongitude !=task.locationLongitude
                )
              ) {
                // console.log("eventData",eventData)
                this.createAppointment(eventData);
              } else {
                this.createCommunicationTrailAppointment(
                  eventData,
                  this.getUser.id,
                  appointmentType,
                  task.taskAssignDate
                );
              }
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
        options.data.taskId = task.id;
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

            const subTask = task.parentTaskId ? task : null;

            if (subTask) {
              const eventData = {
                datetimeStart: datetimeStart,
                datetimeEnd: datetimeEnd,
                title: subTask.taskName,
                description: subTask.taskComment,
                selectedCalendar: subTask.calendar,
                 locationLatitude:subTask.locationLatitude,
                locationLongitude:subTask.locationLongitude,
                isAllDay:subTask.isAllDay,
                taskType: "SubTask",
                inviteesList: [],
                task: subTask,
                tid: response.data.tid,
                note: task.description,
              };
              if (
                subTask?.createEvent &&
                (this.tempdialogSubTask.createEvent !=
                  this.dialogSubTask.createEvent ||
                  this.tempdialogSubTask.calendar !=
                    this.dialogSubTask.calendar ||
                  this.tempdialogSubTask.startTime !=
                    this.dialogSubTask.startTime ||
                  this.tempdialogSubTask.startDate !=
                    this.dialogSubTask.startDate ||
                     this.tempdialogSubTask.locationLongitude !=
                    this.dialogSubTask.locationLongitude ||
                  this.tempdialogSubTask.locationLatitude !=
                    this.dialogSubTask.locationLatitude ||
                  this.tempdialogSubTask.location !=
                    this.dialogSubTask.location ||
                     this.tempdialogSubTask.isAllADay !=
                    this.dialogSubTask.isAllADa
                  
                  )
              ) {
                // console.log("eventData",eventData)
                this.createAppointment(eventData);
              } else {
                this.createCommunicationTrailAppointment(
                  eventData,
                  this.getUser.id,
                  appointmentType,
                  task.taskAssignDate
                );
                // this.showSubTaskDialog = false;
              }
            } else {
              const tempTask = this.getMainTampTask(task);
              const eventData = {
                datetimeStart: datetimeStart,
                datetimeEnd: datetimeEnd,
                title: task.taskName,
                description: task.taskComment,
                selectedCalendar: task.calendar,
                   locationLatitude: task.locationLatitude,
                locationLongitude:task.locationLongitude,
                taskType: "MainTask",
                inviteesList: [],
                task: task,
                tid: response.data.tid,
                note: task.description,
                isAllDay:task.isAllDay,
              };
              if (
                task?.createEvent &&
                (!tempTask ||
                  tempTask.createEvent != task.createEvent ||
                  tempTask.startDate != task.startDate ||
                  tempTask.startTime != task.startTime ||
                  tempTask.calendar != task.calendar ||
                         tempTask.isAllDay != task.isAllDay ||
                  tempTask.selectedLocation != task.selectedLocation ||
                  tempTask.locationLatitude !=task.locationLatitude || 
                  tempTask.locationLongitude !=task.locationLongitude
                )
              ) {
                // console.log("eventData",eventData)
                this.createAppointment(eventData);
              } else {
                this.createCommunicationTrailAppointment(
                  eventData,
                  this.getUser.id,
                  appointmentType,
                  task.taskAssignDate
                );
              }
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

      let isTaskExist = false;
      if (task.parentTaskId) {
        const mainTask = this.tempTask.find((t) => t.id === task.parentTaskId);
        isTaskExist = mainTask.subTasks.some((t) => t.id === task.id);
      } else {
        isTaskExist = this.tempTask.some((t) => t.id === task.id);
      }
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
      //   this.$nextTick(() => {
      //   this.scrollToTop()
      // });
    },
    cancelEditSubTask(task, index, subIndex) {
      console.log(task, index, subIndex);

      let isTaskExist = false;
      if (task.parentTaskId) {
        const mainTask = this.tempTask.find((t) => t.id === task.parentTaskId);
        isTaskExist = mainTask.subTasks.some((t) => t.id === task.id);
      } else {
        isTaskExist = this.tempTask.some((t) => t.id === task.id);
      }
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
      const tempId = task.parentTaskId ? task.parentTaskId : task.id;

      const tempTask = this.tempTask.find((t) => t.id === tempId);
      const anySubtaskNotDone = task.subTasks.some(
        (sub) => sub.taskAction !== "Done"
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
      return new Date(date.getTime() + date.getTimezoneOffset() * 60000);
    },
    toTimestamp(date) {
      if (!date) return null;
      // Remove timezone adjustment before converting to timestamp
      const adjustedDate = new Date(
        date.getTime() - date.getTimezoneOffset() * 60000
      );
      return Math.floor(adjustedDate.getTime() / 1000);
    },
    // getWorkFlows(workFlowType) {
    //   this.loading = true;
    //   console.log("this.propertyDetailObj", this.propertyDetailObj);

    //   const options = {
    //     data: {
    //       pid: this.propertyDetailObj.pid ?? null,
    //       buyerId: globals.TASK_CREATER,
    //       sellerId: this.propertyDetailObj.sellerId,
    //       name: workFlowType,
    //     },
    //   };

    //   Service.getBuyerAppointments(
    //     options,
    //     (response) => {
    //       const responseTasks = response.data;
    //       console.log("tasks", responseTasks);
    //       this.tasks = [];
    //       responseTasks.forEach((task) =>
    //         this.tasks.push({
    //           id: task.id,
    //           taskName: task.data.taskName,
    //           taskUser: task.data.taskUser,
    //           taskAssignDate: task.data.taskAssignDate,
    //           taskEndDate: task.data.taskEndDate,
    //           taskAction: task.data.taskAction,
    //           taskComment: task.data.taskComment,
    //            createEvent:task.data.createEvent,
    //            calendar:task.data.calendar,
    //     startDate: task.data.startDate,
    //     startTime: task.data.startTime,
    //     labelList: task.data.labelList,
    //     label:"",
    //           isEditing: false,
    //           subTasks: task.data.subTasks.map((sub) => ({
    //             ...sub, // keep existing subtask fields
    //             isEditing: false,

    //           })),
    //         })
    //       );
    //       this.tempTask = JSON.parse(JSON.stringify(this.tasks));
    //       this.loading = false;
    //     },
    //     (error) => {
    //       console.log(error);
    //       this.loading = false;
    //     }
    //   );
    // },

    getTaskList() {
      this.loading = true;
      console.log("this.propertyDetailObj", this.propertyDetailObj);

      const options = {
        data: {
          skip: 0,
          limit: 100,
          filterData: [
            //   {
            //    groupingOperator:"AND",
            //     property: "t.taskAssignor",
            //     value: "231dae7b-953e-4e5d-925d-20ef8b4acea5",
            //     operator: "STRING_EQUAL"

            // },

            {
              property: "t.pid",
              value: this.propertyDetailObj.pid,
              operator: "STRING_EQUAL",
            },
            // {
            //   groupingOperator: "AND",
            //   property: "t.taskAssignor",
            //   value: this.getUser.id,
            //   operator: "STRING_EQUAL",
            //   group: "user",

            // },
            // {
            //   groupingOperator: "OR",
            //   property: "t.taskAssignee",
            //   value: this.getUser.id,
            //   operator: "STRING_EQUAL",
            //   group: "user",

            // },
          ],
          // orderFields: ["t.createdAt desc"],
        },
      };

      Service.getTaskList(
        options,
        (response) => {
          const responseTasks = response.data;
          console.log("tasks", responseTasks);
          const filteredTasks = responseTasks.filter(
            (task) =>
              task.parentTaskId === undefined ||
              task.parentTaskId === null ||
              task.parentTaskId === 0 ||
              task.parentTaskId === ""
          );

          let result = [];
          if (this.checkUserPermissions([UserRoleEnums.CEO])) {
            result = filteredTasks;
          } else {
            result = filteredTasks
              .map((task) => {
                // keep only matching subtasks
                const matchingSubtasks =
                  task.subTasks?.filter(
                    (subtask) =>
                      subtask.taskAssignee === this.getUser.id ||
                      subtask.taskAssignor === this.getUser.id
                  ) || [];
                console.log("matchingSubtasks", matchingSubtasks);
                // Condition 1: main task matches → keep it with subtasks (maybe empty)
                if (
                  task.taskAssignee === this.getUser.id ||
                  task.taskAssignor === this.getUser.id
                ) {
                  console.log("matchingSubtasks", task.taskName);
                  return { ...task, subTasks: matchingSubtasks };
                }

                // Condition 2: at least one subtask matches → keep only those subtasks
                if (matchingSubtasks?.length > 0) {
                  console.log("matchingSubtasks", task.taskName);
                  return { ...task, subTasks: matchingSubtasks };
                }
                return null;
              })
              .filter(Boolean); // remove nulls
          }

          this.tasks = result.map((task) => {
            const hasEvent = task.eventStartAt && task.eventStartAt > 0;

            return {
              id: task.taskId,
              tid: task.tid,
              taskName: task.taskName,
              taskAssignor: task.taskAssignor,
              taskAssignee: task.taskAssignee,
              taskAssignDate: task.taskAssignDate,
              taskEndDate: task.taskEndDate,
              taskAction: task.taskAction,
              taskComment: task.taskComment,
              createEvent: task.createEvent,
              calendar: task.calendar,
              startDate: hasEvent
                ? this.convertEpochToDate(task.eventStartAt)
                : null,
              startTime: hasEvent
                ? this.convertEpochToTime(task.eventStartAt)
                : null,
              labelList: task.labelList,
              parentTaskId: task.parentTaskId ? task.parentTaskId : "",
              subTasks: task.subTasks.map((sub) => {
                const hasSubEvent = !!sub.eventStartAt;
                return {
                  id: sub.taskId,
                  tid: sub.tid,
                  taskName: sub.taskName,
                  taskAssignor: sub.taskAssignor,
                  taskAssignee: sub.taskAssignee,
                  taskAssignDate: sub.taskAssignDate,
                  taskEndDate: sub.taskEndDate,
                  taskAction: sub.taskAction,
                  taskComment: sub.taskComment,
                  createEvent: sub.createEvent,
                  calendar: sub.calendar,
                  startDate: hasSubEvent
                    ? this.convertEpochToDate(sub.eventStartAt)
                    : null,
                  startTime: hasSubEvent
                    ? this.convertEpochToTime(sub.eventStartAt)
                    : null,
                  labelList: sub.labelList,
                  parentTaskId: sub.parentTaskId ? sub.parentTaskId : "",
                  isEditing: false,
                  label: null,
                  isNewTask: false,
                         isAllDay:sub.isAllDay,
                locationCity: "",
      district: "",
      province: "",
      dsDivision: "",
      locationLatitude: sub.locationLatitude,
      locationLongitude: sub.locationLongitude,
      selectedLocation:sub.location,
      description:sub.eventNote,
      localAuthorityArea: "",
      locationPinValue: "",
      isSaveClicked:false,
                };
              }),
              label: null,
              isEditing: false,
              isNewTask: false,
              isAllDay:task.isAllDay,
                locationCity: "",
      district: "",
      province: "",
      dsDivision: "",
      locationLatitude: task.locationLatitude,
      locationLongitude: task.locationLongitude,
      selectedLocation:task.location,
      description:task.eventNote,
      localAuthorityArea: "",
      locationPinValue: "",
      isSaveClicked:false,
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
    convertEpochToDate(epochSeconds) {
      const date = new Date(epochSeconds * 1000);
      const midnight = new Date(date);
      midnight.setHours(0, 0, 0, 0);
      const startDate = Math.floor(midnight.getTime() / 1000);
      console.log("startDatehhhhhhhhhhhhhh",startDate);

      return startDate;
    },
    convertEpochToTime(epochSeconds) {
      const date = new Date(epochSeconds * 1000);

      const startTime = date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Colombo",
      });

      return startTime;
    },
    //  combineDateAndTime(startDateEpoch, startTime) {
    //   console.log("startDateEpoch (input):", startDateEpoch);
    //   console.log("startTime (input):", startTime);

    //   const [hours, minutes] = startTime.split(":").map(Number);

    //   // Convert epoch to UTC date parts (year, month, day)
    //   const baseDate = new Date(startDateEpoch * 1000);
    //   const year = baseDate.getUTCFullYear();
    //   const month = baseDate.getUTCMonth();   // 0-based
    //   const day = baseDate.getUTCDate();

    //   // Build new UTC datetime using the same date + time
    //   // const combined = new Date(Date.UTC(year, month, day+1, hours-6 , minutes+30, 0, 0));
    //    const combined = new Date(Date.UTC(year, month, day, hours , minutes, 0, 0));

    //   const convertTime = Math.floor(combined.getTime() / 1000);

    //   return convertTime;
    // },
    combineDateAndTime(startDateEpoch, startTime) {
      const [hours, minutes] = startTime.split(":").map(Number);

      // Interpret the epoch as start of day in Colombo
      const baseDate = new Date(startDateEpoch * 1000);

      // Extract date parts in Colombo timezone
      const options = {
        timeZone: "Asia/Colombo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      };
      const parts = new Intl.DateTimeFormat("en-CA", options).formatToParts(
        baseDate
      );
      const year = Number(parts.find((p) => p.type === "year").value);
      const month = Number(parts.find((p) => p.type === "month").value);
      const day = Number(parts.find((p) => p.type === "day").value);

      // Build a date string in Colombo time
      const dateString = `${year}-${String(month).padStart(2, "0")}-${String(
        day
      ).padStart(2, "0")}T${String(hours).padStart(2, "0")}:${String(
        minutes
      ).padStart(2, "0")}:00`;

      // Let JS parse it as Colombo time
      const combined = new Date(dateString + "+05:30");

      return Math.floor(combined.getTime() / 1000);
    },

    getStaffList() {
      this.loading = true;
      this.setProcessing(false);

      const options = {
        data: {},
      };

      Service.getFieldOfficersList(
        options,
        (response) => {
          this.staffList = response.data

            .map((staff) => ({
              staffId: staff.id, // Ensure this matches the correct field for the unique ID
              staffEmails: staff.emails,
              displayText: `${staff.fullName}`, // Combine full name and mobile number
            }))
            .sort((a, b) => a.displayText.localeCompare(b.displayText));
          this.loading = false;
          this.setProcessing(false);
        },
        (error) => {
          console.log("error", error);
          this.loading = false;
          this.setProcessing(false);
        }
      );
    },
    getStaffName(staffId) {
      const staff = this.staffList.find((s) => s.staffId === staffId);
      return staff ? staff.displayText : "";
    },
    getCalendarName(id) {
      const calendar = this.calendarList.find((c) => c.id === id);
      return calendar ? calendar.summary : null;
    },
    getCalendarId(summary) {
      const calendar = this.calendarList.find((c) => c.summary === summary);
      return calendar ? calendar.id : null;
    },
    // New method to open the dialog
    openSubTaskDialog(task, sub, subIndex) {
      this.dialogSubTask = JSON.parse(JSON.stringify(sub));
      this.tempdialogSubTask = JSON.parse(JSON.stringify(sub));
      this.currentSubTaskTaskIndex = this.tasks.indexOf(task);
      this.currentSubTaskIndex = subIndex;
      this.showSubTaskDialog = true;
    },
    validateSubTaskEdit(subTask) {
    
      const correntTask = this.tasks[this.currentSubTaskTaskIndex];
      
      if (
        correntTask?.isEditing ||
        correntTask?.taskAction == "Done" ||
        (!this.checkUserPermissions([UserRoleEnums.CEO]) &&
          this.getUser?.id != subTask.taskAssignor)
      ) {
        return true;
      } else {
        return false;
      }
    },
    validateSave() {
      this.dialogSubTask.isSaveClicked=true;
     // const tempSubTask=this.getSubTempTask();
      if (
        !this.dialogSubTask.taskName ||
        !this.dialogSubTask.taskAssignor ||
        !this.dialogSubTask.taskAssignee ||
        !this.dialogSubTask.taskAssignee ||
        !this.dialogSubTask.taskEndDate
      ) {
        EventBus.emit("alert", {
          type: "warning",
          message: "Please fill in all required fields.",
          toastId: "00003",
        });
        return;
      }
        if(! this.dialogSubTask.labelList.length > 0){
          EventBus.emit("alert", {
            type: "warning",
            message: "At least one label is required.",
            toastId: "00003",
          });
          return;
        }

                     
      if (
        this.dialogSubTask.createEvent &&
        (!this.dialogSubTask.calendar ||        
          !this.dialogSubTask.startDate ||
         (!this.dialogSubTask.startTime && !this.dialogSubTask.isAllDay)  
   

          

        
        )
      ) {
        EventBus.emit("alert", {
          type: "warning",
          message: "Please Set a valid  time and calendar.",
          toastId: "00003",
        });
        return;
      } else 
         if (
           this.dialogSubTask.createEvent &&
            (this.tempdialogSubTask.createEvent != this.dialogSubTask.createEvent ||
              this.tempdialogSubTask.startDate != this.dialogSubTask.startDate ||
              this.tempdialogSubTask.startTime != this.dialogSubTask.startTime || 
              this.tempdialogSubTask.isAllDay != this.dialogSubTask.isAllDay ||
              this.tempdialogSubTask.calendar != this.dialogSubTask.calendar ||
               this.tempdialogSubTask.selectedLocation != this.dialogSubTask.selectedLocation ||
                  this.tempdialogSubTask.locationLatitude !=this.dialogSubTask.locationLatitude || 
                this.tempdialogSubTask.locationLongitude !=this.dialogSubTask.locationLongitude
            
            )) {
     


        console.log(
          "this.tempdialogSubTask",
          this.tempdialogSubTask
        );
        console.log("this.dialogSubTask.createEvent", this.dialogSubTask);
        const startDate = this.epochToIso(this.dialogSubTask.startDate);
        console.log(
          "this.dialogSubTask.startDate",
          this.dialogSubTask.startDate
        );
        console.log(
          "dialogSubTask.subTaskAssignDate",
          this.dialogSubTask.taskAssignDate
        );
        console.log("startDate", startDate);
        if(this.dialogSubTask.isAllDay){
          this.dialogSubTask.startTime="23:59";
          this.subTaskdatetimeStart = `${startDate}T23:59:00`;

        }else{
          this.subTaskdatetimeStart = `${startDate}T${this.dialogSubTask.startTime}:00`;

        }
        
        const currentTime = new Date().toLocaleString("en-US", {
          timeZone: "Asia/Colombo",
        });

        if (
          (new Date(this.subTaskdatetimeStart).getTime() <
            new Date(currentTime).getTime()) 
          
        ) {
          EventBus.emit("showToast", {
            type: "error",
            message: "Selected time is in the past or now.",
            toastId: "00003",
          });
          return;
        }
        const date = new Date(this.subTaskdatetimeStart);
        console.log("date", date);

        // date.setTime(date.getTime() + 3600000 * 6.5);
        // date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);
        date.setTime(date.getTime() + 3600000 * 5.5 + 60000 * 45);

        this.subTaskdatetimeEnd = date
          .toISOString()
          .slice(0, 19)
          .replace("T", "T");

        // if (new Date(datetimeStart).getTime() > new Date(datetimeEnd).getTime()) {
        //   EventBus.emit("showToast", {
        //     type: "error",
        //     message: "Invalid End Time",
        //     toastId: "00003",
        //   });
        //   return;
        // }

        if (
          this.tempdialogSubTask.createEvent !=
            this.dialogSubTask.createEvent ||
          this.tempdialogSubTask.calendar != this.dialogSubTask.calendar ||
          this.tempdialogSubTask.startTime != this.dialogSubTask.startTime ||
           this.tempdialogSubTask.startDate != this.dialogSubTask.startDate ||
             this.tempdialogSubTask.isAllDay != this.dialogSubTask.isAllDay ||
          this.tempdialogSubTask.location != this.dialogSubTask.loacation ||
         
          this.tempdialogSubTask.locationLatitude != this.dialogSubTask.locationLatitude||
          this.tempdialogSubTask.locationLongitude != this.dialogSubTask.locationLongitude 
        ) {
          if (sessionStorage.getItem("loggedIn") == "true") {
            this.currentTask.type = "sub";
            this.currentTask.value = this.dialogSubTask;
            this.confirmDialog = true;
          } else {
            EventBus.emit("alert", {
              type: "warning",
              message: "You are not logged into your Gmail account.",
              toastId: "00003",
            });
            this.initializeGapi2();
            return;
          }
        } else {
          this.confirmDialog = false;
          this.saveSubTaskDialog(
            this.subTaskdatetimeStart,
            this.subTaskdatetimeEnd
          );
        }
      } else if(!this.dialogSubTask.createEvent){
        this.dialogSubTask.createEvent = false;
        (this.dialogSubTask.calendar = ""),
          (this.dialogSubTask.startDate = ""),
          (this.dialogSubTask.startTime = ""),
              (this.dialogSubTask.locationLongitude = ""),
          (this.dialogSubTask.locationLatitude = ""),
          (this.dialogSubTask.location = ""),
          (this.dialogSubTask.isAllDay= "");

        this.saveSubTaskDialog();
      }else{
          this.saveSubTaskDialog();

      }
    },

    saveConfirm() {
      this.confirmDialog = false;
      if (this.currentTask.type == "sub") {
        this.saveSubTaskDialog(
          this.subTaskdatetimeStart,
          this.subTaskdatetimeEnd
        );
      } else {
        this.saveTask(
          this.currentTask.value,
          this.currentTask.index,
          this.taskdatetimeStart,
          this.taskdatetimeEnd
        );
      }
    },
    saveSubTaskDialog(datetimeStart = 0, datetimeEnd = 0) {
      this.saveTask(
        this.dialogSubTask,
        this.currentSubTaskTaskIndex,
        datetimeStart,
        datetimeEnd
      );
      // Basic validation

      // const mainTask = this.tasks[this.currentSubTaskTaskIndex];
      // if (mainTask) {
      //   // Update the original subtask with the new data
      //   mainTask.subTasks[this.currentSubTaskIndex] = JSON.parse(JSON.stringify(this.dialogSubTask));

      //   // Save the main task which contains the updated subtask
      //   this.saveTask(mainTask, this.currentSubTaskTaskIndex, this.currentSubTaskIndex, datetimeStart, datetimeEnd);

      //   // Close the dialog and reset data
      //   // this.showSubTaskDialog = false;
      //   // this.dialogSubTask = {};
      //   // this.currentSubTaskTaskIndex = null;
      //   // this.currentSubTaskIndex = null;
      // }
    },
    selectColor(color) {
      console.log("selectedTask:", this.selectedTask);
      console.log("labelList:", this.selectedTask?.labelList);
      console.log("selectedLabelIndex:", this.selectedLabelIndex);

      if (this.selectedLabelIndex !== null) {
        if (this.isMTLColor) {
          this.selectedTask.labelList[this.selectedLabelIndex].color = color;
        } else {
          this.dialogSubTask.labelList[this.selectedLabelIndex].color = color;
        }
      }
      this.colorDialog = false;
    },
    checkUserPermissions(permission) {
      return CommonFunctions.checkUserPermissions(this.getUser, permission);
    },
    scrollToBottom() {
      const container = this.$refs.scrollContainer;
      if (container) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth",
        });
      }
    },
    scrollToTop() {
      const container = this.$refs.scrollContainer;
      if (container) {
        container.scrollTo({
          top: 0,
          behavior: "smooth", // optional smooth effect
        });
      }
    },

    scrollToTask(index) {
      let taskEl = this.$refs["task_" + index];

      // If it's an array (common with v-for refs)
      if (Array.isArray(taskEl)) {
        taskEl = taskEl[0];
      }

      // If it's a Vue component, get the underlying element
      if (taskEl && taskEl.$el) {
        taskEl = taskEl.$el;
      }

      if (taskEl && typeof taskEl.scrollIntoView === "function") {
        taskEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        console.warn("Cannot scroll: task element not found or not scrollable");
      }
    },
    findSubtaskIndex(tasks, subtaskId) {
      for (let taskIndex = 0; taskIndex < tasks.length; taskIndex++) {
        const task = tasks[taskIndex];
        const subtasks = task.subTasks || [];
        console.log("hhhhhhhhhhhhhhhhhhhhhh");

        for (
          let subtaskIndex = 0;
          subtaskIndex < subtasks.length;
          subtaskIndex++
        ) {
          const subtask = subtasks[subtaskIndex];
          if (subtask.id === subtaskId) {
            console.log("hhhhhhhhhhhhhhhhhhhhhh");
            return {
              task,
              taskIndex,
              subtask,
              subtaskIndex,
            };
          }
        }
      }
      // not found
      return null;
    },

    openAddLocationsDialog(mode, item) {
      if (mode == "VIEW") this.selectedLocationObj = item;
      else this.selectedLocationObj = {};
      this.showLoactionsDialog = true;
    },
    closeAddLocationsDialog() {
      this.showLoactionsDialog = false;
      this.selectedLocationObj = {};
    },

    onClickLocationPin(task) {
      console.log("selectedTaskForMap",task)
      this.selectedTaskForMap=task;
      if (
        this.selectedTaskForMap.locationCity &&
        this.selectedTaskForMap.locationLatitude &&
        this.selectedTaskForMap.locationLongitude
      ) {
        var obj = {};
        // cities: ["colombo"];
        // lat: 6.891734636993747;
        // latitude: 6.891734636993747;
        // lng: 79.8775086912936;
        // longitude: 79.8775086912936;
        // radius: 0;
        // sortIndex: 0;
        obj.lat = parseFloat(this.selectedTaskForMap.locationLatitude);
        obj.latitude = parseFloat(this.selectedTaskForMap.locationLatitude);
        obj.lng = parseFloat(this.selectedTaskForMap.locationLongitude);
        obj.longitude = parseFloat(this.selectedTaskForMap.locationLongitude);
        obj.cities = [];
        obj.cities.push(this.selectedTaskForMap.locationCity);
        obj.province = this.selectedTaskForMap.province;
        obj.district = this.selectedTaskForMap.district;
        obj.dsDivision = this.selectedTaskForMap.dsDivision;
        obj.localAuthorityArea = this.selectedTaskForMap.localAuthorityArea;
        obj.sortIndex = 0;
        this.openAddLocationsDialog("VIEW", obj);
      } else {
        this.openAddLocationsDialog("ADD");
      }
    },
    setLocationsTriggered(item) {
      if (item.locations.length > 0) {
        console.log("setLocationsTriggered");
        this.selectedTaskForMap.locationCity = item.locations[0].cities[0];
        this.selectedTaskForMap.district = item.locations[0].district;
        this.selectedTaskForMap.province = item.locations[0].province;
        this.selectedTaskForMap.dsDivision = item.locations[0].dsDivision;
        this.selectedTaskForMap.locationLatitude = item.locations[0].lat;
        this.selectedTaskForMap.locationLongitude = item.locations[0].lng;
        this.selectedTaskForMap.localAuthorityArea = item.locations[0].localAuthority;
        console.log("LOCATION PIN", this.selectedTaskForMap.locationPinValue);
      }
    },
    async getProjectAddress(id) {
      this.setProcessing(true);
      const options = { id: id, data: {} };

      return new Promise((resolve) => {
        Service.getApartmentProject(
          options,
          (res) => {
            this.setProcessing(false);
            resolve(res.data.address);
          },
          (err) => {
            this.setProcessing(false);
            console.error(err);
            resolve(""); // fallback address
          }
        );
      });
    },
    async setCommentDetails() {
      console.log("PRODETAILOBJ", this.propertyDetailObj);
      const googleMapsLink = `https://www.google.com/maps?q=${this.propertyDetailObj.locationLatitude},${this.propertyDetailObj.locationLongitude}`;
      var address = "";
      if (this.propertyDetailObj.propertyClass == "APARTMENT") {
        address =
          (this.propertyDetailObj.unitNo
            ? this.propertyDetailObj.unitNo + ", "
            : "") + await this.getProjectAddress(this.propertyDetailObj.projectId);
      } else {
        address =
          (this.propertyDetailObj.addressAssessmentNo
            ? this.propertyDetailObj.addressAssessmentNo + ", "
            : "") +
          (this.propertyDetailObj.addressStreetName
            ? this.propertyDetailObj.addressStreetName + ", "
            : "") +
          (this.propertyDetailObj.addressTown
            ? this.propertyDetailObj.addressTown + " "
            : "");
      }
      var inspectionDetails = "";
      if (
        this.propertyDetailObj.inspectionPersonName &&
        this.propertyDetailObj.inspectionPersonContact
      ) {
        inspectionDetails =
          this.propertyDetailObj.inspectionPersonName +
          " - " +
          this.propertyDetailObj.inspectionPersonContact;
      } else {
        inspectionDetails =
          this.propertyDetailObj.sellerName +
          " - " +
          this.propertyDetailObj.sellerMobile;
      }
      const sellerLine =
        this.propertyDetailObj.sellertype == "COOPERATE"
          ? `<b>- Seller Details:</b> ${this.propertyDetailObj.sellerName} - ${this.propertyDetailObj.sellerMobile}<br>`
          : `<b>- Seller Details:</b> ${this.propertyDetailObj.sellerSalutation}${this.propertyDetailObj.sellerName} - ${this.propertyDetailObj.sellerMobile}<br>`;
      this.commentPropertyDetails =
        `<b>- Contact person:</b> ${inspectionDetails}<br>` +
        `<b>- Address:</b> ${address}<br>` +
        `<b>- Location Pin :</b> <a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a><br>` +
        // ${buyer.salutation}${buyer.fullName} - ${buyer.mobileNumber}
        sellerLine;
    },
    manageInProgress(task){
      task.taskAction = "In Progress",
      this.updateTask(task);
    },
       manageInComplete(task){
      task.taskAction = "Complete",
      this.updateTask(task);
    },
    updateTask(task){
        // const appointmentType = "Task Event";
        let eventStartAt=0;
           if(task.createEvent){
     eventStartAt=this.combineDateAndTime(task.startDate, task.startTime);
           }
       let options = {
        data: {
          taskId: task.id,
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
          locationLatitude: task.locationLatitude ? task.locationLatitude : 0,
          locationLongitude:task.locationLongitude ? task.locationLongitude: 0 ,
          location:task.selectedLocation,
          isAllDay:task.isAllDay,
          eventNote:task.description,
          eventStartAt: eventStartAt ? eventStartAt : 0,
          labelList: task.labelList,
          parentTaskId: task.parentTaskId,
          // subTasks: task.subTasks.map(({ assignDateMenu, endDateMenu, isEditing, ...rest }) => rest), // eslint-disable-line no-unused-vars
        },
      };

       Service.updateTask(
          options,
          async (response) => {
            EventBus.emit("showToast", {
              type: "success",
              message: `Saved Changes `,
              toastId: "00001",
            });
          
            console.log(response.data);
            this.createCommunicationTrailStateChange(task);

            // const subTask = task.parentTaskId ? task : null; 
    

            // if (subTask) {
            //   const eventData = {
            //     datetimeStart: datetimeStart,
            //     datetimeEnd: datetimeEnd,
            //     title: subTask.taskName,
            //     description: subTask.taskComment,
            //     selectedCalendar: subTask.calendar,
            //      locationLatitude:subTask.locationLatitude,
            //     locationLongitude:subTask.locationLongitude,
            //     isAllDay:subTask.isAllDay,
            //     taskType: "SubTask",
            //     inviteesList: [],
            //     task: subTask,
            //     tid: response.data.tid,
            //     note: task.description,
            //   };
              
              
            //     this.createCommunicationTrailAppointment(
            //       eventData,
            //       this.getUser.id,
            //       appointmentType,
            //       task.taskAssignDate
            //     );
            //     // this.showSubTaskDialog = false;
              
            // } else {
            //   // const tempTask = this.getMainTampTask(task);
            //   const eventData = {
            //     datetimeStart: datetimeStart,
            //     datetimeEnd: datetimeEnd,
            //     title: task.taskName,
            //     description: task.taskComment,
            //     selectedCalendar: task.calendar,
            //     locationLatitude: task.locationLatitude,
            //     locationLongitude:task.locationLongitude,
            //     taskType: "MainTask",
            //     inviteesList: [],
            //     task: task,
            //     tid: response.data.tid,
            //     note: task.description,
            //     isAllDay:task.isAllDay,
            //   };
         
            //     this.createCommunicationTrailAppointment(
            //       eventData,
            //       this.getUser.id,
            //       appointmentType,
            //       task.taskAssignDate
            //     );
              
            // }
            this.loading = false;
            this.getTaskList();
          },
          (error) => {
            console.log(error);
            this.loading = false;
          }
        );
    },
async closeSubtask() {
  const query = this.$route.query;

  if (query.last === "d_l") {
    // Wait until the route is fully replaced
    await this.$router.replace({
      name: this.$route.name,
      params: this.$route.params,
       query: {
        last:"d_l"     
      
      },
    });
  }

  // Now safely close the subtask dialog
  this.showSubTaskDialog = false;
},
  } 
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

.btn-toggle {
  display: inline-flex;
  border-radius: 50px;
  overflow: hidden;
  padding: 0px;
  /* ensures buttons stick together with rounded corners */
  border: 1px solid #000;
  /* single border around both */
}

.btn-toggle .v-btn {
  border-radius: 0px;
  /* no individual rounding */
  flex: 1;
  /* equal width if you want them same size */
  color: #000;
  /* unselected text */
  background-color: #fff;
  /* unselected background */
}

.btn-toggle .v-btn.selected {
  background-color: #000 !important;
  /* selected background */
  color: #fff !important;
  /* selected text */
}
.error-border {
  border: 2px solid red !important;
  border-radius: 4px;
}
</style>

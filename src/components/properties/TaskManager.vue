<template>
  <div v-if="activeTab === tabType.TASKS" style="display: flex; flex-direction: column; flex: 1 0 auto"
    class="scrollable-div">
    <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto">
      <v-container>
        <!-- Add Main Task Button -->
        <v-btn color="primary" class="mb-4" @click="addTask">Add Main Task</v-btn>

        <!-- Task List -->
        <v-card v-for="(task, index) in tasks" :key="index" class="mb-2 pa-2">
          <!-- Task Header -->
          <v-card-title class="d-flex justify-space-between align-center">
            <div style="
                cursor: pointer;
                font-weight: bold;
                display: flex;
                align-items: center;
              " @click="toggleTaskDetails(index)">
              <!-- Arrow changes based on expanded state -->
              <v-icon small style="margin-right: 4px">
                {{ isTaskExpanded(index) ? "mdi-menu-down" : "mdi-menu-right" }}
              </v-icon>

              <!-- Task Name -->
              <div style="display: flex; align-items: center; width: 600px">
                <!-- Display mode -->
                <div v-if="!task.isEditing" style="
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  ">
                  <div v-if="task.taskName && task.taskName.length > 80">
                    <v-tooltip location="top" class="custom-tooltip">
                      <template v-slot:activator="{ props }">
                        <span v-bind="props">
                          <div>
                            {{ task.taskName.substring(0, 80) + '...' }}
                          </div>
                        </span>
                      </template>
                      <v-card class="pa-2" elevation="3" style="
                      background-color: #faefce;
                      color: #e74b02;
                      width: 100%;
                      max-width: 200px;
                      min-width: 200px;
                      min-height: 100%;
                    ">
                        <v-card-text>
                          <span>{{ task.taskName }}</span>
                        </v-card-text>
                      </v-card>
                    </v-tooltip>
                  </div>
                  <div v-else>
                    {{ task.taskName || "New Task" }}
                  </div>

                </div>

                <!-- Edit mode -->
                <v-text-field v-else v-model="task.taskName" hide-details variant="plain" density="compact" dense
                  placeholder="Task name" style="flex: 1" />
              </div>
            </div>
            <div>
              <v-btn v-if="task.isEditing" small @click.stop="cancelEditTask(task, index)" color="#B12721"
                class="px-4 ma-1" variant="outlined">
                Cancel
              </v-btn>

              <v-btn small :color="task.isEditing ? 'primary' : 'blue'"
                @click.stop="toggleEditTask(task), toggleTaskEditDetails(index)" :disabled="isAnySubtaskEditing(task)"
                class="px-4 ma-1" variant="outlined">
                {{ task.isEditing ? "Save" : "Edit" }}
              </v-btn>
              <v-btn small color="secondary" @click.stop="addSubTask(task), toggleTaskEditDetails(index)" :disabled="task.isEditing ||
                isAnySubtaskEditing(task) ||
                task.taskAction == 'Done'
                " class="px-4 ma-1" variant="outlined">
                Add Subtask
              </v-btn>
            </div>
          </v-card-title>

          <!-- Task Details -->
          <v-expand-transition>
            <v-card-text v-if="isTaskExpanded(index)" class="pl-4">
              <!-- Main Task Details -->
              <v-form :ref="'taskForm-' + index" v-model="taskFormValidity[index]">
                <v-row>
                  <v-col cols="12" sm="4">
                    <div v-if="!task.isEditing">
                      <strong>User:</strong> {{ getStaffName(task.taskUser) }}
                    </div>
                    <!-- <v-text-field v-else v-model="task.taskUser" label="Task User" hide-details variant="outlined"
                    density="compact" /> -->
                    <v-select v-else v-model="task.taskUser" :items="staffList" label="Task User" hide-details
                      variant="outlined" density="compact" item-title="displayText" item-value="staffId"
                      :rules="[(v) => !!v || 'User is required']" />
                  </v-col>

                  <v-col cols="12" sm="2">
                    <div v-if="!task.isEditing">
                      <strong>Assign:</strong>
                      {{ formatUnix(task.taskAssignDate) }}
                    </div>
                    <v-menu v-else v-model="task.assignDateMenu" transition="scale-transition" offset-y>
                      <template #activator="{ props }">
                        <v-text-field v-bind="props" :model-value="formatUnix(task.taskAssignDate)" label="Assign Date"
                          readonly hide-details variant="outlined" density="compact"
                          :rules="[(v) => !!v || 'Assign Date is required']" />
                      </template>
                      <v-date-picker :model-value="toDate(task.taskAssignDate)" :max="toDate(task.taskEndDate)"
                        @update:model-value="
                          task.taskAssignDate = toTimestamp($event);
                        task.assignDateMenu = false;
                        " />
                    </v-menu>
                  </v-col>
                  <v-col cols="12" sm="2">
                    <div v-if="!task.isEditing">
                      <strong>Done:</strong> {{ formatUnix(task.taskEndDate) }}
                    </div>
                    <v-menu v-else v-model="task.endDateMenu" transition="scale-transition" offset-y>
                      <template #activator="{ props }">
                        <v-text-field v-bind="props" :model-value="formatUnix(task.taskEndDate)" label="End Date"
                          readonly hide-details variant="outlined" density="compact"
                          :rules="[(v) => !!v || 'End Date is required']" />
                      </template>

                      <v-date-picker :model-value="toDate(task.taskEndDate)" :min="toDate(task.taskAssignDate)"
                        @update:model-value="
                          task.taskEndDate = toTimestamp($event);
                        task.endDateMenu = false;
                        " />
                    </v-menu>
                  </v-col>
                  <v-col cols="12" sm="3">
                    <div v-if="!task.isEditing">
                      <strong>Action:</strong> {{ task.taskAction }}
                    </div>
                    <v-select v-else v-model="task.taskAction" :items="['Pending', 'In Progress', 'Done']"
                      label="Action" A hide-details variant="outlined" density="compact"
                      @update:model-value="onTaskActionChange(task, $event)"
                      :rules="[(v) => !!v || 'Action is required']" />
                  </v-col>
                  <v-col cols="12" class="mt-n3">
                    <div v-if="!task.isEditing">
                      <strong>Comment:</strong> {{ task.taskComment }}
                    </div>
                    <v-textarea v-else v-model="task.taskComment" label="Comment" rows="1" hide-details
                      variant="outlined" density="compact" :rules="[(v) => !!v || 'Comment is required']" />
                  </v-col>
                </v-row>
              </v-form>

              <!-- Subtasks -->

              <div v-if="task.subTasks && task.subTasks.length > 0" class="mt-3">
                <strong>Subtasks:</strong>

                <v-table density="compact" class="mt-2">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>User</th>
                      <th>Assign Date</th>
                      <th>End Date</th>
                      <th>Action</th>
                      <th>Comment</th>
                      <th style="width: 50px">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(sub, subIndex) in task.subTasks" :key="subIndex">
                      <!-- Name -->
                      <td>
                        <div v-if="sub.subTaskName && sub.subTaskName.length > 18">
                          <v-tooltip location="top" class="custom-tooltip">
                            <template v-slot:activator="{ props }">
                              <span v-bind="props">
                                <div>
                                  {{ sub.subTaskName.substring(0, 15) + '...' }}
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
                                <span>{{ sub.subTaskName }}</span>
                              </v-card-text>
                            </v-card>
                          </v-tooltip>
                        </div>
                        <div v-else style="max-width: 150px; white-space: pre-line;">
                          {{ sub.subTaskName || "New Task" }}
                        </div>

                      </td>

                      <!-- User -->
                      <td>
                        <div v-if="getStaffName(sub.subTaskUser) && getStaffName(sub.subTaskUser).length > 18">
                          <v-tooltip location="top" class="custom-tooltip">
                            <template v-slot:activator="{ props }">
                              <span v-bind="props">
                                <div>
                                  {{ getStaffName(sub.subTaskUser).substring(0, 15) + '...' }}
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
                                <span>{{ getStaffName(sub.subTaskUser) }}</span>
                              </v-card-text>
                            </v-card>
                          </v-tooltip>
                        </div>
                        <div v-else style="max-width: 150px; white-space: pre-line;">{{ getStaffName(sub.subTaskUser) }}
                        </div>

                      </td>

                      <!-- Assign Date -->
                      <td>
                        <div>{{ formatUnix(sub.subTaskAssignDate) }}</div>

                      </td>

                      <!-- End Date -->
                      <td>
                        <div>{{ formatUnix(sub.subTaskEndDate) }}</div>

                      </td>

                      <!-- Action -->
                      <td>
                        <div>{{ sub.subTaskAction }}</div>

                      </td>

                      <!-- Comment -->
                      <td>


                        <div v-if="sub.subTaskComment && sub.subTaskComment.length > 18">



                          <v-tooltip location="top" class="custom-tooltip">
                            <template v-slot:activator="{ props }">
                              <span v-bind="props">
                                <div>
                                  {{ sub.subTaskComment.substring(0, 15) + '...' }}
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
                                <span>{{ sub.subTaskComment }}</span>
                              </v-card-text>
                            </v-card>
                          </v-tooltip>
                        </div>

                        <div v-else style="max-width: 150px; white-space: pre-line;">
                          {{ sub.subTaskComment }}
                        </div>

                      </td>

                      <!-- Action Buttons -->
                      <td>
                        <v-btn small color="blue" class="px-3 ma-1" variant="outlined"
                          @click.stop="openSubTaskDialog(task, sub, subIndex)" :disabled="task.isEditing ||
                            task.taskAction == 'Done' ||
                            isAnySubtaskWithoustThisEditing(task, sub)">
                          Edit
                        </v-btn>
                      </td>


                    </tr>
                  </tbody>
                </v-table>
              </div>

            </v-card-text>
          </v-expand-transition>
        </v-card>
      </v-container>
      <v-dialog v-model="showSubTaskDialog" persistent max-width="600px">
        <v-card>
          <v-card-title>
            <span class="text-h5">Edit Subtask</span>
          </v-card-title>
          <v-card-text>
            <v-container>
              <v-row>
                <v-col cols="12" sm="12">
                  <v-text-field v-model="dialogSubTask.subTaskName" label="Task Name"
                    :rules="[(v) => !!v || 'Name is required']" variant="outlined" density="compact" />
                </v-col>

                <v-col cols="12" sm="6">
                  <v-menu v-model="dialogSubTask.assignDateMenu" transition="scale-transition" offset-y>
                    <template #activator="{ props }">
                      <v-text-field v-bind="props" :model-value="formatUnix(dialogSubTask.subTaskAssignDate)"
                        label="Assign Date" readonly :rules="[(v) => !!v || 'Assign Date is required']"
                        variant="outlined" density="compact" />
                    </template>
                    <v-date-picker :model-value="toDate(dialogSubTask.subTaskAssignDate)" @update:model-value="
                      dialogSubTask.subTaskAssignDate = toTimestamp($event);
                    dialogSubTask.assignDateMenu = false;
                    " />
                  </v-menu>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-menu v-model="dialogSubTask.endDateMenu" transition="scale-transition" offset-y>
                    <template #activator="{ props }">
                      <v-text-field v-bind="props" :model-value="formatUnix(dialogSubTask.subTaskEndDate)"
                        label="End Date" readonly :rules="[(v) => !!v || 'End Date is required']" variant="outlined"
                        density="compact" />
                    </template>
                    <v-date-picker :model-value="toDate(dialogSubTask.subTaskEndDate)"
                      :min="toDate(dialogSubTask.subTaskAssignDate)" @update:model-value="
                        dialogSubTask.subTaskEndDate = toTimestamp($event);
                      dialogSubTask.endDateMenu = false;
                      " />
                  </v-menu>
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select v-model="dialogSubTask.subTaskUser" :items="staffList" item-title="displayText"
                    item-value="staffId" label="User" :rules="[(v) => !!v || 'User is required']" variant="outlined"
                    density="compact" />
                </v-col>
                <v-col cols="12" sm="6">
                  <v-select v-model="dialogSubTask.subTaskAction" :items="['Pending', 'In Progress', 'Done']"
                    :rules="[(v) => !!v || 'Action is required']" hide-details variant="outlined" density="compact"
                    label="Action" />
                </v-col>
                <v-col cols="12">
                  <v-textarea v-model="dialogSubTask.subTaskComment" rows="2" label="Comment" variant="outlined"
                    density="compact" :rules="[(v) => !!v || 'Comment is required']" />
                </v-col>
              </v-row>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="blue darken-1" text @click="showSubTaskDialog = false">
              Cancel
            </v-btn>
            <v-btn color="blue darken-1" text @click="saveSubTaskDialog">
              Save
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
import globals from "@/globals";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";

export default {
  props: { activeTab: String, tabType: Object, propertyDetailObj: Object },
  data() {
    return {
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
      currentSubTaskIndex: null
    };
  },
  components: {
    LoadingComponent
  },
  mounted() {
    this.getStaffList();
  },
  watch: {
    propertyDetailObj: {
      immediate: true,
      handler(newVal) {
        if (newVal && newVal.pid) {
          this.getWorkFlows("TaskManager");
        }
      },
    },
  },

  methods: {
    addTask() {
      this.tasks.push({
        id: this.tasks.length + 1,
        taskName: "",
        taskUser: "",
        taskAssignDate: null,
        taskEndDate: null,
        taskAction: "Pending",
        taskComment: "",
        isEditing: true,
        assignDateMenu: false,
        endDateMenu: false,
        subTasks: [],
      });
      this.expandedTasks.push(this.tasks.length - 1); // expand new task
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
    toggleEditTask(task) {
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
        } else {
          this.saveTask(task);
        }
      }

      task.isEditing = !task.isEditing;
    },
    addSubTask(task) {
      const newSubTask = {
        id: task.subTasks.length + 1,
        subTaskName: "",
        subTaskUser: "",
        subTaskAction: "Pending",
        subTaskAssignDate: null,
        subTaskEndDate: null,
        subTaskComment: "",
        isEditing: true,
      };

      // task.subTasks.push(newSubTask);

      // last index is task.subTasks.length - 1
      const newIndex = task.subTasks.length;

      this.openSubTaskDialog(task, newSubTask, newIndex);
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
      return new Date(ts * 1000).toLocaleDateString();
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

    saveTask(task) {
      this.loading = true;
      const getWorkType = "TaskManager";
      const data = {
        taskName: task.taskName,
        taskUser: task.taskUser,
        taskAssignDate: task.taskAssignDate,
        taskEndDate: task.taskEndDate,
        taskAction: task.taskAction,
        taskComment: task.taskComment,
        subTasks: task.subTasks.map(({ isEditing, ...rest }) => rest), // eslint-disable-line no-unused-vars
      };
      const isTaskExist = this.tempTask.some((t) => t.id === task.id);
      if (!isTaskExist) {
        task.id = "";
      }

      const options = {
        data: {
          id: task.id,
          pid: this.propertyDetailObj.pid,
          buyerId: globals.TASK_CREATER,
          sellerId: this.propertyDetailObj.sellerId,
          name: getWorkType,
          data: data,
        },
      };

      Service.AddAppointmentEvent(
        options,
        async (response) => {
          EventBus.emit("showToast", {
            type: "success",
            message: `Saved Changes `,
            toastId: "00001",
          });
          console.log(response.data);
          this.getWorkFlows(getWorkType);
          this.loading = false;
        },
        (error) => {
          console.log(error);
          this.loading = false;
        }
      );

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
    toDate(timestamp) {
      return timestamp ? new Date(timestamp * 1000) : null;
    },
    toTimestamp(date) {
      return date ? Math.floor(date.getTime() / 1000) : null;
    },
    getWorkFlows(workFlowType) {
      this.loading = true;
      console.log("this.propertyDetailObj", this.propertyDetailObj);

      const options = {
        data: {
          pid: this.propertyDetailObj.pid ?? null,
          buyerId: globals.TASK_CREATER,
          sellerId: this.propertyDetailObj.sellerId,
          name: workFlowType,
        },
      };

      Service.getBuyerAppointments(
        options,
        (response) => {
          const responseTasks = response.data;
          console.log("tasks", responseTasks);
          this.tasks = [];
          responseTasks.forEach((task) =>
            this.tasks.push({
              id: task.id,
              taskName: task.data.taskName,
              taskUser: task.data.taskUser,
              taskAssignDate: task.data.taskAssignDate,
              taskEndDate: task.data.taskEndDate,
              taskAction: task.data.taskAction,
              taskComment: task.data.taskComment,
              isEditing: false,
              subTasks: task.data.subTasks.map((sub) => ({
                ...sub, // keep existing subtask fields
                isEditing: false, // add isEditing
              })),
            })
          );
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
    openSubTaskDialog(task, sub, subIndex) {
      this.dialogSubTask = JSON.parse(JSON.stringify(sub));
      this.currentSubTaskTaskIndex = this.tasks.indexOf(task);
      this.currentSubTaskIndex = subIndex;
      this.showSubTaskDialog = true;
    },
    saveSubTaskDialog() {
      // Basic validation
      if (
        !this.dialogSubTask.subTaskName ||
        !this.dialogSubTask.subTaskUser ||
        !this.dialogSubTask.subTaskAssignDate ||
        !this.dialogSubTask.subTaskEndDate
      ) {
        EventBus.emit("alert", {
          type: "warning",
          message: "Please fill in all required fields.",
          toastId: "00003",
        });
        return;
      }

      const mainTask = this.tasks[this.currentSubTaskTaskIndex];
      if (mainTask) {
        // Update the original subtask with the new data
        mainTask.subTasks[this.currentSubTaskIndex] = JSON.parse(JSON.stringify(this.dialogSubTask));

        // Save the main task which contains the updated subtask
        this.saveTask(mainTask);

        // Close the dialog and reset data
        this.showSubTaskDialog = false;
        this.dialogSubTask = {};
        this.currentSubTaskTaskIndex = null;
        this.currentSubTaskIndex = null;
      }
    },
  },
};
</script>
<style>
.scrollable-div {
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

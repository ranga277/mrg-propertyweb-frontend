<template>
  <div
    v-if="activeTab === tabType.TASKS"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
    class="scrollable-div"
  >
    <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto">
      <v-container>
        <!-- Add Main Task Button -->
        <v-btn color="primary" class="mb-4" @click="addTask"
          >Add Main Task</v-btn
        >

        <!-- Task List -->
        <v-card v-for="(task, index) in tasks" :key="index" class="mb-2 pa-2">
          <!-- Task Header -->
          <v-card-title class="d-flex justify-space-between align-center">
            <div
              style="
                cursor: pointer;
                font-weight: bold;
                display: flex;
                align-items: center;
              "
              @click="toggleTaskDetails(index)"
            >
              <!-- Arrow changes based on expanded state -->
              <v-icon small style="margin-right: 4px">
                {{ isTaskExpanded(index) ? "mdi-menu-down" : "mdi-menu-right" }}
              </v-icon>

              <!-- Task Name -->
              <div style="display: flex; align-items: center; width: 400px">
                <!-- Display mode -->
                <div
                  v-if="!task.isEditing"
                  style="
                    flex: 1;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  "
                >
                  {{ task.taskName || "New Task" }}
                </div>

                <!-- Edit mode -->
                <v-text-field
                  v-else
                  v-model="task.taskName"
                  hide-details
                  variant="plain"
                  density="compact"
                  dense
                  style="flex: 1"
                />
              </div>
            </div>
            <div>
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
                @click.stop="toggleEditTask(task), toggleTaskEditDetails(index)"
                :disabled="isAnySubtaskEditing(task)"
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
                  task.taskAction == 'Done'
                "
                class="px-4 ma-1"
                variant="outlined"
              >
                Add Subtask
              </v-btn>
            </div>
          </v-card-title>

          <!-- Task Details -->
          <v-expand-transition>
            <v-card-text v-if="isTaskExpanded(index)" class="pl-4">
              <!-- Main Task Details -->
              <v-form
                :ref="'taskForm-' + index"
                v-model="taskFormValidity[index]"
              >
                <v-row>
                  <v-col cols="12" sm="4">
                    <div v-if="!task.isEditing">
                      <strong>User:</strong> {{ getStaffName(task.taskUser) }}
                    </div>
                    <!-- <v-text-field v-else v-model="task.taskUser" label="Task User" hide-details variant="outlined"
                    density="compact" /> -->
                    <v-select
                      v-else
                      v-model="task.taskUser"
                      :items="staffList"
                      label="Task User"
                      A
                      hide-details
                      variant="outlined"
                      density="compact"
                      item-title="displayText"
                      item-value="staffId"
                      :rules="[(v) => !!v || 'User is required']"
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
                        />
                      </template>
                      <v-date-picker
                        :model-value="toDate(task.taskAssignDate)"
                        :max="toDate(task.taskEndDate)"
                        @update:model-value="
                          task.taskAssignDate = toTimestamp($event);
                          task.assignDateMenu = false;
                        "
                      />
                    </v-menu>
                  </v-col>
                  <v-col cols="12" sm="2">
                    <div v-if="!task.isEditing">
                      <strong>Done:</strong> {{ formatUnix(task.taskEndDate) }}
                    </div>
                    <v-menu
                      v-else
                      v-model="task.endDateMenu"
                      transition="scale-transition"
                      offset-y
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
                      :items="['Pending', 'In Progress', 'Done']"
                      label="Action"
                      A
                      hide-details
                      variant="outlined"
                      density="compact"
                      @update:model-value="onTaskActionChange(task, $event)"
                    />
                  </v-col>
                  <v-col cols="12" class="mt-n3">
                    <div v-if="!task.isEditing">
                      <strong>Comment:</strong> {{ task.taskComment }}
                    </div>
                    <v-textarea
                      v-else
                      v-model="task.taskComment"
                      label="Comment"
                      rows="1"
                      hide-details
                      variant="outlined"
                      density="compact"
                    />
                  </v-col>
                </v-row>
              </v-form>

              <!-- Subtasks -->
              <div v-if="task.subTasks && task.subTasks.length" class="mt-3">
                <strong>Subtasks:</strong>
                <v-card
                  v-for="(sub, subIndex) in task.subTasks"
                  :key="subIndex"
                  class="mb-2 pa-2 ml-4"
                >
                  <v-card-title
                    class="d-flex justify-space-between align-center"
                  >
                    <div
                      style="display: flex; align-items: center; width: 400px"
                    >
                      <!-- Display mode -->
                      <div
                        v-if="!sub.isEditing"
                        style="
                          flex: 1;
                          white-space: nowrap;
                          overflow: hidden;
                          text-overflow: ellipsis;
                        "
                      >
                        {{ sub.subTaskName || "New Task" }}
                      </div>

                      <!-- Edit mode -->
                      <v-text-field
                        v-else
                        v-model="sub.subTaskName"
                        hide-details
                        variant="plain"
                        density="compact"
                        dense
                        style="flex: 1"
                      />
                    </div>

                    <div>
                      <v-btn
                        v-if="sub.isEditing"
                        small
                        color="#B12721"
                        class="px-4 ma-1"
                        variant="outlined"
                        @click.stop="cancelEditSubTask(task, index, subIndex)"
                      >
                        Cancel
                      </v-btn>
                      <v-btn
                        small
                        :color="sub.isEditing ? 'primary' : 'blue'"
                        @click.stop="toggleEditSubTask(sub, task)"
                        :disabled="
                          task.isEditing ||
                          task.taskAction == 'Done' ||
                          isAnySubtaskWithoustThisEditing(task, sub)
                        "
                        class="px-4 ma-1"
                        variant="outlined"
                      >
                        {{ sub.isEditing ? "Save" : "Edit" }}
                      </v-btn>
                    </div>
                  </v-card-title>
                  <v-card-text v-if="sub.isEditing" class="pl-4">
                    <v-row>
                      <v-col cols="12" sm="4">
                        <!-- <v-text-field v-model="sub.subTaskUser" label="Subtask User" hide-details variant="outlined"
                          density="compact" /> -->
                        <v-select
                          v-model="sub.subTaskUser"
                          :items="staffList"
                          label="Subtask User"
                          A
                          hide-details
                          variant="outlined"
                          density="compact"
                          item-title="displayText"
                          item-value="staffId"
                          :rules="[(v) => !!v || 'User is required']"
                        />
                      </v-col>

                      <v-col cols="12" sm="2">
                        <v-menu
                          v-model="sub.assignDateMenu"
                          transition="scale-transition"
                          offset-y
                        >
                          <template #activator="{ props }">
                            <v-text-field
                              v-bind="props"
                              :model-value="formatUnix(sub.subTaskAssignDate)"
                              label="Assign Date"
                              readonly
                              hide-details
                              variant="outlined"
                              density="compact"
                            />
                          </template>
                          <v-date-picker
                            :model-value="toDate(sub.subTaskAssignDate)"
                            :max="toDate(sub.subTaskEndDate)"
                            @update:model-value="
                              sub.subTaskAssignDate = toTimestamp($event);
                              sub.assignDateMenu = false;
                            "
                          />
                        </v-menu>
                      </v-col>
                      <v-col cols="12" sm="2">
                        <v-menu
                          v-model="sub.endDateMenu"
                          transition="scale-transition"
                          offset-y
                        >
                          <template #activator="{ props }">
                            <v-text-field
                              v-bind="props"
                              :model-value="formatUnix(sub.subTaskEndDate)"
                              label="End Date"
                              readonly
                              hide-details
                              variant="outlined"
                              density="compact"
                            />
                          </template>
                          <v-date-picker
                            :model-value="toDate(sub.subTaskEndDate)"
                            :min="toDate(sub.subTaskAssignDate)"
                            @update:model-value="
                              sub.subTaskEndDate = toTimestamp($event);
                              sub.endDateMenu = false;
                            "
                          />
                        </v-menu>
                      </v-col>
                      <v-col cols="12" sm="3">
                        <v-select
                          v-model="sub.subTaskAction"
                          :items="['Pending', 'In Progress', 'Done']"
                          label="Action:"
                          hide-details
                          variant="outlined"
                          density="compact"
                        />
                      </v-col>
                      <v-col cols="12">
                        <v-textarea
                          v-model="sub.subTaskComment"
                          label="Comment"
                          rows="1"
                          hide-details
                          variant="outlined"
                          density="compact"
                        />
                      </v-col>
                    </v-row>
                  </v-card-text>

                  <v-card-text v-else class="pl-4">
                    <div class="d-flex">
                      <div class="mr-3">
                        <strong>User:</strong>
                        {{ getStaffName(sub.subTaskUser) }}
                      </div>
                      <div class="mr-3">
                        <strong>Assign:</strong>
                        {{ formatUnix(sub.subTaskAssignDate) }}
                      </div>
                      <div class="mr-3">
                        <strong>End:</strong>
                        {{ formatUnix(sub.subTaskEndDate) }}
                      </div>
                      <div class="mr-3">
                        <strong>Action::</strong> {{ sub.subTaskAction }}
                      </div>
                    </div>
                    <div class="mr-3" style="max-width: 80vw">
                      <strong>Comment:</strong> {{ sub.subTaskComment }}
                    </div>
                  </v-card-text>
                </v-card>
              </div>
            </v-card-text>
          </v-expand-transition>
        </v-card>
      </v-container>
    </v-row>
    <LoadingComponent :loadingText="'Please Wait...'" :loading="loading" />
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import globals from "@/globals";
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
    };
  },
  mounted() {
    this.getStaffList();
  },
  watch: {
    propertyDetailObj: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.getWorkFlows("TaskManager");
        }
      },
    },
  },

  methods: {
    addTask() {
      this.tasks.push({
        id: this.tasks.length + 1,
        taskName: "Task" + (this.tasks.length + 1),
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
      task.subTasks.push({
        id: task.subTasks.length + 1,
        subTaskName: "Sub Task " + (task.subTasks.length + 1),
        subTaskUser: "",
        subTaskAction: "Pending",
        subTaskAssignDate: null,
        subTaskEndDate: null,
        subTaskComment: "",
        isEditing: true,
        // assignDateMenu: false,
        // endDateMenu: false
      });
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
      if (!ts) return "-";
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

      const options = {
        data: {
          pid: this.propertyDetailObj.pid,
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
</style>

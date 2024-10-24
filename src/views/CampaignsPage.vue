<template>
  <div class="content-wrap">
    <v-row class="rowContainerWrapper" style="flex: 0">
      <v-col cols="12" class="colContainerWrapper px-3 pb-0">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: center;
          "
        >
          <div style="font-size: 30px; font-weight: bold; color: #001d5a">
            Campaigns
          </div>
          <div style="display: flex; gap: 20px">
            <div
              style="
                background-color: rgba(228, 238, 255, 1);
                border-radius: 8px;
                display: flex;
                gap: 20px;
                align-items: center;
              "
              class="px-4 py-2"
            >
              <v-img
                style="background-color: white; border-radius: 50px"
                src="@/assets/img/lightModeIcon.svg"
                width="30px"
                height="30px"
              ></v-img>
              <v-img
                style="background-color: white; border-radius: 50px"
                src="@/assets/img/darkModeIcon.svg"
                width="30px"
                height="30px"
              ></v-img>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
    <div class="px-3 py-4">
      <div style="font-size: 20px; font-weight: bold" class="pb-4">
        Select Client
      </div>
      <v-select
        :items="userList"
        v-model:modelValue="selectedUser"
        clearable
        return-object
        placeholder="Select a client"
        density="compact"
        variant="outlined"
        hide-details
        item-value="id"
        item-title="name"
        style="width: 30%"
        bg-color="white"
        @update:modelValue="selectUser"
        @click:clear="clearSelectedUser"
      >
      </v-select>
    </div>
    <v-row class="rowContainerWrapper pb-3 px-3">
      <div
        style="
          display: flex;
          flex-direction: column;
          flex: 1 0 auto;
          width: 100%;
        "
      >
        <!-- <div> -->

        <!-- </div> -->
        <!-- <v-row class="rowContainerWrapper pr-4 pb-4"> -->
        <v-card
          variant="flat"
          class="pa-3"
          style="
            display: flex;
            flex-direction: column;
            flex: 1 0 auto;
            border: 1px solid #cbcbcb;
          "
        >
          <v-col
            cols="12"
            class="colContainerWrapper pa-2"
            style="background-color: #f4f5f9"
          >
            <div style="display: grid; grid-template-columns: 50% 50%">
              <div style="font-size: 20px; font-weight: 700">
                Manage Campaigns
              </div>
              <div style="display: flex; gap: 5px; align-items: center">
                <v-date-input
                  v-model="date1"
                  label="Select a date"
                  prepend-icon=""
                  variant="solo"
                  density="compact"
                  append-inner-icon="$calendar"
                  hide-details
                  :hide-actions="true"
                  style="
                    font-weight: bold;
                    border: 3px solid rgba(119, 135, 218, 1);
                    border-radius: 5px;
                  "
                  @update:modelValue="dateInputChanged('From', date1)"
                ></v-date-input>
                to
                <v-date-input
                  v-model="date2"
                  label="Select a date"
                  prepend-icon=""
                  append-inner-icon="$calendar"
                  variant="solo"
                  density="compact"
                  hide-details
                  :hide-actions="true"
                  style="
                    font-weight: bold;
                    border: 3px solid rgba(119, 135, 218, 1);
                    border-radius: 5px;
                  "
                  @update:modelValue="dateInputChanged('To', date2)"
                ></v-date-input>
              </div>
            </div>
            <div class="mt-2">
              <v-tabs
                v-model="campaignTabValue"
                @update:modelValue="changeFilterStatus"
                :items="campaignTabs"
              >
                <template v-slot:tab="{ item }">
                  <v-tab
                    :value="item.id"
                    elevation="0"
                    style="
                      border-radius: 5px;
                      background-color: #e4eeff;
                      font-weight: 400;
                      margin-right: 10px;
                    "
                    selectedClass="selectedTab"
                  >
                    <div
                      class="d-flex flex-column"
                      style="font-size: 15px; font-weight: bold"
                    >
                      <span>{{ item.name }}</span>
                    </div>
                  </v-tab>
                </template>
              </v-tabs>
            </div>
            <div class="mt-2">
              <div
                style="
                  display: flex;
                  flex-direction: row;
                  border-radius: 5px;
                  background-color: white;
                  width: fit-content;
                "
                class="pa-2"
              >
                <div
                  class="pr-2"
                  style="
                    border-right: 1px solid #cbcbcb;
                    display: flex;
                    align-items: center;
                  "
                >
                  <div
                    style="display: flex; align-items: center; font-weight: 700"
                    variant="text"
                  >
                    <v-icon style="color: #0b2f74" class="pr-2"
                      >mdi-filter-outline</v-icon
                    >Filter by
                  </div>
                </div>
                <!-- <div class="px-2" style="border-right: 1px solid #cbcbcb">
                  <v-select
                    :items="statuses"
                    min-width="130"
                    variant="plain"
                    density="compact"
                    hide-details
                    label="Status"
                    v-model="filteredStatus"
                    @update:modelValue="filterStatusValueChanged"
                  ></v-select>
                </div> -->
                <div class="px-2" style="border-right: 1px solid #cbcbcb">
                  <v-text-field
                    min-width="300"
                    variant="plain"
                    density="compact"
                    hide-details
                    placeholder="ID | Advertiser | Campaign name"
                    v-model="searchStr"
                    @keydown.enter="searchEnterClicked"
                    append-inner-icon="mdi-magnify"
                    @click:append-inner="searchEnterClicked"
                  >
                  </v-text-field>
                </div>
                <div class="px-2" style="border-right: 1px solid #cbcbcb">
                  <v-select
                    :items="types"
                    min-width="130"
                    variant="plain"
                    density="compact"
                    hide-details
                    label="Type"
                    v-model="filteredType"
                    @update:modelValue="filterTypeChanged"
                  ></v-select>
                </div>
                <div class="pl-2" style="display: flex; align-items: center">
                  <v-btn
                    style="color: #ea0234; font-weight: 700"
                    variant="text"
                    @click="resetFilter"
                    ><v-icon style="color: #ea0234" class="pr-2"
                      >mdi-replay</v-icon
                    >Reset Filter</v-btn
                  >
                </div>
              </div>
            </div>
            <div
              class="mt-2"
              style="display: flex; flex-direction: column; flex: 1 0 auto"
            >
              <v-data-table
                style="flex: 1 0 auto; height: 100px; overflow-y: auto"
                :headers="campaignHeaders"
                :loading="loading"
                :items="items"
                :fixed-header="true"
                item-value="adGroupID"
                :items-per-page="itemsPerPage"
                
                class="elevation-1 custom-table"
                hide-default-footer
              >
              <!-- @click:row="openSelectedRowDialog" -->
                <template v-slot:[`item.approvedActions`]="props">
                  <v-btn
                    class="pa-0"
                    v-if="props"
                    style="color: #ea0234; text-decoration: underline"
                    variant="text"
                    @click="openRejectDialog(props.item)"
                    >Reject</v-btn
                  >
                </template>

                <template v-slot:[`item.targetBudget`]="props">
                  <div v-if="props" style="text-wrap: wrap; width: max-content">
                    {{ globals.CURRENCY }}
                    {{
                      (Math.round(props.item.targetBudget * 100) / 100).toFixed(
                        2
                      )
                    }}
                  </div>
                </template>
                <template v-slot:[`item.spentValue`]="props">
                  <div v-if="props" style="text-wrap: wrap; width: max-content">
                    {{ globals.CURRENCY }}
                    {{
                      (Math.round(props.item.spentValue * 100) / 100).toFixed(2)
                    }}
                  </div>
                </template>

                <template v-slot:[`item.runningActions`]="props">
                  <v-btn
                    class="pa-0"
                    v-if="props"
                    style="color: #088815; text-decoration: underline"
                    variant="text"
                    @click="openRunningActionDialog(props.item, 'PAUSE')"
                    >Pause</v-btn
                  >
                  <v-btn
                    class="pa-0"
                    v-if="props"
                    style="color: #ea0234; text-decoration: underline"
                    variant="text"
                    @click="openRunningActionDialog(props.item, 'TERMINATE')"
                    >Terminate</v-btn
                  >
                </template>
                <template v-slot:[`item.allActions`]="props">
                  <v-btn
                    class="pa-0"
                    v-if="props && props.item.adGroupStatus == 'REJECTED'"
                    style="color: #088815; text-decoration: underline"
                    variant="text"
                    @click="openRejectDialog(props.item)"
                    >Approve</v-btn
                  >
                  <v-btn
                    class="pa-0"
                    v-if="props && props.item.adGroupStatus == 'RUNNING'"
                    style="color: #088815; text-decoration: underline"
                    variant="text"
                    @click="openRunningActionDialog(props.item, 'PAUSE')"
                    >Pause</v-btn
                  >
                  <v-btn
                    class="pa-0"
                    v-if="props && props.item.adGroupStatus == 'PAUSE'"
                    style="color: #088815; text-decoration: underline"
                    variant="text"
                    @click="openRunningActionDialog(props.item, 'RESUME')"
                    >Resume</v-btn
                  >
                  <v-btn
                    class="pa-0"
                    v-if="
                      props &&
                      (props.item.adGroupStatus == 'RUNNING' ||
                        props.item.adGroupStatus == 'PAUSE')
                    "
                    style="color: #ea0234; text-decoration: underline"
                    variant="text"
                    @click="openRunningActionDialog(props.item, 'TERMINATE')"
                    >Terminate</v-btn
                  >
                </template>
                <template v-slot:[`item.adGroupStatus`]="props">
                  <div
                    style="
                      text-align: center;
                      border: 1px solid #b5b5b5;
                      font-weight: bold;
                      border-radius: 5px;
                    "
                    v-if="props"
                    :style="{
                      'background-color': getColor(props.item.adGroupStatus)
                        .bgColor,
                      color: getColor(props.item.adGroupStatus).txtColor,
                    }"
                    class="py-1 px-3"
                  >
                    {{ props.item.adGroupStatus }}
                  </div>
                </template>
              </v-data-table>
              <!-- Advanced Features Section -->
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                "
              >
                <div>
                  <v-btn
                    density="compact"
                    style="min-width: 0; padding: 0; margin: 5px"
                  >
                    <v-icon style="min-width: 0; padding: 0">mdi-tune</v-icon>
                  </v-btn>

                  <v-btn
                    density="compact"
                    style="min-width: 0; padding: 0; margin: 5px"
                    @click="reloadList"
                  >
                    <v-icon style="min-width: 0; padding: 0"
                      >mdi-refresh</v-icon
                    >
                  </v-btn>
                </div>

                <div>
                  <div class="pagination">
                    <v-btn
                      variant="text"
                      @click="firstPage"
                      :disabled="currentPage === 1"
                    >
                      <v-icon>mdi-page-first</v-icon>
                    </v-btn>
                    <v-btn
                      variant="text"
                      @click="prevPage"
                      :disabled="currentPage === 1"
                    >
                      <v-icon>mdi-chevron-left</v-icon>
                    </v-btn>
                    <span> {{ currentPage }} of {{ totalPages }}</span>
                    <v-btn
                      variant="text"
                      @click="nextPage"
                      :disabled="currentPage === totalPages"
                    >
                      <v-icon>mdi-chevron-right</v-icon>
                    </v-btn>
                    <v-btn
                      variant="text"
                      @click="lastPage"
                      :disabled="currentPage === totalPages"
                    >
                      <v-icon>mdi-page-last</v-icon>
                    </v-btn>
                  </div>
                </div>
              </div>
            </div>
          </v-col>
        </v-card>

        <!-- </v-row> -->
      </div>
    </v-row>

    <CampaignApprovalDialog
      :showCampaignApprovalDialog="showSelectedRowDialog"
      :selectedItem="selectedRow"
      :approvalStatus="approvalStatus"
      @close-dialog-set-target-group="closeSelectedRowDialog"
      @reload-campaign-list="reloadList"
    />
    <v-dialog
      v-model="showRunningActionDialog"
      max-width="500"
      style="font-weight: bold"
      persistent
    >
      <v-card class="pa-2" style="border-radius: 5px" v-if="selectedRow">
        <v-row
          style="display: flex; justify-content: flex-end"
          class="rowContainerWrapper"
        >
          <v-icon style="color: #0b2f74" @click="closeRunningActionDialog"
            >mdi-close-circle-outline</v-icon
          >
        </v-row>
        <div class="pa-4">
          <v-row
            class="rowContainerWrapper mb-2"
            style="
              display: flex;
              gap: 5%;
              font-weight: bold;
              justify-content: center;
            "
          >
            <div>Campaign Name: {{ selectedRow.campaignName }}</div>
            <div>Mask: {{ selectedRow.adGroupMask }}</div>
          </v-row>
          <v-row
            class="rowContainerWrapper mb-2"
            style="display: flex; justify-content: center"
          >
            <div>AG: {{ selectedRow.adGroupName }}</div>
          </v-row>
          <v-row
            style="display: flex; justify-content: space-between"
            class="rowContainerWrapper mb-2"
          >
            <div>Impressions: {{ selectedRow.totalMessageCount }}</div>
            <div>Sent: {{ selectedRow.sentMessageCount }}</div>
          </v-row>
          <v-row class="rowContainerWrapper mb-2">
            <div>
              Budget: {{ globals.CURRENCY }}
              {{
                (Math.round(selectedRow.targetBudget * 100) / 100).toFixed(2)
              }}
            </div>
          </v-row>
          <v-row
            class="rowContainerWrapper mb-2"
            style="display: flex; justify-content: center"
          >
            <div>Date: {{ selectedRow.adGroupStartDateReadable }}</div>
          </v-row>
          <v-row
            v-if="selectedRow.adGroupScheduleType != 'Quick Start'"
            class="rowContainerWrapper mb-2"
            style="display: flex; gap: 5%; justify-content: center"
          >
            <div>Start : {{ selectedRow.adGroupStartTimeReadable }}</div>
            <div>End : {{ selectedRow.adGroupEndTimeReadable }}</div>
          </v-row>
          <v-row
            class="rowContainerWrapper mb-2"
            style="display: flex; gap: 5%; justify-content: center"
          >
            <!-- {{ selectedRow }} -->
            <v-btn
              v-if="this.runningAction == 'TERMINATE'"
              class="pa-1"
              style="background-color: #0b2f74; color: white; font-weight: 600"
              @click="showTerminateConfirmationDialog"
              :disabled="showTerminateConfirmation"
            >
              Terminate
              <v-icon style="color: white">mdi-stop</v-icon>
            </v-btn>
            <v-btn
              v-if="this.runningAction == 'RESUME'"
              density="compact"
              min-width="40"
              min-height="40"
              class="pa-1"
              style="color: white; background-color: #0b2f74; font-weight: 600"
              @click="resumeAdGroup(selectedRow)"
            >
              Resume
            </v-btn>
            <v-btn
              v-if="this.runningAction == 'PAUSE'"
              density="compact"
              min-width="40"
              min-height="40"
              class="pa-1"
              style="color: white; background-color: #0b2f74; font-weight: 600"
              @click="pauseAdGroup(selectedRow)"
            >
              Pause
            </v-btn>
          </v-row>
        </div>
        <div v-if="showTerminateConfirmation" class="px-4">
          <v-row
            class="rowContainerWrapper mb-2"
            style="display: flex; justify-content: center"
          >
            <div style="text-align: center">
              This action will terminate the entire process and will not be able
              to resume. Are you sure you want to continue?
            </div>
          </v-row>
          <v-row
            class="rowContainerWrapper mb-2"
            style="display: flex; justify-content: center"
          >
            <v-btn
              min-width="100"
              class="pa-2"
              style="background-color: #ea0234; color: white; font-weight: 600"
              @click="closeTerminateConfirmationDialog('yes')"
            >
              Yes
            </v-btn>
          </v-row>
          <v-row
            class="rowContainerWrapper"
            style="display: flex; justify-content: center"
          >
            <v-btn
              min-width="100"
              class="pa-2"
              style="background-color: #088815; color: white; font-weight: 600"
              @click="closeTerminateConfirmationDialog('cancel')"
            >
              Cancel
            </v-btn>
          </v-row>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import Service from "../services/api.service";
import CommonFunctions from "@/commons/CommonFunctions";
import CampaignApprovalDialog from "../components/Campaign/CampaignApprovalDialog.vue";
import { mapGetters } from "vuex";
import globals from "@/globals";
export default {
  data() {
    return {
      globals,
      events: [
        // ...
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Advanced algebra",
          with: "Chandler Bing",
          time: { start: "2024-08-12 12:05", end: "2024-08-16 13:35" },
          color: "yellow",
          isEditable: true,
          id: "753944708f0f",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores assumenda corporis doloremque et expedita molestias necessitatibus quam quas temporibus veritatis. Deserunt excepturi illum nobis perferendis praesentium repudiandae saepe sapiente voluptatem!",
        },
        {
          title: "Ralph on holiday",
          with: "Rachel Greene",
          time: { start: "2022-05-10", end: "2022-05-22" },
          color: "green",
          isEditable: true,
          id: "5602b6f589fc",
        },
        // ...
      ],
      config: {
        week: {
          // Takes the value 'sunday' or 'monday'
          // However, if startsOn is set to 'sunday' and nDays to 5, the week displayed will be Monday - Friday
          startsOn: "monday",
          // Takes the values 5 or 7.
          nDays: 7,
          // Scroll to a certain hour on mounting a week. Takes any value from 0 to 23.
          // This option is not compatible with the 'dayBoundaries'-option, and will simply be ignored if custom day boundaries are set.
          scrollToHour: 23,
        },
        month: {
          // Hide leading and trailing dates in the month view (defaults to true when not set)
          showTrailingAndLeadingDates: false,
        },
        // Takes any valid locale that the browser understands. However, not all locales have been thorougly tested in Qalendar
        // If no locale is set, the preferred browser locale will be used
        // locale: "de-DE",
        style: {
          // When adding a custom font, please also set the fallback(s) yourself
          fontFamily: "Nunito, sans-serif",
        },
        // if not set, the mode defaults to 'week'. The three available options are 'month', 'week' and 'day'
        // Please note, that only day and month modes are available for the calendar in mobile-sized wrappers (~700px wide or less, depending on your root font-size)
        defaultMode: "month",
        // The silent flag can be added, to disable the development warnings. This will also bring a slight performance boost
        isSilent: true,
        showCurrentTime: true, // Display a line indicating the current time
      },
      tabs: [
        {
          id: 1,
          name: "Tabular View",
        },
        {
          id: 2,
          name: "Calendar View",
        },
      ],
      campaignTabs: [
        {
          id: 1,
          name: "Pending Approval",
          value: "APPROVAL PENDING",
        },
        {
          id: 2,
          name: "Running",
          value: "RUNNING",
        },
        {
          id: 3,
          name: "All Campaigns",
          value: null,
        },
        {
          id: 4,
          name: "Approved",
          value: "APPROVED",
        },
      ],
      types: ["SMS", "Rewards", "MMS"],
      statuses: ["DRAFT", "RUNNING", "APPROVED"],
      campaignTabValue: 1,
      selectedList: "RUNNING",
      date1: null,
      date2: null,
      currentPage: 1,
      itemsPerPage: 25,
      campaignHeaders: [
        {
          title: "Start Date",
          key: "adGroupStartDateReadable",
          minWidth: "200px",
        },
        { title: "Advertiser", key: "campaignAdvertiser" },
        { title: "Campaign Name", key: "campaignName", minWidth: "200px" },
        { title: "Quick Campaign", key: "isQuick", minWidth: "200px" },
        { title: "Mask", key: "adGroupMask", minWidth: "200px" },
        // { title: "Ad Group", key: "adGroupName", minWidth: "200px" },
        { title: "Type", key: "campaignType" },
        { title: "Channel", key: "adGroupChannel" },
        { title: "Status", key: "adGroupStatus", minWidth: "200px" },
        { title: "Impressions", key: "totalMessageCount" },
        { title: "Reach", key: "sentMessageCount" },
        { title: "Spent", key: "spentValue" },
        {
          title: "Est.Impressions",
          key: "adGroupTargetImpressions",
        },
        {
          title: "Est.Budget",
          key: "targetBudget",
        },

        { title: "End Date", key: "adGroupEndDateReadable", minWidth: "200px" },
        { title: "Resp.End Date", key: "respEndDate", minWidth: "200px" },
        { title: "ID", key: "adGroupID", minWidth: "200px" },
      ],
      items: [],
      searchStr: "",
      filteredType: null,
      filteredStatus: "APPROVAL PENDING",
      showSelectedRowDialog: false,
      showRunningActionDialog: false,
      selectedRow: null,
      showTerminateConfirmation: false,
      totalCount: 0,
      loading: false,
      userList: [],
      selectedUser: null,
      approvalStatus: "APPROVAL PENDING",
      runningAction: "",
    };
  },
  components: {
    CampaignApprovalDialog,
  },
  created() {
    this.getUserCount();
    this.getCampaignViewListCount();
    this.getCampaignViewList(this.currentPage, this.itemsPerPage);
  },
  // mounted() {
  //   window.addEventListener("scroll", this.handleScroll, { passive: true });
  // },
  // beforeMount() {
  //   window.removeEventListener("scroll", this.handleScroll);
  // },
  computed: {
    ...mapGetters(["getUser"]),
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
  },
  methods: {
    getColor(status) {
      var returnObj = {
        bgColor: "white",
        txtColor: "black",
      };
      switch (status) {
        case "DRAFT":
          returnObj = {
            bgColor: "#E4EEFF",
            txtColor: "#0B2F74",
          };
          break;
        case "APPROVAL PENDING":
          returnObj = {
            bgColor: "#3753A5",
            txtColor: "white",
          };
          break;
        case "TERMINATED":
          returnObj = {
            bgColor: "#DAD3FF",
            txtColor: "#0B2F74",
          };
          break;
        case "RUNNING":
          returnObj = {
            bgColor: "#95A2F1",
            txtColor: "white",
          };
          break;
        case "PAUSE":
          returnObj = {
            bgColor: "#AABFFF",
            txtColor: "#0B2F74",
          };
          break;
        case "REJECTED":
          returnObj = {
            bgColor: "#d53737",
            txtColor: "white",
          };
          break;
        case "APPROVED":
          returnObj = {
            bgColor: "#1F418C",
            txtColor: "white",
          };
          break;
        case "COMPLETED":
          returnObj = {
            bgColor: "#0B2F74",
            txtColor: "white",
          };
          break;

        default:
          returnObj = {
            bgColor: "white",
            txtColor: "black",
          };
          break;
      }
      return returnObj;
    },
    changeFilterStatus(val) {
      this.filteredStatus = this.campaignTabs[val - 1].value;
      this.setCampaignHeaders(this.filteredStatus);
      this.currentPage = 1;
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    setCampaignHeaders(val) {
      if (val == "APPROVAL PENDING") {
        this.campaignHeaders = [
          {
            title: "Start Date",
            key: "adGroupStartDateReadable",
            minWidth: "200px",
          },
          { title: "Advertiser", key: "campaignAdvertiser" },
          { title: "Campaign Name", key: "campaignName", minWidth: "200px" },
          { title: "Quick Campaign", key: "isQuick", minWidth: "200px" },
          { title: "Mask", key: "adGroupMask", minWidth: "200px" },
          // { title: "Ad Group", key: "adGroupName", minWidth: "200px" },
          { title: "Type", key: "campaignType" },
          { title: "Channel", key: "adGroupChannel" },
          { title: "Status", key: "adGroupStatus", minWidth: "200px" },
          { title: "Impressions", key: "totalMessageCount" },
          { title: "Reach", key: "sentMessageCount" },
          { title: "Spent", key: "spentValue" },
          {
            title: "Est.Impressions",
            key: "adGroupTargetImpressions",
          },
          {
            title: "Est.Budget",
            key: "targetBudget",
          },

          {
            title: "End Date",
            key: "adGroupEndDateReadable",
            minWidth: "200px",
          },
          { title: "Resp.End Date", key: "respEndDate", minWidth: "200px" },
          { title: "ID", key: "adGroupID", minWidth: "200px" },
        ];
      } else if (val == "RUNNING") {
        this.campaignHeaders = [
          {
            title: "Start Date",
            key: "adGroupStartDateReadable",
            minWidth: "200px",
          },
          { title: "Advertiser", key: "campaignAdvertiser" },
          { title: "Campaign Name", key: "campaignName", minWidth: "200px" },
          { title: "Quick Campaign", key: "isQuick", minWidth: "200px" },
          { title: "Mask", key: "adGroupMask", minWidth: "200px" },
          // { title: "Ad Group", key: "adGroupName", minWidth: "200px" },
          { title: "Type", key: "campaignType" },
          { title: "Channel", key: "adGroupChannel" },
          { title: "Status", key: "adGroupStatus", minWidth: "200px" },
          { title: "Actions", key: "runningActions", minWidth: "200px" },
          { title: "Impressions", key: "totalMessageCount" },
          { title: "Reach", key: "sentMessageCount" },
          { title: "Spent", key: "spentValue" },
          {
            title: "Est.Impressions",
            key: "adGroupTargetImpressions",
          },
          {
            title: "Est.Budget",
            key: "targetBudget",
          },

          {
            title: "End Date",
            key: "adGroupEndDateReadable",
            minWidth: "200px",
          },
          { title: "Resp.End Date", key: "respEndDate", minWidth: "200px" },
          { title: "ID", key: "adGroupID", minWidth: "200px" },
        ];
      } else if (val == "APPROVED") {
        this.campaignHeaders = [
          {
            title: "Start Date",
            key: "adGroupStartDateReadable",
            minWidth: "200px",
          },
          { title: "Advertiser", key: "campaignAdvertiser" },
          { title: "Campaign Name", key: "campaignName", minWidth: "200px" },
          { title: "Quick Campaign", key: "isQuick", minWidth: "200px" },
          { title: "Mask", key: "adGroupMask", minWidth: "200px" },
          // { title: "Ad Group", key: "adGroupName", minWidth: "200px" },
          { title: "Type", key: "campaignType" },
          { title: "Channel", key: "adGroupChannel" },
          { title: "Status", key: "adGroupStatus", minWidth: "200px" },
          { title: "Actions", key: "approvedActions", minWidth: "200px" },
          { title: "Impressions", key: "totalMessageCount" },
          { title: "Reach", key: "sentMessageCount" },
          { title: "Spent", key: "spentValue" },
          {
            title: "Est.Impressions",
            key: "adGroupTargetImpressions",
          },
          {
            title: "Est.Budget",
            key: "targetBudget",
          },

          {
            title: "End Date",
            key: "adGroupEndDateReadable",
            minWidth: "200px",
          },
          { title: "Resp.End Date", key: "respEndDate", minWidth: "200px" },
          { title: "ID", key: "adGroupID", minWidth: "200px" },
        ];
      } else {
        this.campaignHeaders = [
          {
            title: "Start Date",
            key: "adGroupStartDateReadable",
            minWidth: "200px",
          },
          { title: "Advertiser", key: "campaignAdvertiser" },
          { title: "Campaign Name", key: "campaignName", minWidth: "200px" },
          { title: "Quick Campaign", key: "isQuick", minWidth: "200px" },
          { title: "Mask", key: "adGroupMask", minWidth: "200px" },
          // { title: "Ad Group", key: "adGroupName", minWidth: "200px" },
          { title: "Type", key: "campaignType" },
          { title: "Channel", key: "adGroupChannel" },
          { title: "Status", key: "adGroupStatus", minWidth: "200px" },
          { title: "Actions", key: "allActions", minWidth: "200px" },
          { title: "Impressions", key: "totalMessageCount" },
          { title: "Reach", key: "sentMessageCount" },
          { title: "Spent", key: "spentValue" },
          {
            title: "Est.Impressions",
            key: "adGroupTargetImpressions",
          },
          {
            title: "Est.Budget",
            key: "targetBudget",
          },

          {
            title: "End Date",
            key: "adGroupEndDateReadable",
            minWidth: "200px",
          },
          { title: "Resp.End Date", key: "respEndDate", minWidth: "200px" },
          { title: "ID", key: "adGroupID", minWidth: "200px" },
        ];
      }
    },
    searchEnterClicked() {
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    dateInputChanged(type, date) {
      console.log(type, new Date(date).getTime() / 1000);
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    resetFilter() {
      this.searchStr = "";
      this.currentPage = 1;
      this.filteredType = null;
      // this.filteredStatus = null;
      this.date1 = null;
      this.date2 = null;
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    filterStatusValueChanged() {
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    filterTypeChanged() {
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    getCampaignViewList(page, itemsPerPage) {
      this.loading = true;
      var options = {
        data: {
          page: page,
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "ad_group_status",
              value: "NEW",
              operator: "NOT_EQUAL",
            },
          ],
          orderFields: ["ad_group_created_at desc"],
        },
      };
      if (this.filteredStatus != null) {
        options.data.filterData.push({
          property: "ad_group_status",
          value: this.filteredStatus,
          operator: "EQUAL",
          groupingOperator: "AND",
        });
      }
      if (this.filteredType != null) {
        options.data.filterData.push({
          property: "campaign_type",
          value: this.filteredType,
          operator: "EQUAL",
          groupingOperator: "AND",
        });
      }

      const toDate = new Date(this.date1);
      toDate.setHours(23, 59, 59, 999);

      const fromDate = new Date(this.date2);
      fromDate.setHours(0, 0, 0, 0);

      if (this.date1 != null) {
        options.data.filterData.push({
          property: "ad_group_created_at",
          value: toDate.getTime() / 1000,
          operator: "GREATER_THAN",
          groupingOperator: "AND",
        });
      }

      if (this.date2 != null) {
        options.data.filterData.push({
          property: "ad_group_created_at",
          value: fromDate.getTime() / 1000,
          operator: "LESS_THAN",
          groupingOperator: "AND",
        });
      }

      if (this.selectedUser != null) {
        options.data.filterData.push({
          property: "user_id",
          value: this.selectedUser.id,
          operator: "EQUAL",
          groupingOperator: "AND",
        });
      }

      options.data.filterData.push(
        {
          property: "ad_group_id",
          value: this.searchStr,
          operator: "LIKE",
          groupingOperator: "AND",
          group: "search",
        },
        {
          property: "campaign_advertiser",
          value: this.searchStr,
          operator: "LIKE",
          groupingOperator: "OR",
          group: "search",
        },
        {
          property: "campaign_name",
          value: this.searchStr,
          operator: "LIKE",
          groupingOperator: "OR",
          group: "search",
        }
      );

      Service.getCampaignViewList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.adGroupStartDateReadable =
                element.adGroupScheduleType == "Quick Start"
                  ? element.adGroupApprovedAt == 0
                    ? CommonFunctions.getReadableDateTime(
                        element.campaignStartAt
                      )
                    : CommonFunctions.getReadableDateTime(
                        element.adGroupApprovedAt
                      )
                  : CommonFunctions.getReadableDateTime(
                      element.adGroupStartDate
                    );
              element.adGroupEndTimeReadable =
                element.adGroupEndTime == 0
                  ? "---"
                  : this.getOnlyTime(element.adGroupEndTime);
              element.adGroupEndDateReadable =
                CommonFunctions.getReadableDateTime(element.campaignEndedAt);
              element.adGroupStartTimeReadable =
                element.adGroupStartTime == 0
                  ? "---"
                  : this.getOnlyTime(element.adGroupStartTime);
              element.isQuick = element.quick ? "YES" : "NO";
             // this.getAdCampaignData(element.adGroupID);
            });

            this.items = response.data;
          } else {
            this.items = [];
          }

          this.loading = false;
        },
        (error) => {
          this.loading = false;
          this.Alert.error(error.response.data.fault.description, true);
        }
      );
    },

    getAdCampaignData(id) {
      const options = {
        id: id,
      };

      Service.getCampaignViewListItemData(
        options,
        (response) => {
          if (this.items.find((item) => item.adGroupID == id)) {
            this.items.find((item) => item.adGroupID == id).totalMessageCount =
              response.data.totalMessageCount;
            this.items.find((item) => item.adGroupID == id).sentMessageCount =
              response.data.sentMessageCount;
            this.items.find((item) => item.adGroupID == id).spentValue =
              response.data.spentValue;
          }
        },
        (error) => {
          console.log("error", error);
        }
      );
    },

    getOnlyTime(seconds) {
      var date = new Date(0);
      date.setSeconds(seconds); // specify value for SECONDS here
      var timeString = date.toISOString().substring(11, 19);
      return timeString;
    },
    getCampaignViewListCount() {
      var options = {
        data: {
          filterData: [
            {
              property: "ad_group_status",
              value: "NEW",
              operator: "NOT_EQUAL",
            },
          ],
        },
      };

      if (this.filteredStatus != null) {
        options.data.filterData.push({
          property: "ad_group_status",
          value: this.filteredStatus,
          operator: "EQUAL",
          groupingOperator: "AND",
        });
      }
      if (this.filteredType != null) {
        options.data.filterData.push({
          property: "campaign_type",
          value: this.filteredType,
          operator: "EQUAL",
          groupingOperator: "AND",
        });
      }

      if (this.date1 != null) {
        options.data.filterData.push({
          property: "ad_group_created_at",
          value: new Date(this.date1).getTime() / 1000,
          operator: "GREATER_THAN",
          groupingOperator: "AND",
        });
      }

      if (this.date2 != null) {
        options.data.filterData.push({
          property: "ad_group_created_at",
          value: new Date(this.date2).getTime() / 1000,
          operator: "LESS_THAN",
          groupingOperator: "AND",
        });
      }

      if (this.selectedUser != null) {
        options.data.filterData.push({
          property: "user_id",
          value: this.selectedUser.id,
          operator: "EQUAL",
          groupingOperator: "AND",
        });
      }

      options.data.filterData.push(
        {
          property: "ad_group_id",
          value: this.searchStr,
          operator: "LIKE",
          groupingOperator: "AND",
          group: "search",
        },
        {
          property: "campaign_advertiser",
          value: this.searchStr,
          operator: "LIKE",
          groupingOperator: "OR",
          group: "search",
        },
        {
          property: "campaign_name",
          value: this.searchStr,
          operator: "LIKE",
          groupingOperator: "OR",
          group: "search",
        }
      );

      Service.getCampaignViewListCount(
        options,
        (response) => {
          this.totalCount = response.data.count;
        },
        (error) => {
          this.Alert.error(error.response.data.fault.description, true);
        }
      );
    },
    gotoCampaignDetails() {
      const options = {
        data: {
          type: "SMS",
        },
      };

      Service.createCampaign(
        options,
        (res) => {
          this.$router.push(`/campaign_details/${res.data.id}`);
        },
        (err) => {
          console.log(err);
        }
      );
    },
    handleScroll() {
      console.log("scrolling");
    },
    selectList(val) {
      this.selectedList = val;
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.getCampaignViewListCount();
        this.getCampaignViewList(this.currentPage, this.itemsPerPage);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.getCampaignViewListCount();
        this.getCampaignViewList(this.currentPage, this.itemsPerPage);
      }
    },
    firstPage() {
      this.currentPage = 1;
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    openSelectedRowDialog(click, row) {
      click;
      if (row.item.adGroupStatus == "APPROVAL PENDING") {
        this.selectedRow = row.item;
        this.approvalStatus = row.item.adGroupStatus;
        console.log("selectedRow", this.selectedRow, this.approvalStatus);
        this.showSelectedRowDialog = true;
      }
    },
    openRejectDialog(item) {
      this.selectedRow = item;
      this.approvalStatus = item.adGroupStatus;
      console.log("selectedRow", this.selectedRow, this.approvalStatus);
      this.showSelectedRowDialog = true;
    },
    openRunningActionDialog(item, runningAction) {
      this.selectedRow = item;
      this.runningAction = runningAction;
      this.showRunningActionDialog = true;
    },
    closeSelectedRowDialog() {
      this.showSelectedRowDialog = false;
    },
    closeRunningActionDialog() {
      this.showRunningActionDialog = false;
    },
    getUserList(limit) {
      const options = {
        data: {
          page: 1,
          limit: limit,
          filterData: [
            {
              property: "id",
              value: this.getUser.id,
              operator: "NOT_EQUAL",
            },
          ],
        },
      };

      Service.getUserList(
        options,
        (res) => {
          console.log(res.data);
          this.userList = res.data;
        },
        (err) => {
          console.log(err);
        }
      );
    },
    getUserCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "id",
              value: this.getUser.id,
              operator: "NOT_EQUAL",
            },
          ],
        },
      };

      Service.getUserCount(
        options,
        (res) => {
          console.log(res.data);
          if (res.data.count > 0) {
            this.getUserList(res.data.count);
          } else {
            this.userList = [];
          }
        },
        (err) => {
          console.log(err);
        }
      );
    },
    selectUser() {
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    reloadList() {
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    clearSelectedUser() {
      this.selectedUser = null;
      this.getCampaignViewListCount();
      this.getCampaignViewList(this.currentPage, this.itemsPerPage);
    },
    showTerminateConfirmationDialog() {
      this.showTerminateConfirmation = true;
    },
    closeTerminateConfirmationDialog(type) {
      if (type == "cancel") {
        this.showTerminateConfirmation = false;
      } else if (type == "yes") {
        this.showTerminateConfirmation = false;
        this.terminateAdgroup(this.selectedRow);
      }
    },
    terminateAdgroup(item) {
      const options = {
        id: item.campaignId,
        adGroupId: item.adGroupID,
        data: {},
      };

      Service.terminateAdgroup(
        options,
        (res) => {
          if (res) {
            this.Alert.success("Ad Group terminated successfully!", false);
            this.closeRunningActionDialog();
            this.reloadList();
          }
        },
        (err) => {
          console.log(err);
        }
      );
    },
    resumeAdGroup(item) {
      const options = {
        id: item.campaignId,
        adGroupId: item.adGroupID,
        data: {},
      };

      Service.resumeAdgroup(
        options,
        (res) => {
          if (res) {
            this.Alert.success("Ad Group resume successfully!", false);
            this.closeRunningActionDialog();
            this.reloadList();
          }
        },
        (err) => {
          console.log(err);
        }
      );
    },
    pauseAdGroup(item) {
      const options = {
        id: item.campaignId,
        adGroupId: item.adGroupID,
        data: {},
      };

      Service.pauseAdgroup(
        options,
        (res) => {
          if (res) {
            this.Alert.success("Ad Group pause successfully!", false);
            this.closeRunningActionDialog();
            this.reloadList();
          }
        },
        (err) => {
          console.log(err);
        }
      );
    },
  },
};
</script>

<style scoped>
@import "../../node_modules/qalendar/dist/style.css";

.selectedTab {
  background-color: #0b2f74 !important;
  color: white;
}

.selectedCampaignTab {
  background-color: white !important;
  border: 1px solid #cbcbcb;
}

.pagination {
  display: flex;
  align-items: center;
}
</style>

<style>
.custom-table th {
  background-color: rgb(228, 238, 255) !important;
  font-weight: bold !important;
  font-size: 15px !important;
}
</style>
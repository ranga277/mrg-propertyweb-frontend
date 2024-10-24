<template>
  <v-dialog v-model="dialog" max-width="1400px">
    <v-card>
      <v-row style="padding: 20px">
        <v-btn icon variant="outlined" @click="closePopup">
          <v-icon color="#0b2f74">mdi-close</v-icon>
        </v-btn>
        <v-card-title
          >Set Target Group - (Ad Group -
          {{ campaignAdGroupObject.name }})</v-card-title
        >

        <v-row style="justify-content: flex-end" class="align-center">
          <div class="d-flex align-center">
            <div>Campaign Target</div>
            <v-btn color="yellow" class="mx-4"> {{ campaignTarget }} </v-btn>
            <div>Remaining Count</div>
            <v-btn color="yellow" class="mx-4">{{ currentCount }}</v-btn>
          </div>
        </v-row>
      </v-row>

      <v-card-text>
        <v-row>
          <v-col cols="6">
            <div style="font-weight: bold">Total Impressions</div>
          </v-col>
          <v-col cols="6">
            <v-text-field
              v-model="totalImpressions"
              readonly
              density="compact"
              variant="outlined"
            />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="6">
            <div style="font-weight: bold">Current Total Number Count</div>
          </v-col>
          <v-col cols="6">
            <v-text-field
              v-model="currentTotalNumberCount"
              readonly
              density="compact"
              variant="outlined"
            />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="6">
            <div style="font-weight: bold">Target</div>
          </v-col>
          <v-col cols="6">
            <v-row>
              <v-btn
                :class="{
                  'active-button': activeButton === 'My Numbers',
                  'not-active-button': activeButton != 'My Numbers',
                }"
                @click="setActiveButton('My Numbers')"
              >
                My Numbers
              </v-btn>
              <v-btn
                :class="{
                  'active-button': activeButton === 'Dialog Numbers',
                  'not-active-button': activeButton != 'Dialog Numbers',
                }"
                @click="setActiveButton('Dialog Numbers')"
              >
                Dialog Numbers
              </v-btn>
              <v-btn
                :class="{
                  'active-button': activeButton === 'Realtime Locator',
                  'not-active-button': activeButton != 'Realtime Locator',
                }"
                @click="setActiveButton('Realtime Locator')"
              >
                Realtime Locator
              </v-btn>
            </v-row>
          </v-col>
        </v-row>

        <v-row>
          <v-col v-bind:cols="numberContainerCols">
            <v-container v-bind:class="!templatesShow && 'dark-card'">
              <v-row>
                <v-container>
                  <v-radio-group v-model="selectedOption" inline>
                    <v-radio
                      label="Numbers Only"
                      value="Numbers Only"
                      color="#0B2F74"
                      @click="setSelectedOption('Numbers Only')"
                    ></v-radio>
                    <v-radio
                      label="Numbers With Messages"
                      value="Numbers With Messages"
                      color="#0B2F74"
                      @click="setSelectedOption('Numbers With Messages')"
                    ></v-radio>
                    <v-radio
                      label="Templates"
                      value="templates"
                      color="#0B2F74"
                      @click="setSelectedOption('My Templates')"
                    ></v-radio>
                  </v-radio-group>
                </v-container>
              </v-row>
              <v-container v-if="!templatesShow" fluid style="margin-bottom: 20px">
                <v-row class="justify-center align-center no-gutters">
                  <div class="icon-wrapper d-flex align-center">
                    <v-icon color="#0b2f74">mdi-filter</v-icon>
                    <span>Filter By</span>
                    <v-text-field
                      v-model="filter.name"
                      label="Name"
                      hide-details
                      density="compact"
                      variant="outlined"
                      class="filter-text-field"
                    ></v-text-field>
                    <v-text-field
                      v-model="filter.description"
                      label="Description"
                      hide-details
                      density="compact"
                      variant="outlined"
                      class="filter-text-field"
                    ></v-text-field>
                    <v-btn icon variant="text" @click="resetFilter">
                      <v-icon style="color: red">mdi-refresh</v-icon>
                    </v-btn>
                    <span style="color: red">Reset Filter</span>
                  </div>
                </v-row>
              </v-container>

              <!-- Data Table Section -->
              <v-data-table
                v-if="!dataTableShow && !templatesShow"
                v-model:headers="headers"
                @click:row="selectRow"
                v-model:items="items"
                v-model="selectedItems"
                item-key="id"
                :items-per-page="itemsPerPage"
                show-select
                class="elevation-1"
                hide-default-footer
              >
                <!-- <template
                  v-slot:[`item.data-table-select`]="{ props }"
                >

                  <div
                  v-if="props"
                  >
                    <div class="multiselect">
                      <v-checkbox
                        :ripple="false"
                        :value="props.item"
                        @input="enterSelect($event)"
                      ></v-checkbox>
                    </div>
                  </div>
                </template> -->

                <template v-slot:[`item.createdAt`]="props">
                  <span> {{ Date(props.item.createdAt) }} </span>
                </template>
                <template v-slot:[`item.lastUpdatedAt`]="props">
                  <span> {{ Date(props.item.lastUpdatedAt) }} </span>
                </template>
              </v-data-table>

              <v-data-table
                v-if="dataTableShow && !templatesShow"
                v-model:headers="headers"
                @click:row="selectRow"
                selected
                show-select
                v-model="selectedItems"
                v-model:items="items"
                item-key="id"
                :items-per-page="itemsPerPage"
                class="elevation-1"
                hide-default-footer
              >
              </v-data-table>

              <!-- Advanced Features Section -->
              <div v-if="!templatesShow">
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
                <v-btn variant="text">Advanced Features</v-btn>
              </div>

              <!-- templates radio button selection view -->
              <v-row
                class="rowContainerWrapper content-section pa-0"
                v-if="templatesShow"
              >
                <v-row class="rowContainerWrapper" cols="12">
                  <v-col cols="8" class="colContainerWrapper">
                    <div style="font-size: 20px; font-weight: 700" class="pa-4">
                      Template list
                    </div>

                    <v-row class="rowContainerWrapper">
                      <div
                        style="
                          flex: 1 0 auto;
                          overflow-y: auto;
                          color: #001d5a;
                          margin: 5px;
                        "
                      >
                        <v-data-table
                          style="
                            flex: 1 0 auto;
                            height: max-content;
                            overflow-y: auto;
                          "
                          :headers="previewTemplateListHeaders"
                          :items="templates"
                          :fixed-header="true"
                          item-value="id"
                          :items-per-page="templatesPerPage"
                          show-select
                          class="elevation-1"
                          density="compact"
                          hide-default-footer
                        >
                          <template v-slot:[`item.action`]="props">
                            <v-row class="rowContainerWrapper">
                              <div
                                v-if="props"
                                style="
                                  color: green;
                                  margin: 2px;
                                  text-decoration: underline;
                                "
                              >
                                Edit
                              </div>
                              <div
                                v-if="props"
                                style="
                                  color: red;
                                  margin: 2px;
                                  text-decoration: underline;
                                "
                              >
                                Delete
                              </div>
                            </v-row>
                          </template>
                        </v-data-table>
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
                              <v-icon style="min-width: 0; padding: 0"
                                >mdi-tune</v-icon
                              >
                            </v-btn>

                            <v-btn
                              density="compact"
                              style="min-width: 0; padding: 0; margin: 5px"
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
                                @click="templateListFirstPage"
                                :disabled="templatesCurrentPage === 1"
                              >
                                <v-icon>mdi-page-first</v-icon>
                              </v-btn>
                              <v-btn
                                variant="text"
                                @click="templateListPrevPage"
                                :disabled="templatesCurrentPage === 1"
                              >
                                <v-icon>mdi-chevron-left</v-icon>
                              </v-btn>
                              <span>
                                {{ templatesCurrentPage }} of
                                {{ totalTemplatesPages }}</span
                              >
                              <v-btn
                                variant="text"
                                @click="templateListNextPage"
                                :disabled="
                                  templatesCurrentPage === totalTemplatesPages
                                "
                              >
                                <v-icon>mdi-chevron-right</v-icon>
                              </v-btn>
                              <v-btn
                                variant="text"
                                @click="templateListLastPage"
                                :disabled="
                                  templatesCurrentPage === totalTemplatesPages
                                "
                              >
                                <v-icon>mdi-page-last</v-icon>
                              </v-btn>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-row>

                    <!-- CSV File List View -->
                    <v-row
                      style="justify-content: space-between;"
                      class="p-4"
                    >
                      <v-col>
                        <div style="font-size: 20px; font-weight: 700">
                          Set target CSV files
                        </div>
                        <div style="font-size: 14px; font-weight: 700">
                          Available CSV file list
                        </div>
                      </v-col>
                      <div
                        style="
                          width: 400px;
                          background-color: #aabfff;
                          border-radius: 10px;
                          padding: 10px;
                        "
                      >
                        <v-col class="justify-flex-end">
                          <div>
                            <v-row
                              class="d-flex justify-space-between align-center"
                            >
                              <div>Selected CSV count:</div>
                              <div
                                v-bind:text="CSVCount"
                                style="
                                  width: 100px;
                                  justify-content: center;
                                  margin: 5px;
                                  padding: 5px;
                                  background-color: #ffe974;
                                  border-radius: 10px;
                                  text-align: center;
                                "
                              >
                                {{ CSVCount }}
                              </div>
                            </v-row>
                            <v-row
                              class="d-flex justify-space-between align-center"
                            >
                              <div>Total data count:</div>
                              <div
                                v-bind:text="CSVCount"
                                style="
                                  width: 100px;
                                  justify-content: center;
                                  margin: 5px;
                                  padding: 5px;
                                  background-color: #ffe974;
                                  border-radius: 10px;
                                  text-align: center;
                                "
                              >
                                {{ dataCount }}
                              </div>
                            </v-row>
                          </div>
                        </v-col>
                      </div>
                    </v-row>

                    <v-row>
                      <div
                        style="
                          flex: 1 0 auto;
                          overflow-y: auto;
                          color: #001d5a;
                          margin: 5px;
                        "
                      >
                        <v-data-table
                          v-model:page="CSVFilesCurrentPage"
                          :headers="previewCSVFilesHeaders"
                          :items="CSVFiles"
                          :fixed-header="true"
                          item-value="id"
                          :items-per-page="CSVFilesPerPage"
                          show-select
                          class="elevation-1"
                          density="compact"
                          hide-default-footer
                        >
                          <template v-slot:[`item.action`]="props">
                            <v-row>
                              <div
                                v-if="props"
                                style="
                                  color: red;
                                  margin: 2px;
                                  text-decoration: underline;
                                "
                              >
                                Delete
                              </div>
                            </v-row>
                          </template>
                        </v-data-table>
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
                              <v-icon style="min-width: 0; padding: 0"
                                >mdi-tune</v-icon
                              >
                            </v-btn>

                            <v-btn
                              density="compact"
                              style="min-width: 0; padding: 0; margin: 5px"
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
                                @click="CSVFilesFirstPage"
                                :disabled="CSVFilesCurrentPage === 1"
                              >
                                <v-icon>mdi-page-first</v-icon>
                              </v-btn>
                              <v-btn
                                variant="text"
                                @click="CSVFilesPrevPage"
                                :disabled="CSVFilesCurrentPage === 1"
                              >
                                <v-icon>mdi-chevron-left</v-icon>
                              </v-btn>
                              <span>
                                {{ CSVFilesCurrentPage }} of
                                {{ totalCSVFilesPages }}</span
                              >
                              <v-btn
                                variant="text"
                                @click="CSVFilesNextPage"
                                :disabled="
                                  CSVFilesCurrentPage === totalCSVFilesPages
                                "
                              >
                                <v-icon>mdi-chevron-right</v-icon>
                              </v-btn>
                              <v-btn
                                variant="text"
                                @click="CSVFilesLastPage"
                                :disabled="
                                  CSVFilesCurrentPage === totalCSVFilesPages
                                "
                              >
                                <v-icon>mdi-page-last</v-icon>
                              </v-btn>
                            </div>
                          </div>
                        </div>
                      </div>
                    </v-row>
                  </v-col>
                  <v-col cols="4" class="colContainerWrapper px-3" style="">
                    <v-card
                      rounded="lg"
                      variant="outlined"
                      color="#cbcbcb"
                      style="
                        background-color: white;
                        display: flex;
                        flex-direction: column;
                        flex: 1 0 auto;
                      "
                    >
                      <div
                        style="
                          flex: 1 0 auto;
                          display: flex;
                          flex-direction: column;
                          justify-content: top;
                          overflow-y: auto;
                          color: black;
                        "
                        class="pa-3"
                      >
                        <v-card
                          style="
                            border: 1px solid #aabfff;
                            border-radius: 10px;
                            padding: 10px;
                            margin: 5px;
                          "
                        >
                          <div style="font-size: 20px; font-weight: 700">
                            Template Details
                          </div>
                          <v-row class="align-center">
                            <v-col cols="6">
                              <div>Column count:</div>
                            </v-col>
                            <v-col cols="6">
                              <div
                                v-bind:text="CSVCount"
                                style="
                                  width: 80px;
                                  justify-content: center;
                                  margin: 5px;
                                  padding: 5px;
                                  background-color: #ffe974;
                                  border-radius: 10px;
                                  text-align: center;
                                "
                              >
                                {{ colCount }}
                              </div>
                            </v-col>
                          </v-row>
                          <div style="font-size: 20px; font-weight: 700">
                            Message Template
                          </div>
                          <v-card
                            elevation="0"
                            style="padding: 10px; border: 1px solid #dedede"
                          >
                            {{ messageTemplate }}</v-card
                          >
                        </v-card>
                        <v-card
                          style="
                            border: 1px solid #aabfff;
                            border-radius: 10px;
                            padding: 10px;
                            margin: 5px;
                          "
                        >
                          <div
                            style="font-size: 20px; font-weight: 700"
                            class="mb-4"
                          >
                            Preview
                          </div>
                          <v-select
                            label="<Show names of the selected CSVs>"
                            density="compact"
                            variant="outlined"
                            class="m-4"
                            :items="selectedSCVList"
                          ></v-select>

                          <v-card
                            elevation="0"
                            style="padding: 10px; border: 1px solid #dedede"
                          >
                            <v-row
                              style="justify-content: space-between"
                              class="pa-4"
                            >
                              <div style="font-size: 14px; font-weight: 700">
                                Message Preview
                              </div>
                              <div>
                                <v-btn
                                  density="compact"
                                  style="min-width: 0; padding: 0; margin: 5px"
                                >
                                  <v-icon style="min-width: 0; padding: 0"
                                    >mdi-chevron-left</v-icon
                                  >
                                </v-btn>

                                <v-btn
                                  density="compact"
                                  style="min-width: 0; padding: 0; margin: 5px"
                                >
                                  <v-icon style="min-width: 0; padding: 0"
                                    >mdi-chevron-right</v-icon
                                  >
                                </v-btn>
                              </div>
                            </v-row>
                            {{ previewMessage }}</v-card
                          >
                        </v-card>
                      </div>
                    </v-card>
                  </v-col>
                </v-row>
              </v-row>
            </v-container>
          </v-col>

          <v-col>
            <v-container v-if="dataTableShow">
              <div>
                {{ `Sample - ${selectedRow.name ? selectedRow.name : ""}` }}
              </div>
              <v-data-table
                v-model:headers="dataHeaders"
                v-model:items="dataItems"
                item-value="name"
                hide-default-footer
              >
              </v-data-table>
            </v-container>
          </v-col>
        </v-row>

        <v-row justify="center">
          <v-btn
            class="not-active-button"
            @click="targetGroupObject ? updateTargetGroup() : saveTargetGroup()"
          >
            {{ targetGroupObject ? "Update" : "Save" }} Target Group</v-btn
          >
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import APIService from "@/services/api.service";
import { mapActions } from "vuex";

export default {
  data() {
    return {
      dialog: false,
      campaignTarget: 30000,
      currentCount: 10000,
      totalImpressions: 0,

      numberContainerCols: 12,
      activeButton: "My Numbers",
      filterText: "",
      selected: [],
      selectedOption: "Numbers Only",
      dataTableShow: false,
      templatesShow: false,
      filter: {
        name: "",
        description: "",
      },
      itemsPerPage: 5,
      currentPage: 1,
      totalCount: 0,
      CSVCount: 3,
      dataCount: 15000,
      colCount: 4,
      messageTemplate: "<Column 01>",
      previewMessage: "<Column 01>",
      selectedSCVList: ["CSF File 1", "CSF File 2", "CSF File 3"],
      selectedRow: Object,

      selectedItems: [],
      numbersOnlyHeaders: [
        { title: "Name", key: "name" },
        { title: "Number Count", key: "numberCount" },
        { title: "Description", key: "description" },
        { title: "Create Time", key: "createdAt" },
        { title: "Updated Time", key: "lastUpdatedAt" },
      ],

      numbersOnlyItems: [],
      numbersWithMessagesHeaders: [
        { title: "Name", key: "name" },
        { title: "Number Count", key: "numberCount" },
        { title: "Description", key: "description" },
      ],
      numbersWithMessagesItems: [],
      
      messageDataHeaders: [
        { title: "Name", key: "name" },
        { title: "Number", key: "number" },
        { title: "Message", key: "message" },
      ],
      messageDataItems: [
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
        {
          name: "Jhon",
          number: "94773452763",
          message: "Dear Jhon, This is a custom message.",
        },
      ],
      templatesCurrentPage: 1,
      templatesPerPage: 4,
      templatesCount: 0,
      previewTemplateListHeaders: [
        { title: "Name", key: "name" },
        { title: "Char Count", key: "charCount" },
        { title: "Column Count", key: "columnCount" },
        { title: "Description", key: "description" },
        { title: "Date", key: "createdAtReadable" },
      ],
      templates: [
        {
          name: "MYCARE01",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE02",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE03",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE04",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE05",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE06",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE07",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE08",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE09",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
        {
          name: "MYCARE010",
          charCount: 200,
          columnCount: 1,
          description: "Hotels",
          createdAtReadable: "12/08/2024",
        },
      ],
      CSVFilesCurrentPage: 1,
      CSVFilesPerPage: 4,
      CSVFilesCount: 0,
      previewCSVFilesHeaders: [
        { title: "Name", key: "name" },
        { title: "Column Count", key: "columnCount" },
        { title: "Number Count", key: "numberCount" },
        { title: "Description", key: "description" },
        { title: "Create Time", key: "createdAtReadable" },
        { title: "Updated Time", key: "updatedAtReadable" },
      ],
      CSVFiles: [],
      

      page: 1,
      pages: 2,
      items: [],
      headers: [],
      dataItems: [],
      dataHeaders: [],
    };
  },
  created() {
    this.countNumberList();
    this.loadNumbersList(this.currentPage, this.itemsPerPage);
    this.totalImpressions = this.campaignObject.targetImpressions;
  },
  mounted() {},
  computed: {
    paginatedItems() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.items.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.totalCount / this.itemsPerPage);
    },
    allSelected() {
      return this.selectedItems.length === this.paginatedItems.length;
    },
    currentTotalNumberCount() {
      var total = 0;

      console.log("selectedItems", this.selectedItems);

      this.items.forEach((item) => {
        if (this.selectedItems.includes(item.id)) {
          total += item.numberCount;
        }
      });

      return total;
    },
    totalTemplatesPages() {
      return Math.ceil(this.templatesCount / this.templatesPerPage);
    },
    totalCSVFilesPages() {
      return Math.ceil(this.CSVFilesCount / this.CSVFilesPerPage);
    },
  },
  props: {
    showSetTargetGroup: Boolean,
    campaignId: String,
    campaignAdGroupId: String,
    campaignObject: Object,
    campaignAdGroupObject: Object,
    targetGroupObject: Object,
  },
  watch: {
    showSetTargetGroup: function (val) {
      if (val) {
        this.dialog = true;
      }
    },

    targetGroupObject: function (val) {
      if (val) {
        this.selectedItems = val.numberList.map((item) => item.id);
        this.selectedOption = val.numberListType;

        this.countNumberList();
        this.loadNumbersList(this.currentPage, this.itemsPerPage);
      }
    },
  },
  methods: {
    ...mapActions(["setProcessing"]),
    setActiveButton(button) {
      this.activeButton = button;
    },
    setSelectedOption(option) {
      this.selectedOption = option;
      this.selectedItems = [];
      this.countNumberList();
      this.loadNumbersList(this.currentPage, this.itemsPerPage);
      // if (option == "Numbers Only") {

      //   // this.items = this.numbersOnlyItems;
      //   // this.headers = this.numbersOnlyHeaders;
      //   // this.numberContainerCols = 12;
      //   // this.dataTableShow = false;
      // }
      if (option == "Numbers With Messages") {
        // this.items = this.numbersWithMessagesItems;
        // this.headers = this.numbersWithMessagesHeaders;
        // this.numberContainerCols = 6;
        // this.dataTableShow = true;
        // this.dataItems = this.messageDataItems;
        // this.dataHeaders = this.messageDataHeaders;
      }
      if (option == "My Templates") {
        // this.items = this.templatesItems;
        // this.headers = this.templatesHeaders;
        this.numberContainerCols = 12;
        this.dataTableShow = false;
        this.templatesShow = true;
        
      }
    },

    selectRow(event, row) {
      console.log("item", event, row);

      if (this.selectedOption == "Numbers With Messages") {
        this.selectedRow = row.item;

        var options = {
          numberListId: this.selectedRow.id,
          data: {},
        };

        APIService.getMyNumberListData(
          options,
          (res) => {
            console.log("res", res);
            this.dataItems = res.data;
            this.dataHeaders = this.messageDataHeaders;
          },
          (err) => {
            console.log(err);
          }
        );

        // this.dataItems = this.messageDataItems;
        //     this.dataHeaders = this.messageDataHeaders;
      }
    },

    countNumberList() {
      var options = {
        data: {
          filterData: [
            {
              property: "type",
              value: this.selectedOption,
              operator: "EQUAL",
            },
          ],
        },
      };

      APIService.getMyNumberListCount(
        options,
        (res) => {
          this.totalCount = res.data.count;
        },
        (err) => {
          console.log(err);
        }
      );
    },

    loadNumbersList(page, limit) {
      this.setProcessing(true);

      var options = {
        data: {
          page: page,
          limit: limit,
          filterData: [
            {
              property: "type",
              value: this.selectedOption,
              operator: "EQUAL",
            },
          ],
        },
      };

      APIService.getMyNumberList(
        options,
        (res) => {
          console.log("res", res);

          if (this.selectedOption == "Numbers Only") {
            this.items = res.data;
            this.headers = this.numbersOnlyHeaders;
            this.numberContainerCols = 12;
            this.dataTableShow = false;
            this.templatesShow = false;
          } else if (this.selectedOption == "Numbers With Messages") {
            this.items = res.data;
            this.headers = this.numbersWithMessagesHeaders;
            this.numberContainerCols = 6;
            this.dataTableShow = true;
            this.templatesShow = false;
            this.selectRow(null, { item: this.items[0] });
            console.log("------------------");
          } else if (this.selectedOption == "My Templates") {
            this.items = res.data;
            this.headers = this.templatesHeaders;
            this.numberContainerCols = 12;
            this.templatesShow = true;
             this.dataTableShow = false;
            
          }

          this.setProcessing(false);
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
        }
      );
    },

    saveTargetGroup() {
      if (this.selectedItems.length == 0) {
        this.Alert.error("Select at least 1 target group", true);
      } else {
        this.setProcessing(true);

        const options = {
          id: this.campaignId,
          adGroupId: this.campaignAdGroupId,
          data: {
            target: "My Numbers",
            numberListType: `${this.selectedOption}`,
            targetImpressions: 10000,
            numberList: [],
          },
        };

        this.selectedItems.forEach((item) => {
          options.data.numberList.push({
            id: item,
          });
        });

        APIService.createTargetGroup(
          options,
          (res) => {
            console.log("res", res);
            this.dialog = false;
            this.$emit("close-dialog-set-target-group", this.campaignAdGroupId);

            this.setProcessing(false);
          },
          (err) => {
            console.log(err);

            this.setProcessing(false);
          }
        );
      }
    },
    updateTargetGroup() {
      if (this.selectedItems.length == 0) {
        this.Alert.error("Select at least 1 target group", true);
      } else {
        this.setProcessing(true);

        const options = {
          id: this.campaignId,
          adGroupId: this.campaignAdGroupId,
          data: {
            target: "My Numbers",
            numberListType: `${this.selectedOption}`,
            targetImpressions: 10000,
            numberList: [],
          },
        };

        this.selectedItems.forEach((item) => {
          options.data.numberList.push({
            id: item,
          });
        });

        APIService.updateTargetGroup(
          options,
          (res) => {
            console.log("res", res);
            this.dialog = false;
            this.$emit("close-dialog-set-target-group", this.campaignAdGroupId);

            this.setProcessing(false);
          },
          (err) => {
            console.log(err);

            this.setProcessing(false);
          }
        );
      }
    },
    closePopup() {
      this.dialog = false;
      this.$emit("close-dialog-set-target-group", this.campaignAdGroupId);
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.countNumberList();
        this.loadNumbersList(this.currentPage, this.itemsPerPage);
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.countNumberList();
        this.loadNumbersList(this.currentPage, this.itemsPerPage);
      }
    },
    firstPage() {
      this.currentPage = 1;
      this.countNumberList();
      this.loadNumbersList(this.currentPage, this.itemsPerPage);
    },
    lastPage() {
      this.currentPage = this.totalPages;
      this.countNumberList();
      this.loadNumbersList(this.currentPage, this.itemsPerPage);
    },

    resetFilter() {
      this.filter.name = "";
      this.filter.description = "";
    },

    enterSelect(event) {
      console.log("event", event);
    },
    
    templateListFirstPage() {
      this.templatesCurrentPage = 1;
      // this.getTemplateListCount();
      // this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
    },
    templateListNextPage() {
      if (this.templatesCurrentPage < this.totalTemplatesPages) {
        this.templatesCurrentPage++;
        // this.getTemplateListCount();
        // this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
      }
    },
    templateListLastPage() {
      this.templatesCurrentPage = this.totalTemplatesPages;
      // this.getTemplateListCount();
      // this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
    },
    templateListPrevPage() {
      if (this.templatesCurrentPage > 1) {
        this.templatesCurrentPage--;
        // this.getTemplateListCount();
        // this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
      }
    },
    CSVFilesFirstPage() {
      this.CSVFilesCurrentPage = 1;
      // this.getMyNumberListCount();
      // this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
    },
    CSVFilesNextPage() {
      if (this.CSVFilesCurrentPage < this.totalCSVFilesPages) {
        this.CSVFilesCurrentPage++;
        // this.getMyNumberListCount();
        // this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
      }
    },
    CSVFilesLastPage() {
      this.CSVFilesCurrentPage = this.totalCSVFilesPages;
      // this.getMyNumberListCount();
      // this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
    },
    CSVFilesPrevPage() {
      if (this.CSVFilesCurrentPage > 1) {
        this.CSVFilesCurrentPage--;
        // this.getMyNumberListCount();
        // this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
      }
    },
  },
};
</script>

<style scoped>
.active-button {
  background-color: #e6e1f7 !important;
  color: #5e3db3 !important;
  border-radius: 10px;
  margin: 5px;
}

.not-active-button {
  background-color: #002b7f !important;
  color: white !important;
  border-radius: 10px;
  margin: 5px;
}

.dark-card {
  background-color: #e4e8f0;
  color: #353841;
}

.filter-section {
  background-color: #003366;
  border-radius: 8px;
}

.filter-input .v-input__control {
  color: white;
}

.v-simple-checkbox {
  --v-theme-primary: #001f72;
  /* Custom checkbox color */
}

.row-selected {
  background-color: #e0e3ff;
  /* Custom row color when selected */
}

th {
  background-color: #f5f8ff;
}

.v-data-table {
  border-radius: 8px;
}

td,
th {
  padding: 12px 16px;
  text-align: left;
  font-weight: 500;
  font-size: 14px;
  color: #333;
}

.custom-table-container {
  width: 100%;
  overflow-x: auto;
}

.custom-table {
  width: 100%;
  border-collapse: collapse;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  overflow: hidden;
  background-color: #ffffff;
}

.custom-table thead {
  background-color: #f5f8ff;
}

.custom-table th,
.custom-table td {
  padding: 12px 16px;
  text-align: left;
  font-weight: 500;
  font-size: 14px;
  border-bottom: 1px solid #e0e0e0;
}

.custom-table th {
  font-weight: 600;
  color: #333;
}

.custom-table td {
  color: #333;
}

.custom-table tbody tr {
  transition: background-color 0.3s ease;
}

.custom-table tbody tr:hover {
  background-color: #f5f5f5;
}

.custom-table .row-selected {
  background-color: #e0e3ff;
}

.custom-table input[type="checkbox"] {
  accent-color: #001f72;
}

.pagination {
  display: flex;
  align-items: center;
}

.filter-container {
  background-color: #f5f7fa;
  padding: 10px;
  /*display: flex; 
   justify-content: flex-end; */
}

.filter-text-field {
  width: 150px;
  margin-left: 16px;
}

.no-gutters {
  margin-left: 0 !important;
  margin-right: 0 !important;
}

.px-0 {
  padding-left: 0 !important;
  padding-right: 0 !important;
}

.icon-wrapper {
  display: flex;
  justify-content: center;
  gap: 0;
  padding-left: 20px;
  padding-right: 20px;
  width: fit-content;
  margin: 0 auto;
  background-color: #ffffff;
  border-radius: 8px;
}
</style>

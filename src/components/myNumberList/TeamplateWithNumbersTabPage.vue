<template>
  <!-- Template with Numbers Tab -->

  <v-col cols="12">
    <v-row class="rowContainerWrapper">
      <v-tabs
        v-model="templateTabValue"
        :items="templateTabs"
        style="flex-grow: 1"
      >
        <template v-slot:tab="{ item }">
          <v-tab
            :value="item.value"
            @click="templateTabValueChanged(item.value)"
            elevation="4"
            style="
              border-top-left-radius: 20px;
              border-top-right-radius: 20px;
              background-color: #e4eeff;
              font-weight: 700;
              flex-grow: 1;
            "
            selectedClass="templeSelectedTab"
            class="mr-1"
          >
            <div class="d-flex flex-column">
              <span>{{ item.name }}</span>
            </div>
          </v-tab>
        </template>
      </v-tabs>

      <v-row
        class="rowContainerWrapper content-section pa-0"
        v-if="templateTabValue == 'Preview templates and number lists'"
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
                  style="flex: 1 0 auto; height: max-content; overflow-y: auto"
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
                        :disabled="templatesCurrentPage === totalTemplatesPages"
                      >
                        <v-icon>mdi-chevron-right</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="templateListLastPage"
                        :disabled="templatesCurrentPage === totalTemplatesPages"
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
              <v-col style="">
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
                    <v-row class="d-flex justify-space-between align-center">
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
                    <v-row class="d-flex justify-space-between align-center">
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
                        :disabled="CSVFilesCurrentPage === totalCSVFilesPages"
                      >
                        <v-icon>mdi-chevron-right</v-icon>
                      </v-btn>
                      <v-btn
                        variant="text"
                        @click="CSVFilesLastPage"
                        :disabled="CSVFilesCurrentPage === totalCSVFilesPages"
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
                  <div style="font-size: 20px; font-weight: 700" class="mb-4">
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
                    <v-row style="justify-content: space-between" class="pa-4">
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

      <v-row
        class="rowContainerWrapper content-section pa-6"
        v-if="templateTabValue == 'Create templates and upload number lists'"
      >
        <v-col cols="12">
          <!-- Create Template List View -->
          <v-row style="justify-content: space-between" class="pa-4">
            <div style="font-size: 20px; font-weight: 700">Template list</div>
            <v-btn
              class="pl-6 pr-6"
              prepend-icon="mdi-plus-box"
              color="rgba(11, 47, 116, 1)"
              @click="openCreateNewTemplateDialog"
              ><div class="pl-6">New</div>
            </v-btn>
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
                style="flex: 1 0 auto; height: max-content; overflow-y: auto"
                :headers="templateListHeaders"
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
                      :disabled="templatesCurrentPage === totalTemplatesPages"
                    >
                      <v-icon>mdi-chevron-right</v-icon>
                    </v-btn>
                    <v-btn
                      variant="text"
                      @click="templateListLastPage"
                      :disabled="templatesCurrentPage === totalTemplatesPages"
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
            style="justify-content: space-between"
            class="pa-4 rowContainerWrapper"
          >
            <div style="font-size: 20px; font-weight: 700">CSV file list</div>
            <v-btn
              class="pl-6 pr-6"
              prepend-icon="mdi-plus-box"
              color="rgba(11, 47, 116, 1)"
              @click="openUploadNewCSVDialog"
              ><div class="pl-6">New</div>
            </v-btn>
          </v-row>

          <v-row class="rowContainerWrapper">
            <div
              style="
                display: flex;
                flex-direction: column;
                flex: 1 0 auto;
                overflow-y: auto;
                color: #001d5a;
                margin: 5px;
              "
            >
              <v-data-table
                style="flex: 1 0 auto; height: max-content; overflow-y: auto"
                :headers="CSVFilesHeaders"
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
                  <v-row class="rowContainerWrapper">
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
                      :disabled="CSVFilesCurrentPage === totalCSVFilesPages"
                    >
                      <v-icon>mdi-chevron-right</v-icon>
                    </v-btn>
                    <v-btn
                      variant="text"
                      @click="CSVFilesLastPage"
                      :disabled="CSVFilesCurrentPage === totalCSVFilesPages"
                    >
                      <v-icon>mdi-page-last</v-icon>
                    </v-btn>
                  </div>
                </div>
              </div>
            </div>
          </v-row>
        </v-col>
      </v-row>
      <!-- Create new Template Dialog -->
      <v-dialog
        v-model="showCreateNewTemplateDialog"
        max-width="500"
        style="font-weight: bold"
      >
        <v-card class="pa-2" style="border-radius: 5px">
          <v-row
            style="display: flex; justify-content: space-between"
            class="rowContainerWrapper"
          >
            <v-spacer></v-spacer>
            <v-card-title>Create New Template</v-card-title>
            <v-spacer></v-spacer>
            <v-icon style="color: #0b2f74" @click="closeCreateNewTemplateDialog"
              >mdi-close-circle-outline</v-icon
            >
          </v-row>
          <div style="border-top: 1px solid #cbcbcb"></div>
          <div class="pa-4">
            <div class="pb-2">Template Name</div>
            <v-text-field
              v-model="newTemplateName"
              placeholder="Enter a name"
              density="compact"
              variant="outlined"
              hide-details
            />
            <div class="py-2">Description</div>
            <v-text-field
              v-model="newTemplateDescription"
              placeholder="Enter a description"
              hide-details
              density="compact"
              variant="outlined"
            />
            <div class="py-2">Number of Columns in CSV</div>
            <v-text-field
              v-model="newTemplateColumnNo"
              placeholer="Enter a number"
              type="number"
              min="0"
              hide-details
              density="compact"
              variant="outlined"
            />
            <div class="py-2">Message</div>
            <v-textarea
              v-model="newTemplateMessage"
              hide-details
              density="compact"
              variant="outlined"
              placeholder="Text area <Column 01>"
            >
            </v-textarea>

            <div class="d-flex align-center justify-center pt-2">
              <v-btn
                style="color: red"
                class="pl-8 pr-8 ma-1"
                @click="clearNewTemplate"
                >Discard</v-btn
              >
              <v-btn
                color="#0b2f74"
                class="pl-8 pr-8 ma-1"
                :disabled="
                  !newTemplateName ||
                  !newTemplateDescription ||
                  !newTemplateMessage
                "
                @click="
                  createTemplate(
                    newTemplateName,
                    newTemplateDescription,
                    newTemplateColumnNo,
                    newTemplateMessage
                  )
                "
                >Save</v-btn
              >
            </div>
          </div>
        </v-card>
      </v-dialog>

      <!-- Upload New CSV File Dialog -->
      <v-dialog
        v-model="showUploadNewCSVDialog"
        max-width="500"
        style="font-weight: bold"
      >
        <v-card class="pa-2" style="border-radius: 5px">
          <v-row
            style="display: flex; justify-content: space-between"
            class="rowContainerWrapper"
          >
            <v-spacer></v-spacer>
            <v-card-title>Upload New CSV</v-card-title>
            <v-spacer></v-spacer>
            <v-icon style="color: #0b2f74" @click="closeUploadNewCSVDialog"
              >mdi-close-circle-outline</v-icon
            >
          </v-row>
          <div style="border-top: 1px solid #cbcbcb"></div>
          <div class="pa-4">
            <div class="pb-3">CSV Name</div>
            <v-text-field
              v-model="newCSVName"
              placeholder="Enter a name"
              density="compact"
              variant="outlined"
              hide-details
            />
            <div class="py-3">Description</div>
            <v-text-field
              v-model="newCSVDescription"
              placeholder="Enter a description"
              density="compact"
              variant="outlined"
              hide-details
            />
            <div class="py-3">Number of Columns in CSV</div>
            <v-text-field
              v-model="newCSVColumnNo"
              type="number"
              min="0"
              placeholder="Enter a number"
              density="compact"
              variant="outlined"
              hide-details
            />
            <div
              class="my-3"
              style="cursor: pointer"
              :class="{ dragging: dragging }"
              @dragover.prevent="onDragOver"
              @dragleave.prevent="onDragLeave"
              @drop.prevent="onDrop"
              @click="newCSVfile != null ? null : (showUploadPopup = true)"
            >
              <div
                style="
                  border: 1px dotted black;
                  height: 300px;
                  border-radius: 10px;
                  text-align: center;
                "
                class="d-flex align-center flex-column justify-center pa-3"
              >
                <div v-if="newCSVfile != null">
                  file selected
                  <div>
                    {{ newCSVfile.name }}
                  </div>
                </div>
                <div v-else>
                  <v-icon> mdi-file-upload </v-icon>
                  <div class="mt-6">
                    Click to upload or drag and drop files (Support only CSV/txt
                    files)
                  </div>
                </div>
              </div>
            </div>

            <div class="d-flex align-center justify-center">
              <v-btn
                style="color: red"
                class="pl-8 pr-8 ma-1"
                @click="clearNewCSV"
                >Discard</v-btn
              >
              <v-btn
                color="#0b2f74"
                class="pl-8 pr-8 ma-1"
                :disabled="
                  !newCSVName || !newCSVDescription || newCSVfile == null
                "
                @click="
                  addNewCSV(
                    newCSVName,
                    newCSVDescription,
                    tabValue,
                    newCSVColumnNo,
                    newCSVfile
                  )
                "
                >Save</v-btn
              >
            </div>
          </div>
        </v-card>
      </v-dialog>
      <v-dialog v-model="showUploadPopup" max-width="500px">
        <v-card class="px-2 py-2" rounded="xl">
          <v-card-title>
            <v-row
              class="py-2 rowContainerWrapper"
              align="center"
              justify="space-between"
            >
              <span class="headline">Upload File</span>
              <v-btn elevation="0" icon @click="closeUploadPopup">
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-row>
          </v-card-title>

          <v-card-text style="flex: 0">
            <v-row
              class="py-2 rowContainerWrapper"
              align="center"
              justify="space-between"
            >
              <!-- <v-file-input
              ref="fileInput"
              v-model="fileInput"
              multiple
              hide-input
              @change="onFileChange"
            >
            </v-file-input> -->
              <span class="headline">Browse from your PC</span>
              <v-btn
                rounded
                style="background-color: #0b2f74; color: white"
                @click="selectFiles"
                >Browse</v-btn
              >
              <input
                ref="fileInput"
                type="file"
                style="display: none"
                multiple
                @change="onFileChange"
              />
            </v-row>
          </v-card-text>
        </v-card>
      </v-dialog>
    </v-row>
  </v-col>
</template>

<script>
import Service from "@/services/api.service.js";
import CommonFunctions from "@/commons/CommonFunctions.js";
import { mapActions } from "vuex";
export default {
  data() {
    return {
      showCreateNewTemplateDialog: false,
      showUploadNewCSVDialog: false,
      CSVCount: 3,
      dataCount: 15000,
      colCount: 4,
      messageTemplate: "<Column 01>",
      previewMessage: "<Column 01>",
      selectedSCVList: ["CSF File 1", "CSF File 2", "CSF File 3"],
      newTemplateName: "",
      newTemplateDescription: "",
      newTemplateColumnNo: 0,
      newTemplateMessage: "",
      newListDescription: "",
      templateTabValue: "Preview templates and number lists",
      templateTabs: [
        {
          name: "Preview templates and number lists",
          value: "Preview templates and number lists",
        },
        {
          name: "Create templates and upload number lists",
          value: "Create templates and upload number lists",
        },
      ],
      templatesCurrentPage: 1,
      templatesPerPage: 4,
      templateListHeaders: [
        { title: "Name", key: "name" },
        { title: "Char Count", key: "charCount" },
        { title: "Column Count", key: "columnCount" },
        { title: "Description", key: "description" },
        { title: "Date", key: "createdAtReadable" },
        { title: "Action", key: "action" },
      ],
      previewTemplateListHeaders: [
        { title: "Name", key: "name" },
        { title: "Char Count", key: "charCount" },
        { title: "Column Count", key: "columnCount" },
        { title: "Description", key: "description" },
        { title: "Date", key: "createdAtReadable" },
      ],
      templates: [],
      templatesCount: 0,

      CSVFilesCurrentPage: 1,
      CSVFilesPerPage: 4,
      CSVFilesHeaders: [
        { title: "Name", key: "name" },
        { title: "Column Count", key: "columnCount" },
        { title: "Number Count", key: "numberCount" },
        { title: "Description", key: "description" },
        { title: "Create Time", key: "createdAtReadable" },
        { title: "Updated Time", key: "updatedAtReadable" },
        { title: "Action", key: "action" },
      ],
      previewCSVFilesHeaders: [
        { title: "Name", key: "name" },
        { title: "Column Count", key: "columnCount" },
        { title: "Number Count", key: "numberCount" },
        { title: "Description", key: "description" },
        { title: "Create Time", key: "createdAtReadable" },
        { title: "Updated Time", key: "updatedAtReadable" },
      ],
      CSVFiles: [],
      CSVFilesCount: 0,
      newCSVName: "",
      newCSVDescription: "",
      newCSVColumnNo: 0,
      newCSVfile: null,
      showUploadPopup: false,
    };
  },
  props: {
    tabValue: String,
  },
  created() {
    this.getMyNumberListCount();
    this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
    this.getTemplateListCount();
    this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
  },
  computed: {
    totalTemplatesPages() {
      return Math.ceil(this.templatesCount / this.templatesPerPage);
    },
    totalCSVFilesPages() {
      return Math.ceil(this.CSVFilesCount / this.CSVFilesPerPage);
    },
  },
  methods: {
    ...mapActions([
      "setProcessing",
      "setAccessToken",
      "setUser",
      "setRefreshToken",
    ]),
    templateTabValueChanged(value) {
      this.templateTabValue = value;
    },
    templateListFirstPage() {
      this.templatesCurrentPage = 1;
      this.getTemplateListCount();
      this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
    },
    templateListNextPage() {
      if (this.templatesCurrentPage < this.totalTemplatesPages) {
        this.templatesCurrentPage++;
        this.getTemplateListCount();
        this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
      }
    },
    templateListLastPage() {
      this.templatesCurrentPage = this.totalTemplatesPages;
      this.getTemplateListCount();
      this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
    },
    templateListPrevPage() {
      if (this.templatesCurrentPage > 1) {
        this.templatesCurrentPage--;
        this.getTemplateListCount();
        this.getTemplateList(this.templatesCurrentPage, this.templatesPerPage);
      }
    },
    CSVFilesFirstPage() {
      this.CSVFilesCurrentPage = 1;
      this.getMyNumberListCount();
      this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
    },
    CSVFilesNextPage() {
      if (this.CSVFilesCurrentPage < this.totalCSVFilesPages) {
        this.CSVFilesCurrentPage++;
        this.getMyNumberListCount();
        this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
      }
    },
    CSVFilesLastPage() {
      this.CSVFilesCurrentPage = this.totalCSVFilesPages;
      this.getMyNumberListCount();
      this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
    },
    CSVFilesPrevPage() {
      if (this.CSVFilesCurrentPage > 1) {
        this.CSVFilesCurrentPage--;
        this.getMyNumberListCount();
        this.getMyNumberList(this.CSVFilesCurrentPage, this.CSVFilesPerPage);
      }
    },
    openCreateNewTemplateDialog() {
      this.showCreateNewTemplateDialog = true;
    },
    closeCreateNewTemplateDialog() {
      this.showCreateNewTemplateDialog = false;
      this.clearNewTemplate();
    },
    openUploadNewCSVDialog() {
      this.showUploadNewCSVDialog = true;
    },
    closeUploadNewCSVDialog() {
      this.showUploadNewCSVDialog = false;
      this.clearNewCSV();
    },
    onDragOver() {
      this.dragging = true;
    },
    onDragLeave() {
      this.dragging = false;
    },
    onDrop(event) {
      this.dragging = false;
      if (event.dataTransfer.files.length > 1) {
        this.Alert.error("Only one file can be uploaded", true);
      } else if (event.dataTransfer.files[0].type != "text/csv") {
        this.Alert.error("Only support for ( text/csv )", true);
      } else {
        this.newCSVfile = event.dataTransfer.files[0];
      }
    },
    selectFiles() {
      this.$refs.fileInput.click();
    },
    onFileChange(event) {
      if (event.target.files.length > 1) {
        this.Alert.error("Only one file can be uploaded", true);
      } else if (event.target.files[0].type != "text/csv") {
        this.Alert.error("Only support for ( text/csv )", true);
      } else {
        this.newCSVfile = event.target.files[0];
        this.closeUploadPopup();
      }
    },
    closeUploadPopup() {
      this.showUploadPopup = false;
    },
    clearNewCSV() {
      this.newCSVName = "";
      this.newCSVDescription = "";
      this.newCSVColumnNo = 0;
      this.newCSVfile = null;
    },
    addNewCSV(name, description, type, colCount, file) {
      // console.log("file", file);
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("columnCount", colCount);
      formData.append("type", type);
      formData.append("csv", file);
      const options = {
        data: formData,
      };

      Service.addNewNumberList(
        options,
        (response) => {
          if (response.data) {
            this.Alert.success("Number list added successfully", true);
            this.getMyNumberListCount();
            this.getMyNumberList(
              this.CSVFilesCurrentPage,
              this.CSVFilesPerPage
            );
            this.clearNewCSV();
          } else {
            console.warn("no response data :", response);
          }
          this.showUploadNewCSVDialog = false;
          this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(error.response.data.fault.description, true);
          this.showUploadNewCSVDialog = false;
          this.setProcessing(false);
        }
      );
    },
    getMyNumberList(page, itemsPerPage) {
      this.loading = true;
      const options = {
        data: {
          page: page,
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "type",
              value: this.tabValue,
              operator: "EQUAL",
            },
            {
              property: "name",
              value: this.searchStr,
              operator: "LIKE",
              groupingOperator: "AND",
              group: "search"
            },
            {
              property: "description",
              value: this.searchStr,
              operator: "LIKE",
              groupingOperator: "OR",
              group: "search"
            },
          ],
          orderFields: ["created_at desc"],
        },
      };

      Service.getMyNumberList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              element.updatedAtReadable =
                element.lastUpdatedAt == 0
                  ? "---"
                  : CommonFunctions.getReadableDateTime(element.lastUpdatedAt);
            });
            this.CSVFiles = response.data;
          } else {
            this.CSVFiles = [];
          }

          this.loading = false;
        },
        (error) => {
          this.loading = false;
          this.Alert.error(error.response.data.fault.description, true);
        }
      );
    },
    getMyNumberListCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "type",
              value: this.tabValue,
              operator: "EQUAL",
            },
            {
              property: "name",
              value: this.searchStr,
              operator: "LIKE",
              groupingOperator: "AND",
              group: "search"
            },
            {
              property: "description",
              value: this.searchStr,
              operator: "LIKE",
              groupingOperator: "OR",
              group: "search"
            },
          ],
        },
      };

      Service.getMyNumberListCount(
        options,
        (response) => {
          this.CSVFilesCount = response.data.count;
        },
        (error) => {
          this.Alert.error(error.response.data.fault.description, true);
        }
      );
    },
    getTemplateList(page, itemsPerPage) {
      this.loading = true;
      const options = {
        data: {
          page: page,
          limit: itemsPerPage,
          descending: false,
          filterData: [
            {
              property: "name",
              value: this.searchStr,
              operator: "LIKE",
              group: "search"
            },
            {
              property: "description",
              value: this.searchStr,
              operator: "LIKE",
              groupingOperator: "OR",
              group: "search"
            },
          ],
          orderFields: ["created_at desc"],
        },
      };

      Service.getTemplateList(
        options,
        (response) => {
          if (response.data.length > 0) {
            response.data.forEach((element) => {
              element.createdAtReadable = CommonFunctions.getReadableDateTime(
                element.createdAt
              );
              element.charCount = element.message.length;
            });
            this.templates = response.data;
          } else {
            this.templates = [];
          }

          this.loading = false;
        },
        (error) => {
          this.loading = false;
          this.Alert.error(error.response.data.fault.description, true);
        }
      );
    },
    getTemplateListCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "name",
              value: this.searchStr,
              operator: "LIKE",
              group: "search"
            },
            {
              property: "description",
              value: this.searchStr,
              operator: "LIKE",
              groupingOperator: "OR",
              group: "search"
            },
          ],
        },
      };

      Service.getTemplateListCount(
        options,
        (response) => {
          this.templatesCount = response.data.count;
        },
        (error) => {
          this.Alert.error(error.response.data.fault.description, true);
        }
      );
    },
    createTemplate(name, description, columnCount, message) {
      this.setProcessing(true);
      const options = {
        data: {
          name: name,
          description: description,
          columnCount: columnCount,
          message: message,
        },
      };

      Service.createTemplate(
        options,
        (response) => {
          if (response) {
            this.Alert.success("Number list added successfully", true);
            console.log(response);
            this.getTemplateListCount();
            this.getTemplateList(
              this.templatesCurrentPage,
              this.templatesPerPage
            );
            this.clearNewTemplate();
          }
          this.showCreateNewTemplateDialog = false;
          this.setProcessing(false);
        },
        (error) => {
          this.Alert.error(error.response.data.fault.description, true);
          this.showCreateNewTemplateDialog = false;
          this.setProcessing(false);
        }
      );
    },
    clearNewTemplate() {
      this.newTemplateName = "";
      this.newTemplateDescription = "";
      this.newTemplateColumnNo = 0;
      this.newTemplateMessage = "";
    },
  },
};
</script>

<style scoped>
.selectedTab {
  background-color: rgba(255, 255, 255, 1) !important;
  border: 1px solid rgba(219, 220, 222, 1) !important;
  border-radius: 10px !important;
}
.templeSelectedTab {
  background-color: #0b2f74 !important;
  color: white;
}
</style>

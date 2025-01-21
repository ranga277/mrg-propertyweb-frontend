<template>
  <div></div>
  <v-form
    ref="formPromotion"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <v-row class="mx-0 mb-0">
      <v-col class="pa-0" style="display: flex; flex-direction: column">
        <v-row
          class="rowContainerWrapper py-2 mt-1"
          style="
            display: flex;
            flex: 0;
            justify-content: end;
            align-items: center;
          "
        >
          <v-btn
            @click="cancel"
            class="main-txt-color-class"
            variant="outlined"
            style="
              font-weight: 600;
              display: flex;
              background-color: white;
              border-color: #e6e8eb;
            "
          >
            <v-icon class="mr-3">mdi-window-close</v-icon>
            Cancel
          </v-btn>
          <v-btn
            @click="deletePromotion"
            class="main-txt-color-class"
            variant="outlined"
            style="
              font-weight: 600;
              display: flex;
              background-color: white;
              border-color: #e6e8eb;
            "
          >
            <v-icon class="mr-3">mdi-window-close</v-icon>
            Delete
          </v-btn>
          <v-btn
            @click="actionButtonClicked"
            variant="outlined"
            style="
              font-weight: 600;
              display: flex;
              background-color: white;
              border-color: #e6e8eb;
              color: #556b78;
            "
          >
            <v-icon class="mr-3">mdi-download</v-icon>
            {{ item.promotionId != 1 ? "Update" : "Save" }}
          </v-btn>
        </v-row>
        <div style="display: flex; flex: 1 0 auto; height: 100px">
          <v-row class="rowContainerWrapper" style="overflow-y: auto">
            <v-col
              cols="6"
              style="
                border-right: 2px solid #e6e8eb;
                display: flex;
                flex-direction: column;
                gap: 10px;
                flex: 1 0 auto;
              "
            >
              <div style="font-weight: bold" class="py-0">
                Promotion Item Details
              </div>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Promotion Type </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-select
                    :readonly="this.promotionObj.status === 'Published'"
                    density="compact"
                    variant="outlined"
                    hide-details
                    v-model="promotionObj.promotionType"
                    :items="[
                      'Paper Advertisement',
                      'Website Advertisement',
                      'Social Media',
                      'Onsite-Sign Board',
                      'Onsite-Banner',
                      'Onsite-Hoarding',
                      'Brochure',
                      'E-flyer',
                    ]"
                  >
                  </v-select>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Paper Advertisement'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Paper Name </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-select
                    density="compact"
                    variant="outlined"
                    :readonly="this.promotionObj.status === 'Published'"
                    hide-details
                    v-model="promotionObj.paperName"
                    :items="['Lankadeepa']"
                  >
                  </v-select>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Website Advertisement'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Site Name </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-select
                    density="compact"
                    variant="outlined"
                    :readonly="this.promotionObj.status === 'Published'"
                    hide-details
                    v-model="promotionObj.siteName"
                    :items="['Ikman.lk']"
                  >
                  </v-select>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Social Media'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Platform Name </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-select
                    density="compact"
                    variant="outlined"
                    :readonly="this.promotionObj.status === 'Published'"
                    hide-details
                    v-model="promotionObj.platformName"
                    :items="['Facebook Marketplace']"
                  >
                  </v-select>
                </v-col>
              </v-row>
              <v-row
                v-if="
                  promotionObj.promotionType == 'Paper Advertisement' ||
                  promotionObj.promotionType == 'Website Advertisement' ||
                  promotionObj.promotionType == 'Social Media' ||
                  promotionObj.promotionType == 'E-flyer'
                "
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Set Date </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-date-input
                    density="compact"
                    variant="outlined"
                    placeholder="Set a date"
                    bg-color="white"
                    :color="primaryColor"
                    :readonly="this.promotionObj.status === 'Published'"
                    v-model="promotionObj.publishDate"
                    prepend-icon=""
                    :hide-actions="true"
                    append-inner-icon="$calendar"
                    hide-details
                  ></v-date-input>
                  <!-- <v-date-input
                    :readonly="this.promotionObj.status === 'Published'"
                    v-model="promotionObj.publishDate"
                    label="Select a date"
                    prepend-icon=""
                    variant="outlined"
                    density="compact"
                    append-inner-icon="$calendar"
                    hide-details
                    :hide-actions="true"
                    style="border-radius: 5px"
                  ></v-date-input> -->
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'E-flyer'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Set Time </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <input
                    type="time"
                    id="time"
                    name="time"
                    v-model="promotionObj.publishTime"
                    class="mr-3 rounded-lg pa-2"
                    style="width: 100%; height: 40px; border: 1px solid #556b78"
                  />
                  <!-- <v-date-input
                    :readonly="this.promotionObj.status === 'Published'"
                    v-model="promotionObj.publishTime"
                    label="Select a time"
                    prepend-icon=""
                    variant="outlined"
                    density="compact"
                    append-inner-icon="$calendar"
                    hide-details
                    :hide-actions="true"
                    style="border-radius: 5px"
                  ></v-date-input> -->
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType != 'E-flyer'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Ad Size </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-select
                    :readonly="this.promotionObj.status === 'Published'"
                    v-model="promotionObj.adSize"
                    density="compact"
                    variant="outlined"
                    hide-details
                    :items="['Size 1', 'Size 2', 'Size 3']"
                  >
                  </v-select>
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Brochure'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Quantity </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    :readonly="this.promotionObj.status === 'Published'"
                    hide-details
                    variant="outlined"
                    v-model.number="promotionObj.quantity"
                    type="number"
                    density="compact"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Design Cost </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    :readonly="this.promotionObj.status === 'Published'"
                    hide-details
                    variant="outlined"
                    v-model.number="promotionObj.designCost"
                    type="number"
                    density="compact"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Publishing Cost </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    :readonly="this.promotionObj.status === 'Published'"
                    hide-details
                    variant="outlined"
                    v-model.number="promotionObj.publisingCost"
                    type="number"
                    density="compact"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <div style="font-weight: bold" class="pt-3">Ad Content</div>
              <v-row
                v-if="promotionObj.promotionType != 'E-flyer'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Text </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-textarea
                    :readonly="this.promotionObj.status === 'Published'"
                    type="text"
                    v-model="promotionObj.adContent.text"
                    placeholder="Ad text content"
                    density="compact"
                    rows="2"
                    variant="outlined"
                    bg-color="white"
                    hide-details
                  ></v-textarea>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="12">
                  Attachments
                  <!-- <v-icon
                    class="mr-3"
                    style="color: #556b78"
                    @click="addDocument"
                    >mdi-upload</v-icon
                  > -->
                </v-col>
                <v-col class="pa-0 pl-0" cols="12">
                  <v-row
                    class="rowContainerWrapper mb-2"
                    style="display: flex; justify-content: flex-end; flex: 0"
                  >
                    <v-btn
                      @click="selectFiles"
                      class="main-btn-theme-class"
                      variant="outlined"
                      style="
                        font-weight: 600;
                        display: flex;
                        background-color: white;
                      "
                    >
                      <v-icon class="mr-3">mdi-upload</v-icon>
                      Upload New document
                    </v-btn>
                  </v-row>
                  <div
                    style="
                      display: flex;
                      flex-direction: column;
                      flex: 1 0 auto;
                      border-radius: 10px;
                    "
                    class="main-v-card-border-color-class mt-2"
                  >
                    <v-data-table
                      style="flex: 1 0 auto; overflow-y: auto; height: 200px"
                      :headers="attachmentsTableHeaders"
                      :loading="loading"
                      :items="attachments"
                      :fixed-header="true"
                      item-value="adGroupID"
                      :items-per-page="itemsPerPage"
                      class="custom-table"
                      @click:row="selectedRow"
                      hide-default-footer
                      hide-default-header
                    >
                      <template v-slot:[`item.name`]="props">
                        <v-img
                          width="50"
                          v-if="
                            props.item.status == 'NEW' &&
                            props.item.received == false
                          "
                          src="@/assets/img/emptyDocIcon.svg"
                        ></v-img>
                        <v-img
                          width="50"
                          v-else-if="props.item.mediaType == 'pdf'"
                          src="@/assets/img/pdfIcon.svg"
                        ></v-img>
                        <v-img
                          width="50"
                          v-else-if="props.item.mediaType == 'image'"
                          src="@/assets/img/docIcon.svg"
                        ></v-img>
                      </template>
                      <template v-slot:[`item.action`]="props">
                        <div
                          v-if="props"
                          style="
                            display: flex;
                            align-items: center;
                            gap: 5%;
                            flex-wrap: wrap;
                          "
                        >
                          <v-btn
                            rounded
                            variant="outlined"
                            :color="btnColor"
                            width="100px"
                            @click.stop="viewDocument(props.item)"
                            >View</v-btn
                          >
                          <v-icon
                            class="mr-3"
                            @click.stop="deleteAttachmentTemp(props.item)"
                            >mdi-window-close</v-icon
                          >
                          <!-- <v-btn
                                rounded
                                variant="outlined"
                                :color="primaryColor"
                                width="100px"
                                
                                @click.stop="deleteAttachmentTemp(props.item)"
                                >Delete</v-btn
                              > -->
                        </div>
                      </template>
                    </v-data-table>
                  </div>
                  <!-- <input
                    type="file"
                    ref="existAdditionalDocUpload"
                    accept="application/pdf,image/jpg,image/jpeg,image/png"
                    style="display: none"
                    @change="(event) => handleFileUpload(event)"
                  /> -->
                  <input
                    ref="fileInputAddDocument"
                    type="file"
                    style="display: none"
                    @change="onFileChange"
                  />
                  <!-- <v-row class="rowContainerWrapper">
                    <v-col>
                      <div
                        class="py-0 text-center upload-area"
                        style="
                          height: 100px;
                          border: 4px dashed black;
                          border-radius: 10px;
                          background-color: white;
                        "
                      >
                        <div
                          class="file-drop-area"
                          style="
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100%;
                          "
                          :class="{ dragging: dragging }"
                          @dragover.prevent="onDragOver"
                          @dragleave.prevent="onDragLeave"
                          @drop.prevent="onDrop"
                        >
                          <v-progress-circular
                            v-if="loading"
                            size="60"
                            color="#0b7a89"
                            indeterminate
                          ></v-progress-circular>

                          <div
                            v-else-if="!loading && url"
                            style="
                              display: flex;
                              flex-direction: column;
                              align-items: center;
                              flex: 1 0 auto;
                            "
                          >
                            <v-img
                              width="100"
                              v-if="file && file.type == 'application/pdf'"
                              src="@/assets/PdfFileIcon.png"
                            >
                            </v-img>
                            <v-img
                              width="100"
                              v-else-if="
                                file &&
                                (file.type == 'image/png' ||
                                  file.type == 'image/jpg' ||
                                  file.type == 'image/jpeg')
                              "
                              :src="url"
                            >
                            </v-img>
                            <div
                              class="mt-2"
                              style="
                                display: flex;
                                gap: 3%;
                                align-items: center;
                                justify-content: center;
                                width: 100%;
                              "
                            >
                              {{ file ? file.name : "---" }}
                              <div
                                style="
                                  background-color: #b12721de;
                                  border-radius: 50px;
                                "
                              >
                                <v-icon
                                  @click="removeFile"
                                  size="20"
                                  :color="'white'"
                                  >mdi-close</v-icon
                                >
                              </div>
                            </div>
                          </div>
                          <div
                            v-if="url == ''"
                            class="drop-message"
                            style="
                              display: flex;
                              flex-direction: column;
                              align-items: center;
                            "
                          >
                            <v-icon size="30"> mdi-upload </v-icon>
                            <p>Drag and drop files here</p>
                            <v-btn
                              variant="outlined"
                              :color="btnColor"
                              width="200px"
                              style="background-color: white"
                              @click="selectFiles"
                              >Browse</v-btn
                            >
                            <input
                              ref="fileInputAddDocument"
                              type="file"
                              style="display: none"
                              @change="onFileChange"
                            />
                          </div>
                        </div>
                      </div>
                    </v-col>
                  </v-row> -->
                </v-col>
              </v-row>
              <v-row
                v-if="promotionObj.promotionType == 'Social Media'"
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col class="pa-0 pr-2" cols="5"> Link </v-col>
                <v-col class="pa-0 pl-2" cols="7">
                  <v-text-field
                    :readonly="this.promotionObj.status === 'Published'"
                    hide-details
                    variant="outlined"
                    v-model="promotionObj.adContent.link"
                    type="text"
                    density="compact"
                  >
                  </v-text-field>
                </v-col>
              </v-row>
              <v-row
                class="rowContainerWrapper py-1"
                style="display: flex; align-items: center"
              >
                <v-col
                  class="pa-0 pr-2 pt-3"
                  cols="12"
                  style="font-weight: bold"
                >
                  Final Advertisement Image
                  <v-icon
                    class="mr-3"
                    style="color: #556b78"
                    @click="selectFinalImage"
                    >mdi-upload</v-icon
                  >
                  <input
                              ref="fileInputAddFinalImage"
                              type="file"
                              style="display: none"
                              @change="onFinalImageChange"
                            />
                </v-col>
                <v-col class="pa-0 pl-0" cols="12">
                  <v-row class="rowContainerWrapper">
                    <v-col>
                      <div
                        class="py-0 text-center upload-area"
                        style="
                          height: 300px;
                          border: 4px dashed black;
                          border-radius: 10px;
                          background-color: white;
                        "
                      >
                        <div
                          class="file-drop-area"
                          style="
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            height: 100%;
                          "
                          :class="{ dragging: dragging }"
                          @dragover.prevent="onDragOver"
                          @dragleave.prevent="onDragLeave"
                          @drop.prevent="onDrop"
                        >
                          <v-progress-circular
                            v-if="loading"
                            size="60"
                            color="#0b7a89"
                            indeterminate
                          ></v-progress-circular>

                          <div
                            v-else-if="!loading && promotionObj.finalAdImage"
                            style="
                              display: flex;
                              flex-direction: column;
                              align-items: center;
                              flex: 1 0 auto;
                            "
                          >
                            <v-data-table
                              style="
                                flex: 1 0 auto;
                                overflow-y: auto;
                                height: 200px;
                              "
                              :headers="finalImageTableHeaders"
                              :loading="loading"
                              :items="finalImage"
                              :fixed-header="true"
                              item-value="adGroupID"
                              :items-per-page="itemsPerPage"
                              class="custom-table"
                              @click:row="selectedRow"
                              hide-default-footer
                              hide-default-header
                            >
                              <template v-slot:[`item.name`]="props">
                                <v-img
                                  width="50"
                                  v-if="
                                    props.item.status == 'NEW' &&
                                    props.item.received == false
                                  "
                                  src="@/assets/img/emptyDocIcon.svg"
                                ></v-img>
                                <v-img
                                  width="50"
                                  v-else-if="props.item.mediaType == 'pdf'"
                                  src="@/assets/img/pdfIcon.svg"
                                ></v-img>
                                <v-img
                                  width="50"
                                  v-else-if="props.item.mediaType == 'image'"
                                  src="@/assets/img/docIcon.svg"
                                ></v-img>
                              </template>
                              <template v-slot:[`item.action`]="props">
                                <div
                                  v-if="props"
                                  style="
                                    display: flex;
                                    align-items: center;
                                    gap: 5%;
                                    flex-wrap: wrap;
                                  "
                                >
                                  <v-btn
                                    rounded
                                    variant="outlined"
                                    :color="btnColor"
                                    width="100px"
                                    @click.stop="viewDocument(props.item)"
                                    >View</v-btn
                                  >
                                  <v-icon
                                    class="mr-3"
                                    @click.stop="removeFinalImage(props.item)"
                                    >mdi-window-close</v-icon
                                  >
                                  <!-- <v-btn
                                rounded
                                variant="outlined"
                                :color="primaryColor"
                                width="100px"
                                
                                @click.stop="deleteAttachmentTemp(props.item)"
                                >Delete</v-btn
                              > -->
                                </div>
                              </template>
                            </v-data-table>
                            <!-- <v-img
                              width="100"
                              v-if="file && file.type == 'application/pdf'"
                              src="@/assets/PdfFileIcon.png"
                            >
                            </v-img>
                            <v-img
                              width="100"
                              v-else-if="
                                file &&
                                (file.type == 'image/png' ||
                                  file.type == 'image/jpg' ||
                                  file.type == 'image/jpeg')
                              "
                              :src="url"
                            >
                            </v-img>
                            <div
                              class="mt-2"
                              style="
                                display: flex;
                                gap: 3%;
                                align-items: center;
                                justify-content: center;
                                width: 100%;
                              "
                            >
                              {{ file ? file.name : "---" }}
                              <div
                                style="
                                  background-color: #b12721de;
                                  border-radius: 50px;
                                "
                              >
                                <v-icon
                                  @click="removeFile"
                                  size="20"
                                  :color="'white'"
                                  >mdi-close</v-icon
                                >
                              </div>
                            </div> -->
                          </div>
                          <div
                            v-if="!promotionObj.finalAdImage"
                            class="drop-message"
                            style="
                              display: flex;
                              flex-direction: column;
                              align-items: center;
                            "
                          >
                            <v-icon size="60"> mdi-upload </v-icon>
                            <p>Drag and drop files here</p>
                            <!-- <v-btn
                              variant="outlined"
                              :color="btnColor"
                              width="200px"
                              style="background-color: white"
                              @click="selectFinalImage"
                              >Browse</v-btn
                            >
                            <input
                              ref="fileInputAddFinalImage"
                              type="file"
                              style="display: none"
                              @change="onFinalImageChange"
                            /> -->
                          </div>
                        </div>
                      </div>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="6">
              <v-row
                class="rowContainerWrapper pb-2"
                style="align-items: center"
              >
                <div style="font-weight: bold" class="py-0">
                  Ad Publishing State
                </div>
                <v-spacer></v-spacer>
                <v-btn
                  @click="publishPromotion"
                  :disabled="item.status == 'Published'"
                  style="color: #556b78; font-weight: bold"
                >
                  {{ item.status != "Published" ? "Publish" : "Published" }}
                </v-btn>
                <v-spacer></v-spacer>
              </v-row>
              <div v-if="item.status == 'Published'">
                <div style="font-weight: bold" class="py-0">Re-publish</div>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="5"> Description </v-col>
                  <v-col class="pa-0 pl-2" cols="7">
                    <v-textarea
                      placeholder="Ad description"
                      v-model="republishObj.description"
                      density="compact"
                      rows="2"
                      variant="outlined"
                      bg-color="white"
                      hide-details
                    ></v-textarea>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="5"> Set Date </v-col>
                  <v-col class="pa-0 pl-2" cols="7">
                    <v-date-input
                      v-model="republishObj.republishDate"
                      label="Select a date"
                      prepend-icon=""
                      variant="outlined"
                      density="compact"
                      append-inner-icon="$calendar"
                      hide-details
                      :hide-actions="true"
                      style="border-radius: 5px"
                    ></v-date-input>
                  </v-col>
                </v-row>
                <v-row
                  class="rowContainerWrapper py-1"
                  style="display: flex; align-items: center"
                >
                  <v-col class="pa-0 pr-2" cols="5"> Publishing Cost </v-col>
                  <v-col class="pa-0 pl-2" cols="7">
                    <v-text-field
                      hide-details
                      variant="outlined"
                      v-model.number="republishObj.publisingCost"
                      type="number"
                      density="compact"
                    >
                    </v-text-field>
                  </v-col>
                </v-row>
              </div>
            </v-col>
          </v-row>
        </div>
      </v-col>
    </v-row>
  </v-form>
  <ImageViewerDialog
    :title="'View Image'"
    :viewItem="viewItem"
    :showDialog="showImageDialog"
    @close-dialog="closeImageDialog"
  />
  <PdfViewerDialog
    :title="'View PDF'"
    :viewItem="viewItem"
    :showDialog="showPdfDialog"
    @close-dialog="closePdfDialog"
  />
</template>

<script>
import ColorVariables from "@/assets/styles/color-variables.scss?vue&type=style&index=0&lang=scss&module=1";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import { mapActions } from "vuex";
//import globals from "@/globals";
import CommonFunctions from "@/commons/CommonFunctions";
//import { PropertyTypeEnums } from "@/commons/enums";
import { PropertyStatusEnums, ShareInterestStatusEnums } from "@/commons/enums";
import { DateTime } from "luxon";
import ImageViewerDialog from "@/components/mediaViewers/ImageViewerDialog.vue";
import PdfViewerDialog from "@/components/mediaViewers/PdfViewerDialog.vue";

export default {
  data() {
    return {
      PropertyStatusEnums,
      ShareInterestStatusEnums,
      primaryBtnColor: ColorVariables.mainTxtColor,
      btnColor: ColorVariables.btnTxtColor,
      republishObj: {
        description: "",
        republishDate: null,
        publisingCost: 0.0,
      },
      promotionObj: {
        promotionId: null,
        promotionType: "Paper Advertisement",
        paperName: "",
        siteName: "",
        platformName: "",
        quantity: 0,
        publishDate: null,
        publishTime: null,
        adSize: "",
        designCost: 0.0,
        publisingCost: 0.0,
        adContent: {
          text: "",
          attachments: [],
        },
        finalAdImage: null,
        status: "",
      },
      id: "",

      items: [],
      drawerNewDocument: false,
      dragging: false,
      loading: false,
      documentName: "",
      documentId: "",
      description: "",
      file: null,
      url: "",
      finalImageFile: null,
      finalImageUrl: "",
      detailObj: {},
      attachments: [],
      attachmentsTableHeaders: [
        {
          title: "Name",
          key: "name",
          width: "5px",
        },
        {
          title: "Media Type",
          key: "mediaType",
        },
        {
          title: "",
          key: "action",
        },
      ],
      finalImage: [],
      finalImageTableHeaders: [
        {
          title: "Name",
          key: "name",
          width: "5px",
        },
        {
          title: "Media Type",
          key: "mediaType",
        },
        {
          title: "",
          key: "action",
        },
      ],
      deletedAttachments: [],
      showPdfDialog: false,
      showImageDialog: false,
      viewItem: {},
    };
  },
  props: {
    item: Object,
    selectedTab: String,
    pid: String,
  },
  computed: {
    domainUrl() {
      // Combine protocol and host from window.location
      return `${window.location.protocol}//${window.location.host}`;
    },
  },
  watch: {
    selectedTab: function (val) {
      if (val && val == this.item.promotionId) {
        // this.getBuyerRequirement();
        // this.getBuyerRequirementShareList();
      }
    },
    promotionObj: function (val) {
      if (val && val == this.item.promotionId) {
        this.promotionObj = this.item;
        this.promotionObj.publishDate =
          this.item.publishDate != 0 ? new Date(this.item.publishDate) : null;
        //this.getPromotion();
        // this.getBuyerRequirement();
        // this.getBuyerRequirementShareList();
      }
    },
    // pid: function (val) {
    //   if (Object.keys(val).length > 0) {
    //     this.update();
    //   }
    // },
  },
  components: {
    PdfViewerDialog,
    ImageViewerDialog,
  },
  emits: ["addButtonDisable", "updatePromotionsList"],
  created() {
    this.promotionObj = this.item;
    this.promotionObj.publishDate =
      this.item.publishDate != 0 ? new Date(this.item.publishDate) : null;
    if(this.item.promotionId != 1){
      this.getPromotion();
    }
    
  },
  mounted() {
    // EventBus.on(
    //   "close-property-detail-navigation-drawer",
    //   this.closeNavigationDrawer
    // );
    // EventBus.on("refresh-after-share-child-component", this.refresh);
  },
  beforeUnmount() {
    // EventBus.off(
    //   "close-property-detail-navigation-drawer",
    //   this.closeNavigationDrawer
    // );
    // EventBus.off("refresh-after-share-child-component", this.refresh);
  },
  methods: {
    ...mapActions(["setProcessing"]),
    actionButtonClicked() {
      if (this.item.promotionId != 1) {
        if (this.item.status == "Published") {
          this.rePublishPromotion();
        } else {
          this.update();
        }
      } else {
        this.save();
      }
    },
    save() {
      if (this.$refs.formPromotion.validate()) {
        this.setProcessing(true);
        this.promotionObj.adContent.attachments = this.attachments;
        this.promotionObj.finalAdImage = this.finalImage[0];
        const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
        this.promotionObj.publishDate = dateEpoch;

        const today = new Date().toISOString().split("T")[0];
        const timeEpoch = new Date(
          `${today}T${this.promotionObj.publishTime}`
        ).getTime();
        this.promotionObj.publishTime = timeEpoch;
        const options = {
          data: this.promotionObj,
          id: this.pid,
        };

        Service.createPromotion(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion created!", true);
            this.$emit("addButtonDisable"),
              this.$emit("updatePromotionsList"),
              this.deletedAttachments.forEach((element) => {
              this.deleteDocument(element);
            });
            //this.getPromotion();
              this.setProcessing(false);
          },
          (err) => {
            console.log(err);
            this.setProcessing(false);
          }
        );
      }
    },

    update() {
      //console.log("final image documentId",this.documentId);
      if (this.$refs.formPromotion.validate()) {
        this.setProcessing(true);
        //console.log("final image documentId",this.documentId);
        //this.promotionObj.finalAdImage.documentId = this.documentId;

        // this.promotionObj.adContent.attachments.push({
        //   documentId: this.documentId,
        // });
        this.promotionObj.adContent.attachments = this.attachments;
        this.promotionObj.finalAdImage = this.finalImage[0];

        const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
        this.promotionObj.publishDate = dateEpoch;
        const today = new Date().toISOString().split("T")[0];
        const timeEpoch = new Date(
          `${today}T${this.promotionObj.publishTime}`
        ).getTime();
        this.promotionObj.publishTime = timeEpoch;
        const options = {
          data: this.promotionObj,
          id: this.pid,
        };

        Service.updatePromotion(
          options,
          (response) => {
            console.log(response.data);
            this.Alert.success("Promotion updated!", true);
            this.$emit("updatePromotionsList"), this.setProcessing(false);
            this.deletedAttachments.forEach((element) => {
              this.deleteDocument(element);
            });
            this.getPromotion();
          },
          (error) => {
            console.log(error);
            EventBus.emit("showToast", {
              type: "error",
              message: error.response.data.fault.description,
              toastId: "00002",
            });
            this.setProcessing(false);
          }
        );
      }
    },

    publishPromotion() {
      var isRequiredFilled = false;
      switch (this.promotionObj.promotionType) {
        case "Paper Advertisement":
          if (
            this.promotionObj.paperName != "" &&
            this.promotionObj.publishDate != null &&
            this.promotionObj.adSize != "" &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Website Advertisement":
          if (
            this.promotionObj.siteName != "" &&
            this.promotionObj.publishDate != null &&
            this.promotionObj.adSize != "" &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Social Media":
          if (
            this.promotionObj.platformName != "" &&
            this.promotionObj.publishDate != null &&
            this.promotionObj.adSize != "" &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != "" &&
            this.promotionObj.adContent.link != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Onsite-Sign Board":
          if (
            this.promotionObj.adSize != "" &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Onsite-Banner":
          if (
            this.promotionObj.adSize != "" &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Onsite-Hoarding":
          if (
            this.promotionObj.adSize != "" &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "Brochure":
          if (
            this.promotionObj.adSize != "" &&
            this.promotionObj.quantity != 0 &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;
        case "E-flyer":
          if (
            this.promotionObj.publishDate != "" &&
            this.promotionObj.publishTime != "" &&
            this.promotionObj.designCost != 0.0 &&
            this.promotionObj.publisingCost != 0.0 &&
            this.promotionObj.adContent.text != ""
            // this.promotionObj.adContent.attachments != [] &&
            // this.promotionObj.finalAdImage.documentId != ""
          ) {
            isRequiredFilled = true;
          } else {
            this.Alert.success(
              "Please fill all required fields for the selected promotion type.!",
              true
            );
          }
          break;

        default:
          break;
      }
      if (this.$refs.formPromotion.validate() && isRequiredFilled) {
        this.setProcessing(true);
        const options = {
          data: this.promotionObj,
          id: this.pid,
          promotionId: this.item.promotionId,
        };

        Service.publishPromotion(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion published!", true);
            this.$emit("updatePromotionsList"), this.setProcessing(false);
          },
          (error) => {
            console.log(error);
            EventBus.emit("showToast", {
              type: "error",
              message: error.response.data.fault.description,
              toastId: "00002",
            });
            this.setProcessing(false);
          }
        );
      }
    },
    rePublishPromotion() {
      if (this.$refs.formPromotion.validate()) {
        this.setProcessing(true);
        const dateEpoch = new Date(this.republishObj.publishDate).getTime();
        this.republishObj.republishDate = dateEpoch;
        const options = {
          data: this.republishObj,
          id: this.pid,
          promotionId: this.item.promotionId,
        };

        Service.rePublishPromotion(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion republished!", true);
            this.$emit("updatePromotionsList"), this.setProcessing(false);
          },
          (error) => {
            console.log(error);
            EventBus.emit("showToast", {
              type: "error",
              message: error.response.data.fault.description,
              toastId: "00002",
            });
            this.setProcessing(false);
          }
        );
      }
    },

    cancel() {
      this.setProcessing(false);
      this.$emit("addButtonDisable"),
        this.$emit("updatePromotionsList"),
        this.setProcessing(false);
    },

    deletePromotion() {
      if (this.$refs.formPromotion.validate()) {
        this.setProcessing(true);
        const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
        this.promotionObj.publishDate = dateEpoch;

        const today = new Date().toISOString().split("T")[0];
        const timeEpoch = new Date(
          `${today}T${this.promotionObj.publishTime}`
        ).getTime();
        this.promotionObj.publishTime = timeEpoch;
        const options = {
          data: this.promotionObj,
          id: this.pid,
          promotionId: this.item.promotionId,
        };

        Service.deletePromotion(
          options,
          (res) => {
            console.log(res.data);
            this.Alert.success("Promotion deleted!", true);
            this.$emit("updatePromotionsList"), this.setProcessing(false);
          },
          (error) => {
            console.log(error);
            EventBus.emit("showToast", {
              type: "error",
              message: error.response.data.fault.description,
              toastId: "00002",
            });
            this.setProcessing(false);
          }
        );
      }
    },

    getPromotion() {
      //this.setProcessing(true);
      const dateEpoch = new Date(this.promotionObj.publishDate).getTime();
      this.promotionObj.publishDate = dateEpoch;

      const today = new Date().toISOString().split("T")[0];
      const timeEpoch = new Date(
        `${today}T${this.promotionObj.publishTime}`
      ).getTime();
      this.promotionObj.publishTime = timeEpoch;

      const options = {
        data: this.item,
        id: this.pid,
        promotionId: this.item.promotionId,
      };

      Service.getPromotion(
        options,
        (res) => {
          console.log(res.data);
          this.promotionObj = res.data;
          this.promotionObj.publishDate =
            this.item.publishDate != 0 ? new Date(this.item.publishDate) : null;
          this.attachments = this.promotionObj.adContent.attachments;
          this.finalImage.push(this.promotionObj.finalAdImage);
          //this.finalImage = this.promotionObj.finalAdImage;
        },
        (error) => {
          console.log(error);
          EventBus.emit("showToast", {
            type: "error",
            message: error.response.data.fault.description,
            toastId: "00002",
          });
          this.setProcessing(false);
        }
      );
    },

    setCurrentTime() {
      // If actionTime is empty, set it to current time
      if (!this.actionTime) {
        // Get current time in Asia/Kolkata timezone
        const now = DateTime.now().setZone("Asia/Kolkata");
        // Format as 'YYYY-MM-DDTHH:mm' for datetime-local input
        this.actionTime = now.toFormat("yyyy-MM-dd'T'HH:mm");
      }
    },

    updationDone(items) {
      this.detailObj.attachedPhotos = items;
    },
    addDocument() {
      if (this.documentName && this.description) this.createDocument(this.file);
      else this.Alert.error("Document is required!", true);
    },
    removeFile() {
      this.file = null;
      this.url = "";
    },

    onDragOver() {
      this.dragging = true;
    },
    onDragLeave() {
      this.dragging = false;
    },
    onDrop(e) {
      this.dragging = false;
      this.loading = true;
      const droppedFiles = e.target.files || e.dataTransfer.files;
      if (!droppedFiles.length) return;
      const element = droppedFiles[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROPERTY_DOCUMENT")) {
          this.file = element;
          this.url = URL.createObjectURL(element);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, application/pdf )",
            true
          );
        }
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddFinalImage.value = null;
    },
    selectFiles() {
      // console.log("Select file");
      this.$refs.fileInputAddDocument.click();
    },
    selectFinalImage() {
      // console.log("Select file");
      this.$refs.fileInputAddFinalImage.click();
    },
    async onFileChange(e) {
      this.loading = true;
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROMOTION_DOCUMENT")) {
          this.file = element;
          this.url = URL.createObjectURL(element);
          this.createDocument(this.file);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, application/pdf )",
            true
          );
        }

        this.loading = false;
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddDocument.value = null;
    },
    async onFinalImageChange(e) {
      this.loading = true;
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (CommonFunctions.isAllowedMediaType(element, "PROMOTION_DOCUMENT")) {
          this.finalImageFile = element;
          this.finalImageUrl = URL.createObjectURL(element);
          this.addFinalImage(this.file);
        } else {
          this.Alert.error(
            "Only support for ( image/png, image/jpg, image/jpeg, application/pdf )",
            true
          );
        }

        this.loading = false;
      };
      reader.readAsDataURL(element);
      this.$refs.fileInputAddFinalImage.value = null;
    },
    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    resetData() {
      this.drawerNewDocument = false;
      this.documentName = "";
      this.description = "";
      this.file = null;
      this.url = "";
      this.detailObj = {};
    },
    deleteAttachmentTemp(item) {
      //filter using document id
      //remove from temp array
      this.attachments = this.attachments.filter(
        (attachment) => attachment.documentId !== item.documentId
      );
      this.deletedAttachments.push(item);
    },
    createDocument(file) {
      this.setProcessing(true);
      let formData = new FormData();
      // formData.append("referenceId", this.detailObj.pid);
      // formData.append("name", this.documentName);
      // formData.append("description", this.description);
      console.log("Media type:", this.getMediaType(file));
      if (file) {
        formData.append("file", file);
        formData.append("mediaType", this.getMediaType(file));
      }
      formData.append("type", "_COMMON");

      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            this.Alert.success("Document added successfully!", false);
            this.documentId = response.data.documentId;
            this.attachments.push(response.data);
            //this.promotionObj.finalAdImage = response.data.documentId;
            console.log("event send", response.data);
            console.log("Got DocumentId", this.documentId);
            EventBus.emit("new-document-upload-data-emitted", response.data);
            this.setProcessing(false);
            //this.resetData();
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    deleteDocument(document) {
      this.setProcessing(true);
      const options = {
        id: document.documentId,
        data: {},
      };

      Service.deleteDocument(
        options,
        (res) => {
          if (res.status == 204) {
            this.Alert.success("Document deleted successfully!", false);
            this.items = this.items.filter((x) => x.documentId != options.id);
            console.log("items: ", this.items);
            EventBus.emit(
              "transfer-document-updation-details-to-other-property-detail-component",
              this.items
            );
            this.setProcessing(false);
          }
        },
        (err) => {
          console.log(err);
          this.setProcessing(false);
          this.Alert.error(
            err.response
              ? err.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    addFinalImage(file) {
      this.setProcessing(true);
      let formData = new FormData();
      // formData.append("referenceId", this.detailObj.pid);
      // formData.append("name", this.documentName);
      // formData.append("description", this.description);
      console.log("Media type:", this.getMediaType(file));
      if (file) {
        formData.append("file", file);
        formData.append("mediaType", this.getMediaType(file));
      }
      formData.append("type", "_COMMON");

      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            this.Alert.success("Document added successfully!", false);
            //this.documentId = response.data.documentId;
            this.finalImage.push(response.data);
            this.promotionObj.finalAdImage = response.data;
            //this.promotionObj.finalAdImage = response.data.documentId;
            console.log("event send", response.data.documentId);
            console.log("Got DocumentId", this.documentId);
            EventBus.emit("new-document-upload-data-emitted", response.data);
            this.setProcessing(false);
            //this.resetData();
          }
        },
        (error) => {
          this.setProcessing(false);
          this.Alert.error(
            error.response
              ? error.response.data.fault.description
              : "Something went wrong !",
            true
          );
        }
      );
    },
    removeFinalImage(item) {
      //filter using document id
      //remove from temp array
      this.finalImage = [];
      this.deletedAttachments.push(item);
    },
    viewDocument(item) {
      this.viewItem = item;
      if (item.mediaType == "image") {
        this.showImageDialog = true;
      } else if (item.mediaType == "pdf") {
        this.showPdfDialog = true;
      }
    },
    closeImageDialog() {
      this.showImageDialog = false;
      this.viewItem = {};
    },
    closePdfDialog() {
      this.showPdfDialog = false;
      this.viewItem = {};
    },
  },
};
</script>

<style scoped>
.Header {
  font-size: 24px;
  font-weight: bold;
}

.info-header {
  font-size: 12px;
  font-weight: bold;
}

.info-text {
  font-size: 14px;
}

.advertisement-note {
  background-color: rgb(252, 200, 69);
  padding: 5px;
}
</style>

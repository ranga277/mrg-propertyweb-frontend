<template>
  <div
    v-if="activeTab === tabType.COMMUNICATION_TRAIL"
    style="display: flex; flex-direction: column; flex: 1 0 auto"
  >
    <v-row class="rowContainerWrapper" style="display: flex; flex: 1 0 auto">
      <!-- change the Communication Trail card -->
      <v-col
        cols="4"
        class="pl-0 pr-1"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <v-card class="mb-4" elevation="2" style="border-radius: 15px">
          <v-card-title
            class="d-flex justify-space-between align-center"
            style="background-color: #eae0d5"
          >
            <div>
              <v-icon color="grey mr-2">mdi-file-document</v-icon>
              <span>Communication Trail</span>
            </div>

            <v-btn
              v-if="
                selectedCommunicationTrailEntry != null &&
                newCommunicationTrailEntry == null &&
                !updatedOn
              "
              @click="addNewCommunicationTrailEntry()"
              size="25"
              class="rounded-lg"
            >
              <v-icon color="grey-1">mdi-plus</v-icon>
            </v-btn>
          </v-card-title>
        </v-card>
        <v-card
          outlined
          class="px-0 py-0"
          style="flex: 1 0 auto; overflow-y: auto; height: 100px"
        >
          <template
            v-for="(data, actionAt) in communicationTrailData"
            :key="actionAt"
          >
            <div
              style="border: 1px solid #ccc; padding: 20px; border-radius: 5px"
            >
              <v-row>
                <v-col cols="12">
                  <strong>{{ actionAt }}</strong>
                </v-col>
              </v-row>

              <v-row
                class="align-top mb-3"
                :style="{
                  backgroundColor:
                    selectedCommunicationTrailEntry === item
                      ? '#E3F2FD'
                      : '#F9FAFC',
                }"
                v-for="(item, index) in data"
                :key="index"
                @click="
                  selectedCommunicationTrailEntry = item;
                  newCommunicationTrailEntry = null;
                  updatedOn = false;
                  this.attachments = [];
                "
              >
                <v-col cols="12">
                  <v-row
                    class="d-flex align-center justify-space-between ma-1"
                    no-gutters
                  >
                    <v-col
                      cols="auto"
                      style="display: flex; align-items: center; gap: 4px"
                    >
                      <!-- <v-chip color="red lighten-4" text-color="red darken-2">{{
                        item.type
                      }}</v-chip> -->
                      <p style="color: red">{{ item.type }} :</p>
                    </v-col>
                    <v-col cols="auto" class="ml-3">{{ item.ownerName }}</v-col>

                    <v-col cols="auto" class="d-flex flex-column ml-auto">
                      <!-- Top Row -->
                      <v-row no-gutters>
                        <div
                          v-for="(count, mediaType) in groupAttachments(
                            item.attachments
                          )"
                          :key="mediaType"
                        >
                          <v-badge
                            v-if="count > 0"
                            :value="count"
                            color="white"
                            overlap
                            bottom
                            right
                          >
                            <template v-slot:badge>
                              <span
                                style="font-size: 12px; font-weight: bold"
                                >{{ count }}</span
                              >
                            </template>
                            <v-icon color="green" size="32px">
                              {{
                                mediaType === "audio"
                                  ? "mdi-headphones"
                                  : mediaType === "image"
                                  ? "mdi-image"
                                  : "mdi-link-variant"
                              }}
                            </v-icon>
                          </v-badge>
                        </div>
                      </v-row>

                      <!-- Bottom Row (1 Positioned at Bottom) -->
                      <!-- 
                      <v-row class="d-flex align-center mt-1" style="font-size: x-small">
                  <lable style="font-size: x-small" >Created at</lable>
                  {{getReadableDateTime(item.createdAt).slice(0, -3)
                  }}</v-row> -->
                    </v-col>
                  </v-row>

                  <v-row class="d-flex align-center mb-2" no-gutters>
                    <v-col cols="auto">
                      <v-chip
                        color="amber lighten-4"
                        text-color="amber darken-2"
                        >{{ item.action }}</v-chip
                      >
                    </v-col>

                    <v-col cols="auto" class="ml-3">
                      {{ getReadableTime(item.actionAt).slice(0, -3) }}
                    </v-col>
                  </v-row>
                  <v-row no-gutters>
                    <v-col cols="auto" class="ml-3"
                      >{{
                        item.comment?.length > 40
                          ? item.comment.slice(0, 36) + " ..."
                          : item.comment
                      }}
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols="auto" class="d-flex flex-column ml-auto">
                  <!-- Top Row -->

                  <!-- <span style="font-size: x-small;">Created at</span> -->
                  <span style="font-size: 12px"
                    >Created at :
                    {{ getReadableDateTime(item.createdAt).slice(0, -3) }}</span
                  >

                  <!-- Bottom Row (1 Positioned at Bottom) -->

                  <!-- <v-row class="d-flex align-center mt-1" style="font-size: x-small">
         <lable style="font-size: x-small" >Created at</lable>
         {{getReadableDateTime(item.createdAt).slice(0, -3)
         }}</v-row> -->
                </v-col>
              </v-row>
            </div>
          </template>
        </v-card>
      </v-col>

      <!-- <div></div> -->

      <v-col
        cols="8"
        class="pl-1 pr-0"
        style="display: flex; flex-direction: column; flex: 1 0 auto"
      >
        <div
          class="pa-3"
          style="
            border: gainsboro solid 1px;
            flex: 1 0 auto;
            overflow-y: auto;
            height: 100px;
          "
        >
          <div
            v-if="
              selectedCommunicationTrailEntry != null &&
              newCommunicationTrailEntry == null
            "
          >
            <div v-if="!updatedOn">
              <span class="font-weight-black"> Preview </span>

              <div>
                <v-row class="d-flex align-start pa-0">
                  <v-col md="8">
                    <v-row class="d-flex align-center pa-0 ma-1">
                      <v-chip
                        color="red lighten-4 mr-1"
                        text-color="red darken-2"
                        >{{ selectedCommunicationTrailEntry.type }}</v-chip
                      >
                      <span>{{
                        selectedCommunicationTrailEntry.ownerName
                      }}</span>
                    </v-row>
                    <v-row class="d-flex align-center pa-0 ma-1">
                      <v-chip
                        color="amber lighten-4 mr-1"
                        text-color="amber darken-2"
                        >{{ selectedCommunicationTrailEntry.action }}</v-chip
                      >

                      <span>{{
                        getReadableDateTime(
                          selectedCommunicationTrailEntry.actionAt
                        )
                      }}</span>
                      <div style="margin-left: 100px">
                        {{ selectedCommunicationTrailEntry.comment }}
                      </div>
                    </v-row>
                  </v-col>

                  <v-col cols="2">
                    <v-btn
                      style="color: gray"
                      @click="(updatedOn = true), getEnrty()"
                      >Update Entry</v-btn
                    >
                  </v-col>
                  <v-col>
                    <v-btn style="color: red" @click="updatedOn = false"
                      >Delete Entry</v-btn
                    >
                  </v-col>
                </v-row>
              </div>
            </div>

            <div class="mt-1" v-if="updatedOn">
              <div class="font-weight-black">Update Entry</div>

              <div class="d-flex align-center justify-left pt-2">
                <v-btn
                  class="mx-1"
                  :class="
                    newEntryUserType == CommunicationTrailStateEnums.SELLER
                      ? 'selectedNewEntryUserType'
                      : ''
                  "
                  @click="
                    newEntryUserType = CommunicationTrailStateEnums.SELLER
                  "
                  >Seller</v-btn
                >
                <v-btn
                  class="mx-1"
                  @click="newEntryUserType = CommunicationTrailStateEnums.BUYER"
                  :class="
                    newEntryUserType == CommunicationTrailStateEnums.BUYER
                      ? 'selectedNewEntryUserType'
                      : ''
                  "
                  >Buyer</v-btn
                >
                <v-btn
                  class="mx-1"
                  @click="newEntryUserType = CommunicationTrailStateEnums.SELF"
                  :class="
                    newEntryUserType == CommunicationTrailStateEnums.SELF
                      ? 'selectedNewEntryUserType'
                      : ''
                  "
                  >Self</v-btn
                >
                <!-- <v-btn
              class="mx-2"
              @click="newEntryUserType = 'State Change'"
              :class="
                newEntryUserType == 'State Change'
                  ? 'selectedNewEntryUserType'
                  : ''
              "
              >State Change</v-btn
            > -->
              </div>
              <div v-if="newEntryUserType != 'State Change'">
                <v-row class="d-flex align-cente mt-4">
                  <v-col cols="6" class="ma-0 pr-0 no-gutters">
                    <div class="d-flex" v-if="newEntryUserType === 'Buyer'">
                      <v-chip
                        color="blue lighten-4 mb-1 mr-2"
                        text-color="red darken-2"
                        v-if="newEntryUserType === 'Buyer'"
                      >
                        Buyer
                      </v-chip>
                      <v-combobox
                        v-model="selectedBuyerId"
                        :items="buyerList"
                        label="Select Buyer"
                        class="mr-2"
                        style="width: 250px"
                        item-value="buyerId"
                        item-title="displayText"
                        @click="getPopertiBuyerList"
                      ></v-combobox>
                    </div>

                    <div class="d-flex" v-if="newEntryUserType === 'Seller'">
                      <v-chip
                        color="red lighten-4 mb-1 mr-2"
                        text-color="red darken-2"
                      >
                        Seller
                      </v-chip>
                    </div>

                    <v-chip
                      color="blue lighten-4 ma-1"
                      text-color="red darken-2"
                      v-if="newEntryUserType === 'Self'"
                    >
                      Franchisee
                    </v-chip>
                  </v-col>
                </v-row>

                <AddAppoinment></AddAppoinment>

                <AddAction
                  :newEntryUserType="newEntryUserType"
                  :resetKey="resetKey"
                  :selectedCommunicationTrailEntry="
                    selectedCommunicationTrailEntry
                  "
                  EntryAction="UPDATE"
                />

                <h4 class="mt-6">Attachments</h4>

                <div class="d-flex align-center" style="margin-top: 10px">
                  <div class="mr-2">
                    <v-btn
                      @click="triggerFileInput('audioUploader')"
                      style="height: 40px; width: 40px"
                    >
                      <v-img
                        src="@/assets/img/communicationTrailAddAttachmentAudio.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                    <!-- <v-btn icon @click="triggerFileInput('audioUploader')">
                    <v-icon color="red" size="25">mdi-headphones</v-icon>
                  </v-btn> -->
                    <input
                      ref="audioUploader"
                      type="file"
                      accept="audio/*"
                      style="display: none"
                      @change="handleFileUpload($event, 'audio')"
                    />
                  </div>
                  <div class="mr-2">
                    <v-btn
                      @click="triggerFileInput('imageUploader')"
                      style="height: 40px; width: 40px"
                    >
                      <v-img
                        src="@/assets/img/communicationTrailAddAttachmentImage.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                    <!-- <v-btn icon @click="triggerFileInput('imageUploader')">
                    <v-icon color="red" size="25">mdi-image-multiple-outline</v-icon>
                  </v-btn> -->

                    <input
                      ref="imageUploader"
                      type="file"
                      accept="image/*"
                      multiple
                      style="display: none"
                      @change="handleFileUpload($event, 'image')"
                    />
                  </div>
                  <div class="mr-2">
                    <v-btn
                      @click="triggerFileInput('linkUploader')"
                      style="height: 40px; width: 40px"
                    >
                      <v-img
                        src="@/assets/img/communicationTrailAddAttachmentLink.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                    <!-- <v-btn icon @click="triggerFileInput('linkUploader')">
                    <v-icon color="red" size="25">mdi-link-variant</v-icon>
                  </v-btn> -->
                    <input
                      ref="linkUploader"
                      type="file"
                      accept=".url,.webloc"
                      style="display: none"
                      @change="handleFileUpload($event, 'link')"
                    />
                  </div>

                  <!-- <div class="pa-2 rounded-lg mt-2 ml-5" style="
  border: gainsboro solid 1px;
  min-height: 100px;
  width: 600px;
  font-size: 12px; ">
    Attachment will be uploaded here. Upload status can be seen in
    this area.
  </div>
   -->

                  <div
                    class="pa-2 rounded-lg mt-2 ml-5"
                    style="
                      border: gainsboro solid 1px;
                      min-height: 100px;
                      width: 600px;
                      font-size: 12px;
                    "
                  >
                    <div v-if="attachment == 'audio'">
                      <div v-for="audio in audios" :key="audio">
                        {{ audio }}
                      </div>
                    </div>
                    <div v-if="attachment == 'link'">
                      <div v-for="link in links" :key="link">
                        {{ link }}
                      </div>
                    </div>
                    <div v-if="attachment == 'image'">
                      <v-row>
                        <v-col
                          v-for="(document, index) in attachments"
                          :key="index"
                          cols="2"
                          class="position-relative"
                        >
                          <v-btn
                            icon
                            size="small"
                            class="position-absolute top-1 right-0"
                            @click="removeAttachment(index)"
                            style="z-index: 1; width: 25px; height: 25px"
                          >
                            <v-icon>mdi-close</v-icon>
                          </v-btn>
                          <v-img
                            :src="getMedia(document.documentId, true)"
                            aspect-ratio="1.5"
                            class="rounded-lg"
                          >
                          </v-img>
                        </v-col>
                      </v-row>
                    </div>
                  </div>
                </div>

                <div>
                  <v-btn class="mt-2" @click="handleUpdate"> Update</v-btn>
                </div>
              </div>
            </div>

            <div v-if="!updatedOn">
              <span class="font-weight-black text-caption">Attachments</span>

              <div v-if="selectedCommunicationTrailEntry.attachments != null">
                <div class="d-flex align-center">
                  <div>
                    <v-btn class="ma-1" @click="attachment = 'audio'">
                      <v-img
                        src="@/assets/img/audioAttahment.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                  </div>

                  <div>
                    <v-btn class="ma-1" @click="attachment = 'image'">
                      <v-img
                        src="@/assets/img/imageAttachment.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                  </div>

                  <div>
                    <v-btn class="ma-1" @click="attachment = 'link'">
                      <v-img
                        src="@/assets/img/linkAttachment.svg"
                        width="32"
                        height="32"
                        contain
                      />
                    </v-btn>
                  </div>
                </div>
              </div>
              <div v-else>
                <div>
                  <v-btn class="ma-1" @click="attachment = 'audio'">
                    <v-img
                      src="@/assets/img/audioAttahment.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                </div>

                <div>
                  <v-btn class="ma-1" @click="attachment = 'image'">
                    <v-img
                      src="@/assets/img/imageAttachment.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                </div>

                <div>
                  <v-btn class="ma-1" @click="attachment = 'link'">
                    <v-img
                      src="@/assets/img/linkAttachment.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                </div>
              </div>

              <div
                class="pa-2 rounded-lg mt-2 ml-5"
                style="
                  border: gainsboro solid 1px;
                  min-height: 100px;
                  width: 600px;
                  font-size: 12px;
                "
              >
                <!-- <div v-if="attachment == 'audio'">
                  <div v-for="audio in audios" :key="audio">
                    {{ audio }}
                  </div>
                </div>
                <div v-if="attachment == 'link'">
                  <div v-for="link in links" :key="link">
                    {{ link }}
                  </div>
                </div> -->
                <!-- <div v-if="attachment == 'image'"> -->
                <v-row>
                  <template
                    v-for="(
                      document, index
                    ) in selectedCommunicationTrailEntry.attachments"
                    :key="index"
                  >
                    <v-col
                      cols="2"
                      v-if="
                        attachment == 'image' && document.mediaType === 'image'
                      "
                    >
                      <v-img
                        :src="getMedia(document.documentId, true)"
                        aspect-ratio="1.5"
                        class="rounded-lg"
                        @click="
                          handleMediaPreview(document.documentId, 'image')
                        "
                      ></v-img>
                    </v-col>
                    <!-- Audio Thumbnails with Play Button -->
                    <v-col
                      cols="2"
                      v-if="
                        attachment == 'audio' && document.mediaType === 'audio'
                      "
                    >
                      <div
                        class="audio-thumbnail"
                        @click="
                          handleMediaPreview(document.documentId, 'audio')
                        "
                      >
                        <div class="audio-thumbnail-inner">
                          <v-icon size="48" class="audio-icon"
                            >mdi-play-circle</v-icon
                          >
                          <p>{{ document.name }}</p>
                        </div>
                      </div>
                    </v-col>
                  </template>
                </v-row>
                <!-- Popup (Modal) -->
                <v-dialog v-model="mediaPreviewDialog" max-width="1024">
                  <v-card>
                    <!-- Dialog Close Button -->
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn icon @click="mediaPreviewDialog = false">
                        <v-icon>mdi-close</v-icon>
                      </v-btn>
                    </v-card-actions>
                    <v-card-text class="d-flex justify-center">
                      <!-- Image Viewer -->
                      <img
                        v-if="selectedMedia.type === 'image'"
                        :src="selectedMedia.src"
                        alt="Full View"
                        style="max-width: 100%; height: auto"
                      />

                      <!-- Audio Player -->
                      <audio
                        v-else-if="selectedMedia.type === 'audio'"
                        ref="dialogAudioPlayer"
                        controls
                      >
                        <source :src="selectedMedia.src" type="audio/mp3" />
                        Your browser does not support the audio element.
                      </audio>
                    </v-card-text>
                  </v-card>
                </v-dialog>
                <!-- </div> -->
              </div>
            </div>
          </div>

          <div
            v-else-if="
              selectedCommunicationTrailEntry == null &&
              newCommunicationTrailEntry != null
            "
          >
            <!-- change New Entry -->
            <div class="font-weight-black">New Entry</div>
            <div class="d-flex align-center justify-left pt-2">
              <v-btn
                class="mx-1"
                :class="
                  newEntryUserType == CommunicationTrailStateEnums.SELLER
                    ? 'selectedNewEntryUserType'
                    : ''
                "
                @click="newEntryUserType = CommunicationTrailStateEnums.SELLER"
                >Seller</v-btn
              >
              <v-btn
                class="mx-1"
                @click="newEntryUserType = CommunicationTrailStateEnums.BUYER"
                :class="
                  newEntryUserType == CommunicationTrailStateEnums.BUYER
                    ? 'selectedNewEntryUserType'
                    : ''
                "
                >Buyer</v-btn
              >
              <v-btn
                class="mx-1"
                @click="newEntryUserType = CommunicationTrailStateEnums.SELF"
                :class="
                  newEntryUserType == CommunicationTrailStateEnums.SELF
                    ? 'selectedNewEntryUserType'
                    : ''
                "
                >Self</v-btn
              >
            </div>

            <div>
              <v-row class="d-flex align-cente mt-4">
                <!-- <v-col cols="2" class="ma-0 pr-0 no-gutters">
                <div>
                  <strong>21/10/2024</strong>
                </div>
              </v-col> -->

                <v-col cols="6" class="ma-0 pr-0 no-gutters">
                  <div class="d-flex" v-if="newEntryUserType === 'Buyer'">
                    <v-chip
                      color="blue lighten-4 mb-1 mr-2"
                      text-color="red darken-2"
                      v-if="newEntryUserType === 'Buyer'"
                    >
                      Buyer
                    </v-chip>
                    <!-- <v-combobox :items=buyerList class="mr-2" style="width: 250px"></v-combobox> -->
                    <v-combobox
                      v-model="selectedBuyerId"
                      :items="buyerList"
                      label="Select Buyer"
                      class="mr-2"
                      style="width: 250px"
                      item-value="buyerId"
                      item-title="displayText"
                    ></v-combobox>
                  </div>

                  <div class="d-flex" v-if="newEntryUserType === 'Seller'">
                    <v-chip
                      color="red lighten-4 mb-1 mr-2"
                      text-color="red darken-2"
                    >
                      Seller
                    </v-chip>
                    <strong>{{ this.propertyDetailObj.sellerName }}</strong>
                  </div>

                  <v-chip
                    color="blue lighten-4 ma-1"
                    text-color="red darken-2"
                    v-if="newEntryUserType === 'Self'"
                  >
                    Franchisee
                  </v-chip>
                </v-col>
              </v-row>
              <!-- Appointment -->

              <AddAppoinment></AddAppoinment>
              <!-- Add -->
              <AddAction
                :newEntryUserType="newEntryUserType"
                :resetKey="resetKey"
                EntryAction="ADD"
              />

              <!-- Attachments -->
              <h4 class="mt-6">Attachments</h4>

              <div class="d-flex align-center" style="margin-top: 10px">
                <div class="mr-2">
                  <v-btn
                    @click="triggerFileInput('audioUploader')"
                    style="height: 40px; width: 40px"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentAudio.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                  <!-- <v-btn icon @click="triggerFileInput('audioUploader')">
                    <v-icon color="red" size="25">mdi-headphones</v-icon>
                  </v-btn> -->
                  <input
                    ref="audioUploader"
                    type="file"
                    accept="audio/*"
                    multiple
                    style="display: none"
                    @change="handleFileUpload($event, 'audio')"
                  />
                </div>
                <div class="mr-2">
                  <v-btn
                    @click="triggerFileInput('imageUploader')"
                    multiple
                    style="height: 40px; width: 40px"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentImage.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                  <!-- <v-btn icon @click="triggerFileInput('imageUploader')">
                    <v-icon color="red" size="25">mdi-image-multiple-outline</v-icon>
                  </v-btn> -->
                  <input
                    ref="imageUploader"
                    type="file"
                    accept="image/*"
                    multiple
                    style="display: none"
                    @change="
                      handleFileUpload($event, 'image'), (attachment = 'image')
                    "
                  />
                </div>

                <div class="mr-2">
                  <v-btn
                    @click="triggerFileInput('linkUploader')"
                    multiple
                    style="height: 40px; width: 40px"
                  >
                    <v-img
                      src="@/assets/img/communicationTrailAddAttachmentLink.svg"
                      width="32"
                      height="32"
                      contain
                    />
                  </v-btn>
                  <!-- <v-btn icon @click="triggerFileInput('linkUploader')">
                    <v-icon color="red" size="25">mdi-link-variant</v-icon>
                  </v-btn> -->
                  <input
                    ref="linkUploader"
                    type="file"
                    accept=".url,.webloc"
                    style="display: none"
                    @change="handleFileUpload($event, 'link')"
                  />
                </div>

                <div
                  class="pa-2 rounded-lg mt-2 ml-5"
                  style="
                    border: gainsboro solid 1px;
                    min-height: 100px;
                    width: 600px;
                    font-size: 12px;
                  "
                >
                  <div v-if="attachment == 'audio'">
                    <div v-for="audio in audios" :key="audio">
                      {{ audio }}
                    </div>
                  </div>
                  <div v-if="attachment == 'link'">
                    <div v-for="link in links" :key="link">
                      {{ link }}
                    </div>
                  </div>
                  <div v-if="attachment == 'image'">
                    <v-row>
                      <v-col
                        v-for="(document, index) in attachments"
                        :key="index"
                        cols="2"
                        class="position-relative"
                      >
                        <v-btn
                          icon
                          size="small"
                          class="position-absolute top-1 right-0"
                          @click="removeAttachment(index)"
                          style="z-index: 1; width: 25px; height: 25px"
                        >
                          <v-icon>mdi-close</v-icon>
                        </v-btn>
                        <v-img
                          :src="getMedia(document.documentId, true)"
                          aspect-ratio="1.5"
                          class="rounded-lg"
                        >
                        </v-img>
                      </v-col>
                    </v-row>
                  </div>
                </div>
              </div>

              <div>
                <v-btn class="mt-2" @click="handleAdd" :disabled="!action">
                  Add</v-btn
                >
              </div>
            </div>
          </div>

          <div v-else>
            <div class="d-flex align-center justify-left pt-2">
              <v-btn
                class="mx-1"
                @click="
                  newEntryUserType = CommunicationTrailStateEnums.SELLER;
                  addNewCommunicationTrailEntry();
                "
                >Seller</v-btn
              >
              <v-btn
                class="mx-1"
                @click="
                  newEntryUserType = CommunicationTrailStateEnums.BUYER;
                  addNewCommunicationTrailEntry();
                "
                >Buyer</v-btn
              >
              <v-btn
                class="mx-1"
                @click="
                  newEntryUserType = CommunicationTrailStateEnums.SELF;
                  addNewCommunicationTrailEntry();
                "
                >Self</v-btn
              >
            </div>

            <div></div>
          </div>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";
import { CommunicationTrailStateEnums } from "@/commons/enums";
import CommonFunctions from "@/commons/CommonFunctions";
import { mapActions } from "vuex";
import AddAction from "./CommunicationTrail/AddAction.vue";
import AddAppoinment from "./CommunicationTrail/AddAppoinment.vue";

export default {
  components: {
    AddAction,
    AddAppoinment,
  },
  data() {
    return {
      CommunicationTrailStateEnums,
      communicationTrailData: [
        {
          communicationTrailId: "3b39a1a1-e7f8-46f9-b5ad-be06f13ce56a",
          type: "Seller",
          action: "Visit",
          text: "site visit 1",
          documents: [],
          createdAt: 1732095581,
          updatedAt: 0,
        },
        {
          communicationTrailId: "3b39a1a1-e7f8-46f9-b5ad-be06f13ce56a",
          type: "Seller",
          action: "Visit",
          text: "site visit 2",
          documents: [],
          createdAt: 1732095581,
          updatedAt: 0,
        },
        {
          communicationTrailId: "3b39a1a1-e7f8-46f9-b5ad-be06f13ce56a",
          type: "Seller",
          action: "Visit",
          text: "site visit 3",
          documents: [],
          createdAt: 1732095581,
          updatedAt: 0,
        },
      ],
      // images: [
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      //   "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      // ],
      links: ["link1", "link2", "link3"],
      audios: ["audio1", " audio2", " audio3"],
      attachment: "image",
      action: null,
      comment: "",
      actionTime: Math.floor(new Date().getTime() / 1000),
      selectedLocation: "",
      attachments: [],
      resetKey: 0,
      updatedOn: false,
      buyerList: [],
      selectedBuyerId: null,

      selectedCommunicationTrailEntry: null,
      newCommunicationTrailEntry: null,
      newEntryUserType: CommunicationTrailStateEnums.SELLER,

      buyers: [
        { name: "Rohan", phone: "0778866554" },
        { name: "Ravi", phone: "0771234567" },
      ],

      selectedBuyer: "0778866554",
      txtComments: "",
      currentDate: new Date().toISOString().slice(0, 10),
      currentTime: new Date().toISOString().slice(11, 16),
      mediaPreviewDialog: false,
      selectedMedia: { src: "", type: "image" },
    };
  },
  props: {
    activeTab: String,
    tabType: Object,
    propertyDetailObj: Object,
  },
  watch: {
    propertyDetailObj: function (val) {
      if (Object.keys(val).length > 0) {
        console.log("propertyDetailObj communication trail: ", val);
        this.clearDocumnts();
        this.getCommunicationTrailsCount();
      }
    },
  },

  computed: {
    // formattedComment(item) {
    //   const comment = item.comment || "";
    //   return comment.length > 50 ? comment.slice(0, 46) + "..." : comment;
    // },
  },

  created() {
    EventBus.on("actionEvent", this.handleAction);
    EventBus.on("commentSubmitted", this.handleComment);
    EventBus.on("actionTimeSubmitted", this.handleActionTime);
  },
  mounted() {
    this.newCommunicationTrailEntry = null;
    this.selectedCommunicationTrailEntry = null;
    this.attachments = [];
  },
  methods: {
    ...mapActions(["setProcessing"]),
    handleMediaPreview(docId, type) {
      this.selectedMedia.type = type;
      this.selectedMedia.src = this.getMedia(docId, false);
      if (type === "audio") {
        // Play the audio immediately when clicked
        this.$nextTick(() => {
          const audioElement = this.$refs.dialogAudioPlayer;
          if (audioElement) {
            audioElement.play();
          }
        });
      }
      this.mediaPreviewDialog = true;
    },
    groupAttachments(attachments) {
      if (!attachments || attachments.length === 0) {
        // Return an empty object if attachments is null/undefined or empty
        return {};
      }
      return attachments.reduce((acc, att) => {
        acc[att.mediaType] = (acc[att.mediaType] || 0) + 1;
        console.log(acc);
        return acc;
      }, {});
    },
    groupByActionAt(data) {
      const grouped = data.reduce((acc, item) => {
        const date = new Date(item.actionAt * 1000).toISOString().split("T")[0]; // Extract just the date part

        if (!acc[date]) {
          acc[date] = []; // Initialize an array if key doesn't exist
        }
        acc[date].push(item); // Add the current item to the group
        return acc;
      }, {});

      // Sort the objects inside each group by "createdAt"
      Object.keys(grouped).forEach((date) => {
        grouped[date].sort((a, b) => a.actionAt - b.actionAt);
      });

      // Sort the keys (dates) in descending order
      const sortedKeys = Object.keys(grouped).sort(
        (a, b) => new Date(b) - new Date(a)
      );

      // Rebuild the object with sorted keys
      const sortedGrouped = {};
      sortedKeys.forEach((key) => {
        sortedGrouped[key] = grouped[key];
      });

      return sortedGrouped;
    },

    getReadableDateTime(timestamp) {
      // const commonFunctions = new CommonFunctions();
      return CommonFunctions.getReadableDateTime(timestamp);
    },
    getReadableTime(timestamp) {
      return CommonFunctions.getReadableTime(timestamp);
    },
    addNewCommunicationTrailEntry() {
      this.selectedCommunicationTrailEntry = null;
      this.newCommunicationTrailEntry = {
        date: new Date(),
        message: `${CommunicationTrailStateEnums.PROMO} - 1`,
      };
    },

    triggerFileInput(refName) {
      this.$refs[refName].click();
    },
    // handleFileUpload(event, type) {
    //   const file = event.target.files[0];
    //   if (file) {
    //     console.log(`Uploaded ${type}:`, file);
    //     // Add your upload handling logic here
    //   }
    // },

    handleAdd() {
      this.createCommunicationTrail();
      this.clearDocumnts();
    },
    handleUpdate() {
      this.updateCommunicationTrail();
      this.clearDocumnts();
    },
    clearDocumnts() {
      this.selectedCommunicationTrailEntry = null;
      this.resetKey += 1;
      this.attachment = "image";
      this.action = null;
      this.comment = "";
      this.actionTime = Math.floor(new Date().getTime() / 1000);
      this.selectedLocation = "";
      this.attachments = [];
      this.newEntryUserType = CommunicationTrailStateEnums.SELLER;
      this.updatedOn = false;
      this.newCommunicationTrailEntry = null;
    },
    removeAttachment(index) {
      this.attachments.splice(index, 1);
    },

    handleAction(action) {
      this.action = action;
    },
    handleComment(comment) {
      this.comment = comment;
    },
    handleActionTime(actionTime) {
      this.actionTime = new Date(actionTime).getTime() / 1000;
      console.log(this.actionTime);
    },
    getEnrty() {
      this.attachments = this.selectedCommunicationTrailEntry.attachments;
      this.newEntryUserType = this.selectedCommunicationTrailEntry.type;
      this.action = { type: this.selectedCommunicationTrailEntry.type };
    },
    setPopertiBuyerList(data) {
      console.log(data);
    },

    getPopertiBuyerList() {
      console.log();

      const options = {
        id: this.propertyDetailObj.pid,
        data: {},
      };

      Service.getPopertiBuyerList(
        options,
        (response) => {
          this.buyerList = response.data.map((buyer) => ({
            buyerId: buyer.buyerId, // Ensure this matches the correct field for the unique ID
            displayText: `${buyer.fullName} - ${buyer.mobileNumber}`, // Combine full name and mobile number
          }));
          // this.buyerList = JSON.parse(JSON.stringify(response.data));
          console.log("@@@@@@@@@", this.buyerList);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
        }
      );
    },

    createCommunicationTrail() {
      this.setProcessing(true);
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: this.newEntryUserType,
          // ownerId: this.propertyDetailObj.sellerId,

          // ownerName: this.propertyDetailObj.sellerName,
          ownerId:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerId
              : this.newEntryUserType === "Buyer"
              ? this.selectedBuyerId.buyerId
              : "1234",
          ownerName:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerName
              : this.newEntryUserType === "Buyer"
              ? this.selectedBuyerId.displayText.split(" - ")[0]
              : "1234",
          action: this.action.type,
          comment: this.comment,
          actionAt: this.actionTime,
          attachments: this.attachments,

          //  [
          //   {
          //     documentId: "ad4d7dba-12db-49f4-a76b-46cbe5ee8cbf",
          //     referenceId: "AU_0000000004",
          //     name: "Plan",
          //     description: "Plan",
          //     type: "APARTMENT_SELL",
          //     accepted: false,
          //     received: false,
          //     sortIndex: 0
          //   }
          // ],
        },
      };
      console.log(options.data);
      this.setProcessing(false);

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.getCommunicationTrailsCount();
          this.setProcessing(false);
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
      this.clearDocumnts();
    },
    updateCommunicationTrail() {
      console.log(this.action.type);
      this.setProcessing(true);
      const options = {
        data: {
          communicationTrailId:
            this.selectedCommunicationTrailEntry.communicationTrailId,
          propertyId: this.propertyDetailObj.pid,
          type: this.newEntryUserType,
          ownerId:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerId
              : this.newEntryUserType === "Buyer"
              ? this.selectedBuyerId.buyerId
              : "1234",
          ownerName:
            this.newEntryUserType === "Seller"
              ? this.propertyDetailObj.sellerName
              : this.newEntryUserType === "Buyer"
              ? this.selectedBuyerId.displayText.split(" - ")[0]
              : "1234",
          action: this.action.type,
          comment: this.comment,
          actionAt: new Date(this.actionTime).getTime(),
          attachments: this.attachments,
        },
      };

      this.setProcessing(false);

      console.log(this.selectedCommunicationTrailEntry);

      Service.updateCommunicationTrail(
        options,
        (response) => {
          console.log(response);
          this.getCommunicationTrailsCount();
          this.setProcessing(false);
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
      this.clearDocumnts();
    },
    beforeUnmount() {
      EventBus.off("actionEvent", this.handleAction);
      EventBus.off("commentSubmitted", this.handleComment);
      EventBus.off("actionTimeSubmitted", this.handleActionTime);
    },

    //API calls

    getCommunicationTrailsCount() {
      const options = {
        data: {
          filterData: [
            {
              property: "propertyId",
              value: this.propertyDetailObj.pid,
              operator: "CONTAINS",
            },
          ],
        },
      };

      Service.getCommunicationTrailsCount(
        options,
        (response) => {
          this.getCommunicationTrailsList(response.data.count);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
        }
      );
    },

    getCommunicationTrailsList(totalCount) {
      const options = {
        data: {
          skip: 0,
          limit: totalCount,
          descending: false,
          filterData: [
            {
              property: "propertyId",
              value: this.propertyDetailObj.pid,
              operator: "CONTAINS",
            },
          ],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getCommunicationTrailsList(
        options,
        (response) => {
          this.communicationTrailData = this.groupByActionAt(response.data);
        },
        (error) => {
          EventBus.emit("showToast", {
            type: "error",
            message: error,
            toastId: "00001",
          });
          console.log("error", error);
        }
      );
    },

    // handleFileUpload(e, mediaType, type = "UPLOAD") {
    //   var files = e.target.files || e.dataTransfer.files;

    //   if (!files.length) return;
    //   const element = files[0];
    //   const reader = new FileReader();
    //   reader.onload = () => {
    //     // if (CommonFunctions.isAllowedMediaType(element, "IMAGE_DOCUMENT")) {
    //     if (type == "UPLOAD") this.uploadImage(element, mediaType);
    //     else if (type == "REPLACE") this.replaceImage(element, mediaType);
    //     // } else {
    //     //   this.Alert.error(
    //     //     "Only support for ( image/png, image/jpg, image/jpeg )",
    //     //     true
    //     //   );
    //     // }
    //   };
    //   reader.readAsDataURL(element);
    // },

    handleFileUpload(e, mediaType, type = "UPLOAD") {
      const files = Array.from(e.target.files || e.dataTransfer.files); // Convert FileList to Array

      if (!files.length) return;

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          // Add media type checks here if needed
          if (type === "UPLOAD") {
            this.uploadImage(file, mediaType);
          } else if (type === "REPLACE") {
            this.replaceImage(file, mediaType);
          }
        };
        reader.readAsDataURL(file);
      });

      // Reset the input so that re-selecting the same files triggers the change event again
      e.target.value = "";
    },

    getMediaType(file) {
      return CommonFunctions.getMediaType(file);
    },
    uploadImage(image, mediaType) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", "sample");
      formData.append("description", "sample description");
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", mediaType);
      }
      formData.append("type", "COM_TRAIL_DOC");
      const options = {
        data: formData,
      };
      Service.createDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();

            this.attachments.push(obj);
            console.log(this.attachments);
            this.setProcessing(false);
            obj = {};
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

    replaceImage(image) {
      this.setProcessing(true);
      let formData = new FormData();
      formData.append("name", "sample");
      formData.append("description", "sample description");
      if (image) {
        formData.append("file", image);
        formData.append("mediaType", this.getMediaType(image));
      }
      formData.append("type", "COM_TRAIL_DOC");
      const options = {
        data: formData,
      };
      Service.uploadForExistDocument(
        options,
        (response) => {
          if (response.status === 200) {
            var obj = response.data;
            const options = {
              isThumb: true,
              id: response.data.documentId,
            };
            obj.documentUrl =
              Service.getMedia(options) + "&random=" + Math.random();

            var index = this.documents.findIndex(
              (x) => x.documentId == options.id
            );
            if (index != -1) {
              this.documents[index].documentUrl = obj.documentUrl;
            }
            this.setProcessing(false);
            obj = {};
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

    getMedia(docId, isThumb) {
      const options = {
        isThumb: isThumb,
        id: docId,
      };

      return Service.getMedia(options) + "&random=" + Math.random();
    },
  },
};
</script>

<style scoped>
.selectedNewEntryUserType {
  background-color: cadetblue;
}
</style>
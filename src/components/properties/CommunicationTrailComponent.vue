<template>
  <div v-if="activeTab === tabType.COMMUNICATION_TRAIL">
    <div style="display: grid; grid-template-columns: 0.5fr 1fr; gap: 2px">
      <!-- <v-card>
        <div class="pa-3" style="border: gainsboro solid 1px">
          <div class="d-flex align-center justify-space-between">
            <div>
              <v-icon>mdi-text-box-outline</v-icon>
              <span>Communication Trail</span>
            </div>
            <div>
              <v-btn variant="flat" @click="addNewCommunicationTrailEntry"
                ><v-icon>mdi-plus</v-icon></v-btn
              >
            </div>
          </div>
          <div v-for="(item, index) in communicationTrailData" :key="index">
            <div
              @click="
                selectedCommunicationTrailEntry = item;
                newCommunicationTrailEntry = null;
              "
            >
              <div class="pa-3">
                <span>{{ item.date }}</span> ->
                <span>{{ item.message }}</span>
              </div>
            </div>
          </div>
        </div>
      </v-card> -->
      <!------------------------>
      <!-- Header Section -->

      <!-- change the Communication Trail card -->
      <v-card class="mb-4" elevation="2">
        <v-card-title
          class="d-flex justify-space-between align-center bg-brown-lighten-4"
        >
          <span>Communication Trail</span>

          <v-btn
            @click="addNewCommunicationTrailEntry"
            size="25"
            class="rounded-lg"
          >
            <v-icon color="grey-1">mdi-plus</v-icon>
          </v-btn>
        </v-card-title>
      </v-card>

      <div></div>

      <v-card outlined class="mb-4 px-4 py-3">
        <template
          v-for="(data, actionAt) in communicationTrailData"
          :key="actionAt"
        >
          <v-row>
            <v-col cols="12">
              <strong>{{ actionAt }}</strong>
            </v-col>
          </v-row>
          <!-- <v-row align="center">
          <v-col>
            <v-chip color="amber lighten-4" text-color="amber darken-2">
              State
            </v-chip>

            <strong label class="ma-1">Transaction pending</strong>
          </v-col>
        </v-row> -->
          <v-row
            class="align-top mb-3 bg-blue-lighten-5"
            v-for="(item, index) in data"
            :key="index"
            @click="
              selectedCommunicationTrailEntry = item;
              newCommunicationTrailEntry = null;
            "
          >
            <!-- <v-col cols="3">
            {{ getReadableDateTime(item.createdAt) }}
          </v-col> -->

            <v-col cols="10">
              <v-row class="d-flex align-center">
                <v-col
                  cols="auto"
                  style="display: flex; align-items: center; gap: 4px"
                >
                  <v-chip color="red lighten-4" text-color="red darken-2">{{
                    item.type
                  }}</v-chip>
                </v-col>
                <v-col cols="auto">{{ item.ownerName }}</v-col>
              </v-row>

              <v-row class="d-flex align-center">
                <v-col cols="auto">
                  <v-chip color="amber lighten-4" text-color="amber darken-2">{{
                    item.action
                  }}</v-chip>
                </v-col>
                <v-col cols="auto">
                  {{ getReadableTime(item.actionAt) }}
                </v-col>
                <v-col cols="auto">{{ item.comment }}</v-col>
              </v-row>
            </v-col>

            <v-col cols="auto" class="d-flex justify-end">
              <v-icon
                v-for="(count, mediaType) in groupAttachments(item.attachments)"
                :key="mediaType"
                color="green"
              >
                {{
                  mediaType === "audio"
                    ? "mdi-headphones"
                    : mediaType === "image"
                    ? "mdi-image"
                    : "mdi-link-variant"
                }}
                <span v-if="count > 1">({{ count }})</span>
              </v-icon>
            </v-col>
          </v-row>
        </template>
      </v-card>
      <div class="pa-3" style="border: gainsboro solid 1px">
        <div
          v-if="
            selectedCommunicationTrailEntry != null &&
            newCommunicationTrailEntry == null
          "
        >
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
                  <span>{{ selectedCommunicationTrailEntry.ownerName }}</span>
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
                  <div style="margin-left: 5px">
                    {{ selectedCommunicationTrailEntry.comment }}
                  </div>
                </v-row>
              </v-col>

              <v-col cols="2">
                <v-btn style="color: gray">Update Entry</v-btn>
              </v-col>
              <v-col>
                <v-btn style="color: red">Delete Entry</v-btn>
              </v-col>
            </v-row>

            <!-- <v-row style="margin-left: 110px">
              <v-col>
                <div
                  class="pa-2 rounded-lg"
                  style="border: gainsboro solid 1px; height: 100px"
                >
                  Attachment will be uploaded here. Upload status can be seen in
                  this area.
                </div>
              </v-col>
            </v-row> -->
          </div>

          <span class="font-weight-black text-caption">Attachments</span>

          <div class="d-flex align-center">
            <div>
              <v-btn size="45px" class="ma-1" @click="attachment = 'audio'">
                <v-icon class="mr-1" size="45">mdi-headphones </v-icon>
              </v-btn>
            </div>
            <v-btn size="45px" class="ma-1">
              <div>
                <v-icon class="mr-1" size="45" @click="attachment = 'image'"
                  >mdi-image-multiple-outline</v-icon
                >
              </div>
            </v-btn>
            <v-btn size="45px" class="ma-1">
              <div>
                <v-icon class="mr-1" size="45" @click="attachment = 'link'"
                  >mdi-link-variant</v-icon
                >
              </div>
            </v-btn>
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
                  v-for="(
                    document, index
                  ) in selectedCommunicationTrailEntry.attachments"
                  :key="index"
                  cols="2"
                >
                  <v-img
                    :src="getMedia(document.documentId)"
                    aspect-ratio="1.5"
                    class="rounded-lg"
                  ></v-img>
                </v-col>
              </v-row>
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
          {{ propertyDetailObj.projectId }}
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
              <v-col cols="2" class="ma-0 pr-0 no-gutters">
                <div>
                  <strong>21/10/2024</strong>
                </div>
              </v-col>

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
                    :items="[
                      'Aiden Markram',
                      'Tony de Zorzi',
                      'Temba Bavuma',
                      'David Bedingham',
                      'Kagiso Rabada',
                      'Marco Jansen',
                    ]"
                    class="mr-2"
                    style="width: 250px"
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
            />

            <!-- Attachments -->
            <h4 class="mt-6">Attachments</h4>

            <div class="d-flex align-center mt-3">
              <div class="mr-3">
                <v-btn icon @click="triggerFileInput('audioUploader')">
                  <v-icon color="red" size="25">mdi-headphones</v-icon>
                </v-btn>
                <input
                  ref="audioUploader"
                  type="file"
                  accept="audio/*"
                  style="display: none"
                  @change="handleFileUpload($event, 'audio')"
                />
              </div>
              <div class="mr-3">
                <v-btn icon @click="triggerFileInput('imageUploader')">
                  <v-icon color="red" size="25"
                    >mdi-image-multiple-outline</v-icon
                  >
                </v-btn>
                <input
                  ref="imageUploader"
                  type="file"
                  accept="image/*"
                  style="display: none"
                  @change="
                    handleFileUpload($event, 'image'), (attachment = 'image')
                  "
                />
              </div>
              <div class="mr-3">
                <v-btn icon @click="triggerFileInput('linkUploader')">
                  <v-icon color="red" size="25">mdi-link-variant</v-icon>
                </v-btn>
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
                        :src="getMedia(document.documentId)"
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
              <v-btn class="mt-2" @click="handleAdd" :disabled="!action"> Add</v-btn>
            </div>

            <!-- <div>
              <span class="font-weight-black">Action Keywords</span>(Select Key
              words)
            </div>
            <div
              class="d-flex align-center pa-2"
              style="border: gainsboro solid 1px"
            >
              <v-btn>{{ CommunicationTrailStateEnums.CLOSE }}</v-btn>
              <v-btn>{{ CommunicationTrailStateEnums.VISIT }}</v-btn>
              <v-btn>{{ CommunicationTrailStateEnums.OFFER_DECLINE }}</v-btn>
              <v-btn>{{ CommunicationTrailStateEnums.PROMO }}</v-btn>
            </div>
            <div>{{ Date() }} {{ newEntryUserType }} John</div>
            <div>
              <v-textarea variant="outlined"></v-textarea>
            </div>

            <div class="d-flex align-center">
              <div>
                <v-icon class="mr-1" size="25">mdi-headphones</v-icon>
              </div>
              <v-icon class="mr-1" size="25">mdi-image-multiple-outline</v-icon>
              <div class="pa-3 mr-1" style="border: gainsboro solid 1px">
                Attachment will be uploaded here. Upload status can be seen in
                this area.
              </div>
            </div>

            <div class="d-flex align-center justify-end">
              <v-btn>Add</v-btn>
            </div> -->
          </div>

          <!-- <div v-else>
            <div>
              <span class="font-weight-black"> States </span>
              <span> Select one state update </span>
            </div>
            <v-row
              class="rowContainerWrapper"
              style="display: flex; align-items: center"
            >
              <v-col cols="3">
                <div style="font-weight: bold">Seller: John Doe</div>
              </v-col>
              <v-col cols="3">
                <div style="display: flex; align-items: center">
                  <div style="font-weight: bold; padding-right: 5px">
                    Buyer:
                  </div>
                  <v-select
                    density="compact"
                    hide-details
                    variant="outlined"
                  ></v-select>
                </div>
              </v-col>
              <v-col cols="6">
                <div style="font-weight: bold">Property: City-Kandy</div>
              </v-col>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col cols="3" class="py-0">
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    border-radius: 10px;
                    padding: 10px;
                    border: 1px solid #d0d0d0;
                  "
                >
                  <div style="font-weight: 500">Current State</div>
                  <v-btn hide-details style="background-color: #77cc2c"
                    >Active seller</v-btn
                  >
                </div>
              </v-col>
              <v-col cols="3" class="py-0">
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    border-radius: 10px;
                    padding: 10px;
                    border: 1px solid #d0d0d0;
                  "
                >
                  <div style="font-weight: 500">Current State</div>
                  <v-btn hide-details style="background-color: #77cc2c"
                    >Buyer Engaged</v-btn
                  >
                </div>
              </v-col>
              <v-col cols="6" class="py-0">
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    border-radius: 10px;
                    padding: 10px;
                    border: 1px solid #d0d0d0;
                    width: 50%;
                  "
                >
                  <div style="font-weight: 500">Current State</div>
                  <v-btn hide-details style="background-color: #6191f2"
                    >Ready to sell</v-btn
                  >
                </div>
              </v-col>
            </v-row>
            <v-row class="rowContainerWrapper">
              <v-col cols="3">
                <div class="mb-2" style="font-weight: bold">
                  Change state to:
                </div>
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    border-radius: 10px;
                    padding: 10px;
                    border: 1px solid #d0d0d0;
                  "
                >
                  <div class="mb-2" style="font-weight: 500">Current State</div>
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #c0c0c0"
                    >Register</v-btn
                  >
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #c0c0c0"
                    >Active</v-btn
                  >
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #c0c0c0"
                    >Active seller</v-btn
                  >
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #e6312c"
                    >Inactive</v-btn
                  >
                </div>
              </v-col>
              <v-col cols="3">
                <div class="mb-2" style="font-weight: bold">
                  Change state to:
                </div>
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    border-radius: 10px;
                    padding: 10px;
                    border: 1px solid #d0d0d0;
                  "
                >
                  <div class="mb-2" style="font-weight: 500">Current State</div>
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #c0c0c0"
                    >Register</v-btn
                  >
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #c0c0c0"
                    >Active</v-btn
                  >
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #c0c0c0"
                    >Buyer engaged</v-btn
                  >
                  <v-btn
                    class="mb-2"
                    hide-details
                    style="background-color: #e6312c"
                    >Inactive</v-btn
                  >
                </div>
              </v-col>
              <v-col cols="6">
                <div class="mb-2" style="font-weight: bold">
                  Change state to:
                </div>
                <div
                  style="
                    display: flex;
                    flex-direction: column;
                    border-radius: 10px;
                    padding: 10px;
                    border: 1px solid #d0d0d0;
                  "
                >
                  <div class="mb-2" style="font-weight: 500">Current State</div>
                  <v-row class="rowContainerWrapper">
                    <v-col
                      class="pa-0"
                      style="display: flex; flex-direction: column"
                    >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #f9c05d"
                        >Pending</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Ready to sell</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #bfff88"
                        >Sale confirm</v-btn
                      >
                    </v-col>
                    <v-col
                      class="pa-0 pl-2"
                      style="display: flex; flex-direction: column"
                    >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #ffd829"
                        >Trans - Pending</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #0c6e2b"
                        >Trans - Completed</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #c0c0c0"
                        >Register</v-btn
                      >
                      <v-btn
                        class="mb-2"
                        hide-details
                        style="background-color: #cdf8f9"
                        >Register - Under buyer</v-btn
                      >
                    </v-col>
                  </v-row>
                </div>
              </v-col>
            </v-row>
          </div> -->
        </div>
        <div v-else>
          <div>
            Press <v-icon>mdi-plus</v-icon> to add new entry or Click an entry
            to view its full details
          </div>
          <div>
            Example of an Entry :
            <div style="border: gainsboro solid 1px" class="pa-2">
              <div class="d-flex align-center justify-space-between">
                <div>
                  <span>2021-09-01</span> ->
                  <span>{{ CommunicationTrailStateEnums.PROMO }} - 1</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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

  created() {
    EventBus.on("actionEvent", this.handleAction);
    EventBus.on("commentSubmitted", this.handleComment);
    EventBus.on("actionTimeSubmitted", this.handleActionTime);
  },
  mounted() {},
  methods: {
    ...mapActions(["setProcessing"]),
    groupAttachments(attachments) {
      if (!attachments || attachments.length === 0) {
        // Return an empty object if attachments is null/undefined or empty
        return {};
      }
      return attachments.reduce((acc, att) => {
        acc[att.mediaType] = (acc[att.mediaType] || 0) + 1;
        return acc;
      }, {});
    },
    groupByActionAt(data) {
      // return data.reduce((acc, item) => {
      //   const key = item.actionAt; // Use actionAt as the grouping key
      //   if (!acc[key]) {
      //     acc[key] = []; // Initialize an array if key doesn't exist
      //   }
      //   acc[key].push(item); // Add the current item to the group
      //   return acc;
      // }, {});
      const grouped = data.reduce((acc, item) => {
        const date = new Date(item.actionAt * 1000).toISOString().split("T")[0];// Extract just the date part

        if (!acc[date]) {
          acc[date] = []; // Initialize an array if key doesn't exist
        }
        acc[date].push(item); // Add the current item to the group
        return acc;
      }, {});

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

    createCommunicationTrail() {
      this.setProcessing(true);
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: this.newEntryUserType,
          ownerId: this.propertyDetailObj.sellerId,
          ownerName: this.propertyDetailObj.sellerName,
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
      // this.setProcessing(false);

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

    handleFileUpload(e, mediaType, type = "UPLOAD") {
      var files = e.target.files || e.dataTransfer.files;

      if (!files.length) return;
      const element = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        // if (CommonFunctions.isAllowedMediaType(element, "IMAGE_DOCUMENT")) {
        if (type == "UPLOAD") this.uploadImage(element, mediaType);
        else if (type == "REPLACE") this.replaceImage(element, mediaType);
        // } else {
        //   this.Alert.error(
        //     "Only support for ( image/png, image/jpg, image/jpeg )",
        //     true
        //   );
        // }
      };
      reader.readAsDataURL(element);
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

    getMedia(docId) {
      const options = {
        isThumb: true,
        id: docId,
      };

      return Service.getMedia(options) + "&random=" + Math.random();
    },
  },
};
</script>

<style scoped>
.selectedNewEntryUserType{
  background-color: cadetblue;
}
</style>
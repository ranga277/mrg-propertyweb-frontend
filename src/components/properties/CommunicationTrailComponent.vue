<template>
  <div v-if="activeTab === tabType.COMMUNICATION_TRAIL" style="flex: 1 0 auto;overflow-y: auto; height: 100px">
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
        <v-row>
          <v-col cols="12">
            <strong>21/10/2024</strong>
          </v-col>
        </v-row>
        <v-row align="center">
          <v-col>
            <v-chip color="amber lighten-4" text-color="amber darken-2">
              State
            </v-chip>

            <strong label class="ma-1">Transaction pending</strong>
          </v-col>
        </v-row>
        <v-row
          class="align-top mb-3 bg-blue-lighten-5"
          v-for="(item, index) in communicationTrailData"
          :key="index"
          @click="
            selectedCommunicationTrailEntry = item;
            newCommunicationTrailEntry = null;
          "
        >
          <v-col cols="auto">
            <strong>21/10/2024</strong>
          </v-col>

          <v-col>
            <v-row class="d-flex align-center">
              <v-col
                cols="auto"
                style="display: flex; align-items: center; gap: 4px"
              >
                <v-chip color="red lighten-4" text-color="red darken-2">{{
                  item.type
                }}</v-chip>
              </v-col>
              <v-col cols="auto">John</v-col>
            </v-row>

            <v-row class="d-flex align-center">
              <v-col cols="auto">
                <v-chip color="amber lighten-4" text-color="amber darken-2"
                  >Close</v-chip
                >
              </v-col>
              <v-col cols="auto">Agreed. 95k/month</v-col>
            </v-row>

            <v-row class="d-flex align-center">
              <v-col cols="auto">
                <v-chip color="red lighten-4" text-color="red darken-2">{{
                  item.action
                }}</v-chip>
              </v-col>

              <v-col>{{ item.text }}</v-col>
            </v-row>
          </v-col>

          <v-col cols="auto">
            <v-icon color="green" size="large">mdi-headphones</v-icon>
            <v-icon color="green" size="large" class="ml-4">mdi-image</v-icon>
            <v-icon color="green" size="large" class="ml-4"
              >mdi-link-variant</v-icon
            >
          </v-col>
        </v-row>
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
              <v-col cols="auto" class="pr-0 ma-1">
                <span>{{ selectedCommunicationTrailEntry.createdAt }}</span>
              </v-col>
              <v-col md="4">
                <v-row class="d-flex align-center pa-0 ma-1">
                  <v-chip
                    color="red lighten-4 mr-1"
                    text-color="red darken-2"
                    >{{ selectedCommunicationTrailEntry.type }}</v-chip
                  >
                  <span>Jhon</span>
                </v-row>
                <v-row class="d-flex align-center pa-0 ma-1">
                  <v-chip
                    color="amber lighten-4 mr-1"
                    text-color="amber darken-2"
                    >Close</v-chip
                  >
                  <span>Agreed. 95k/month</span>
                </v-row>
              </v-col>

              <v-row style="margin-left: 220px">
                <v-col>
                  <v-btn style="color: gray">Update Entry</v-btn>
                </v-col>
                <v-col>
                  <v-btn style="color: red">Delete Entry</v-btn>
                </v-col>
              </v-row>
            </v-row>

            <v-row style="margin-left: 110px">
              <v-col>
                <div
                  class="pa-2 rounded-lg"
                  style="border: gainsboro solid 1px; height: 100px"
                >
                  Attachment will be uploaded here. Upload status can be seen in
                  this area.
                </div>
              </v-col>
            </v-row>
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
              height: 100px;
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
                <v-col v-for="(image, index) in images" :key="index" cols="2">
                  <v-img
                    :src="image"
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
            <!-- Date and Contact Info -->
            <v-row class="d-flex align-cente mt-4">
              <v-col cols="3" class="ma-0 pr-0 no-gutters">
                <strong>21/10/2024</strong>
                <v-chip
                  v-if="newEntryUserType == 'Seller'"
                  color="red lighten-4 ma-1"
                  text-color="red darken-2"
                >
                  seller
                </v-chip>
                <v-chip
                  v-if="newEntryUserType == 'Buyer'"
                  color="blue lighten-4 ma-1"
                  text-color="red darken-2"
                >
                  buyer
                </v-chip>
              </v-col>

              <v-col cols="4">
                <v-autocomplete
                  label="Buyer"
                  :items="buyers"
                  v-model="selectedBuyer"
                  item-value="phone"
                  item-text="name"
                ></v-autocomplete>
              </v-col>
            </v-row>

            <!-- Appointment -->
            <v-btn class="ma-1">
              <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
              Appointment
            </v-btn>
            <div
              class="pa-2 rounded-lg ma-1"
              style="border: gainsboro solid 1px"
            >
              <!-- Tags -->
              <div class="d-flex flex-wrap mt-4">
                <v-chip color="orange lighten-3 ma-1">Close</v-chip>
                <v-chip color="blue lighten-3 ma-1">Visit</v-chip>
                <v-chip color="green lighten-3 ma-1">Offer</v-chip>
                <v-chip color="pink lighten-3 ma-1">Link</v-chip>
                <v-chip color="red lighten-4 ma-1">No interest</v-chip>
              </div>

              <!-- Inputs Section -->
              <v-row class="mt-4">
                <v-col cols="12" class="d-flex align-center mb-3">
                  <v-chip color="primary" text-color="white" small class="mr-2">
                    Visit
                  </v-chip>
                  <v-text-field
                    placeholder="Date/seller’s comments"
                    hide-details
                    class="text-field-no-border"
                    dense
                    v-model="txtComments"
                  ></v-text-field>
                </v-col>
                <v-col cols="12" class="d-flex align-center mb-3">
                  <v-chip
                    color="light-green"
                    text-color="white"
                    small
                    class="mr-2"
                  >
                    Offer
                  </v-chip>
                  <v-text-field
                    placeholder="Offer price"
                    hide-details
                    class="text-field-no-border"
                    dense
                  ></v-text-field>
                </v-col>
                <v-col cols="12" class="d-flex align-center">
                  <v-chip color="amber" text-color="white" small class="mr-2">
                    Close
                  </v-chip>
                  <v-text-field
                    placeholder="Agreed. Agreed price"
                    hide-details
                    class="text-field-no-border"
                    dense
                  ></v-text-field>
                </v-col>
              </v-row>
            </div>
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
                  @change="handleFileUpload($event, 'image')"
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
              <div
                class="pa-2 rounded-lg"
                style="
                  border: gainsboro solid 1px;
                  height: 60px;
                  width: 250px;
                  font-size: 12px;
                "
              >
                Attachment will be uploaded here. Upload status can be seen in
                this area.
              </div>
            </div>
            <div>
              <v-btn class="mt-2" @click="handleAdd"> Add</v-btn>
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
import { mapActions } from "vuex";
export default {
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
      images: [
        "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
        "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
        "https://cdn.vuetifyjs.com/images/parallax/material2.jpg",
      ],
      links: ["link1", "link2", "link3"],
      audios: ["audio1", " audio2", " audio3"],
      attachment: null,

      selectedCommunicationTrailEntry: null,
      newCommunicationTrailEntry: null,
      newEntryUserType: CommunicationTrailStateEnums.SELLER,
      selectedTab: "buyer",
      buyers: [
        { name: "Rohan", phone: "0778866554" },
        { name: "Ravi", phone: "0771234567" },
      ],

      selectedBuyer: "0778866554",
      txtComments:"",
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
      }
    },
  },
  created() {
     this.getCommunicationTrailsCount();
  },
  methods: {
    ...mapActions(["setProcessing"]),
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
    handleFileUpload(event, type) {
      const file = event.target.files[0];
      if (file) {
        console.log(`Uploaded ${type}:`, file);
        // Add your upload handling logic here
      }
    },
    handleAdd() {
      this.createCommunicationTrail();
    },
    createCommunicationTrail() {
      this.setProcessing(true);
      const options = {
        data: {
          propertyId: this.propertyDetailObj.pid,
          type: "Seller",
          action: "Visit",
          text: this.txtComments,
          documents: [],
        },
      };

      Service.createCommunicationTrail(
        options,
        (response) => {
          console.log(response);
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

    //API calls

    getCommunicationTrailsCount() {
      const options = {
        data: {
          filterData: [],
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
          filterData: [],
          orderFields: ["createdAt desc"],
        },
      };

      Service.getCommunicationTrailsList(
        options,
        (response) => {
          this.communicationTrailData = response.data;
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
  },
};
</script>

<style></style>
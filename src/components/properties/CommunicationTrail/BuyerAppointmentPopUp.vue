<template>
  <div>
    <v-dialog max-width="800px" v-model="localDialogVisible" persistent>
      <!-- Activator Button -->
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn
          class="ma-1"
          v-bind="activatorProps"
          :disabled="!canProceed"
          @click="createAppoinmentHadel()"
        >
          <!-- <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon> -->
          Create Appointment
        </v-btn>
      </template>

      <!-- Dialog Content -->
      <template v-slot:default="{ isActive }">
        <v-card>
          <v-card-title class="headline ma-3 d-flex">
            Add Appointment

            <v-spacer></v-spacer>
            <!-- Pushes the cross icon to the right -->

            <v-icon @click="isActive.value = false">mdi-close</v-icon>
          </v-card-title>

          <v-card-text class="ma-2">
            <!-- Property and Agent IDs -->
            <!-- <v-row class="ma-1">
                <h5 class="ma-1">Property ID</h5>
                <h5 class="ma-1">Agent ID</h5>
              </v-row> -->

            <v-row class="ma-1">
              <!-- <label class="mb-1 mt-3"><strong> Title</strong> </label>
                <br /> -->
              <!-- <strong>{{ formattedAppointmentTitle }}</strong> -->
              <v-select
                :style="selectedTitle == 'Custom' ? { maxWidth: '150px' } : {}"
                v-model="selectedTitle"
                hide-details
                density="compact"
                variant="outlined"
                :items="titleList"
                placeholder="Select Title"
                bg-color="white"
                label="Title"
              >
              </v-select>
              <v-text-field
                hide-details
                density="compact"
                variant="outlined"
                v-if="selectedTitle == 'Custom'"
                v-model="customTitle"
                label="Enter custom Title"
              ></v-text-field>
              <!-- <input
                  type="text"
                  
                  v-model="eventData.title"
                  style="
                    width: 500px;
                    margin-left: 10px;
                    border: none;
                    outline: none;
                    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                  "
                  class="rounded-lg pa-2"
                  readonly
                /> -->
            </v-row>
            <!-- Date and Time Inputs -->
            <v-row class="align-center justify-left">
              <v-col cols="3">
                <label class="mr-2"><strong>Start Date</strong></label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  v-model="eventData.startDate"
                  class="mr-3 rounded-lg pa-2"
                  style="
                    width: 180px;
                    height: 40px;
                    border: none;
                    outline: none;
                    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                  "
                />
              </v-col>
              <v-col cols="3">
                <div class="ml-8">
                  <label class="mr-2"><strong>Time</strong></label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    v-model="eventData.startTime"
                    class="mr-3 rounded-lg pa-2"
                    style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                    "
                  />
                </div>
              </v-col>
              <v-col cols="3">
                <div class="ml-8">
                  <label class="mr-2"><strong>End Time</strong></label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    v-model="eventData.endTime"
                    class="mr-3 rounded-lg pa-2"
                    style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                    "
                  />
                </div>
              </v-col>
            </v-row>
            <!-- Invitee and Combobox
              <v-row class="d-flex">
                <v-col cols="8" class="d-flex">
                  <label class="mr-3"><strong>Invitee</strong></label>
  
                  <v-chip class="mr-2" color="blue">Buyer</v-chip>
                  <v-combobox
                    :items="[
                      'California',
                      'Colorado',
                      'Florida',
                      'Georgia',
                      'Texas',
                      'Wyoming',
                    ]"
                    class="mr-2"
                    style="width: 350px"
                  ></v-combobox>
                </v-col>
                <v-col cols="4" class="d-flex">
                  <label class="mr-2"><strong>Invite Seller too</strong></label>
                  <input
                    type="checkbox"
                    id="inviteSeller"
                    name="inviteSeller"
                    value="inviteSeller"
                    style="width: 20px; height: 20px; accent-color: red"
                  />
                </v-col>
              </v-row> -->
            <v-row class="d-flex">
              <v-col cols="3" class="d-flex">
                <v-chip color="#32C818" text-color="amber darken-2"
                  >Seller/Landlord</v-chip
                >
              </v-col>
              <v-col cols="4">
                <p>{{ propertyDetailObj.sellerName }}</p>
              </v-col>
              <!-- <v-col cols="4">
                <v-checkbox
                  label="Send Notification"
                  hide-details
                  color="red-darken-3"
                  v-model="isSellereSelectd"
                  class="mt-n5"
                ></v-checkbox>
              </v-col> -->
            </v-row>
            <v-row class="d-flex">
              <v-col cols="3" class="d-flex">
                <v-chip color="#1C6BF7" text-color="amber darken-2"
                  >Buyer/Tenant</v-chip
                >
              </v-col>
              <v-col cols="4">
                <p>{{ appointmentDetails.buyer.displayText }}</p>
              </v-col>
              <!-- <v-col cols="4">
                <v-checkbox
                  label="Send Notification"
                  hide-details
                  color="red-darken-3"
                  v-model="isBuyerSelectd"
                  class="mt-n5"
                />
              </v-col> -->
            </v-row>
            <v-row
              class="d-flex"
              v-if="appointmentDetails.type == 'Accompanied'"
            >
              <v-col cols="3" class="d-flex">
                <v-chip color="#C8A218" text-color="amber darken-2"
                  >Field Officer</v-chip
                >
              </v-col>
              <v-col cols="4">
                <p>{{ appointmentDetails.officer?.displayText }}</p>
              </v-col>
            </v-row>

            <v-row class="d-flex">
              <v-col cols="8" class="d-flex">
                <label class="mr-3"><strong>Invitee</strong></label>
                <!-- 
           <input type="text" placeholder="" v-model="eventData.Invitee"  class="rounded-lg pa-2" 
                  style="
                    width: 280px;
                    height: 40px;
                    border: none;
                    outline: none;
                    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                   
                  " /> -->

                <v-text-field
                  v-model="inputEmail"
                  label="Enter a Email"
                  clearable
                  :rules="emailRules"
                ></v-text-field>
                <v-btn
                  color="primary"
                  @click="addInvitee"
                  class="ma-2"
                  :disabled="!isEmailValid"
                  >Add</v-btn
                >
              </v-col>
            </v-row>

            <v-row class="d-flex mt-1" no-gutters>
              <v-col cols="12" class="d-flex align-center">
                <v-chip-group>
                  <v-chip
                    v-for="(invitee, index) in userAddinginviteesList"
                    :key="invitee.email"
                    closable
                    @click:close="removeInvitee(index)"
                  >
                    {{ invitee.email }}
                  </v-chip>
                </v-chip-group>
              </v-col>
            </v-row>

            <!-- Location Selection -->
            <!-- <v-row class="d-flex ma-1">
              <div class="mr-3 d-flex align-center">
                <label class="mr-r"
                  ><strong
                    ><span class="mr-1">Location</span>
                    <span style="color: red">*</span>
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
                  v-model="selectedLocation"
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
                  v-model="selectedLocation"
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
                  v-model="selectedLocation"
                />
                <label for="setLocation" class="ma-1">Set The Location</label>
              </div>
            </v-row>
            <v-row class="ma-1" v-if="selectedLocation === 'setLocation'">
              <input type="text" placeholder="Google Maps Location Coordinates" style="
                    width: 100% ;
                    height: 40px;
                    border: none;
                    outline: none;
                    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                  " class="rounded-lg pa-2" />

              <v-textarea
                class="custom-error-field"
                hide-details
                v-model="locationPinValue"
                placeholder="Location Details"
                density="compact"
                variant="solo"
                bg-color="white"
                readonly
                :rules="requiredRule"
                required
                rows="2"
              ></v-textarea>

              <v-icon
                size="40"
                style="cursor: pointer"
                @click="onClickLocationPin('DEFAULT')"
                >mdi-map-marker-outline</v-icon
              >
            </v-row> -->
            <v-row class="d-flex ma-1">
              <div class="mr-3 d-flex align-center">
                <label class="mr-r"
                  ><strong
                    ><span
                      class="mr-1"
                      v-if="propertyDetailObj.rentOrSell === 'RENT'"
                      >Tenant Meeting Location</span
                    >
                    <span class="mr-1" v-else>Buyer Meeting Location</span>
                    <!-- <span style="color: red">*</span> -->
                  </strong></label
                >
              </div>

              <div class="mr-2 d-flex align-center">
                <input
                  type="radio"
                  id="bimsaraHO"
                  name="location"
                  value="bimsaraHO"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedLocation"
                />
                <label for="bimsaraHO" class="ma-1">Bimsara HO</label>
              </div>

              <div class="mr-2 d-flex align-center">
                <input
                  type="radio"
                  id="setLocation"
                  name="location"
                  value="setLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedLocation"
                />
                <label for="setLocation" class="ma-1">Set The Location</label>
              </div>
              <div class="d-flex align-center">
                <input
                  type="radio"
                  id="atThePropertyLocation"
                  name="location"
                  value="atThePropertyLocation"
                  style="accent-color: red; height: 18px; width: 18px"
                  v-model="selectedLocation"
                />
                <label for="setLocation" class="ma-1"
                  >At The Property Location</label
                >
              </div>
            </v-row>
            <v-row class="ma-1 mt-2" v-if="selectedLocation === 'setLocation'">
              <!-- <div class="mr-3 d-flex align-center">
                <label class="mr-r"
                  ><strong
                    ><span class="mr-1">Buyer Meeting Location</span>
                  </strong></label
                >
              </div> -->

              <v-textarea
                class="custom-error-field"
                hide-details
                v-model="buyerLocationPinValue"
                placeholder="Location Details"
                density="compact"
                variant="solo"
                bg-color="white"
                readonly
                :rules="requiredRule"
                required
                rows="2"
              ></v-textarea>

              <v-icon
                size="40"
                style="cursor: pointer"
                @click="onClickLocationPin('BUYER')"
                >mdi-map-marker-outline</v-icon
              >
            </v-row>
            <v-col class="ma-1 pa-0">
              <label class="mb-1 mt-3"><strong> General Note</strong> </label>
              <br />
              <div
                v-html="eventData.description"
                style="
                  padding: 2px;
                  white-space: normal;
                  background-color: rgba(245, 245, 245);
                "
              ></div>
              <!-- <textarea
                type="text"
                v-model="eventData.description"
                style="
                  width: 750px;
                  outline: none;
                  border: 1px solid gainsboro;
                  min-height: 100px;
                  font-size: 14px;
                  display: flex;
                  padding: 10px;
                "
                class="rounded-lg pa-2"
              /> -->
            </v-col>
            <v-row class="ma-2">
              <v-expansion-panels>
                <v-expansion-panel title="Shared Calendar List">
                  <v-expansion-panel-text>
                    <v-radio-group v-model="eventData.selectedCalendar">
                      <v-radio
                        v-for="(calendar, index) in calendarList"
                        :key="index"
                        :label="calendar.summary"
                        :value="calendar.id"
                      ></v-radio>
                    </v-radio-group>
                  </v-expansion-panel-text>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-row>
          </v-card-text>

          <!-- Card Actions -->
          <v-card-actions class="ma-3">
            <v-spacer></v-spacer>
            <v-btn
              @click="isActive.value = false"
              style="color: red; box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2)"
              >Cancel</v-btn
            >

            <v-btn
              @click="handleClick"
              style="color: balck; box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2)"
              :disabled="
                eventData.startDate === '' ||
                eventData.startTime === '' ||
                eventData.selectedCalendar === '' ||
                meetingPoint === ''
              "
              >Create Appointment</v-btn
            >
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>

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
</template>

<script>
import Service from "@/services/api.service";
import { mapActions, mapGetters } from "vuex";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";

export default {
  data() {
    return {
      requiredRule: [(v) => !!v || "*Required"],
      emailRules: [
        // v => !!v || "Email is required",
        (v) => !v || /.+@.+\..+/.test(v) || "Enter a valid email address",
      ],
      // selectedCalendar:null,
      selectedLocation: "",
      eventData: {
        startDate: "",
        startTime: "",
        endTime: "",
        title: "",
        description: "",
        selectedCalendar: "",
        seller: null,

        requestObj: {
          locationLatitude: null,
          locationLongitude: null,
          locationCity: "",
          province: "",
          district: "",
          dsDivision: "",
          isLocationCanShare: false,
          addressAssessmentNo: "",
          addressStreetName: "",
          addressTown: null,
          localAuthorityArea: "",
        },
        inviteesList: [],
      },
      localDialogVisible: false,
      showLoactionsDialog: false,
      selectedLocationObj: {},
      selectedLocationType: "BUYER",
      buyerLocationObj: {
        locationLatitude: null,
        locationLongitude: null,
        locationCity: "",
        province: "",
        district: "",
        dsDivision: "",
        isLocationCanShare: false,
        addressAssessmentNo: "",
        addressStreetName: "",
        addressTown: null,
        localAuthorityArea: "",
      },
      isBuyerSelectd: false,
      isSellereSelectd: false,

      userAddinginviteesList: [],
      locationPinValue: "",
      buyerLocationPinValue: "",
      inputEmail: "",
      meetingPoint: "",
      selectedTitle: "",
      customTitle: "",
      titleList: [],

      // emailList1: ["madu@gamil", "pasi@gail.com", "tharidu@gamail.com"]
    };
  },
  computed: {
    ...mapGetters(["getUserDetails"]),
    computedLocation() {
      if (
        this.eventData.requestObj.province &&
        this.eventData.requestObj.district &&
        this.eventData.requestObj.locationCity &&
        this.eventData.requestObj.dsDivision
      ) {
        return (
          this.eventData.requestObj.province +
          ", " +
          this.eventData.requestObj.district +
          " District, " +
          this.eventData.requestObj.locationCity +
          " City, " +
          this.eventData.requestObj.dsDivision +
          " District Secretory Division"
        );
      } else return "";
    },
    computedBuyerLocation() {
      if (
        this.buyerLocationObj.province &&
        this.buyerLocationObj.district &&
        this.buyerLocationObj.locationCity &&
        this.buyerLocationObj.dsDivision
      ) {
        return (
          this.buyerLocationObj.province +
          ", " +
          this.buyerLocationObj.district +
          " District, " +
          this.buyerLocationObj.locationCity +
          " City, " +
          this.buyerLocationObj.dsDivision +
          " District Secretory Division"
        );
      } else return "";
    },
    isEmailValid() {
      if (!this.inputEmail) return false;
      return /.+@.+\..+/.test(this.inputEmail);
    },

    formattedAppointmentTitle() {
      const type = this.appointmentDetails.type;
      const formattedType = type
        ? type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()
        : "";
      const officer = this.appointmentDetails.officer
        ? "/ " + this.appointmentDetails.officer?.displayText
        : "";

      const title = `${formattedType}-${this.propertyDetailObj.propertyId} / 
            ${this.propertyDetailObj.sellerName} / 
            ${this.appointmentDetails.buyer.displayText} 
            ${officer}`;

      return title;
    },

    canProceed() {
      if (this.appointmentDetails.type === "Accompanied") {
        return (
          this.appointmentDetails.isFieldOfficerAvailable &&
          this.appointmentDetails.isTenantAvailable &&
          this.appointmentDetails.isLandlordAvaliable &&
          this.appointmentDetails.date &&
          this.appointmentDetails.time &&
          this.appointmentDetails.isDateSet &&
          this.appointmentDetails.officer
        );
      } else {
        console.log(this.appointmentDetails);
        return (
          this.appointmentDetails.tenantName &&
          this.appointmentDetails.isTenantNameChecked &&
          this.appointmentDetails.tenantNIC &&
          this.appointmentDetails.isTenantNICChecked &&
          this.appointmentDetails.vehicleNumber &&
          this.appointmentDetails.isVehicleNumberChecked &&
          this.appointmentDetails.isLandlordInformed &&
          this.appointmentDetails.isTenantInformed &&
          this.appointmentDetails.tenantInformed &&
          this.appointmentDetails.date &&
          this.appointmentDetails.time
        );
      }
    },
  },
  props: {
    dialogVisible: Boolean,
    propertyDetailObj: Object,
    calendarList: Array,
    appointmentDetails: Object,
  },
  mounted() {
    this.titleList = [
      this.propertyDetailObj.propertyId + " - First inspection",
      this.propertyDetailObj.propertyId + " - Inventory taking",
      this.propertyDetailObj.propertyId + " - Periodic inspection",
      this.propertyDetailObj.propertyId + " - Checking-Out",
      this.propertyDetailObj.propertyId + " - Checking-In",
      "Custom",
    ];
  },
  watch: {
    dialogVisible(val) {
      console.log("dialogVisible>>>>>>", val);
      this.localDialogVisible = val; // Sync prop with local state
      if (!this.localDialogVisible) {
        this.eventData = {
          startDate: "",
          startTime: "",
          endtime: "",
          title: "",
          description: "",
          selectedCalendar: "",
          buyerMsg: "",
          sellerMsg: "",
        };
      }
    },
    localDialogVisible(val) {
      this.$emit("update:dialogVisible", val); // Emit changes back to parent
    },
    computedLocation(newVal) {
      this.locationPinValue = newVal; // Update the value reactively
    },
    computedBuyerLocation(newVal) {
      this.buyerLocationPinValue = newVal; // Update the value reactively
    },

    // selectedLocation(newVal) {
    //   if (newVal === "propertyLocation") {
    //     this.eventData.requestObj.locationLatitude =
    //       this.propertyDetailObj.locationLatitude;
    //     this.eventData.requestObj.locationLongitude =
    //       this.propertyDetailObj.locationLongitude;
    //     this.setLocation(
    //       this.eventData.requestObj.locationLatitude,
    //       this.eventData.requestObj.locationLongitude
    //     );
    //   } else if (newVal === "bimsaraHO") {
    //     this.eventData.requestObj.locationLatitude = 6.918645239515895;
    //     this.eventData.requestObj.locationLongitude = 79.89480650658733;
    //     this.setLocation(
    //       this.eventData.requestObj.locationLatitude,
    //       this.eventData.requestObj.locationLongitude
    //     );
    //   } else if (newVal === "setLocation") {
    //     const locationLinePrefix = "<b>- Location Pin :</b> ";

    //     const lines = this.eventData.description
    //       ? this.eventData.description.split("<br>")
    //       : [];

    //     const updatedLines = lines
    //       .filter((line) => !line.startsWith(locationLinePrefix))
    //       .filter((line) => line.trim() !== "");

    //     this.eventData.description = updatedLines.join("<br>");
    //   }
    // },
    selectedLocation(newVal) {
      if (newVal === "bimsaraHO") {
        this.buyerLocationObj.locationLatitude = 6.918645239515895;
        this.buyerLocationObj.locationLongitude = 79.89480650658733;

        const locationLinePrefix =
          this.propertyDetailObj.rentOrSell === "RENT"
            ? "<b>- Tenant meeting location :</b> "
            : "<b>- Buyer meeting location :</b> ";
        const locationLine = `${locationLinePrefix}Bimsara HO`;

        const googleMapsLink = `https://www.google.com/maps?q=${this.buyerLocationObj.locationLatitude},${this.buyerLocationObj.locationLongitude}`;
        const meetingLocationLine = `<a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a>`;

        const lines = this.eventData.description
          ? this.eventData.description.split("<br>")
          : [];

        const updatedLines = lines
          .filter((line) => !line.startsWith(locationLinePrefix))
          .filter((line) => line.trim() !== "");

        updatedLines.push(locationLine);
        this.meetingPoint = meetingLocationLine;
        this.updateMeetingPoint(this.meetingPoint);
        this.eventData.description = updatedLines.join("<br>");
      } else if (newVal === "setLocation") {
        this.buyerLocationPinValue = "";
        this.buyerLocationObj = {
          locationLatitude: null,
          locationLongitude: null,
          locationCity: "",
          province: "",
          district: "",
          dsDivision: "",
          isLocationCanShare: false,
          addressAssessmentNo: "",
          addressStreetName: "",
          addressTown: null,
          localAuthorityArea: "",
        };

        const locationLinePrefix =
          this.propertyDetailObj.rentOrSell === "RENT"
            ? "<b>- Tenant meeting location :</b> "
            : "<b>- Buyer meeting location :</b> ";

        const lines = this.eventData.description
          ? this.eventData.description.split("<br>")
          : [];

        const updatedLines = lines
          .filter((line) => !line.startsWith(locationLinePrefix))
          .filter((line) => line.trim() !== "");
        this.meetingPoint = "";
        this.updateMeetingPoint(this.meetingPoint);
        this.eventData.description = updatedLines.join("<br>");
      } else if (newVal === "atThePropertyLocation") {
        const locationLinePrefix =
          this.propertyDetailObj.rentOrSell === "RENT"
            ? "<b>- Tenant meeting location :</b> "
            : "<b>- Buyer meeting location :</b> ";
        const locationLine = `${locationLinePrefix}At The Property Location`;

        const googleMapsLink = `https://www.google.com/maps?q=${this.propertyDetailObj.locationLatitude},${this.propertyDetailObj.locationLongitude}`;
        const meetingLocationLine = `<a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a>`;

        const lines = this.eventData.description
          ? this.eventData.description.split("<br>")
          : [];

        const updatedLines = lines
          .filter((line) => !line.startsWith(locationLinePrefix))
          .filter((line) => line.trim() !== "");

        updatedLines.push(locationLine);
        this.meetingPoint = meetingLocationLine;
        this.updateMeetingPoint(this.meetingPoint);
        this.eventData.description = updatedLines.join("<br>");
      }
    },
    isBuyerSelectd(newValue, oldValue) {
      if (newValue != oldValue) {
        if (newValue) {
          if (this.appointmentDetails.buyer.buyerEmails.length > 0) {
            if (
              this.appointmentDetails.buyer.buyerEmails.filter(
                (email) => email.type === "Primary"
              ).length > 0
            ) {
              this.appointmentDetails.buyer.buyerEmails
                .filter((email) => email.type === "Primary")
                .forEach((email) => {
                  if (
                    !this.eventData.inviteesList.some(
                      (e) => e.email === email.name
                    )
                  ) {
                    this.eventData.inviteesList.push({ email: email.name });
                  }
                });
            } else {
              this.Alert.error("The seller's primary email is empty.", true);
              this.isBuyerSelectd = false;
              return;
            }
          } else {
            this.Alert.error("Buyer has no emails added", true);
            this.isBuyerSelectd = false;
            return;
          }
        } else {
          if (this.appointmentDetails.buyer.buyerEmails.length > 0) {
            if (
              this.appointmentDetails.buyer.buyerEmails.filter(
                (email) => email.type === "Primary"
              ).length > 0
            ) {
              this.appointmentDetails.buyer.buyerEmails
                .filter((email) => email.type === "Primary")
                .forEach((email) => {
                  this.eventData.inviteesList =
                    this.eventData.inviteesList.filter(
                      (e) => e.email !== email.name
                    );
                });
            }
          }
        }
      }
    },
    isSellereSelectd(newValue, oldValue) {
      if (newValue != oldValue) {
        if (newValue) {
          if (this.seller.emails.length > 0) {
            if (
              this.seller.emails.filter((email) => email.type === "Primary")
                .length > 0
            ) {
              this.seller.emails
                .filter((email) => email.type === "Primary")
                .forEach((email) => {
                  if (
                    !this.eventData.inviteesList.some(
                      (e) => e.email === email.name
                    )
                  ) {
                    this.eventData.inviteesList.push({ email: email.name });
                  }
                });
            } else {
              this.Alert.error("Seller primary email is empty", true);
              this.isSellereSelectd = false;
              return;
            }
          } else {
            this.Alert.error("Seller has no emails added", true);
            this.isSellereSelectd = false;
            return;
          }
        } else {
          if (this.seller.emails.length > 0) {
            if (
              this.seller.emails.filter((email) => email.type === "Primary")
                .length > 0
            ) {
              this.seller.emails
                .filter((email) => email.type === "Primary")
                .forEach((email) => {
                  this.eventData.inviteesList =
                    this.eventData.inviteesList.filter(
                      (e) => e.email !== email.name
                    );
                });
            }
          }
        }
      }
    },
  },

  components: {
    SetAcceptableLocation,
  },
  created() {
    this.getSeller();
  },

  methods: {
    getSeller() {
      const options = {
        id: this.propertyDetailObj.sellerId,
      };
      console.log(options);
      Service.getSeller(
        options,
        (response) => {
          this.seller = response.data;
        },
        (error) => {
          console.log("Error getting seller", error);
        }
      );
    },
    ...mapActions(["setProcessing"]),
    async setData() {
      this.eventData.startDate = this.appointmentDetails.date;
      this.eventData.startTime = this.appointmentDetails.time;

      console.log(
        "INIT_SET_DATA",
        this.propertyDetailObj,
        this.appointmentDetails.buyer
      );
      console.log("meeeting point-----------", this.meetingPoint);
      var address = "";
      if (this.propertyDetailObj.propertyClass == "APARTMENT") {
        address =
          (this.propertyDetailObj.unitNo
            ? this.propertyDetailObj.unitNo + ", "
            : "") +
          (await this.getProjectAddress(this.propertyDetailObj.projectId));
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
      console.log("ADDRESS", address);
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

      const dataObj = {
        address: address,
        inspectionDetails: inspectionDetails,
        propertyId: this.propertyDetailObj.propertyId,
        buyer: this.appointmentDetails.buyer.displayText,
        // meetingLocation: this.propertyDetailObj.meetingLocation
      };
      this.eventData.requestObj.locationLatitude =
        this.propertyDetailObj.locationLatitude;
      this.eventData.requestObj.locationLongitude =
        this.propertyDetailObj.locationLongitude;
      const googleMapsLink = `https://www.google.com/maps?q=${this.eventData.requestObj.locationLatitude},${this.eventData.requestObj.locationLongitude}`;

      if (this.appointmentDetails.type === "Accompanied") {
        this.eventData.description =
          `<b>- Location Pin :</b> <a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a><br>` +
          `<b>- Address:</b> ${dataObj.address}<br>` +
          `<b>- Inspection details:</b> ${dataObj.inspectionDetails}<br>` +
          `<b>- Property ID:</b> ${dataObj.propertyId}<br>` +
          `<b>- Buyer details:</b> ${dataObj.buyer}<br>`;

        //         Property ID : <>
        // Property Address : <Sanasa Project, TOPPASS, NUWARA ELIYA (B TYPE 1)>
        // Date :
        // Time :
        // Accompanied by: <Mr. Bimsara +94777800606‬>
        // Inspection Coordinator : <Mr. Bimsara> will accompany the Interested party to the property and assist throughout the inspection.
        // Kindly accommodate this viewing
        // Thank you,
        // <logged user's name>
        // Bimsara Real Estate
        this.eventData.sellerMsg =
          `<b>- Property Viewing Appointment Confirmation<br>` +
          `<b>- Property ID :</b> ${dataObj.propertyId}<br>` +
          `<b>- Property Address :</b> ${dataObj.address}<br>` +
          `<b>- Date :</b> ${this.appointmentDetails.date}<br>` +
          `<b>- Time :</b> ${this.appointmentDetails.time}<br>` +
          `<b>- Accompanied by :</b> ${this.appointmentDetails.officer.displayText}<br>` +
          `<b>- Inspection Coordinator :</b> ${this.appointmentDetails.officer.displayText
            .split("-")[0]
            .trim()} will accompany the Interested party to the property and assist throughout the inspection.<br>` +
          `<b>- Kindly accommodate this viewing<br>` +
          `<b>- Thank you,<br>` +
          `<b>- ${this.getUserDetails.fullName}<br>` +
          `<b>- Bimsara Real Estate<br>`;

        //         Buyer msg
        // Property Viewing Appointment Confirmation
        // Property ID :
        // Meeting Point: https://www.google.com/maps?q=6.895591039598315,79.89261001936588
        // Date :
        // Time :
        // Accompanied by: <Mr. Bimsara – ‪+94777800606‬>
        // Inspection Coordinator: <Mr. Bimsara> will guide you to the property and assist throughout the inspection.
        // Please be punctual, and feel free to contact <Mr. Bimsara> if you require any assistance on the day.
        // Thank you,
        // <logged user's name>
        // Bimsara Real Estate
        this.eventData.buyerMsg =
          `<b>- Property Viewing Appointment Confirmation<br>` +
          `<b>- Property ID :</b> ${dataObj.propertyId}<br>` +
          `<b>- Meeting Point :</b> ${this.meetingPoint}<br>` +
          `<b>- Date :</b> ${this.appointmentDetails.date}<br>` +
          `<b>- Time :</b> ${this.appointmentDetails.time}<br>` +
          `<b>- Accompanied by :</b> ${this.appointmentDetails.officer.displayText}<br>` +
          `<b>- Inspection Coordinator :</b> ${this.appointmentDetails.officer.displayText
            .split("-")[0]
            .trim()} will guide you to the property and assist throughout the inspection.<br>` +
          `<b>- Please be punctual, and feel free to contact ${this.appointmentDetails.officer.displayText
            .split("-")[0]
            .trim()} if you require any assistance on the day.<br>` +
          `<b>- Thank you,<br>` +
          `<b>- ${this.getUserDetails.fullName}<br>` +
          `<b>- Bimsara Real Estate<br>`;
      } else {
        this.eventData.description =
          `<b>- Location Pin :</b> <a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a><br>` +
          `<b>- Address:</b> ${dataObj.address}<br>` +
          `<b>- Inspection details:</b> ${dataObj.inspectionDetails}<br>` +
          `<b>- Property ID:</b> ${dataObj.propertyId}<br>` +
          `<b>- Tenant details:</b> ${dataObj.buyer}<br>`;

        //         Seller msg
        // Property Viewing Appointment Confirmation
        // Property ID :
        // Property Address : Sanasa Project, TOPPASS, NUWARA ELIYA (B TYPE 1)
        // Date :
        // Time :
        // Interested party information
        // Name : <Mr. buyer name - 073364310>
        // NIC : <5455>
        // Vehicle Number : <CAI 54545>
        // Kindly assist the Interested party throughout the inspection.
        // Please refrain from sharing contact details or participating in pricing discussions
        // Thank you,
        // <logged user's name>
        // Bimsara Real Estate
        this.eventData.sellerMsg =
          `<b>- Property Viewing Appointment Confirmation<br>` +
          `<b>- Property ID :</b> ${dataObj.propertyId}<br>` +
          `<b>- Property Address :</b> ${dataObj.address}<br>` +
          `<b>- Date :</b> ${this.appointmentDetails.date}<br>` +
          `<b>- Time :</b> ${this.appointmentDetails.time}<br>` +
          `<b>- Interested party information<br>` +
          `<b>- Name :</b> ${this.appointmentDetails.buyer.displayText}<br>` +
          `<b>- NIC :</b> ${this.appointmentDetails.tenantNIC}<br>` +
          `<b>- Vehicle Number :</b> ${this.appointmentDetails.vehicleNumber}<br>` +
          `<b>- Kindly assist the Interested party throughout the inspection.<br>` +
          `<b>- Please refrain from sharing contact details or participating in pricing discussions<br>` +
          `<b>- Thank you,<br>` +
          `<b>- ${this.getUserDetails.fullName}<br>` +
          `<b>- Bimsara Real Estate<br>`;

        //         Buyer msg
        // Property Viewing Appointment Confirmation
        // Property ID :
        // Property Address : <Sanasa Project, TOPPASS, NUWARA ELIYA (B TYPE 1)>
        // Location Pin : https://www.google.com/maps?q=6.9911747,80.7474558
        // Inspection Contact :
        // Date :
        // Time :
        // Please be punctual, and feel free to contact <Mr. Bimsara> if you require any assistance on the day
        // We look forward to receive your feedback after the inspection
        // Thank you,
        // <logged user's name>
        // Bimsara Real Estate
        this.eventData.buyerMsg =
          `<b>- Property Viewing Appointment Confirmation<br>` +
          `<b>- Property ID :</b> ${dataObj.propertyId}<br>` +
          `<b>- Property Address :</b> ${dataObj.address}<br>` +
          `<b>- Location Pin :</b> ${this.meetingPoint}<br>` +
          `<b>- Inspection Contact :</b> ${dataObj.inspectionDetails}<br>` +
          `<b>- Date :</b> ${this.appointmentDetails.date}<br>` +
          `<b>- Time :</b> ${this.appointmentDetails.time}<br>` +
          `<b>- Please be punctual, and feel free to contact ${dataObj.inspectionDetails
            .split("-")[0]
            .trim()} if you require any assistance on the day.<br>` +
          `<b>- We look forward to receive your feedback after the inspection<br>` +
          `<b>- Thank you,<br>` +
          `<b>- ${this.getUserDetails.fullName}<br>` +
          `<b>- Bimsara Real Estate<br>`;
      }

      // `- Meeting Location: ${dataObj.meetingLocation}`;

      // if (this.appointmentDetails.buyer.buyerEmails.length > 0) {
      //   // this.eventData.inviteesList.push(this.appointmentDetails.buyer.buyerEmails[0]);
      //   this.appointmentDetails.buyer.buyerEmails
      //     .filter((email) => email.type === "Primary")
      //     .forEach((email) => {
      //       this.eventData.inviteesList.push({ email: email.name });
      //     });
      // }
      // if (this.appointmentDetails.officer?.staffEmails?.length > 0) {
      //   // this.eventData.inviteesList.push(this.appointmentDetails.officer.staffEmails
      //   // .filter((email) => email.type === "Primary")
      //   // .map((email) => email.name))
      //   // console.log("inviteesList",this.eventData.inviteesList);
      //   this.appointmentDetails.officer.staffEmails
      //     .filter((email) => email.type === "Primary")
      //     .forEach((email) => {
      //       this.eventData.inviteesList.push({ email: email.name });
      //     });

      //   console.log("inviteesList", this.eventData.inviteesList);
      // }

      // this.getSeller();
    },
    updateMeetingPoint(newPoint) {
      if (this.appointmentDetails.type === "Accompanied") {
        this.eventData.buyerMsg = this.eventData.buyerMsg.replace(
          /(Meeting Point\s*:<\/b>\s*)(.*?)(<br>)/,
          `$1${newPoint}$3`
        );
      } else {
        this.eventData.buyerMsg = this.eventData.buyerMsg.replace(
          /(Location Pin\s*:<\/b>\s*)(.*?)(<br>)/,
          `$1${newPoint}$3`
        );
      }
      console.log("BUYER_MSG_UPDATED---------", this.eventData.buyerMsg);
    },
    async createAppoinmentHadel() {
      this.setData();
      this.chackCalendarsList();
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
    // getSeller() {
    //   const options = {
    //     id: this.propertyDetailObj.sellerId,
    //   };
    //   console.log(options);
    //   Service.getSeller(
    //     options,
    //     (response) => {
    //       // this.seller = response.data;
    //       //   this.eventData.inviteesList.push({ email: response.data.emails
    //       // .filter((email) => email.type === "Primary")
    //       // .map((email) => email.name) })
    //       response.data.emails
    //         .filter((email) => email.type === "Primary")
    //         .forEach((email) => {
    //           this.eventData.inviteesList.push({ email: email.name });
    //         });
    //       console.log("inviteesList", this.eventData.inviteesList);
    //     },
    //     (error) => {
    //       console.log("Error creating event:", error);
    //     }
    //   );
    // },
    addInvitee() {
      // this.eventData.inviteesList = this.eventData.inviteesList || [];
      if (this.inputEmail.trim() !== "") {
        // this.eventData.inviteesList.push({ email: this.inputEmail });
        this.userAddinginviteesList.push({ email: this.inputEmail });
        this.inputEmail = ""; // Clear the input field after adding
      }
    },
    removeInvitee(index) {
      // this.eventData.inviteesList.splice(index, 1); // Remove item by index
      this.userAddinginviteesList.splice(index, 1);
    },

    resetForm() {
      this.localDialogVisible = false;
      this.selectedLocation = {};
      this.locationPinValue = null;
      this.buyerLocationPinValue = null;
      (this.userAddinginviteesList = []), (this.isBuyerSelectd = false);
      this.isSellereSelectd = false;
      (this.inviteesList = []),
        (this.inputEmail = null),
        (this.eventData = {
          startDate: "",
          startTime: "",
          endTime: "",
          title: "",
          description: "",
          selectedCalendar: "",
          inviteesList: [],
          requestObj: {
            locationLatitude: null,
            locationLongitude: null,
            locationCity: "",
            province: "",
            district: "",
            dsDivision: "",
            isLocationCanShare: false,
            addressAssessmentNo: "",
            addressStreetName: "",
            addressTown: null,
            localAuthorityArea: "",
          },
        });
      (this.buyerLocationObj = {
        locationLatitude: null,
        locationLongitude: null,
        locationCity: "",
        province: "",
        district: "",
        dsDivision: "",
        isLocationCanShare: false,
        addressAssessmentNo: "",
        addressStreetName: "",
        addressTown: null,
        localAuthorityArea: "",
      }),
        console.log("Form cleared!");
    },
    handleClick() {
      if(this.selectedTitle == 'Custom'){
        this.eventData.title = this.customTitle;
      } else {
        this.eventData.title = this.selectedTitle;
      }
      this.eventData.inviteesList = [
        ...this.eventData.inviteesList,
        ...this.userAddinginviteesList,
      ];
      console.log(this.eventData);
      this.$emit("appointment-create-clicked", this.eventData);

      // this.$emit("selected-calandar", this.selectedCalendar);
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

    onClickLocationPin(type) {
      this.selectedLocationType = type;
      var obj = {};
      if (type == "DEFAULT") {
        if (
          this.eventData.requestObj.locationCity &&
          this.eventData.requestObj.locationLatitude &&
          this.eventData.requestObj.locationLongitude
        ) {
          // cities: ["colombo"];
          // lat: 6.891734636993747;
          // latitude: 6.891734636993747;
          // lng: 79.8775086912936;
          // longitude: 79.8775086912936;
          // radius: 0;
          // sortIndex: 0;
          obj.lat = parseFloat(this.eventData.requestObj.locationLatitude);
          obj.latitude = parseFloat(this.eventData.requestObj.locationLatitude);
          obj.lng = parseFloat(this.eventData.requestObj.locationLongitude);
          obj.longitude = parseFloat(
            this.eventData.requestObj.locationLongitude
          );
          obj.cities = [];
          obj.cities.push(this.eventData.requestObj.locationCity);
          obj.province = this.eventData.requestObj.province;
          obj.district = this.eventData.requestObj.district;
          obj.dsDivision = this.eventData.requestObj.dsDivision;
          obj.sortIndex = 0;
          this.openAddLocationsDialog("VIEW", obj);
        } else {
          this.openAddLocationsDialog("ADD");
        }
      } else if (type == "BUYER") {
        if (
          this.buyerLocationObj.locationCity &&
          this.buyerLocationObj.locationLatitude &&
          this.buyerLocationObj.locationLongitude
        ) {
          // cities: ["colombo"];
          // lat: 6.891734636993747;
          // latitude: 6.891734636993747;
          // lng: 79.8775086912936;
          // longitude: 79.8775086912936;
          // radius: 0;
          // sortIndex: 0;
          obj.lat = parseFloat(this.buyerLocationObj.locationLatitude);
          obj.latitude = parseFloat(this.buyerLocationObj.locationLatitude);
          obj.lng = parseFloat(this.buyerLocationObj.locationLongitude);
          obj.longitude = parseFloat(this.buyerLocationObj.locationLongitude);
          obj.cities = [];
          obj.cities.push(this.buyerLocationObj.locationCity);
          obj.province = this.buyerLocationObj.province;
          obj.district = this.buyerLocationObj.district;
          obj.dsDivision = this.buyerLocationObj.dsDivision;
          obj.sortIndex = 0;
          this.openAddLocationsDialog("VIEW", obj);
        } else {
          this.openAddLocationsDialog("ADD");
        }
      }
    },
    // setLocation(locationLatitude, locationLongitude) {
    //   if (!locationLatitude || !locationLongitude) {
    //     console.error("Invalid latitude or longitude");
    //     return;
    //   }

    //   // Generate the Google Maps link
    //   const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;
    //   console.log(googleMapsLink);
    // },
    setLocation(locationLatitude, locationLongitude) {
      if (!locationLatitude || !locationLongitude) {
        console.error("Invalid latitude or longitude");
        return;
      }

      let locationLinePrefix = "";
      if (this.selectedLocationType === "BUYER") {
        // locationLinePrefix = "<b>- Buyer meeting location :</b> ";
        locationLinePrefix =
          this.propertyDetailObj.rentOrSell === "RENT"
            ? "<b>- Tenant meeting location :</b> "
            : "<b>- Buyer meeting location :</b> ";
      } else if (this.selectedLocationType === "DEFAULT") {
        locationLinePrefix = "<b>- Location Pin :</b> ";
      }

      const googleMapsLink = `https://www.google.com/maps?q=${locationLatitude},${locationLongitude}`;
      const locationLine = `${locationLinePrefix}<a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a>`;
      const meetingLocationLine = `<a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a>`;

      // Split existing lines
      const lines = this.eventData.description
        ? this.eventData.description.split("<br>")
        : [];

      const updatedLines = lines
        .filter((line) => !line.startsWith(locationLinePrefix))
        .filter((line) => line.trim() !== "");

      // Insert location line conditionally at top or bottom
      if (this.selectedLocationType === "DEFAULT") {
        updatedLines.unshift(locationLine); // Add to top
      } else {
        updatedLines.push(locationLine); // Add to bottom
      }
      this.meetingPoint = meetingLocationLine;
      this.updateMeetingPoint(this.meetingPoint);
      this.eventData.description = updatedLines.join("<br>");
    },

    setLocationsTriggered(item) {
      if (this.selectedLocationType == "DEFAULT") {
        if (item.locations.length > 0) {
          console.log("setLocationsTriggered");
          this.eventData.requestObj.locationCity = item.locations[0].cities[0];
          this.eventData.requestObj.district = item.locations[0].district;
          this.eventData.requestObj.province = item.locations[0].province;
          this.eventData.requestObj.dsDivision = item.locations[0].dsDivision;
          this.eventData.requestObj.locationLatitude = item.locations[0].lat;
          this.eventData.requestObj.locationLongitude = item.locations[0].lng;
          this.eventData.requestObj.localAuthorityArea =
            item.locations[0].localAuthority;
        }
        this.setLocation(
          this.eventData.requestObj.locationLatitude,
          this.eventData.requestObj.locationLongitude
        );
      } else if (this.selectedLocationType == "BUYER") {
        if (item.locations.length > 0) {
          console.log("setLocationsTriggered");
          this.buyerLocationObj.locationCity = item.locations[0].cities[0];
          this.buyerLocationObj.district = item.locations[0].district;
          this.buyerLocationObj.province = item.locations[0].province;
          this.buyerLocationObj.dsDivision = item.locations[0].dsDivision;
          this.buyerLocationObj.locationLatitude = item.locations[0].lat;
          this.buyerLocationObj.locationLongitude = item.locations[0].lng;
          this.buyerLocationObj.localAuthorityArea =
            item.locations[0].localAuthority;

          this.setLocation(
            this.buyerLocationObj.locationLatitude,
            this.buyerLocationObj.locationLongitude
          );
        }
      }
    },
    chackCalendarsList() {
      if (!this.calendarList.length > 0) {
        this.$emit("get-calendarList");
      }
    },
  },
};
</script>

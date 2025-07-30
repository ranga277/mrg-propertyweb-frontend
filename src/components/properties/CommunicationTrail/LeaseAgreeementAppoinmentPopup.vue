<template>
  <div>
    <v-dialog max-width="800px" v-model="localDialogVisible">
      <!-- Activator Button -->
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn
          class="ma-1"
          v-bind="activatorProps"
          @click="chackCalendarsList()"
        >
          <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
          Appointment
        </v-btn>
      </template>

      <!-- Dialog Content -->
      <template v-slot:default="{ isActive }">
        <v-card>
          <v-card-title class="headline ma-3 d-flex">
            Lease Agreement Appointment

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

            <!-- <v-row class="ma-1">
              <label class="mb-1 mt-3"><strong> Title</strong> </label>
              <br />

              <input
                type="text"
                placeholder="Appointment Title"
                v-model="eventData.title"
                style="
                  width: 500px;
                  margin-left: 10px;
                  border: none;
                  outline: none;
                  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                "
                class="rounded-lg pa-2"
              />
            </v-row> -->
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
              <v-col cols="4">
                <v-checkbox
                  label="Send Notification"
                  hide-details
                  color="red-darken-3"
                  v-model="isSellereSelectd"
                  class="mt-n5"
                ></v-checkbox>
              </v-col>
            </v-row>
            <v-row class="d-flex">
              <v-col cols="3" class="d-flex">
                <v-chip color="#1C6BF7" text-color="amber darken-2"
                  >Buyer/Tenant</v-chip
                >
              </v-col>
              <v-col cols="4">
                <p>{{ buyer.displayText }}</p>
              </v-col>
              <v-col cols="4">
                <v-checkbox
                  label="Send Notification"
                  hide-details
                  color="red-darken-3"
                  v-model="isBuyerSelectd"
                />
              </v-col>
            </v-row>

            <v-row class="d-flex">
              <v-col cols="8" class="d-flex align-center">
                <label class="mr-3"><strong>Notary's Email</strong></label>

                <v-text-field
                  v-model="inputEmail"
                  hide-details
                  density="compact"
                  label="Enter a Email"
                  clearable
                  :rules="emailRules"
                ></v-text-field>
                <v-btn
                  hide-details
                  density="compact"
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
            <v-row class="d-flex ma-1">
              <div class="mr-3 d-flex align-center">
                <label class="mr-r"
                  ><strong
                    ><span class="mr-1">Location</span>
                    <!-- <span style="color: red">*</span> -->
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
              <!-- <input type="text" placeholder="Google Maps Location Coordinates" style="
                  width: 100% ;
                  height: 40px;
                  border: none;
                  outline: none;
                  box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                " class="rounded-lg pa-2" /> -->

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
                @click="onClickLocationPin"
                >mdi-map-marker-outline</v-icon
              >
            </v-row>

            <v-row class="ma-1">
              <label class="mb-1 mt-3"><strong> General Note</strong> </label>
              <br />

              <input
                type="text"
                v-model="eventData.description"
                style="
                  width: 750px;
                  outline: none;
                  border: 1px solid gainsboro;
                  min-height: 100px;
                  font-size: 12px;
                "
                class="rounded-lg pa-2"
              />
            </v-row>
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
              :disabled="
                eventData.startDate === '' ||
                eventData.startTime === '' ||
                eventData.selectedCalendar === ''
              "
              style="color: balck; box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2)"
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
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
// import { DateTime } from "luxon";
import Service from "@/services/api.service";
import EventBus from "@/commons/EventBus";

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
        title: "Lease Agreement Appointment",
        description: "",
        selectedCalendar: "",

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
      userAddinginviteesList: [],
      localDialogVisible: false,
      showLoactionsDialog: false,
      selectedLocationObj: {},

      locationPinValue: "",
      inputEmail: "",
      seller: {},
      isBuyerSelectd: false,
      isSellereSelectd: false,

      // emailList1: ["madu@gamil", "pasi@gail.com", "tharidu@gamail.com"]
    };
  },
  created() {
    this.getSeller();
  },
  computed: {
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
    isEmailValid() {
      if (!this.inputEmail) return false;
      return /.+@.+\..+/.test(this.inputEmail);
    },
  },
  props: {
    dialogVisible: Boolean,
    propertyDetailObj: Object,
    calendarList: Array,
    buyer: Object,
  },
  watch: {
    dialogVisible(val) {
      console.log("dialogVisible>>>>>>", val);
      this.localDialogVisible = val; // Sync prop with local state
      if (!this.localDialogVisible) {
        this.eventData = {
          startDate: "",
          startTime: "",
          endTime: "",
          title: "Lease Agreement Appointment",
          description: "",
          selectedCalendar: "",
        };
        this.resetForm();
      }
    },
    localDialogVisible(val) {
      this.$emit("update:dialogVisible", val); // Emit changes back to parent
    },
    computedLocation(newVal) {
      this.locationPinValue = newVal; // Update the value reactively
    },
    selectedLocation(newVal) {
      if (newVal === "propertyLocation") {
        this.eventData.requestObj.locationLatitude =
          this.propertyDetailObj.locationLatitude;
        this.eventData.requestObj.locationLongitude =
          this.propertyDetailObj.locationLongitude;
      } else if (newVal === "bimsaraHO") {
        this.eventData.requestObj.locationLatitude = 6.918645239515895;
        this.eventData.requestObj.locationLongitude = 79.89480650658733;
      }
    },
    isBuyerSelectd(newValue, oldValue) {
      if (newValue != oldValue) {
        if (newValue) {
          if (this.buyer.buyerEmails.length > 0) {
            if (
              this.buyer.buyerEmails.filter((email) => email.type === "Primary")
                .length > 0
            ) {
              this.buyer.buyerEmails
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
          if (this.buyer.buyerEmails.length > 0) {
            if (
              this.buyer.buyerEmails.filter((email) => email.type === "Primary")
                .length > 0
            ) {
              this.buyer.buyerEmails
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
      (this.userAddinginviteesList = []), (this.isBuyerSelectd = false);
      this.isSellereSelectd = false;
      (this.inviteesList = []),
        (this.inputEmail = null),
        (this.eventData = {
          startDate: "",
          startTime: "",
          endTime: "",
          title: "Lease Agreement Appointment",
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

      console.log("Form cleared!");
    },
    handleClick() {
      // const emailList = [];
      // // console.log(this.selectedCalendar);
      // if (this.buyer.buyerEmails.length > 0) {
      //   if (
      //     this.buyer.buyerEmails.filter((email) => email.type === "Primary")
      //       .length > 0
      //   ) {
      //     this.buyer.buyerEmails
      //       .filter((email) => email.type === "Primary")
      //       .forEach((email) => {
      //         // console.log("buyer email push", email.name);

      //         // this.eventData.inviteesList.push({ email: email.name });
      //         emailList.push({ email: email.name });
      //       });
      //   } else {
      //     this.Alert.error("The seller's primary email is empty.", true);
      //     return;
      //   }
      // } else {
      //   this.Alert.error("Buyer has no emails added", true);
      //   return;
      // }
      // if (this.seller.emails.length > 0) {
      //   if (
      //     this.seller.emails.filter((email) => email.type === "Primary")
      //       .length > 0
      //   ) {
      //     this.seller.emails
      //       .filter((email) => email.type === "Primary")
      //       .forEach((email) => {
      //         // console.log("seller email push", email.name);
      //         // this.eventData.inviteesList.push({ email: email.name });
      //         emailList.push({ email: email.name });
      //       });
      //   } else {
      //     this.Alert.error("Seller primary email is empty", true);
      //     return;
      //   }
      // } else {
      //   this.Alert.error("Seller has no emails added", true);
      //   return;
      // }
      // if (this.buyer.buyerEmails.length > 0) {
      //   if (
      //     this.buyer.buyerEmails.filter((email) => email.type === "Primary")
      //       .length > 0
      //   ) {

      //     this.buyer.buyerEmails
      //       .filter((email) => email.type === "Primary")
      //       .forEach((email) => {
      //         console.log("buyer email push", email.name);
      //         console.log("buyer email push", this.eventData.inviteesList);

      //         if (!this.eventData.inviteesList.some((e) => e.email === email.name)) {
      //           this.eventData.inviteesList.push({ email: email.name });

      //         }

      //       });
      //   } else {
      //     this.Alert.error("The seller's primary email is empty.", true);
      //     return;
      //   }
      // } else {
      //   this.Alert.error("Buyer has no emails added", true);
      //   return;
      // } console.log("emailList", emailList)
      // this.eventData.inviteesList = [...this.eventData.inviteesList, ...emailList];
      // console.log("this.eventData.inviteesList", this.eventData.inviteesList)
      // EventBus.emit("appointment-create-clicked", this.eventData);

      //remove buyer and seller

      this.eventData.inviteesList = [
        ...this.eventData.inviteesList,
        ...this.userAddinginviteesList,
      ];
      EventBus.emit("appointment-create-clicked", this.eventData);

      // this.resetForm();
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

    onClickLocationPin() {
      if (
        this.eventData.requestObj.locationCity &&
        this.eventData.requestObj.locationLatitude &&
        this.eventData.requestObj.locationLongitude
      ) {
        var obj = {};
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
        obj.longitude = parseFloat(this.eventData.requestObj.locationLongitude);
        obj.cities = [];
        obj.cities.push(this.eventData.requestObj.locationCity);
        obj.province = this.eventData.requestObj.province;
        obj.district = this.eventData.requestObj.district;
        obj.dsDivision = this.eventData.requestObj.dsDivision;
        obj.localAuthorityArea = this.eventData.requestObj.localAuthorityArea;
        obj.sortIndex = 0;
        this.openAddLocationsDialog("VIEW", obj);
      } else {
        this.openAddLocationsDialog("ADD");
      }
    },
    setLocationsTriggered(item) {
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
    },
    chackCalendarsList() {
      if (!this.calendarList.length > 0) {
        this.$emit("get-calendarList");
      }
    },
  },
};
</script>

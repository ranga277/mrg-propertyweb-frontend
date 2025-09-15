<template>
  <div>
    <v-dialog max-width="800px" v-model="localDialogVisible" persistent>
      <!-- Activator Button -->
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn class="ma-1" v-bind="activatorProps" @click="checkLogin">
          <v-icon start class="bg-grey rounded-lg">mdi-plus</v-icon>
          Appointment
        </v-btn>
      </template>

      <!-- Dialog Content -->
      <template v-slot:default="{ isActive }">
        <v-card>
          <v-card-title class="headline ma-3 d-flex">
            Add Appointment
            <!-- {{ newEntryUserType === "Self" ? "SELF" : "SELLER" }} -->
            <v-spacer></v-spacer>
            <!-- Pushes the cross icon to the right -->

            <v-icon @click="
              isActive.value = false;
            resetForm();
            ">mdi-close</v-icon>
          </v-card-title>

          <v-card-text class="ma-2">
            <!-- Property and Agent IDs -->
            <!-- <v-row class="ma-1">
              <h5 class="ma-1">Property ID</h5>
              <h5 class="ma-1">Agent ID</h5>
            </v-row> -->

            <v-row class="ma-1" style="display: flex; align-items: center; gap: 5px;">
              <div>
                {{ propertyDetailObj.propertyId }}
              </div>
              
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
            </v-row>
            <!-- Date and Time Inputs -->
            <v-row class="align-center justify-left">
              <v-col cols="3">
                <label class="mr-2"><strong>Start Date</strong></label>
                <input type="date" id="date" name="date" v-model="eventData.startDate" class="mr-3 rounded-lg pa-2"
                  style="
                    width: 180px;
                    height: 40px;
                    border: none;
                    outline: none;
                    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                  " />
              </v-col>
              <v-col cols="3">
                <div class="ml-8">
                  <label class="mr-2"><strong>Time</strong></label>
                  <input type="time" id="time" name="time" v-model="eventData.startTime" class="mr-3 rounded-lg pa-2"
                    style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                    " />
                </div>
              </v-col>
              <v-col cols="3">
                <div class="ml-8">
                  <label class="mr-2"><strong>End Time</strong></label>
                  <input type="time" id="time" name="time" v-model="eventData.endTime" class="mr-3 rounded-lg pa-2"
                    style="
                      width: 130px;
                      height: 40px;
                      border: none;
                      outline: none;
                      box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2);
                    " />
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
                <v-chip color="#32C818" text-color="amber darken-2">Seller/Landlord</v-chip>
              </v-col>
              <v-col cols="3">
                <p>{{ propertyDetailObj.sellerName }}</p>
              </v-col>
              <!-- <v-col cols="4">
                <v-checkbox label="Send Notification" hide-details color="red-darken-3" v-model="isSellereSelectd"
                  class="mt-n5"></v-checkbox>
              </v-col> -->
            </v-row>

            <v-row class="d-flex" v-if="newEntryUserType == 'Seller'">
              <v-col cols="2" class="d-flex">
                <v-chip color="#C8A218" text-color="amber darken-2">Field Officer</v-chip>
              </v-col>
              <v-col cols="8">
                <v-select v-model="eventData.fieldOfficer" :items="officerList" density="compact" variant="solo" dense
                  hide-details item-value="staffId" item-title="displayText" return-object
                  @update:model-value="changeFieldOfficer"></v-select>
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

                <v-text-field v-model="inputEmail" label="Enter a Email" clearable :rules="emailRules"></v-text-field>
                <v-btn color="primary" @click="addInvitee" class="ma-2" :disabled="!isEmailValid">Add</v-btn>
              </v-col>
            </v-row>

            <v-row class="d-flex mt-1" no-gutters>
              <v-col cols="12" class="d-flex align-center">
                <v-chip-group>
                  <v-chip v-for="(invitee, index) in userAddinginviteesList" :key="invitee.email" closable
                    @click:close="removeInvitee(index)">
                    {{ invitee.email }}
                  </v-chip>
                </v-chip-group>
              </v-col>
            </v-row>

            <!-- Location Selection -->
            <v-row class="d-flex ma-1">
              <div class="mr-3 d-flex align-center">
                <label class="mr-r"><strong><span class="mr-1">Location</span>
                    <!-- <span style="color: red">*</span> -->
                  </strong></label>
              </div>

              <div class="mr-3 d-flex align-center">
                <input type="radio" id="propertyLocation" name="location" value="propertyLocation"
                  style="accent-color: red; height: 18px; width: 18px" v-model="selectedLocation" />
                <label for="propertyLocation" class="ma-1">Property Location</label>
              </div>

              <div class="mr-3 d-flex align-center">
                <input type="radio" id="bimsaraHO" name="location" value="bimsaraHO"
                  style="accent-color: red; height: 18px; width: 18px" v-model="selectedLocation" />
                <label for="bimsaraHO" class="ma-1">Bimsara HO</label>
              </div>

              <div class="mr-3 d-flex align-center">
                <input type="radio" id="setLocation" name="location" value="setLocation"
                  style="accent-color: red; height: 18px; width: 18px" v-model="selectedLocation" />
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

              <v-textarea class="custom-error-field" hide-details v-model="locationPinValue"
                placeholder="Location Details" density="compact" variant="solo" bg-color="white" readonly
                :rules="requiredRule" required rows="2"></v-textarea>

              <v-icon size="40" style="cursor: pointer" @click="onClickLocationPin">mdi-map-marker-outline</v-icon>
            </v-row>

            <v-row class="ma-1">
              <label class="mb-1 mt-3"><strong> General Note</strong> </label>
              <br />

              <textarea v-model="eventData.description" style="
                  width: 750px;
                  outline: none;
                  border: 1px solid gainsboro;
                  min-height: 100px;
                  font-size: 14px;
                  display: flex;
                  padding: 10px;
                " class="rounded-lg pa-2"></textarea>
            </v-row>
            <v-row class="ma-2">
              <v-expansion-panels>
                <v-expansion-panel title="Shared Calendar List">
                  <v-expansion-panel-text>
                    <v-radio-group v-model="eventData.selectedCalendar">
                      <v-radio v-for="(calendar, index) in calendarList" :key="index" :label="calendar.summary"
                        :value="calendar.id"></v-radio>
                    </v-radio-group>
                  </v-expansion-panel-text>
                </v-expansion-panel>
              </v-expansion-panels>
            </v-row>
          </v-card-text>

          <!-- Card Actions -->
          <v-card-actions class="ma-3">
            <v-spacer></v-spacer>
            <v-btn @click="
              isActive.value = false;
            resetForm();
            " style="color: red; box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2)">Cancel</v-btn>

            <v-btn @click="handleClick" style="color: balck; box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.2)" :disabled="selectedTitle == ''|| (selectedTitle == 'Custom' && customTitle == '') ||eventData.startDate === '' ||
              eventData.startTime === '' ||
              eventData.selectedCalendar === ''
              ">Create Appointment</v-btn>
          </v-card-actions>
        </v-card>
      </template>
    </v-dialog>

    <SetAcceptableLocation :title="'Set Acceptable Location'" :locationSelectTopic="'Select Location'"
      :isRadiusInputAvailable="false" :showLoactionsDialog="showLoactionsDialog" :locationPinsLimit="1"
      :selectedLocationObj="selectedLocationObj" @close-dialog-set-location="closeAddLocationsDialog"
      @set-locations-emitted="setLocationsTriggered" />
  </div>
  <LoadingComponent :loadingText="'Please Wait...'" :loading="loadingVideo" />

</template>

<script>
import Service from "@/services/api.service";
import SetAcceptableLocation from "@/components/SetAcceptableLocation.vue";
import EventBus from "@/commons/EventBus";
import LoadingComponent from "@/components/alerts/LoadingComponent.vue";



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
        fieldOfficer: null,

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
        calendarList:[],

      },
      localDialogVisible: false,
      showLoactionsDialog: false,
      selectedLocationObj: {},


      isSellereSelectd: false,
      seller: null,

      userAddinginviteesList: [],

      locationPinValue: "",
      inputEmail: "",
      officerList: [],
      previousFieldOfficerEmail: [],
      calendarList: [],
      selectedTitle: "",
      customTitle: "",
      titleList: [],
      // emailList1: ["madu@gamil", "pasi@gail.com", "tharidu@gamail.com"]
    };
  },
  computed: {
    backgroundColor() {
      return this.loggedIn ? "green" : "grey";
    },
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
    displayInvitees() {
      if (this.eventData.inviteesList?.length > 0) {
        var list = this.eventData.inviteesList;
        return list.filter(
          (invitee) => !invitee.role || invitee.role !== "Field Officer"
        );
      } else {
        return this.eventData.inviteesList;
      }
    },
  },
  props: {
    dialogVisible: Boolean,
    propertyDetailObj: Object,
    // calendarList: Array,
    newEntryUserType: String,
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
          title: "",
          description: "",
          selectedCalendar: "",
        };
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



                  if (!this.eventData.inviteesList.some((e) => e.email === email.name)) {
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



                  this.eventData.inviteesList = this.eventData.inviteesList.filter(
                    (e) => e.email !== email.name
                  );

                });
            }
          }




        }



      }

    }
  },
  mounted() {
    this.selectedTitle = '';
    this.customTitle = '';
    this.titleList = [
      "First inspection",
      "Inventory taking",
      "Periodic inspection",
      "Checking-Out",
      "Checking-In",
      "Custom",
    ];
    if (this.newEntryUserType == "Seller") {
      this.getFiledOfficersList();
    }
  },
  components: {
    SetAcceptableLocation,
    LoadingComponent,
  },
  created() {
    this.getSeller();
  },

  methods: {
     getOfferSheetTamplate() {
      console.log("Add Appointment component")

    },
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
    // removeInvitee(index) {
    //   const emailToRemove = this.displayInvitees[index].email;
    //   this.eventData.inviteesList = this.eventData.inviteesList?.filter(
    //     (i) => i.email !== emailToRemove
    //   );
    // },

    removeInvitee(index) {
      // this.eventData.inviteesList.splice(index, 1); // Remove item by index
      this.userAddinginviteesList.splice(index, 1);
    },
    async checkLogin() {
      this.initializeGapi();
      this.setData();
    },
    initializeGapi() {
      console.log("Calling initializeGapi>>>>>>>");
      // Check if the user is already logged in
      if (sessionStorage.getItem("loggedIn") == "true") {


        this.$emit("logged-in", 'true');
        console.log("User is already signed in");
        return this.getCalendarsList();
      }

      // If GAPI is already initialized, attempt to sign in
      if (Service.initialized) {
        this.localDialogVisible = false

        EventBus.emit("alert", {
          type: "warning",
          message: "You are not logged into your Gmail account.",
          toastId: "00003",
        })
        return Service.signIn(
          () => {


            this.$emit("logged-in", 'true');// Call your method AFTER successful sign-in
            this.getCalendarsList(); // Then call getCalendarsList()
          },
          (error) => console.error("Sign-in error:", error)
        );
      }

      // // Initialize GAPI if not already done
      // Service.init(
      //   (user) => {
      //     console.log("GAPI initialized successfully");

      //     // If no user session exists, prompt for sign-in
      //     if (!user) {
      //       return Service.signIn(
      //         () => {
      //           this.$emit("logged-in",'true'); // Call your method AFTER successful sign-in
      //           this.getCalendarsList(); // Then call getCalendarsList()
      //         },
      //         (error) => console.error("Sign-in error:", error)
      //       );
      //     }

      //     // User is already signed in
      //     this.$emit("logged-in",'true');
      //     this.getCalendarsList();
      //   },
      //   (error) => console.error("Error initializing GAPI:", error)
      // );
    },

    async setData() {
      // this.eventData.startDate = this.appointmentDetails.date;
      // this.eventData.startTime = this.appointmentDetails.time;

      console.log(
        "INIT_SET_DATA",
        this.propertyDetailObj
      );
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
      var sellerDetails = "";
      sellerDetails =
          this.propertyDetailObj.sellerName +
          " - " +
          this.propertyDetailObj.sellerMobile;

      const dataObj = {
        address: address,
        sellerDetails: sellerDetails,
        propertyId: this.propertyDetailObj.propertyId,
        // meetingLocation: this.propertyDetailObj.meetingLocation
      };
      this.eventData.requestObj.locationLatitude =
        this.propertyDetailObj.locationLatitude;
      this.eventData.requestObj.locationLongitude =
        this.propertyDetailObj.locationLongitude;
      // const googleMapsLink = `https://www.google.com/maps?q=${this.eventData.requestObj.locationLatitude},${this.eventData.requestObj.locationLongitude}`;

      this.eventData.description =
          // `<b>- Location Pin :</b> <a href="${googleMapsLink}" target="_blank">${googleMapsLink}</a><br>` +
          `Address: ${dataObj.address}\n` +
          `Seller details: ${dataObj.sellerDetails}\n`
    },

    async getProjectAddress(id) {
      const options = { id: id, data: {} };

      return new Promise((resolve) => {
        Service.getApartmentProject(
          options,
          (res) => {
            resolve(res.data.address);
          },
          (err) => {
            console.error(err);
            resolve(""); // fallback address
          }
        );
      });
    },

    getCalendarsList() {
      const options = {};
      Service.getCalendarList(
        options,
        (response) => {
          console.log("Calendar list loaded>>>>>>");
          console.log(response.data.items);
          this.calendarList = response.data.items.filter(
            (cal) => cal.summary !== "Holidays in Sri Lanka"
          );
           this.eventData.calendarList=this.calendarList;
          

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
    handleGoogleLogin(loggedIn) {
      this.loggedIn = loggedIn;
      this.userEmail = sessionStorage.getItem("userEmail");
    },

    resetForm() {
      this.localDialogVisible = false;
      this.selectedLocation = {};
      this.locationPinValue = null;
      this.isSellereSelectd = false;
      this.userAddinginviteesList = [],
        this.previousFieldOfficerEmail = [],
        (this.inviteesList = []),
        (this.inputEmail = null),
        (this.eventData = {
          startDate: "",
          startTime: "",
          endTime: "",
          title: "",
          description: "",
          selectedCalendar: "",
          fieldOfficer: null,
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
      if(this.selectedTitle == 'Custom'){
        this.eventData.title = this.propertyDetailObj.propertyId + " - " + this.customTitle;
      } else {
        this.eventData.title = this.propertyDetailObj.propertyId + " - " +this.selectedTitle;
      }
      // console.log(this.selectedCalendar);
      console.log("handleClick")
      this.eventData.inviteesList = [...this.eventData.inviteesList, ...this.userAddinginviteesList];
      if (this.previousFieldOfficerEmail) {

        this.eventData.inviteesList = [...this.eventData.inviteesList, ...this.previousFieldOfficerEmail];

      }
      console.log(this.eventData.inviteesList);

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
    getFiledOfficersList() {
      const options = {
        data: {},
      };
      Service.getFieldOfficersList(
        options,

        (response) => {
          this.officerList = response.data.map((staff) => ({
            // satffId: staff.staffId, // Ensure this matches the correct field for the unique ID
            staffEmails: staff.emails,
            displayText: `${staff.salutation}${staff.fullName} - ${staff.mobileNumber}`, // Combine full name and mobile number
          }));
        },
        (error) => {
          console.log(error);
        }
      );
    },
    changeFieldOfficer(newOfficer) {

      console.log("NEWOFFICER", newOfficer);

      if (!newOfficer || !newOfficer.staffEmails) {
        this.Alert.error("Feield Officer primary email is empty", true);
        this.eventData.fieldOfficer = null;
        return;
      }

      // const primaryEmail = newOfficer.staffEmails.find(
      //   (e) => e.type === "Primary"
      // )?.name;
      const primaryEmail = newOfficer.staffEmails.filter((e) => e.type === "Primary");
      console.log(primaryEmail);
      if (!primaryEmail) {
        this.Alert.error("Feield Officer primary email is empty", true);
        this.eventData.fieldOfficer = null;
        return;

      }

      // Remove previously added field officer (based on matching email)
      // if (
      //   this.eventData.inviteesList?.length > 0 &&
      //   this.previousFieldOfficerEmail
      // ) {
      //   this.eventData.inviteesList = this.eventData.inviteesList.filter(
      //     (invitee) => invitee.email !== this.previousFieldOfficerEmail
      //   );
      // }

      // // Add the new one
      // this.eventData.inviteesList?.push({
      //   email: primaryEmail,
      //   role: "Field Officer", // tag only this one
      // });

      // Track this for removal later
      // this.previousFieldOfficerEmail = primaryEmail;

      primaryEmail.forEach((emailObj) => {
        this.previousFieldOfficerEmail.push({
          email: emailObj.name, // assuming "name" is the email address
          role: "Field Officer"
        });
      });
      console.log(this.previousFieldOfficerEmail);
    },

   
  },
};
</script>
